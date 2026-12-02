"""Depends 组合、同请求内子依赖缓存、中间件做横切。

运行: python sol_02.py
"""

from uuid import uuid4

from fastapi import Depends, FastAPI, Request
from fastapi.testclient import TestClient

app = FastAPI()

calls = {"settings": 0}


def get_settings() -> dict[str, object]:
    """模拟读配置：成本不低，同一请求内应该只跑一次。"""
    calls["settings"] += 1
    return {"page_size": 20, "request_marker": uuid4().hex}


def get_pagination(settings: dict = Depends(get_settings)) -> dict[str, object]:
    return {"page_size": settings["page_size"], "marker": settings["request_marker"]}


def get_current_user(settings: dict = Depends(get_settings)) -> dict[str, object]:
    return {"name": "demo", "marker": settings["request_marker"]}


@app.middleware("http")
async def tag_request(request: Request, call_next):
    request_id = request.headers.get("x-request-id") or uuid4().hex[:12]
    response = await call_next(request)
    response.headers["x-request-id"] = request_id
    return response


@app.get("/feed")
def feed(
    page: dict = Depends(get_pagination),
    user: dict = Depends(get_current_user),
) -> dict[str, object]:
    return {
        "page_size": page["page_size"],
        "same_settings_object": page["marker"] == user["marker"],
        "user": user["name"],
    }


def main() -> None:
    client = TestClient(app)

    first = client.get("/feed")
    assert first.status_code == 200, first.text
    body = first.json()
    assert body["same_settings_object"] is True, body
    assert body["page_size"] == 20
    assert calls["settings"] == 1, f"子依赖应每请求求值一次，实得 {calls['settings']}"

    second = client.get("/feed", headers={"x-request-id": "fixed-1"})
    assert calls["settings"] == 2, "第二个请求应重新求值，不能跨请求缓存"
    assert second.headers["x-request-id"] == "fixed-1"

    missing = client.get("/no-such-route")
    assert missing.status_code == 404
    assert missing.headers.get("x-request-id"), "中间件必须对未匹配路由也生效"

    generated = client.get("/feed")
    assert generated.headers["x-request-id"] != "fixed-1"

    print("sol_02 ok: 同请求缓存一次、跨请求不复用、中间件覆盖 404")


if __name__ == "__main__":
    main()
