"""07-02-01 FastAPI 与 Pydantic 校验：内容数据。"""

from pathlib import Path

ROOT = Path(__file__).resolve().parent
SOLUTION = (ROOT / "sol_01.py").read_text(encoding="utf-8")

SCAFFOLD = '''"""订单接口骨架：补全校验与查询参数约束。"""

from fastapi import FastAPI, Query
from fastapi.testclient import TestClient
from pydantic import BaseModel, ConfigDict, Field, field_validator

app = FastAPI()


class OrderItem(BaseModel):
    # 在这里补全：sku 的长度与 pattern、quantity 的范围、unit_price 的下界
    ...


class OrderIn(BaseModel):
    # 在这里补全：customer_id 的下界、items 的最小长度、禁止未知字段
    ...


@app.post("/orders", status_code=201)
def create_order(order: OrderIn) -> dict:
    # 在这里补全：返回 customer_id、total、lines
    ...


@app.get("/orders/search")
def search(keyword: str, limit: int):
    # 在这里补全：keyword 的长度约束、limit 的取值范围与类型注解
    ...


def main() -> None:
    client = TestClient(app)
    # 在这里补全：合法请求、数量越界、多余字段、空列表、limit 边界各一条断言


if __name__ == "__main__":
    main()
'''

LEAF = {
    "concept": {
        "oneLine": "签名里的类型注解被编译成校验器，请求进入边界时先过模型再进业务代码",
        "points": [
            "参数从哪来由注解与默认值决定：路径参数、查询参数、请求体、依赖注入四类各有识别规则，认错来源会收到 422 而不是预期数据。",
            "Field 携带长度、范围、正则等约束，约束由 pydantic-core 在校验流程里执行，失败时收集成错误列表而不是遇到第一个就中断。",
            "模型默认是宽松模式：能无损转换的字符串会被转成数字，要拒绝这种转换必须显式开 strict 或改用 Strict 系列类型。",
            "同一份注解同时产出 OpenAPI schema 与 /docs，文档与校验不会各自漂移，但文档只表达结构，表达不了业务语义。",
            "响应模型是另一道边界：出参用 response_model 声明后，多余字段会被裁掉，避免把内部字段顺手带给调用方。",
        ],
        "terms": [
            {"name": "Pydantic 模型", "def": "用类型注解声明字段、并用运行期校验器实例化对象的数据类"},
            {"name": "宽松模式", "def": "允许在损失可控时把字符串等输入先转成目标类型再校验的默认行为"},
            {"name": "422", "def": "参数或请求体不满足模型契约时返回的状态码，detail 里带字段定位路径"},
            {"name": "OpenAPI schema", "def": "由注解生成的接口契约描述，供文档页渲染与客户端代码生成"},
        ],
    },
    "principle": {
        "body": "路由注册期，框架读取处理函数的签名，逐个参数判断来源，把注解交给模型工厂生成字段定义，最终编译成 pydantic-core 的校验器；这一步在启动前完成，只做一次。请求进来时路径、查询串与请求体先被解析成字典，再交给校验器：校验与类型转换在同一遍里完成，成功得到对象注入函数，失败把错误列表交给 422 处理器。遍历字段的是编译好的校验器，不是每次重建模型，单字段成本远低于手写一串 if 判断。\n\n设计动因是让类型声明、运行期校验、接口文档共用一份真相。替代方案是手写 schema 校验或另接一层序列化，代价是代码与文档两份定义必然漂移。用注解的代价是校验只发生在边界：函数内部再改对象不会被复查。\n\n失效边界集中在三个默认值上。模型默认忽略未知字段，客户端把下划线字段写成驼峰时字段静默丢失并回落到默认值，接口仍返回 200，只有把 extra 设为 forbid 才能拦住。宽松模式会把字符串 123 转成整数 123，在类型即语义的字段上等于把脏数据洗成合法数据，要拒绝必须按入口分别开严格模式，因为表单与查询串天然是字符串。约束与校验器的顺序也容易踩：pattern 在 after 型校验器之前执行，想先归一化大小写只能用 before 型。\n\n可验证结论：查询参数加下界约束后传 0，返回 422 且 detail 首项的 loc 是 query 与字段名，错误类型是超出下界；把字符串 5 传给整型参数返回 200 且函数里拿到 int；把旧版配置键留在新版本项目里，模型能定义成功，只发一条键已改名的警告，但构造时抛输入类型错误，报错文案指向输入不是字典。",
        "source": None,
        "pitfalls": [
            "把 v1 的 class Config 与 orm_mode 留在 v2 项目里：警告被日志淹没，线上从 ORM 实例构造时抛 model_type 错误，报错文案还会把排查方向引到输入类型上。",
            "模型默认忽略未知字段，客户端把字段名写错时该字段静默丢失并回落到默认值，接口返回 200 却写入了错误数据，只能靠 extra=forbid 拦住。",
            "以为注解会在函数体内复查：入参通过校验后若被原地改成别的类型，后续逻辑拿到的对象不再受任何约束，注解也不会报错。",
            "把长度约束只写进 Field 却忘了在文档里说明，客户端按 schema 生成代码时拿到的是结构而不是业务规则，超限后才在 422 里发现。",
        ],
    },
    "objective": [
        {
            "id": "07-02-01-o1",
            "q": "FastAPI 里「类型注解即校验」真正发生的位置在哪一步？",
            "options": [
                "调用处理函数时逐个参数做 isinstance 检查，检查代码由框架生成在函数体内",
                "注册路由时把签名编译成 Pydantic 模型，请求进入边界时由模型校验并注入",
                "由 mypy 在启动前做静态检查，未通过类型检查的应用无法启动",
                "只用于生成 OpenAPI 文档，运行期校验由开发者手写在函数体里",
            ],
            "answer": 1,
            "explain": "A 把校验放进了函数体，框架不会在业务代码里插 isinstance 分支；C 混淆静态检查与运行时校验，mypy 不参与请求处理；D 说反了，文档只是校验模型的副产品。B 描述的才是注册期编译模型、请求期校验注入这条链。",
            "tag": "concept",
        },
        {
            "id": "07-02-01-o2",
            "q": "同一个字段上既写 Field(pattern=...) 又写 mode=after 的 field_validator，小写输入会怎样？",
            "options": [
                "先跑校验器，小写被转成大写后再通过 pattern 校验",
                "两者执行顺序由字段在类中的书写位置决定，无法预测",
                "pattern 会把校验器的返回值再校验一次，结果取决于字段缓存",
                "Field 约束先执行，小写未通过 pattern 直接报错，归一化必须改成 mode=before",
            ],
            "answer": 3,
            "explain": "A 把顺序说反了，after 型校验器拿到的已经是通过约束的值；B 编造了按书写位置决定顺序的规则；C 把校验说成带缓存的二次处理。D 正确：约束在字段校验流程里先跑，想在 pattern 之前改值只能用 before 型。",
            "tag": "principle",
        },
        {
            "id": "07-02-01-o3",
            "q": "项目从 Pydantic v1 升级到 v2 后，模型里仍留着 class Config 与 orm_mode = True，从 ORM 实例构造模型时会发生什么？",
            "options": [
                "模型能定义成功，只收到键已改名的警告，但该配置不再生效，构造时抛 model_type 错误",
                "类定义阶段直接抛 TypeError，服务无法启动",
                "v2 完整兼容 v1 的配置键，行为与升级之前一致",
                "只会让 OpenAPI 文档缺少示例，运行期取值不受影响",
            ],
            "answer": 0,
            "explain": "B 高估了严格性，v2 对旧式 Config 走兼容路径，定义期不会失败；C 与事实相反，orm_mode 已改名为 from_attributes；D 把影响缩小到文档层面。A 才是实情：警告容易被忽略，运行期才炸，且报错文案指向输入类型。",
            "tag": "pitfall",
        },
        {
            "id": "07-02-01-o4",
            "q": "路由写成 def q(n: int = Query(gt=0)) 并返回 n，请求 /q?n=0 会得到什么？",
            "options": [
                "200，n 回退成默认值继续执行",
                "500，因为函数内部随后出现除零",
                "422，detail 首项的 loc 是 query 与 n，错误类型是 greater_than",
                "400，响应体是纯文本的 bad request",
            ],
            "answer": 2,
            "explain": "A 以为越界会回退默认值，模型不会兜底；B 把校验失败当成运行时异常；D 混淆了 400 与校验失败的状态码。C 正确：约束挂在查询参数模型上，失败进 422，detail 精确定位到来源段与字段名。",
            "tag": "practice",
        },
        {
            "id": "07-02-01-o5",
            "q": "同一个用户模型既要接收注册请求、又要作为响应返回，而响应里必须不含 password 字段，最稳的做法是？",
            "options": [
                "响应时直接返回完整模型，由前端忽略 password 字段",
                "拆成 UserIn 与 UserOut 两个模型，出参用 response_model 声明为 UserOut",
                "在路由函数里手动 del 掉字典里的 password 键",
                "每次序列化时临时传 exclude 参数排除 password",
            ],
            "answer": 1,
            "explain": "A 把安全责任推给客户端，字段仍在响应体里；C 依赖每个调用点都记得删，漏一处就泄漏；D 要在所有返回路径重复传参，同样会漏。B 让出参结构由模型固定，漏字段在类型层面就暴露。",
            "tag": "tradeoff",
        },
    ],
    "subjective": [
        {
            "id": "07-02-01-s1",
            "task": "实现订单接口：订单模型用 Field 约束数量与单价，用 before 型校验器归一化 sku，查询接口用 Query 限制 limit 范围，并用 TestClient 断言 422 的 loc 定位与宽松模式下的类型转换。",
            "scaffold": SCAFFOLD,
            "solution": SOLUTION,
            "checks": [
                "能否让 sku 用大写输入与小写输入都得到同一份归一化结果，并说明为什么必须用 before 型校验器",
                "能否让 quantity 传 0 时返回 422，且能从 detail 里读出 items 第 0 项 quantity 的定位路径",
                "能否让多余的顶层字段触发 extra_forbidden 而不是被静默丢弃",
                "能否证明 limit 传字符串 30 时被转成 int，以及传 0 时返回 422",
                "能否从 openapi.json 里读出同一个模型的 required 列表与上界约束",
            ],
            "hints": [
                "先只写模型并用 model_validate 单独验证约束，确认错误类型再挂到路由上。",
                "注意 pattern 与校验器的执行顺序：想把小写转大写，必须让校验器跑在约束之前。",
                "断言 422 时不要只判断状态码，把 detail 首项的 loc 与 type 一起断言，才能定位到具体字段。",
            ],
        }
    ],
}
