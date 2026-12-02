"""07-02-05 请求生命周期与后台任务：内容数据。"""

from pathlib import Path

ROOT = Path(__file__).resolve().parent
SOLUTION = (ROOT / "sol_05.py").read_text(encoding="utf-8")

SCAFFOLD = '''"""请求生命周期骨架。"""

import time
from dataclasses import dataclass, field

from fastapi import BackgroundTasks, Depends, FastAPI
from fastapi.testclient import TestClient

timeline: list = []


def mark(name: str) -> None:
    timeline.append((name, time.monotonic()))


@dataclass
class Session:
    store: list = field(default_factory=list)
    closed: bool = False

    def add(self, row: str) -> None:
        # 在这里补全：已关闭时抛错，否则写入
        ...

    def close(self) -> None:
        # 在这里补全：标记关闭并打点
        ...


class SessionFactory:
    def __init__(self) -> None:
        self.sessions: list = []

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
        # 在这里补全：关闭请求会话并打点
        ...


app = FastAPI()


def persist(rows: list) -> None:
    # 在这里补全：用自己的会话写入，不要复用请求会话
    ...


@app.post("/events")
def create_event(
    payload: dict,
    background_tasks: BackgroundTasks,
    request_session: Session = Depends(get_request_session),
) -> dict:
    # 在这里补全：写入请求会话、登记后台任务、打点并返回统计
    ...


def main() -> None:
    client = TestClient(app)
    # 在这里补全：断言顺序是 处理函数 → 后台任务 → 依赖清理


if __name__ == "__main__":
    main()
'''

