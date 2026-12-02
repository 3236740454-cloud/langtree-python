"""07-02-03 异常处理与状态码：内容数据。"""

from pathlib import Path

ROOT = Path(__file__).resolve().parent
SOLUTION = (ROOT / "sol_03.py").read_text(encoding="utf-8")

SCAFFOLD = '''"""异常封套骨架。"""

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
    # 在这里补全：补上 status_code 与 code
    ...


class Conflict(AppError):
    # 在这里补全：补上 status_code 与 code
    ...


app = FastAPI()


def envelope(code: str, message: str, status_code: int, detail: object = None) -> JSONResponse:
    # 在这里补全：四个固定字段，trace_id 每次新生成
    ...


@app.exception_handler(AppError)
async def handle_app_error(request: Request, exc: AppError) -> JSONResponse:
    ...


@app.exception_handler(RequestValidationError)
async def handle_validation_error(request: Request, exc: RequestValidationError) -> JSONResponse:
    ...


@app.exception_handler(Exception)
async def handle_unexpected(request: Request, exc: Exception) -> JSONResponse:
    ...


@app.get("/items/{item_id}")
def get_item(item_id: int) -> dict:
    ...


@app.get("/crash")
def crash() -> dict:
    ...


def main() -> None:
    client = TestClient(app, raise_server_exceptions=False)
    # 在这里补全：断言几个错误响应的字段集合一致，且 500 不含内部连接串


if __name__ == "__main__":
    main()
'''

