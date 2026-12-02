"""统一异常映射：内部异常收敛成稳定响应结构，状态码表达语义。

运行: python sol_03.py
"""

from uuid import uuid4

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from fastapi.testclient import TestClient


class AppError(Exception):
    status_code = 500
    code = "INTERNAL"

    def __init__(self, message: str, *, detail: object = None) -> None:
        super().__init__(message)
        self.message = message
        self.detail = detail


class NotFound(AppError):
    status_code = 404
    code = "NOT_FOUND"


class Conflict(AppError):
    status_code = 409
    code = "CONFLICT"


class Unauthorized(AppError):
    status_code = 401
    code = "UNAUTHORIZED"


app = FastAPI()


def envelope(code: str, message: str, status_code: int, detail: object = None) -> JSONResponse:
    return JSONResponse(
        status_code=status_code,
        content={
            "code": code,
            "message": message,
            "detail": detail,
            "trace_id": uuid4().hex[:12],
        },
    )


@app.exception_handler(AppError)
async def handle_app_error(request: Request, exc: AppError) -> JSONResponse:
    return envelope(exc.code, exc.message, exc.status_code, exc.detail)


@app.exception_handler(RequestValidationError)
async def handle_validation_error(
    request: Request, exc: RequestValidationError
) -> JSONResponse:
    first = exc.errors()[0]
    detail = {"loc": first["loc"], "type": first["type"]}
    return envelope("INVALID_PARAM", "请求参数不合法", 422, detail)


@app.exception_handler(Exception)
async def handle_unexpected(request: Request, exc: Exception) -> JSONResponse:
    # 不把栈和内部信息写进响应，只留 trace_id 供日志关联。
    return envelope("INTERNAL", "服务器内部错误", 500)


@app.get("/items/{item_id}")
def get_item(item_id: int) -> dict[str, object]:
    if item_id == 0:
        raise NotFound(f"item {item_id} 不存在")
    if item_id < 0:
        raise Conflict("item 已被占用")
    return {"item_id": item_id}


@app.get("/whoami")
def whoami(token: str = "") -> dict[str, str]:
    if not token:
        raise Unauthorized("缺少凭证")
    return {"token": token}


@app.get("/crash")
def crash() -> dict[str, str]:
    raise ValueError("dsn=postgres://user:pw@internal-db:5432/prod")


def main() -> None:
    client = TestClient(app, raise_server_exceptions=False)

    ok = client.get("/items/3")
    assert ok.status_code == 200 and ok.json() == {"item_id": 3}

    nf = client.get("/items/0")
    assert nf.status_code == 404, nf.text
    assert nf.json()["code"] == "NOT_FOUND", nf.json()
    assert nf.json()["trace_id"]

    cf = client.get("/items/-1")
    assert cf.status_code == 409 and cf.json()["code"] == "CONFLICT"

    ua = client.get("/whoami")
    assert ua.status_code == 401 and ua.json()["code"] == "UNAUTHORIZED"

    bad = client.get("/items/abc")
    assert bad.status_code == 422, bad.text
    assert bad.json()["code"] == "INVALID_PARAM"
    assert bad.json()["detail"]["loc"] == ["path", "item_id"]

    crash = client.get("/crash")
    assert crash.status_code == 500, crash.text
    assert crash.json()["code"] == "INTERNAL"
    assert "postgres" not in crash.text, "内部连接串不能泄漏到响应"
    assert "Traceback" not in crash.text

    shapes = {tuple(sorted(r.keys())) for r in
              (nf.json(), cf.json(), ua.json(), bad.json(), crash.json())}
    assert len(shapes) == 1, f"五个错误响应结构必须一致，实得 {shapes}"

    print("sol_03 ok: 404/409/401/422/500 同一封套，且不泄漏内部栈")


if __name__ == "__main__":
    main()
