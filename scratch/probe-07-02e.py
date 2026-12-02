import sqlite3, warnings
from fastapi import Depends, FastAPI, Request
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer, OAuth2PasswordBearer
from fastapi.testclient import TestClient

print("sqlite version:", sqlite3.sqlite_version)

print("== N. pydantic v2: is @validator still there / warning? ==")
import pydantic
print("  pydantic:", pydantic.VERSION)
with warnings.catch_warnings(record=True) as w:
    warnings.simplefilter("always")
    from pydantic import BaseModel, validator, field_validator

    class A(BaseModel):
        x: int

        @validator("x")
        def check(cls, v):
            return v
    try:
        print("  @validator ok ->", A(x=1).x, "| warnings:", [str(x.category.__name__) for x in w])
    except Exception as e:
        print("  @validator failed:", type(e).__name__, e)

with warnings.catch_warnings(record=True) as w2:
    warnings.simplefilter("always")
    class B(BaseModel):
        x: int
    b = B(x=1)
    d = b.dict()
    print("  .dict() ->", d, "| warnings:", [str(x.category.__name__) for x in w2])

print("== O. HTTPBearer missing header: 401 or 403? ==")
app = FastAPI()
bearer = HTTPBearer()

@app.get("/me")
def me(cred: HTTPAuthorizationCredentials = Depends(bearer)):
    return {"scheme": cred.scheme, "token": cred.credentials}

c = TestClient(app)
r = c.get("/me")
print("  no header ->", r.status_code, r.text[:90])
r2 = c.get("/me", headers={"Authorization": "Bearer abc123"})
print("  with header ->", r2.status_code, r2.json())
r3 = c.get("/me", headers={"Authorization": "Token abc"}) if False else None

print("== O2. HTTPBearer(auto_error=False) -> None ==")
app2 = FastAPI()
bearer2 = HTTPBearer(auto_error=False)

@app2.get("/me2")
def me2(cred=Depends(bearer2)):
    return {"cred": None if cred is None else cred.credentials}

print("  no header ->", TestClient(app2).get("/me2").status_code, TestClient(app2).get("/me2").json())

print("== P. custom exception handler replaces 422 body ==")
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

app3 = FastAPI()

@app3.exception_handler(RequestValidationError)
async def vh(request: Request, exc: RequestValidationError):
    return JSONResponse(
        status_code=422,
        content={"code": "INVALID_PARAM", "detail": exc.errors()[:1], "trace_id": "t-1"},
    )

@app3.get("/v")
def v(n: int = 1):
    return {"n": n}

print("  bad ->", TestClient(app3).get("/v", params={"n": "x"}).json())

print("== Q. handler raising inside endpoint vs returning Response with wrong status ==")
app4 = FastAPI()

class AppError(Exception):
    def __init__(self, msg, status=409):
        self.msg, self.status = msg, status

@app4.exception_handler(AppError)
async def ah(request: Request, exc: AppError):
    return JSONResponse(status_code=exc.status, content={"code": "APP", "message": exc.msg})

@app4.get("/e")
def e():
    raise AppError("already exists")

print("  ->", TestClient(app4).get("/e").status_code, TestClient(app4).get("/e").json())

print("== R. unhandled exception -> 500 without traceback in body? ==")
app5 = FastAPI()

@app5.get("/u")
def u():
    raise ValueError("secret internals")

c5 = TestClient(app5, raise_server_exceptions=False)
rr = c5.get("/u")
print("  ->", rr.status_code, repr(rr.text[:60]))