LEAF = {
    "concept": {
        "oneLine": "把内部异常收敛成一套可编程的响应契约，状态码只表达调用方能采取的行动",
        "points": [
            "状态码是给调用方分支用的：401 缺凭证、403 有凭证但无权、404 资源不存在、409 状态冲突、422 结构不合法、429 限流，混用会让客户端无法自动处理。",
            "统一封套的价值在于结构稳定：客户端只写一套解析逻辑，新增错误码不必改客户端，只改分支表。",
            "异常处理器按类型分派，越具体的类型优先；注册 Exception 兜底会接管所有未分类异常，必须同时记日志。",
            "响应体不能带内部细节：栈、SQL、连接串、文件路径都会成为攻击面，trace_id 是唯一该外泄的关联线索。",
        ],
        "terms": [
            {"name": "异常处理器", "def": "把某类异常映射成 Response 的注册函数，按异常类型匹配"},
            {"name": "错误封套", "def": "所有错误响应共用的字段结构，常见为 code、message、detail、trace_id"},
            {"name": "trace_id", "def": "贯穿日志与响应的关联标识，用于把客户端投诉对回服务端记录"},
            {"name": "422", "def": "请求结构或语义不满足契约时返回的状态码，正文里带字段定位"},
        ],
    },
    "principle": {
        "body": "框架里的异常分三条路走。第一条是 HTTPException 及其子类：在路由、依赖、处理函数里抛出，被挂载的处理器接住，默认输出 detail 与指定状态码。第二条是请求校验错误：参数在进入函数之前就失败，走独立处理器，默认 422 并把每个字段的错误塞进 detail 数组。第三条是其余异常：它们冒到最外层的服务器错误中间件，返回 500 并只写一句通用文案，栈只进日志。\n\n分层决定几个事实。中间件里抛 HTTPException 不会变成 401：处理器挂在路由层，中间件在它外面，实测结果是 500。注册针对 Exception 的处理器能接管第三条路，但必须自己记日志。处理器必须返回 Response：返回普通字典或忘记设状态码，客户端会收到 200 并把失败当成功。\n\n设计动因是客户端要能编程处理。调用方不读文案，只读状态码与业务码做分支；文案改了不影响调用方，状态码改了就是破坏性变更。所以状态码按调用方该做什么分配：凭证缺失是 401，凭证有效但无权是 403，资源不存在是 404，版本冲突是 409，结构不合法是 422，依赖暂时不可用是 503。\n\n失效边界：把 detail 设成异常的字符串形式，一旦异常来自数据库驱动，连接串与语句就会跟着进响应；处理器内部再抛异常，连接会得不到响应，比 500 更难排查。\n\n可验证结论：注册基类与两个子类后，404、409、401、422、500 五个响应的字段集合完全一致；把异常消息写成含连接串的文本，500 响应体里既搜不到该串也搜不到栈字样。",
        "source": None,
        "pitfalls": [
            "把内部异常消息直接塞进 detail 返回，驱动报错会连带泄漏连接串与表名，等于把架构图送给攻击者。",
            "注册 Exception 兜底却不加日志，线上只剩一句内部错误，trace_id 也没写进日志，问题无法回溯。",
            "只在路由函数里 try/except 包住业务代码，依赖阶段与参数校验阶段的失败不走这条路，错误结构出现两套。",
            "处理器里忘记返回 Response 或忘记设状态码，客户端收到 200 并把失败当成功，前端按成功路径继续用空数据。",
        ],
    },
    "objective": [
        {
            "id": "07-02-03-o1",
            "q": "关于 401 与 403 的分工，哪种说法符合 HTTP 语义？",
            "options": [
                "401 是缺少或无效凭证，通常要带 WWW-Authenticate；403 是凭证有效但权限不足",
                "401 表示密码错误，403 表示账号被禁用，两者靠业务自定义",
                "两者可以互换，客户端都会弹登录框，按团队习惯选即可",
                "401 属于服务端错误，403 属于客户端错误",
            ],
            "answer": 0,
            "explain": "B 把状态码降级成业务约定，抹掉了标准语义；C 说可互换，会让客户端对「该重新登录还是该申请权限」判断错；D 分类错误，两个都属于 4xx。A 描述的是标准分工与附带响应头。",
            "tag": "concept",
        },
        {
            "id": "07-02-03-o2",
            "q": "未捕获异常默认返回 500 且响应体不含栈，这个行为的原因是什么？",
            "options": [
                "Python 不允许把异常栈序列化成文本",
                "异常在最外层服务器错误中间件被兜住，生产语义要求不向客户端泄漏实现细节",
                "框架会把未捕获异常统一转成 422 校验错误",
                "因为响应已经发出，此时无法再写入内容",
            ],
            "answer": 1,
            "explain": "A 与事实相反，栈可以格式化；C 混淆了校验失败与运行时异常；D 只在流式响应场景成立，普通异常发生时响应还没发出。B 才是机制：兜底在中间件层，栈写日志不写响应体。",
            "tag": "principle",
        },
        {
            "id": "07-02-03-o3",
            "q": "下面哪一处写法最容易把数据库连接串泄漏给客户端？",
            "options": [
                "错误封套里 message 用固定文案，detail 只放字段定位",
                "把 detail 设成异常的字符串形式，而异常来自数据库驱动",
                "用统一处理器为校验错误只返回字段定位与错误类型",
                "记日志时开启 exc_info，把完整栈写进日志",
            ],
            "answer": 1,
            "explain": "A 用固定文案，响应里没有变量内容；C 把校验错误裁剪到定位信息；D 的栈只进日志不进响应。B 会把驱动抛出的原始消息直接回传，其中常带主机、库名与账号，正是泄漏路径。",
            "tag": "pitfall",
        },
        {
            "id": "07-02-03-o4",
            "q": "注册了针对请求校验错误的处理器并返回自定义封套之后，参数校验失败的响应变成什么？",
            "options": [
                "仍然是默认的 detail 数组，校验错误不经过自定义处理器",
                "变成 500，因为处理器签名与框架期望不符",
                "变成自定义封套且状态码仍是 422，默认结构被覆盖",
                "变成 200，处理器返回的字典被当成正常结果",
            ],
            "answer": 2,
            "explain": "A 否认了处理器注册的优先级；B 把签名问题当成必然，签名正确就不会失败；D 忽略了响应对象构造时显式指定的 422。C 正确：返回响应对象并指定状态码后，默认 422 结构被替换。",
            "tag": "practice",
        },
        {
            "id": "07-02-03-o5",
            "q": "下单接口调用支付网关超时、订单无法完成，返回什么最合适？",
            "options": [
                "一律 500，让客户端自己重试，反正服务端确实出错了",
                "一律 400，因为这次请求没有成功完成",
                "仍返回 200 并在正文里写支付失败，避免客户端报错",
                "返回 502 或 503，按依赖不可用表达，502 表示上游给了坏响应、503 表示暂时不可用并可带重试建议",
            ],
            "answer": 3,
            "explain": "A 抹掉了「是谁出错」的信息，客户端会无脑重试并把压力回灌；B 把服务端问题归因给请求；C 用 200 掩盖失败，客户端无法自动分支。D 既表达依赖故障，又给出可重试的语义。",
            "tag": "tradeoff",
        },
    ],
    "subjective": [
        {
            "id": "07-02-03-s1",
            "task": "实现一套统一错误封套：定义可带状态码与业务码的异常基类及两个子类，为业务异常、参数校验失败、未捕获异常各注册一个处理器，并用 TestClient 断言五种错误响应的字段集合完全一致、500 不泄漏内部连接串。",
            "scaffold": SCAFFOLD,
            "solution": SOLUTION,
            "checks": [
                "能否让 404、409、401、422、500 五种错误响应的顶层字段集合完全相同",
                "能否让参数校验失败也走自定义封套，同时保留字段定位信息",
                "能否证明未捕获异常的响应体里既没有栈字样也没有内部连接串",
                "能否说明为什么每个错误响应都要带 trace_id，以及它应该和日志里的哪个字段一致",
            ],
            "hints": [
                "先写一个统一的构造函数，让所有响应都从同一处生成，字段集合自然一致。",
                "校验错误的定位信息在异常对象里，取第一条即可，不要把整份输入回传。",
                "验证泄漏时用一段带主机与库名的假连接串，断言响应文本里搜不到它。",
            ],
        }
    ],
}
