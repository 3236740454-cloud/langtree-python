import json
from fastapi import Depends, FastAPI, HTTPException, Query, Request, BackgroundTasks
from fastapi.testclient import TestClient
from pydantic import BaseModel, ConfigDict, ValidationError

print("== 1. pydantic v2 lax 强转 ==")
class M(BaseModel):
    item_id: int
print("  '123' ->", repr(M(item_id="123").item_id))
try:
    M(item_id="abc")
except ValidationError as e:
    print("  'abc' -> ValidationError, type:", e.errors()[0]["type"])
print("  extra 默认:", M(item_id=1, extra=2).model_dump())

class StrictM(BaseModel):
    model_config = ConfigDict(strict=True)
    item_id: int
try:
    StrictM(item_id="123")
except ValidationError as e:
    print("  strict '123' ->", e.errors()[0]["type"])

print("== 2. o1/o4: Depends 请求内缓存 ==")
calls = {"dep": 0}
def common_dep():
    calls["dep"] += 1
    return calls["dep"]

app2 = FastAPI()

@app2.get("/double")
def double(a: int = Depends(common_dep), b: int = Depends(common_dep)):
    return {"a": a, "b": b, "calls": calls["dep"]}

c2 = TestClient(app2)
c2.get("/double")
print("  同一定义两次 Depends ->", c2.get("/double").json())

print("== 3. yield 依赖退出 vs 后台任务顺序 ==")
events = []
def life_dep():
    events.append("dep-enter")
    try:
        yield "res"
    finally:
        events.append("dep-exit")

app3 = FastAPI()

def bg():
    events.append("bg-task")

@app3.get("/life")
def life(background_tasks: BackgroundTasks, res: str = Depends(life_dep)):
    events.append("handler")
    background_tasks.add_task(bg)
    return {"res": res}

c3 = TestClient(app3)
c3.get("/life")
print("  顺序 ->", events)

print("== 4. 中间件里抛 HTTPException 的结果 ==")
app4 = FastAPI()

@app4.middleware("http")
async def mw(request: Request, call_next):
    if request.headers.get("x-block") == "1":
        raise HTTPException(status_code=401, detail="blocked")
    return await call_next(request)

@app4.get("/ok")
def ok():
    return {"ok": True}

c4 = TestClient(app4, raise_server_exceptions=False)
r = c4.get("/ok", headers={"x-block": "1"})
print("  中间件抛 HTTPException ->", r.status_code, r.text[:80])
r2 = c4.get("/ok")
print("  正常 ->", r2.status_code)

print("== 5. 端点抛 HTTPException 走 handler ==")
app5 = FastAPI()
@app5.get("/ne")
def ne():
    raise HTTPException(status_code=409, detail="conflict")
print("  ->", TestClient(app5).get("/ne").status_code, TestClient(app5).get("/ne").json())

print("== 6. 422 结构 ==")
app6 = FastAPI()
@app6.get("/q")
def q(n: int = Query(gt=0)):
    return {"n": n, "type": type(n).__name__}
c6 = TestClient(app6)
print("  n=0 ->", c6.get("/q", params={"n": 0}).status_code)
d = c6.get("/q", params={"n": 0}).json()["detail"][0]
print("  loc/type:", d["loc"], d["type"])
print("  n='5' ->", c6.get("/q", params={"n": "5"}).json())

print("== 7. 后台任务里 session 已关闭（用可关闭对象模拟） ==")
class FakeSession:
    def __init__(self):
        self.closed = False
    def close(self):
        self.closed = True
    def query(self):
        if self.closed:
            raise RuntimeError("Session is closed")
        return "rows"

app7 = FastAPI()
def get_db():
    s = FakeSession()
    try:
        yield s
    finally:
        s.close()

errors = []
def reuse(s):
    try:
        s.query()
    except RuntimeError as e:
        errors.append(str(e))

@app7.get("/bg")
def bg_route(background_tasks: BackgroundTasks, s: FakeSession = Depends(get_db)):
    background_tasks.add_task(reuse, s)
    return {"ok": True}

c7 = TestClient(app7)
print("  resp ->", c7.get("/bg").json(), "背景任务错误:", errors)