LEAF = {
    "concept": {
        "oneLine": "响应发出之后后台任务才跑，依赖清理排在最后，请求级资源不能跨这条线",
        "points": [
            "顺序固定：处理函数返回、响应发出、后台任务执行、yield 依赖的清理。后台任务运行期间请求级资源还活着，但响应已无法更改。",
            "后台任务的失败不回流：响应已经发给客户端，异常只进服务端日志，调用方看到的是成功。",
            "BackgroundTasks 在同进程内执行，不持久化、不重试、进程退出即丢，只适合可重建的收尾工作。",
            "请求级会话的生死由依赖清理决定，跨出这条链的延迟执行（自己起协程、丢线程池、定时器）会拿到已关闭的资源。",
            "要保证不丢就必须用持久化队列，把任务写进可恢复存储再交给独立的工作进程消费。",
        ],
        "terms": [
            {"name": "请求作用域", "def": "一次请求从进入到依赖清理之间的资源生命周期"},
            {"name": "BackgroundTasks", "def": "随响应一起登记、在响应发送后于同进程执行的任务集合"},
            {"name": "退出回调", "def": "yield 依赖里 yield 之后的代码，在响应发出后被反向执行"},
            {"name": "持久化队列", "def": "把任务写入可恢复存储、由独立工作进程消费并支持重试的机制"},
        ],
    },
    "principle": {
        "body": "把一次请求拆成四段：求解依赖、处理函数、发送响应、执行退出回调。后台任务在处理函数里登记，真正执行点在响应发送之后、退出回调之前。实测打点顺序是响应就绪、后台完成、会话关闭；把后台任务里的等待设为 50 毫秒，依赖清理的时间戳被推后了同样的量级，说明这段时间里连接与事务都还没释放。\n\n这条顺序解释两个常见误判。一是响应已发出不等于请求已结束：请求作用域还没结束，后台任务仍占着请求级资源，慢任务把连接池的占用时间拉长到处理时间加后台时间。二是后台任务失败用户看不到：响应已经写完，任务抛异常时客户端拿到的仍是 200 与完整响应体，异常只进日志。\n\n设计动因是别让客户端等非关键路径。代价是这条路径没有可靠性保证：任务活在进程内存里，重启、滚动发布、容器被杀都会丢；没有重试、没有去重、也没有可见的失败队列；CPU 密集任务会直接占住事件循环所在进程，拖慢同进程的其他请求。\n\n失效边界在资源生死由谁管。请求级会话由依赖的 finally 关闭，这个关闭发生在后台任务之后，所以任务里用它看似能跑；但只要把执行再往外推一层，在任务里再起协程、丢进线程池，或者任务本身慢到跨过清理点，就会拿到已关闭的连接。正确做法是让任务自己开会话，或者只传纯数据。\n\n可验证结论：打点顺序为响应就绪、后台完成、会话关闭；后台任务抛异常时响应仍是 200；任务自己新建的会话与请求会话是两个不同对象。",
        "source": None,
        "pitfalls": [
            "把请求的数据库会话直接传给后台任务，短任务碰巧能跑，一旦任务变慢或内部再起协程就撞上已关闭的连接。",
            "用后台任务承担必须成功的动作（扣款、发券、发邮件），进程重启就永久丢失，且没有任何补偿入口。",
            "后台任务里做 CPU 密集计算，占住事件循环所在进程，同进程的其他请求延迟一起上升。",
            "以为响应发出就等于请求结束，把耗时统计停在响应处，后台任务的失败与耗时完全不在监控里。",
        ],
    },
    "objective": [
        {
            "id": "07-02-05-o1",
            "q": "BackgroundTasks 与持久化任务队列最本质的差别在哪？",
            "options": [
                "前者只能在异步处理函数里使用，后者不限同步或异步",
                "前者在同进程、响应发出后执行，不持久化也不重试；后者写入可恢复存储、由独立工作进程消费并可重试",
                "前者能跨机器分发任务，后者只能单机运行",
                "前者一定比后者快，所以应当优先选前者",
            ],
            "answer": 1,
            "explain": "A 编造了使用限制，同步处理函数同样能登记任务；C 把分发能力说反了，进程内任务无法跨机器；D 用速度替代可靠性判断。B 指出真正的分界：任务是否离开进程、是否可恢复。",
            "tag": "concept",
        },
        {
            "id": "07-02-05-o2",
            "q": "一次请求里，处理函数返回、响应发出、后台任务、yield 依赖的清理，四者的先后是？",
            "options": [
                "处理函数、依赖清理、响应发出、后台任务",
                "依赖清理、处理函数、后台任务、响应发出",
                "响应发出、依赖清理、后台任务",
                "处理函数返回、响应发出、后台任务、依赖清理",
            ],
            "answer": 3,
            "explain": "A 让资源在处理函数之后立刻释放，后台任务就拿不到它；B 把清理放到最前，逻辑上不可能；C 把清理排在后台任务之前，与实测相反。D 才是这条链的真实顺序。",
            "tag": "principle",
        },
        {
            "id": "07-02-05-o3",
            "q": "后台任务里抛出未被捕获的异常，调用方会看到什么？",
            "options": [
                "500，响应体里带异常类型与消息",
                "422，因为异常被当成参数校验失败",
                "已经发出的响应不变，通常是 200，异常只进服务端日志",
                "连接被重置，客户端收到空响应",
            ],
            "answer": 2,
            "explain": "A 假设还能改写响应，但响应已经写完；B 把任意异常都归成校验失败；D 描述的是连接层故障，不是任务异常。C 才对：失败只发生在服务端，客户端无从得知。",
            "tag": "pitfall",
        },
        {
            "id": "07-02-05-o4",
            "q": "后台任务先等待 0.05 秒再写库，依赖在 finally 里记录 session.close，处理函数记录 response.ready，日志里三者的顺序是？",
            "options": [
                "response.ready → background.done → session.close",
                "response.ready → session.close → background.done",
                "background.done → response.ready → session.close",
                "session.close → response.ready → background.done",
            ],
            "answer": 0,
            "explain": "B 让清理抢在后台任务之前，等于假设响应一发出就释放资源；C 把后台任务排到响应之前，那就不叫后台；D 把清理放到最前。A 与实测一致，等待的时间也计入资源占用。",
            "tag": "practice",
        },
        {
            "id": "07-02-05-o5",
            "q": "响应之后要做三件事：给用户发确认邮件、生成缩略图、记录审计日志。哪套安排最稳？",
            "options": [
                "三件事都交给后台任务，响应最快",
                "三件事都在处理函数里同步做完再返回，保证不丢",
                "三件事都用发射后不管的协程，最省事",
                "必须不丢的邮件与审计进持久化队列，缩略图这类可重建的交给后台任务，且都不复用请求会话",
            ],
            "answer": 3,
            "explain": "A 让必须成功的动作承担进程重启即丢的风险；B 把非关键路径塞回响应时间；C 连失败都无人知晓，进程退出任务一起消失。D 按「能否重建、能否丢失」分派，并断开与请求会话的绑定。",
            "tag": "tradeoff",
        },
    ],
    "subjective": [
        {
            "id": "07-02-05-s1",
            "task": "演示请求生命周期：用依赖管理一个可关闭的会话，在处理函数里登记后台任务，记录各阶段时间点并断言顺序是处理函数、后台任务、依赖清理，同时让后台任务使用自己新建的会话。",
            "scaffold": SCAFFOLD,
            "solution": SOLUTION,
            "checks": [
                "能否用打点证明顺序是处理函数、后台任务、依赖清理，而不是清理抢在任务之前",
                "能否证明后台任务执行期间请求会话尚未关闭，从而说明资源占用被延长",
                "能否让后台任务使用自己新建的会话，并验证它与请求会话是两个不同对象",
                "能否说明为什么必须成功的动作不能放在这条路径上",
            ],
            "hints": [
                "用单调时钟记录时间点，比较先后而不是依赖打印顺序。",
                "会话对象加一个关闭标记，写入时检查它，就能把「已关闭」这类错误显式暴露出来。",
                "后台任务里用会话工厂新建一个会话，观察它和请求会话不是同一个对象。",
            ],
        }
    ],
}
