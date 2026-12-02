"""请求生命周期：响应先发出，后台任务再跑，依赖清理排在最后。

运行: python sol_05.py
"""

import time
from dataclasses import dataclass, field

from fastapi import BackgroundTasks, Depends, FastAPI
from fastapi.testclient import TestClient

timeline: list[tuple[str, float]] = []


def mark(name: str) -> None:
    timeline.append((name, time.monotonic()))


@dataclass
class Session:
    """模拟一次数据库会话：close 之后不可再用。"""

    store: list[str] = field(default_factory=list)
    closed: bool = False

    def add(self, row: str) -> None:
        if self.closed:
            raise RuntimeError("session 已关闭")
        self.store.append(row)

    def close(self) -> None:
        self.closed = True
        mark("session.close")


class SessionFactory:
    """后台任务要用自己的会话，而不是请求那一个。"""

    def __init__(self) -> None:
        self.sessions: list[Session] = []

    def __call__(self) -> Session:
        session = Session()
        self.sessions.append(session)
        return session


factory = SessionFactory()


def get_request_session():
    session = Session()
    try:
        yield session
    finally:
        session.close()


app = FastAPI()


def persist(rows: list[str]) -> None:
    time.sleep(0.05)  # 模拟写库耗时，期间请求上下文仍然挂着
    session = factory()
    for row in rows:
        session.add(row)
    mark("background.done")


@app.post("/events")
def create_event(
    payload: dict,
    background_tasks: BackgroundTasks,
    request_session: Session = Depends(get_request_session),
) -> dict[str, object]:
    row = str(payload["name"])
    request_session.add(row)
    background_tasks.add_task(persist, [row])
    mark("response.ready")
    return {"accepted": row, "rows_in_request": len(request_session.store)}


def main() -> None:
    client = TestClient(app)
    response = client.post("/events", json={"name": "signup"})
    assert response.status_code == 200, response.text
    assert response.json() == {"accepted": "signup", "rows_in_request": 1}, response.json()

    names = [name for name, _ in timeline]
    assert names == ["response.ready", "background.done", "session.close"], names

    background_done = dict(timeline)["background.done"]
    ready = dict(timeline)["response.ready"]
    assert background_done - ready >= 0.04, "后台任务确实占住了一个请求周期"
    assert dict(timeline)["session.close"] > background_done, "清理排在后台任务之后"

    assert len(factory.sessions) == 1
    assert factory.sessions[0].store == ["signup"], "后台任务用自己的会话写入"

    # 后台任务写坏东西也改不了已经发出的响应。
    bad = TestClient(app)
    response = bad.post("/events", json={"name": "x" * 1000})
    assert response.status_code == 200

    print("sol_05 ok: 顺序 = 响应 → 后台任务 → 依赖清理；后台用自己的会话")


if __name__ == "__main__":
    main()
