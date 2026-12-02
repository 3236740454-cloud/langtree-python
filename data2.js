/* 自动生成，请勿手改。真源：parts/*.json（由 scratch/merge-parts.mjs 合成）
   契约：tree{stages→topics→leaves} + content{<leafId>:{concept,principle,objective,subjective}} */
window.LANGTREE_STAGES = window.LANGTREE_STAGES || [];
window.LANGTREE_CONTENT = window.LANGTREE_CONTENT || {};

LANGTREE_STAGES.push({
  "id": "03",
  "title": "函数、闭包与装饰器",
  "sub": "函数对象 · 闭包 · 装饰器 · 生成器",
  "topics": [
    {
      "id": "03-01",
      "title": "函数对象与参数",
      "leaves": [
        {
          "id": "03-01-01",
          "t": "函数是一等公民",
          "n": "可赋值、可传参、可返回、可放进容器",
          "l": 1,
          "k": "混淆函数与调用结果，忘了不加括号才是函数本身"
        },
        {
          "id": "03-01-02",
          "t": "默认参数的求值时机",
          "n": "定义时求值一次，之后所有调用共享同一个对象",
          "l": 1,
          "k": "def f(x, acc=[]) 上的经典累积 bug"
        },
        {
          "id": "03-01-03",
          "t": "*args / **kwargs 与 keyword-only",
          "n": "收集多余位置/关键字参数，星号后为仅关键字参数",
          "l": 2,
          "k": "参数顺序写错，或把解包与收集搞混"
        },
        {
          "id": "03-01-04",
          "t": "位置与关键字传参规则",
          "n": "调用时 * 展开序列、** 展开字典，与形参对齐",
          "l": 2,
          "k": "同一个参数既按位置又按关键字传入"
        },
        {
          "id": "03-01-05",
          "t": "参数默认值的可变陷阱",
          "n": "默认值在定义时求值一次，list / dict 会被所有调用复用",
          "l": 1,
          "k": "def f(x=[]) 里累加，第二次调用还带着旧数据",
          "isNew": true
        },
        {
          "id": "03-01-06",
          "t": "名字解析时机与晚绑定",
          "n": "函数体的名字在调用时解析，闭包捕获变量而不是当时的值",
          "l": 2,
          "k": "循环里定义 lambda，全部指向最后一个值",
          "isNew": true
        }
      ]
    },
    {
      "id": "03-02",
      "title": "闭包与装饰器",
      "leaves": [
        {
          "id": "03-02-01",
          "t": "闭包与 nonlocal",
          "n": "内层函数捕获外层变量，赋值需 nonlocal 声明",
          "l": 2,
          "k": "循环里创建的 lambda 全部捕获同一个变量"
        },
        {
          "id": "03-02-02",
          "t": "装饰器的本质",
          "n": "接收函数、返回新函数的高阶函数，@ 只是语法糖",
          "l": 2,
          "k": "忘写 functools.wraps，函数名与文档全丢"
        },
        {
          "id": "03-02-03",
          "t": "带参数的装饰器",
          "n": "三层嵌套：先收参数、再收函数、最内层收调用参数",
          "l": 3,
          "k": "少一层 return，装饰器变成返回 None"
        },
        {
          "id": "03-02-04",
          "t": "functools 三件套",
          "n": "wraps 保元数据、lru_cache 记忆化、partial 固化参数",
          "l": 2,
          "k": "给不可哈希参数（list）加 lru_cache 直接报错"
        },
        {
          "id": "03-02-05",
          "t": "装饰器的顺序与叠加",
          "n": "自下而上应用，自上而下调用",
          "l": 2,
          "k": "两个装饰器顺序颠倒导致缓存键算错",
          "isNew": true
        },
        {
          "id": "03-02-06",
          "t": "类装饰器与 __call__",
          "n": "用类实现装饰器可以把状态存在实例里",
          "l": 3,
          "k": "给类装饰器忘了实现 __get__，方法绑定错乱",
          "isNew": true
        }
      ]
    },
    {
      "id": "03-03",
      "title": "生成器与协程雏形",
      "leaves": [
        {
          "id": "03-03-01",
          "t": "yield 与生成器状态机",
          "n": "遇到 yield 挂起，下次 next 从挂起点继续",
          "l": 2,
          "k": "以为调用生成器函数就执行了函数体"
        },
        {
          "id": "03-03-02",
          "t": "send / throw / close",
          "n": "向挂起点发送值、注入异常或关闭生成器",
          "l": 3,
          "k": "第一次 send 非 None 值前必须先 next 到首个 yield"
        },
        {
          "id": "03-03-03",
          "t": "yield from 委托",
          "n": "把迭代与 send/throw 一并委托给子生成器",
          "l": 3,
          "k": "手动 for + yield 转发会丢掉返回值与异常语义"
        },
        {
          "id": "03-03-04",
          "t": "生成器、迭代器与列表的选型",
          "n": "按是否需要重复遍历、随机访问、峰值内存来选",
          "l": 2,
          "k": "把生成器当列表存起来复用"
        },
        {
          "id": "03-03-05",
          "t": "生成器的清理与 close",
          "n": "生成器被关闭时在挂起点抛 GeneratorExit，finally 才执行",
          "l": 3,
          "k": "在 finally 里 yield 触发 RuntimeError",
          "isNew": true
        },
        {
          "id": "03-03-06",
          "t": "itertools 的惰性管道",
          "n": "chain / islice / groupby 可拼成零额外内存的流水线",
          "l": 2,
          "k": "groupby 不先按同一 key 排序，分组被切碎",
          "isNew": true
        }
      ]
    },
    {
      "id": "03-04",
      "title": "高阶函数与函数式工具",
      "leaves": [
        {
          "id": "03-04-01",
          "t": "lambda 的能力与边界",
          "n": "只能写单个表达式，不能包含语句，调试信息也差",
          "l": 1,
          "k": "用 lambda 塞复杂逻辑，堆栈看不出内容",
          "isNew": true
        },
        {
          "id": "03-04-02",
          "t": "map/filter 与推导式的取舍",
          "n": "推导式通常更快更可读，map 适合直接复用已有函数",
          "l": 2,
          "k": "用 map 加 lambda 替代本可以直写的推导式",
          "isNew": true
        },
        {
          "id": "03-04-03",
          "t": "operator 与取值函数",
          "n": "itemgetter / attrgetter 比 lambda 快且可被序列化",
          "l": 2,
          "k": "排序 key 用 lambda 逐次取值拖慢热路径",
          "isNew": true
        },
        {
          "id": "03-04-04",
          "t": "partial 与参数固化",
          "n": "functools.partial 预先绑定部分参数，生成新的可调用对象",
          "l": 2,
          "k": "partial 与默认参数混用时覆盖顺序判断错",
          "isNew": true
        },
        {
          "id": "03-04-05",
          "t": "reduce 与归约思维",
          "n": "两参数累积折叠序列，初值的类型决定结果类型",
          "l": 3,
          "k": "空序列上不带初值调用 reduce 直接抛错",
          "isNew": true
        },
        {
          "id": "03-04-06",
          "t": "递归、栈深与显式栈",
          "n": "默认递归上限约 1000，深递归要改写成显式栈或迭代",
          "l": 2,
          "k": "深递归触发 RecursionError 才想起改迭代",
          "isNew": true
        }
      ]
    }
  ]
});

LANGTREE_STAGES.push({
  "id": "04",
  "title": "面向对象与类型系统",
  "sub": "类与实例 · 魔术方法 · 继承与抽象 · 类型注解",
  "topics": [
    {
      "id": "04-01",
      "title": "类与实例",
      "leaves": [
        {
          "id": "04-01-01",
          "t": "__init__ 与 self",
          "n": "__init__ 只负责初始化，实例创建由 __new__ 完成",
          "l": 1,
          "k": "以为 __init__ 是构造函数，重写它想控制创建过程"
        },
        {
          "id": "04-01-02",
          "t": "类属性与实例属性",
          "n": "类属性被所有实例共享，可变类属性尤其危险",
          "l": 1,
          "k": "类上写 items = []，所有实例共用一个列表"
        },
        {
          "id": "04-01-03",
          "t": "__slots__ 与内存",
          "n": "用固定槽位替代 __dict__，省内存且禁止动态加属性",
          "l": 2,
          "k": "定义 __slots__ 后还想动态赋属性，AttributeError"
        },
        {
          "id": "04-01-04",
          "t": "property 与描述符",
          "n": "把属性访问变成方法调用，描述符是更底层的通用机制",
          "l": 3,
          "k": "在 property 的 setter 里访问同名属性，无限递归"
        },
        {
          "id": "04-01-05",
          "t": "实例属性的查找顺序",
          "n": "数据描述符 → 实例字典 → 类 → 父类",
          "l": 3,
          "k": "以为实例属性一定能覆盖 property",
          "isNew": true
        },
        {
          "id": "04-01-06",
          "t": "__new__ 与不可变类型扩展",
          "n": "继承 int / tuple 这类不可变类型必须改 __new__",
          "l": 3,
          "k": "在 __init__ 里试图修改不可变对象的值",
          "isNew": true
        }
      ]
    },
    {
      "id": "04-02",
      "title": "魔术方法与协议",
      "leaves": [
        {
          "id": "04-02-01",
          "t": "__repr__ 与 __str__",
          "n": "repr 面向开发者可复现，str 面向用户可读",
          "l": 1,
          "k": "只写 __str__，列表里打印对象仍是一串地址"
        },
        {
          "id": "04-02-02",
          "t": "__eq__ 与 __hash__ 契约",
          "n": "相等则哈希必须相等；定义 __eq__ 会让 __hash__ 变 None",
          "l": 2,
          "k": "自定义 __eq__ 后对象无法放进 set/dict 键"
        },
        {
          "id": "04-02-03",
          "t": "上下文管理器 with",
          "n": "__enter__ 返回值、__exit__ 收异常并决定是否抑制",
          "l": 2,
          "k": "__exit__ 返回 True 会吞掉异常，排查时毫无线索"
        },
        {
          "id": "04-02-04",
          "t": "运算符重载与容器协议",
          "n": "__add__/__len__/__getitem__ 让对象用起来像内置类型",
          "l": 3,
          "k": "__getitem__ 不处理越界，切片与索引行为不一致"
        },
        {
          "id": "04-02-05",
          "t": "迭代协议与 __contains__",
          "n": "in 优先调 __contains__，没有才退化成迭代",
          "l": 2,
          "k": "大容器上用 in 却只实现了 __iter__",
          "isNew": true
        },
        {
          "id": "04-02-06",
          "t": "__call__ 与可调用对象",
          "n": "实现 __call__ 让实例像函数一样被调用，还能带状态",
          "l": 2,
          "k": "用 lambda 存状态，结果没法序列化也没法 pickle",
          "isNew": true
        }
      ]
    },
    {
      "id": "04-03",
      "title": "继承、抽象与类型注解",
      "leaves": [
        {
          "id": "04-03-01",
          "t": "MRO 与 super",
          "n": "C3 线性化决定查找顺序，super 按 MRO 找下一个而非父类",
          "l": 3,
          "k": "菱形继承里手动调用父类，导致同一方法执行两次"
        },
        {
          "id": "04-03-02",
          "t": "ABC 与 Protocol",
          "n": "名义子类型靠继承，结构化子类型只看方法签名",
          "l": 2,
          "k": "给 Protocol 加 @runtime_checkable 后以为能做完整校验"
        },
        {
          "id": "04-03-03",
          "t": "dataclass 与 frozen",
          "n": "自动生成 __init__/__repr__/__eq__，frozen 再加不可变与哈希",
          "l": 2,
          "k": "可变默认值必须用 default_factory"
        },
        {
          "id": "04-03-04",
          "t": "typing 与泛型",
          "n": "TypeVar/Generic/Optional 表达类型关系，运行时不校验",
          "l": 2,
          "k": "把 Optional 当成「可选参数」，实际是「可能为 None」"
        },
        {
          "id": "04-03-05",
          "t": "多重继承与 Mixin",
          "n": "Mixin 只提供方法、不定义实例状态，靠 MRO 排列组合",
          "l": 3,
          "k": "Mixin 偷偷依赖子类的属性却没有约定",
          "isNew": true
        },
        {
          "id": "04-03-06",
          "t": "运行时类型检查",
          "n": "isinstance 接受元组，Protocol 需要 runtime_checkable 才能用",
          "l": 2,
          "k": "对 Protocol 用 issubclass 却没加 runtime_checkable",
          "isNew": true
        }
      ]
    },
    {
      "id": "04-04",
      "title": "元类与对象模型",
      "leaves": [
        {
          "id": "04-04-01",
          "t": "type 与类的创建",
          "n": "类本身是对象，由 type 创建；class 语句是 type() 调用的语法糖",
          "l": 3,
          "k": "以为 class 语句和 type() 创造的类不等价",
          "isNew": true
        },
        {
          "id": "04-04-02",
          "t": "__init_subclass__ 与注册",
          "n": "子类定义完成时触发钩子，多数注册需求不需要元类",
          "l": 3,
          "k": "用元类做 __init_subclass__ 本来就能做的事",
          "isNew": true
        },
        {
          "id": "04-04-03",
          "t": "元类的实际用途",
          "n": "改类属性、强制接口、自动注册，都是改「类怎么被造出来」",
          "l": 3,
          "k": "为显得优雅引入元类，结果调试成本吃掉收益",
          "isNew": true
        },
        {
          "id": "04-04-04",
          "t": "__getattr__ 与 __getattribute__",
          "n": "前者是找不到时的兜底，后者拦截全部属性访问",
          "l": 3,
          "k": "在 __getattribute__ 里访问属性，递归到栈溢出",
          "isNew": true
        },
        {
          "id": "04-04-05",
          "t": "描述符协议",
          "n": "__get__ / __set__ / __delete__ 决定属性访问如何被代理",
          "l": 3,
          "k": "非数据描述符被实例字典悄悄覆盖掉",
          "isNew": true
        },
        {
          "id": "04-04-06",
          "t": "动态修改与猴子补丁",
          "n": "运行时可以改类和方法，测试替身常用，生产代码要克制",
          "l": 2,
          "k": "靠猴子补丁在线上修 bug，下次重启就失效",
          "isNew": true
        }
      ]
    }
  ]
});

Object.assign(LANGTREE_CONTENT, {
  "03-01-01": {
    "concept": {
      "oneLine": "去掉括号，函数名指向的就是一个能被赋值、传递和返回的普通对象",
      "points": [
        "def 是运行时执行的语句：执行到它才创建函数对象并完成名字绑定，所以函数可以出现在 if 分支、循环体或函数内部",
        "函数对象的类型是 function，带着 __code__、__defaults__、__closure__、__name__、__annotations__ 等元数据，可被内省",
        "加一对括号才触发调用协议执行函数体，不加括号拿到的是函数本身，两者类型完全不同",
        "把函数放进 dict 或 list 就得到分派表与回调队列，sorted 的 key、map、装饰器都建立在这个能力上",
        "通过实例访问方法时每次都会新建一个绑定方法对象，它把 self 预先固定进去，身份与函数对象并不相同"
      ],
      "terms": [
        {
          "name": "一等对象",
          "def": "可以参与赋值、传参、返回、存入容器的实体，函数在 Python 里属于这一类"
        },
        {
          "name": "function 类型",
          "def": "def 或 lambda 创建出的对象类型，持有代码对象与默认值等元数据，调用时才执行代码"
        },
        {
          "name": "绑定方法",
          "def": "通过实例访问方法时临时创建的对象，把实例预先填入 self，每次属性访问都会新建"
        },
        {
          "name": "高阶函数",
          "def": "接收函数作为参数、或把函数作为返回值返回的函数，sorted 与装饰器都属于此类"
        }
      ]
    },
    "principle": {
      "body": "def 不是声明而是语句。解释器执行到这一行时才走完创建流程：把函数体编译成代码对象存进 __code__，把默认值收进 __defaults__ 的元组，把闭包单元格存进 __closure__，再用当前作用域的全局与局部命名空间把代码对象包装成一个 function 对象，最后把名字绑定到它。这意味着函数可以写在 if 分支里，可以被循环反复重建，也可以在模块加载完成之前就被调用。\n\n调用与引用只差一对括号，但走的是两条路径。写 f 得到 function 对象本身；写 f() 才触发调用协议，解释器按签名把实参绑定到形参、新建栈帧、执行代码对象、把 return 的值交回。因为函数是普通对象，它可以被赋给另一个名字、塞进 list、当作 dict 的值做分派表、作为参数交给 sorted 的 key 或 map，也可以作为返回值交出去，这就是「一等」的全部含义，没有额外语法。\n\n语言这样设计是为了把行为当成可组合的数据。若函数不能被传递，回调、策略表、装饰器、依赖注入都得各自发明一套语法，或退回用继承加子类来表达差异；有了这个基础，装饰器不过是一个接收函数并返回新函数的高阶函数。代价是引用与调用在字面上几乎不可区分，漏写括号不会报错，只会安静地把函数对象当成结果继续传下去，错误要到下游消费这个值时才暴露。\n\n边界在于两类对象必须分清。每次写 obj.method，属性查找都会现场构造一个新的绑定方法，把 obj 填进 __self__、把原始函数填进 __func__，所以 obj.method is obj.method 是 False，而 obj.method == obj.method 是 True。另一条边界是元数据可变：改 f.__defaults__ 会真的改变后续调用行为，它不是只读快照。\n\n可验证判据：把同一函数赋给两个名字后比较 is 得到 True；把 obj.method 存进变量再调用，结果与直接调用一致但身份不同；type(f) 给出 function，callable(f) 为 True。",
      "source": null,
      "pitfalls": [
        "把函数对象直接当结果塞给下游，忘了加括号，拿到的是 function 而不是返回值，错误延后到消费处才爆",
        "把 obj.method 当稳定引用缓存下来做身份比较或去重键，绑定方法每次新建，判断与去重都会失效",
        "在模块顶层把函数名重新绑定成它的返回值，后续所有调用变成 not callable，却查不到是谁改的",
        "以为 def 只在导入时创建一次，在循环里重复 def 后仍按第一次的版本推理行为"
      ]
    },
    "objective": [
      {
        "id": "03-01-01-o1",
        "q": "下列哪一项最准确地说明了「函数是一等对象」在 Python 中的含义？",
        "options": [
          "函数可以像整数一样被赋值、传参、返回并存入容器，调用只是它的一个操作",
          "函数在编译期就已确定地址，因此运行期不能再改它的名字与归属",
          "函数必须挂在一个类或模块上才能被调用，不能作为独立值存在",
          "函数只有在被调用时才被创建，定义它的那行代码只是语法占位"
        ],
        "answer": 0,
        "explain": "B 把函数当成编译期固定的符号，而 def 是运行时语句，函数对象随时可以重新绑定；C 混淆了归属与可调用性，模块级函数和 lambda 都不需要类；D 与真实顺序相反，先创建对象再调用。A 正确概括了一等对象的判据。",
        "tag": "concept"
      },
      {
        "id": "03-01-01-o2",
        "q": "def 语句执行完毕的那一刻，函数体的代码和默认值分别去哪了？",
        "options": [
          "函数体被立即执行一遍，默认值留在调用栈帧里等着被取",
          "函数体编译成代码对象存进 __code__，默认值存进 __defaults__，都挂在函数对象上",
          "函数体与默认值都写进字节码常量池，函数对象本身不保存任何引用",
          "函数体原样保存成源码字符串，每次调用时重新解析一遍"
        ],
        "answer": 1,
        "explain": "A 把定义当成调用，def 不执行函数体，函数体要等括号触发；C 说函数对象不持引用不成立，__code__ 与 __defaults__ 正是它的属性；D 把解释器说成每次重新解析源码，解析与编译只发生一次。B 对应真实的存储位置。",
        "tag": "principle"
      },
      {
        "id": "03-01-01-o3",
        "q": "写出 result = greet 后接 print(result + '!')，运行到打印这行才崩溃，这是哪类错误？",
        "options": [
          "不会报错，result 拿到的是 greet() 的返回值字符串",
          "不会报错，函数对象会自动转成它的名字字符串再拼接",
          "抛 TypeError，因为 result 是 function 对象，与 str 之间没有定义加法",
          "抛 NameError，因为 greet 后面缺了括号导致名字没有定义"
        ],
        "answer": 2,
        "explain": "A 以为漏写括号仍会调用，实际只有括号才触发调用；B 假设函数能自动转成名字参与拼接，function 与 str 之间并没有定义加法；D 把问题说成名字未定义，而名字绑定已经成功。C 才是真实后果。",
        "tag": "pitfall"
      },
      {
        "id": "03-01-01-o4",
        "q": "下面代码的输出是什么？\n\ndef add(a, b):\n    return a + b\n\nops = {'+': add}\nfn = ops['+']\nprint(fn(2, 3), type(add).__name__)",
        "options": [
          "5 5",
          "抛 TypeError，字典里不能存函数对象",
          "add \u003cclass 'dict'>",
          "5 function"
        ],
        "answer": 3,
        "explain": "A 把第二个参数也当成 5，漏看了 type(add).__name__ 取的是类型名；B 以为 dict 只收普通数据，函数对象可哈希，完全可以当值；C 把 type(add) 当成字典类型，add 是 function 而不是 dict。D 才对：先得到 5，再得到 function。",
        "tag": "practice"
      },
      {
        "id": "03-01-01-o5",
        "q": "需要按用户传入的运算符字符串选择不同计算逻辑，并且后续要能方便地新增运算符，最合适的方案是？",
        "options": [
          "把运算符字符串映射到对应函数，用 dict 做分派表后按键取出调用",
          "写一长串 if/elif 判断字符串，每加一种运算符就再插一个分支",
          "把运算符字符串拼成表达式后交给 eval 直接求值",
          "为每种运算符定义一个类，调用前用 isinstance 逐个判断"
        ],
        "answer": 0,
        "explain": "B 能跑但分支随运算符线性增长，增加一种就要改函数本体；C 把不可控输入交给 eval，输入一旦来自用户后果失控；D 为一次分发引入整套类层次，isinstance 链同样是线性的。A 用一等函数做表驱动分派，新增只需加一行映射。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "03-01-01-s1",
        "task": "实现一个极简计算器：用 dict 把运算符映射到函数对象，写出按字符串分派的 apply，再实现 make_pipeline 把多个单参数函数串成一个新函数；最后用断言验证分派与管线全程传递的是函数对象，而不是提前算出的结果。",
        "scaffold": "def add(a, b):\n    return a + b\n\n\ndef sub(a, b):\n    return a - b\n\n\ndef mul(a, b):\n    return a * b\n\n\n# 在这里把运算符映射到函数对象\nOPS = {}\n\n\ndef apply(op, a, b):\n    # 按键取出函数再调用，未知运算符抛 KeyError\n    pass\n\n\ndef make_pipeline(*steps):\n    # 返回一个新函数，调用时按顺序执行每个 step\n    pass\n\n\nif __name__ == '__main__':\n    print(apply('+', 2, 3))\n    pipe = make_pipeline(lambda x: x + 1, lambda x: x * 2)\n    print(pipe(5))",
        "solution": "def add(a: float, b: float) -> float:\n    return a + b\n\n\ndef sub(a: float, b: float) -> float:\n    return a - b\n\n\ndef mul(a: float, b: float) -> float:\n    return a * b\n\n\nOPS = {'+': add, '-': sub, '*': mul}\n\n\ndef apply(op: str, a: float, b: float) -> float:\n    '''按键取出函数对象再调用，键不存在时抛 KeyError。'''\n    if op not in OPS:\n        raise KeyError(f'unsupported operator: {op}')\n    return OPS[op](a, b)\n\n\ndef make_pipeline(*steps):\n    '''steps 里存的是函数对象，返回的新函数在被调用时才逐个执行它们。'''\n\n    def pipeline(value):\n        for step in steps:\n            value = step(value)\n        return value\n\n    return pipeline\n\n\ndef main() -> None:\n    assert apply('+', 2, 3) == 5\n    assert apply('-', 2, 3) == -1\n    assert apply('*', 2, 3) == 6\n\n    try:\n        apply('/', 2, 3)\n    except KeyError:\n        pass\n    else:\n        raise AssertionError('未知运算符必须抛 KeyError')\n\n    pipe = make_pipeline(lambda x: x + 1, lambda x: x * 2)\n    assert callable(pipe), '返回值本身必须可调用'\n    assert pipe(5) == 12, '先加一再乘二'\n\n    # 函数作为值传递：补一个运算符不需要改动 apply 的实现\n    OPS['//'] = lambda a, b: a // b\n    assert apply('//', 7, 2) == 3\n\n    # 不加括号得到函数对象本身，加括号才得到结果\n    assert type(add).__name__ == 'function'\n    assert add(2, 3) == 5 and add is OPS['+']\n    assert callable(apply) and not isinstance(apply, int)\n\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否说清 OPS 里存的是函数对象，而 OPS['+'](1, 2) 这一对括号才让它执行",
          "make_pipeline 返回的函数在构造阶段是否一次都没有执行过 steps 里的函数",
          "拿掉 OPS 里的某个键后 apply 是否抛 KeyError 而不是静默返回 None",
          "补一个新运算符时是否只改了 OPS 而没有改 apply 的函数体"
        ],
        "hints": [
          "先想清楚分派表里放的是「调用结果」还是「函数本身」，这两者在类型上完全不同",
          "把每一步都写成接收一个值、返回一个值的函数，管线就只是循环调用它们"
        ]
      }
    ]
  },
  "03-01-02": {
    "concept": {
      "oneLine": "默认值表达式在 def 执行时就算完并缓存进函数对象，调用阶段只做读取不再重算",
      "points": [
        "默认值属于函数对象的元数据：常规参数的默认值存在 __defaults__ 这个 tuple 里，仅关键字参数的存在 __kwdefaults__ 这个 dict 里",
        "求值发生在函数定义那一刻，所以默认值里的函数调用、时间戳、随机数全部固定在定义时，不会随调用刷新",
        "缓存下来的只有一个对象，所有调用共用它；这与「每次调用重新求值」的语言行为相反",
        "要让默认值随调用变化，只能把表达式挪进函数体：传 None 或哨兵，函数内判空后构造",
        "默认值表达式在 def 所在的作用域里求值，其中的名字必须在那之前就已经绑定，否则 def 一执行就抛错"
      ],
      "terms": [
        {
          "name": "定义时求值",
          "def": "def 语句执行过程中就把默认值表达式算成具体对象并挂到函数上的行为"
        },
        {
          "name": "__defaults__",
          "def": "函数对象上保存常规参数默认值的元组，为空元组表示该函数没有默认值"
        },
        {
          "name": "__kwdefaults__",
          "def": "保存仅关键字参数默认值的字典，键是参数名，没有这类参数时为 None"
        },
        {
          "name": "哨兵值",
          "def": "用一个独占对象表示「调用方没有传」，好在函数体内按需构造新值"
        }
      ]
    },
    "principle": {
      "body": "def 执行时，解释器先编译函数体得到代码对象，然后从左到右求值形参表里的每个默认值表达式，把结果按顺序收进一个元组并绑定到函数对象的 __defaults__；仅关键字参数的默认值另存为字典，绑定到 __kwdefaults__。等函数真正被调用，实参绑定流程只做填空：该位置有实参就用实参，没有就去 __defaults__ 里取那个早就存在的对象，不会重新执行任何表达式。所以 def f(t=time.time()) 里的 time.time() 只跑一次，之后每次调用返回同一个浮点数。\n\n为什么放在定义时？默认值表达式通常很便宜，但调用路径是被优化到极致的部分，每次调用重算默认值等于给所有调用加一层开销，还要处理重算失败该报什么错这种边缘情况。定义时求值把成本压到一次，也让 __defaults__ 成为可观察、可替换的状态，调试时能直接看到默认对象的身份。\n\n代价是把「什么时候算」这个隐式语义交给读者去记。读者很容易按调用时求值去推理：以为默认值里的当前时间会随调用变化，以为默认值引用的全局变量会被重新读取，以为改过的配置会反映到下次调用。这三条全部不成立，只有第一种会被时间戳这种可观察值暴露出来，其余两种往往安静地算错。\n\n这条规则本身没错，只是它与可变对象叠加时会出事：如果默认值是 list、dict、set，被共享的就是同一个容器，函数内对它 append 等于在函数对象上留下一份跨调用、跨线程的隐藏状态。成因仍然只有一句，求值只发生一次，所以对象只有一份。\n\n可验证判据：连续两次调用后检查 f.__defaults__[0] 的 id 是否变化；在 def 之后替换 __defaults__ 元组的内容，下一次调用的默认值随之改变；把默认值写成带打印副作用的表达式，那行打印在定义时只出现一次。",
      "source": null,
      "pitfalls": [
        "把 time.time() 或 uuid 生成写进默认值，误以为每次调用都会刷新，实际拿到的是导入时刻的那个值",
        "在 def 之后重绑定默认值里引用过的全局变量，以为调用时会重新读取，实际缓存的是定义时的对象",
        "以为默认值是只读快照，运行期直接改 __defaults__ 造成行为漂移，事后查不到改动点",
        "默认值表达式引用了当时还没定义的名字，def 一执行就抛 NameError，而调用处看起来毫无问题"
      ]
    },
    "objective": [
      {
        "id": "03-01-02-o1",
        "q": "关于 Python 函数默认值的求值时机，下列描述正确的是哪一项？",
        "options": [
          "每次调用时重新求值，因此默认值总能反映最新状态",
          "函数定义时求值一次，结果缓存在函数对象上供后续调用复用",
          "第一次调用时求值一次，之后缓存在调用栈帧里",
          "编译成字节码时求值，运行期完全看不到这个动作"
        ],
        "answer": 1,
        "explain": "A 把默认值当成调用期表达式，实际调用只做填空；C 说成首次调用求值，缓存位置也不在栈上；D 混淆了编译期与定义期，表达式要等 def 执行才求值。B 正确描述了时机与缓存位置。",
        "tag": "concept"
      },
      {
        "id": "03-01-02-o2",
        "q": "常规参数的默认值与仅关键字参数的默认值，分别保存在函数对象的哪个属性上？",
        "options": [
          "都保存在 __defaults__ 这个字典里",
          "都保存在 __closure__ 的单元格里",
          "__defaults__ 存元组，__kwdefaults__ 存字典",
          "__code__ 与 __annotations__ 各存一半"
        ],
        "answer": 2,
        "explain": "A 把两种默认值混成一个字典，__defaults__ 实际是元组；B 把闭包单元格误当成默认值容器，__closure__ 只放外层变量；D 拉来代码对象与注解，二者都不存默认值。C 才对。",
        "tag": "principle"
      },
      {
        "id": "03-01-02-o3",
        "q": "同事写了 def log_event(msg, ts=time.time())，上线后发现所有日志时间戳完全相同，问题出在哪？",
        "options": [
          "time.time() 精度不够，同一秒内数值自然相同",
          "日志库把时间戳统一覆盖成了同一条记录",
          "默认值被写成了全局变量，所有模块共享同一份",
          "默认值只在 def 执行时求值一次，之后每次调用复用的都是那个浮点数"
        ],
        "answer": 3,
        "explain": "A 说成精度问题，实际两次调用可能相隔数分钟；B 把责任推给日志库，函数根本没被重新求值；C 描述的是共享全局变量的场景，这里没有全局变量参与。D 命中真实原因。",
        "tag": "pitfall"
      },
      {
        "id": "03-01-02-o4",
        "q": "下面代码打印什么？\n\nimport time\n\ndef stamp(t=time.time()):\n    return t\n\nfirst = stamp()\ntime.sleep(0.2)\nsecond = stamp()\nprint(first == second, stamp.__defaults__[0] is first)",
        "options": [
          "True True",
          "False True",
          "True False",
          "False False"
        ],
        "answer": 0,
        "explain": "B 与 D 都假定 sleep 之后时间戳会变，而默认值在 def 时就固定了；C 判断对了相等却否认身份相同，实际两者引用同一个浮点对象。A 才是结果：值相等，且默认值正是第一次返回的那个对象。",
        "tag": "practice"
      },
      {
        "id": "03-01-02-o5",
        "q": "某个函数需要一个「本次请求时间」参数，默认取当前时刻，调用方也可以显式传入，最合适的写法是？",
        "options": [
          "把 time.time() 直接写在默认值里，省去判空逻辑",
          "默认值设为 None，函数体内判空后再取当前时间",
          "不设默认值，强制每个调用方自己传时间进来",
          "在函数体内把全局变量 NOW 重新赋值后再使用它"
        ],
        "answer": 1,
        "explain": "A 会让所有调用共享导入时刻的时间戳，正是要避免的失效；C 把成本推给全部调用方，绝大多数调用只需要当前时间；D 靠改全局变量传状态，多线程下互相覆盖。B 把求值挪到调用期，既保留默认便利又不共享对象。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "03-01-02-s1",
        "task": "写一个审计记录函数 record(event, ts=None, *, tags=None)：ts 为 None 时取当前时间，tags 为 None 时新建空列表；再用断言验证两次调用的 ts 不同、tags 不是同一个对象，最后打印 __defaults__ 与 __kwdefaults__ 说明默认值存放在哪。",
        "scaffold": "import time\n\n\ndef record(event, ts=None, *, tags=None):\n    # ts 与 tags 都在调用期按需构造\n    pass\n\n\nif __name__ == '__main__':\n    print(record('login'))\n    print(record('logout'))",
        "solution": "from __future__ import annotations\n\nimport time\n\n\ndef record(event: str, ts: float | None = None, *, tags: list[str] | None = None) -> dict:\n    '''ts 与 tags 的默认值只做哨兵，真正的对象在调用期构造。'''\n    if ts is None:\n        ts = time.time()\n    if tags is None:\n        tags = []\n    tags = list(tags)\n    tags.append(event)\n    return {'event': event, 'ts': ts, 'tags': tags}\n\n\ndef main() -> None:\n    a = record('login')\n    time.sleep(0.05)\n    b = record('logout')\n\n    assert a['ts'] != b['ts'], '两次调用的时间戳必须不同'\n    assert a['tags'] is not b['tags'], '两次调用不能共享同一个列表'\n    assert a['tags'] == ['login'] and b['tags'] == ['logout']\n\n    c = record('pay', tags=['billing'])\n    assert c['tags'] == ['billing', 'pay'], '传入的列表不能被原地改写'\n\n    # 默认值里只有 None，不存在可变默认对象\n    assert record.__defaults__ == (None,)\n    assert record.__kwdefaults__ == {'tags': None}\n\n    # 对照：可变默认值会被所有调用复用，三次调用改的是同一个列表\n    def broken(item, bucket=[]):\n        bucket.append(item)\n        return bucket\n\n    first = broken(1)\n    assert first is broken(2), '同一份默认列表被两次调用共享'\n    assert broken(3) == [1, 2, 3]\n\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否说出 record.__defaults__ 里只有一个 None，说明默认值没被用来存放容器",
          "两次调用返回的 tags 是否各自独立，第一次的元素不会出现在第二次里",
          "显式传入 tags 时函数是否没有原地修改调用方的列表",
          "对照的 broken 函数是否真的三次返回同一个对象，能否用 is 断言证明"
        ],
        "hints": [
          "先在心里给默认值表达式标一个时间点：它是在 def 那行执行的，不是在调用那行",
          "把「想要一个新容器」的时机从定义期搬到调用期，判空后新建是最小改动"
        ]
      }
    ]
  },
  "03-01-03": {
    "concept": {
      "oneLine": "星号把溢出的实参收成元组或字典，裸星号则把参数表切成只能按名字传的一段",
      "points": [
        "*args 收集所有没被前面形参占用的位置实参并装成 tuple，名字 args 只是惯例，真正起作用的字符是星号",
        "**kwargs 收集未被占用的关键字实参装成 dict，键必然来自标识符，传非字符串键在绑定阶段就报错",
        "单独一个 * 不带名字时只作分隔，它后面的参数一律变成仅关键字参数；*args 之后的参数同样是仅关键字参数",
        "收集到的 args 是新建的 tuple，改不了；kwargs 是新建的 dict，改它不影响调用方持有的字典",
        "包装器常用 (self, *args, **kwargs) 透明转发，代价是签名对外消失，参数名打错要到运行时才暴露"
      ],
      "terms": [
        {
          "name": "仅关键字参数",
          "def": "写在 * 或 *args 之后、只能按名字传入的形参，位置实参无法填充它"
        },
        {
          "name": "参数收集",
          "def": "形参表里的星号把多余实参收进 tuple 或 dict 的行为，与调用处的解包方向相反"
        },
        {
          "name": "透明转发",
          "def": "包装函数把收到的实参原样传给内层函数，不写出具体参数名，也不假设内层签名"
        },
        {
          "name": "关键字收集器",
          "def": "形参照表里以双星号声明、接收一切未匹配关键字实参的参数"
        }
      ]
    },
    "principle": {
      "body": "形参表里星号的位置决定语法。*args 是位置收集器：调用时先按顺序把位置实参填给星号之前的形参，剩下的全部按顺序装进一个新建的元组绑定给 args；一个都不剩也合法，此时 args 是空元组。**kwargs 是关键字收集器：名字不在形参表中的关键字实参都装进一个新建的字典，键取自实参的名字，因此必然是字符串，用 f(**{1: 2}) 传整数键，调用在绑定阶段就失败。两者同时出现时顺序固定：常规参数、*args、仅关键字参数、**kwargs。\n\n一个裸 * 不带名字，只起分隔作用：它后面出现的所有参数都变成仅关键字参数，位置实参一律无法填入。这类参数的用途是加一个开关或选项，让调用点 run(job, retries=3) 自带说明，而不必让读者记住第几个位置是什么意思。设计动机也在这里：位置参数便宜但不可读，关键字参数可读但要查名字，仅关键字参数把「必须写清楚」变成语法强制，并且允许在不破坏既有位置调用的前提下给旧函数追加新参数。\n\n代价是收集之后签名对外不可见。装饰器普遍写成 def wrapper(*args, **kwargs)，它在语法上接受任何实参，参数名拼错、数量不对都不会在包装层报错，而是一路透传到内层才抛 TypeError，堆栈里多出一层与错误无关的 wrapper 帧。类型检查器能读 *args 的注解，但读不出「转发给谁」，所以包装层的约束基本靠文档。\n\n还有两个边界：kwargs 是新字典，改它不影响调用方手里的字典，但值仍是同一批对象，改字典内部的列表会外泄；转发时若 args 与 kwargs 覆盖同一个形参，会触发同一参数被赋值两次的 TypeError，而不是后者静默覆盖前者。\n\n可验证判据：def g(a, *args, b, **kw) 在 g(1, 2, 3, b=4, c=5) 下得到 args 为 (2, 3)、kw 为 {'c': 5}；g.__code__.co_kwonlyargcount 等于 1，说明 b 已被编译成仅关键字参数。",
      "source": null,
      "pitfalls": [
        "以为 *args 收集到的是列表，对它调用 append 直接 AttributeError，元组没有这个方法",
        "在 *args 后面继续写普通位置参数，以为还能按位置传，实际它已经变成仅关键字参数",
        "包装器用星号吞掉全部实参，参数名拼错时不报错，错误延迟到内层函数才出现",
        "把 **kwargs 收到的字典当成调用方原来那本字典，改它却找不到调用方看到的变化"
      ]
    },
    "objective": [
      {
        "id": "03-01-03-o1",
        "q": "函数定义 def f(a, *args, b, **kw) 里的 b 属于哪一类参数？",
        "options": [
          "普通位置参数，可以按位置也可以按关键字传",
          "带默认值的关键字参数，不传就自动取 None",
          "仅关键字参数，只能按名字传，按位置传会报错",
          "可变参数，会把多余的位置实参收进去"
        ],
        "answer": 2,
        "explain": "A 忽略了 b 位于 *args 之后，位置实参在收集阶段就已经被 args 吃掉；B 凭空假设有默认值，签名里 b 没有任何默认值，不传就报缺参；D 把收集器与仅关键字参数混为一谈，收集器是 args。C 正确。",
        "tag": "concept"
      },
      {
        "id": "03-01-03-o2",
        "q": "调用绑定阶段收集关键字实参时，为什么 **kwargs 收到的键一定是字符串？",
        "options": [
          "关键字实参在语法上就是「名字=值」，名字来自标识符，双星号展开时也强制键为字符串",
          "因为 CPython 会在收集前把所有键用 str() 转成字符串再存进去",
          "因为字典的键必须是字符串，其他类型根本无法哈希",
          "因为解释器先按键排序再写进字典，排序过程要求键是字符串"
        ],
        "answer": 0,
        "explain": "B 以为会自动转换，实际传非字符串键是直接抛 TypeError 而不是悄悄转成字符串；C 说错字典的约束，字典接受任意可哈希键，只是关键字收集这一层要求字符串；D 与排序无关。A 才对。",
        "tag": "principle"
      },
      {
        "id": "03-01-03-o3",
        "q": "有人写 def push(*args): args.append(1)，然后调用 push(1)，会发生什么？",
        "options": [
          "正常执行，args 里会多出一个 1",
          "抛 TypeError，因为 push 只接受一个位置参数",
          "正常执行但返回 None，调用方拿不到结果",
          "抛 AttributeError，args 是元组，没有 append 方法"
        ],
        "answer": 3,
        "explain": "A 把收集结果当成列表，实际收集产物是不可变元组；B 找错了异常类型，任意数量的位置实参都能收，问题在方法缺失；C 描述的是没有 return 时的返回值语义，与这里的崩溃无关。D 才是真实异常。",
        "tag": "pitfall"
      },
      {
        "id": "03-01-03-o4",
        "q": "下面代码输出什么？\n\ndef g(a, *args, b, **kw):\n    return a, args, b, kw\n\nprint(g(1, 2, 3, b=4, c=5))",
        "options": [
          "(1, [2, 3], 4, {'c': 5})",
          "(1, (2, 3), 4, {'c': 5})",
          "(1, (2, 3), 4, {'b': 4, 'c': 5})",
          "抛 TypeError，因为 b 没有默认值"
        ],
        "answer": 1,
        "explain": "A 把 args 当成列表，收集产物是元组；C 把 b 也算进 kw，b 是已声明的仅关键字形参，不会再进收集器；D 说会报缺参，实际已经按名字给了 b=4。B 才是实际输出。",
        "tag": "practice"
      },
      {
        "id": "03-01-03-o5",
        "q": "要给一个已有函数新增可选开关 dry_run，同时不影响现有的按位置调用的调用方，最合适的签名改法是？",
        "options": [
          "def run(job, *, dry_run=False)，用裸星号把它变成仅关键字参数",
          "def run(job, dry_run=False)，直接追加在形参表最后",
          "def run(*args, **kwargs)，把全部参数收起来后自己解析",
          "def run(job, dry_run)，强制调用方必须传这个开关"
        ],
        "answer": 0,
        "explain": "B 虽然多数调用不受影响，但把开关暴露成位置参数，后续调用容易靠顺序误传布尔值；C 让签名彻底模糊，调用方看不出该传什么；D 立刻迫使所有调用方改代码。A 用裸星号隔离，既强制写明名字又不干扰位置调用。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "03-01-03-s1",
        "task": "实现一个日志函数，签名同时包含常规参数、*parts 收集、两个仅关键字参数与 **meta 收集；再实现 traced 装饰器记录每次调用的实参并原样转发，用断言验证收集内容、仅关键字约束与转发结果。",
        "scaffold": "def log_message(level, *parts, sep=' ', prefix='[log]', **meta):\n    # parts 收集多余位置实参，sep/prefix 仅关键字，meta 收集其余关键字\n    pass\n\n\ndef traced(fn):\n    # 记录 (args, kwargs) 后调用 fn\n    pass\n\n\nif __name__ == '__main__':\n    print(log_message('INFO', 'user', 'login'))",
        "solution": "def log_message(level, *parts, sep=' ', prefix='[log]', **meta):\n    '''parts 收位置实参，sep 与 prefix 只能按名字传，meta 收其余关键字。'''\n    body = sep.join(str(part) for part in parts)\n    tail = ' '.join(f'{key}={value}' for key, value in sorted(meta.items()))\n    line = f'{prefix} {level}: {body}'\n    return f'{line} | {tail}' if tail else line\n\n\ndef traced(fn):\n    '''只负责记录，再原样转发，不假设内层签名。'''\n    calls = []\n\n    def wrapper(*args, **kwargs):\n        calls.append((args, dict(kwargs)))\n        return fn(*args, **kwargs)\n\n    wrapper.calls = calls\n    return wrapper\n\n\n@traced\ndef area(width, height, *, unit='m'):\n    return width * height\n\n\ndef main() -> None:\n    assert log_message('INFO', 'user', 'login') == '[log] INFO: user login'\n    assert log_message('WARN', 'disk', sep='-', prefix='!!', host='db1') == '!! WARN: disk | host=db1'\n    assert log_message('DEBUG').endswith('DEBUG: ')\n\n    # parts 是元组：不可追加\n    assert isinstance(log_message.__code__, object)\n    assert area(2, 3) == 6\n    assert area(2, height=3, unit='cm') == 6\n    assert area.calls[0] == ((2, 3), {})\n    assert area.calls[1] == ((2,), {'height': 3, 'unit': 'cm'})\n\n    # unit 是仅关键字参数，第三个位置实参必须报错\n    try:\n        area(2, 3, 4)\n    except TypeError:\n        pass\n    else:\n        raise AssertionError('仅关键字参数不能被位置实参填充')\n\n    # 包装后对内只剩收集器，签名信息丢失\n    import inspect\n    assert set(inspect.signature(area).parameters) == {'args', 'kwargs'}\n\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否说清 log_message 的 level 与 parts 分工：星号之前的按位置、星号之后的按顺序收集",
          "sep 与 prefix 能否只靠名字传入，按位置传入时是否报错",
          "traced 记录的 args 是否为元组、kwargs 是否为当时实参的副本",
          "包装之后内层函数的参数名能否再被 inspect 读到，是否理解这是转发的代价"
        ],
        "hints": [
          "先把形参表按星号切段，标出哪一段受位置实参影响、哪一段只受关键字影响",
          "转发时不要手动拼参数，直接 *args 与 **kwargs 交给内层函数"
        ]
      }
    ]
  },
  "03-01-04": {
    "concept": {
      "oneLine": "调用时先按位置占位再按名字填空，同一个形参被填两次就在绑定阶段直接报错",
      "points": [
        "位置实参按出现顺序填给形参表左侧的名字，关键字实参按名字精确匹配，匹配不到且没有收集器就报错",
        "调用处的 *seq 把序列拆成多个位置实参，**mapping 把字典拆成多个关键字实参，展开后仍走同一套绑定规则",
        "某个形参已被位置实参占住、又在关键字实参里出现一次，抛的是同一参数被赋值两次的 TypeError",
        "位置实参多于可接收的位置形参、或缺少没有默认值的形参，都在函数体执行之前抛 TypeError",
        "位置实参不能写在关键字实参之后，这种写法在编译阶段就是 SyntaxError，比绑定错误更早失败"
      ],
      "terms": [
        {
          "name": "实参绑定",
          "def": "调用时把实参与形参配对的过程，发生在函数体执行之前，配不上就抛 TypeError"
        },
        {
          "name": "参数展开",
          "def": "调用处的星号把容器拆成多个实参，与定义处的收集方向正好相反"
        },
        {
          "name": "绑定阶段失败",
          "def": "在进入函数体之前就因为实参对不上形参而失败，函数内一行代码都不会执行"
        },
        {
          "name": "仅关键字传参",
          "def": "只能用名字等于值的形式填充的形参，位置实参无法覆盖它"
        }
      ]
    },
    "principle": {
      "body": "调用表达式先求实参，再做绑定。位置实参按书写顺序排成一列，关键字实参收成一份名字到值的映射；写了 *seq 就把序列逐个展开成位置实参，写了 **mapping 就把字典展开成关键字实参，混写时按书写顺序拼接。随后函数对象拿到这一列位置实参与这份关键字映射，按固定顺序填空：先从左到右把位置实参填给还能接收位置实参的形参，剩下的要么交给 *args，要么报位置参数过多；再逐个处理关键字实参，按名字精确匹配形参，匹配不到就交给 **kwargs，没有收集器就报意外的关键字参数；最后检查是否还有形参空着且没有默认值，缺了就报缺少必需参数。\n\n这个顺序解释了两类高频报错的区别。同一个形参既被位置实参占了、又出现在关键字实参里，绑定阶段就发现冲突，抛的是同一参数被赋值两次，说明实参总数够了，问题在重复；而缺少必需参数说明还有形参空着，可能与重复同时出现。二者都在函数体执行之前抛出，函数体里的打印与日志一条都不会运行，所以看到函数里一句日志都没打时，应当先怀疑绑定而不是函数逻辑。\n\n为什么不让后者覆盖前者？因为覆盖会掩盖调用方的错误：按位置传了一个值、又按名字传了一个值，通常意味着参数顺序被记错，或重构时漏改了某一处，静默取其中之一会让错误以错误结果的形式流到下游。在绑定阶段失败，等于把报错点挪到最接近出错代码的位置，堆栈也只有一层。\n\n另外两个边界值得记住：** 展开的映射键必须是字符串，用整数键直接报错；多个 ** 展开出现同名键时，同样按重复赋值处理。语法层面还有一条更早的约束：位置实参不能跟在关键字实参后面，那种写法在编译阶段就失败。\n\n可验证判据：对 def f(a, b=0)，f(1, a=2) 报重复赋值、f() 报缺少必需参数、f(1, 2, 3) 报位置实参过多，三者异常消息互不相同。",
      "source": null,
      "pitfalls": [
        "调用时既按位置又按关键字传同一个参数，报错只说重复赋值，容易被误读成函数缺参数",
        "用双星号展开的字典带了非字符串键，绑定阶段直接 TypeError，而字典本身看起来完全正常",
        "给形参改名后只改了函数定义、没改关键字调用方，运行到那一行才抛意外的关键字参数",
        "以为位置实参过多会被静默截断，实际直接 TypeError，函数体一行都不会执行"
      ]
    },
    "objective": [
      {
        "id": "03-01-04-o1",
        "q": "调用处写 f(*seq) 与定义处写 def f(*args) 里的星号，作用方向有何不同？",
        "options": [
          "两者作用相同，都是把参数收集成一个元组",
          "调用处负责收集，定义处负责展开，方向与通常说的相反",
          "两者都只对关键字参数生效，与位置参数无关",
          "调用处的星号把序列拆成多个位置实参，定义处的星号把多余位置实参收成元组"
        ],
        "answer": 3,
        "explain": "A 把两个方向混成一个，收集发生在定义侧；B 正好说反，调用侧是展开、定义侧是收集；C 把位置参数排除掉，二者处理的恰恰都是位置实参。D 才描述清楚这一对反向操作。",
        "tag": "concept"
      },
      {
        "id": "03-01-04-o2",
        "q": "调用 f(1, a=2) 时，解释器在哪一步发现问题、报出的是哪一类错误？",
        "options": [
          "函数体执行到一半，报 UnboundLocalError",
          "实参绑定阶段，报同一参数被赋值两次的 TypeError",
          "编译这个调用表达式时，报 SyntaxError",
          "函数返回时，报缺少返回值的 ValueError"
        ],
        "answer": 1,
        "explain": "A 把绑定错误拖到执行期，实际函数体一行都没跑；C 说成语法错误，这种写法语法完全合法，只是绑定语义冲突；D 与返回值无关。B 正确：冲突在绑定阶段暴露。",
        "tag": "principle"
      },
      {
        "id": "03-01-04-o3",
        "q": "函数签名是 def send(msg, to, subject='')，某处调用 send(msg='hi', 'a@b')，会发生什么？",
        "options": [
          "正常执行，解释器会自动把那个位置实参对应到 to",
          "正常执行，关键字实参的优先级高于位置实参",
          "抛 SyntaxError，位置实参不能写在关键字实参之后",
          "抛 TypeError，因为 msg 已被占用，位置实参无处可填"
        ],
        "answer": 2,
        "explain": "A 以为解释器会自动对齐，位置实参在语法上不能跟在关键字实参后面；B 同样忽略了语法层面的顺序限制；D 描述的是绑定冲突，但这个表达式根本到不了绑定阶段。C 才对：这是语法错误，代码加载时就失败。",
        "tag": "pitfall"
      },
      {
        "id": "03-01-04-o4",
        "q": "下面代码输出什么？\n\ndef f(a, b=2, *args, **kw):\n    return a, b, args, kw\n\nprint(f(*[1], **{'b': 3}, **{'c': 4}))",
        "options": [
          "(1, 3, (), {'c': 4})",
          "(1, 2, (), {'b': 3, 'c': 4})",
          "抛 TypeError，因为 b 被位置与关键字同时指定",
          "(1, 3, (3, 4), {'c': 4})"
        ],
        "answer": 0,
        "explain": "B 以为关键字 b 会进收集器，而 b 是已声明的形参，会被精确匹配；C 误判冲突，位置实参只有一个 1，只占了 a；D 把关键字展开当成位置实参塞进 args。A 才是结果：b 取到 3，多余关键字 c 进 kw。",
        "tag": "practice"
      },
      {
        "id": "03-01-04-o5",
        "q": "一个被大量调用的库函数要新增可选行为参数，既要让调用处自解释，又不破坏现有按位置传参的调用方，最合适的做法是？",
        "options": [
          "把新参数插在形参表第二位，让最常用的选项排在前面",
          "用 **kwargs 收下所有关键字，再在里面按名字取新参数",
          "把新参数追加到末尾并保持默认值，文档里建议按关键字传",
          "直接加到形参表末尾并去掉默认值，强制调用方显式传入"
        ],
        "answer": 2,
        "explain": "A 插在中间会改变既有位置实参的含义，老调用方静默传错值；B 让签名失去约束，拼错名字不会报错；D 去掉默认值等于让所有调用方立刻改代码。C 保持签名兼容，只在需要时按名字传，风险最小。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "03-01-04-s1",
        "task": "用一个固定签名的函数触发四种传参失败形态：位置实参过多、缺少必需参数、同一参数重复赋值、意外的关键字参数，分别捕获 TypeError 并打印可区分的消息；同时用断言验证 * 与 ** 展开的正确用法。",
        "scaffold": "def book(room, guest, nights=1, *, breakfast=False):\n    return {'room': room, 'guest': guest, 'nights': nights, 'breakfast': breakfast}\n\n\ndef probe(label, call):\n    # 执行一次调用，把异常类型与消息抓出来\n    pass\n\n\nif __name__ == '__main__':\n    print(book('A1', 'tom'))",
        "solution": "def book(room, guest, nights=1, *, breakfast=False):\n    return {'room': room, 'guest': guest, 'nights': nights, 'breakfast': breakfast}\n\n\ndef probe(label, call):\n    '''执行一次调用，把异常类型与消息抓出来，便于对比各种失败形态。'''\n    try:\n        result = call()\n    except TypeError as exc:\n        print(f'{label}: TypeError -> {exc}')\n        return 'TypeError'\n    else:\n        print(f'{label}: ok -> {result}')\n        return 'ok'\n\n\ndef main() -> None:\n    # 三种正确写法\n    assert book('A1', 'tom')['nights'] == 1\n    assert book('A1', 'tom', 3, breakfast=True)['breakfast'] is True\n    assert book(*('A1', 'tom'), **{'nights': 2})['nights'] == 2\n\n    outcomes = {\n        'too many positional': probe(\n            'too many positional', lambda: book('A1', 'tom', 2, True)\n        ),\n        'missing required': probe('missing required', lambda: book('A1')),\n        'duplicate value': probe(\n            'duplicate value', lambda: book('A1', room='A2')\n        ),\n        'unexpected keyword': probe(\n            'unexpected keyword', lambda: book('A1', 'tom', dinner=True)\n        ),\n        'non-string key': probe(\n            'non-string key', lambda: book(**{'A1': 1, 2: 3})\n        ),\n    }\n\n    assert set(outcomes.values()) == {'TypeError'}, '五种形态都必须在绑定阶段失败'\n\n    # 失败发生在进入函数体之前：函数里的代码没有任何机会执行\n    assert book('A1', 'tom', nights=2)['nights'] == 2\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "四种失败形态的异常消息能否各自区分，能否说出它们分别在绑定流程的哪一步产生",
          "能否用一句话解释为什么这些错误发生时函数体里的打印一条都没出现",
          "展开写法 book(*(...), **{...}) 是否与逐项书写等价",
          "非字符串键那条是否真的是 TypeError，而不是被静默转成字符串"
        ],
        "hints": [
          "把绑定想成两步填空：先排位置，再按名字，最后检查有没有空位",
          "写 probe 时把「调用」包进 lambda 延迟执行，否则异常在传参时就已经抛出"
        ]
      }
    ]
  },
  "03-01-05": {
    "concept": {
      "oneLine": "可变的默认值只有一份，函数因此带上了跨调用、跨线程共享的隐藏状态",
      "points": [
        "默认值是函数对象的属性而不是每次调用新建，列表、字典、集合这类容器被所有调用共用同一个实例",
        "共享意味着状态会累积：上一次调用追加的元素，下一次调用还能看到，结果依赖调用历史",
        "None 哨兵是标准修法：默认写 None，函数体判空后新建容器，语义不变而对象各次独立",
        "含可变成分的不可变默认值同样会漏，判据是默认对象内部有没有可被修改的引用",
        "把可变默认值当缓存用是另一条岔路，递归、回调与多线程场景下会写坏同一份数据"
      ],
      "terms": [
        {
          "name": "可变默认值",
          "def": "在 def 求值阶段创建的列表或字典等对象，被所有调用共享同一份"
        },
        {
          "name": "None 哨兵",
          "def": "用 None 表示调用方没有给值，在函数体内新建容器再使用，是通用修法"
        },
        {
          "name": "隐藏状态",
          "def": "不在签名里体现、却随调用历史变化的函数内部数据，调试时最难定位"
        },
        {
          "name": "共享可变对象",
          "def": "多个名字或多次调用指向同一个容器，任何一处修改对其他所有使用方可见"
        }
      ]
    },
    "principle": {
      "body": "把 def f(acc=[]) 拆开看：def 执行时创建一个空列表塞进 f.__defaults__；此后每次调用 f()，绑定逻辑发现调用方没给 acc，就从 __defaults__ 里取出那个对象填进去。取的是引用，不是副本。所以函数体里 acc.append 改的是挂在函数对象上的那一份容器，第二次调用进来看到的是同一个已经非空的列表。这个行为在单进程里表现为函数记住了上次的结果，在多线程里表现为并发写同一个列表、顺序随机，在测试里表现为用例之间互相污染。\n\n要判断真假只需观察 f.__defaults__[0] 的 id 在多次调用之间是否变化，不变即共享。另一条判据是看结果是否依赖调用次数：f(1) 之后再 f(2)，如果得到 [1, 2] 而不是 [2]，共享就在起作用。\n\n为什么语言不替我们复制？因为复制本身要定义语义：浅拷贝还是深拷贝、任意自定义对象怎么复制、每次调用都复制的开销算谁的。默认值表达式的含义就是「这个对象」，替用户复制会让「刻意共享一份配置」的写法失效，也会给每次调用增加一层开销。代价是把「想要新容器」的责任交给使用者，于是 None 哨兵成为标准写法：默认写 None，函数体第一行判空后新建，签名语义变成不传就各次独立。\n\n边界有两处。默认值若不可变（None、整数、字符串、元组），共享完全无害，因为没有修改路径；但不可变容器里装着可变对象时照样会漏，元组里的那个列表仍然能被追加。另外，用可变默认值当缓存虽然常能跑通，但在重入（递归、回调）与并发下会写坏数据，收益远小于风险。\n\n可验证判据：连续调用三次 f(i) 后打印 f.__defaults__[0]，得到累积了三个元素的列表；换成哨兵版本，三次调用各自得到单元素列表，且三次结果的 id 互不相同。",
      "source": null,
      "pitfalls": [
        "用空列表做默认值来累积结果，第二次调用带着上次的元素，单测单独跑正常、一起跑就错",
        "以为默认值只影响本次调用，线上多线程写同一个默认字典，出现随机丢失的键",
        "把默认列表换成只含一个列表的元组想规避陷阱，内层列表仍可修改，问题照旧发生",
        "拿默认字典当记忆化缓存，函数重入或并发时互相覆盖，结果时对时错且难以复现"
      ]
    },
    "objective": [
      {
        "id": "03-01-05-o1",
        "q": "def f(acc=[]) 里，两次调用 f() 拿到的 acc 是什么关系？",
        "options": [
          "两次调用各自新建一个空列表，互不影响",
          "第二次调用拿到的是第一次的副本，内容相同但对象不同",
          "两次调用拿到同一个列表对象，第一次的修改对第二次可见",
          "第一次是新建对象、第二次才开始复用，所以只有后续调用受影响"
        ],
        "answer": 2,
        "explain": "A 假设默认值每次调用重建，实际只在 def 时创建一次；B 把复用说成浅拷贝，取引用不是复制；D 编了一条不存在的分界，第一次调用用的也是同一份。C 正确。",
        "tag": "concept"
      },
      {
        "id": "03-01-05-o2",
        "q": "默认列表只被创建一次的根因，落在解释器的哪个动作上？",
        "options": [
          "def 执行时求值默认值表达式，结果存进函数对象的 __defaults__，调用只做读取",
          "调用时按签名重新构造默认值，然后缓存进当前栈帧",
          "编译函数体时预分配一个列表常量，作为字节码常量池的内容",
          "第一次调用后把实参写回形参表，后续调用沿用更新后的形参表"
        ],
        "answer": 0,
        "explain": "B 把求值挪到调用期，调用阶段只从 __defaults__ 取已有对象；C 把默认值当成常量池里的字面量，__defaults__ 存的是独立元组；D 描述的写回机制并不存在。A 命中真实位置。",
        "tag": "principle"
      },
      {
        "id": "03-01-05-o3",
        "q": "同事写 def f(x=([],))，执行 f()[0].append(1)，这个「元组默认值」能规避可变陷阱吗？",
        "options": [
          "能，元组本身不可变，所以它的元素也无法被修改",
          "不能，元组本身不可变，但它持有的列表仍然可以被追加",
          "能，因为元组不可哈希，解释器会拒绝创建共享对象",
          "不能，因为元组默认值在 def 阶段会被自动转成列表"
        ],
        "answer": 1,
        "explain": "A 把外层不可变当成整体不可变，可变性要看最内层有没有修改路径；C 与本问题无关，可哈希与否不影响内部列表；D 编造了自动转换，没有任何这种转换。B 才说对了嵌套可变性。",
        "tag": "pitfall"
      },
      {
        "id": "03-01-05-o4",
        "q": "下面代码打印什么？\n\ndef collect(item, bucket=[]):\n    bucket.append(item)\n    return bucket\n\nprint(collect(1), collect(2), collect(3))",
        "options": [
          "[1] [2] [3]",
          "[1] [1] [1]",
          "[1] [2] [3]，但三次返回的是同一个对象",
          "[1, 2, 3] [1, 2, 3] [1, 2, 3]"
        ],
        "answer": 3,
        "explain": "A 假定每次调用独立，正是可变默认值不成立的那个假设；B 以为每次只保留首个元素；C 前后自相矛盾，共享一份就不可能各自只有一项。D 正确：三次都返回同一个已累积到三个元素的列表。",
        "tag": "practice"
      },
      {
        "id": "03-01-05-o5",
        "q": "工具函数需要接受调用方可选的筛选条件列表，未传时视为不做筛选，最稳妥的签名设计是？",
        "options": [
          "def query(rows, filters=[])，空列表刚好表示不筛选",
          "def query(rows, filters=None)，函数体内把 None 换成空列表",
          "def query(rows, filters=set())，用空集合表示不筛选",
          "def query(rows, filters=frozenset())，冻结之后就不会被改"
        ],
        "answer": 1,
        "explain": "A 的空列表被所有调用共享，任何追加都会污染后续调用；C 换成集合仍是在 def 时创建的可变对象，共享问题原样保留；D 的 frozenset 虽然不可变，却把没传与传了空集合混成同一状态，调用方也被迫使用不可变类型。B 用哨兵把构造推迟到调用期。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "03-01-05-s1",
        "task": "写两个分组函数做对照：先写使用可变默认值的错误版本并用断言证明三次调用共享同一个字典，再写 None 哨兵版本并证明每次调用各自独立；最后用 id() 说明默认对象只被创建过一次。",
        "scaffold": "def bad_group(item, groups={}):\n    # 错误示范：字典默认值被所有调用共享\n    pass\n\n\ndef group(item, groups=None):\n    # 正确写法：默认值只做哨兵，容器在调用期创建\n    pass\n\n\nif __name__ == '__main__':\n    print(bad_group('a'))",
        "solution": "def bad_group(item, groups={}):\n    '''错误示范：字典默认值被所有调用共享。'''\n    groups.setdefault('all', []).append(item)\n    return groups\n\n\ndef group(item, groups=None):\n    '''正确写法：默认值只做哨兵，容器在调用期创建。'''\n    if groups is None:\n        groups = {}\n    groups.setdefault('all', []).append(item)\n    return groups\n\n\ndef main() -> None:\n    first = bad_group('a')\n    second = bad_group('b')\n    assert first is second, '两次调用拿到的是同一个字典'\n    assert second == {'all': ['a', 'b']}\n\n    left = group('a')\n    right = group('b')\n    assert left is not right, '哨兵版本每次都新建容器'\n    assert left == {'all': ['a']}\n    assert right == {'all': ['b']}\n\n    # 调用方显式传容器时，函数复用调用方的对象，语义明确\n    shared = {}\n    assert group('x', shared) is shared\n    assert shared == {'all': ['x']}\n\n    # 默认对象前后身份一致，说明只在 def 时创建了一次\n    before = id(bad_group.__defaults__[0])\n    bad_group('c')\n    after = id(bad_group.__defaults__[0])\n    assert before == after\n    assert bad_group.__defaults__[0] == {'all': ['a', 'b', 'c']}\n\n    assert group.__defaults__ == (None,)\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否用 is 断言直接证明错误版本两次返回同一个字典，而不是只看到内容累积",
          "哨兵版本的默认值是否只有 None，__defaults__ 的长度是否为 1",
          "显式传入容器时能否说清此时函数有意复用调用方对象，属于合理共享",
          "能否用 groups.setdefault 的写法解释「共享」是怎样一步步污染到第二次调用的"
        ],
        "hints": [
          "先用 is 比较两次返回值，再打印 id，两条证据指向同一个结论时才算说清",
          "判空之后新建容器，把「什么时候创建」从定义期挪到调用期"
        ]
      }
    ]
  },
  "03-01-06": {
    "concept": {
      "oneLine": "函数体里的名字在调用那一刻才去查表，闭包捕获的是变量槽而不是当时的值",
      "points": [
        "def 只编译函数体并创建对象，函数体内对自由名字的解析动作推迟到每次调用时执行",
        "闭包捕获的是单元格而不是值：多个内层函数共享同一个单元格，看到的是它当前的内容",
        "循环里创建的函数共用一个循环变量，循环结束后它停在最后一个值，于是全部返回同一结果",
        "修复靠把值提前固定：默认参数写成 i=i、用 functools.partial、或让工厂函数为每次迭代造独立作用域",
        "全局名字每次调用都重新查模块字典，所以函数能看到调用前刚被重新绑定的全局变量"
      ],
      "terms": [
        {
          "name": "晚绑定",
          "def": "函数体内的自由名字在调用期才解析，取的是变量当时的绑定而不是定义时的值"
        },
        {
          "name": "自由变量",
          "def": "函数体内使用、既不是局部也不是全局的名字，由外层函数的单元格提供"
        },
        {
          "name": "单元格",
          "def": "闭包用来保存外层变量的槽位，多个内层函数可以共享同一个槽位"
        },
        {
          "name": "早绑定",
          "def": "在定义期就把值固定下来的做法，默认参数与 partial 都属于这一类"
        }
      ]
    },
    "principle": {
      "body": "def 做三件事：编译函数体、创建函数对象、绑定名字。函数体里对名字的引用不会被求值，编译结果只记录这个位置要按局部、自由、全局还是内置去查。因此 def show(): print(version) 在定义时完全不碰 version，直到 show() 被调用，解释器才在模块字典里找到 version 当时的值。这条规则让函数可以引用尚未定义的名字（只要调用发生在定义之后），也让函数自动感知全局变量的重绑定。\n\n闭包把范围收窄到单元格。内层函数引用外层函数的局部变量时，编译阶段为这些变量生成单元格，内层函数对象持有指向单元格的引用。单元格里装的是变量，不是快照：外层变量每次赋值都改同一个单元格，所有引用该单元格的内层函数看到的是同一份内容。循环里 [lambda: i for i in range(3)] 得到的三个函数共享同一个 i 的单元格，循环结束时 i 停在 2，于是三个函数被调用时全部返回 2。这不是 lambda 的缺陷，普通 def 在循环里重建也是同样结果。\n\n为什么这样设计？如果闭包在定义时复制值，计数器这类模式就无法实现：内层函数读到的永远是创建时的初始值，跨调用累计状态得另找机制。捕获变量而不是值，使闭包能表达可变的共享状态，代价就是循环变量这个经典陷阱：读者心里的模型是每次迭代一份值，语言的实际模型是一个变量多次赋值。\n\n边界在于哪些作用域构成闭包。函数嵌套才产生单元格；类体不构成内层函数的作用域，类属性在方法里必须通过实例或类名访问，写在类体里的 lambda 引用类级名字时会被当作全局名去找。模块级名字也不进单元格，它每次调用都从模块字典取最新值。\n\n可验证判据：[f() for f in [lambda: i for i in range(3)]] 得到 [2, 2, 2]；把表达式改成 lambda i=i: i 得到 [0, 1, 2]；对循环里造出的函数检查 __closure__ 的第一个单元格，三个函数拿到的是同一个对象。",
      "source": null,
      "pitfalls": [
        "循环里定义 lambda 或 def 做回调，触发时全部使用循环结束后的最后一个值",
        "在类体里写 lambda 引用类属性，函数体按全局名查找，调用时抛 NameError",
        "用全局变量当函数的隐式参数，调用前被重新绑定后函数行为随之改变，却没人动过函数",
        "以为闭包保存了定义时的值，实际保存的是单元格，后续赋值对已创建的函数同样生效"
      ]
    },
    "objective": [
      {
        "id": "03-01-06-o1",
        "q": "「晚绑定」指的是函数在什么时刻去确定名字对应的对象？",
        "options": [
          "编译函数体时，编译器把名字直接替换成当时的对象引用",
          "创建函数对象那一刻，也就是 def 语句执行完毕时",
          "模块被导入时，导入器统一解析所有函数体里的名字",
          "函数被调用时，按局部、闭包、全局、内置的顺序逐层查找"
        ],
        "answer": 3,
        "explain": "A 把名字解析说成编译期替换，函数体里的名字在字节码里只记录查找方式；B 把定义期与调用期混同，def 阶段不解析函数体；C 编造了导入器统一解析的动作。D 才对，解析发生在每次调用。",
        "tag": "concept"
      },
      {
        "id": "03-01-06-o2",
        "q": "闭包中的内层函数捕获外层变量时，实际保存下来的是什么？",
        "options": [
          "外层变量在定义那一刻的值的深拷贝",
          "外层函数整帧的局部变量字典副本",
          "指向单元格的引用，单元格里装的是变量本身，可被后续赋值改写",
          "变量名到值的映射，键固定，闭包创建后值不再变化"
        ],
        "answer": 2,
        "explain": "A 把捕获说成深拷贝，若真如此计数器模式无法实现；B 复制整帧不成立，闭包只保留被引用的变量槽；D 与 A 同类，都假设值被冻结。C 正确：共享的是单元格，内容随赋值改变。",
        "tag": "principle"
      },
      {
        "id": "03-01-06-o3",
        "q": "下面这段写法里，三个回调最终都会打印同一个数字，根因是什么？\n\nfs = [lambda: i for i in range(3)]",
        "options": [
          "三个 lambda 共享同一个 i 的单元格，循环结束后 i 停在 2",
          "lambda 只能捕获常量，循环变量被自动折成最后一个值",
          "列表推导式的作用域让 i 泄漏成全局变量，值被后续覆盖",
          "range(3) 返回迭代器，lambda 捕获的是那个迭代器本身"
        ],
        "answer": 0,
        "explain": "B 说 lambda 只能捕获常量，而 lambda 捕获的是变量槽；C 方向错了，推导式的作用域恰恰不会把 i 泄漏出去，问题与泄漏无关；D 把捕获对象说成迭代器，函数体引用的是 i 而不是 range 对象。A 命中机制。",
        "tag": "pitfall"
      },
      {
        "id": "03-01-06-o4",
        "q": "下面代码输出什么？\n\nfuncs = []\nfor i in range(3):\n    funcs.append(lambda i=i: i)\nprint([f() for f in funcs])",
        "options": [
          "[2, 2, 2]",
          "[0, 1, 2]",
          "[3, 3, 3]",
          "抛 NameError，因为 i 在循环结束后被删除"
        ],
        "answer": 1,
        "explain": "A 是去掉 i=i 之后的晚绑定结果，这里默认参数在每次迭代时就把值固定了；C 把循环终值算成 3，而 range(3) 停在 2；D 说 i 被删除，循环变量在模块作用域里仍然存在。B 才对。",
        "tag": "practice"
      },
      {
        "id": "03-01-06-o5",
        "q": "要让每个循环生成的回调绑定当次迭代的值，下列方案里最清晰可靠的是哪个？",
        "options": [
          "把循环变量声明成 global，让每次迭代都重新绑定全局名字",
          "在回调里读一个全局变量，调用前把它设成想要的值",
          "用工厂函数为每次迭代创建独立作用域，或把值绑定到默认参数上",
          "把 lambda 换成 def，因为晚绑定只发生在 lambda 上"
        ],
        "answer": 2,
        "explain": "A 改全局声明不改变共享，反而把值暴露给全模块；B 同样靠一个共享变量传递，回调一多就互相覆盖；D 以为晚绑定是 lambda 独有，循环里重建 def 得到同样的共享单元格。C 把值在定义期固定，是唯一不依赖调用时机的做法。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "03-01-06-s1",
        "task": "用循环生成三个「按倍数放大」的函数，先复现三个函数共享循环变量的错误结果，再用默认参数与工厂函数两种方式修正，并用断言与 __closure__ 证明后者各自持有独立的单元格。",
        "scaffold": "def make_broken(factors):\n    # 错误示范：闭包共享同一个循环变量\n    pass\n\n\ndef make_by_default(factors):\n    # 修法一：把值绑成默认参数\n    pass\n\n\ndef make_by_factory(factors):\n    # 修法二：每次迭代调一次工厂，产生独立单元格\n    pass\n\n\nif __name__ == '__main__':\n    print([fn(2) for fn in make_broken([1, 2, 3])])",
        "solution": "def make_broken(factors):\n    '''错误示范：三个闭包共享同一个 factor 单元格。'''\n    funcs = []\n    for factor in factors:\n        funcs.append(lambda value: value * factor)\n    return funcs\n\n\ndef make_by_default(factors):\n    '''修法一：把 factor 绑成默认参数，定义期就固定值。'''\n    funcs = []\n    for factor in factors:\n        funcs.append(lambda value, factor=factor: value * factor)\n    return funcs\n\n\ndef make_by_factory(factors):\n    '''修法二：每次迭代调一次工厂，产生各自的单元格。'''\n\n    def build(factor):\n        return lambda value: value * factor\n\n    return [build(factor) for factor in factors]\n\n\ndef main() -> None:\n    target = [2, 4, 6]\n\n    broken = make_broken([1, 2, 3])\n    assert [fn(2) for fn in broken] == [6, 6, 6], '三个函数共享最后一个 factor'\n    assert broken[0].__closure__[0].cell_contents == 3\n    assert broken[0].__closure__[0] is broken[2].__closure__[0], '共享同一个单元格'\n\n    assert [fn(2) for fn in make_by_default([1, 2, 3])] == target\n    assert [fn(2) for fn in make_by_factory([1, 2, 3])] == target\n\n    # 工厂版本的每个闭包持有各自的单元格\n    cells = [fn.__closure__[0] for fn in make_by_factory([1, 2, 3])]\n    assert len({id(cell) for cell in cells}) == 3\n    assert [cell.cell_contents for cell in cells] == [1, 2, 3]\n\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否用 __closure__ 里的单元格身份说明「共享」发生在哪一层，而不是只说结果一样",
          "默认参数版本为什么能拿到 1、2、3，能否指出求值发生在哪一刻",
          "工厂版本与默认参数版本在可读性和可扩展性上的差别能否各说一条",
          "能否复现类体里引用类级名字报 NameError 的写法，并解释类体不是闭包作用域"
        ],
        "hints": [
          "先打印每个函数的 __closure__ 内容，确认它们指向的是不是同一个单元格对象",
          "把「值在什么时候被固定」当成唯一变量：定义期固定用默认参数，调用期读取就是共享"
        ]
      }
    ]
  },
  "03-02-01": {
    "concept": {
      "oneLine": "内层函数把外层变量封进 cell 续命，重新绑定需 nonlocal 声明",
      "points": [
        "闭包的判据是函数对象上有 __closure__，里面装的是外层变量对应的 cell，不是变量当时的值",
        "外层函数一返回局部栈帧就销毁，被 cell 引用的对象因此活得比栈帧更久，这是闭包能延长对象生命周期的真实原因",
        "只读引用不需要任何声明，一旦函数体里对该名字出现赋值语句，解释器就把它判成本地名，除非显式写 nonlocal 或 global",
        "nonlocal 只能指向外层函数作用域，跳不到模块级；模块级重绑定要用 global，类体也不构成闭包作用域"
      ],
      "terms": [
        {
          "name": "cell 变量",
          "def": "被闭包引用的外层局部变量，值放在独立单元格里而不是留在栈帧上"
        },
        {
          "name": "自由变量",
          "def": "函数体内被引用、却不在本函数绑定的名字，登记在 co_freevars 里"
        },
        {
          "name": "nonlocal",
          "def": "声明该名字的赋值目标是最近一层外层函数作用域，而不是新建一个局部名"
        },
        {
          "name": "晚绑定",
          "def": "闭包捕获的是变量本身，取到哪个值取决于调用那一刻变量指向什么"
        }
      ]
    },
    "principle": {
      "body": "名字归属在编译期一次定死。函数体里只要出现一次对某名字的赋值语句，这个名字在整个函数体内都被登记成本地名，解释器不看它在第几行。内层函数引用的名字本地找不到、却在外层函数的局部名表里时，编译器把外层那个局部变量从普通栈槽提升成 cell，名字写进内层的 co_freevars。外层帧销毁后 cell 仍被内层函数对象持有，值就这样活过了栈帧。\n\n读写由此分岔。读自由变量不需要声明，LEGB 向外找到闭包层的 cell 取出对象。写则不同，内层里写 x = 1 会让编译器把 x 判成本地名，前一行再读它就抛 UnboundLocalError；要改外层那一份必须写 nonlocal x，编译器才会生成写 cell 的指令。\n\n这样设计是因为 Python 只有函数作用域，没有块作用域，名字归属必须在编译期固定才能给每个函数分配定长栈槽。若允许隐式对外层赋值，「这个 x 属于谁」就无法静态判定，语言选择「有赋值即本地」，把跨层写入降级为显式声明的例外。代价是 UnboundLocalError 几乎都出自这一条。\n\n边界有三处。nonlocal 只沿嵌套函数链向外找，找不到就 SyntaxError，跳不到模块级；类体不构成闭包作用域，类体里写的 lambda 看不到类属性；闭包存变量而非快照，循环里建的多个闭包共享同一个 cell，循环结束后全读到终值。可验证判据：f.__code__.co_freevars 给出自由变量名，f.__closure__ 给出等长 cell 元组，cell_contents 取值；把循环变量写成 lambda i=i: i 的默认值就绕开共享。",
      "source": null,
      "pitfalls": [
        "循环里用 lambda 建回调、函数体直接引用循环变量，循环结束后所有回调都吐最后一个值，排查时最容易被误判成随机现象",
        "内层函数里写 x += 1，这一步隐式包含赋值，x 于是被判成本地名，第一次读它就抛 UnboundLocalError",
        "把闭包塞进长生命周期容器当缓存，cell 持有对象引用，被缓存的大对象既不能回收也查不到泄漏源",
        "以为对可变对象做 append 也需要 nonlocal，于是给一个根本没重新绑定的名字加声明，真正的赋值漏了声明"
      ]
    },
    "objective": [
      {
        "id": "03-02-01-o1",
        "q": "判断一个内层函数是否真正构成闭包，下列哪一项是解释器给出的直接依据？",
        "options": [
          "函数对象的 __closure__ 不为空，co_freevars 里列出被引用的外层名字",
          "函数定义写在了另一个函数的缩进块里，嵌套层数大于一层",
          "函数内部读取了外层函数的形参，不需要任何额外条件",
          "函数对象上带有 __name__ 与 __doc__ 这些元数据属性"
        ],
        "answer": 0,
        "explain": "B 只看缩进位置，嵌套函数若完全不用外层变量，__closure__ 就是 None，构不成闭包；C 把「用到外层形参」当充分条件，用到的若是全局名或已在本层绑定，同样没有 cell；D 这组属性所有函数都有，与闭包无关。A 才是编译器与函数对象共同留下的判据。",
        "tag": "concept"
      },
      {
        "id": "03-02-01-o2",
        "q": "外层函数返回之后，内层函数为什么仍然能读到已经离开栈帧的那个变量？",
        "options": [
          "解释器把外层函数的整个栈帧复制了一份挂在内层函数上",
          "外层局部变量被提升为 cell，cell 由内层函数持有，帧销毁不影响它",
          "该变量被自动提升成模块级全局变量，所以随时都能访问",
          "内层函数在第一次调用时重新执行一遍外层函数来还原变量"
        ],
        "answer": 1,
        "explain": "A 把整个帧复制当机制，实际只有被闭包引用的那部分变量进入 cell，帧本体照常回收；C 混淆闭包层与全局层，nonlocal 找的正是闭包这一层而非模块；D 描述的重新执行并不存在，闭包不依赖二次调用外层函数。B 才是引用计数把 cell 留下的实情。",
        "tag": "principle"
      },
      {
        "id": "03-02-01-o3",
        "q": "下面这个函数被调用时抛 UnboundLocalError，最准确的原因是哪一条？\ncount = 0\n\ndef bump():\n    count = count + 1\n    return count",
        "options": [
          "count 定义在模块层，函数内部根本不具备读取它的权限",
          "整数不可变，函数内对它自增必须先用 list 包一层",
          "函数体里出现给 count 的赋值，编译器把整个函数体里的 count 判成本地名",
          "缺少 global 只是一部分，真正的错在没有导入 nonlocal 这个名字"
        ],
        "answer": 2,
        "explain": "A 说反了，模块级名字完全可以被读取，只是不能隐式重绑定；B 把问题归到 int 不可变，换成 list 之后照样因为赋值被判成本地名而报错；D 编造了可导入的 nonlocal，它是关键字不是模块成员。C 才是编译期归属判定的直接后果。",
        "tag": "pitfall"
      },
      {
        "id": "03-02-01-o4",
        "q": "下面代码两次打印分别是什么？\nfuncs = [lambda: i for i in range(3)]\nprint([f() for f in funcs])\n\ndef make():\n    out = []\n    for i in range(3):\n        out.append(lambda i=i: i)\n    return out\nprint([f() for f in make()])",
        "options": [
          "[0, 1, 2] 与 [0, 1, 2]",
          "[0, 0, 0] 与 [2, 2, 2]",
          "[2, 2, 2] 与 [2, 2, 2]",
          "[2, 2, 2] 与 [0, 1, 2]"
        ],
        "answer": 3,
        "explain": "A 以为推导式里每个 lambda 各绑一个独立变量，实际三个闭包共享同一个 cell；B 把第二组的默认参数当成无效写法，i=i 恰恰在定义时把当前值拷进默认值；C 认为两种写法等价，忽略了默认参数在创建时就求值。D 才是实际输出，也是区分晚绑定与早绑定的最小实验。",
        "tag": "practice"
      },
      {
        "id": "03-02-01-o5",
        "q": "循环里要给 5 个按钮分别注册回调，每个回调必须记住自己按钮的序号，下列做法最稳妥的是哪一项？",
        "options": [
          "把序号作为默认参数写进回调签名，定义时立即把该值固化下来",
          "把循环变量保存在模块级全局变量里，回调统一读取全局变量",
          "先把所有回调放进列表，循环结束后再统一遍历补上序号参数",
          "用 nonlocal 在回调里声明循环变量，让所有闭包共享同一份状态"
        ],
        "answer": 0,
        "explain": "B 让模块级名字继续被所有回调共享，循环结束后仍是同一个终值；C 只是把问题推后，补参数时读到的还是结束后的变量；D 用 nonlocal 明确写着共享，正好是晚绑定要避开的那个方向。A 在定义时固化取值，是这类回调最可靠的写法。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "03-02-01-s1",
        "task": "写一个 make_counter 工厂，返回 tick、reset、peek 三个函数，它们共享同一份计数：tick 加一并返回新值，reset 归零并返回零，peek 只读不改。再写 make_multipliers，一次生成 1 到 3 倍的乘法函数列表，用断言验证三个函数的倍率互不影响。",
        "scaffold": "from collections.abc import Callable, Iterable\n\n\ndef make_counter(start: int = 0) -> dict[str, Callable[[], int]]:\n    '''返回 tick / reset / peek 三个共享同一份状态的函数。'''\n    pass\n\n\ndef make_multipliers(factors: Iterable[int]) -> list[Callable[[int], int]]:\n    '''返回与 factors 等长的函数列表，第 k 个函数把入参乘以 factors[k]。'''\n    pass\n\n\nif __name__ == '__main__':\n    counter = make_counter()\n    print(counter['tick'](), counter['tick'](), counter['peek']())",
        "solution": "from __future__ import annotations\n\nfrom collections.abc import Callable, Iterable\n\n\ndef make_counter(start: int = 0) -> dict[str, Callable[[], int]]:\n    '''三个函数共享同一个 cell，因此看到的是同一份计数。'''\n    value = start\n\n    def tick() -> int:\n        nonlocal value\n        value += 1\n        return value\n\n    def reset() -> int:\n        nonlocal value\n        value = 0\n        return value\n\n    def peek() -> int:\n        return value\n\n    return {'tick': tick, 'reset': reset, 'peek': peek}\n\n\ndef make_multipliers(factors: Iterable[int]) -> list[Callable[[int], int]]:\n    '''每个函数用默认参数在创建时固化自己的倍率，彼此不共享变量。'''\n    return [(lambda x, k=k: x * k) for k in factors]\n\n\ndef main() -> None:\n    counter = make_counter()\n    assert counter['tick']() == 1\n    assert counter['tick']() == 2\n    assert counter['peek']() == 2, 'peek 不应该改动计数'\n    assert counter['reset']() == 0\n    assert counter['peek']() == 0\n\n    table = make_multipliers([1, 2, 3])\n    assert [fn(10) for fn in table] == [10, 20, 30]\n    assert table[0](5) == 5 and table[2](5) == 15\n    assert table[0].__defaults__ == (1,), '倍率必须固化在默认值里'\n    assert table[2].__defaults__ == (3,), '倍率固在默认值里'\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否用 f.__code__.co_freevars 与 f.__closure__ 说明 tick 和 peek 看的是同一份状态",
          "连续两次 tick 后 peek 是否返回 2，reset 之后 peek 是否回到 0",
          "make_multipliers 生成的三个函数是否各乘各的倍率，而不是统一乘最后一个",
          "是否没有把循环变量直接写进 lambda 函数体而依赖晚绑定"
        ],
        "hints": [
          "先确定哪些名字需要重新绑定，只有它们的函数体里需要 nonlocal",
          "想要在创建时就把值定下来，可以把值放到默认参数上，而不是留给闭包去捕获变量"
        ]
      }
    ]
  },
  "03-02-02": {
    "concept": {
      "oneLine": "@dec 等价于 f = dec(f)，替换发生在 def 执行的那一刻",
      "points": [
        "装饰在定义时执行一次，包装函数在每次调用时执行，两者停在同一个函数名上互不干扰",
        "包装层要接收 *args 与 **kwargs 原样转发，签名写死时多传一个关键字就会在包装层抛 TypeError",
        "functools.wraps 复制 __name__、__doc__、__module__ 等元数据并挂 __wrapped__，反射工具靠它穿透到原函数",
        "@ 与手写 f = dec(f) 完全等价，把装饰器摊成一句赋值语句就能看清返回值被谁接住"
      ],
      "terms": [
        {
          "name": "高阶函数",
          "def": "接收函数作为参数或返回函数的函数，装饰器只是它的一个具体用法"
        },
        {
          "name": "包装函数",
          "def": "装饰器内部定义、顶着原函数名字对外暴露的那层壳，负责前后处理与转发"
        },
        {
          "name": "__wrapped__",
          "def": "wraps 挂在包装函数上的反向指针，指向被包装的原函数，inspect 靠它还原签名"
        },
        {
          "name": "元数据",
          "def": "函数对象上的 __name__、__doc__、__module__ 等描述信息，包装会默认把它们换掉"
        }
      ]
    },
    "principle": {
      "body": "@ 是纯语法调整：@dec 加在 def f() 前，等价于定义完再写一句 f = dec(f)。执行时机是那条 def 被执行的时刻，模块导入跑到这里跑一次，函数体内的嵌套 def 每调用外层函数跑一次。装饰器顶层（不是包装函数内部）的代码只在定义时执行一次。\n\n装饰器返回什么，名字就绑什么。返回新建的包装函数最常见；返回原函数等于什么都不做；返回非可调用对象，之后调用得到 TypeError。包装层的契约是接住调用方原本会传的一切参数，所以签名通常写成 wrapper(*args, **kwargs) 再原样转发；写死形参时多传一个关键字就报错，报错位置却在包装层。\n\n动因是统一插入横切逻辑：日志、计时、重试、缓存、权限检查都要在调用前后做事，逐个函数改写会把业务代码淹掉。代价是每层包装多一次函数调用，真正的函数被藏进闭包，调试器、traceback、签名内省都多一层。\n\n不带 wraps 的后果可验证：__name__ 变成 wrapper，__doc__ 变 None，inspect.signature 显示 (*args, **kwargs)，文档工具全部失准。wraps 把 __name__、__doc__、__module__、__dict__ 从原函数拷到包装函数并挂 __wrapped__，inspect.unwrap 顺着它剥回原函数。它拷不动 __code__：包装函数的字节码不会因为戴了 wraps 就变成原函数的，co_argcount 仍按 *args 计算。写错层会让 def 直接失败或得到 None。",
      "source": null,
      "pitfalls": [
        "包装函数丢了 *args 与 **kwargs，调用方一传关键字就抛 TypeError，报错位置指向装饰层而不是业务代码",
        "不写 functools.wraps，日志与文档里的函数名全变成 wrapper，用 inspect.signature 取参数得到清一色 *args",
        "把耗时统计写在装饰器顶层而不是包装函数内部，量出来的是一次定义耗时，与每次调用无关",
        "以为装饰器会在每次调用时重新执行，于是在装饰器顶层做初始化，实际只跑过一次"
      ]
    },
    "objective": [
      {
        "id": "03-02-02-o1",
        "q": "关于 @ 这种写法，下列描述与解释器的实际行为一致的是哪一项？",
        "options": [
          "@ 会在函数每次被调用时重新执行一遍装饰器，属于运行时开销",
          "@ 只能装饰模块顶层定义的函数，不能用在类的方法上",
          "@ 把原函数体直接改写成包装函数的函数体，两者合成一个函数对象",
          "@ 只是 f = dec(f) 的语法糖，替换在 def 执行时完成，此后名字已指向包装函数"
        ],
        "answer": 3,
        "explain": "A 把装饰时机错当成调用时机，装饰器顶层每次定义只跑一次；B 与事实相反，类体内的方法完全能被装饰，只是 self 到调用时才绑定；C 以为函数体被就地改写，实际是新建包装函数并重新绑定名字，原函数对象仍被闭包持有。D 才是语法糖的真实含义。",
        "tag": "concept"
      },
      {
        "id": "03-02-02-o2",
        "q": "装饰器不写 functools.wraps 时，下列哪一项是必然发生的后果？",
        "options": [
          "原函数的字节码被包装函数覆盖，行为与原来不再一致",
          "原函数被立即垃圾回收，闭包里只剩包装函数可用",
          "包装函数的 __name__ 与 __doc__ 来自它自己，反射工具读到的是 wrapper",
          "装饰后的函数无法再被调用，必须补上 wraps 才能运行"
        ],
        "answer": 2,
        "explain": "A 说反了，原函数对象保持完整，只是不再被那个名字指向；B 忽略了包装函数闭包持有原函数引用，回收不会发生；D 把元数据缺失夸大成不可调用，不写 wraps 照样能跑。C 才是装饰后最直接可见的变化，也是文档工具失准的根源。",
        "tag": "principle"
      },
      {
        "id": "03-02-02-o3",
        "q": "下面这个计时装饰器在调用 slow() 时会表现成什么样？\nimport time\n\ndef timer(func):\n    start = time.perf_counter()\n    def wrapper():\n        func()\n        print(time.perf_counter() - start)\n    return wrapper\n\n@timer\ndef slow():\n    time.sleep(0.2)",
        "options": [
          "正常打印接近 0.2 秒的耗时，装饰器写法没有问题",
          "打印的耗时接近 0，start 在装饰时就取值，量的是定义到调用之间的间隔",
          "抛 NameError，wrapper 内部访问不到外层的 start",
          "抛 TypeError，因为 wrapper 没有接收 func 这个参数"
        ],
        "answer": 1,
        "explain": "A 只看输出数字没看语义，start 早在装饰时就取好了；C 判断错作用域规则，start 属于闭包层，wrapper 读它合法；D 也没发生，func 同样来自闭包而不是形参。B 描述的才是真实行为，计时点被错放到了装饰期。",
        "tag": "pitfall"
      },
      {
        "id": "03-02-02-o4",
        "q": "执行下面代码，两次 print 分别输出什么？\nimport functools\n\ndef deco(func):\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        return func(*args, **kwargs) * 2\n    wrapper.tag = 'wrapped'\n    return wrapper\n\n@deco\ndef base(x):\n    '''base doc'''\n    return x + 1\n\nprint(base(3), base.__name__, base.__doc__)\nprint(hasattr(base, 'tag'), base.__wrapped__(3))",
        "options": [
          "8 base base doc / True 4",
          "4 wrapper None / True 4",
          "8 wrapper None / False 4",
          "8 base base doc / False 3"
        ],
        "answer": 0,
        "explain": "B 把返回值漏算，装饰器已经乘了 2，同时忘了 wraps 会带回 __name__ 与 __doc__；C 两处都判断错，wraps 复制元数据，tag 是显式挂在包装函数上的会保留；D 算错 __wrapped__ 的指向，它拿到的是未包装的原函数，返回 x + 1 即 4。A 才是全部正确的一组。",
        "tag": "practice"
      },
      {
        "id": "03-02-02-o5",
        "q": "要给一批查询函数统一加上重试与耗时日志，同时要求报错堆栈直接指到业务函数、签名也能被文档工具正确读取，最合适的做法是哪一个？",
        "options": [
          "在每个查询函数体开头手写计时与 try/except 重试逻辑，逐函数复制",
          "写一个带 wraps 的装饰器统一包装，重试与计时都放在包装层里",
          "用元类在类创建时遍历方法并逐条替换成包装后的函数",
          "在调用方统一套一层 while 循环重试，函数本身保持不动"
        ],
        "answer": 1,
        "explain": "A 把横切逻辑复制进每个函数，改一处要动全部副本；C 用元类解决了同等问题却引入更重的机制，类外函数还管不到；D 只处理调用侧的重试，耗时统计与日志仍无处安放。B 用 wraps 保住元数据与签名，正好同时满足堆栈与文档两个要求。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "03-02-02-s1",
        "task": "写一个 trace 装饰器，在每次调用前后各打印一行：进入时打印函数名与参数，退出时打印函数名与耗时；再写 double 装饰器把返回值乘 2，把两者叠加在 add 上，最后用断言验证返回值、__name__ 与 __doc__ 都保住了。",
        "scaffold": "import functools\nimport time\n\n\ndef trace(func):\n    '''打印进出日志，保留原函数元数据。'''\n    pass\n\n\ndef double(func):\n    '''把被装饰函数的返回值乘 2。'''\n    pass\n\n\n@trace\n@double\ndef add(a, b=0):\n    '''返回两数之和。'''\n    return a + b\n\n\nif __name__ == '__main__':\n    print(add(1, 2), add.__name__, add.__doc__)",
        "solution": "import functools\nimport time\n\n\ndef trace(func):\n    '''打印进出日志，保留原函数元数据。'''\n\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        print(f'call {func.__name__} args={args} kwargs={kwargs}')\n        start = time.perf_counter()\n        result = func(*args, **kwargs)\n        print(f'done {func.__name__} in {time.perf_counter() - start:.6f}s')\n        return result\n\n    return wrapper\n\n\ndef double(func):\n    '''把被装饰函数的返回值乘 2。'''\n\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        return func(*args, **kwargs) * 2\n\n    return wrapper\n\n\n@trace\n@double\ndef add(a, b=0):\n    '''返回两数之和。'''\n    return a + b\n\n\ndef main() -> None:\n    assert add(1, 2) == 6, 'double 在内层，结果应当是 (1+2)*2'\n    assert add(1) == 2, '默认参数 b=0 必须照常生效'\n    assert add.__name__ == 'add'\n    assert add.__doc__ == '返回两数之和。'\n    assert hasattr(add, '__wrapped__')\n    assert functools.WRAPPER_ASSIGNMENTS, '确认用的是标准属性清单'\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "add(1, 2) 是否返回 6，并能说清 6 来自哪一层装饰的乘法",
          "add.__name__ 是否仍是 add、__doc__ 是否仍是原函数的文档",
          "包装层签名是否写成 *args 与 **kwargs，带关键字调用时不会抛 TypeError",
          "日志的 enter 与 exit 是否成对出现，且退出行打印的是真实耗时"
        ],
        "hints": [
          "先写不含任何装饰的最小版本，确认 f = dec(f) 这一句回来了什么",
          "想保住元数据，就在包装函数上加 functools.wraps(func)，不要手写属性赋值"
        ]
      }
    ]
  },
  "03-02-03": {
    "concept": {
      "oneLine": "最外层先收装饰器参数并返回真正的装饰器，中间收函数，最内层收调用参数",
      "points": [
        "retry(3) 先被求值成装饰器，再拿它调用被装饰函数，三步分别落在定义期与调用期",
        "最外层少写一层 return，被装饰函数的名字会被绑成 None，调用时报不可调用",
        "装饰器参数被闭包捕获，同一个装饰器作用在不同函数上时各持一份独立配置",
        "@retry 与 @retry() 不是同一件事，前者把函数本身塞进第一个参数位置，后者才走完整三层"
      ],
      "terms": [
        {
          "name": "装饰器工厂",
          "def": "接收配置参数并返回装饰器的函数，是三层结构的最外层"
        },
        {
          "name": "定义期",
          "def": "模块导入或外层函数执行到 def 的那一刻，装饰在这里完成，不在调用时"
        },
        {
          "name": "调用期",
          "def": "包装函数真正执行、拿到调用参数的阶段，最内层在这一阶段运行"
        },
        {
          "name": "闭包捕获",
          "def": "装饰器参数被最内层函数引用，于是每份装饰各留一份独立配置"
        }
      ]
    },
    "principle": {
      "body": "三层结构可以逐步展开。@retry(3) 出现在 def 前时，解释器先求值 retry(3) 得到一个函数，再把它作用在刚定义的 f 上，执行 decorator(f)，得到包装函数并绑定给 f。retry 收配置，decorator 收函数，wrapper 收调用参数。最外层与中间层在定义期跑完，最内层每次调用才跑。\n\n少写一层 return 的后果很具体。retry 忘记 return decorator 就返回 None，名字 f 直接绑成 None，导入能成功，第一次调用才抛 TypeError。另一种错配是定义了三层却按无参方式使用：写成 @retry 而不是 @retry(3)，此时 f 被当成 retries 传进最外层，返回的是还没被调用过的 decorator，行为整体跑偏。\n\n为什么参数要放最外层：函数签名只有一种用途。若让 dec(func, n) 同时承担装配与配置，@ 语法里就分不清哪个位置是函数，@dec 与 @dec(3) 会互相污染。分层把配置和装配拆开，代价是多一层嵌套，读代码时容易数错层，审阅时先数 return 有几层。\n\n边界：参数在定义期求值一次，之后所有调用复用同一份，把可变对象当参数并在包装层里改它，会影响该装饰器下的每一次调用；装饰器参数与被装饰函数的形参同名时，闭包层先被读到。可验证判据：type(retry(3)) 是可调用对象，retry(3)(f) 才是包装后的函数；把 @retry(3) 改成 @retry，f 会从函数变成装饰器内部的 decorator。",
      "source": null,
      "pitfalls": [
        "只写两层却按 @retry(3) 调用，3 被当成 func 传进去，最外层返回的装饰器再被当函数用，第一次调用就报 int 不可调用",
        "最外层忘了 return 内层装饰器，导入阶段不报错，调用阶段才抛 NoneType 不可调用，排查方向常被带偏",
        "把可变列表当装饰器参数并在包装层里 append，同一装饰器下的所有函数共享这份可变状态",
        "装饰器参数与被装饰函数的形参同名，包装层里一改就把配置改掉了，后续调用全部用错值"
      ]
    },
    "objective": [
      {
        "id": "03-02-03-o1",
        "q": "对于 @retry(3) 这种带参数的写法，下列描述正确的是哪一项？",
        "options": [
          "把 retry 加括号只是风格选择，与 @retry 的执行结果完全相同",
          "先求值 retry(3) 得到一个装饰器，再用它去包装被装饰函数",
          "3 会作为调用参数传给被装饰函数，每次调用时一并进入包装层",
          "括号里的参数必须写成关键字形式，否则解释器无法定位装饰目标"
        ],
        "answer": 1,
        "explain": "A 把两种写法当等价，@retry 会把函数本身塞进 retries 位置，结果完全不同；C 混了装饰器配置与调用参数，3 在定义期就被闭包掉了；D 编出一条不存在的语法限制，位置参数完全可用。B 才是这三层的展开顺序。",
        "tag": "concept"
      },
      {
        "id": "03-02-03-o2",
        "q": "带参数的装饰器写成三层嵌套，这三层分别在什么时候执行？",
        "options": [
          "三层都在每次函数被调用时依次执行，全部属于调用期开销",
          "最外层在调用期执行，中间层与最内层在定义期执行",
          "最外层与中间层在装饰发生时执行，最内层在每次调用时执行",
          "最内层在定义期执行一次，把结果缓起来给后续调用复用"
        ],
        "answer": 2,
        "explain": "A 把整个结构推到调用期，而装饰在定义期就完成了；B 把顺序倒置，配置与装配都发生在定义期；D 说最内层在定义期跑，它恰恰是每次调用真正执行的那一层。C 才正确对应三个时机。",
        "tag": "principle"
      },
      {
        "id": "03-02-03-o3",
        "q": "有人写了 def retry(times) 并在内部定义 decorator 与 wrapper，最后却忘记写 return decorator。模块导入成功，第一次调用被装饰函数时会出现什么？",
        "options": [
          "第一次调用正常执行，只是重试次数恒定为一",
          "导入阶段就抛 SyntaxError，因为装饰器缺少返回值",
          "函数会不断重试，直到触发 RecursionError",
          "抛 TypeError，提示 NoneType 不可调用，因为函数名已经被绑成 None"
        ],
        "answer": 3,
        "explain": "A 以为缺返回值只是降级，实际名字已被覆盖成 None，一次都进不去；B 判断错阶段，缺 return 不是语法错误，导入不会失败；C 描述的现象不会出现，没有可调用的包装层就谈不上重试。D 才是真实异常与成因。",
        "tag": "pitfall"
      },
      {
        "id": "03-02-03-o4",
        "q": "执行下面代码，输出是什么？\ndef tag(prefix):\n    def deco(func):\n        def wrapper(*args):\n            return prefix + func(*args)\n        return wrapper\n    return deco\n\n@tag('[a]')\ndef f1(x):\n    return str(x)\n\n@tag('[b]')\ndef f2(x):\n    return str(x)\n\nprint(f1(1), f2(2), f1.__name__)",
        "options": [
          "[a]1 [b]2 wrapper",
          "[a]1 [a]2 wrapper",
          "[a]1 [b]2 f1",
          "[b]1 [b]2 wrapper"
        ],
        "answer": 0,
        "explain": "B 以为两次装饰共享同一份 prefix，实际每次 tag(...) 调用都产生新的闭包；C 忽略了没有 wraps 时名字会变成 wrapper；D 把后一次装饰的配置污染到前一次，闭包之间并不共享。A 才是三处正确结果。",
        "tag": "practice"
      },
      {
        "id": "03-02-03-o5",
        "q": "需要给若干函数统一加上「失败重试 N 次、间隔 0.5 秒」的能力，不同函数要用不同的 N，下列方案最合适的是哪一个？",
        "options": [
          "写一个不带参数的装饰器把 N 写死成 3，需要别的值时复制一份",
          "不用装饰器，在每个函数末尾包一层 for 循环手动重试",
          "写成 retry(times, delay) 的三层装饰器，各函数按需传入自己的参数",
          "用全局变量保存当前的 N，在装饰器里读取，调用前改一下全局值"
        ],
        "answer": 2,
        "explain": "A 固定常量逼出复制粘贴，改策略要动所有副本；B 把重试逻辑塞进每个函数，横切关注点散落各处；D 靠全局变量传配置，调用顺序一变行为就不可预测，并发下更糟。C 让参数在装饰时固化进闭包，各函数互不干扰。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "03-02-03-s1",
        "task": "实现 retry(times, delay) 装饰器：被装饰函数抛 ValueError 时最多重试 times 次，每次间隔 delay 秒，全部失败则抛出最后一次异常；再实现 prefix(tag) 装饰器给返回值加标签，把两者叠起来验证各自的配置互不串味。",
        "scaffold": "import functools\nimport time\n\n\ndef retry(times, delay=0.0, exceptions=(ValueError,)):\n    '''返回装饰器：被装饰函数抛指定异常时最多重试 times 次。'''\n    pass\n\n\ndef prefix(tag):\n    '''返回装饰器：在返回值前面加上 tag。'''\n    pass\n\n\nif __name__ == '__main__':\n    calls = {'n': 0}\n\n    @retry(2)\n    @prefix('[ok]')\n    def flaky():\n        calls['n'] += 1\n        if calls['n'] \u003c 3:\n            raise ValueError('boom')\n        return 'done'\n\n    print(flaky(), calls['n'])",
        "solution": "import functools\nimport time\n\n\ndef retry(times, delay=0.0, exceptions=(ValueError,)):\n    '''返回装饰器：被装饰函数抛指定异常时最多重试 times 次。'''\n\n    def decorator(func):\n        @functools.wraps(func)\n        def wrapper(*args, **kwargs):\n            last = None\n            for attempt in range(times + 1):\n                try:\n                    return func(*args, **kwargs)\n                except exceptions as exc:\n                    last = exc\n                    if attempt \u003c times and delay:\n                        time.sleep(delay)\n            raise last\n\n        return wrapper\n\n    return decorator\n\n\ndef prefix(tag):\n    '''返回装饰器：在返回值前面加上 tag。'''\n\n    def decorator(func):\n        @functools.wraps(func)\n        def wrapper(*args, **kwargs):\n            return tag + func(*args, **kwargs)\n\n        return wrapper\n\n    return decorator\n\n\ndef main() -> None:\n    calls = {'n': 0, 'fail': 0}\n\n    @retry(2, delay=0.0)\n    @prefix('[ok]')\n    def flaky():\n        calls['n'] += 1\n        if calls['n'] \u003c 3:\n            raise ValueError('boom')\n        return 'done'\n\n    assert flaky() == '[ok]done', '前缀在内层，重试只包住 prefix 之后的调用'\n    assert calls['n'] == 3, '两次重试加一次成功'\n\n    @retry(1, delay=0.0)\n    def always_fail():\n        calls['fail'] += 1\n        raise ValueError('nope')\n\n    try:\n        always_fail()\n    except ValueError as exc:\n        assert str(exc) == 'nope'\n    else:\n        raise AssertionError('应当抛出 ValueError')\n    assert calls['fail'] == 2, '一次原始调用加一次重试'\n\n    assert prefix('[x]')(lambda: 'v')() == '[x]v'\n    assert type(retry(1)) is type(prefix(''))\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否说清 retry(2) 与 retry 两种写法分别把什么传给了最外层",
          "always_fail 被调用了几次，是否等于 times 加一",
          "两次重试都失败时抛出的是最后一次的原始异常，而不是自定义的笼统错误",
          "两个装饰器叠加后，prefix 的标签是否只出现在最终返回值上而不影响重试判断"
        ],
        "hints": [
          "先把三层写成显式调用的形式 retry(2)(decorator_target)，确认每一层收的是什么",
          "重试循环里要保留最后一次异常对象，循环结束后把它抛出，而不是在循环内立即 raise"
        ]
      }
    ]
  },
  "03-02-04": {
    "concept": {
      "oneLine": "三个工具分别补元数据、记调用结果、预绑参数，都在改造函数对象",
      "points": [
        "wraps 把原函数的 __name__、__doc__、__module__ 等拷到包装函数上，并挂 __wrapped__ 供 inspect 回溯",
        "lru_cache 用参数构造缓存键，参数必须可哈希；用在实例方法上时 self 会进键，实例因此被长期留住",
        "partial 只做参数预绑定，调用时传入的同名关键字会覆盖预绑值，而且它本身没有 __name__",
        "三者都不修改原函数对象，只产出新的可调用对象或补上属性，原函数依旧能被直接调用"
      ],
      "terms": [
        {
          "name": "记忆化",
          "def": "把参数到结果的映射存下来，命中就直接返回，省掉重复计算"
        },
        {
          "name": "缓存键",
          "def": "由调用参数连同类型标记拼出的可哈希标识，决定两次调用是否算同一次"
        },
        {
          "name": "预绑定",
          "def": "partial 把一部分参数固定在对象里，调用时只需补上剩下的部分"
        },
        {
          "name": "__wrapped__",
          "def": "wraps 挂在包装函数上的反向指针，指向被包装的原函数"
        }
      ]
    },
    "principle": {
      "body": "wraps 做的是属性拷贝：把 __module__、__name__、__qualname__、__annotations__、__doc__ 逐个赋给包装函数，再把原函数的 __dict__ 更新进去，最后设 __wrapped__。它不碰 __code__，字节码与参数个数仍属于包装函数；inspect.signature 能报出原签名，是因为它发现 __wrapped__ 后跟进去读，包装函数并不真的拥有那些参数。\n\nlru_cache 的核心是一张字典：命中返回旧值，未命中调用原函数并存结果。键是带类型标记的元组，f(1) 与 f(1.0) 是两个键；带关键字调用还会在键里插入一段标记，f(1, 2) 与 f(1, b=2) 同样不共键。参数因此必须可哈希，传 list 或 dict 会在构造键时抛 TypeError。maxsize 有限时按最近最少使用淘汰，设 None 则只增不减；cache_info() 与 cache_clear() 分别读计数、清空。\n\npartial 保存 func、args、keywords 三样，调用时把新参数拼在已绑参数之后、新关键字合并覆盖到已绑关键字之上。它不复制函数体、不做签名校验，预绑错位置要等到真正调用才暴露；partial 也没有 __name__，需要 update_wrapper 补。\n\n边界有两条。其一，lru_cache 用在实例方法上，键里含 self，缓存条目持有实例引用，实例永不回收，长跑进程里就是内存泄漏。其二，缓存返回可变对象后调用方就地修改，下次命中拿到被改过的对象。可验证判据：同参数连续调用两次后 cache_info().misses 只增加一次，换个参数才第二次增加。",
      "source": null,
      "pitfalls": [
        "给带 list 参数的函数加 lru_cache，第一次调用就在构造缓存键时抛 TypeError: unhashable type",
        "在实例方法上直接用 lru_cache，self 进入缓存键，实例被缓存条目长期持有，内存只涨不降",
        "以为 f(1, 2) 与 f(1, b=2) 会命中同一条缓存，实际带关键字调用在键里多一段标记，两次都算未命中",
        "缓存返回的 list 被调用方就地修改，之后同参数命中拿到脏数据，表现为结果时对时错"
      ]
    },
    "objective": [
      {
        "id": "03-02-04-o1",
        "q": "functools.wraps 到底做了什么，下列描述最准确的是哪一项？",
        "options": [
          "把原函数的字节码整体复制给包装函数，两者从此行为一致",
          "让包装函数在调用时自动跳过，直接执行被包装的原函数",
          "把名称、文档、模块等元数据拷到包装函数上，并挂一个指回原函数的 __wrapped__",
          "把包装函数注册进模块命名空间，替代原函数的模块级绑定"
        ],
        "answer": 2,
        "explain": "A 混淆属性拷贝与代码拷贝，wraps 不碰 __code__，参数个数仍按包装函数算；B 描述的是恒等装饰器，与元数据无关；D 说的是 def 之后本来就会发生的绑定，wraps 不参与其中。C 才准确概括它完成的两件事。",
        "tag": "concept"
      },
      {
        "id": "03-02-04-o2",
        "q": "lru_cache 判断「这次调用是否命中」的依据是什么？",
        "options": [
          "由本次调用参数连同类型标记拼出的可哈希键是否已在缓存字典里",
          "被装饰函数的 __name__ 与当前调用栈深度是否与上次一致",
          "参数对象的 id() 是否与上一次调用完全相同",
          "缓存条目数是否还没达到 maxsize 指定的上限"
        ],
        "answer": 0,
        "explain": "B 把函数身份当键，而同一函数的不同参数是不同条目；C 用 id 判等会把等值但不同对象当成两次调用，与记忆化语义相反；D 只决定要不要淘汰，不决定命中。A 才是查表的依据，也解释了为什么参数必须可哈希。",
        "tag": "principle"
      },
      {
        "id": "03-02-04-o3",
        "q": "把 lru_cache 直接加在一个接收 list 参数的函数上，第一次调用会发生什么？",
        "options": [
          "正常返回结果，只是这次调用不会被缓存",
          "正常返回结果，缓存以那个 list 的 id 作为键",
          "抛 ValueError，提示参数长度超出缓存键的限制",
          "抛 TypeError: unhashable type，因为构造缓存键时要求参数可哈希"
        ],
        "answer": 3,
        "explain": "A 以为不可哈希只是跳过缓存，实际在构造键这一步就失败，函数体根本没执行；B 说拿 id 当键，实现并不这么做，否则等值对象会重复计算；C 报的异常类型与长度无关。D 才是真实报错与成因。",
        "tag": "pitfall"
      },
      {
        "id": "03-02-04-o4",
        "q": "执行下面代码，两行打印分别是什么？\nimport functools\n\ncalls = []\n\n@functools.lru_cache(maxsize=None)\ndef add(a, b=0):\n    calls.append((a, b))\n    return a + b\n\nprint(add(1, 2), add(2, 1), add(1, 2))\nprint(len(calls), add.cache_info().hits, add.cache_info().misses)",
        "options": [
          "3 3 3 / 2 2 1",
          "3 3 3 / 2 1 2",
          "3 3 3 / 3 0 3",
          "3 3 3 / 3 1 2"
        ],
        "answer": 1,
        "explain": "A 把命中数算成 2，第三次与第一次同键只算一次命中，前两次各算一次未命中；C 认为三次调用互不相同，忽略了重复参数会命中缓存；D 把原函数执行次数也当成 3，命中时不会进入函数体，calls 只追加两次。B 才是正确结果。",
        "tag": "practice"
      },
      {
        "id": "03-02-04-o5",
        "q": "有一个纯函数反复收到相同参数、单次计算耗时明显，但它会接收 list 参数；另一处需要把日志函数的级别参数固定成 INFO 后到处复用。下列组合最合适的是哪一项？",
        "options": [
          "把 list 参数先转成 tuple 再交给 lru_cache 包装，日志用 partial 预绑 level",
          "直接用 lru_cache 包住那个函数，日志改用 lambda 每次现写完整参数",
          "放弃缓存只靠 partial 预绑参数，日志用字符串拼接手动补上级别",
          "用 wraps 同时解决缓存与预绑，日志改由装饰器里的字符串拼接生成"
        ],
        "answer": 0,
        "explain": "B 忽略了 list 不可哈希，第一次调用就抛 TypeError；C 用 partial 解决不了重复计算，缓存需求落空；D 把 wraps 当成万能工具，它只补元数据，既不缓存也不预绑。A 用 tuple 换取可哈希，再用 partial 固化常量参数，两件事各归其位。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "03-02-04-s1",
        "task": "实现 memoize 装饰器：用 functools.wraps 保住元数据，内部按参数缓存结果，命中时打印 hit，并通过 stats() 返回命中与未命中的次数；再用 partial 把 round 的 ndigits 预绑成 2，验证调用时传入的 ndigits 会覆盖预绑值。",
        "scaffold": "import functools\n\n\ndef memoize(func):\n    '''带 wraps 的结果缓存，暴露 stats() 返回 (hits, misses)。'''\n    pass\n\n\nif __name__ == '__main__':\n    @memoize\n    def slow_square(n):\n        '''返回 n 的平方。'''\n        return n * n\n\n    print(slow_square(3), slow_square(3), slow_square.stats())",
        "solution": "import functools\n\n\ndef memoize(func):\n    '''带 wraps 的结果缓存，暴露 stats() 返回 (hits, misses)。'''\n    cache = {}\n    counters = {'hits': 0, 'misses': 0}\n\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        key = (args, tuple(sorted(kwargs.items())))\n        if key in cache:\n            counters['hits'] += 1\n            print('hit')\n            return cache[key]\n        counters['misses'] += 1\n        cache[key] = func(*args, **kwargs)\n        return cache[key]\n\n    def stats():\n        return counters['hits'], counters['misses']\n\n    wrapper.stats = stats\n    wrapper.cache = cache\n    return wrapper\n\n\ndef main() -> None:\n    @memoize\n    def slow_square(n):\n        '''返回 n 的平方。'''\n        return n * n\n\n    assert slow_square(3) == 9\n    assert slow_square(3) == 9\n    assert slow_square.stats() == (1, 1)\n    assert slow_square.__name__ == 'slow_square'\n    assert slow_square.__doc__ == '返回 n 的平方。'\n    assert slow_square.cache == {((3,), ()): 9}\n\n    round_to_2 = functools.partial(round, ndigits=2)\n    assert round_to_2(3.14159) == 3.14\n    assert round_to_2(3.14159, ndigits=4) == 3.1416, '调用时的关键字覆盖预绑值'\n    assert not hasattr(round_to_2, '__name__')\n    functools.update_wrapper(round_to_2, round)\n    assert round_to_2.__name__ == 'round'\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "同参数第二次调用是否只打印 hit 而不重新计算，stats 的命中数是否加一",
          "slow_square 的 __name__ 与 __doc__ 是否被 wraps 完整保留",
          "partial 预绑的 ndigits 是否能被调用时的同名关键字覆盖",
          "能否说清为什么接收 list 的函数不能直接套 lru_cache"
        ],
        "hints": [
          "缓存的键要能区分不同参数组合，先想清楚 kwargs 怎么参与拼键",
          "stats 需要在包装函数内部读到同一份计数，把它定义成闭包再挂到包装函数属性上"
        ]
      }
    ]
  },
  "03-02-05": {
    "concept": {
      "oneLine": "离 def 最近的装饰器先应用，调用时最外层先进、逐层向下穿过",
      "points": [
        "a 与 b 叠加时等价于 a(b(f))，紧贴 def 的 b 先执行，外层 a 拿到的是 b 包装后的结果",
        "调用顺序与装饰顺序相反：最外层包装先进入，逐层剥到原函数，返回时再逐层穿出",
        "缓存放在外层时命中直接返回、内层日志看不到；缓存放内层则日志能记录每一次调用，含命中",
        "叠加多层会加厚调用栈，traceback 与性能剖析里都要多剥几层才能看到业务函数"
      ],
      "terms": [
        {
          "name": "应用顺序",
          "def": "装饰器依次被调用的次序，从最靠近 def 的那一行开始，与书写顺序相反"
        },
        {
          "name": "包裹嵌套",
          "def": "叠加的结果是一层层向内套的包装函数，最外层是最后被应用的那个"
        },
        {
          "name": "穿透",
          "def": "调用时控制权由外层包装交给内层包装直至原函数的流动方向"
        },
        {
          "name": "调用栈深度",
          "def": "每层包装都增加一个栈帧，叠加数量直接抬高排障与性能开销"
        }
      ]
    },
    "principle": {
      "body": "把两行装饰器摊平就能定序。@a 在上、@b 在下，作用在 f 上是 a(b(f))。括号从里往外算，b 先运行、a 后运行；b 处理原始 f，a 处理 b 返回的包装函数。于是有两条互逆的顺序：应用从下往上，调用从上往下。\n\n运行时的形态是一串壳。最外层包装先收到调用参数，做自己的前置动作，把参数转发给下一层；最后一层才真正执行原函数，返回值沿原路逐层加工回去。前置逻辑的顺序与调用顺序一致，后置逻辑的顺序与之相反。日志里常见的现象是 enter A、enter B、执行、exit B、exit A，方向一读就清楚。\n\n顺序为什么重要，缓存最直白。缓存在上层、日志在下层时，命中直接返回，根本不进日志那层，日志里看不到「有一次逻辑调用被省掉」；日志在上层、缓存在下层，每次调用都先记一行再进缓存，日志包含全部调用。两种排法都不算错，取决于要回答「真实计算了几次」还是「业务调用了几次」。缓存键同理：先归一化再缓存，与先缓存再归一化，算出的键不同，命中率明显偏移。\n\n边界：装饰器返回非可调用对象时，叠加会让错误提前到定义期暴露，后面的装饰器收到 None；叠了三层而某层少写 return，只在调用期崩一次，报错位置却在最外层；每层都保留 __wrapped__ 时 inspect.unwrap 能一路剥回原函数，中间某层忘了 wraps，链就在那里断掉。可验证判据：在每层包装里各打印一行标记，按出现次序直接读出两种顺序；对比 f.__wrapped__.__name__ 与 inspect.unwrap(f).__name__，能看出中间层是否漏了 wraps。",
      "source": null,
      "pitfalls": [
        "以为装饰器按书写顺序从上往下应用，把参数归一化放到了缓存外层，缓存键按未归一化参数算，命中率大幅下降",
        "日志放在缓存外层还是内层不加区分，统计到的调用次数与实际计算次数对不上，热点判断直接跑偏",
        "叠加多层后 traceback 里全是包装函数的帧，看错真正抛错的业务位置，把排查引向无辜的调用方",
        "中间某层忘了 wraps，inspect.unwrap 在这里断链，只拿到该层的包装函数而非业务函数"
      ]
    },
    "objective": [
      {
        "id": "03-02-05-o1",
        "q": "关于装饰器的应用顺序，下列说法正确的是哪一项？",
        "options": [
          "按书写顺序从上往下应用，上面那一行先作用到函数上",
          "应用顺序取决于装饰器名字的长度，短的名字先执行",
          "应用顺序与调用顺序一致，都是最外层先进入",
          "按书写顺序从下往上应用，紧贴 def 的那一行最先作用"
        ],
        "answer": 3,
        "explain": "A 把书写顺序当成应用顺序，而展开式 a(b(f)) 里 b 在内层先算；B 凭名字长度排顺序毫无依据，解释器不做这种判断；C 混淆应用与调用，调用确实从最外层开始，应用恰好相反。D 才是展开后的真实次序。",
        "tag": "concept"
      },
      {
        "id": "03-02-05-o2",
        "q": "给 f 叠了两个装饰器 @outer 与 @inner，其中 inner 紧贴 def，调用 f() 时控制权的流动顺序是什么？",
        "options": [
          "原函数 f 先执行，之后再依次经过 inner 与 outer 的包装",
          "outer 层先进、inner 层再进，原函数执行完按相反方向逐层返回",
          "两个包装层并行执行，先后顺序由解释器的调度决定",
          "只有最外层包装会执行，内层包装在装饰阶段已经被合并掉"
        ],
        "answer": 1,
        "explain": "A 把执行方向倒置，包装是包在外层执行的；C 引入不存在的并行语义，装饰只是普通的嵌套函数调用；D 忽略了每层都是独立的包装函数，不会被合并。B 才描述了进入与返回两个相反方向的流动。",
        "tag": "principle"
      },
      {
        "id": "03-02-05-o3",
        "q": "有人把参数归一化做成装饰器 normal 放在内层，把缓存装饰器 cache 放在外层，写成了 @cache 在 @normal 之上。结果缓存键按什么算？",
        "options": [
          "按归一化之前的原始参数算，因为 cache 在最外层先拿到调用参数",
          "按归一化之后的参数算，因为内层装饰器总会被优先执行",
          "两层各存一份键，先查归一化后的，未命中再查原始的",
          "缓存装饰器不允许作用在已装饰函数上，运行时直接报错"
        ],
        "answer": 0,
        "explain": "B 把应用顺序当成运行时顺序，调用时最外层先收到参数；C 编造了双键回退机制，缓存只有一张表；D 与事实相反，装饰器可以任意层叠加。A 才是这层顺序带来的实际后果，也是命中率下降的根源。",
        "tag": "pitfall"
      },
      {
        "id": "03-02-05-o4",
        "q": "执行下面代码，输出是什么？\ndef a(func):\n    def w(*args):\n        print('a-in')\n        r = func(*args)\n        print('a-out')\n        return r\n    return w\n\ndef b(func):\n    def w(*args):\n        print('b-in')\n        r = func(*args)\n        print('b-out')\n        return r\n    return w\n\n@a\n@b\ndef f():\n    print('body')\n\nf()",
        "options": [
          "a-in / body / a-out / b-in / b-out",
          "b-in / a-in / body / a-out / b-out",
          "a-in / b-in / body / b-out / a-out",
          "b-in / body / b-out / a-in / a-out"
        ],
        "answer": 2,
        "explain": "A 只走了最外层，漏掉内层包装的存在；B 把应用顺序当成调用顺序，enter 的方向写反；D 把 b 当成最外层，而 b 紧贴 def 属于内层。C 正确体现了外层先进入、内层先退出。",
        "tag": "practice"
      },
      {
        "id": "03-02-05-o5",
        "q": "需要测量某个函数被业务代码调用了多少次，同时统计真正执行了几次昂贵计算，只用缓存装饰器与计数装饰器各一个该怎么叠？",
        "options": [
          "把计数放在缓存外层，这样统计到的是缓存未命中的次数",
          "把一个计数放在缓存外层统计业务调用，另一个计数放在缓存内层统计真实计算",
          "把两个计数都放在缓存外层，缓存命中时也会各加一次",
          "把计数放在缓存内层，就能同时得到业务调用次数与真实计算次数"
        ],
        "answer": 1,
        "explain": "A 只统计未命中，把业务调用与真实计算混成一个数；C 两个都放外层时两者完全同步，分不出差异；D 内层计数只看得到真实计算，业务调用次数会偏小。B 用层序把两种口径分开，才可控。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "03-02-05-s1",
        "task": "写 log_calls 与 double 两个装饰器，把它们按两种顺序叠在同一组函数上，打印每种顺序下的调用轨迹与返回值，用断言说明返回值为何不同，并指出哪一层先进入。",
        "scaffold": "import functools\n\n\ndef log_calls(func):\n    '''打印进入与退出的标记，保留原函数元数据。'''\n    pass\n\n\ndef double(func):\n    '''把返回值乘 2。'''\n    pass\n\n\n@log_calls\n@double\ndef add(a, b):\n    return a + b\n\n\n@double\n@log_calls\ndef sub(a, b):\n    return a - b\n\n\nif __name__ == '__main__':\n    print('add:', add(3, 1))\n    print('sub:', sub(3, 1))",
        "solution": "import functools\nimport inspect\n\n\ndef log_calls(func):\n    '''打印进入与退出的标记，保留原函数元数据。'''\n\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        print(f'enter {func.__name__}{args}')\n        result = func(*args, **kwargs)\n        print(f'exit {func.__name__} -> {result}')\n        return result\n\n    return wrapper\n\n\ndef double(func):\n    '''把返回值乘 2。'''\n\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        return func(*args, **kwargs) * 2\n\n    return wrapper\n\n\n@log_calls\n@double\ndef add(a, b):\n    return a + b\n\n\n@double\n@log_calls\ndef sub(a, b):\n    return a - b\n\n\ndef main() -> None:\n    assert add(3, 1) == 8, 'log 在外层：先进入 log，double 在内层先算再乘 2'\n    assert sub(3, 1) == 4, 'double 在外层：log 先打印退出行，随后才乘 2'\n    assert add.__name__ == 'add'\n    assert sub.__name__ == 'sub'\n    assert inspect.unwrap(add).__name__ == 'add'\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否从 enter 与 exit 的打印次序读出「外层先进、内层先退」",
          "两个函数返回值 8 与 4 的差异，能否归因到 double 位于哪一层",
          "每一层包装是否都用 functools.wraps 保住了函数名",
          "能否说清把 log_calls 换到内层后，add 的打印次数会不会变"
        ],
        "hints": [
          "把叠加式先写成一串括号，从最里面往外读，顺序自然就出来了",
          "注意后置逻辑与前置逻辑的方向相反：先进行的那层最后打印退出"
        ]
      }
    ]
  },
  "03-02-06": {
    "concept": {
      "oneLine": "类实例实现 __call__ 就能当装饰器，调用次数这类状态直接存在实例属性上",
      "points": [
        "类实现 __call__ 后其实例即可被调用，装饰时执行的是 __call__，返回什么就绑定什么",
        "与函数式闭包相比，类装饰器的状态挂在实例属性上，能直接读、能断言、也能写进日志",
        "类装饰器作用在实例方法上时必须实现 __get__ 才能完成绑定，否则 self 不会被自动补上",
        "一个装饰器实例可以同时装饰多个函数，共享实例时计数会混在一起，需要区分就改成实例当工厂"
      ],
      "terms": [
        {
          "name": "__call__",
          "def": "让实例像函数一样被调用的特殊方法，参数与返回值都由它决定"
        },
        {
          "name": "描述符协议",
          "def": "__get__ 让对象作为类属性被访问时介入绑定过程，方法绑定靠它实现"
        },
        {
          "name": "状态容器",
          "def": "类装饰器把计数、缓存、配置放进实例属性，生命周期与实例一致"
        },
        {
          "name": "绑定方法",
          "def": "通过实例访问函数时自动补上 self 的对象，__get__ 负责生成它"
        }
      ]
    },
    "principle": {
      "body": "类能当装饰器，靠两条现有规则叠加。@dec 等价于 f = dec(f)，dec 只要可调用就行；类本身可调用，实例定义了 __call__ 后也可调用。两种写法由此分岔：类直接放在 @ 后，被装饰函数成为构造参数，f 绑成该类的实例；类实例放在 @ 后，走 __call__，绑定的是它的返回值。\n\n类直接做装饰器时，__init__(self, func) 把原函数存成属性，状态放实例属性上；f(3) 触发 __call__(self, 3)，内部再调 self.func(3)。好处是状态公开：能直接读、能断言、能写日志，而闭包的状态藏在 cell 里只能靠 __closure__ 反查。代价是每个被装饰函数多一个实例，且 inspect.isfunction(f) 返回 False。\n\n容易翻车的地方在方法上。把实例当方法装饰器时，obj.method 取值先查类属性，发现它不是函数就原样返回；于是 obj.method(3) 里的 3 落到 self 之外的位置，报错是参数个数不对。修法是实现 __get__(self, instance, owner)，instance 不为 None 时返回把 self.func 绑定到 instance 的可调用对象。\n\n另一条边界是共享。装饰器实例只创建一次，被装饰的每个函数都指向同一实例，计数与缓存被所有函数共用；要让每个函数各自计数，就把实例当工厂，在 __call__(self, func) 里返回新包装对象。可验证判据：inspect.isfunction(dec) 对类装饰器为 False、对闭包为 True；obj.method(3) 是否报参数缺失，直接暴露 __get__ 有没有实现。",
      "source": null,
      "pitfalls": [
        "用类实例装饰实例方法却不实现 __get__，obj.method(3) 把 3 当成第一个位置参数，报缺少参数或参数错位",
        "实例的 __init__ 里只存了 func 却忘记 update_wrapper，日志与文档里的函数名变成类名或对象地址",
        "一个装饰器实例同时装饰多个函数，计数属性被共用，统计结果全部混在一起无法拆分",
        "把类直接放在 @ 后面却按函数取 __name__，拿到的是类名；按函数取 __doc__ 得到的是类的文档"
      ]
    },
    "objective": [
      {
        "id": "03-02-06-o1",
        "q": "把类名直接写在 @ 后面（@MyDec），与把类的实例写在 @ 后面（@MyDec()），差别在哪？",
        "options": [
          "前者把被装饰函数作为构造参数传给类并返回实例，后者调用实例的 __call__ 并采用其返回值",
          "两者完全等价，因为类与实例都可调用，解释器不区分这两条路径",
          "前者只能装饰函数，后者只能装饰类，作用对象完全不同",
          "前者在调用期才创建实例，后者在定义期就完成全部装饰动作"
        ],
        "answer": 0,
        "explain": "B 把两条调用路径混为一谈，传参位置与返回值来源都不同；C 编出作用对象限制，两者都能装饰函数；D 把时机说反了，装饰一律发生在定义期。A 准确分开了构造与 __call__ 这两条路。",
        "tag": "concept"
      },
      {
        "id": "03-02-06-o2",
        "q": "类装饰器作用在实例方法上时，如果没有实现 __get__，obj.method(3) 会出什么问题？",
        "options": [
          "装饰器实例被当成普通函数，3 会被正常转发给原来的方法",
          "解释器会自动为装饰器实例补上绑定，行为与普通方法一致",
          "原方法不会被调用，装饰器实例的 __call__ 也不会执行",
          "3 被当成第一个位置参数，self 没有被补上，报缺少参数或参数错位"
        ],
        "answer": 3,
        "explain": "A 忽略了绑定不会自动发生，实例不是函数，解释器不会替它补 self；B 与事实相反，只有实现 __get__ 才能介入绑定过程；C 说两处都不执行，实际 __call__ 会执行，只是参数错位。D 才是缺失 __get__ 的直接后果。",
        "tag": "principle"
      },
      {
        "id": "03-02-06-o3",
        "q": "下面代码里 counter 只构造了一次，f 与 g 各被调用一次后 counter.n 是多少？\nclass Count:\n    def __init__(self):\n        self.n = 0\n    def __call__(self, func):\n        def wrapper(*a):\n            self.n += 1\n            return func(*a)\n        return wrapper\n\ncounter = Count()\n\n@counter\ndef f():\n    return 1\n\n@counter\ndef g():\n    return 2",
        "options": [
          "counter.n 为 1，因为第二次装饰把实例属性 n 覆盖掉了",
          "f 与 g 各自持有独立计数，counter.n 只反映最后装饰的那个函数",
          "counter.n 为 2，两个函数共用同一个实例属性 n，无法区分各自被调用了多少次",
          "每次 __call__ 都新建包装函数，n 存在包装函数上，counter.n 保持 0"
        ],
        "answer": 2,
        "explain": "A 错看了覆盖范围，__call__ 只重写局部变量，n 是累加的；B 以为每次装饰会新建实例，而这里 counter 只构造了一次；D 把 n 挪到了包装函数上，代码里它明确写在实例上。C 才是这段代码的真实结果。",
        "tag": "pitfall"
      },
      {
        "id": "03-02-06-o4",
        "q": "执行下面代码，两行打印分别是什么？\nclass Trace:\n    def __init__(self, func):\n        self.func = func\n        self.calls = 0\n    def __call__(self, *args):\n        self.calls += 1\n        return self.func(*args)\n\n@Trace\ndef inc(x):\n    return x + 1\n\nprint(inc(1), inc(1), inc.calls)\nprint(type(inc).__name__, callable(inc))",
        "options": [
          "2 2 1 / function True",
          "2 2 2 / Trace True",
          "2 2 2 / Trace False",
          "2 2 1 / Trace True"
        ],
        "answer": 1,
        "explain": "A 两处都错，calls 每次调用都加一，且 inc 已不是函数而是 Trace 实例；C 低估了实例的可调用性，实现了 __call__ 之后 callable 为 True；D 把调用次数算成 1，漏掉第二次自增。B 才是完整输出。",
        "tag": "practice"
      },
      {
        "id": "03-02-06-o5",
        "q": "需要一个能记录「最近 5 次调用入参」的装饰器，记录要能被测试直接读取、调试时也能查看，下列实现方式最合适的是哪一个？",
        "options": [
          "用闭包加一个列表，把记录存在 cell 里，测试时靠 __closure__ 反查",
          "用闭包加一个全局列表，装饰器内部直接往全局列表里追加记录",
          "用模块级字典以函数名作键存记录，不同模块的同名函数会互相覆盖",
          "写成类装饰器，把记录列表放在实例属性上，测试直接访问该属性"
        ],
        "answer": 3,
        "explain": "A 把状态藏进 cell，读取要绕 co_freevars 与 cell 反查，可调试性差；B 用全局列表让多个装饰目标互相污染，测试之间也无法隔离；C 只靠函数名作键，不同模块的同名函数会写进同一条记录。D 把记录放在实例属性上，读取、断言与清理都有明确边界。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "03-02-06-s1",
        "task": "把「统计调用次数并能随时读取」的装饰器分别用闭包与类各写一遍，类版本还要补上 __get__ 以便装饰实例方法，最后打印两种实现对同一函数的计数并说明差异。",
        "scaffold": "import functools\n\n\ndef count_closures(func):\n    '''闭包版：返回 (包装函数, 读取计数的函数)。'''\n    pass\n\n\nclass CountCalls:\n    '''类版：实例属性 calls 记录调用次数，支持装饰普通函数与实例方法。'''\n    pass\n\n\nif __name__ == '__main__':\n    @CountCalls\n    def ping():\n        return 'pong'\n\n    print(ping(), ping.calls)",
        "solution": "import functools\n\n\ndef count_closures(func):\n    '''闭包版：返回 (包装函数, 读取计数的函数)。'''\n    counters = {'calls': 0}\n\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        counters['calls'] += 1\n        return func(*args, **kwargs)\n\n    def read():\n        return counters['calls']\n\n    return wrapper, read\n\n\nclass CountCalls:\n    '''类版：实例属性 calls 记录调用次数，支持装饰普通函数与实例方法。'''\n\n    def __init__(self, func):\n        self.func = func\n        self.calls = 0\n        functools.update_wrapper(self, func)\n\n    def __call__(self, *args, **kwargs):\n        self.calls += 1\n        return self.func(*args, **kwargs)\n\n    def __get__(self, instance, owner=None):\n        if instance is None:\n            return self\n        return functools.partial(self.__call__, instance)\n\n\nclass Demo:\n    @CountCalls\n    def ping(self, times):\n        return 'pong' * times\n\n\ndef main() -> None:\n    wrapped, read = count_closures(lambda x: x + 1)\n    assert wrapped(1) == 2 and wrapped(2) == 3\n    assert read() == 2\n    assert wrapped.__name__ == '\u003clambda>'\n\n    @CountCalls\n    def echo(text):\n        return text\n\n    assert echo('a') == 'a'\n    assert echo('b') == 'b'\n    assert echo.calls == 2\n    assert echo.__name__ == 'echo'\n\n    demo = Demo()\n    assert demo.ping(2) == 'pongpong', '没有 __get__ 时这里会报参数缺失'\n    assert Demo.ping.calls == 1\n    assert inspect_isfunction(echo) is False\n    print('ok')\n\n\ndef inspect_isfunction(obj):\n    import inspect\n\n    return inspect.isfunction(obj)\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "闭包版与类版能否都统计到同样的调用次数，读取方式有什么不同",
          "类版是否实现了 __get__，Demo().ping(2) 是否成功返回 'pongpong'",
          "echo.__name__ 是否被 update_wrapper 保住，而不是变成类名",
          "能否说清为什么一个实例装饰多个函数时计数会混在一起"
        ],
        "hints": [
          "先做只在类上记录一次调用的最小版本，再补 __get__ 处理绑定",
          "__get__ 在 instance 为 None 时要返回 self，否则通过类访问就拿不到描述符本身"
        ]
      }
    ]
  },
  "03-03-01": {
    "concept": {
      "oneLine": "函数体里出现 yield 后，调用它只造出一个能被逐次推进的执行现场",
      "points": [
        "只要函数体里出现 yield，编译期就把它标成生成器函数，调用时返回生成器对象，函数体一行都不执行",
        "next() 从当前挂起点推进到下一个 yield，把 yield 后面的值交出来，然后原地冻结",
        "局部变量、循环进度、try 的嵌套层级都留在生成器自己的 frame 里，恢复时不需要手工还原状态",
        "生成器是单向一次性迭代器，游标只有一份，走到末尾就停在 CLOSED，再 next 只抛 StopIteration"
      ],
      "terms": [
        {
          "name": "生成器函数",
          "def": "函数体含 yield 的函数，调用它得到生成器对象而不是返回值"
        },
        {
          "name": "挂起点",
          "def": "yield 指令所在位置，frame 在此冻结，下次 next 从这里继续"
        },
        {
          "name": "frame",
          "def": "生成器内部保存的执行现场，装着字节码位置、局部变量与值栈"
        },
        {
          "name": "GEN_SUSPENDED",
          "def": "生成器停在 yield 上的状态，可用 inspect.getgeneratorstate 读到"
        }
      ]
    },
    "principle": {
      "body": "调用一个函数体里含 yield 的函数，得到的是生成器对象，函数体一行都没跑。原因在编译期：函数体出现 yield 后，代码对象被打上生成器标志，调用语义从「执行并返回」改成「打包 frame 后返回」。真正执行发生在第一次 next()，此时 frame 被推入解释器，一路跑到第一个 yield。\n\nyield 是一条真实指令：它把栈顶的值交给调用方，同时把 frame 的当前指令位置、局部变量表、值栈留在生成器对象里，再交回控制权。下一次 next() 不重新进入函数，而是从保存的位置继续，于是循环变量、累加器、try 的嵌套层级全都还在。手写迭代器类要把这些状态搬进 self 的字段，每加一个中间变量就得改一次 __next__；生成器把这件事交给 frame，编译器负责把控制流切成可恢复的片段。\n\n代价是单向与一次性。frame 只有一个游标，恢复即前进，没有回退接口；for 循环里 break 不会重置它，剩余元素留在原地。状态可用 inspect.getgeneratorstate 观察：创建后是 GEN_CREATED，停在 yield 上为 GEN_SUSPENDED，函数返回或抛异常后为 GEN_CLOSED。\n\n可验证的判据有三条。调用生成器函数后函数体里的 print 不输出，状态为 GEN_CREATED；第一次 next 后变 GEN_SUSPENDED；取完最后一个值后它仍停在 GEN_SUSPENDED，要再 next 一次触发 StopIteration 才转入 GEN_CLOSED。若改成返回 list，这三条全部失效。",
      "source": null,
      "pitfalls": [
        "把 gen() 的结果当成函数的执行结果直接比较或判空，实际拿到的是生成器对象，函数体根本没跑",
        "以为 for 循环 break 会重置生成器，第二次 for 拿到的是剩余元素而不是从头开始",
        "在生成器函数里用 return 提前结束却指望拿到返回值，那个值只藏在 StopIteration.value 里",
        "同一个生成器对象传给两个消费函数，其中一个先取走全部元素，另一个拿到空序列"
      ]
    },
    "objective": [
      {
        "id": "03-03-01-o1",
        "q": "调用一个函数体里含 yield 的函数时，解释器实际做了什么？",
        "options": [
          "返回一个生成器对象，函数体一行都还没执行",
          "立刻执行函数体，一直跑到遇到第一个 yield 才停下",
          "把函数体里所有 yield 的产出预先算成一个列表返回",
          "返回 yield 后面的那个值，函数体其余部分被跳过"
        ],
        "answer": 0,
        "explain": "B 把首次执行提前到了调用时，实际要等第一次 next 才进 frame；C 把生成器当成惰性求值的列表构造器，它不做任何预取；D 混淆了 yield 与 return，调用拿到的是对象而不是值。A 正确：调用只打包 frame。",
        "tag": "concept"
      },
      {
        "id": "03-03-01-o2",
        "q": "生成器在 yield 处被挂起时，靠什么保证下次 next 能从原位置继续？",
        "options": [
          "解释器把整个函数重新执行一遍，再跳到相同位置",
          "生成器把已产出的元素缓存起来，恢复时跳过它们",
          "frame 保存了当前指令位置、局部变量与值栈，恢复即续跑",
          "yield 会把函数体编译成多个独立函数依次调用"
        ],
        "answer": 2,
        "explain": "A 会让已执行的副作用重放一遍，实际 frame 是冻结而不是重跑；B 描述的是缓存式物化，生成器不缓存历史产出；D 编造了编译方式，yield 并没有把函数拆成多个函数。C 才是挂起能续跑的真实依据。",
        "tag": "principle"
      },
      {
        "id": "03-03-01-o3",
        "q": "下面这段代码的问题出在哪里？\ndef gen():\n    print(\"start\")\n    yield 1\n\nresult = gen()\nif not result:\n    print(\"empty\")",
        "options": [
          "函数体缺少 return，调用时会直接抛 TypeError",
          "result 是生成器对象，恒为真值，空判断分支永不触发",
          "yield 只能写在循环里，否则调用时就报语法错误",
          "print 会先于 result 赋值执行，输出顺序被整体提前"
        ],
        "answer": 1,
        "explain": "A 认为没有 return 就会抛错，实际返回的就是生成器对象；C 编造了 yield 的位置限制，只有模块级 yield 才非法；D 弄反了惰性，print 要等 next 才执行。B 指出对象恒为真，判空逻辑失去意义。",
        "tag": "pitfall"
      },
      {
        "id": "03-03-01-o4",
        "q": "下面代码的输出是什么？\ndef counter():\n    print(\"A\")\n    yield 1\n    print(\"B\")\n    yield 2\n\ng = counter()\nprint(next(g))\nprint(next(g))",
        "options": [
          "1 和 2 两行，函数体里的 print 被丢弃",
          "A 和 B 两行，两个 yield 的值没有被打印",
          "A、1、2 三行，B 因为生成器已结束而不输出",
          "A、1、B、2 四行依次输出"
        ],
        "answer": 3,
        "explain": "A 漏掉了函数体里的 print，每次 next 都会推进到下一个 yield 并执行中间语句；B 以为 yield 的值不返回，next 正是返回它；C 误判第二次 next 时生成器已结束，此时还剩一个 yield。D 才是真实输出顺序。",
        "tag": "practice"
      },
      {
        "id": "03-03-01-o5",
        "q": "需要处理一个 20GB 的日志文件并逐行统计状态码，下列方案最合适的是哪个？",
        "options": [
          "把逐行读取写成生成器，用 for 消费，内存与文件大小无关",
          "先 readlines() 全部载入列表，再遍历统计，实现最直观",
          "把文件内容一次性读成一个大字符串，用 split 切行",
          "用 while 加手工维护的行号与缓冲区类，替代生成器"
        ],
        "answer": 0,
        "explain": "B 与 C 都会把整个文件物化进内存，20GB 规模直接触发 MemoryError；D 能工作但把游标状态搬到类字段，维护成本高于生成器且更容易写错。A 用生成器只保留一个 frame，峰值内存恒定。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "03-03-01-s1",
        "task": "实现 chunked 生成器把任意可迭代对象按固定大小切块，再写一个带打印副作用的 traced 生成器；用 inspect.getgeneratorstate 验证未消费时为 GEN_CREATED、停在 yield 上为 GEN_SUSPENDED、耗尽后为 GEN_CLOSED。",
        "scaffold": "from inspect import getgeneratorstate\nfrom typing import Iterable, Iterator, List\n\n\ndef chunked(items: Iterable[int], size: int) -> Iterator[List[int]]:\n    # 每 size 个元素组成一个列表产出\n    pass\n\n\ndef traced(values: Iterable[int]) -> Iterator[int]:\n    # 每产出一个元素就打印一行，用于观察惰性\n    pass\n\n\ndef main() -> None:\n    pass\n\n\nif __name__ == \"__main__\":\n    main()",
        "solution": "from inspect import getgeneratorstate\nfrom typing import Iterable, Iterator, List\n\n\ndef chunked(items: Iterable[int], size: int) -> Iterator[List[int]]:\n    \"\"\"按固定大小切块；size 非法时立刻报错，不静默产出空块。\"\"\"\n    if size \u003c= 0:\n        raise ValueError(\"size must be positive\")\n    buffer: List[int] = []\n    for item in items:\n        buffer.append(item)\n        if len(buffer) == size:\n            yield buffer\n            buffer = []\n    if buffer:\n        yield buffer\n\n\ndef traced(values: Iterable[int]) -> Iterator[int]:\n    \"\"\"带打印的生成器，用来观察调用与执行分离。\"\"\"\n    for value in values:\n        print(f\"yield {value}\")\n        yield value\n\n\ndef main() -> None:\n    assert list(chunked(range(5), 2)) == [[0, 1], [2, 3], [4]]\n    assert list(chunked(range(4), 2)) == [[0, 1], [2, 3]]\n    assert list(chunked([], 3)) == []\n\n    gen = traced([1, 2, 3])\n    assert getgeneratorstate(gen) == \"GEN_CREATED\"\n    assert next(gen) == 1\n    assert getgeneratorstate(gen) == \"GEN_SUSPENDED\"\n    assert next(gen) == 2\n    assert next(gen) == 3\n    assert getgeneratorstate(gen) == \"GEN_SUSPENDED\"\n    try:\n        next(gen)\n    except StopIteration:\n        pass\n    else:\n        raise AssertionError(\"exhausted generator must raise StopIteration\")\n    assert getgeneratorstate(gen) == \"GEN_CLOSED\"\n    print(\"ok\")\n\n\nif __name__ == \"__main__\":\n    main()",
        "checks": [
          "能否用 frame 保存的指令位置解释「停在哪、从哪续」，而不是只说「惰性」",
          "chunked 在元素数不是 size 整数倍时是否产出末尾这个短块",
          "traced 未 next 之前是否一条 yield 都没打印，印证函数体未执行",
          "耗尽后是否断言了 GEN_CLOSED 与 StopIteration 两个判据"
        ],
        "hints": [
          "先在纸上标出每次 next 对应函数体执行到哪一行，再看状态字符串如何变化",
          "切块时把「装满就交出去并清空」当成两个动作，缓冲区不要复用同一个列表"
        ]
      }
    ]
  },
  "03-03-02": {
    "concept": {
      "oneLine": "yield 是双向的：既向外递值，也能在恢复时把调用方送来的值接回函数体",
      "points": [
        "yield 是表达式而非语句，写成 received = yield produced 时先交出 produced，恢复时把收到的值赋给 received",
        "next(g) 与 g.send(None) 完全等价，都是恢复执行且不给 yield 表达式传值",
        "throw() 在挂起点注入异常，可被生成器内部的 try/except 捕获，也可原样穿回调用方",
        "close() 在挂起点抛 GeneratorExit，走完 finally 后生成器转入 GEN_CLOSED"
      ],
      "terms": [
        {
          "name": "send",
          "def": "恢复生成器并把一个值作为当前 yield 表达式的结果投进去"
        },
        {
          "name": "throw",
          "def": "在挂起点抛入指定异常，让生成器内部的异常处理接管"
        },
        {
          "name": "GeneratorExit",
          "def": "close() 注入的终止信号，继承 BaseException 而非 Exception"
        },
        {
          "name": "预热",
          "def": "用一次 next 或 send(None) 把生成器推进到首个 yield 的动作"
        }
      ]
    },
    "principle": {
      "body": "yield 被当作表达式，因此 received = yield produced 包含两个时刻：执行到此处先把 produced 交给调用方并挂起；下一次恢复时，把调用方送来的值作为整个 yield 表达式的结果赋给 received。第一次 next 只把函数从开头推进到首个 yield，这个时刻还没有 yield 在等待接收值，所以对刚创建的生成器 send(非 None) 会立刻抛 TypeError——不是疏漏，而是「没有挂起点可投递」的明确拒绝，预热无法省略。\n\nsend 让生成器从「产出序列」变成「可被喂数据的过程」。计算可以停在半途，等外部递进新数据再继续，这已经是协程的雏形：控制权在调用方与被调方之间来回交接。代价是协议变复杂：必须预热，抛入未捕获异常时生成器直接死亡。\n\nthrow 与 close 沿同一条恢复通道工作。throw 在挂起点把异常冒出来，若生成器内部有 try/except 就能接住并继续 yield；接不住则异常穿回调用处，生成器转入 CLOSED。close 注入的是 GeneratorExit，它继承 BaseException 而不是 Exception，所以 except Exception 捕不到它，清理只能放进 finally。三条路径共用同一机制，区别只在递进去的是值还是异常。\n\n边界有三处：对未预热的生成器 send(3) 抛 TypeError；向已关闭的生成器 send 抛 StopIteration；生成器捕获 GeneratorExit 后继续 yield，close 抛 RuntimeError。",
      "source": null,
      "pitfalls": [
        "跳过预热直接 send 非 None，TypeError 在第一次投递时就炸，而报错行号指向的是 send 调用处",
        "在生成器里用 except Exception 包裹清理逻辑，close 时 GeneratorExit 绕过它，文件句柄一直开着",
        "throw 注入未被捕获的异常后仍继续 send，此时生成器已 CLOSED，只会拿到 StopIteration",
        "把 send 的返回值当成刚投进去的那个值，实际它是下一个 yield 交出的东西，整体错位一帧"
      ]
    },
    "objective": [
      {
        "id": "03-03-02-o1",
        "q": "对同一个已经预热过的生成器 g，next(g) 与 g.send(None) 的关系是什么？",
        "options": [
          "next(g) 会投递一个 None，send(None) 只是恢复但不投递",
          "两者完全等价，都是恢复执行且不给 yield 表达式传值",
          "next(g) 只能用于普通迭代器，send(None) 只能用于协程",
          "send(None) 会跳过当前 yield，next(g) 会重新执行它"
        ],
        "answer": 1,
        "explain": "A 虚构了投递差异，两者对 yield 表达式的效果相同；C 混淆了迭代器与协程的调用接口，生成器同时支持两者；D 认为 send(None) 会跳过挂起点，实际它正是在该点恢复。B 正确。",
        "tag": "concept"
      },
      {
        "id": "03-03-02-o2",
        "q": "received = yield produced 这条语句在执行时序上分成哪两个阶段？",
        "options": [
          "先算出 received，再把 produced 交给调用方并结束函数",
          "两个动作在同一时刻完成，调用方与生成器共享同一份栈",
          "先把 produced 存入缓冲区，等函数返回时统一交给调用方",
          "先交出 produced 并挂起，恢复时把送来的值赋给 received"
        ],
        "answer": 3,
        "explain": "A 把赋值提到交出之前，顺序反了；B 声称共享栈，实际生成器有独立的 frame；C 描述的是缓冲式产出，yield 不做缓存。D 才对应「先出口、后入口」这两个时刻。",
        "tag": "principle"
      },
      {
        "id": "03-03-02-o3",
        "q": "下面代码为什么会在 g.send(1) 这一行失败？\ndef acc():\n    total = 0\n    while True:\n        received = yield total\n        total += received\n\ng = acc()\ng.send(1)",
        "options": [
          "生成器尚未推进到首个 yield，send 非 None 直接抛 TypeError",
          "yield 不能出现在 while 循环内部，定义时就报语法错误",
          "received = yield total 是非法表达式，编译阶段被拒绝",
          "send 的返回值没有被接收，要到第二次循环才报错"
        ],
        "answer": 0,
        "explain": "B 编造了限制，yield 在循环里完全合法；C 误判语法，这个赋值能正常编译；D 把失败推迟到后文，实际第一次 send 就炸。A 指出了「未预热」这个真实原因。",
        "tag": "pitfall"
      },
      {
        "id": "03-03-02-o4",
        "q": "下面代码依次打印什么？\ndef acc():\n    total = 0\n    while True:\n        value = yield total\n        total += value\n\ng = acc()\nnext(g)\nprint(g.send(10))\nprint(g.send(5))",
        "options": [
          "先打印 0，再打印 10",
          "先打印 10，再打印 15",
          "先打印 15，再打印 10",
          "先打印 0，再打印 5"
        ],
        "answer": 1,
        "explain": "A 把首个 next 的返回值当成一次打印，实际它没有 print；C 把两次累加的顺序颠倒，先收到的是 10 后收到 5；D 误以为 send 的值直接成为产出。B 对应累加之后的下一次产出。",
        "tag": "practice"
      },
      {
        "id": "03-03-02-o5",
        "q": "需要一个对象在多次调用之间保留中间状态，并由外部逐次喂入数据，下列方案最合适的是哪个？",
        "options": [
          "写一个普通函数，每次调用时用模块级全局变量保存累计值",
          "把全部输入收集成列表后一次性交给纯函数计算",
          "写一个生成器，用 send 投递数据，用 yield 交出中间结果",
          "每次调用都新建一个闭包，把状态放在外层函数的局部变量里"
        ],
        "answer": 2,
        "explain": "A 用全局变量会污染模块命名空间，多实例互相干扰；B 要求先收集全部输入，失去流式处理能力；D 每次新建闭包等于丢掉上一次的状态，无法跨调用累积。C 把状态放在 frame 里，正好承载逐次投递。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "03-03-02-s1",
        "task": "写一个 running_average 生成器：外部用 send 投递数值，生成器 yield 当前累计平均值；实现后验证未预热时 send 抛 TypeError、throw 注入的异常能被内部捕获、close 之后 finally 中的清理语句被执行。",
        "scaffold": "from typing import Iterator\n\n\ndef running_average() -> Iterator[float]:\n    # 用 send 接收数值，yield 当前平均值\n    pass\n\n\ndef main() -> None:\n    pass\n\n\nif __name__ == \"__main__\":\n    main()",
        "solution": "from typing import Iterator\n\n\ndef running_average() -> Iterator[float]:\n    \"\"\"用 send 投递数值，每次产出当前平均值；close 时走 finally。\"\"\"\n    total = 0.0\n    count = 0\n    try:\n        while True:\n            value = yield (total / count if count else 0.0)\n            if value is None:\n                continue\n            total += float(value)\n            count += 1\n    except ValueError:\n        print(\"caught ValueError inside generator\")\n        yield -1.0\n    finally:\n        print(\"cleaning up\")\n\n\ndef main() -> None:\n    gen = running_average()\n    try:\n        gen.send(1.0)\n    except TypeError:\n        print(\"send before priming rejected\")\n    else:\n        raise AssertionError(\"unprimed send must raise TypeError\")\n\n    assert next(gen) == 0.0\n    assert gen.send(2.0) == 2.0\n    assert gen.send(4.0) == 3.0\n    assert gen.send(6.0) == 4.0\n\n    assert gen.throw(ValueError) == -1.0\n\n    gen.close()\n    print(\"ok\")\n\n\nif __name__ == \"__main__\":\n    main()",
        "checks": [
          "能否解释首次 send 非 None 一定失败，而 send(None) 与 next 等价的原因",
          "running_average 遇到 throw(ValueError) 后是否返回 -1.0 而不是把异常抛给调用方",
          "close 之后 finally 里的打印是否立即出现，而不是等到进程退出",
          "累计值是否没有用模块级全局变量保存，多个生成器互不干扰"
        ],
        "hints": [
          "先画出「交出值」和「接回值」两个时刻分别落在哪一行，再决定 send 的返回值是什么",
          "预热那一步别省：先 next 一次，之后的 send 才有 yield 表达式可以接收"
        ]
      }
    ]
  },
  "03-03-03": {
    "concept": {
      "oneLine": "把当前生成器的产出、投递与异常三条通道整体让给另一个生成器",
      "points": [
        "yield from sub 会持续消费 sub 的产出并原样转交，直到 sub 抛出 StopIteration",
        "sub 的 return 值成为整个 yield from 表达式的结果，这是 for 加 yield 拿不到的东西",
        "外层的 send、throw、close 会穿透到 sub 的挂起点，手写转发只搬运产出、丢掉另外两条通道",
        "委托可以层层嵌套，形成透明调用链，是早期协程与 await 的语法前身"
      ],
      "terms": [
        {
          "name": "委托",
          "def": "把迭代与通信职责整体交给子生成器，自身只做转发"
        },
        {
          "name": "子生成器",
          "def": "被 yield from 消费的那个生成器，持有真正的挂起点"
        },
        {
          "name": "StopIteration.value",
          "def": "子生成器结束时携带的返回值，被 yield from 取走"
        },
        {
          "name": "透明通道",
          "def": "send、throw、close 不经中间层处理直接抵达最深挂起点"
        }
      ]
    },
    "principle": {
      "body": "yield from sub 等价于一段展开的循环：反复从 sub 取值并交出去，直到 sub 抛 StopIteration，然后把该异常的 value 属性取出来作为整个 yield from 表达式的结果。所以 result = yield from sub() 能拿到子生成器 return 的东西，这是 for 加 yield 做不到的，因为 for 捕获 StopIteration 之后只会静默结束。\n\n更关键的是它建立了一条透明通道。外层 g.send(v) 时，v 不被当前生成器接收，而是直接投递到 sub 的挂起点；g.throw(e) 把异常直接注入 sub 内部，让 sub 的 try/except 有机会处理；g.close() 会先关 sub 再关自己。手写 for item in sub: yield item 只转发了产出，send 的值落在当前层的 yield 上被丢弃，throw 根本到不了 sub，sub 的返回值也彻底丢失。\n\n设计动因是把生成器从「一段可暂停的代码」提升成「可像函数一样组合的子程序」。普通函数调用有调用栈：参数向下、返回值向上、异常穿透。yield from 给生成器补齐了这三件事，于是可以层层委托而调用方感知不到中间层。这正是 PEP 380 的动机，也是后来 await 沿用的语义，await 本质就是 yield from 的语法化版本。\n\n失效边界：右侧必须是可迭代对象，普通迭代器没有 send 方法，向委托链投递非 None 会得到 AttributeError；close 也不会传播到不支持该协议的迭代器上。",
      "source": null,
      "pitfalls": [
        "用 for 加 yield 手工转发，子生成器的 return 值凭空消失，上层拿到的是 None",
        "向委托链 send 非 None 而子生成器是普通迭代器，AttributeError 来自链路深处，很难定位",
        "以为 yield from 会缓存子生成器产出，重复消费同一条委托链时第二次直接为空",
        "在 yield from 结束后继续复用已耗尽的子生成器，返回值只在线结束时有效"
      ]
    },
    "objective": [
      {
        "id": "03-03-03-o1",
        "q": "yield from sub 与 for item in sub: yield item 的核心差别是什么？",
        "options": [
          "前者只能用于生成器，后者可以用于任何可迭代对象",
          "前者会把 sub 的产出缓存起来，后者逐条转发不缓存",
          "前者同时转发产出、send、throw 与返回值，后者只转发产出",
          "前者在编译期展开成循环，后者要等到运行时才求值"
        ],
        "answer": 2,
        "explain": "A 说反了，yield from 也接受列表等可迭代对象；B 虚构了缓存，两者都不缓存产出；D 编造了求值时机差异，两者都是运行时逐条推进。C 才点出三条通道与返回值的差别。",
        "tag": "concept"
      },
      {
        "id": "03-03-03-o2",
        "q": "result = yield from sub() 里的 result 最终拿到的是什么？",
        "options": [
          "子生成器结束时 StopIteration 携带的 return 值",
          "子生成器最后一次 yield 出来的那个元素",
          "子生成器产出的所有元素组成的列表",
          "子生成器是否正常结束的布尔标志"
        ],
        "answer": 0,
        "explain": "B 混淆了最后一个产出与返回值，两者可以完全不同；C 把委托当成物化收集，实际并不聚合；D 编造了布尔返回，协议里没有这个信号。A 对应 PEP 380 规定的 StopIteration.value。",
        "tag": "principle"
      },
      {
        "id": "03-03-03-o3",
        "q": "下面这种转发写法在语义上丢掉了什么？\ndef relay(sub):\n    for item in sub:\n        yield item",
        "options": [
          "丢掉了异常栈，for 会吞掉 sub 抛出的所有异常",
          "丢掉了惰性，for 会把 sub 的产出全部预取到内存",
          "只丢掉 close 语义，外层关闭时 sub 不会被关闭",
          "丢掉 sub 的 return 值，也丢掉 send 与 throw 的转发"
        ],
        "answer": 3,
        "explain": "A 说错，for 只吞 StopIteration，其它异常照常穿出；B 说错，for 逐条取用并不预取全部；C 只对了一部分，close 不传播只是其中一项。D 同时覆盖返回值、send、throw 三处丢失。",
        "tag": "pitfall"
      },
      {
        "id": "03-03-03-o4",
        "q": "下面代码打印什么？\ndef inner():\n    yield 1\n    yield 2\n    return \"done\"\n\ndef outer():\n    value = yield from inner()\n    yield value\n\nprint(list(outer()))",
        "options": [
          "[1, 2]",
          "[1, 2, 'done']",
          "[1, 2, None]",
          "['done']"
        ],
        "answer": 1,
        "explain": "A 忽略了 return 值被 yield from 接住后又产出一次；C 以为没写 return 就是 None，而 inner 明确返回了字符串；D 把委托当成只取返回值，丢掉了前面两个产出。B 才是完整序列。",
        "tag": "practice"
      },
      {
        "id": "03-03-03-o5",
        "q": "要展平任意深度的嵌套列表 [[1, [2, [3]]], 4]，下列实现最简洁可靠的是哪个？",
        "options": [
          "写一个 while 循环配显式栈，逐层压入子列表再弹出",
          "先转成字符串再用正则表达式切出所有数字",
          "用递归生成器，对 list 分支 yield from 展平自己的子列表",
          "用列表推导式加两层 for，固定支持两层嵌套"
        ],
        "answer": 2,
        "explain": "A 可行但状态管理成本高，不如递归直观；B 用正则切数字会把 12 拆成 1 和 2，语义已经错了；D 只固定两层，深度一变就失效。C 用 yield from 递归委托，深度自适应且保持惰性。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "03-03-03-s1",
        "task": "用递归生成器加 yield from 实现 flatten，展平任意深度的嵌套列表；再实现两个转发函数，证明委托版能拿到子生成器的 return 值，而 for 加 yield 的写法只能拿到 None。",
        "scaffold": "from typing import Iterable, Iterator\n\n\ndef flatten(items: Iterable) -> Iterator:\n    # 遇到 list 就递归委托，否则直接产出\n    pass\n\n\ndef relay_with_yield_from(sub: Iterator) -> Iterator:\n    pass\n\n\ndef relay_with_for(sub: Iterator) -> Iterator:\n    pass\n\n\nif __name__ == \"__main__\":\n    pass",
        "solution": "from typing import Iterable, Iterator\n\n\ndef flatten(items: Iterable) -> Iterator:\n    \"\"\"递归展平嵌套列表；list 分支交给下一层处理。\"\"\"\n    for item in items:\n        if isinstance(item, list):\n            yield from flatten(item)\n        else:\n            yield item\n\n\ndef child() -> Iterator[int]:\n    yield 1\n    return \"ok\"\n\n\ndef relay_with_yield_from(sub: Iterator) -> Iterator:\n    \"\"\"委托式转发，子生成器的 return 值会被接住。\"\"\"\n    result = yield from sub\n    yield (\"returned\", result)\n\n\ndef relay_with_for(sub: Iterator) -> Iterator:\n    \"\"\"手写 for 转发，子生成器的 return 值在这里丢失。\"\"\"\n    for item in sub:\n        yield item\n    yield (\"returned\", None)\n\n\ndef main() -> None:\n    nested = [[1, [2, [3, 4]]], 5, [[6]]]\n    assert list(flatten(nested)) == [1, 2, 3, 4, 5, 6]\n    assert list(flatten([])) == []\n    assert list(flatten([[[[[7]]]]])) == [7]\n\n    delegated = list(relay_with_yield_from(child()))\n    manual = list(relay_with_for(child()))\n    assert delegated == [1, (\"returned\", \"ok\")]\n    assert manual == [1, (\"returned\", None)]\n    assert delegated != manual, \"yield from 与 for 转发的行为必须不同\"\n    print(\"ok\")\n\n\nif __name__ == \"__main__\":\n    main()",
        "checks": [
          "flatten 能否处理三层以上嵌套，且遇到非 list 元素直接产出",
          "relay_with_yield_from 是否拿到 'ok'，relay_with_for 是否只能拿到 None",
          "是否没有把嵌套列表整体递归物化成中间列表再拼接",
          "展平空列表与深层单元素列表时是否都不抛异常"
        ],
        "hints": [
          "递归生成器里对 list 分支再委托一次，深度天然自适应",
          "先在子生成器里写 return，再分别用两种转发方式观察差异"
        ]
      }
    ]
  },
  "03-03-04": {
    "concept": {
      "oneLine": "同样能 for 的三类对象，差别在内存占用、能否重来、能否按下标取",
      "points": [
        "list 物化全部元素，支持随机访问、切片、len 与重复遍历，代价是内存随规模线性增长",
        "迭代器只持一个游标，内存恒定但只能前进一次；生成器是迭代器的一种，由函数体定义",
        "生成器不必然更快：逐元素推进有解释器开销，纯数值聚合时 list 上的 C 循环常更快",
        "判据是「是否要重来」「是否要下标」「峰值内存能否接受」，而不是笼统的惰性更好"
      ],
      "terms": [
        {
          "name": "物化",
          "def": "把全部元素实际放进内存容器，占用与规模成正比"
        },
        {
          "name": "峰值内存",
          "def": "整个处理过程中占用内存的最高点，流式处理可与数据量无关"
        },
        {
          "name": "一次性",
          "def": "游标只能前进且不重置，消费完再取即抛 StopIteration"
        },
        {
          "name": "itertools.tee",
          "def": "把一个迭代器分给多路，内部靠缓存实现，代价是内存"
        }
      ]
    },
    "principle": {
      "body": "三者的差别不在接口而在状态存放位置。list 把元素全部握在自己身上，长度、下标、切片都由它直接支持；迭代器只握一个位置，元素由上游按需给出；生成器是迭代器的一个特例，位置和中间变量都放在自己的 frame 里。这个区别直接决定了三件事：内存、能否重来、能否随机访问。\n\n内存是最实际的判据。list 需要 N 个元素引用加元素对象本身，规模翻倍内存翻倍；生成器只持常量级状态，无论上游有十行还是一千万行，占用几乎不变。逐行处理大文件时这个差异是量级上的：先 readlines 再遍历会让进程吃到文件大小级别的内存，而生成器版只保留当前行。\n\n但惰性不等于更快。每次 next 都要经过一次 Python 层的调用与状态检查，逐元素推进的固定开销比 list 的直接迭代高；对一列数字求和，list 上的 sum 走的是 C 层循环，通常比生成器累加更快。生成器真正赚的是两点：峰值内存，以及首字节延迟——不必等全部产出就能开始处理，上游慢时下游可以立刻动手。\n\n一次性来自 frame 只有一个游标。for 走到末尾，位置停在函数返回处，再次迭代得到空序列而不是从头开始；要重来只能重新调用生成器函数换一个新对象。itertools.tee 能把一个迭代器分出多路，但它靠缓存落后分支的产出实现，两路差距越大缓存越大，并不是免费的复制。\n\n选型可以压缩成三个问题：需要多次遍历或随机访问吗，需要 len 或切片吗，峰值内存能不能接受 O(n)。三问里有一个答「是」，就该物化成 list；全部答「否」，生成器或迭代器更合适。",
      "source": null,
      "pitfalls": [
        "把生成器函数调用一次存成变量，两个消费函数都拿它遍历，第二个拿到空序列却当成数据为空",
        "用 len() 去数生成器有多少元素，TypeError 直接抛出，因为生成器不实现 __len__",
        "为了省内存把每一层中间结果都写成生成器，结果上游被反复重算，总耗时反而翻倍",
        "对大文件先 readlines 再包成生成器，物化那一步已经吃满内存，惰性包装毫无意义"
      ]
    },
    "objective": [
      {
        "id": "03-03-04-o1",
        "q": "关于生成器、迭代器与可迭代对象三者的关系，下列描述正确的是哪一项？",
        "options": [
          "生成器是一种可迭代对象，但不是迭代器",
          "可迭代对象一定是迭代器，反过来不成立",
          "迭代器必须实现 __len__，生成器继承了这个要求",
          "生成器是迭代器，迭代器是可迭代对象，反过来都不成立"
        ],
        "answer": 3,
        "explain": "A 说反了，生成器自身实现 __next__，是标准迭代器；B 把包含关系倒置，list 可迭代但不是迭代器；C 编造了 __len__ 要求，迭代器协议只要求 __next__。D 正确描述了单向包含关系。",
        "tag": "concept"
      },
      {
        "id": "03-03-04-o2",
        "q": "用生成器逐行处理一个 10GB 的文件时，峰值内存为什么能与文件大小无关？",
        "options": [
          "生成器会把文件压缩后再读入，所以占用更小",
          "任何时刻只有一个元素在内存里，位置存在 frame 中",
          "生成器把文件内容映射到磁盘，读取时不占内存",
          "解释器为生成器分配了固定大小的缓存区，超出部分落盘"
        ],
        "answer": 1,
        "explain": "A 虚构了压缩，生成器不做任何编码处理；C 描述的是内存映射技术，与生成器无关；D 编造了落盘缓存，生成器没有这种机制。B 点出常量级状态的来源。",
        "tag": "principle"
      },
      {
        "id": "03-03-04-o3",
        "q": "下面代码的输出说明了什么问题？\nnums = (x * x for x in range(3))\nprint(sum(nums))\nprint(sum(nums))",
        "options": [
          "第二次求和为 0，生成器已被第一次消费耗尽",
          "两次都打印 5，sum 每次求和都会自动重置生成器",
          "第二次抛 StopIteration，sum 不会捕获该异常",
          "第一次打印 5，第二次打印 6，累计了上一次的结果"
        ],
        "answer": 0,
        "explain": "B 以为 sum 会重置生成器，实际游标停在末尾；C 说错，sum 内部捕获 StopIteration 并返回 0；D 编造了跨调用累积。A 说出了耗尽这个真实原因。",
        "tag": "pitfall"
      },
      {
        "id": "03-03-04-o4",
        "q": "下面代码打印出什么？\nnums = [1, 2, 3]\ngen = (n * 2 for n in nums)\nprint(list(gen), len(nums), list(gen))",
        "options": [
          "[2, 4, 6] 3 [2, 4, 6]",
          "[2, 4, 6] 3 []",
          "[] 3 [2, 4, 6]",
          "[2, 4, 6] 3 None"
        ],
        "answer": 1,
        "explain": "A 假定生成器能重复消费，实际游标已到末尾；C 把顺序颠倒，第一次才是完整的；D 认为第二次返回 None，而 list() 返回的是空列表。B 正确：源列表长度不受影响，生成器第二次为空。",
        "tag": "practice"
      },
      {
        "id": "03-03-04-o5",
        "q": "需要把一批数据先排序、再按下标取第 100 个元素、最后多次渲染进模板，下列方案最合适的是哪个？",
        "options": [
          "全程用生成器，排序时套 sorted 之后继续惰性传递",
          "用迭代器加 islice 跳过前 100 个元素，再取值",
          "物化成 list，排序后按下标访问，需要时再复制一份",
          "用 itertools.tee 分出多路，分别处理排序与渲染"
        ],
        "answer": 2,
        "explain": "A 的 sorted 本身就要物化全部元素，套生成器只是掩盖了这点；B 用 islice 取第 100 个要逐条跳过前 99 个，还要额外处理排序；D 用 tee 分路会在内部缓存，多路差距大时内存反超 list。C 与下标访问加多次渲染的需求直接对齐。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "03-03-04-s1",
        "task": "分别用列表与生成器构造同样多的一万个整数，用 tracemalloc 测量两者构建并完整消费过程中的峰值内存并打印对比；再写一个工厂函数，证明生成器要靠重新创建才能二次消费。",
        "scaffold": "import tracemalloc\nfrom typing import Callable, Iterable, Iterator, List\n\n\ndef build_list(n: int) -> List[int]:\n    pass\n\n\ndef build_gen(n: int) -> Iterator[int]:\n    pass\n\n\ndef peak_bytes(func: Callable[[], Iterable[int]]) -> int:\n    # 用 tracemalloc 测量构建并消费全程的峰值\n    pass\n\n\ndef reusable(n: int) -> Callable[[], Iterator[int]]:\n    pass\n\n\nif __name__ == \"__main__\":\n    pass",
        "solution": "import tracemalloc\nfrom typing import Callable, Iterable, Iterator, List\n\n\ndef build_list(n: int) -> List[int]:\n    return [index * 2 for index in range(n)]\n\n\ndef build_gen(n: int) -> Iterator[int]:\n    for index in range(n):\n        yield index * 2\n\n\ndef peak_bytes(func: Callable[[], Iterable[int]]) -> int:\n    \"\"\"测量构建并完整消费过程中的峰值内存。\"\"\"\n    tracemalloc.start()\n    tracemalloc.reset_peak()\n    total = 0\n    for value in func():\n        total += value\n    _, peak = tracemalloc.get_traced_memory()\n    tracemalloc.stop()\n    return peak\n\n\ndef reusable(n: int) -> Callable[[], Iterator[int]]:\n    \"\"\"返回工厂而不是生成器本身，每次调用得到新游标。\"\"\"\n    return lambda: build_gen(n)\n\n\ndef main() -> None:\n    n = 10000\n    list_peak = peak_bytes(lambda: build_list(n))\n    gen_peak = peak_bytes(lambda: build_gen(n))\n    assert gen_peak \u003c list_peak, (gen_peak, list_peak)\n    print(f\"list peak={list_peak} gen peak={gen_peak}\")\n\n    factory = reusable(3)\n    assert list(factory()) == [0, 2, 4]\n    assert list(factory()) == [0, 2, 4]\n\n    single = build_gen(3)\n    assert list(single) == [0, 2, 4]\n    assert list(single) == [], \"生成器只能消费一次\"\n    print(\"ok\")\n\n\nif __name__ == \"__main__\":\n    main()",
        "checks": [
          "能否说清 list 与生成器的峰值内存差异来自哪里，而不只是背结论",
          "build_gen 直接消费两次时第二次是否为空，工厂函数是否绕开了这点",
          "peak_bytes 是否在测量前后正确启动与停止 tracemalloc",
          "是否没有为了省内存而额外物化中间结果的步骤"
        ],
        "hints": [
          "先让两种实现产出同样多的元素，再比较峰值，否则比的是规模而不是结构",
          "生成器的一次性来自游标，复用的手段是重新创建，不是重置"
        ]
      }
    ]
  },
  "03-03-05": {
    "concept": {
      "oneLine": "正挂在 yield 上的函数被外部要求收尾时，会先收到一次特殊的终止信号",
      "points": [
        "close() 在挂起点注入 GeneratorExit，生成器走完 finally 后才算正常关闭",
        "GeneratorExit 继承 BaseException，生成器内写 except Exception 捕不到它",
        "生成器捕获 GeneratorExit 后继续 yield，close 会抛 RuntimeError 而不是静默通过",
        "for 循环 break 不会关闭生成器，只有显式 close 或对象被回收才触发清理"
      ],
      "terms": [
        {
          "name": "GeneratorExit",
          "def": "close() 注入的终止异常，继承 BaseException，专供清理路径"
        },
        {
          "name": "GEN_CLOSED",
          "def": "生成器已终止的状态，frame 已释放，再 next 只抛 StopIteration"
        },
        {
          "name": "确定性释放",
          "def": "在明确的时间点执行清理，而不是等垃圾回收不确定地触发"
        },
        {
          "name": "finally 屏障",
          "def": "生成器内保证清理代码执行的唯一可靠手段"
        }
      ]
    },
    "principle": {
      "body": "生成器停在 yield 上时 frame 仍然活着，里面可能有打开的文件或持有的锁。让资源在确定时刻释放需要主动终止协议：close()。它在挂起点抛入 GeneratorExit，控制流从 yield 处冒出，沿异常路径穿过函数体，try/finally 得以执行，函数返回后 frame 释放，状态转入 GEN_CLOSED。\n\nGeneratorExit 继承 BaseException 而不是 Exception，这是刻意的层级选择。若它属于 Exception，常见的 except Exception 兜底会把它吞掉，close 永远等不到终止，资源泄漏且调用方无感。只有 finally 这种无条件路径能可靠覆盖它。\n\nclose 有三条出口：让 GeneratorExit 正常冒出或直接 return，close 返回 None；捕获 GeneratorExit 后再次 yield，解释器抛 RuntimeError 指出它忽略终止信号；抛出别的异常，该异常原样传给调用方。第二条最容易踩：在 finally 里写 yield，清理代码自己制造了这个 RuntimeError。\n\nfor 循环不负责清理：break 只停止索取，生成器仍挂在原地，资源没释放；只有显式 close 或引用归零才触发。\n\n判据：close 之后 finally 里的打印立刻出现，状态变 GEN_CLOSED；保留 finally 里的 yield，close 抛 RuntimeError；把清理写进 except Exception，close 时那段代码不执行。",
      "source": null,
      "pitfalls": [
        "把资源清理写在 except Exception 里，close 时 GeneratorExit 绕过它，文件句柄一直开着",
        "在 finally 里再 yield 一次，close 抛 RuntimeError，异常从清理路径反向炸回调用方",
        "以为 for 循环 break 会自动关闭生成器，实际它只是停止索取，frame 与资源都还在",
        "close 之后继续 next 期望拿到剩余元素，得到的是 StopIteration，剩余部分永久丢失"
      ]
    },
    "objective": [
      {
        "id": "03-03-05-o1",
        "q": "GeneratorExit 在异常层次中的位置，决定了它有什么行为特点？",
        "options": [
          "它继承 BaseException，except Exception 捕不到，只有 finally 能可靠覆盖",
          "它继承 Exception，能被常规的 except Exception 分支统一处理",
          "它继承 StopIteration，因此生成器每次结束时都会被自动抛出",
          "它继承 RuntimeError，只在 close 违反协议时才出现"
        ],
        "answer": 0,
        "explain": "B 把它归到 Exception 分支，正是资源泄漏的根源；C 混淆了终止信号与迭代结束信号；D 说反了，close 违规时抛的是 RuntimeError，不是 GeneratorExit。A 才对。",
        "tag": "concept"
      },
      {
        "id": "03-03-05-o2",
        "q": "调用 g.close() 时，生成器内部实际发生了什么？",
        "options": [
          "直接把 frame 释放掉，finally 块不会被执行",
          "先执行到函数末尾的 return，再回头补跑 finally",
          "在挂起点抛 GeneratorExit，沿异常路径穿过 finally 后终止",
          "把生成器标记为暂停，等下一次 next 时才真正清理"
        ],
        "answer": 2,
        "explain": "A 跳过了清理代码，等于主动泄漏资源；B 描述的是正常返回路径，close 不走这条；D 把它当成暂停，而 close 的语义是不可恢复的终止。C 描述了真实的注入方式与传播路径。",
        "tag": "principle"
      },
      {
        "id": "03-03-05-o3",
        "q": "下面这个生成器被 close 时会发生什么？\ndef g():\n    try:\n        yield 1\n    finally:\n        yield 2\n\nit = g()\nnext(it)\nit.close()",
        "options": [
          "正常关闭，finally 里的 yield 产出 2 后被丢弃",
          "抛 RuntimeError，因为生成器在终止信号之后又 yield 了",
          "把 GeneratorExit 抛给调用方，close 本身不返回",
          "静默关闭，finally 里的 yield 被解释器忽略"
        ],
        "answer": 1,
        "explain": "A 与 D 都以为 yield 会被静默处理，实际解释器把再次 yield 视为拒绝终止；C 说错，GeneratorExit 被生成器消化在内部，外抛的是 RuntimeError。B 才是真实结果。",
        "tag": "pitfall"
      },
      {
        "id": "03-03-05-o4",
        "q": "下面代码打印什么？\ndef g():\n    try:\n        yield 1\n        yield 2\n    finally:\n        print(\"cleanup\")\n\nit = g()\nfor value in it:\n    print(value)\n    break\nprint(\"after loop\")",
        "options": [
          "打印 1、cleanup、after loop 三行",
          "打印 1、2、cleanup、after loop 四行",
          "打印 1，随后抛 GeneratorExit 终止程序",
          "打印 1、after loop，cleanup 不出现"
        ],
        "answer": 3,
        "explain": "A 以为 break 会触发清理，实际 for 只停止索取并不调用 close；B 忽略 break，循环不会取第二个元素；C 编造了异常外泄。D 正确：清理要等显式 close 或对象被回收。",
        "tag": "practice"
      },
      {
        "id": "03-03-05-o5",
        "q": "一个函数需要在使用期内持有网络连接并逐条产出结果，下列清理方案最稳妥的是哪个？",
        "options": [
          "把生成器包在 with 语句里，由上下文管理器负责 close 与资源释放",
          "在生成器内部依赖对象被垃圾回收时自动触发清理",
          "在调用方每次用完后手动调用 close，并省略 finally 里的清理",
          "把清理代码放在 except Exception 分支里，覆盖异常退出路径"
        ],
        "answer": 0,
        "explain": "B 把释放时机交给回收器，长驻进程里可能拖很久；C 依赖调用方自律，一旦提前 return 就漏掉；D 用 Exception 分支捕不到 close 注入的 GeneratorExit。A 用 with 把释放点固定在语法作用域出口。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "03-03-05-s1",
        "task": "写一个按行读取文件的生成器，用 try/finally 保证被 close 时文件确实关闭；验证显式 close 之后清理标记只追加一次，并验证 for 加 break 之后生成器仍处于挂起状态、清理尚未发生。",
        "scaffold": "from inspect import getgeneratorstate\nfrom pathlib import Path\nfrom typing import Iterator, List\n\n\nCLOSED_FLAGS: List[bool] = []\n\n\ndef read_lines(path: Path) -> Iterator[str]:\n    # 打开文件，逐行产出，finally 里关闭并记录状态\n    pass\n\n\ndef main() -> None:\n    pass\n\n\nif __name__ == \"__main__\":\n    main()",
        "solution": "from inspect import getgeneratorstate\nfrom pathlib import Path\nfrom typing import Iterator, List\n\nCLOSED_FLAGS: List[bool] = []\n\n\ndef read_lines(path: Path) -> Iterator[str]:\n    \"\"\"逐行产出文件内容；无论正常结束还是被 close，都关闭文件。\"\"\"\n    handle = path.open(\"r\", encoding=\"utf-8\")\n    try:\n        for line in handle:\n            yield line.rstrip(\"\\n\")\n    finally:\n        handle.close()\n        CLOSED_FLAGS.append(handle.closed)\n\n\ndef main() -> None:\n    sample = Path(\"cleanup_demo.txt\")\n    sample.write_text(\"alpha\\nbeta\\ngamma\\n\", encoding=\"utf-8\")\n    try:\n        gen = read_lines(sample)\n        assert next(gen) == \"alpha\"\n        assert getgeneratorstate(gen) == \"GEN_SUSPENDED\"\n        assert CLOSED_FLAGS == [], \"尚未关闭\"\n\n        for _ in gen:\n            break\n        assert getgeneratorstate(gen) == \"GEN_SUSPENDED\"\n        assert CLOSED_FLAGS == [], \"break 不会触发清理\"\n\n        gen.close()\n        assert getgeneratorstate(gen) == \"GEN_CLOSED\"\n        assert CLOSED_FLAGS == [True], \"close 必须执行 finally 并关闭文件\"\n        assert list(gen) == []\n    finally:\n        sample.unlink()\n    print(\"ok\")\n\n\nif __name__ == \"__main__\":\n    main()",
        "checks": [
          "close 之后 CLOSED_FLAGS 是否恰好追加一次 True，证明 finally 真的执行了",
          "for 加 break 之后生成器状态是否仍为 GEN_SUSPENDED，文件尚未关闭",
          "是否把清理写在 finally 而不是 except Exception 分支",
          "临时文件是否在 finally 中删除，测试跑完不留残渣"
        ],
        "hints": [
          "把「关闭」放进 finally，它才会在异常路径与 close 路径上都执行",
          "先观察 break 之后的清点结果，再观察 close 之后的，两者对比才看得清差别"
        ]
      }
    ]
  },
  "03-03-06": {
    "concept": {
      "oneLine": "把若干只持一个上游的迭代器串起来，每段都不落地成中间列表",
      "points": [
        "itertools 里的函数全部返回迭代器，串联多层之后内存仍是常量级",
        "chain 依次接上多个来源，islice 取区间，groupby 把相邻同键元素聚成子迭代器",
        "拉式驱动：下游要一个才向上游取一个，天然形成背压，不会把上游一次抽干",
        "groupby 只聚合相邻元素，必须先按同一 key 排序，否则同一个键被切成多段"
      ],
      "terms": [
        {
          "name": "惰性管道",
          "def": "多个迭代器首尾相接，元素逐个流过而不在任何一层堆积"
        },
        {
          "name": "拉式求值",
          "def": "由最下游的 next 触发上游计算，而不是上游主动推送"
        },
        {
          "name": "groupby",
          "def": "把相邻同键元素聚成一个子迭代器，不排序也不缓存全量"
        },
        {
          "name": "背压",
          "def": "下游消费慢时上游自然被拖慢，避免中间缓冲膨胀"
        }
      ]
    },
    "principle": {
      "body": "itertools 的每个函数都只持有一个上游迭代器和极少内部状态，返回的又是迭代器。串联 chain、islice、groupby 之后，元素从最上游逐个取出、经过每层立即交给下游，任何一层都不累积整批数据，所以内存与管道长度无关，只与单个元素大小有关。\n\n驱动方向是拉式的：调用方对管道末尾 next 一次，请求沿链向上传递，最上游才产出一个元素，逐层加工后返回。没有中间队列，也就没有队列膨胀；下游消费慢，上游产出自然被拖慢，这就是背压。相比之下，先物化成 list 再分步处理的写法会在每步产生一整份中间结果，链条越长峰值内存越高。\n\nchain 把多个可迭代对象首尾相接，内部只需记住当前消费到哪个来源。islice 按 start、stop、step 取区间，注意它必须把 start 之前的元素真实取出来丢掉，无法跳过，因此对昂贵上游而言前置丢弃仍有代价；它也拒绝负数下标，因为惰性流不知道总量。\n\ngroupby 是最容易误用的一环。它只做一件事：把相邻且 key 相同的元素聚成一个子迭代器。key 一变就开新组，所以同一个 key 出现两次就是两个独立组，中间不合并、不回溯。这是它保持常量内存的代价，要得到真正的分组必须先按同一个 key 排序。另一处约束是子迭代器与父迭代器共享位置：一旦对父迭代器继续 next，之前的子组立刻失效，想留住内容必须当场消费掉。\n\n可验证的结论有两条：对无限序列套一层 islice 取前五项能立即返回，证明没有预取；对未排序序列做 groupby，组数会多于去重后的键数，排序后组数才等于键数。",
      "source": null,
      "pitfalls": [
        "直接对未排序序列跑 groupby，同一个键被切成多段，统计结果偏大且看上去毫无规律",
        "把 groupby 返回的子迭代器存进列表稍后再读，父迭代器一前进这些子组就失效成空",
        "以为 islice 能跳过昂贵计算，实际 start 之前的元素仍会被逐个取出再丢弃",
        "把 tee 当成免费的复制，两路消费速度差距大时内部缓存膨胀到与数据量同阶"
      ]
    },
    "objective": [
      {
        "id": "03-03-06-o1",
        "q": "groupby 返回的「分组」与用 dict 手工分组的结果，本质差别在哪？",
        "options": [
          "前者按 value 分组，后者按 key 分组",
          "前者只合并相邻的同键元素，后者按全量聚合",
          "前者会先自动排序，后者保持原始顺序",
          "前者返回列表，后者返回视图对象"
        ],
        "answer": 1,
        "explain": "A 编造了分组依据的差别，两者都按 key；C 说反了，groupby 明确不做排序；D 混淆了返回类型，groupby 的每个组是迭代器而不是列表。B 点出「相邻」这个关键约束。",
        "tag": "concept"
      },
      {
        "id": "03-03-06-o2",
        "q": "把 chain、islice、groupby 串成多层管道后，内存为什么不随层数增长？",
        "options": [
          "每层只持一个上游迭代器与少量状态，元素逐个流过不堆积",
          "管道会先把输入压缩，再在每一层解压出一小块使用",
          "解释器为 itertools 分配了共享缓冲区，各层共同复用",
          "每层都会把结果写入磁盘临时区，内存里只留索引"
        ],
        "answer": 0,
        "explain": "B 虚构了压缩解压，itertools 不做任何编码处理；C 编造了共享缓冲，各层状态彼此独立；D 描述的是外部排序的做法，管道不落盘。A 说明了常量级状态的来源。",
        "tag": "principle"
      },
      {
        "id": "03-03-06-o3",
        "q": "下面代码统计出的分组数量为什么偏多？\nfrom itertools import groupby\nrows = [(\"a\", 1), (\"b\", 2), (\"a\", 3)]\ncount = sum(1 for _ in groupby(rows, key=lambda r: r[0]))",
        "options": [
          "因为 groupby 每次都会复制一份输入，行数因此翻倍",
          "因为 lambda 每次返回新对象，key 比较永远不相等",
          "因为 a 出现两次却被 b 隔开，groupby 只合并相邻元素",
          "因为 sum 把每个子迭代器的长度也一起算了进去"
        ],
        "answer": 2,
        "explain": "A 虚构了复制，groupby 不复制输入；B 说错，字符串相等判断正常；D 混淆了计数对象，生成器表达式只数组不数元素。C 指出了「相邻才合并」这个真实原因。",
        "tag": "pitfall"
      },
      {
        "id": "03-03-06-o4",
        "q": "下面代码打印什么？\nfrom itertools import chain, islice\nfirst = [1, 2, 3]\nsecond = (x for x in [4, 5, 6])\nprint(list(islice(chain(first, second), 2, 5)))",
        "options": [
          "[1, 2, 3, 4, 5]",
          "[4, 5, 6]",
          "[3, 4, 5, 6]",
          "[3, 4, 5]"
        ],
        "answer": 3,
        "explain": "A 忽略了 start=2 会先丢弃前两个元素；B 把 chain 当成只接第二个来源，丢掉了 first 的全部内容；C 把 stop 当成闭区间边界，多取了末尾的 6。D 正确：丢弃 1、2 之后取到 3、4、5。",
        "tag": "practice"
      },
      {
        "id": "03-03-06-o5",
        "q": "要从三份日志里筛出 level=ERROR 的行、只取前 100 条、并按来源文件分组输出，下列实现最合适的是哪个？",
        "options": [
          "逐个文件 readlines 成三个列表，合并后再筛选取前 100 条",
          "用 chain 接三个文件对象，筛掉非 ERROR 后 islice 取 100 条，再按来源分组",
          "把三份日志全部读进一个 dict，键为文件名，值为该文件的行列表",
          "用 groupby 直接对三份日志分组，省略筛选与截断步骤"
        ],
        "answer": 1,
        "explain": "A 与 C 都把全部行物化，内存随日志规模线性增长；D 跳过了筛选与截断，而且 groupby 不排序就无法正确分组。B 用 chain 拼接来源、islice 提前截断，只消费到第 100 条为止。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "03-03-06-s1",
        "task": "用 itertools 组装一条日志处理管道：用 chain 合并三份日志行，筛出 ERROR 行，用 islice 只取前若干条，最后按来源文件统计条数；要求全程不物化整份日志，并验证 groupby 在排序前后的组数差异。",
        "scaffold": "from itertools import chain, groupby, islice\nfrom typing import Iterable, Iterator, List, Tuple\n\nRecord = Tuple[str, str]\n\n\ndef make_logs() -> List[Record]:\n    pass\n\n\ndef stream_records(records: List[Record]) -> Iterator[Record]:\n    pass\n\n\ndef pipeline(records: List[Record], limit: int) -> List[Tuple[str, int]]:\n    pass\n\n\nif __name__ == \"__main__\":\n    pass",
        "solution": "import itertools\nfrom itertools import chain, groupby, islice\nfrom typing import Iterable, Iterator, List, Tuple\n\nRecord = Tuple[str, str]\n\n\ndef make_logs() -> List[Record]:\n    \"\"\"构造三份日志，每条是 (来源文件, 行内容)。\"\"\"\n    app = [\n        (\"app.log\", \"ERROR disk full\"),\n        (\"app.log\", \"INFO started\"),\n        (\"app.log\", \"ERROR timeout\"),\n    ]\n    web = [\n        (\"web.log\", \"ERROR 502\"),\n        (\"web.log\", \"WARN slow\"),\n        (\"web.log\", \"ERROR 500\"),\n    ]\n    db = [\n        (\"db.log\", \"ERROR lock wait\"),\n        (\"db.log\", \"INFO vacuum\"),\n    ]\n    return app + web + db\n\n\ndef stream_records(records: List[Record]) -> Iterator[Record]:\n    \"\"\"按来源文件依次串接，chain 只记住当前来源。\"\"\"\n    sources = sorted({record[0] for record in records})\n\n    def by_source(source: str) -> Iterator[Record]:\n        for record in records:\n            if record[0] == source:\n                yield record\n\n    per_source = [by_source(source) for source in sources]\n    yield from chain.from_iterable(per_source)\n\n\ndef pipeline(records: List[Record], limit: int) -> List[Tuple[str, int]]:\n    \"\"\"筛 ERROR、取前 limit 条、再按来源统计；只物化被截断后的少量元素。\"\"\"\n    errors = (record for record in stream_records(records) if \"ERROR\" in record[1])\n    head = list(islice(errors, limit))\n    head.sort(key=lambda record: record[0])\n    grouped = groupby(head, key=lambda record: record[0])\n    return [(source, sum(1 for _ in group)) for source, group in grouped]\n\n\ndef main() -> None:\n    records = make_logs()\n    assert pipeline(records, 100) == [(\"app.log\", 2), (\"db.log\", 1), (\"web.log\", 2)]\n    assert pipeline(records, 3) == [(\"app.log\", 2), (\"db.log\", 1)]\n\n    assert list(islice(itertools.count(0), 5)) == [0, 1, 2, 3, 4]\n\n    unsorted_rows = [(\"a\", 1), (\"b\", 2), (\"a\", 3)]\n    raw_groups = sum(1 for _ in groupby(unsorted_rows, key=lambda row: row[0]))\n    sorted_rows = sorted(unsorted_rows, key=lambda row: row[0])\n    fixed_groups = sum(1 for _ in groupby(sorted_rows, key=lambda row: row[0]))\n    assert raw_groups == 3 and fixed_groups == 2\n    print(\"ok\")\n\n\nif __name__ == \"__main__\":\n    main()",
        "checks": [
          "pipeline 是否在 islice 截断之后才做排序与分组，没有把整份日志读进内存",
          "对未排序序列直接 groupby 时组数是否明显大于排序之后的组数",
          "islice 作用于 itertools.count() 这类无限序列时是否立即返回",
          "chain 合并三份来源时是否保持各来源内部的行顺序"
        ],
        "hints": [
          "先想清楚 groupby 需要什么前提，再决定排序放在截断之前还是之后",
          "把「取前 N 条」放在筛选之后、分组之前，能省掉大量后续计算",
          "在列表推导式里嵌生成器表达式时要盯住变量绑定时机，晚绑定会让每个生成器都指向最后一个来源"
        ]
      }
    ]
  },
  "03-04-01": {
    "concept": {
      "oneLine": "省掉 def 与名字的单表达式函数，代价是失去了命名带来的调试线索",
      "points": [
        "lambda 的语法是 lambda 参数表: 表达式，表达式的值自动成为返回值，没有 return 的位置",
        "它与 def 创建的是同一种 function 对象，调用开销相同，说 lambda 更快的说法没有字节码依据",
        "循环里创建的 lambda 通过闭包引用循环变量，调用时才解析，因此全部指向最后一次的变量值",
        "lambda 不能承载语句、注解与多行分支，复杂逻辑写成 def 更便于测试、复用与定位故障"
      ],
      "terms": [
        {
          "name": "匿名函数",
          "def": "没有绑定名字的函数对象，它的 __name__ 与 __qualname__ 都显示为 \u003clambda>"
        },
        {
          "name": "表达式体",
          "def": "lambda 唯一的函数体形式，求值结果直接作为调用返回值，不需要 return 语句"
        },
        {
          "name": "晚绑定",
          "def": "闭包中的自由变量在调用时才解析，而不是在函数对象创建时取一份值快照"
        },
        {
          "name": "可序列化性",
          "def": "对象能否被 pickle 按模块名加点号路径重新找到，lambda 因名字不存在而不具备"
        }
      ]
    },
    "principle": {
      "body": "lambda 在编译期被处理成一个只做两件事的代码对象：求值那条表达式，把结果返回。参数表照常编译成形参声明，函数体只有一个表达式，编译器在末尾补上返回指令。运行时它与 def 走同一路径，得到同一种 function 对象，调用开销完全相同，所以「lambda 比 def 快」在字节码层面没有依据。\n\n设计动因只有一个：在需要函数值的位置直接内联。sorted(rows, key=lambda r: r[1]) 读起来就是按第二个字段排；换成 def 要先把函数写到别处、起个名字、再回头引用。语言刻意不给 lambda 加语句块：一旦允许语句，它立刻变成 def 的同义词，两套等价语法只会增加阅读负担。代价也随之固定，不能写多行逻辑，不能加注解，不能写文档字符串。\n\n调试上的损失来自命名。lambda 的 __name__ 与 __qualname__ 都是 \u003clambda>，代码对象的 co_name 同样如此，traceback 只剩文件名、行号和 \u003clambda>。名字还决定可序列化性：pickle 按模块名加属性名查找对象，\u003clambda> 在模块里并不存在，序列化直接抛 PicklingError，因此 lambda 既不能交给进程池，也不能落进缓存文件。\n\n晚绑定是第二条边界。lambda 体内的自由变量在调用时从闭包解析，不在定义时取快照；循环里创建的一批 lambda 引用同一个变量，循环结束时它只剩最后一个值。修法是用默认参数把当前值钉住，或改用 def 包一层把值转成参数。\n\n可验证判据：(lambda: 0).__name__ 得到 \u003clambda>；pickle.dumps(lambda x: x) 抛 PicklingError。",
      "source": null,
      "pitfalls": [
        "在 lambda 里塞三目表达式加推导式加海象运算符的复合逻辑，出错时 traceback 只有 \u003clambda> 和行号，无法判断是哪一步算错",
        "用 [lambda: i for i in range(n)] 建一批回调，全部返回同一个最终值，绑定要在默认参数里取值或改用 def 包一层",
        "把 lambda 塞进配置再交给进程池或缓存文件，序列化阶段直接抛 PicklingError，任务在启动前就失败",
        "以为 lambda 调用比 def 快，把热路径上的具名函数改成 lambda，实测没有差异，反而丢掉了可读的函数名"
      ]
    },
    "objective": [
      {
        "id": "03-04-01-o1",
        "q": "关于 lambda 与 def 创建出来的对象，下列哪一项描述是准确的？",
        "options": [
          "lambda 创建的是另一种函数对象，只能在排序或过滤这类回调场景里被调用",
          "def 会创建函数对象，而 lambda 只完成一次表达式求值，不产生可调用的对象",
          "两者创建的都是同一种 function 对象，差别在命名与函数体只能是单个表达式",
          "lambda 的调用开销明显更小，因为它不需要为每次调用创建新的栈帧"
        ],
        "answer": 2,
        "explain": "A 编出了两种函数对象，实际 type(lambda: 0) 就是 function；B 把表达式求值当成了返回结果，lambda 本身就返回函数对象；D 错在开销判断，两者都走同一套调用协议，帧一样要建。C 才对。",
        "tag": "concept"
      },
      {
        "id": "03-04-01-o2",
        "q": "从语言实现的角度看，lambda 里为什么写不了 return、assert 或赋值语句？",
        "options": [
          "语法上函数体位置只接受一个表达式，该表达式的值由编译器补成返回值",
          "解释器在运行期检查函数体，发现语句就抛 SyntaxError",
          "lambda 的函数体被编译成生成器，语句与生成器的语义无法共存",
          "lambda 缺少 __code__ 属性，因此装不下多行逻辑的字节码"
        ],
        "answer": 0,
        "explain": "B 把编译期的语法限制说成运行期检查，SyntaxError 在解析阶段就出现；C 把 lambda 与生成器混为一谈，它返回的是普通函数；D 说反了，lambda 有完整的 __code__。A 描述的语法约束才准确。",
        "tag": "principle"
      },
      {
        "id": "03-04-01-o3",
        "q": "下面这段代码打印出来的结果是什么，原因是什么？\nfuncs = [lambda: i for i in range(3)]\nprint([f() for f in funcs])",
        "options": [
          "[0, 1, 2]，因为每次迭代都把当时的 i 复制进了新函数",
          "[3, 3, 3]，因为循环结束后 i 的值是 3",
          "抛 NameError，因为 lambda 体内看不到循环变量",
          "[2, 2, 2]，因为闭包在调用时才解析 i，此时它停在最后一个值"
        ],
        "answer": 3,
        "explain": "A 假设了定义时快照，闭包不复制值；B 把 range(3) 的终点当成了变量终值，i 停在 2；C 说错了作用域，推导式的作用域外层的 i 仍可被闭包读到。D 描述的晚绑定才是真实原因。",
        "tag": "pitfall"
      },
      {
        "id": "03-04-01-o4",
        "q": "下面代码两次打印分别是什么？\nops = {'add': lambda a, b: a + b, 'mul': lambda a, b: a * b}\nprint(ops['add'](2, 3), ops['mul'].__name__)",
        "options": [
          "5 mul",
          "5 \u003clambda>",
          "6 \u003clambda>",
          "抛 KeyError，因为 lambda 不能作为字典的值"
        ],
        "answer": 1,
        "explain": "A 以为字典键会变成函数名，实际 __name__ 由创建方式决定；C 算错了加法，2 加 3 是 5 不是 6；D 完全不成立，函数对象做字典值完全合法。B 才是真实输出。",
        "tag": "practice"
      },
      {
        "id": "03-04-01-o5",
        "q": "要给一批记录排序，排序键需要取字段、处理字段缺失、还要按类型分档，哪种写法最合适？",
        "options": [
          "把三段逻辑用三目表达式拼进一个 lambda，保持调用处只有一行",
          "在调用处写 lambda，出错时靠行号定位具体是哪一段逻辑",
          "先按字段排序，再对缺失项单独排序，最后手工拼接两个结果",
          "定义具名函数作 key，把缺失处理与分档写成带注释的几步，再按名传入"
        ],
        "answer": 3,
        "explain": "A 把可读性押在一行上，lambda 一旦出错 traceback 只给 \u003clambda>；B 明知定位困难还主动选它，属于自找麻烦；C 分两趟排序容易在并列与边界上出错，还多一次遍历。D 才对。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "03-04-01-s1",
        "task": "建一个运算分发表：用 lambda 注册加、减、乘三种运算，除法改写为具名函数 safe_div 并做除零校验；再实现 failing_frame_name 触发异常后取出最内层帧的函数名，用断言证明 lambda 与具名函数在 traceback 里留下的名字不同。",
        "scaffold": "import sys\nimport traceback\n\nOPS = {}\n\n\ndef apply_all(start, pairs):\n    # 逐个查表求值\n    pass\n\n\ndef failing_frame_name(func, *args):\n    # 触发异常，取最内层帧的函数名\n    pass\n\n\nif __name__ == '__main__':\n    print(apply_all(0, [('add', 3)]))",
        "solution": "import sys\nimport traceback\n\nOPS = {\n    'add': lambda a, b: a + b,\n    'sub': lambda a, b: a - b,\n    'mul': lambda a, b: a * b,\n}\n\n\ndef safe_div(a, b):\n    if b == 0:\n        raise ZeroDivisionError('除数不能为 0')\n    return a / b\n\n\nOPS['div'] = safe_div\n\n\ndef apply_all(start, pairs):\n    total = start\n    for name, operand in pairs:\n        total = OPS[name](total, operand)\n    return total\n\n\ndef failing_frame_name(func, *args):\n    try:\n        func(*args)\n    except Exception:\n        tb = sys.exc_info()[2]\n        return traceback.extract_tb(tb)[-1].name\n    return ''\n\n\ndef main() -> None:\n    assert apply_all(0, [('add', 3), ('mul', 4)]) == 12\n    assert apply_all(10, [('sub', 4), ('div', 2)]) == 3.0\n\n    assert failing_frame_name(lambda a, b: a / b, 1, 0) == '\u003clambda>'\n    assert failing_frame_name(safe_div, 1, 0) == 'safe_div'\n    assert OPS['add'].__name__ == '\u003clambda>'\n    assert safe_div.__name__ == 'safe_div'\n\n    try:\n        apply_all(1, [('div', 0)])\n    except ZeroDivisionError as exc:\n        assert '除数' in str(exc)\n    else:\n        raise AssertionError('除零必须报错')\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否用 __name__ 的取值说清 lambda 与具名函数在 traceback 里的差别",
          "apply_all 是否能对同一条流水线连续施加多个运算且顺序正确",
          "safe_div 的除零错误是否带可读信息而不是裸的 ZeroDivisionError",
          "是否没有把需要分支判断的除法硬塞进 lambda"
        ],
        "hints": [
          "先想清楚异常对象上挂着什么：sys.exc_info() 的第三个元素是 traceback 链",
          "traceback.extract_tb 返回的是帧摘要列表，最内层在末尾，试着一层层打印 name 看结构"
        ]
      }
    ]
  },
  "03-04-02": {
    "concept": {
      "oneLine": "把逐元素变换交给现成的高阶函数，用惰性换内存，用推导式换可读",
      "points": [
        "map 与 filter 返回惰性迭代器而不是列表，能一遍流过大数据，但只能消费一次且不支持 len 与切片",
        "map 可同时接收多个可迭代对象，按最短的那个截断；filter 允许 function 传 None 按真值筛选，map 传 None 直接报错",
        "推导式能表达变换加过滤加嵌套的多步逻辑，map 只能做元素个数与顺序都不变的一对一映射",
        "被映射的函数是 C 实现的内置时 map 通常更快，是 Python 函数时两者差距会被函数体抵消"
      ],
      "terms": [
        {
          "name": "惰性迭代器",
          "def": "只在下游索取时才算下一个元素的迭代器，map 与 filter 的返回值都属于这一类"
        },
        {
          "name": "逐元素映射",
          "def": "对序列每个元素套同一个函数，元素个数与先后顺序保持不变"
        },
        {
          "name": "真值筛选",
          "def": "按元素自身的布尔值决定去留，filter 的 function 传 None 时就是这种行为"
        },
        {
          "name": "列表推导式",
          "def": "在一个表达式里完成遍历、变换与条件过滤，结果立刻物化成列表"
        }
      ]
    },
    "principle": {
      "body": "map 对象内部保存两类东西：待调用的函数，以及每个可迭代参数各自的迭代器。每次 next() 它对每个迭代器各取一项、装成参数元组、调用函数；任一迭代器抛 StopIteration 整轮立刻结束，已取到的值被丢弃。多序列按最短截断就是这条实现的直接结果。filter 保存谓词与迭代器，循环取项直到谓词为真才交出元素；谓词传 None 时改用真值判断，而 map 的 function 传 None 抛 TypeError。\n\n速度差异取决于哪一层在跑循环。推导式的 for 由字节码驱动，每个元素要执行 FOR_ITER、LOAD、CALL 一串指令；map 的循环体在 C 里，每次迭代只剩一次函数调用。被映射的函数若是 C 实现的内置，如 str.strip、abs，这次调用也不进 Python 帧，整条链留在 C 层，大数据上能测出加速；若是 lambda 或 def，调用照样建帧，省下的只有字节码循环那一小块。因此用 map 加 lambda 替代本可直接写的推导式，通常既没换来速度又丢了可读性。\n\nmap 与 filter 来自函数式传统，保留它们是为了让已有具名函数能被直接复用，也让管道式代码不必为一步映射造一个推导式；推导式承担更复杂的形态，包括变换加过滤、嵌套遍历与结果立刻物化。选型可落成三问：函数是否已有名字，下游能否接受惰性迭代器，是否需要过滤或多层展开。\n\n失效边界集中在惰性与截断。两者返回的都是一次性迭代器，第二次遍历得到空且不报错；没有 len，也不能切片；多序列截断会把长出来的记录静默丢掉。可验证判据：list(map(pow, [2, 3, 4], [1, 2])) 只得到两项；对同一个 map 对象取两次 list，第二次为空。",
      "source": null,
      "pitfalls": [
        "把 map 的返回值存进变量当列表反复用，第二次遍历拿到空，下游统计变成 0 也不报错",
        "用 map 配多序列对齐两份数据，长度不等时按最短静默截断，多出来的记录凭空消失且无告警",
        "相信 map 一定比推导式快，把可读的推导式改成 map 加 lambda，实测差距落在噪声里",
        "用 filter(None, values) 过滤空值，连 0 和 0.0 一起滤掉，金额为零的记录被悄悄吞掉"
      ]
    },
    "objective": [
      {
        "id": "03-04-02-o1",
        "q": "map 的返回值与列表推导式的产物，本质差别在哪里？",
        "options": [
          "两者都立刻算出完整结果，只是 map 的函数参数写在前面",
          "map 返回惰性迭代器且只能消费一次，推导式立刻构建出一个新列表",
          "map 返回生成器函数，推导式返回元组，所以前者不能索引",
          "filter 返回列表，map 返回迭代器，两者产物类型相反"
        ],
        "answer": 1,
        "explain": "A 忽略了惰性，map 不预先计算任何元素；C 把 map 对象与生成器函数混为一谈，还把推导式的结果类型说成元组；D 把 filter 说成返回列表，它同样返回惰性对象。B 才对。",
        "tag": "concept"
      },
      {
        "id": "03-04-02-o2",
        "q": "当被映射的函数是内置函数时，map 往往比等价推导式快，根本原因是什么？",
        "options": [
          "map 会把传入的函数改写成等价的 C 代码再执行",
          "map 会按元素值缓存结果，重复出现的元素只算一次",
          "map 在内部把多个元素分批交给工作线程并行处理",
          "map 的遍历循环在 C 层完成，每项只剩一次函数调用，省掉了逐元素的字节码执行"
        ],
        "answer": 3,
        "explain": "A 编造了一个不存在的改写过程，函数还是原来那个；B 把 map 与记忆化混为一谈，它不做任何缓存；C 把并发引入单线程函数，标准库 map 不做并行。D 才是 C 层循环带来的收益。",
        "tag": "principle"
      },
      {
        "id": "03-04-02-o3",
        "q": "下面写法会得到什么结果，问题出在哪里？\nstream = map(str.strip, [' a ', ' b '])\nprint(list(stream))\nprint(list(stream))",
        "options": [
          "第二次打印空列表，因为 map 对象是迭代器，位置状态只有一份",
          "两次都打印 ['a', 'b']，因为 map 每次都会重新遍历输入",
          "第二次抛 StopIteration，迭代器耗尽后继续索取会报错",
          "第二次抛 ValueError，因为输入列表已经被消费掉了"
        ],
        "answer": 0,
        "explain": "B 假设 map 保留输入副本，它只持有迭代器引用；C 把列表转换时的内部异常外泄了，list() 会把 StopIteration 当正常结束；D 报的异常类型不对，消费迭代器不会改动原列表。A 才对。",
        "tag": "pitfall"
      },
      {
        "id": "03-04-02-o4",
        "q": "下面代码的输出是什么？\nprint(list(map(pow, [2, 3, 4], [1, 2])))",
        "options": [
          "[2, 9, 64]",
          "抛 TypeError，因为两个序列长度不一致",
          "[2, 9]",
          "[3, 8]"
        ],
        "answer": 2,
        "explain": "A 以为会补齐继续算第三项，短的迭代器耗尽后整轮就停；B 默认会校验长度，map 并不报错；D 把幂的底数与指数顺序反了，2 的 1 次方是 2 不是 3。C 描述的截断结果才对。",
        "tag": "practice"
      },
      {
        "id": "03-04-02-o5",
        "q": "已有一个具名函数 normalize，要作用在二十万个元素上，下游本身就是逐项消费的循环，且要求峰值内存最低，哪种写法最合适？",
        "options": [
          "写 [normalize(x) for x in items]，先拿到完整列表再交给下游",
          "写 list(map(normalize, items))，显式物化以便下游复用",
          "直接写 map(normalize, items) 交给下游逐项消费，不提前物化",
          "写 filter(normalize, items)，用谓词形式顺便完成映射"
        ],
        "answer": 2,
        "explain": "A 与 B 都把二十万项一次性放进内存，峰值等于全量；D 混淆了映射与筛选，filter 会按真值决定去留而不是产出映射结果。C 保持惰性，峰值内存恒定。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "03-04-02-s1",
        "task": "为同一个规整化函数 normalize 实现三条管线：列表推导式版、map 加 filter 版、惰性截取版，用断言验证三者对同一输入结果一致；再写一组断言证明 map 对象只能消费一次、filter 的 None 谓词会连 0 一起滤掉。",
        "scaffold": "from itertools import islice\n\n\ndef normalize(text):\n    return text.strip().lower()\n\n\ndef via_listcomp(lines):\n    pass\n\n\ndef via_map_filter(lines):\n    pass\n\n\ndef lazily(lines, limit):\n    pass\n\n\nif __name__ == '__main__':\n    print(via_listcomp(['  A ', '']))",
        "solution": "from itertools import islice\n\n\ndef normalize(text: str) -> str:\n    return text.strip().lower()\n\n\ndef via_listcomp(lines):\n    return [normalize(line) for line in lines if normalize(line)]\n\n\ndef via_map_filter(lines):\n    stripped = map(normalize, lines)\n    return list(filter(None, stripped))\n\n\ndef lazily(lines, limit: int):\n    stream = filter(None, map(normalize, lines))\n    return list(islice(stream, limit))\n\n\ndef main() -> None:\n    lines = ['  Alpha ', '', ' Beta', '   ', 'GAMMA  ']\n\n    expected = ['alpha', 'beta', 'gamma']\n    assert via_listcomp(lines) == expected\n    assert via_map_filter(lines) == expected\n    assert lazily(lines, 2) == ['alpha', 'beta']\n\n    stream = map(normalize, lines)\n    assert next(stream) == 'alpha'\n    assert list(stream)[:2] == ['', 'beta']\n    assert list(stream) == [], 'map 对象只能消费一次'\n\n    nums = [0, 1, 2, 3]\n    assert list(filter(None, nums)) == [1, 2, 3]\n    assert [value for value in nums if value] == [1, 2, 3]\n\n    try:\n        list(map(None, nums))\n    except TypeError:\n        pass\n    else:\n        raise AssertionError('map 的 function 不能是 None')\n\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否说清 map 与推导式在产物类型上的差别，而不是只背语法",
          "三条管线对同一输入的输出是否完全一致，包括空串与纯空白行",
          "是否验证了 map 对象第二次被索取时返回空而不是重复数据",
          "lazily 是否真的只取前 limit 个元素，没有把整个输入先物化"
        ],
        "hints": [
          "先用一组带空串和纯空白的输入跑三条管线，结果不一致的地方就是理解偏差所在",
          "想清楚 filter 的 None 谓词到底按什么判断：不是判空字符串，而是判元素的布尔值"
        ]
      }
    ]
  },
  "03-04-03": {
    "concept": {
      "oneLine": "用 C 实现的取值器替代一次性匿名函数，既省调用开销又能被序列化",
      "points": [
        "itemgetter 用下标取值 obj[key]，attrgetter 用 getattr 取属性，二者都是 C 类型，调用时不进入 Python 帧",
        "传多个键时 itemgetter 与 attrgetter 返回元组，正好构成一次比较完成多级排序的 key",
        "attrgetter 支持点号路径逐层取属性，itemgetter 不做路径解析，只按给定键做一次下标访问",
        "lambda 无法被 pickle，itemgetter 与 attrgetter 可以，这决定了它们能否作为参数传给另一个进程"
      ],
      "terms": [
        {
          "name": "取值器",
          "def": "把取值动作包装成可调用对象的工具，operator 模块的 itemgetter 与 attrgetter 属此类"
        },
        {
          "name": "可序列化",
          "def": "对象能被 pickle 编码成字节流并在别处还原，前提是能按模块级名字查找到"
        },
        {
          "name": "多级排序键",
          "def": "key 返回元组，排序时按元组位置依次比较，前面相等才比较后面"
        },
        {
          "name": "方法调用器",
          "def": "methodcaller 把取到某个方法再调用这一步包成可调用对象，与取值器同一族"
        }
      ]
    },
    "principle": {
      "body": "itemgetter 构造时把键元组存进一个 C 结构体。被调用时对单个键直接走下标协议取一次值，多个键则依次取值装进元组返回。attrgetter 把点号切成名字元组，逐层取属性。两者都是 C 里的可调用类型，tp_call 直接指向 C 函数，每次调用既不创建 Python 帧，也不执行字节码。\n\n与 lambda 的差距需要量化，否则容易误判。排序时 key 只在预处理阶段被调用 n 次，主导成本的是 O(n log n) 次元素比较。换成 itemgetter 省掉的是 n 次 Python 函数调用的开销，整体加速取决于 n 与比较本身的代价：十万元素能测出差距，一百个元素时落在噪声里。说换 operator 就能让排序快一个数量级，方向是错的。\n\n可序列化的机制值得单独讲。pickle 遇到不能自动识别的对象时按名字查找：记录模块名、属性名与构造参数，还原时重新调用一次构造。itemgetter 的名字在 operator 里稳定存在，键又能被 pickle，整条路径成立。lambda 的限定名是 \u003clambda>，模块里没有这个属性，查找失败即抛 PicklingError。这直接决定一个 key 函数能不能交给进程池、能不能写进缓存文件。\n\n失效边界集中在协议不匹配。itemgetter 对没有 __getitem__ 的对象抛 TypeError，attrgetter 对缺失属性抛 AttributeError，键不存在时 itemgetter 抛 KeyError；attrgetter 走点号路径时若中间层是 None，抛的仍是 AttributeError，看起来像字段名写错。可验证判据：pickle.loads(pickle.dumps(itemgetter(1)))(['a', 'b']) 得到 'b'。",
      "source": null,
      "pitfalls": [
        "对普通对象用 itemgetter 加字段名去排序，对象没有下标协议，直接抛 not subscriptable 的 TypeError",
        "attrgetter 走点号路径时中途遇到 None 抛 AttributeError，被误判成字段名拼写错误",
        "以为换成 itemgetter 能让排序快一个数量级，实测只省下少量 key 调用时间，瓶颈仍在比较",
        "把 lambda 当排序键传给进程池，序列化阶段就抛 PicklingError，任务在子进程启动前整体失败"
      ]
    },
    "objective": [
      {
        "id": "03-04-03-o1",
        "q": "itemgetter 与 attrgetter 在取值方式上的差别是什么？",
        "options": [
          "前者只取字典的键，后者只取列表的下标位置",
          "两者都走 getattr，只是失败时抛出的异常类型不同",
          "前者只能用于元组，后者只能用于字典这类映射对象",
          "前者用 obj[key] 走下标协议，后者用 getattr 按属性名逐层取"
        ],
        "answer": 3,
        "explain": "A 把两者的适用范围收窄了，itemgetter 对列表和字典都能用；B 把两条完全不同的取值路径合并成一条；C 同样缩小了适用范围且颠倒了归属。D 描述的两条路径才对。",
        "tag": "concept"
      },
      {
        "id": "03-04-03-o2",
        "q": "把排序键从 lambda r: r[1] 换成 itemgetter(1)，速度提升来自哪里？",
        "options": [
          "itemgetter 是 C 类型，调用不创建 Python 帧；lambda 每次调用都要执行一遍字节码",
          "itemgetter 会记住上一次取到的值，重复元素直接复用结果",
          "itemgetter 跳过了哈希查找，把下标访问改成指针偏移",
          "sorted 对 itemgetter 走另一套排序算法，比较次数更少"
        ],
        "answer": 0,
        "explain": "B 把取值器说成缓存器，它每次调用都重新取；C 描述的实现细节不成立，列表下标本来就是偏移；D 编造了并行算法，sorted 对任何 key 都用同一套排序。A 才是真实原因。",
        "tag": "principle"
      },
      {
        "id": "03-04-03-o3",
        "q": "对一组普通类实例执行 sorted(data, key=itemgetter('name'))，会发生什么？",
        "options": [
          "正常按 name 排序，因为 itemgetter 会自动回退到属性访问",
          "抛 KeyError，因为这些实例里没有名为 name 的键",
          "抛 TypeError，实例不支持下标访问，下标协议无法完成",
          "排序成功但顺序不可预测，回退路径按对象地址比较"
        ],
        "answer": 2,
        "explain": "A 假设了自动回退，itemgetter 只走下标协议，不会改走属性；B 报的异常不对，KeyError 属于映射键缺失；D 编了一个按地址比较的回退，取值失败时不会产生顺序。C 才是真实后果。",
        "tag": "pitfall"
      },
      {
        "id": "03-04-03-o4",
        "q": "下面代码输出什么？\nfrom operator import itemgetter\n\nrows = [('b', 2), ('a', 1), ('b', 0)]\nprint(sorted(rows, key=itemgetter(0, 1)))",
        "options": [
          "[('b', 0), ('b', 2), ('a', 1)]",
          "[('a', 1), ('b', 0), ('b', 2)]",
          "[('a', 1), ('b', 2), ('b', 0)]",
          "抛 TypeError，因为 key 返回了元组"
        ],
        "answer": 1,
        "explain": "A 只按第二个字段排了，忽略了第一个分量优先；C 在第一个分量相同时没有继续比较第二项；D 说反了，元组正好可比较，是支持的多级键形态。B 才对。",
        "tag": "practice"
      },
      {
        "id": "03-04-03-o5",
        "q": "要把排序键函数交给多进程 worker，键必须能被序列化，同时希望取值尽量快，哪种最合适？",
        "options": [
          "直接用 lambda，写法最短，语义也最直观",
          "写一个闭包捕获字段名，再返回内部函数作键",
          "用 partial 包一个 lambda，把字段名提前绑定进去",
          "用 operator.itemgetter 加字段名，它是 C 类型且构造参数可序列化"
        ],
        "answer": 3,
        "explain": "A 的 lambda 找不到模块级名字，pickle 直接抛 PicklingError；B 的闭包同样不可序列化，内部函数没有模块级路径；C 只是把不可序列化的 lambda 塞进了 partial，序列化时仍失败。D 对。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "03-04-03-s1",
        "task": "用 itemgetter 对二元组列表做两级排序，用 attrgetter 对 dataclass 记录做两级排序；再用 pickle 序列化往返证明两种取值器可用而 lambda 不可用，并用断言验证对普通对象误用 itemgetter 会抛 TypeError。",
        "scaffold": "import pickle\nfrom dataclasses import dataclass\nfrom operator import attrgetter, itemgetter\n\n\n@dataclass\nclass Player:\n    name: str\n    score: int\n\n\ndef rank_rows(rows):\n    pass\n\n\ndef rank_players(players):\n    pass\n\n\nif __name__ == '__main__':\n    print(rank_rows([('b', 2), ('a', 3)]))",
        "solution": "import pickle\nfrom dataclasses import dataclass\nfrom operator import attrgetter, itemgetter\n\n\n@dataclass\nclass Player:\n    name: str\n    score: int\n\n\ndef rank_rows(rows):\n    return sorted(rows, key=itemgetter(1, 0))\n\n\ndef rank_players(players):\n    return sorted(players, key=attrgetter('score', 'name'))\n\n\ndef can_pickle(target) -> bool:\n    try:\n        pickle.dumps(target)\n    except Exception:\n        return False\n    return True\n\n\ndef main() -> None:\n    rows = [('b', 2), ('a', 3), ('c', 2)]\n    assert rank_rows(rows) == [('b', 2), ('c', 2), ('a', 3)]\n    assert rows == [('b', 2), ('a', 3), ('c', 2)], 'sorted 不改原序列'\n\n    players = [Player('b', 2), Player('a', 3), Player('c', 2)]\n    ordered = rank_players(players)\n    assert [p.name for p in ordered] == ['b', 'c', 'a']\n\n    key = itemgetter(1, 0)\n    assert key(['x', 'y']) == ('y', 'x')\n    assert pickle.loads(pickle.dumps(key))(['x', 'y']) == ('y', 'x')\n    assert pickle.loads(pickle.dumps(attrgetter('score')))(Player('z', 7)) == 7\n\n    assert not can_pickle(lambda record: record[1])\n    assert can_pickle(key)\n\n    try:\n        sorted([Player('a', 1)], key=itemgetter('name'))\n    except TypeError:\n        pass\n    else:\n        raise AssertionError('对象不支持下标访问时必须抛 TypeError')\n\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "rank_rows 是否在第一个分量相等时才去比较第二个分量",
          "rank_players 是否用一次 attrgetter 传两个名字完成两级排序",
          "能否说清 lambda 序列化失败的机制是模块里查不到 \u003clambda> 这个名字",
          "对 dataclass 实例误用 itemgetter 时是否确实得到 TypeError 而不是悄悄成功"
        ],
        "hints": [
          "先分别打印 itemgetter(1) 与 attrgetter('score') 的调用结果，确认两条取值路径不同",
          "序列化实验只要 dump 一次就够，异常类型会直接告诉你对象是按名字查找失败的"
        ]
      }
    ]
  },
  "03-04-04": {
    "concept": {
      "oneLine": "把一部分参数提前钉在原函数上，得到一个签名更短、可直接调用的新对象",
      "points": [
        "partial(func, 参数) 保存原函数、预绑定的位置参数与关键字参数，调用时合并后转发给原函数",
        "预绑定的位置参数从最左边起算，本次传入的位置参数接在后面，无法跳过前面去绑后面的参数",
        "关键字绑定可以被调用时同名的关键字覆盖，位置绑定不能被覆盖，两种绑定的语义并不对称",
        "partial 对象带 func、args、keywords 三个属性可内省，inspect.signature 能算出剩余的签名"
      ],
      "terms": [
        {
          "name": "参数固化",
          "def": "把某些实参提前绑定到可调用对象上，调用时只需提供剩下的参数"
        },
        {
          "name": "可调用对象",
          "def": "实现了 __call__ 的对象，partial 实例本身就是这类对象而非函数"
        },
        {
          "name": "关键字覆盖",
          "def": "调用时传入的同名关键字替换掉预绑定的值，位置参数没有这种行为"
        },
        {
          "name": "partialmethod",
          "def": "把 partial 绑定成类内方法描述符的变体，用于固化 self 之后的参数"
        }
      ]
    },
    "principle": {
      "body": "partial 是一个带 __call__ 的对象，内部保存三样东西：原函数、预绑定的位置参数元组、预绑定的关键字字典。被调用时它把预绑定的位置参数与本次传入的位置参数拼成新元组，把两边关键字合并成新字典，同名时以调用方为准，最后转发给原函数。\n\n由此推出两条顺序规则：位置追加，关键字覆盖。位置追加意味着 partial(f, 1) 永远把 1 钉在第一个形参上，无法空出第一个位置去钉第二个；想固定后面的位置参数只能改用关键字绑定，前提是那个形参有名字。这条规则是理解一切 partial 行为的分水岭，直觉上以为先传哪个就绑哪个，实际按位置从左往右数。\n\n签名视角能把两种绑定区分开。inspect.signature 处理 partial 时移除已绑定的位置参数，关键字绑定的参数则保留为带默认值的 keyword-only 项：partial(connect, port=8080) 得到 (host, *, port=8080, timeout=5)，而 partial(connect, 8080) 得到 (port, timeout=5)。\n\n与默认参数的差别在求值时机与归属。def f(a, b=2) 的默认值在定义时求值一次并成为签名的一部分；partial 在绑定时刻保存引用，原函数不变，生成的是另一个可调用对象，因此同一个函数能派生出多个配置不同的版本。与闭包相比，闭包能插参数到任意位置并在转发前计算，partial 只做重排与固定，但它在函数与绑定值都可序列化时能被 pickle。\n\n失效边界：partial 不校验绑定是否合法，签名冲突要等调用时才抛 TypeError；绑定可变对象保存的是引用；多层 partial 会拼接位置参数，关键字仍按最外层覆盖。",
      "source": null,
      "pitfalls": [
        "写 partial(pow, 2) 想固定指数为 2，结果 2 被当成底数绑到第一个形参，所有幂运算的底数都被写死",
        "想用 partial 固定第二个位置参数，靠传一个占位值硬凑，调用方多传一个参数就整体错位",
        "把可变对象绑进 partial 当累积器，多次调用共享同一个列表，结果里带着上一次的残留",
        "跨进程传 partial 时绑定的是 lambda，序列化在提交任务那一刻就失败，任务根本没进子进程"
      ]
    },
    "objective": [
      {
        "id": "03-04-04-o1",
        "q": "functools.partial 调用后生成的对象，准确说是什么？",
        "options": [
          "一个与原函数签名完全相同的新函数定义",
          "原函数的一个视图，修改它会改变原函数的行为",
          "一个包装过的可调用对象，保存原函数与预绑定参数，调用时合并后转发",
          "原函数的一次深拷贝，参数值被复制进副本里"
        ],
        "answer": 2,
        "explain": "A 忽略了绑定后签名变短这一事实；B 把包装对象说成视图，partial 从不修改原函数；D 混淆了绑定与复制，绑定只保存引用。C 描述的结构才对。",
        "tag": "concept"
      },
      {
        "id": "03-04-04-o2",
        "q": "partial 对象被调用时，预绑定的位置参数与本次传入的位置参数如何组合？",
        "options": [
          "本次传入的覆盖预绑定的，从第一个位置开始逐个替换",
          "预绑定的排在前面、本次的追加在后面，因此无法跳过前面的位置去绑后面的",
          "两者按参数名对齐，位置顺序不参与匹配",
          "预绑定的被丢弃，只使用本次传入的参数"
        ],
        "answer": 1,
        "explain": "A 把关键字覆盖的规则套到了位置参数上，位置绑定不会被覆盖；C 把位置与关键字混为一谈，位置参数根本没有名字可对齐；D 等于否定 partial 的存在意义。B 才对。",
        "tag": "principle"
      },
      {
        "id": "03-04-04-o3",
        "q": "执行 square = partial(pow, 2) 之后再调用 square(3)，得到什么，为什么？",
        "options": [
          "9，因为 2 被当作指数绑在了最后一个位置",
          "抛 TypeError，pow 需要两个参数才能调用",
          "8，因为 partial 会自动把绑定的值当作指数处理",
          "8，因为 2 被绑到第一个位置形参，本次传入的 3 成为第二个参数"
        ],
        "answer": 3,
        "explain": "A 与 C 都假设 partial 会判断参数语义，它只按位置从左往右数；B 错在参数个数，绑一个传一个正好凑齐两个。D 说清了 2 是底数、3 是指数，结果 8。",
        "tag": "pitfall"
      },
      {
        "id": "03-04-04-o4",
        "q": "下面代码两次打印分别是什么？\nfrom functools import partial\n\ndef greet(greeting, name, punct='!'):\n    return f'{greeting}, {name}{punct}'\n\nhello = partial(greet, 'Hello')\nprint(hello('Ann'))\nprint(hello('Ann', punct='?'))",
        "options": [
          "Hello, Ann! 与 Hello, Ann?",
          "Hello, Ann! 与 Hello, Ann!",
          "第一行抛 TypeError，因为 punct 没有在 partial 里绑定",
          "Hello, Ann! 与 Hello, Ann?!"
        ],
        "answer": 0,
        "explain": "B 忽略了关键字可被调用方覆盖这条规则；C 弄错了必需参数的范围，punct 有默认值；D 把覆盖当成了叠加，覆盖是替换不是追加。A 才是两次的真实输出。",
        "tag": "practice"
      },
      {
        "id": "03-04-04-o5",
        "q": "想固定 connect(host, port, timeout) 里的 port，host 与 timeout 仍由调用方决定，最稳妥的写法是哪种？",
        "options": [
          "partial(connect, 8080)，让 8080 按位置自动落到 port 上",
          "partial(connect, port=8080)，host 与 timeout 分别按名传入",
          "partial(connect, 8080, 5)，把 port 和 timeout 都按位置钉住",
          "把 port 设成模块级全局变量，调用前后手工改动它的值"
        ],
        "answer": 1,
        "explain": "A 会把 host 的位置吃掉，8080 变成第一个参数；C 钉死了两个参数，timeout 无法再由调用方决定；D 用可变全局状态替代参数绑定，并发下必然互相干扰。B 用关键字定位才准确。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "03-04-04-s1",
        "task": "为 connect(host, port, timeout) 做参数固化：用 partial 把 port 固定为关键字，使 host 与 timeout 仍可传入；用断言对比按位置绑定的错误写法；再用 inspect.signature 与 pickle 往返验证剩余签名和可传输性。",
        "scaffold": "import inspect\nimport pickle\nfrom functools import partial\n\n\ndef connect(host, port, timeout=5):\n    return '{}:{}/{}'.format(host, port, timeout)\n\n\ndef make_client(port):\n    pass\n\n\nif __name__ == '__main__':\n    client = make_client(8080)\n    print(client('a.example'))",
        "solution": "import inspect\nimport pickle\nfrom functools import partial\n\n\ndef connect(host, port, timeout=5):\n    return '{}:{}/{}'.format(host, port, timeout)\n\n\ndef make_client(port):\n    return partial(connect, port=port)\n\n\ndef main() -> None:\n    client = make_client(8080)\n    assert client('a.example') == 'a.example:8080/5'\n    assert client('a.example', timeout=9) == 'a.example:8080/9'\n    assert client(host='b.example') == 'b.example:8080/5'\n\n    positional = partial(connect, 8080)\n    assert positional('a.example') == '8080:a.example/5'\n\n    signature = inspect.signature(client)\n    assert str(signature) == '(host, *, port=8080, timeout=5)'\n    assert signature.parameters['port'].kind is inspect.Parameter.KEYWORD_ONLY\n\n    restored = pickle.loads(pickle.dumps(client))\n    assert restored('c.example') == 'c.example:8080/5'\n\n    try:\n        client('a.example', 8080)\n    except TypeError:\n        pass\n    else:\n        raise AssertionError('port 已绑定，再按位置传会重复赋值')\n\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否说清位置追加与关键字覆盖这两条规则的不对称性",
          "make_client 生成的客户端是否允许调用方自由指定 host 与 timeout",
          "inspect.signature 是否把 port 显示成带默认值的 keyword-only 参数，说明它被关键字绑定而不是被位置吃掉",
          "是否验证了已绑定的关键字再按位置传值会抛 TypeError"
        ],
        "hints": [
          "把 partial(connect, 8080) 与 partial(connect, port=8080) 各调一次，对比两个输出就能看出绑定位置",
          "想保留某个位置参数的自由，唯一手段是把它前面的参数也用关键字绑定，或者换成闭包"
        ]
      }
    ]
  },
  "03-04-05": {
    "concept": {
      "oneLine": "把整个序列压成一个值：反复用两参数函数把累积结果与下一个元素折叠起来",
      "points": [
        "reduce 从左向右折叠，先拿首元素或初值作累积值，再逐个与后续元素合并成新的累积值",
        "不给初值时首元素充当起点，空序列上不给初值会抛 TypeError，而不是返回某种单位元",
        "初值的类型决定结果类型，初值给空列表就折叠成列表，给 0 就只能做数值加法",
        "reduce 不短路，且只有满足结合律的归约才能安全改写成并行版本"
      ],
      "terms": [
        {
          "name": "左折叠",
          "def": "从序列左端开始，把当前累积值与下一个元素一起喂给二元函数，结果成为新累积值"
        },
        {
          "name": "初值",
          "def": "折叠开始前的累积值，决定结果类型，也决定空序列上的调用是否合法"
        },
        {
          "name": "结合律",
          "def": "先合并前两个再合并第三个，与先合并后两个结果相同；只有满足它才能打乱折叠顺序"
        },
        {
          "name": "前缀累积",
          "def": "itertools.accumulate 产出的序列，把每一步折叠的中间结果都保留下来"
        }
      ]
    },
    "principle": {
      "body": "reduce 内部只维护一个累积变量。每轮把累积值与下一个元素一起交给二元函数，返回值覆盖累积变量，直到序列取空。整个过程不创建中间序列，辅助空间是常数。没有初始值时它先用迭代器的第一个元素初始化累积变量，这也是空序列上无初值直接抛 TypeError 的原因。方向固定为从左到右，要右折叠得先反转序列。\n\n设计动因来自函数式传统。Python 早期把 reduce 放在内置命名空间，后来因为总能写成循环、可读性并不更好而迁到 functools。保留它是因为部分场景确实更短，比如把一串二元运算折叠成单值。sum、max、min、any、all、str.join 都是特化后的归约，实现更好、语义更明确，能替代时应优先用它们。\n\n失效边界有四条。第一，不短路：any 与 all 在结论确定时提前结束，reduce 一定走完全部元素。第二，对无限迭代器永不终止，想观察中间结果应该用 accumulate 配 islice。第三，初值类型与元素不匹配时，错误在第一次调用二元函数时才爆出来，比如用 0 折叠字符串会抛 TypeError。第四，可变初值保存的是引用，反复当初值会带上一次残留。\n\n结合律决定能不能并行。加法、乘法、集合并满足结合律，可以把长序列切段分别折叠再合并；减法与除法不满足，换并行就算出不同结果。这条判据可直接验证：reduce(sub, [10, 3, 2]) 得到 5，而 10 - (3 - 2) 是 9。另一个可验证事实是单位元：reduce(add, []) 抛 TypeError，sum([]) 返回 0。",
      "source": null,
      "pitfalls": [
        "对空序列直接调用 reduce，缺初值时抛 TypeError，上游把记录全过滤掉后任务在收尾阶段失败",
        "用 reduce 处理本该短路的判断，any 能提前结束的场景被强行扫完整批数据",
        "初值类型与元素类型不匹配，初值给 0 再去折叠字符串，第一次二元函数调用就抛 TypeError",
        "把同一个可变列表当初值反复调用 reduce，第二次结果里混着上一次留下的数据"
      ]
    },
    "objective": [
      {
        "id": "03-04-05-o1",
        "q": "reduce 与内置 sum 的关系，哪种说法是准确的？",
        "options": [
          "两者完全等价，sum 只是 reduce 的一个别名",
          "reduce 只能处理数值，sum 还能处理字符串与列表",
          "sum 是特化后的归约，等于以 0 为初值做加法折叠，且实现上走更快的路径",
          "reduce 会在结论确定时短路，sum 不会短路"
        ],
        "answer": 2,
        "explain": "A 抹掉了特化与通用折叠的区别，sum 不接受自定义二元函数；B 说反了，reduce 什么类型都能折；D 也不对，reduce 从不短路，两者都不短路。C 才对。",
        "tag": "concept"
      },
      {
        "id": "03-04-05-o2",
        "q": "执行 reduce(func, [a, b, c]) 且不提供初值时，第一次调用 func 收到的两个实参是什么？",
        "options": [
          "func(0, a)，把 0 当作默认初值",
          "func(None, a)，把 None 当作默认初值",
          "先调用 func(a) 得到结果，再与 b 组合",
          "func(a, b)，首个元素直接充当初始累积值"
        ],
        "answer": 3,
        "explain": "A 与 B 都以为存在隐式单位元，reduce 不会替你补 0 或 None；C 描述的是单参数调用，func 必须接受两个参数。D 才对。",
        "tag": "principle"
      },
      {
        "id": "03-04-05-o3",
        "q": "执行 reduce(operator.add, []) 的结果是什么？",
        "options": [
          "返回 0，因为没有元素时加法结果自然是 0",
          "抛 TypeError，空序列且未提供初值时没有可用作累积值的首元素",
          "返回 None，表示没有可折叠的内容",
          "返回空列表，保持与输入相同的容器类型"
        ],
        "answer": 1,
        "explain": "A 把 sum 的单位元套到了 reduce 上；C 编了一个返回 None 的约定，它并不存在；D 与输入类型无关，reduce 从不返回输入本身。B 描述的 TypeError 才是真实行为。",
        "tag": "pitfall"
      },
      {
        "id": "03-04-05-o4",
        "q": "下面代码两次打印分别是什么？\nfrom functools import reduce\n\nprint(reduce(lambda acc, x: acc + x, [1, 2, 3]))\nprint(reduce(lambda acc, x: acc + [x], 'ab', []))",
        "options": [
          "6 与 ['a', 'b']",
          "6 与 ab",
          "第一行抛 TypeError，因为空序列不能参与加法",
          "6 与 ['ab']"
        ],
        "answer": 0,
        "explain": "B 忽略了初值类型决定结果类型，空列表加列表仍是列表；C 看错了行，第一行序列非空且能正常折叠；D 把每轮只追加一个元素当成整体追加。A 才是真实输出。",
        "tag": "practice"
      },
      {
        "id": "03-04-05-o5",
        "q": "要把两万条记录里的金额累加成总额，最合适的做法是哪一种？",
        "options": [
          "直接 sum(amounts)，它是对加法的特化归约，语义最短且实现更快",
          "用 reduce(operator.add, amounts)，因为通用折叠更灵活",
          "用 accumulate 取序列的最后一个值，顺便保留中间结果",
          "用 reduce 配 lambda 显式写出累积表达式，便于以后改动"
        ],
        "answer": 0,
        "explain": "B 为了一点灵活性放弃特化快路径，在这里没有收益；C 会物化整条前缀序列，白白多占内存；D 把最简单的求和写成最长的形式，还更慢。A 最合适。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "03-04-05-s1",
        "task": "手写一个左折叠函数 fold，与 functools.reduce 对照验证行为一致；再用断言覆盖三种边界：空序列无初值必须抛 TypeError、初值类型决定结果类型、初值与元素类型不匹配要在第一次合并时报错。最后用 reduce 实现按词分组计数。",
        "scaffold": "from functools import reduce\nfrom itertools import accumulate\nfrom operator import add\n\n\ndef fold(func, iterable, initializer=None, has_initial=False):\n    pass\n\n\ndef group_count(words):\n    pass\n\n\nif __name__ == '__main__':\n    print(fold(add, [1, 2, 3]))",
        "solution": "from functools import reduce\nfrom itertools import accumulate\nfrom operator import add\n\n\ndef fold(func, iterable, initializer=None, has_initial=False):\n    iterator = iter(iterable)\n    if has_initial:\n        acc = initializer\n    else:\n        try:\n            acc = next(iterator)\n        except StopIteration:\n            raise TypeError('空序列且没有初值，无法折叠') from None\n    for item in iterator:\n        acc = func(acc, item)\n    return acc\n\n\ndef group_count(words):\n    def step(acc, word):\n        acc[word] = acc.get(word, 0) + 1\n        return acc\n\n    return reduce(step, words, {})\n\n\ndef main() -> None:\n    assert fold(add, [1, 2, 3]) == 6\n    assert reduce(add, [1, 2, 3]) == 6\n    assert fold(add, [1, 2, 3], 10, has_initial=True) == 16\n\n    assert fold(add, ['a', 'b']) == 'ab'\n    assert reduce(lambda acc, x: acc + [x], 'ab', []) == ['a', 'b']\n\n    for func in (fold, reduce):\n        try:\n            func(add, [])\n        except TypeError:\n            pass\n        else:\n            raise AssertionError('空序列且无初值必须抛 TypeError')\n\n    try:\n        reduce(add, ['a', 'b'], 0)\n    except TypeError:\n        pass\n    else:\n        raise AssertionError('初值类型与元素不匹配必须报错')\n\n    assert group_count(['a', 'b', 'a']) == {'a': 2, 'b': 1}\n    assert list(accumulate([1, 2, 3])) == [1, 3, 6]\n    assert list(accumulate([1, 2, 3], initial=0)) == [0, 1, 3, 6]\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "fold 是否在没有初值时用首元素初始化，与 reduce 的行为完全一致",
          "空序列两种调用路径是否都抛出 TypeError，而不是返回 0 或 None",
          "能否举例说明初值类型如何改变结果类型，而不只是复述结论",
          "group_count 是否用可变字典作为累积值并正确处理首次出现的词"
        ],
        "hints": [
          "先只处理非空序列，把循环写通，再回头补空序列与初值两条分支",
          "想清楚初值参与的位置：它在第一轮就作为 acc 参与合并，而不是最后再加进去"
        ]
      }
    ]
  },
  "03-04-06": {
    "concept": {
      "oneLine": "递归的可读性靠自动压栈，代价是深度受限，超了就得自己用容器存待办节点",
      "points": [
        "每次 Python 调用都会增加解释器维护的递归深度计数，接近 sys.getrecursionlimit() 时抛 RecursionError",
        "该阈值默认 1000，它只影响检查，不代表真实栈余量，调得过大可能让进程直接崩溃",
        "CPython 不做尾调用消除，把递归写成尾递归形式并不减少栈帧层数",
        "显式栈把待处理节点放进 list 或 deque，深度从调用栈搬到堆上，受内存限制而不是 1000"
      ],
      "terms": [
        {
          "name": "调用栈",
          "def": "每层函数调用对应一帧，保存返回位置与局部状态，层数就是递归深度"
        },
        {
          "name": "RecursionError",
          "def": "解释器在深度计数超过阈值时主动抛出的异常，属于 RuntimeError 的子类"
        },
        {
          "name": "尾调用消除",
          "def": "把尾位置的递归调用改写成跳转以复用当前帧的优化，CPython 未实现"
        },
        {
          "name": "显式栈",
          "def": "用列表或双端队列自行保存待处理节点，用循环代替函数调用链"
        }
      ]
    },
    "principle": {
      "body": "CPython 执行一次 Python 调用时会增加解释器维护的递归深度计数，超过 sys.getrecursionlimit() 就抛 RecursionError，默认阈值是 1000。这个数字是解释器层面的软限制，与真实 C 栈余量并不是一回事：setrecursionlimit 只改检查用的那个数字，不改线程栈大小；把它调到几十万再跑深递归，栈真正耗尽时进程直接崩掉，没有任何 Python 异常可捕获。较新版本让 Python 到 Python 的调用不再逐层深入 C 求值器，可达深度有所提高，但阈值不等于余量这条结论不变。\n\n设计动因是调试信息的完整性。CPython 不做尾调用消除，这是刻意取舍：保留每一层帧，traceback 才能完整显示调用路径与每层局部状态；若把尾调用优化成跳转，出错时只剩最后一层。代价是递归不能当循环用，语言把处理深迭代的责任交回程序员。\n\n显式栈的转换方法很直接：把待处理的节点从函数参数变成容器里的元素。前序深度优先用 list 的 pop 与 append 即可；要保证子节点按原顺序被访问，必须逆序入栈，否则访问顺序被整体翻转，这是最常被忽略的一处。需要后序遍历时，用节点加展开标记的二元组二次入栈；按层遍历换成双端队列的 popleft。\n\n失效边界可归纳成一条判断：深度由代码结构决定且有界时，递归更短更好读；深度由外部输入决定时，比如用户提交的 JSON、目录树、链表，深度不可控，必须迭代。递归每层还有一次调用开销，深链上比循环慢一个量级。可验证判据：sys.getrecursionlimit() 返回 1000；两千层嵌套字典递归求和抛 RecursionError，同一结构用显式栈算出正确总数。",
      "source": null,
      "pitfalls": [
        "线上遇到嵌套极深的 JSON 才想起改迭代，错误在处理到一半时抛出，前半批数据已经写入",
        "以为调大 setrecursionlimit 就万事大吉，深递归把底层栈撑爆，进程直接消失且没有 traceback",
        "把递归改写成尾递归形式就以为安全，CPython 不消除尾调用，深度照样累加",
        "显式栈里按原顺序把子节点 append 进去，遍历顺序被反转，输出与递归版对不上"
      ]
    },
    "objective": [
      {
        "id": "03-04-06-o1",
        "q": "RecursionError 的实质是什么？",
        "options": [
          "解释器在调用深度达到 sys.getrecursionlimit() 阈值时主动抛出的异常，不是内存耗尽",
          "操作系统报告栈内存不足后由 Python 转译出来的异常",
          "递归函数的返回值类型不匹配所导致的类型错误",
          "只有递归函数会触发，普通循环同样会累积深度"
        ],
        "answer": 0,
        "explain": "B 把两件事混了：真正的栈内存耗尽通常直接崩进程，不会变成可捕获异常；C 混淆了错误类别，它与返回值类型无关；D 说反了，循环不增加调用深度。A 才是准确描述。",
        "tag": "concept"
      },
      {
        "id": "03-04-06-o2",
        "q": "把递归改写成尾递归形式，比如 return f(n - 1, acc)，能避免触发 RecursionError 吗？",
        "options": [
          "能，尾调用会被解释器自动优化成循环，不再消耗栈帧",
          "能，只要 return 里不再做加法运算就不会累积栈帧",
          "不能，但把上限调到极大就能绕过，代价只是运行变慢",
          "不能，CPython 不做尾调用消除，每次调用仍压一层帧，深度限制照样触发"
        ],
        "answer": 3,
        "explain": "A 把某些函数式语言的特性当成了 Python 的行为；B 用运算法则解释栈帧，两者无关；C 把调大阈值当成安全手段，实际可能让进程崩溃。D 才对。",
        "tag": "principle"
      },
      {
        "id": "03-04-06-o3",
        "q": "把 sys.setrecursionlimit 调到二十万之后去跑十万层递归，最可能的后果是什么？",
        "options": [
          "正常跑完，只是每一步的检查变慢一些",
          "仍然抛 RecursionError，因为阈值被硬编码在解释器里改不动",
          "可能触发底层栈溢出导致进程直接崩溃，因为该函数只改计数器阈值，不改真实栈余量",
          "解释器会自动切换到迭代执行，不再消耗调用栈"
        ],
        "answer": 2,
        "explain": "A 忽略了真实栈余量，检查通过不代表栈够用；B 说反了，阈值本身正是可改的；D 编造了一个不存在的自动改写。C 描述的现象才是真实风险。",
        "tag": "pitfall"
      },
      {
        "id": "03-04-06-o4",
        "q": "下面代码打印出什么？\ndef walk(node):\n    stack, order = [node], []\n    while stack:\n        cur = stack.pop()\n        order.append(cur['v'])\n        stack.extend(cur.get('kids', []))\n    return order\n\ntree = {'v': 1, 'kids': [{'v': 2}, {'v': 3, 'kids': [{'v': 4}]}]}\nprint(walk(tree))",
        "options": [
          "[1, 2, 3, 4]",
          "[1, 3, 4, 2]",
          "[4, 3, 2, 1]",
          "[1, 2, 3]"
        ],
        "answer": 1,
        "explain": "A 假设入栈后按原顺序访问，实际弹出的是后进先出的那一项；C 把整体顺序颠倒了，根节点总是最先弹出；D 漏掉了嵌套的子节点。B 才对。",
        "tag": "practice"
      },
      {
        "id": "03-04-06-o5",
        "q": "要遍历用户上传的 JSON，嵌套深度不可预知，可能深达上千层，应该怎么做？",
        "options": [
          "直接写递归，真超限了再调大 recursionlimit 继续跑",
          "用递归并把结果缓存在全局字典里，靠减少重复调用降低深度",
          "用显式栈或队列做迭代遍历，把待处理节点放在堆上的容器里",
          "改用生成器递归，生成器的挂起点不占用调用深度"
        ],
        "answer": 2,
        "explain": "A 把调大阈值当成可靠方案，深层输入会让进程崩溃而不是报错；B 的缓存只减少重复计算，不减少单条路径的深度；D 混淆了生成器与调用栈，生成器内部递归同样计入深度。C 才对。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "03-04-06-s1",
        "task": "构造一条指定深度的链式嵌套字典，实现递归求和与显式栈求和两个版本；用断言验证浅层两者一致、两千层时递归版抛 RecursionError 而迭代版给出正确总数；再用双端队列实现按层遍历并统计节点数。",
        "scaffold": "import sys\nfrom collections import deque\n\n\ndef make_chain(depth):\n    pass\n\n\ndef sum_recursive(node):\n    pass\n\n\ndef sum_iterative(node):\n    pass\n\n\nif __name__ == '__main__':\n    print(sys.getrecursionlimit())",
        "solution": "import sys\nfrom collections import deque\n\n\ndef make_chain(depth):\n    node = None\n    for _ in range(depth):\n        node = {'value': 1, 'child': node}\n    return node\n\n\ndef sum_recursive(node):\n    if node is None:\n        return 0\n    return node['value'] + sum_recursive(node['child'])\n\n\ndef sum_iterative(node):\n    total = 0\n    stack = [node]\n    while stack:\n        current = stack.pop()\n        if current is None:\n            continue\n        total += current['value']\n        stack.append(current['child'])\n    return total\n\n\ndef count_levels(node):\n    queue = deque([node]) if node else deque()\n    count = 0\n    while queue:\n        current = queue.popleft()\n        if current is None:\n            continue\n        count += 1\n        queue.append(current['child'])\n    return count\n\n\ndef main() -> None:\n    assert sys.getrecursionlimit() == 1000\n\n    shallow = make_chain(10)\n    assert sum_recursive(shallow) == 10\n    assert sum_iterative(shallow) == 10\n    assert count_levels(shallow) == 10\n\n    deep = make_chain(2000)\n    assert sum_iterative(deep) == 2000\n    assert count_levels(deep) == 2000\n\n    try:\n        sum_recursive(deep)\n    except RecursionError:\n        pass\n    else:\n        raise AssertionError('两千层递归必须触发 RecursionError')\n\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否说清 getrecursionlimit 是软阈值，与真实栈余量不是一回事",
          "浅层结构上递归版与迭代版结果是否完全一致",
          "两千层输入下递归版是否确实抛 RecursionError，而迭代版给出正确总数",
          "count_levels 是否用双端队列做广度优先，而不是用列表当栈"
        ],
        "hints": [
          "先只测十层的浅结构，确认两版逻辑等价，再去测两千层，否则分不清是逻辑错还是深度错",
          "把递归里的「待处理列表」抽出来放进局部变量，循环体就是一次弹出加一次追加"
        ]
      }
    ]
  },
  "04-01-01": {
    "concept": {
      "oneLine": "self 就是被构造出来的那个实例，__init__ 拿到它之后往里填初始状态",
      "points": [
        "C(...) 的真实顺序是先由 __new__ 分配并返回实例，再由 __init__ 在这个实例上写字段。",
        "self 不是关键字而是第一个形参的约定名，obj.m() 会被解释器改写成 C.m(obj)。",
        "__init__ 的返回值必须是 None，写 return self 会在构造时直接抛 TypeError。",
        "要控制造出哪个对象就改 __new__；只想填字段就只写 __init__，两者职责不重叠。",
        "__new__ 是隐式静态方法，第一个参数是类而不是实例，因此里面读不到任何已初始化的字段。"
      ],
      "terms": [
        {
          "name": "构造调用",
          "def": "C(...) 这个动作整体，由 __new__ 分配与 __init__ 初始化两段拼成。"
        },
        {
          "name": "self",
          "def": "实例方法的第一个形参，绑定本次调用要操作的那个对象，换成别的名字同样能跑。"
        },
        {
          "name": "__new__",
          "def": "负责分配并返回实例的隐式静态方法，它的返回值决定 __init__ 在谁身上执行。"
        },
        {
          "name": "隐式实例传递",
          "def": "通过实例访问方法时，解释器把该实例自动插到实参最前面。"
        }
      ]
    },
    "principle": {
      "body": "执行 C(1, 2) 时真正被调用的是类型对象上的 __call__，不是 __init__。它按三步走：先调 C.__new__(C, 1, 2) 拿到新对象；再判断这个对象是不是 C 的实例，是就调 C.__init__(新对象, 1, 2)；最后把对象返回给调用方。所以构造是「分配」加「初始化」两段拼起来的，__init__ 只负责后半段。\n\n__new__ 是隐式静态方法：定义时不必写 @staticmethod，解释器自动按静态方式处理，第一个参数是类本身。它的职责是从无到有产生对象，常规写法是转发给父类，例如 object.__new__(cls)。调用它时实例还不存在，任何「读 self 上的字段」的写法在这里都无从谈起。\n\nself 只是第一个形参的约定名。obj.m(3) 等价于 C.m(obj, 3)，因为函数放在类上是非数据描述符，通过实例访问时会把实例插到实参最前面。写成 C.m(obj, 3) 结果完全一致，这说明 self 没有任何语法特权，它只是一次普通的位置传参。\n\n为什么拆成两段？因为有些对象的最终形态在初始化之前就定了。继承 int、tuple、str 时，值在分配阶段定型，__init__ 里没有可写位置；缓存复用、返回别的类型、用替代构造器，也都必须在 __new__ 这一层决定。若把两件事合并，语言就得为这些场景各开一条特例通道。\n\n失效边界有三条，都能直接用代码验证。一，__init__ 返回非 None 抛 TypeError，消息里明确要求返回 None。二，__new__ 返回的对象不是本类实例时，__init__ 被直接跳过且不报错，这是最安静的一条。三，__init__ 里抛异常时对象已经分配完毕，只是没有引用逃逸，回收靠引用计数，不叫创建失败。",
      "source": null,
      "pitfalls": [
        "在 __init__ 里写 return self 想支持链式构造，构造阶段直接抛 TypeError，因为该方法的返回值只能是 None。",
        "重写 __init__ 想拦截实例创建（做缓存、改返回类型），拦截点找错了层，对象早已由 __new__ 造好。",
        "自定义 __new__ 忘了 return，构造得到 None，__init__ 被静默跳过，报错点落在很远的下游。",
        "__new__ 里把类名写死成父类再返回，子类实例化时拿到父类对象，__init__ 随之被跳过。"
      ]
    },
    "objective": [
      {
        "id": "04-01-01-o1",
        "q": "关于 __init__ 与 __new__ 的分工，下列哪一项描述准确？",
        "options": [
          "两者都负责产生实例，区别只是调用时机一前一后",
          "__new__ 产生并返回实例，__init__ 在该实例上填充初始状态",
          "__init__ 产生实例，__new__ 只做参数校验",
          "两者等价，写哪个都能完成构造，只是风格差异"
        ],
        "answer": 1,
        "explain": "A 把两段当成可互换的同一件事，忽略了分配与初始化是不同阶段；C 把顺序彻底颠倒，__new__ 才是拿不到实例的那一方；D 抹掉了继承不可变类型时二者不可替代的差别。B 准确。",
        "tag": "concept"
      },
      {
        "id": "04-01-01-o2",
        "q": "执行 obj = C(5) 时，解释器内部的动作顺序是什么？",
        "options": [
          "先调 C.__init__，再由它内部调用 C.__new__ 分配对象",
          "只调 C.__new__，__init__ 由垃圾回收阶段补跑",
          "先调 C.__new__(C, 5) 得到对象，再调 C.__init__(对象, 5)，最后返回该对象",
          "先检查 C 有没有 __init__，有就跳过 __new__ 直接调它"
        ],
        "answer": 2,
        "explain": "A 把两段的先后写反了，__init__ 拿到的实例必然已经存在；B 编了一个不存在的补跑时机；D 与事实相反，__new__ 一定会被调用，被跳过的只可能是 __init__。C 才是真实顺序。",
        "tag": "principle"
      },
      {
        "id": "04-01-01-o3",
        "q": "写成 def __init__(self): ...; return self 想支持 C().setup() 这种链式调用，运行 C() 会怎样？",
        "options": [
          "静默忽略返回值，构造照常完成",
          "返回 self，链式调用可以正常串联",
          "抛 AttributeError，实例尚未完成初始化",
          "抛 TypeError，因为 __init__ 必须返回 None"
        ],
        "answer": 3,
        "explain": "A 以为返回值会被丢弃，解释器会显式校验并报错；B 把方法返回 self 当成构造阶段的合法技巧，两件事不同；C 报的不是属性错误，此时实例已存在且字段可写。D 才对。",
        "tag": "pitfall"
      },
      {
        "id": "04-01-01-o4",
        "q": "下面代码的输出是什么？\nclass Base:\n    def __new__(cls, *args, **kwargs):\n        print('new', cls.__name__)\n        return super().__new__(cls)\n\n    def __init__(self, value):\n        print('init', value)\n        self.value = value\n\n\nclass Child(Base):\n    pass\n\n\nobj = Child(7)\nprint(type(obj).__name__, obj.value)",
        "options": [
          "new Child、init 7、Child 7 三行",
          "init 7、new Child、Child 7 三行",
          "new Base、init 7、Base 7 三行",
          "new Child、new Base、init 7、Child 7 四行"
        ],
        "answer": 0,
        "explain": "B 把两个阶段的顺序颠倒；C 把 cls.__name__ 误当成父类名，__new__ 收到的 cls 就是 Child；D 以为父类那层还会打印一次，object.__new__ 没有这段输出。A 才是真实结果。",
        "tag": "practice"
      },
      {
        "id": "04-01-01-o5",
        "q": "要做「相同 key 只创建一次、之后复用同一实例」的类，应该改哪个位置？",
        "options": [
          "在 __init__ 里查缓存，命中就把 self 的字段改成缓存对象的值",
          "在 __new__ 里查缓存，命中直接返回缓存实例，未命中才分配并登记",
          "在 __init__ 结尾 return 缓存里的那个对象",
          "用 property 包住所有字段，读取时查缓存"
        ],
        "answer": 1,
        "explain": "A 只复制了字段，两个对象身份仍不同，is 比较马上暴露；C 的 return 会被解释器拒绝，__init__ 只能返回 None；D 用 property 只是转发读写，实例照样每次新建。B 是唯一能改变返回哪个对象的位置。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "04-01-01-s1",
        "task": "实现带缓存的 Point 类：相同 (x, y) 只创建一个实例，复用交给 __new__，__init__ 只负责首次写入坐标；再用断言验证同一坐标两次构造返回同一对象，且第二次不会重新初始化。",
        "scaffold": "class Point:\n    _cache: dict[tuple[int, int], 'Point'] = {}\n\n    def __new__(cls, x: int, y: int) -> 'Point':\n        # 在这里决定复用还是新建\n        pass\n\n    def __init__(self, x: int, y: int) -> None:\n        # 只负责写字段，还要防止复用后被重复初始化\n        pass\n\n\nif __name__ == '__main__':\n    a = Point(1, 2)\n    b = Point(1, 2)\n    print(a is b)",
        "solution": "class Point:\n    '''坐标点：相同坐标复用同一实例，分配与初始化都可观察。'''\n\n    _cache: dict[tuple[int, int], 'Point'] = {}\n\n    def __new__(cls, x: int, y: int) -> 'Point':\n        key = (x, y)\n        existing = cls._cache.get(key)\n        if existing is not None:\n            print(f'reuse {key}')\n            return existing\n        print(f'alloc {key}')\n        instance = super().__new__(cls)\n        cls._cache[key] = instance\n        return instance\n\n    def __init__(self, x: int, y: int) -> None:\n        if getattr(self, '_ready', False):\n            return\n        self.x = x\n        self.y = y\n        self._ready = True\n        print(f'init {x}, {y}')\n\n    def __repr__(self) -> str:\n        return f'Point({self.x!r}, {self.y!r})'\n\n\ndef demo_skipped_init() -> None:\n    '''__new__ 返回非本类实例时，本类 __init__ 会被跳过。'''\n\n    class Odd:\n        pass\n\n    class Factory:\n        def __new__(cls) -> Odd:\n            return object.__new__(Odd)\n\n        def __init__(self) -> None:\n            raise AssertionError('本类 __init__ 不应被调用')\n\n    assert isinstance(Factory(), Odd)\n\n\ndef main() -> None:\n    a = Point(1, 2)\n    b = Point(1, 2)\n    assert a is b\n    assert (a.x, a.y) == (1, 2)\n    assert repr(a) == 'Point(1, 2)'\n\n    c = Point(3, 4)\n    assert c is not a and (c.x, c.y) == (3, 4)\n\n    size = len(Point._cache)\n    Point(1, 2)\n    assert len(Point._cache) == size\n\n    class Strict(Point):\n        def __init__(self, x: int, y: int) -> None:\n            super().__init__(x, y)\n            return self\n\n    try:\n        Strict(7, 8)\n    except TypeError as exc:\n        assert '__init__' in str(exc)\n    else:\n        raise AssertionError('__init__ 返回非 None 必须报 TypeError')\n\n    demo_skipped_init()\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否说清 a is b 为真靠的是 __new__ 返回了缓存实例，而不是 __init__ 改了字段",
          "第二次构造时日志里是否没有第二行 init，说明 __init__ 被挡掉了",
          "能否解释 __new__ 返回非本类实例时 __init__ 被静默跳过的原因",
          "Strict 里的 return self 是否如期抛 TypeError，而不是被忽略"
        ],
        "hints": [
          "先想构造分几步：谁负责产生对象、谁负责往里写数据，两者的入参有什么不同",
          "缓存放在 __new__ 里，命中时直接返回旧实例；不要试图在 __init__ 里改变返回哪个对象"
        ]
      }
    ]
  },
  "04-01-02": {
    "concept": {
      "oneLine": "类体里赋的值归整个类共用，写进 self 的才归单个实例私有",
      "points": [
        "class 语句执行时，类体里的赋值逐条运行，产生的名字进入类对象命名空间，成为类属性。",
        "self.name = ... 写进该实例的 __dict__，只影响这一个对象，并在读取时遮蔽同名类属性。",
        "读属性沿「实例字典、类、父类」逐级查找，写属性几乎总落在实例这一层。",
        "类属性指向 list 或 dict 时，全类共享同一个对象，任何实例原地修改都对所有实例可见。",
        "通过类名赋值改的是类属性本身，已被实例字典遮蔽的那些实例不会跟着变。"
      ],
      "terms": [
        {
          "name": "类属性",
          "def": "定义在类体里、属于类对象的属性，被该类全部实例通过查找链共享。"
        },
        {
          "name": "实例属性",
          "def": "通过 self 赋值写进实例字典的属性，每个实例各存一份。"
        },
        {
          "name": "遮蔽",
          "def": "实例字典里的同名项在读取时压过类属性，类上的那份并未被改动。"
        },
        {
          "name": "可变共享",
          "def": "类属性指向容器时容器只有一份，所有实例拿到的是同一个引用。"
        }
      ]
    },
    "principle": {
      "body": "类体里的赋值在 class 语句执行时逐条求值，结果写进类对象的命名空间。此后每个实例读取这个名字都走同一条链：先看自己的 __dict__，没有就沿 __class__ 与 MRO 往上找，找到类上的那份就用它。所以 a.total 与 b.total 读的是同一个存储位置。\n\n写入的方向完全不同。self.total = 1 是属性赋值：解释器先看类型上有没有同名数据描述符，没有就写进实例 __dict__。这一步不触碰类，只是给这个实例新增一个遮蔽项。可以直接验证：赋值后 type(a).total 仍是旧值，a.total 是新值，b.total 也仍是旧值，而 'total' in a.__dict__ 变成真。\n\n危险集中在可变类属性。class Cart: items = [] 里那个列表在类体执行时只创建一次，所有实例拿到同一个引用。self.items.append(x) 不是赋值，而是取引用后原地修改，它一步都没写实例字典，于是改动对全类可见。多线程服务里这等于一个没有名字的全局变量，测试之间互相污染，只有重启进程才干净。\n\n为什么不自动为每个实例复制一份？因为类属性的语义就是全类共用的一份配置或计数，自动复制会让 Counter.total 这类合法用法失效，还要为不可复制的对象定义例外。语言选择共享是默认、隔离要显式，把防护责任交给写法：可变共享状态必须在 __init__ 或 __new__ 里新建。\n\n失效边界三条。第一，原地修改不触发遮蔽，共享容器被改却无人察觉。第二，通过类名赋值改的是类属性本身，已被遮蔽的实例仍读旧值。第三，子类赋同名类属性只新增自己那一份，父类与兄弟类不受影响。这三点都能用 id() 与 __dict__ 当场验证。",
      "source": null,
      "pitfalls": [
        "在类体里写 items = [] 当默认容器，两个实例 append 进同一个列表，数据互相串且删不干净。",
        "用类属性做计数器时写 self.total += 1，这条其实每次都从实例层重新开始，总数永远偏小。",
        "通过类名改了类属性，以为所有已存在实例会同步更新，被实例字典遮蔽的那些仍是旧值。",
        "在父类上改可变类属性，以为能重置所有子类状态，子类自己那一份完全没动。"
      ]
    },
    "objective": [
      {
        "id": "04-01-02-o1",
        "q": "类属性与实例属性最本质的差别在于什么？",
        "options": [
          "类属性只能存不可变值，实例属性才能存容器",
          "类属性属于类对象、全类共享，实例属性属于单个实例、各存一份",
          "类属性在定义后不可修改，实例属性可以随时修改",
          "类属性只能通过类名访问，实例属性只能通过 self 访问"
        ],
        "answer": 1,
        "explain": "A 编了类型限制，类属性同样可以指向 list；C 把共享误当成不可变，类属性完全可改；D 说反了，两者都能从实例访问，只是写入落点不同。B 才是定义层面的差别。",
        "tag": "concept"
      },
      {
        "id": "04-01-02-o2",
        "q": "执行 self.count = 1 之后，为什么 type(self).count 仍然是旧值？",
        "options": [
          "因为赋值时解释器先在类上查同名项，找到就改类属性",
          "因为实例属性只有在 __init__ 里赋值才会生效",
          "因为写入落在实例 __dict__ 上，只是新增了遮蔽项，类对象未被修改",
          "因为类属性是只读的，赋值被静默丢弃"
        ],
        "answer": 2,
        "explain": "A 把写入方向说反了，普通赋值不会回写到类；B 编了一条只对 __init__ 生效的规则，任何方法里 self.x = ... 行为一致；D 以为赋值被丢弃，其实实例上确实出现了新值。C 才是真实机制。",
        "tag": "principle"
      },
      {
        "id": "04-01-02-o3",
        "q": "class Cart: items = [] 之后，a = Cart(); b = Cart(); a.items.append(1)，b.items 里有什么？",
        "options": [
          "空列表，两个实例的 items 互相独立",
          "取决于是否在 __init__ 里重新赋值过 items",
          "抛 AttributeError，类属性不能原地修改",
          "[1]，因为两个实例共享同一个列表对象"
        ],
        "answer": 3,
        "explain": "A 假设实例自动复制了类属性，实际只共享引用；B 描述的是若已遮蔽的情形，本例没有任何实例赋值；C 误判可改性，append 改的是对象不是名字。D 才是真实结果。",
        "tag": "pitfall"
      },
      {
        "id": "04-01-02-o4",
        "q": "下面代码两行分别打印什么？\nclass Config:\n    debug = False\n    tags = ['base']\n\n\na = Config()\nb = Config()\na.debug = True\na.tags.append('a')\nprint(a.debug, b.debug, Config.debug)\nprint(a.tags, b.tags, a.tags is b.tags)",
        "options": [
          "True False False，然后 ['base', 'a'] ['base', 'a'] True",
          "True True True，然后 ['base', 'a'] ['base', 'a'] True",
          "True False False，然后 ['base', 'a'] ['base'] False",
          "True False False，然后 ['base'] ['base', 'a'] False"
        ],
        "answer": 0,
        "explain": "B 以为 a.debug 的赋值回写了类；C 与 D 都假设实例各有自己的列表，而 tags 全类只有一份，a.tags is b.tags 为真。A 三项全对。",
        "tag": "practice"
      },
      {
        "id": "04-01-02-o5",
        "q": "每个实例都需要一个自己的待办列表，初始为空，下列写法哪个正确？",
        "options": [
          "在类体里写 todos = []，实例里直接 append",
          "在 __init__ 里写 self.todos = []，每次构造新建一个列表",
          "在类体里写 todos = []，每次访问前先 clear() 一遍",
          "把列表写在模块全局，实例通过 self 引用同一个全局列表"
        ],
        "answer": 1,
        "explain": "A 与 D 都让多个实例共享同一份可变状态，隔离性彻底丢失；C 先用 clear() 会清掉别人正在用的数据，问题更严重。B 在构造时新建，每个实例天然独立。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "04-01-02-s1",
        "task": "实现 Inventory 与 Counter 两个类：Inventory 让每个实例持有独立 items 列表并能 add；Counter 用类属性统计创建过的实例总数，再用断言证明前者隔离、后者共享。",
        "scaffold": "class Inventory:\n    items = []\n\n    def __init__(self, name: str) -> None:\n        self.name = name\n\n    def add(self, sku: str) -> None:\n        pass\n\n\nclass Counter:\n    total = 0\n\n    def __init__(self) -> None:\n        pass\n\n    @classmethod\n    def reset(cls) -> None:\n        pass\n\n\nif __name__ == '__main__':\n    a, b = Inventory('a'), Inventory('b')\n    a.add('x')\n    print(a.items, b.items)",
        "solution": "class Inventory:\n    '''每实例独立仓库；类属性只放不可变默认值。'''\n\n    kind = 'inventory'\n\n    def __init__(self, name: str) -> None:\n        self.name = name\n        self.items: list[str] = []\n\n    def add(self, sku: str) -> None:\n        self.items.append(sku)\n\n    def __len__(self) -> int:\n        return len(self.items)\n\n\nclass Counter:\n    '''用类属性统计实例总数，写入必须显式落到类上。'''\n\n    total = 0\n\n    def __init__(self) -> None:\n        type(self).total += 1\n\n    @classmethod\n    def reset(cls) -> None:\n        cls.total = 0\n\n\ndef main() -> None:\n    a = Inventory('a')\n    b = Inventory('b')\n    a.add('sku-1')\n    a.add('sku-2')\n    b.add('sku-9')\n\n    assert a.items == ['sku-1', 'sku-2']\n    assert b.items == ['sku-9'], '两个实例必须彼此隔离'\n    assert a.items is not b.items\n    assert len(a) == 2\n\n    assert Inventory.kind == 'inventory'\n    assert 'kind' not in a.__dict__\n    a.kind = 'custom'\n    assert a.kind == 'custom'\n    assert Inventory.kind == 'inventory', '实例赋值不得改动类属性'\n    assert 'kind' not in b.__dict__\n\n    Counter.reset()\n    Counter()\n    Counter()\n    Counter()\n    assert Counter.total == 3\n    assert 'total' not in Counter().__dict__\n\n    Cart = type('Cart', (), {'items': []})\n    first, second = Cart(), Cart()\n    first.items.append('shared')\n    assert second.items == ['shared'], '可变类属性本来就是共享的'\n    assert first.items is second.items\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否用 a.items is b.items 为 False 证明两者拿到了不同列表",
          "Counter.total 是否随构造递增，且实例字典里查不到 total",
          "给 a.kind 赋值后 Inventory.kind 是否保持不变，说明写入落在实例层",
          "能否解释为什么 a.items.append 不需要重新赋值就能改到列表"
        ],
        "hints": [
          "先分清取引用后原地改与赋值两种动作，前者从不写实例字典",
          "共享状态放在哪里，取决于它代表全类配置还是单个对象的数据"
        ]
      }
    ]
  },
  "04-01-03": {
    "concept": {
      "oneLine": "把允许的属性名预先写成固定槽位，省掉每实例一个字典，也禁掉了动态加属性",
      "points": [
        "声明 __slots__ 后实例不再有 __dict__，属性值按槽位偏移存放，读写经由类上自动生成的描述符。",
        "未列入 __slots__ 的属性名一律 AttributeError，连 __init__ 里临时加的中转字段也不行。",
        "子类不声明 __slots__ 就自动拿回 __dict__，父类省下的开销被子类这一层抵消。",
        "槽位名与类变量重名会在类创建阶段抛 ValueError，因为描述符要占用那个名字。",
        "省的是每实例的字典结构开销，不是属性值本身；实例多、字段少时收益最明显。"
      ],
      "terms": [
        {
          "name": "__slots__",
          "def": "类级声明，列出允许存在的实例属性名，值按槽位而非字典存放。"
        },
        {
          "name": "实例字典",
          "def": "普通实例自带的映射，用来存任意属性名，本身有固定内存开销。"
        },
        {
          "name": "槽位描述符",
          "def": "类上为每个槽位自动生成的描述符，按偏移读写实例内存中的引用。"
        },
        {
          "name": "动态属性",
          "def": "未预先声明、运行期临时赋上去的属性名，槽位类不接受这种写法。"
        }
      ]
    },
    "principle": {
      "body": "普通实例的属性存在一个 dict 里。哪怕只放两个字段，这个 dict 也要占一份固定开销：哈希表结构、容量、以及为减少冲突预留的空位。__slots__ 把这份开销换成一串按偏移排列的指针：类创建时，解释器为每个槽位名在类上生成一个描述符，由它读写实例内存里对应偏移处的引用；实例本身是一块定长内存，没有 dict。\n\n为什么能省？因为 dict 是按名字查的结构，名字集合在运行期可能增长，必须留扩容余地；槽位集合在类创建时就定死，名字到偏移的映射被写进描述符，实例上不再需要任何名字表。所以实例数越多、字段越少，节省越明显。sys.getsizeof 只看对象本体，粗看差距不大；真正该对比的是有没有为每个实例分配那个 dict，直接检查 hasattr(obj, '__dict__') 比数字更可靠。\n\n代价是灵活性被收回。属性名在类定义时就固定，赋值一个未声明的名字抛 AttributeError，而不是静默新增。这条约束在实例量大、字段固定的场景（数据行、几何点、事件记录）是优点：字段名拼错立刻暴露，不会留下一个谁也读不到的属性。在需要给对象挂临时标记、或用 setattr 批量注入的框架里，这条约束会直接打断原有代码。\n\n边界有四条，都能用两行代码验证。一，__slots__ 只约束实例，类对象本身仍可自由加属性。二，子类不声明 __slots__ 时自动获得 __dict__，父类省下的又还回去一部分。三，槽位名与类变量或方法重名会在类创建时报 ValueError，因为描述符要占用那个名字。四，槽位类默认不支持弱引用，除非把 '__weakref__' 也列进 __slots__。\n\n算收益要按整体算：单个实例差的是那个 dict 的固定成本，乘上实例数量才是总账。",
      "source": null,
      "pitfalls": [
        "给 __slots__ 类的实例动态挂一个缓存字段，直接 AttributeError，报错位置往往离真正原因很远。",
        "子类只写 pass 不声明 __slots__，实例又有了 __dict__，父类省下的每实例开销被抵消。",
        "把 __slots__ 里的名字与类变量写成同名，类创建阶段就抛 ValueError，模块导入直接失败。",
        "对槽位类的实例建弱引用，没把 __weakref__ 列进 __slots__，weakref.ref 抛 TypeError。"
      ]
    },
    "objective": [
      {
        "id": "04-01-03-o1",
        "q": "关于 __slots__ 的作用，下列哪一项描述准确？",
        "options": [
          "把属性值加密存储，防止外部直接读取",
          "让类变成不可变类型，禁止任何属性赋值",
          "用固定槽位替代实例字典，减少每实例内存并限制可加属性名",
          "把所有实例属性提升为类属性，供全类共享"
        ],
        "answer": 2,
        "explain": "A 编了加密语义，槽位只是换个存放位置；B 把限制名字误当成禁止赋值，声明的字段照常可写；D 恰好相反，槽位是每实例各一份而非共享。C 才对。",
        "tag": "concept"
      },
      {
        "id": "04-01-03-o2",
        "q": "声明 __slots__ 后，实例读写属性为什么不再需要哈希查找？",
        "options": [
          "类创建时为每个槽位生成了描述符，名字到偏移的映射在类上一次性定好",
          "解释器把槽位名编译成整数常量，赋值语句被改写成数组下标",
          "属性值被移到类对象上，实例只剩下指向类属性的指针",
          "哈希表被换成了容量更小的哈希表，所以访问更快"
        ],
        "answer": 0,
        "explain": "B 把描述符机制误说成字节码改写，属性名仍是运行时查到的；C 混淆共享与私有，槽位值存在每个实例自己的内存里；D 只是把字典改小，解释不了找不到名字就报错这一现象。A 才对。",
        "tag": "principle"
      },
      {
        "id": "04-01-03-o3",
        "q": "class P: __slots__ = ('x',)；p = P(); p.x = 1; p.y = 2，最后一句的结果是什么？",
        "options": [
          "正常写入，y 自动补进槽位",
          "正常写入，但 y 只在本次运行内有效",
          "抛 KeyError，提示槽位表里没有 y",
          "抛 AttributeError，P 的实例没有 y 也没有 __dict__ 可写"
        ],
        "answer": 3,
        "explain": "A 以为槽位会按需增长，实际集合在类创建时就固定；B 编了一个只在内存里生效的例外；C 报的不是 KeyError，属性缺失统一走 AttributeError。D 与实测一致。",
        "tag": "pitfall"
      },
      {
        "id": "04-01-03-o4",
        "q": "下面代码两行分别打印什么？\nclass Point:\n    __slots__ = ('x', 'y')\n\n\np = Point()\np.x = 1\nprint(hasattr(p, '__dict__'))\n\n\nclass Sub(Point):\n    pass\n\n\ns = Sub()\ns.z = 3\nprint(hasattr(s, '__dict__'), s.z)",
        "options": [
          "True，然后 True 3",
          "False，然后 True 3",
          "False，然后 False 并抛 AttributeError",
          "True，然后 False 并抛 AttributeError"
        ],
        "answer": 1,
        "explain": "A 忽略 __slots__ 正是为了去掉实例字典；C 以为限制会被子类继承，未声明 __slots__ 的子类会自动获得 __dict__；D 把两行结果都说反了。B 符合两条规则。",
        "tag": "practice"
      },
      {
        "id": "04-01-03-o5",
        "q": "要创建两百万个实例，字段固定为三个浮点数并按名字读取，最合适的做法是？",
        "options": [
          "保持普通类，靠 __dict__ 提供最大灵活性",
          "用带 __slots__ 的类或具名元组，把字段固定下来",
          "把三个浮点数塞进一个 dict，用键访问",
          "加 __getattr__，属性名拼错时动态兜底生成"
        ],
        "answer": 1,
        "explain": "A 让每个实例多背一个字典，两百万份开销不可忽略；C 把字典从实例搬进数据里，仍是每实例一份；D 用 __getattr__ 掩盖拼写错误，热路径上还多一层回调。B 用固定字段换最小实例体积。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "04-01-03-s1",
        "task": "实现一个 __slots__ 版 Vec3：三个槽位存坐标，提供 add 与 length_sq，并验证实例没有 __dict__、写未声明属性抛 AttributeError、子类补声明 __slots__ 后仍无 __dict__。",
        "scaffold": "class Vec3:\n    __slots__ = ('x', 'y', 'z')\n\n    def __init__(self, x: float, y: float, z: float) -> None:\n        pass\n\n    def add(self, other: 'Vec3') -> 'Vec3':\n        pass\n\n    def length_sq(self) -> float:\n        pass\n\n    def __repr__(self) -> str:\n        pass\n\n\nif __name__ == '__main__':\n    a = Vec3(1, 2, 3)\n    print(a)",
        "solution": "class Vec3:\n    '''定长三维向量：字段固定，实例不带 __dict__。'''\n\n    __slots__ = ('x', 'y', 'z')\n\n    def __init__(self, x: float, y: float, z: float) -> None:\n        self.x = float(x)\n        self.y = float(y)\n        self.z = float(z)\n\n    def add(self, other: 'Vec3') -> 'Vec3':\n        return Vec3(self.x + other.x, self.y + other.y, self.z + other.z)\n\n    def length_sq(self) -> float:\n        return self.x ** 2 + self.y ** 2 + self.z ** 2\n\n    def __repr__(self) -> str:\n        return f'Vec3({self.x!r}, {self.y!r}, {self.z!r})'\n\n\nclass Vec3Tagged(Vec3):\n    '''子类显式声明 __slots__，才不会重新引入 __dict__。'''\n\n    __slots__ = ('tag',)\n\n    def __init__(self, x: float, y: float, z: float, tag: str) -> None:\n        super().__init__(x, y, z)\n        self.tag = tag\n\n\nclass Vec3Loose(Vec3):\n    '''不声明 __slots__ 的子类会自动拿回实例字典。'''\n\n\ndef main() -> None:\n    a = Vec3(1, 2, 3)\n    b = Vec3(0.5, 0.5, 0.5)\n    total = a.add(b)\n\n    assert (total.x, total.y, total.z) == (1.5, 2.5, 3.5)\n    assert a.length_sq() == 14.0\n    assert repr(a) == 'Vec3(1.0, 2.0, 3.0)'\n    assert not hasattr(a, '__dict__'), '声明 __slots__ 后实例不应带字典'\n\n    try:\n        a.w = 9\n    except AttributeError as exc:\n        assert 'w' in str(exc)\n    else:\n        raise AssertionError('未声明的属性必须报 AttributeError')\n\n    assert hasattr(Vec3, '__dict__'), '类对象本身仍然有字典'\n\n    tagged = Vec3Tagged(1, 1, 1, 'unit')\n    assert tagged.tag == 'unit'\n    assert not hasattr(tagged, '__dict__')\n\n    loose = Vec3Loose(0, 0, 0)\n    loose.extra = 'temp'\n    assert hasattr(loose, '__dict__'), '未声明 __slots__ 的子类会重新引入 __dict__'\n\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "Vec3 实例的 hasattr(__dict__) 是否为 False，而类对象本身仍为 True",
          "给 a.w 赋值是否抛 AttributeError 而不是静默写入",
          "Vec3Tagged 与 Vec3Loose 在 __dict__ 上的差异能否解释清楚",
          "add 是否返回新实例而不是原地修改 self"
        ],
        "hints": [
          "先用 hasattr(obj, '__dict__') 验证假设，不要靠 sys.getsizeof 的单个数字下判断",
          "子类是否省内存，取决于它自己有没有声明 __slots__，继承不会自动传递"
        ]
      }
    ]
  },
  "04-01-04": {
    "concept": {
      "oneLine": "让 obj.x 这种取值语法背后执行一段函数，从而在读写时插入校验、换算或副作用",
      "points": [
        "property 把 getter、setter、deleter 打包成类上的一个对象，同名访问全部转发到这些函数。",
        "property 本身就是数据描述符，实现了 __get__ 与 __set__，因此能被属性协议调用。",
        "自定义描述符只需实现协议的一部分，就能把同一段校验复用到多个属性上。",
        "在 setter 里写 self.x = value 会再次进入同一个 setter，递归到栈耗尽。",
        "property 是数据描述符，优先级高于实例字典，实例上直接赋值也绕不过它。"
      ],
      "terms": [
        {
          "name": "property",
          "def": "内建的描述符类型，把属性读取与写入转发到装饰的函数上。"
        },
        {
          "name": "数据描述符",
          "def": "定义了 __set__ 或 __delete__ 的描述符，查找时优先于实例字典。"
        },
        {
          "name": "非数据描述符",
          "def": "只定义 __get__ 的描述符，会被实例字典里的同名项遮蔽。"
        },
        {
          "name": "托管属性",
          "def": "存储与校验都交给描述符、类本身不直接暴露字段的属性写法。"
        }
      ]
    },
    "principle": {
      "body": "property 不是语法特性，而是一个实现了描述符协议的类型。类体里写 @property 修饰的 total 之后，total 这个名字在类上绑定的是 property 对象；实例访问 obj.total 时，属性协议发现类型上有数据描述符，就调它的 __get__，__get__ 再去调你写的那个函数。赋值走 __set__，删除走 __delete__。整个过程没有额外魔法，只是把属性访问重定向成函数调用。\n\n描述符协议的关键在谁先被查。obj.attr 的解析顺序是：先看 type(obj) 及其 MRO 上有没有同名项且该项是数据描述符，有就直接用它的 __get__，完全不看实例字典；否则查实例字典，命中即返回；再否则用类上非数据描述符的 __get__，最后才回退到类属性本身。property 带 __set__，属于数据描述符，永远压过实例字典，这就是实例赋值也绕不过校验的原因。\n\n为什么不让类自己处理？因为拦截属性访问的需求会在很多属性上重复：类型校验、范围裁剪、单位换算、懒加载、审计日志。用 property 写要逐个属性复制三个函数；用自定义描述符可以把校验收进 __set__ 一次写成，再在类体里声明若干实例。描述符是机制，property 是官方给这套机制配的方便外壳。\n\n代价与边界很具体。第一，属性访问从字典查找变成函数调用，热路径上密集读写会有可测开销，不是零成本抽象。第二，setter 里写 self.x = value 会再次进入 __set__，无限递归直到 RecursionError；正确写法是落到 self._x 这类底层字段。第三，只有 getter 的 property 赋值时抛 AttributeError，消息里明确说没有 setter。第四，把 property 对象塞进实例字典不会生效，协议只从类型上找描述符。",
      "source": null,
      "pitfalls": [
        "在 setter 里写 self.x = value 想做同名赋值，访问无限递归，最终栈溢出抛 RecursionError。",
        "把 property 对象赋给实例属性想局部覆盖，属性协议根本不看实例字典，覆盖完全无效。",
        "getter 里读 self._x 而构造函数没先初始化，首次访问抛 AttributeError 而不是回默认值。",
        "用 property 包住每秒读百万次的热点字段，函数调用开销变成可测的性能瓶颈。"
      ]
    },
    "objective": [
      {
        "id": "04-01-04-o1",
        "q": "property 与自定义描述符的关系，下列哪一项描述正确？",
        "options": [
          "property 本身就是一种数据描述符，描述符是更底层的机制，自定义描述符可复用同一段逻辑",
          "两者毫无关系，property 由解释器特殊处理，不经过属性协议",
          "描述符是 property 的语法糖，能做的事一定比 property 少",
          "property 只能读不能写，描述符才能同时支持读写"
        ],
        "answer": 0,
        "explain": "B 说不经过属性协议，而 property 正是靠 __get__ 与 __set__ 生效；C 把层次说反，描述符是更底层的机制而不是语法糖；D 编了只读限制，加上 setter 就能写。A 才对。",
        "tag": "concept"
      },
      {
        "id": "04-01-04-o2",
        "q": "类上定义了数据描述符，同时实例字典里也有同名项，obj.name 读到的是哪个？",
        "options": [
          "实例字典里的值，实例层总是优先",
          "抛 AttributeError，同名会冲突",
          "两份会合并成一个元组返回",
          "描述符的结果，数据描述符优先于实例字典"
        ],
        "answer": 3,
        "explain": "A 把顺序记成了实例优先，那只对非数据描述符成立；B 编了一个冲突错误，同名不会报错；C 的说法没有任何依据。D 才是解析顺序的正确一环。",
        "tag": "principle"
      },
      {
        "id": "04-01-04-o3",
        "q": "@property 定义的 x，其 setter 里写 self.x = value，运行赋值时会怎样？",
        "options": [
          "正常写入，setter 内部的赋值不会再次触发自己",
          "无限递归调用 setter，最终抛 RecursionError",
          "抛 AttributeError，property 默认只读",
          "赋值被静默忽略，值保持不变"
        ],
        "answer": 1,
        "explain": "A 以为 setter 内部有豁免，属性协议没有任何例外；C 只有没定义 setter 时才报只读；D 编了静默丢弃的机制。B 才对，self.x 走的仍是同一个描述符。",
        "tag": "pitfall"
      },
      {
        "id": "04-01-04-o4",
        "q": "下面代码两次打印分别是什么？\nclass Temp:\n    def __init__(self):\n        self._c = 0.0\n\n    @property\n    def celsius(self):\n        return self._c\n\n    @celsius.setter\n    def celsius(self, value):\n        if value \u003c -273.15:\n            raise ValueError('低于绝对零度')\n        self._c = value\n\n    @property\n    def fahrenheit(self):\n        return self._c * 9 / 5 + 32\n\n\nt = Temp()\nt.celsius = 100\nprint(t.fahrenheit)\nt.celsius = -300\nprint('done')",
        "options": [
          "212.0，然后 done",
          "100.0，然后 done",
          "212.0，然后抛 ValueError，done 不打印",
          "第一行就抛 AttributeError"
        ],
        "answer": 2,
        "explain": "A 漏掉校验分支，-300 低于绝对零度必然报错；B 把摄氏原值当成华氏输出，换算没执行；D 误判只读，setter 已经定义。C 符合两次赋值的结果。",
        "tag": "practice"
      },
      {
        "id": "04-01-04-o5",
        "q": "三个字段都需要必须为非负数值这项校验，且规则必须完全一致，下列方案里最合适的是？",
        "options": [
          "给三个字段各写一对 getter 与 setter，把校验逻辑复制三遍",
          "在 __init__ 里校验一次，之后允许随意赋值",
          "把字段改成字典，读写时手工调校验函数",
          "写一个非负数值描述符，三个字段都用它声明"
        ],
        "answer": 3,
        "explain": "A 能工作但逻辑三份，改一处必漏两处；B 只挡构造期，后续赋值全部绕过；C 把属性语法换成字典键访问，调用方全要改。D 用一份描述符覆盖三个字段，规则只有一处。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "04-01-04-s1",
        "task": "实现 NonNegative 描述符，把必须为非负数值的校验集中到 __set__；再写 Rectangle 用两个实例加一个只读的 area 属性，并用断言验证越界赋值与只读行为。",
        "scaffold": "class NonNegative:\n    def __set_name__(self, owner, name):\n        pass\n\n    def __get__(self, instance, owner=None):\n        pass\n\n    def __set__(self, instance, value):\n        pass\n\n\nclass Rectangle:\n    width = NonNegative()\n    height = NonNegative()\n\n    @property\n    def area(self):\n        pass\n\n\nif __name__ == '__main__':\n    r = Rectangle(3, 4)\n    r.width = 5\n    print(r.area)",
        "solution": "class NonNegative:\n    '''非负数值描述符：校验集中在这里，存储落在私有字段。'''\n\n    def __set_name__(self, owner, name: str) -> None:\n        self.public = name\n        self.private = f'_{name}'\n\n    def __get__(self, instance, owner=None):\n        if instance is None:\n            return self\n        return getattr(instance, self.private, 0.0)\n\n    def __set__(self, instance, value) -> None:\n        if isinstance(value, bool) or not isinstance(value, (int, float)):\n            raise TypeError('必须是数值')\n        if value \u003c 0:\n            raise ValueError('不能为负数')\n        setattr(instance, self.private, float(value))\n\n\nclass Rectangle:\n    '''宽高都走描述符校验，面积是只读的派生属性。'''\n\n    width = NonNegative()\n    height = NonNegative()\n\n    def __init__(self, width: float = 0.0, height: float = 0.0) -> None:\n        self.width = width\n        self.height = height\n\n    @property\n    def area(self) -> float:\n        return self.width * self.height\n\n    @property\n    def perimeter(self) -> float:\n        return 2 * (self.width + self.height)\n\n\ndef main() -> None:\n    rect = Rectangle(3, 4)\n    assert rect.width == 3.0 and rect.height == 4.0\n    assert rect.area == 12.0\n    assert rect.perimeter == 14.0\n\n    rect.width = 5\n    assert rect.area == 20.0\n\n    try:\n        rect.width = -1\n    except ValueError as exc:\n        assert '负数' in str(exc)\n    else:\n        raise AssertionError('负数必须被拒绝')\n\n    assert rect.width == 5.0, '失败的赋值不得改动已有值'\n\n    try:\n        rect.height = 'tall'\n    except TypeError:\n        pass\n    else:\n        raise AssertionError('非数值必须抛 TypeError')\n\n    try:\n        rect.area = 100\n    except AttributeError:\n        pass\n    else:\n        raise AssertionError('只有 getter 的 property 必须只读')\n\n    assert sorted(rect.__dict__) == ['_height', '_width']\n    assert Rectangle.width.__class__ is NonNegative\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "NonNegative 是否同时挡住负数与非数值两种输入，异常类型是否区分开",
          "赋值失败后 rect.width 是否仍是上一次的合法值",
          "rect.area = 100 是否抛 AttributeError 而不是静默新增属性",
          "能否说出 __set_name__ 在什么时候被调用、为什么需要它"
        ],
        "hints": [
          "先想清楚值真正存到哪里：描述符只做拦截，存储必须落在一个不会再次触发自己的名字上",
          "用 __set_name__ 拿到属性名，就不用在每个字段上手工传字符串"
        ]
      }
    ]
  },
  "04-01-05": {
    "concept": {
      "oneLine": "obj.x 不是只查实例字典，而是按一条固定优先级链判定谁说了算",
      "points": [
        "第一步在 type(obj) 及 MRO 上找同名项，若它是数据描述符就由它接管，实例字典不参与。",
        "不是数据描述符才查实例 __dict__，命中即返回，这是普通字段能遮蔽类属性的机制来源。",
        "实例字典没有、类上又有非数据描述符时调它的 __get__，最后才拿类属性对象本身。",
        "__getattr__ 只在前面全部落空后触发，它兜底的是没找到，而不是每次访问。",
        "赋值只看数据描述符：有就调 __set__，没有就直接写实例字典，读写规则并不对称。"
      ],
      "terms": [
        {
          "name": "数据描述符",
          "def": "定义 __set__ 或 __delete__ 的描述符，读取时优先于实例字典。"
        },
        {
          "name": "非数据描述符",
          "def": "只定义 __get__ 的描述符，会被实例字典遮蔽，函数是典型例子。"
        },
        {
          "name": "属性解析链",
          "def": "类型与 MRO、实例字典、类属性按固定优先级组合出的查找路径。"
        },
        {
          "name": "__getattr__",
          "def": "属性链全部落空后的兜底入口，正常命中时一次都不会被调用。"
        }
      ]
    },
    "principle": {
      "body": "obj.x 的求值由一段固定算法决定，不是先在实例里翻。第一步取 type(obj)，沿它的 MRO 找名为 x 的项；找到后判断它是不是数据描述符，也就是它的类型是否定义了 __set__ 或 __delete__。是的话直接调它的 __get__ 并返回，实例字典连看都不看。property 与自定义校验描述符都属于这一类，所以给实例赋同名值也覆盖不了它们。\n\n不是数据描述符，第二步查 obj.__dict__。命中就返回，这是普通字段能遮蔽类属性的原因。第三步，类型上有非数据描述符时调它的 __get__(obj, type(obj))。函数正是非数据描述符：方法能自动绑定 self 靠的就是这一步；也正因为它不是数据描述符，实例上同名属性可以把它盖住。最后才退回类属性对象本身。四步都落空，才轮到 __getattr__。\n\n赋值走另一条路：只看类型上有没有数据描述符。有，调 __set__；没有，直接写实例字典，不做任何存在性检查。删除同理。读写不对称是困惑的主要来源，读有四级回退，写几乎只有两个分支。\n\n这套顺序解决一个设计冲突：既要让实例自由挂字段，又要让类能强制拦截某些名字。若实例字典永远优先，property 的校验可被一行赋值绕过；若类永远优先，普通字段就无法遮蔽类上的默认值。把是否定义 __set__ 当分界线，两种需求各得其所，代价是使用者必须知道某个名字属于哪一类。\n\n验证四条：给带 property 的实例往 __dict__ 里塞同名值，读回仍是 getter 的结果；用 __dict__ 塞值能绕过非数据描述符却绕不过 property；函数被实例属性遮蔽后 obj.method() 调用的是那个属性；__getattr__ 对已命中的属性一次都不会被调用。",
      "source": null,
      "pitfalls": [
        "以为给实例赋同名属性就能屏蔽 property 的校验，读回仍是 getter 的值，脏数据从未写进去。",
        "把 __getattr__ 当成每次访问都走的钩子，写在里面的日志对已存在的属性全部丢失。",
        "给 property 的实例手工往 __dict__ 塞同名值，读回不受影响，白改一场还多出一个死字段。",
        "在子类上用同名普通属性覆盖父类的 property，父类那层校验被静默取消，边界从此失守。"
      ]
    },
    "objective": [
      {
        "id": "04-01-05-o1",
        "q": "属性解析时，判断一个类属性是否优先于实例字典，依据是什么？",
        "options": [
          "它是不是用 @property 装饰出来的",
          "它的类型是否定义了 __set__ 或 __delete__，即是否为数据描述符",
          "它的名字是否以单下划线开头",
          "它是否定义在离实例最近的那个类上"
        ],
        "answer": 1,
        "explain": "A 把 property 当成唯一特例，自定义描述符同样生效；C 以下划线命名推断语义，解释器不做这种区分；D 混淆了 MRO 顺序与描述符优先级，两者解决不同问题。B 才是分界线。",
        "tag": "concept"
      },
      {
        "id": "04-01-05-o2",
        "q": "为什么普通实例字段能遮蔽类上定义的方法，却不能遮蔽 property？",
        "options": [
          "方法在类上被标记为可覆盖，property 被标记为不可覆盖",
          "方法与 property 存放位置不同，一个在实例里一个在类上",
          "函数是非数据描述符、会被实例字典遮蔽，property 是数据描述符、优先于实例字典",
          "遮蔽只在方法从未被调用过时才成立"
        ],
        "answer": 2,
        "explain": "A 编了语言里不存在的标记；B 把两者都放在类上这个事实说错；D 造了一个与调用历史有关的规则。C 用是否定义 __set__ 解释了两者的差异。",
        "tag": "principle"
      },
      {
        "id": "04-01-05-o3",
        "q": "一个类用 property 校验 x，外部执行 obj.x = -5 且 obj.__dict__ 里本来没有 x，会发生什么？",
        "options": [
          "setter 被调用，校验失败则抛异常，实例字典不会出现 x",
          "直接写入实例字典，绕过 setter，之后读到 -5",
          "抛 AttributeError，property 不允许实例赋值",
          "写入实例字典同时调用 setter，两者都发生"
        ],
        "answer": 0,
        "explain": "B 把 property 当成普通属性，忽略了数据描述符优先；C 有 setter 时赋值完全合法，只有 getter 才报只读；D 描述了一个不存在的双写行为。A 才是真实路径。",
        "tag": "pitfall"
      },
      {
        "id": "04-01-05-o4",
        "q": "下面代码两行分别打印什么？\nclass WithSetter:\n    plain = 'class-plain'\n\n    def __init__(self):\n        self._x = 0\n\n    @property\n    def x(self):\n        return self._x\n\n    @x.setter\n    def x(self, value):\n        self._x = value\n\n\nw = WithSetter()\nw.plain = 'instance-plain'\nw.__dict__['x'] = 99\nprint(w.plain, w.x)\nprint('x' in w.__dict__, w.__dict__['x'])",
        "options": [
          "instance-plain 99，然后 True 99",
          "class-plain 99，然后 True 99",
          "instance-plain 0，然后 True 99",
          "class-plain 0，然后 False 99"
        ],
        "answer": 2,
        "explain": "A 让实例字典压过 property，忽略了数据描述符优先；B 连普通字段的遮蔽也否掉了；D 说字典里没有 x，而赋值确实写进去了。C 两处都对。",
        "tag": "practice"
      },
      {
        "id": "04-01-05-o5",
        "q": "需要在子类里彻底关掉父类某个 property 的校验，同时保留一个普通可读写的字段，最稳妥的做法是？",
        "options": [
          "在子类实例上直接赋值同名属性，用实例字典压过 property",
          "在子类里重新定义同名 property 或普通属性，明确声明新的语义",
          "在父类 property 的 setter 里加一个判断类名的分支",
          "运行时用 delattr 把父类的 property 对象删掉"
        ],
        "answer": 1,
        "explain": "A 在数据描述符面前无效，实例字典根本不参与；C 让父类知道子类细节，耦合方向反了；D 用运行时删除改类结构，其它子类连带受损。B 把差异写在类型定义里，作用域正确。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "04-01-05-s1",
        "task": "构造一个演示属性解析顺序的类：同时放数据描述符字段、普通类属性、非数据描述符与 __getattr__ 兜底，用断言逐级验证谁的优先级更高。",
        "scaffold": "class Tracked:\n    def __set_name__(self, owner, name):\n        pass\n\n    def __get__(self, instance, owner=None):\n        pass\n\n    def __set__(self, instance, value):\n        pass\n\n\nclass Demo:\n    tracked = Tracked()\n    plain = 'class-plain'\n\n    def method(self):\n        return 'method'\n\n    def __getattr__(self, name):\n        return 'fallback'\n\n\nif __name__ == '__main__':\n    d = Demo()\n    print(d.plain, d.tracked, d.missing)",
        "solution": "class Tracked:\n    '''数据描述符：值存在私有字段里，读取时绕开 __getattr__ 兜底。'''\n\n    def __set_name__(self, owner, name: str) -> None:\n        self.public = name\n        self.store = f'_tracked_{name}'\n\n    def __get__(self, instance, owner=None):\n        if instance is None:\n            return self\n        try:\n            return object.__getattribute__(instance, self.store)\n        except AttributeError:\n            return 'unset'\n\n    def __set__(self, instance, value) -> None:\n        setattr(instance, self.store, value)\n\n\nclass PlainDescriptor:\n    '''只定义 __get__，属于非数据描述符，会被实例字典遮蔽。'''\n\n    def __get__(self, instance, owner=None):\n        if instance is None:\n            return self\n        return 'non-data'\n\n\nclass Demo:\n    tracked = Tracked()\n    plain = 'class-plain'\n    shadowable = PlainDescriptor()\n\n    def method(self) -> str:\n        return 'method'\n\n    def __getattr__(self, name: str) -> str:\n        return 'fallback'\n\n\ndef main() -> None:\n    demo = Demo()\n\n    assert demo.tracked == 'unset'\n    demo.tracked = 1\n    assert demo.tracked == 1\n    demo.__dict__['tracked'] = 99\n    assert demo.tracked == 1, '数据描述符优先于实例字典'\n    assert demo.__dict__['tracked'] == 99\n\n    assert demo.plain == 'class-plain'\n    demo.plain = 'instance-plain'\n    assert demo.plain == 'instance-plain', '实例字典优先于类属性'\n\n    assert demo.shadowable == 'non-data'\n    demo.shadowable = 'shadowed'\n    assert demo.shadowable == 'shadowed', '非数据描述符会被实例字典遮蔽'\n    assert 'shadowable' in demo.__dict__\n\n    assert demo.method() == 'method'\n    demo.method = lambda: 'patched'\n    assert demo.method() == 'patched', '实例属性可盖住非数据描述符方法'\n\n    assert demo.missing == 'fallback', '__getattr__ 只在全部落空后触发'\n    assert Demo.tracked.__class__ is Tracked\n    assert callable(Demo.__dict__['method'])\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "demo.tracked 在往实例字典塞了 99 之后是否仍读到 1",
          "demo.plain 与 demo.shadowable 是否都成功被实例赋值遮蔽",
          "demo.missing 是否返回 fallback 而不是抛 AttributeError",
          "能否说清 __getattr__ 为什么对已命中属性一次都不触发"
        ],
        "hints": [
          "把每个字段归到有 __set__、只有 __get__、什么都没有这三类，优先级自然浮现",
          "想验证某一步，就直接往 obj.__dict__ 里塞值看读取是否变化，这比读文档更快"
        ]
      }
    ]
  },
  "04-01-06": {
    "concept": {
      "oneLine": "不可变类型的值在分配那一刻就定型，想定制只能在 __new__ 里算好再交出去",
      "points": [
        "int、str、tuple 的值由 __new__ 创建时确定，对象内部没有可写字段供 __init__ 改动。",
        "继承这类类型要重写 __new__，用 super().__new__(cls, ...) 造出值已正确的基础对象。",
        "__init__ 仍会被调用，但它的作用只剩设置子类自己新增的普通属性。",
        "想让子类复用已有实例或返回别的类型，只有 __new__ 的返回值算数。",
        "替代构造器通常写成 classmethod，但它最终仍要回到 __new__，绕不过值定型这一步。"
      ],
      "terms": [
        {
          "name": "不可变类型",
          "def": "值创建后无法就地修改的类型，改值等价于产生新对象。"
        },
        {
          "name": "值定型",
          "def": "对象的核心数据在分配阶段写入，此后没有可写位置。"
        },
        {
          "name": "替代构造器",
          "def": "用 classmethod 从别的输入形态造实例，内部仍要走到 __new__。"
        },
        {
          "name": "隐式静态方法",
          "def": "__new__ 由解释器按静态方式调用，第一个参数是类而不是实例。"
        }
      ]
    },
    "principle": {
      "body": "int、str、tuple 的值不在 __init__ 里写入。以 int 为例，数字在分配对象时就编进结构，int('42') 的解析发生在 __new__ 阶段。既然对象内部没有可写字段，__init__ 在这些子类上就改不了继承来的值：它会被正常调用，但拿不到能改核心数据的位置。\n\n扩展不可变类型只有一条路：在 __new__ 里先算好值，再交给父类分配。写法是 def __new__(cls, text): return super().__new__(cls, int(text))。super().__new__ 收到 cls 与值，返回一个真正的子类实例且值已定型。之后 __init__ 若还想 self.value = ...，结果只是挂上一个与内部数值无关的新字段：int(obj) 仍是旧值，两个来源开始互相矛盾。\n\n为什么不让 __init__ 也能改？因为不可变类型的优化都建立在值不变上：小整数被缓存复用、tuple 可安全共享、字符串可被驻留。若允许构造后写值，哈希与相等性的前提就崩了，可哈希要求哈希值在整个生命周期稳定。所以语言把定型提前到分配阶段，物理上不给构造后改写的入口。\n\n边界很硬。一，__new__ 里读不到任何字段，因为调用它时实例还不存在。二，重写 __new__ 后仍要调父类实现，忘了 return 会得到 None，__init__ 被静默跳过。三，__new__ 返回的对象不是本类实例时，__init__ 直接跳过且不报错。四，做缓存复用时，__init__ 每次构造都会被调用，必须自己判断这次是新对象还是复用的旧对象，否则旧状态被重新初始化覆盖。\n\n验证方式很直接：给 int 子类的 __init__ 里写 self.fake = 值 * 1000，再看 int(obj) 与 obj.fake 是否一致；用 type(obj) 检查 __new__ 返回的是子类还是父类。",
      "source": null,
      "pitfalls": [
        "在 int 子类的 __init__ 里写 self.value = 新值，以为改了数值，实际 int(obj) 仍是定型时的旧值。",
        "重写 __new__ 忘了 return，构造得到 None，__init__ 被静默跳过，报错点落在很远的下游。",
        "__new__ 返回非本类实例时 __init__ 会被跳过且不报错，靠 __init__ 做的校验完全不执行。",
        "在缓存复用的 __new__ 里让 __init__ 无条件重写字段，复用对象的既有状态每次都被覆盖。"
      ]
    },
    "objective": [
      {
        "id": "04-01-06-o1",
        "q": "扩展 int、str、tuple 这类不可变类型时，为什么必须重写 __new__？",
        "options": [
          "因为不可变类型不允许被继承，只能通过 __new__ 伪造",
          "因为 __init__ 是私有方法，子类无法定义",
          "因为它们的值在分配阶段就定型，构造后没有可写字段供 __init__ 修改",
          "因为 __new__ 比 __init__ 执行更晚，能覆盖最终结果"
        ],
        "answer": 2,
        "explain": "A 编了禁止继承的规则，这些类型都可以被继承；B 把 __init__ 说成私有方法，它只是普通的可重写方法；D 把顺序说反，__new__ 在前而不是在后。C 才是真正原因。",
        "tag": "concept"
      },
      {
        "id": "04-01-06-o2",
        "q": "在不可变类型的子类里，__init__ 究竟还能做什么？",
        "options": [
          "只能设置子类自己新增的普通属性，无法改动继承来的核心值",
          "可以重新赋核心值，只是写法必须用 object.__setattr__",
          "完全不会被调用，定义它没有任何效果",
          "可以修改核心值，但只在第一次构造时生效"
        ],
        "answer": 0,
        "explain": "B 用 object.__setattr__ 也绕不过没有可写槽位这一点；C 说完全不会被调用，与实际不符；D 编了只第一次生效的例外。A 才是它的真实职责。",
        "tag": "principle"
      },
      {
        "id": "04-01-06-o3",
        "q": "class Meters(int) 的 __init__ 里写 self.fake = value * 1000，之后 int(m) 得到什么？",
        "options": [
          "原值的 1000 倍，因为 __init__ 把新值写回了对象",
          "抛 AttributeError，int 子类不能挂属性",
          "抛 TypeError，提示不能覆盖 int 的内部值",
          "原值，__init__ 只新增了一个无关字段，内部数值早已定型"
        ],
        "answer": 3,
        "explain": "A 把挂字段误当成改数值，两个来源互不相干；B 与实测不符，int 子类的实例可以挂普通属性；C 不会报错，赋值本身合法。D 才对。",
        "tag": "pitfall"
      },
      {
        "id": "04-01-06-o4",
        "q": "下面代码两行分别打印什么？\nclass Pairs(tuple):\n    def __new__(cls, iterable, label=''):\n        instance = super().__new__(cls, iterable)\n        instance.label = label\n        return instance\n\n    def total(self):\n        return sum(self)\n\n\np = Pairs((1, 2, 3), 'x')\nprint(tuple(p), p.label, p.total())\nprint(isinstance(p, tuple), len(p))",
        "options": [
          "第一行 (1, 2, 3) 空串 6，第二行 True 3",
          "第一行 (1, 2, 3) x 6，第二行 True 3",
          "第一行 (1, 2, 3) x 6，第二行 False 3",
          "第一行抛 AttributeError，tuple 子类不能挂属性"
        ],
        "answer": 1,
        "explain": "A 以为 label 没能传进去，实际 __new__ 收到并写入了；C 把 isinstance 判错，子类实例仍然是 tuple；D 与实测不符，tuple 子类可以挂属性。B 才对。",
        "tag": "practice"
      },
      {
        "id": "04-01-06-o5",
        "q": "要给 int 写一个子类，构造时接受带单位的字符串并自动去空格，同时保留一个 note 字段，最合适的做法是？",
        "options": [
          "重写 __init__，在里面把字符串转成整数并赋值给 self",
          "重写 __new__，先算好整数再传给 super().__new__，note 放在 __init__ 里设",
          "用普通类包一个 int 属性，完全不继承 int",
          "重写 __getattr__，每次访问时把字符串现算成整数"
        ],
        "answer": 1,
        "explain": "A 在 __init__ 里用 self 赋值也改不了已定型的数值，int(obj) 仍是原值；C 能绕开问题但丢掉 int 的算术与比较能力，调用方到处要拆包；D 每次访问都重算，且对象本身不是整数。B 把定型放分配阶段。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "04-01-06-s1",
        "task": "实现 Meters 与 Pairs 两个不可变类型的子类：Meters 从带单位的字符串解析出数值，Pairs 在元组内容之外保存一个 label；两者都在 __new__ 里定型，并用断言验证 int(obj) 与 tuple(obj) 的真实取值。",
        "scaffold": "class Meters(int):\n    def __new__(cls, text: str) -> 'Meters':\n        # 先解析文本，再交给父类定型\n        pass\n\n    def __init__(self, text: str) -> None:\n        # 只能挂子类新增的普通属性\n        pass\n\n\nclass Pairs(tuple):\n    def __new__(cls, iterable, label: str = '') -> 'Pairs':\n        pass\n\n\nif __name__ == '__main__':\n    m = Meters(' 42 m ')\n    print(int(m), m.raw)",
        "solution": "class Meters(int):\n    '''带单位的长度：数值在 __new__ 定型，原始文本另存为普通属性。'''\n\n    def __new__(cls, text: str) -> 'Meters':\n        cleaned = text.strip().lower().removesuffix('m').strip()\n        return super().__new__(cls, int(cleaned))\n\n    def __init__(self, text: str) -> None:\n        self.raw = text\n\n    def __repr__(self) -> str:\n        return f'Meters({int(self)})'\n\n\nclass Pairs(tuple):\n    '''带标签的二元组：内容由父类定型，标签是子类新增字段。'''\n\n    def __new__(cls, iterable, label: str = '') -> 'Pairs':\n        instance = super().__new__(cls, iterable)\n        instance.label = label\n        return instance\n\n    def total(self) -> int:\n        return sum(self)\n\n    def __repr__(self) -> str:\n        return f'Pairs({tuple(self)!r}, label={self.label!r})'\n\n\ndef main() -> None:\n    m = Meters(' 42 m ')\n    assert int(m) == 42\n    assert m.raw == ' 42 m '\n    assert isinstance(m, int)\n    assert m + 8 == 50, '继承来的算术能力必须保留'\n\n    n = Meters('7')\n    assert int(n) == 7 and n.raw == '7'\n\n    pairs = Pairs((1, 2, 3), 'row')\n    assert tuple(pairs) == (1, 2, 3)\n    assert pairs.label == 'row'\n    assert pairs.total() == 6\n    assert isinstance(pairs, tuple)\n    assert len(pairs) == 3\n\n    assert repr(m) == 'Meters(42)'\n    assert repr(pairs).startswith('Pairs((1, 2, 3)')\n\n    class Broken(int):\n        def __new__(cls, value):\n            super().__new__(cls, value)\n\n    assert Broken(3) is None, '__new__ 返回 None 时构造静默得到 None'\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "Meters 的 int(m) 是否等于解析出的数值，而不是原始字符串长度",
          "m.raw 能读到原文，同时 int(m) 与 m + 8 的算术结果正确",
          "Pairs 的 tuple(pairs) 与 pairs.label 是否同时成立",
          "能否解释 Broken 返回 None 后构造为何不报错而是静默得到 None"
        ],
        "hints": [
          "把值计算放在交给父类之前，父类拿到什么值，对象就定型成什么值",
          "子类新增的字段交给 __init__ 设置，但要意识到缓存复用时它会被再次调用"
        ]
      }
    ]
  },
  "04-02-01": {
    "concept": {
      "oneLine": "同一个对象准备两套文本：一套给人看，一套给调试与重建用",
      "points": [
        "repr() 与交互式回显走 __repr__，print 与 f-string 的默认转换走 __str__，两条通道互不替代",
        "只定义 __repr__ 时 str() 会自动回退到它；只定义 __str__ 时 repr() 仍返回带内存地址的默认形式",
        "容器打印会对元素逐个调用 repr，所以对象放进 list 或 dict 后，__str__ 根本不参与拼装",
        "repr 的行业约定是尽量产出能被 eval 重建的表达式，但解释器不校验，写错不会在调用点报错"
      ],
      "terms": [
        {
          "name": "__repr__",
          "def": "面向开发者的表示，目标是精确无歧义，通常写成构造函数调用的形式"
        },
        {
          "name": "__str__",
          "def": "面向使用者的表示，目标是可读，允许丢掉引号、类型名与内部结构"
        },
        {
          "name": "转换标志 !r 与 !s",
          "def": "f-string 里显式指定走哪条文本通道，不依赖默认回退"
        },
        {
          "name": "默认对象表示",
          "def": "object.__repr__ 产出的尖括号形式，含模块名、类名与内存地址"
        }
      ]
    },
    "principle": {
      "body": "两条文本通道源于两个读者。repr 服务调试，必须让字符 1 与数字 1 在文本上可区分，所以字符串保留引号、对象写成可重建的构造调用；str 服务使用者，追求可读，可以丢掉引号与类型名。分工落在调用点：repr()、交互式回显、容器的 repr 取 __repr__；print 与 f-string 默认转换取 __str__。\n\n回退是单向的。object.__str__ 就是调用 __repr__，所以只写 __repr__ 的类 str() 也有用；反过来 object.__repr__ 不知道 __str__ 存在，只输出尖括号加地址。这解释了一个现象：写了漂亮的 __str__，print 单个对象正常，塞进列表再打印又是一串地址——list 的 __repr__ 逐元素调 repr。\n\n为什么不合成一个方法？两个目标互相伤害：str 要精确就得保留引号，日志变成符号堆；repr 要好看就得丢掉类型边界，调试时分辨不出字符串与数字。代价是两处输出长期不同步。\n\n边界可验证。两个方法都必须返回 str，否则抛 TypeError。!r 与 !s 是显式通道，能固定日志格式。可重建只是建议：解释器不检查 repr 结果能否 eval，写错了要等别人真去 eval 时才炸。自引用结构靠默认实现的省略写法兜住，自定义实现不加防护会递归到底。判据：只定义 __repr__ 时 str(obj) 等于 repr(obj)；只定义 __str__ 时 repr(obj) 仍是地址形式。",
      "source": null,
      "pitfalls": [
        "只写了 __str__ 就以为打印无忧，把对象放进列表或字典后，输出全是带地址的默认形式，日志完全失去可读性",
        "在 __repr__ 里做数据库查询或复杂计算，日志量一大就把服务拖慢，而这行代码通常被当成零成本",
        "用 f-string 直接嵌对象却依赖默认回退，后来有人给类补了 __str__，日志字段格式静默变化，下游解析全部错位",
        "自定义 __repr__ 对自引用结构不加防护，print 一个环状对象直接 RecursionError，把排查现场打断"
      ]
    },
    "objective": [
      {
        "id": "04-02-01-o1",
        "q": "关于 __repr__ 与 __str__ 的分工，下列哪一项描述是准确的？",
        "options": [
          "__str__ 供调试使用，__repr__ 供 print 使用，两者只是调用入口不同",
          "两者都面向终端用户，区别只在是否允许包含换行与控制字符",
          "__repr__ 面向开发者，要求无歧义且尽量可重建对象；__str__ 面向使用者，优先可读",
          "__repr__ 必须返回能被 eval 执行的表达式，否则调用时立刻抛异常"
        ],
        "answer": 2,
        "explain": "A 把两个方法的服务对象对调了，print 走的是 __str__ 而不是 __repr__；B 把差别压缩成排版细节，忽略了无歧义与可重建这两个核心诉求；D 把尽量可重建升级成强制校验，解释器并不检查返回值能否被 eval。C 才是这两套协议的准确定位。",
        "tag": "concept"
      },
      {
        "id": "04-02-01-o2",
        "q": "一个类只定义了 __repr__ 而没有定义 __str__，此时 str(obj) 实际取到什么？",
        "options": [
          "object.__str__ 回退去调用 __repr__，因此拿到与 repr(obj) 相同的文本",
          "抛出 AttributeError，因为该类缺少 __str__ 方法",
          "返回内置默认格式，即带模块名与内存地址的尖括号字符串",
          "返回空字符串，因为 __str__ 缺失时被视为未实现"
        ],
        "answer": 0,
        "explain": "B 以为缺失方法会抛属性错误，实际 object.__str__ 一直存在并负责兜底；C 描述的是 object.__repr__ 的默认产物，而本类已经覆盖了 __repr__，兜底不会走到那里；D 把未覆盖当成返回空串。A 才是真实的回退链。",
        "tag": "principle"
      },
      {
        "id": "04-02-01-o3",
        "q": "某个类只实现了 __str__，没有实现 __repr__。把它的实例放进列表后打印这个列表，会看到什么？",
        "options": [
          "列表里显示实例的 __str__ 结果，因为容器对元素同样调用 str",
          "抛出 TypeError，提示元素缺少 __repr__ 实现",
          "列表里显示实例的 __str__ 结果，只是外层方括号被省略",
          "列表里显示默认的尖括号加地址形式，__str__ 完全不参与"
        ],
        "answer": 3,
        "explain": "A 与 C 都假设容器逐元素调用 str，而 list 的 __str__ 内部对每个元素调的是 repr，这正是漏写 __repr__ 时列表打印成一串地址的原因；B 想多了，object.__repr__ 永远存在，不会因缺方法报错。D 描述的是真实输出。",
        "tag": "pitfall"
      },
      {
        "id": "04-02-01-o4",
        "q": "下面代码三次打印分别是什么？\nclass Money:\n    def __init__(self, amount):\n        self.amount = amount\n    def __repr__(self):\n        return f'Money({self.amount!r})'\n    def __str__(self):\n        return f'CNY {self.amount:.2f}'\n\nm = Money(3.5)\nprint(m)\nprint([m])\nprint(f'{m!r}')",
        "options": [
          "CNY 3.50 / [CNY 3.50] / Money(3.5)",
          "CNY 3.50 / [Money(3.5)] / Money(3.5)",
          "Money(3.5) / [Money(3.5)] / Money(3.5)",
          "CNY 3.50 / [Money(3.5)] / CNY 3.50"
        ],
        "answer": 1,
        "explain": "A 以为列表元素走 __str__，实际容器内部用 repr 拼装；C 把第一行也算成 repr，而 print 走的是 __str__；D 误解了 !r 的作用，显式转换标志会强制取 repr 通道。B 与逐行执行一致。",
        "tag": "practice"
      },
      {
        "id": "04-02-01-o5",
        "q": "排查一个把字符串 1 与整数 1 混在一起的配置问题时，日志里应该输出哪种表示，理由是什么？",
        "options": [
          "用 str()，因为它更短，日志体积小且可读性高",
          "用 str()，因为它对嵌套容器会递归展开，能看到完整结构",
          "用 repr()，它保留引号等类型边界，字符串与数字一眼可辨",
          "两者等价，因为日志里的任何值最终都会被转成文本"
        ],
        "answer": 2,
        "explain": "A 与 B 只看体积和可读性，而 str 把字符串 1 与数字 1 都输出成同一个字符 1，类型信息被彻底抹掉；B 还把容器展开的功劳记错了，容器用的是 repr；D 混淆了输出成文本与保留类型边界两件事。C 才对。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "04-02-01-s1",
        "task": "实现一个 Money 值类，同时提供可重建形式的 __repr__ 与带币种前缀的 __str__；再写 render 函数用 !r 与 !s 两种转换标志输出，并用断言验证容器内嵌、显式转换与 eval 重建三条路径。",
        "scaffold": "from decimal import Decimal\n\nSYMBOLS = {'CNY': 'CNY', 'USD': 'USD'}\n\n\nclass Money:\n    def __init__(self, amount, currency='CNY'):\n        # 保存金额与币种\n        pass\n\n    def __repr__(self):\n        # 返回可被 eval 重建的形式\n        pass\n\n    def __str__(self):\n        # 返回面向使用者的展示文本\n        pass\n\n\ndef render(value, as_repr=True):\n    pass\n\n\nif __name__ == '__main__':\n    print(Money('3.50'))",
        "solution": "from decimal import Decimal\n\nSYMBOLS = {'CNY': 'CNY', 'USD': 'USD'}\n\n\nclass Money:\n    \"\"\"同时实现 repr 与 str：前者供调试与重建，后者供展示。\"\"\"\n\n    def __init__(self, amount, currency='CNY'):\n        self.amount = Decimal(str(amount))\n        self.currency = currency\n\n    def __repr__(self):\n        return f'Money({self.amount!r}, {self.currency!r})'\n\n    def __str__(self):\n        return f'{SYMBOLS.get(self.currency, self.currency)} {self.amount:.2f}'\n\n    def __eq__(self, other):\n        if not isinstance(other, Money):\n            return NotImplemented\n        return (self.amount, self.currency) == (other.amount, other.currency)\n\n    def __hash__(self):\n        return hash((self.amount, self.currency))\n\n\ndef render(value, as_repr=True):\n    \"\"\"用显式转换标志输出，避免依赖默认回退。\"\"\"\n    return f'{value!r}' if as_repr else f'{value!s}'\n\n\ndef main():\n    money = Money('3.50')\n    assert repr(money) == \"Money(Decimal('3.50'), 'CNY')\"\n    assert str(money) == 'CNY 3.50'\n    assert render(money) == repr(money)\n    assert render(money, as_repr=False) == str(money)\n\n    boxed = [money]\n    assert repr(boxed) == \"[Money(Decimal('3.50'), 'CNY')]\"\n    assert str(boxed) == \"[Money(Decimal('3.50'), 'CNY')]\", '容器内元素走 repr'\n\n    rebuilt = eval(repr(money), {'Money': Money, 'Decimal': Decimal})\n    assert rebuilt == money\n    assert str(rebuilt) == str(money)\n\n    assert str(Money('1')) == 'CNY 1.00'\n    assert repr(Money('1')) == \"Money(Decimal('1'), 'CNY')\"\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否说清为什么 print 单个对象正常、装进列表后却变成地址形式",
          "repr(money) 的结果能否在给定命名空间里 eval 回一个相等的对象",
          "render 的两种模式是否分别等于 repr 与 str，而不是靠默认回退碰巧一致",
          "是否没有在 __repr__ 里塞入查询、IO 一类有副作用的操作"
        ],
        "hints": [
          "先在纸上把 print(m)、print([m])、f'{m!r}' 各走哪条方法标出来，再动键盘",
          "可重建要求 repr 里带够信息：数值用 repr 而不是 str，否则精度与类型都会丢"
        ]
      }
    ]
  },
  "04-02-02": {
    "concept": {
      "oneLine": "判等改了口径，哈希就必须跟着改，否则容器里同一个值会裂成两份",
      "points": [
        "相等则哈希必须相等，这是必要条件；哈希相等只说明落进同一个桶，允许碰撞",
        "类里定义 __eq__ 而不定义 __hash__ 时，解释器在类创建阶段把 __hash__ 置为 None，实例立刻不可哈希",
        "把 __hash__ 接回基于身份的默认实现，会让相等对象落到不同桶，set 去重与 dict 查找同时失效",
        "参与哈希的字段必须在对象生命周期内不变，否则键写进去就再也取不出来"
      ],
      "terms": [
        {
          "name": "哈希契约",
          "def": "a 等于 b 则 hash(a) 必须等于 hash(b)，反向不要求成立"
        },
        {
          "name": "桶",
          "def": "哈希表按哈希值定位的存储位置，碰撞时同一桶内挂多个条目"
        },
        {
          "name": "不可哈希",
          "def": "类型上 __hash__ 为 None 的状态，对它调用 hash() 直接抛 TypeError"
        },
        {
          "name": "值语义与身份语义",
          "def": "按字段判等叫值语义，按对象地址判等叫身份语义，两者的哈希必须配套"
        }
      ]
    },
    "principle": {
      "body": "dict 与 set 的查找分两步：先用哈希定位桶，再在桶内用相等比较确认是同一个键。这决定了契约的必然性——两个对象相等却哈希不同，就会被送进不同桶，比较没机会发生，容器同时存下两份看起来相同的值。\n\n默认实现是一对配套：object.__eq__ 比身份，object.__hash__ 由身份推导。覆盖 __eq__ 改成按字段比较后，身份哈希与新的相等语义脱节。语言的处理是在类创建阶段赋值：类自身定义了 __eq__ 而没有定义 __hash__，就把 __hash__ 置为 None。这是类创建期完成的，所以实例从出生起就不可哈希，hash(obj) 抛 TypeError: unhashable type。\n\n为什么禁用而不是给个能用的哈希？自动推导可能错，而错的哈希比没有哈希更难查：容器静默产生重复键。关掉默认，让问题在第一次放进 set 时以异常暴露，等于把隐患前移到最便宜的检测点。代价是要理解 dataclass 的组合规则：eq 为真而 frozen 为假时同样把 __hash__ 设为 None。\n\n边界有三条可验证判断。其一，写 __hash__ = object.__hash__ 后能 hash 了，但相等对象哈希不同，{a, b} 得到两个元素，不报错，因此最难查。其二，碰撞合法：哈希相同而对象不等只会让桶内链表变长。其三，可变对象当键后改掉参与哈希的字段，dict 里还缓存着插入时的哈希，用原对象查找会落空，键仍占着位置。可验证：A.__hash__ is None；hash(A()) 抛 TypeError。",
      "source": null,
      "pitfalls": [
        "自定义 __eq__ 后忘了补 __hash__，对象第一次放进 set 就抛 TypeError，而这个错误往往在集成阶段才暴露",
        "用 __hash__ = object.__hash__ 图省事，去重与查表全部静默失效，比直接报错难查得多",
        "把可变对象当 dict 的键，之后改了参与哈希的字段，原键取不回来但条目还占着内存",
        "在 __eq__ 里返回 False 而不是 NotImplemented，跨类型比较时切断了对方的反射回退，结果与预期不符"
      ]
    },
    "objective": [
      {
        "id": "04-02-02-o1",
        "q": "关于 __eq__ 与 __hash__ 之间的契约，下列哪一项表述是准确的？",
        "options": [
          "两个对象相等时哈希值必须相等；哈希值相等时两个对象必然相等",
          "两个对象相等则哈希值必须相等；哈希值相等只是碰撞，不保证相等",
          "哈希值只用于排序，与相等判断完全无关，可以各自独立实现",
          "只要实现了 __eq__，Python 就会自动推导出一个与值语义一致的 __hash__"
        ],
        "answer": 1,
        "explain": "A 把充分与必要搞反了，哈希相等只说明落进同一个桶，碰撞完全允许；C 切断了哈希与相等的联系，而 dict 先用哈希定位再用相等确认，两者必须协同；D 方向相反，定义 __eq__ 会让 __hash__ 变成 None 而不是被推导。B 才对。",
        "tag": "concept"
      },
      {
        "id": "04-02-02-o2",
        "q": "在一个类里定义了 __eq__ 却没有定义 __hash__，为什么这个类的实例立刻就不能放进 set？",
        "options": [
          "set 检测到 __eq__ 存在，运行时会主动跳过哈希计算这一步",
          "__eq__ 覆盖了 object 的同名方法，连带把 __hash__ 一起删除掉了",
          "set 要求元素实现 __lt__，而 __eq__ 覆盖后比较链断在中间",
          "类创建时解释器把 __hash__ 显式置为 None，hash() 直接抛 TypeError"
        ],
        "answer": 3,
        "explain": "A 把结果当成过程，set 不会因为看到 __eq__ 就跳过哈希，它只是拿不到可用的哈希函数；B 以为覆盖 __eq__ 会牵连删除 __hash__，实际是被赋成 None 而不是消失；C 把 set 与排序混为一谈，set 不需要 __lt__。D 描述的类创建期赋值才是真实机制。",
        "tag": "principle"
      },
      {
        "id": "04-02-02-o3",
        "q": "为了能放进 set，有人写了 __hash__ = object.__hash__ 并保留按字段比较的 __eq__。后果是什么？",
        "options": [
          "字段完全相同的两个实例会被 set 当成不同元素，去重静默失效",
          "字段完全相同的两个实例会被正常合并，因为 __eq__ 仍然生效",
          "实例一放进 set 就抛 TypeError，因为两个协议互相冲突",
          "set 会退回用 __eq__ 线性扫描，结果正确只是变慢"
        ],
        "answer": 0,
        "explain": "B 假设 set 会忽略哈希只看相等，实际它先用哈希定位桶，桶不同就根本走不到 __eq__；C 想象的协议冲突并不存在，两个方法可以共存；D 把 set 说成线性扫描，那会丢掉哈希表的定位能力。A 才是这种错配的真实后果。",
        "tag": "pitfall"
      },
      {
        "id": "04-02-02-o4",
        "q": "下面代码三段打印分别是什么？\nclass Tag:\n    def __init__(self, name):\n        self.name = name\n    def __eq__(self, other):\n        return isinstance(other, Tag) and self.name == other.name\n\na, b = Tag('x'), Tag('x')\nprint(a == b)\ntry:\n    print(len({a, b}))\nexcept TypeError:\n    print('TypeError')\nprint(Tag.__hash__)",
        "options": [
          "True / 1 / 一个可调用对象",
          "True / 2 / None",
          "True / TypeError / None",
          "False / TypeError / None"
        ],
        "answer": 2,
        "explain": "A 以为既相等又能去重，忽略了 __hash__ 被置 None 后集合构造阶段就失败；B 想当然认为集合能建成只是没合并，实际求值 {a, b} 时已经抛异常；D 把 __eq__ 的结果算错，同名字段比较为真。C 三段都对。",
        "tag": "practice"
      },
      {
        "id": "04-02-02-o5",
        "q": "一个值对象要同时满足按字段判等和能作为 dict 的键，并且创建后不再修改，最稳妥的做法是？",
        "options": [
          "只定义 __eq__，需要做键时把对象临时转成 id(obj)",
          "定义 __eq__ 按字段比较，同时把 __hash__ 设为继承来的身份版本",
          "定义 __eq__，并用 __hash__ 返回每次调用都变化的随机值以保证分散",
          "定义 __eq__，用同一组不可变字段计算 __hash__，并保证这些字段不再变"
        ],
        "answer": 3,
        "explain": "A 与 B 都把身份哈希和值相等拼在一起，相等对象会落到不同桶，去重与查找同时失效；C 让哈希值随机变化，同一对象在不同时刻落到不同桶，键写进去就再也取不出来。D 才对：哈希与判等基于同一组字段，且字段生命周期内不变。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "04-02-02-s1",
        "task": "实现按坐标判等、用同一组坐标计算哈希的 Point 类，验证它能作为 dict 键、能在 set 里去重；再写一个演示函数，复现把可变对象当键后修改字段、导致原键取不回来的现象。",
        "scaffold": "class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def __eq__(self, other):\n        pass\n\n    def __hash__(self):\n        pass\n\n\nclass MutableKey:\n    def __init__(self, name):\n        self.name = name\n\n    def __eq__(self, other):\n        pass\n\n    def __hash__(self):\n        pass\n\n\ndef mutable_key_demo():\n    pass\n\n\nif __name__ == '__main__':\n    print(Point(1, 2) == Point(1, 2))",
        "solution": "class Point:\n    \"\"\"按坐标判等的值对象；构造后应视为不可变，否则哈希会失效。\"\"\"\n\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def __eq__(self, other):\n        if not isinstance(other, Point):\n            return NotImplemented\n        return (self.x, self.y) == (other.x, other.y)\n\n    def __hash__(self):\n        return hash((self.x, self.y))\n\n    def __repr__(self):\n        return f'Point({self.x}, {self.y})'\n\n\nclass MutableKey:\n    \"\"\"故意允许改字段，用来复现哈希失效。\"\"\"\n\n    def __init__(self, name):\n        self.name = name\n\n    def __eq__(self, other):\n        if not isinstance(other, MutableKey):\n            return NotImplemented\n        return self.name == other.name\n\n    def __hash__(self):\n        return hash(self.name)\n\n    def __repr__(self):\n        return f'MutableKey({self.name!r})'\n\n\ndef mutable_key_demo():\n    \"\"\"返回 (改字段后原对象能否查到, 表里条目数, 同值新对象能否查到)。\"\"\"\n    key = MutableKey('alpha')\n    table = {key: 1}\n    key.name = 'beta'\n    return (key in table, len(table), MutableKey('alpha') in table)\n\n\ndef main():\n    assert Point(1, 2) == Point(1, 2)\n    assert hash(Point(1, 2)) == hash(Point(1, 2))\n    assert len({Point(1, 2), Point(1, 2)}) == 1, '相等对象必须去重'\n    assert {Point(0, 0): 'origin'}[Point(0, 0)] == 'origin'\n\n    assert Point(1, 2) != Point(2, 1)\n    assert len({Point(1, 2), Point(2, 1)}) == 2\n    assert (Point(1, 2) == 'x') is False, '返回 NotImplemented 后应回退为不等'\n\n    found, size, again = mutable_key_demo()\n    assert found is False, '改掉参与哈希的字段后，原键已经定位不到'\n    assert size == 1, '条目仍留在表里，没有被清理'\n    assert again is False, '同值新对象也查不到，说明键已经失联'\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否说清为什么相等对象哈希不同会让去重静默失效而不是报错",
          "Point 放进 set 与 dict 后是否分别表现出去重与可查找",
          "mutable_key_demo 是否证明改字段后原对象查不到而条目仍占位",
          "是否理解 __eq__ 返回 NotImplemented 与返回 False 的行为差别"
        ],
        "hints": [
          "先把契约写成两句话贴在旁边：相等则哈希相等；哈希相等不代表相等",
          "想复现失效，就让 __hash__ 依赖一个可被改动的字段，改完再用原对象去查表"
        ]
      }
    ]
  },
  "04-02-03": {
    "concept": {
      "oneLine": "把进入与离开绑成一对，离开时还能决定异常要不要继续往上传",
      "points": [
        "as 后面的名字绑定的是 __enter__ 的返回值，不是 with 表达式的对象本身",
        "块内正常结束时 __exit__ 收到三个 None，其返回值被忽略；块内抛异常时返回值真假决定是否抑制",
        "多个 with 项按从左到右进入、从右到左退出，等价于逐层嵌套，退出顺序由解释器保证",
        "__enter__ 抛异常时 __exit__ 不会被调用，清理逻辑不能只压在退出路径上"
      ],
      "terms": [
        {
          "name": "上下文管理器",
          "def": "同时实现 __enter__ 与 __exit__ 的对象，可被 with 语句驱动"
        },
        {
          "name": "异常抑制",
          "def": "__exit__ 返回真值时原异常被吞掉，with 之后的语句继续执行"
        },
        {
          "name": "进入退出配对",
          "def": "由协议而非人工保证的成对操作，块体无论怎么离开都会走退出路径"
        },
        {
          "name": "抑制白名单",
          "def": "只对指定异常类型返回真值的写法，避免把所有故障一并吞掉"
        }
      ]
    },
    "principle": {
      "body": "with 的执行分四步。先求值 with 后面的表达式得到管理器；再调用 __enter__，把返回值绑定给 as 目标；执行块体；最后无论正常结束还是抛异常都调用 __exit__。关键在第二步：as 绑定的是 __enter__ 的结果，不是管理器本身。文件对象既是管理器又把自己交出来，掩盖了这个区别；自定义类忘记 return self，as 就是 None，块体第一行就崩。\n\n异常怎么走由 __exit__ 的返回值决定。正常结束时传入 (None, None, None)，返回值被丢弃；块体抛异常时传入类型、值、回溯，返回值按真假判断——真值表示已处理，异常不再传播；假值表示交回上一层。抑制不要求严格布尔，返回 1 与 True 等价。__exit__ 自身抛出的新异常会替换原异常，原始线索丢失。\n\n为什么用协议替换 try/finally？try 与 finally 分处两地，配对靠人维持；任何一处提前 return 都要重新推理。with 把配对编码进协议，块体怎么离开都必定走退出路径，还能表达要不要抑制——这是 try/finally 无法直接表达的。代价是退出逻辑的正确性完全依赖实现者，误返回真值没有编译期提示。\n\n可验证边界有三条。其一，__enter__ 抛异常时 __exit__ 不被调用，计数器能观察到只加一次。其二，__exit__ 返回真值会吞掉所有异常，包括键盘中断与进程退出信号，除非内部按类型过滤。其三，块体里的 return 会先触发 __exit__(None, None, None)，清理一定执行。",
      "source": null,
      "pitfalls": [
        "__enter__ 忘了 return self，as 拿到 None，块体第一行就 AttributeError，而报错位置离真正的错因很远",
        "__exit__ 一律返回 True 图省事，键盘中断与真实故障全被吞掉，出问题时现场什么都不剩",
        "把清理逻辑全写在 __exit__，而资源在 __enter__ 中途就失败了，那条路径根本不走退出",
        "多个资源用单层 with 包住，以为退出顺序可控，实际依赖进入顺序，重排一行就变成先关连接再关游标"
      ]
    },
    "objective": [
      {
        "id": "04-02-03-o1",
        "q": "在 with open(path) as f 这条语句里，名字 f 最终绑定的是哪个对象？",
        "options": [
          "with 后面那个表达式求值得到的上下文管理器本身",
          "一个包含文件句柄与异常信息的二元组",
          "__enter__ 的返回值，所以自定义类没写 return 时 f 就是 None",
          "__exit__ 的返回值，用来判断块内是否发生过异常"
        ],
        "answer": 2,
        "explain": "A 混淆了管理器与它交出的资源，文件对象恰好自己又是管理器，把这个区别掩盖了；B 编造了一个并不存在的二元组；D 把 as 与抑制语义接到一起，__exit__ 的返回值只决定异常去留。C 才准确：绑定的是 __enter__ 的返回。",
        "tag": "concept"
      },
      {
        "id": "04-02-03-o2",
        "q": "with 块内抛出异常时，__exit__ 收到三个参数并返回一个值。这个返回值真正决定什么？",
        "options": [
          "返回真值时异常被抑制，with 之后的语句继续执行；返回假值时异常继续向上传播",
          "返回值被当作新的异常对象抛出，取代原来的那个异常",
          "返回值只用于写日志，异常无论如何都会继续向上传播",
          "返回真值时原异常被重新包装成一个 RuntimeError 再抛出"
        ],
        "answer": 0,
        "explain": "B 把抑制信号当成异常替换，真正会替换原异常的是 __exit__ 自身抛出新异常；C 彻底否定了抑制机制，那 with 就无法表达可选容错；D 编造了一个包装规则，协议里没有这一层。A 才是协议定义：返回值真假决定抑制与否。",
        "tag": "principle"
      },
      {
        "id": "04-02-03-o3",
        "q": "某个 __exit__ 里写了 return True，作者想的是让异常不要打断流程。这个写法最危险的后果是什么？",
        "options": [
          "语法上不允许，__exit__ 里出现 return 会让类定义阶段就报错",
          "抑制范围仅限当前函数内部，函数一返回异常照常抛出",
          "抑制是无差别的，连键盘中断与进程退出信号都被吞掉，故障现场不留痕",
          "__exit__ 返回之后 with 块会被重新执行一次，形成隐式重试"
        ],
        "answer": 2,
        "explain": "A 站不住，方法体里写 return 完全合法，只是语义与预期相反；B 把抑制范围限制在函数内，而异常在 with 这一层就已经消失，外层无从感知；D 编造了重试语义，with 不会重跑块体。C 描述的连带吞掉中断才是最贵的代价。",
        "tag": "pitfall"
      },
      {
        "id": "04-02-03-o4",
        "q": "下面代码三段打印分别是什么？\nclass Guard:\n    def __init__(self):\n        self.log = []\n    def __enter__(self):\n        self.log.append('enter')\n        return 'res'\n    def __exit__(self, exc_type, exc, tb):\n        self.log.append(type(exc).__name__ if exc else 'clean')\n        return exc_type is ValueError\n\ng = Guard()\nwith g as value:\n    print(value)\n    raise ValueError('boom')\nprint(g.log)\nprint('after')",
        "options": [
          "res / ['enter', 'ValueError'] / 抛 ValueError 终止",
          "res / ['enter', 'ValueError'] / after",
          "res / ['enter', 'clean'] / after",
          "res / ['enter'] / after"
        ],
        "answer": 1,
        "explain": "A 忽略了 __exit__ 返回真值带来的抑制效果；C 把异常路径当成正常路径，exc 非空时记录的是异常类型名而不是 clean；D 漏掉 __exit__ 内部也往列表里写过一次。B 才是逐行执行的结果。",
        "tag": "practice"
      },
      {
        "id": "04-02-03-o5",
        "q": "需要在一个函数里同时持有一个数据库连接和由它派生的游标，且游标必须先于连接关闭。哪种写法最合适？",
        "options": [
          "用 try/finally 手工配对，先关连接再关游标，顺序由人保证",
          "用单个 with 同时包住两者，退出顺序交给解释器自行决定",
          "用 ExitStack 按需进入，但不在退出时指定任何顺序",
          "把两者写成嵌套 with，先进入连接再进入游标，退出时自动逆序关闭"
        ],
        "answer": 3,
        "explain": "A 依赖人记住顺序，一旦有人重排两行 finally 就变成先关连接再关游标；B 与 C 都丢掉了顺序保证，单层 with 无法表达谁先关；C 的按需进入也没有解决逆序这一层。D 靠嵌套把进入顺序记录下来，退出按栈逆序执行。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "04-02-03-s1",
        "task": "实现 Timer 上下文管理器，记录块内耗时并把异常类型一并带出；再实现 suppress_if 管理器，只在异常类型命中白名单时抑制，其余照常抛出，并用断言覆盖正常、抑制、透传三条路径。",
        "scaffold": "import time\n\n\nclass Timer:\n    def __init__(self, name):\n        self.name = name\n        self.elapsed = 0.0\n        self.error_type = None\n\n    def __enter__(self):\n        pass\n\n    def __exit__(self, exc_type, exc, tb):\n        pass\n\n\nclass suppress_if:\n    def __init__(self, *exc_types):\n        pass\n\n    def __enter__(self):\n        pass\n\n    def __exit__(self, exc_type, exc, tb):\n        pass\n\n\nif __name__ == '__main__':\n    with Timer('demo') as t:\n        pass\n    print(t.elapsed)",
        "solution": "import time\n\n\nclass Timer:\n    \"\"\"记录块内耗时，并把异常类型一并带出。\"\"\"\n\n    def __init__(self, name):\n        self.name = name\n        self.elapsed = 0.0\n        self.error_type = None\n        self._start = 0.0\n\n    def __enter__(self):\n        self._start = time.perf_counter()\n        return self\n\n    def __exit__(self, exc_type, exc, tb):\n        self.elapsed = time.perf_counter() - self._start\n        self.error_type = exc_type.__name__ if exc_type else None\n        return False\n\n    def __repr__(self):\n        return f'Timer({self.name!r}, {self.elapsed:.4f}s)'\n\n\nclass suppress_if:\n    \"\"\"只抑制白名单内的异常类型，其它异常照常向上抛。\"\"\"\n\n    def __init__(self, *exc_types):\n        self._exc_types = exc_types\n\n    def __enter__(self):\n        return self\n\n    def __exit__(self, exc_type, exc, tb):\n        if exc_type is None:\n            return False\n        return issubclass(exc_type, self._exc_types)\n\n\ndef main():\n    with Timer('ok') as timer:\n        time.sleep(0.01)\n    assert timer.elapsed > 0\n    assert timer.error_type is None\n\n    state = {}\n    with suppress_if(ValueError) as manager:\n        state['entered'] = manager is not None\n        state['after'] = True\n        raise ValueError('预期被抑制')\n    assert state['entered'] is True\n    assert state['after'] is True, '白名单内的异常应被抑制'\n\n    try:\n        with suppress_if(ValueError):\n            raise KeyError('漏网')\n    except KeyError:\n        pass\n    else:\n        raise AssertionError('白名单外的异常必须继续传播')\n\n    try:\n        with Timer('boom') as boom:\n            raise RuntimeError('x')\n    except RuntimeError:\n        pass\n    assert boom.error_type == 'RuntimeError'\n    assert boom.elapsed > 0\n\n    seen = []\n\n    class Probe:\n        def __enter__(self):\n            seen.append('enter')\n            raise RuntimeError('进入即失败')\n\n        def __exit__(self, exc_type, exc, tb):\n            seen.append('exit')\n            return False\n\n    try:\n        with Probe():\n            seen.append('body')\n    except RuntimeError:\n        pass\n    assert seen == ['enter'], '__enter__ 抛异常时 __exit__ 不应被调用'\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "Timer 在块内抛异常时是否仍然记录了耗时与异常类型",
          "suppress_if 是否只抑制白名单类型，白名单外的异常确实抛到了外层",
          "能否用计数器证明 __enter__ 失败时 __exit__ 没有被调用",
          "是否理解了返回 False 与返回 None 在抑制语义上等价"
        ],
        "hints": [
          "把 __exit__ 的三个参数当成判定依据：类型为 None 说明块体正常结束",
          "白名单判断用 issubclass，这样传入父类异常也能匹配子类实例"
        ]
      }
    ]
  },
  "04-02-04": {
    "concept": {
      "oneLine": "把中缀符号翻译成方法调用，让自定义类型借用内置类型的语法习惯",
      "points": [
        "a + b 先找左操作数类型的 __add__，返回 NotImplemented 才轮到右操作数的 __radd__，都没有则抛 TypeError",
        "__len__ 必须返回非负整数，返回负数抛 ValueError；没有 __bool__ 时真值判断会回退到 __len__",
        "__getitem__ 要同时处理整数与切片，越界必须抛 IndexError，否则旧式序列协议的遍历会当场中断",
        "返回 NotImplemented 是让路给解释器继续尝试，抛 NotImplementedError 是把退路直接掐断，两者语义相反"
      ],
      "terms": [
        {
          "name": "运算符协议",
          "def": "把 + - * [] len 等语法映射到类型上固定名字的方法调用"
        },
        {
          "name": "反射方法",
          "def": "形如 __radd__ 的右操作数版本，在左侧返回 NotImplemented 时被尝试"
        },
        {
          "name": "NotImplemented",
          "def": "表示本类型不处理该运算的单例哨兵，交回解释器继续寻找实现"
        },
        {
          "name": "序列协议",
          "def": "由 __len__ 与 __getitem__ 组成的下标访问能力，切片与负索引由实现者负责"
        }
      ]
    },
    "principle": {
      "body": "运算符重载是一张固定映射表。a + b 变成 type(a).__add__(a, b)；若返回 NotImplemented 哨兵，解释器改试 type(b).__radd__(b, a)；两边都无可用实现才抛 TypeError。Python 3 多一条优先规则：右操作数类型是左操作数类型的子类且覆盖了反射方法时，反射方法先被调用，因此子类能覆盖父类的运算语义。\n\n容易混淆的是两个相近名字。NotImplemented 是单例对象，作用是让路；NotImplementedError 是异常，抛出去就中断，等于把反射回退堵死。返回 None 同样致命：解释器认为运算成功、结果就是 None，随后在使用处才炸。\n\n下标另有一套约定。__len__ 必须返回非负整数：负数抛 ValueError，其它类型抛 TypeError。__getitem__ 收到的不只是整数，切片进来时是 slice 对象，实现者要自己决定返回什么——朴素做法把 slice 原样转给内部序列，切片就返回 list；讲究做法识别 slice 分支并包装回同类对象。越界必须抛 IndexError，因为旧式序列协议的遍历靠它判断结尾，换成 KeyError 会让 for 第一轮就崩。\n\n设计动因是语法层可组合性：支持 + 就能进 sum、进排序；代价是符号含义被实现者重新定义，读代码不能只看符号还要看类型。失效边界可验证：__iadd__ 返回 None 会让 x += y 把名字绑成 None；返回 NotImplemented 且无反射实现时，TypeError 的措辞会列出双方类型。",
      "source": null,
      "pitfalls": [
        "在 __add__ 里抛 NotImplementedError 而不是返回 NotImplemented，跨类型运算全变成硬错误，反射回退彻底失效",
        "__getitem__ 只处理整数，切片进来时原样转给内部容器，结果返回了 list，调用方以为拿到同类型对象",
        "越界时抛 KeyError 或返回 None，旧式序列协议的遍历收不到终止信号，for 在第一轮就中断",
        "__iadd__ 忘了 return self，x += y 之后名字被绑成 None，后续所有操作在 None 上炸"
      ]
    },
    "objective": [
      {
        "id": "04-02-04-o1",
        "q": "__add__ 里应该返回 NotImplemented 还是抛 NotImplementedError，两者的区别是什么？",
        "options": [
          "返回 NotImplemented 让解释器去尝试右操作数的反射方法，抛异常则把这条退路直接掐断",
          "两者等价，只是返回哨兵比抛异常少创建一个对象",
          "NotImplemented 是布尔假值，返回它就相当于告诉解释器运算失败",
          "NotImplementedError 用于抽象方法，运算符路径也必须抛它才会触发回退"
        ],
        "answer": 0,
        "explain": "B 把让路的哨兵与报错的异常当成同一件事，前者是控制流信号，后者立刻中断；C 把它当布尔值用，条件判断里的真假与运算符回退无关；D 混淆了抽象方法约定与运算符回退规则。A 才说清了两者分工。",
        "tag": "concept"
      },
      {
        "id": "04-02-04-o2",
        "q": "执行 1 + MyInt(2)，其中 MyInt 继承 int 并覆盖了 __radd__。实际调用顺序是什么？",
        "options": [
          "先调 int.__add__，失败后才轮到 MyInt.__radd__",
          "两者都不调，左操作数是内置类型时运算符不会跨类型回退",
          "先调 MyInt.__radd__，因为右操作数类型是左操作数类型的子类且覆盖了反射方法",
          "调 MyInt.__add__，因为右操作数在运算中总被优先处理"
        ],
        "answer": 2,
        "explain": "A 用先左后右失败再退来描述普通情况，忽略了子类覆盖反射方法时的优先规则；B 否认了跨类型回退，而那正是 __radd__ 存在的理由；D 把反射方法写成 __add__，方向错位。C 描述的才是子类优先这条规则。",
        "tag": "principle"
      },
      {
        "id": "04-02-04-o3",
        "q": "自定义容器实现了 __len__ 与 __getitem__，但越界时抛的是 KeyError 而不是 IndexError。用 for 遍历它会怎样？",
        "options": [
          "正常遍历，for 会把任何异常都当成结束信号处理",
          "首轮就抛 KeyError，旧式序列协议只认 IndexError 作为终止信号",
          "遍历能跑完，只是元素顺序会被打乱",
          "遍历正常，只是 len() 会返回 0"
        ],
        "answer": 1,
        "explain": "A 把 for 的容错想得太宽，它只把 IndexError 与 StopIteration 这类没有更多信号的异常当作结尾；C 与 D 都假设遍历能跑完，而第一轮取值就越界报错。B 才对：旧式协议靠 IndexError 判断结尾，换成 KeyError 就变成真错误。",
        "tag": "pitfall"
      },
      {
        "id": "04-02-04-o4",
        "q": "下面代码的输出是什么？\nclass Bag:\n    def __init__(self, items):\n        self.items = list(items)\n    def __len__(self):\n        return len(self.items)\n    def __getitem__(self, index):\n        return self.items[index]\n    def __add__(self, other):\n        return Bag(self.items + other.items)\n\nb = Bag([1, 2]) + Bag([3])\nprint(len(b), b[0], b[-1], b[1:])",
        "options": [
          "3 1 3 一个 Bag 实例",
          "3 1 2 一个列表",
          "3 1 3 一个元组",
          "3 1 3 一个列表"
        ],
        "answer": 3,
        "explain": "A 假设切片会自动包装回 Bag，而 __getitem__ 只是把 slice 原样转给内部 list；B 把负索引算错，list 下标 -1 取最后一个元素也就是 3；C 把切片结果当成元组，list 切片仍是 list。D 与逐行执行一致。",
        "tag": "practice"
      },
      {
        "id": "04-02-04-o5",
        "q": "要让自定义的只读时间序列支持 len、下标、切片、for 遍历与 in 判断，且百万级数据下 in 要够快，最合适的组合是？",
        "options": [
          "只实现 __getitem__，其余能力全部由旧式序列协议自动获得",
          "实现 __len__ 与 __getitem__，切片返回同类型，in 交给默认的迭代扫描",
          "实现 __len__、__getitem__（切片返回同类型）、__iter__，并为有序数据补上二分查找的 __contains__",
          "实现 __iter__ 与 __contains__，下标访问用 __getattr__ 转发给内部列表"
        ],
        "answer": 2,
        "explain": "A 与 B 都让 in 走默认线性扫描，数据量大时每次判断都要走完整条序列；D 用 __getattr__ 转发下标会绕开切片与越界的显式处理，出错信息也退化成属性错误。C 把三件事分开：序列能力用长度与下标给出，遍历用独立迭代器，in 用二分降复杂度。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "04-02-04-s1",
        "task": "实现只读的 TimeSeries 类，支持 len、整数与负下标、越界抛 IndexError、切片返回同类型对象、迭代，以及基于二分的 __contains__；再实现 __add__ 拼接两条序列并拒绝异类相加。",
        "scaffold": "from bisect import bisect_left\n\n\nclass TimeSeries:\n    def __init__(self, values):\n        self._values = tuple(values)\n\n    def __len__(self):\n        pass\n\n    def __getitem__(self, index):\n        pass\n\n    def __iter__(self):\n        pass\n\n    def __contains__(self, value):\n        pass\n\n    def __add__(self, other):\n        pass\n\n\nif __name__ == '__main__':\n    print(len(TimeSeries([1, 2, 3])))",
        "solution": "from bisect import bisect_left\n\n\nclass TimeSeries:\n    \"\"\"只读数值序列：构造时按值排序，因此成员判断可用二分。\"\"\"\n\n    def __init__(self, values):\n        self._values = tuple(sorted(values))\n\n    def __len__(self):\n        return len(self._values)\n\n    def __getitem__(self, index):\n        if isinstance(index, slice):\n            return TimeSeries(self._values[index])\n        try:\n            return self._values[index]\n        except IndexError as exc:\n            raise IndexError(f'下标 {index} 越界，长度为 {len(self)}') from exc\n\n    def __iter__(self):\n        return iter(self._values)\n\n    def __contains__(self, value):\n        position = bisect_left(self._values, value)\n        return position \u003c len(self._values) and self._values[position] == value\n\n    def __add__(self, other):\n        if not isinstance(other, TimeSeries):\n            return NotImplemented\n        return TimeSeries(self._values + other._values)\n\n    def __repr__(self):\n        return f'TimeSeries({list(self._values)!r})'\n\n\ndef main():\n    series = TimeSeries([4, 1, 3])\n    assert len(series) == 3\n    assert list(series) == [1, 3, 4], '构造时应按值排好序'\n    assert series[0] == 1 and series[-1] == 4\n\n    part = series[1:]\n    assert isinstance(part, TimeSeries), '切片应返回同类型对象'\n    assert list(part) == [3, 4]\n\n    try:\n        series[9]\n    except IndexError as exc:\n        assert '越界' in str(exc)\n    else:\n        raise AssertionError('越界必须抛 IndexError')\n\n    assert 3 in series\n    assert 2 not in series\n    assert 99 not in series\n\n    joined = series + TimeSeries([5, 2])\n    assert isinstance(joined, TimeSeries)\n    assert list(joined) == [1, 2, 3, 4, 5]\n\n    try:\n        series + [1]\n    except TypeError:\n        pass\n    else:\n        raise AssertionError('异类相加必须抛 TypeError')\n\n    empty = TimeSeries([])\n    assert len(empty) == 0 and 1 not in empty\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "切片是否返回 TimeSeries 而不是裸 list，且内容与下标一致",
          "越界是否抛 IndexError 并带上可读信息，而不是让底层异常直接冒出来",
          "in 是否真的走二分，而不是退化成从头遍历",
          "异类相加是否因返回 NotImplemented 而得到 TypeError"
        ],
        "hints": [
          "先判断 index 是不是 slice，两条分支分开处理，别指望内部容器替你包装",
          "二分要求序列有序，所以排序应该发生在构造阶段，而不是在 __contains__ 里临时排"
        ]
      }
    ]
  },
  "04-02-05": {
    "concept": {
      "oneLine": "成员判断先问容器自己的专用方法，问不到才退化成从头扫一遍",
      "points": [
        "x in obj 的查找顺序是 __contains__ 优先，其次 __iter__ 逐个比较，最后才是旧式下标协议",
        "__contains__ 的返回值按真假判定，所以返回 None 或 0 会导致永远判不在，属于静默错误",
        "字符串的 in 是子串匹配而不是元素匹配，'ab' in 'abc' 为真但 'ab' 不是其中的元素",
        "缺少 __contains__ 时，in 会真的消费迭代器，对一次性对象判断成员会顺带吃掉前面的元素"
      ],
      "terms": [
        {
          "name": "__contains__",
          "def": "专用于成员判断的协议方法，接收待查值并返回真假结果"
        },
        {
          "name": "协议退化",
          "def": "专用方法缺失时改用迭代或下标逐个比较，复杂度从常数升到线性"
        },
        {
          "name": "子串匹配",
          "def": "字符串成员判断的语义，检查一段连续字符是否出现在目标串中"
        },
        {
          "name": "短路",
          "def": "一旦命中就停止继续比较，因此 in 在命中位置靠前时更快"
        }
      ]
    },
    "principle": {
      "body": "成员判断的价值在于容器可能知道更快的答案。set 靠哈希定位，有序序列靠二分，dict 查键是常数级；迭代退化只能从头比，命中越靠后越慢，未命中必然走完全部。协议顺序正为此服务：先看类型上有没有 __contains__，有就调用并把返回值真假当结论；没有才退到迭代，逐个用相等比较；连迭代都没有，最后才用旧式下标协议从 0 递增取值。\n\n两个细节容易漏。第一，返回值按真假判定，不要求严格布尔：返回 None、0、空容器都算假，in 永远给否；返回非空对象算真。这种错误不报异常，只让判断整体反向。第二，迭代路径会真的消耗迭代器：对生成器做 in 判断，命中之前的元素全被取走，之后再想完整遍历就少了一段。\n\n设计上为什么专用方法优先？因为能不能更快只有实现者知道。语言无法推断你的结构是否有序、是否建了索引，把这个判断交出去就把优化权下放给类型作者，同时保证没写这个方法时语义仍正确——退化成线性扫描只是慢，不会错。\n\n边界可验证。加了 __contains__ 后 in 不再触发 __iter__，计数器能观察到次数为 0。字符串的成员判断是子串匹配，当成字符序列推理会得出错结论。dict 的 in 查键不查值。缺 __contains__ 时 in 与 any(x == item for item in obj) 等价，包括消费一次性迭代器这个副作用。工程判断很简单：容器一大就把 __contains__ 补上。",
      "source": null,
      "pitfalls": [
        "容器只实现 __iter__ 就在百万级数据上频繁用 in，每次判断都变成全量线性扫描，接口延迟随数据量线性上涨",
        "__contains__ 忘了写 return，函数隐式返回 None 被判为假，成员判断恒为不在，业务逻辑整体反向而毫无异常",
        "对一次性迭代器用 in 判断某个值是否存在，判断过程吃掉了前面的元素，后续遍历少了开头一段",
        "把字符串当字符序列推理 in 的结果，忽略了它实现的是子串匹配，边界判断写错"
      ]
    },
    "objective": [
      {
        "id": "04-02-05-o1",
        "q": "对字符串执行 'ab' in 'xaby'，与把字符串当元素序列逐个比较，两者结果有何不同？",
        "options": [
          "两者都按元素比较，'ab' 不是单个字符，所以结果都是 False",
          "字符串的 in 也走迭代，逐个字符与 'ab' 比，返回 True 只是巧合",
          "字符串的 in 是子串匹配，返回 True；若按元素序列比较则是 False",
          "字符串的 in 会把 'ab' 拆成字符，只要有一个字符匹配就返回 True"
        ],
        "answer": 2,
        "explain": "A 与 B 都把字符串的成员判断当成逐元素比较，而它实现的是子串查找；D 编造了拆开任一字符命中的规则，那会让 'zab' in 'xaby' 也成立。C 才说清了子串匹配与元素匹配的差别。",
        "tag": "concept"
      },
      {
        "id": "04-02-05-o2",
        "q": "执行 x in obj 时，解释器按什么顺序决定用哪种方式判断成员关系？",
        "options": [
          "先找 __contains__，没有才退到 __iter__ 逐个比较，再没有才用旧式下标协议",
          "总是先迭代一遍所有元素，把结果缓存起来再决定返回什么",
          "先比较 len() 是否大于 0，再拿 == 与第一个元素比一次",
          "优先调用 __getitem__，因为它能按索引直接定位到目标"
        ],
        "answer": 0,
        "explain": "B 把惰性协议当成会预取缓存的实现，in 不会为一次判断遍历全部再缓存；C 只用首元素比较，连基本的成员语义都不成立；D 把下标协议放到最前，实际它只是最后的兜底。A 才是完整的查找链。",
        "tag": "principle"
      },
      {
        "id": "04-02-05-o3",
        "q": "一个保存百万条记录的容器只实现了 __iter__，代码里频繁用 in 判断成员是否存在。问题出在哪？",
        "options": [
          "语法上不允许，定义了 __iter__ 就必须同时定义 __contains__",
          "in 会抛 TypeError，因为没有可用的成员判断方法",
          "in 只比较第一个元素，命中率偏低导致结果不可靠",
          "每次 in 都退化成线性迭代，百万级数据上单次判断就是百万次比较"
        ],
        "answer": 3,
        "explain": "A 站不住，__contains__ 完全可选，缺了只是退化而不会报错；B 把退化当成失败，迭代路径能让语句跑通；C 把线性扫描说成只看首元素，低估了代价。D 描述的是真实后果：缺专用方法就失去用索引结构加速的机会。",
        "tag": "pitfall"
      },
      {
        "id": "04-02-05-o4",
        "q": "下面代码两段打印分别是什么？\nclass WithContains:\n    def __init__(self, data):\n        self.data = data\n        self.calls = 0\n    def __iter__(self):\n        self.calls += 1\n        return iter(self.data)\n    def __contains__(self, value):\n        return value in self.data\n\n\nclass IterOnly:\n    def __init__(self, data):\n        self.data = data\n        self.calls = 0\n    def __iter__(self):\n        self.calls += 1\n        return iter(self.data)\n\na = WithContains([1, 2, 3])\nb = IterOnly([1, 2, 3])\nprint(2 in a, a.calls)\nprint(2 in b, b.calls)",
        "options": [
          "True 1 与 True 1，两条路径都会走 __iter__",
          "True 0 与 True 1，有 __contains__ 时不经过迭代",
          "True 0 与 True 0，解释器会自动为 IterOnly 合成 __contains__",
          "True 0 与 False 1，缺 __contains__ 时 in 恒为假"
        ],
        "answer": 1,
        "explain": "A 以为 in 一定要经过迭代，忽略了 __contains__ 的优先权；C 编造了自动合成，缺方法时走的是迭代而不是补一个实现；D 把没有专用方法当成判假，实际迭代路径仍给出正确答案。B 与打点计数一致。",
        "tag": "practice"
      },
      {
        "id": "04-02-05-o5",
        "q": "一个有序的只读数值容器要在百万级数据上支持高频 in 判断，同时保留 for 遍历与下标访问。最合适的做法是？",
        "options": [
          "实现 __contains__ 用二分查找，并保留 __iter__ 与 __getitem__ 供遍历和索引使用",
          "只实现 __iter__，让 in 走迭代，代码更少也更统一",
          "只实现 __getitem__，靠旧式序列协议同时满足 in 与遍历",
          "实现 __contains__ 但内部仍遍历全部元素，保持与其它路径一致的语义"
        ],
        "answer": 0,
        "explain": "B 与 C 都把成员判断交给线性扫描，百万级数据上每次判断都要走完整条序列；D 虽然加了方法外壳，内部仍是全遍历，复杂度没有任何改善。A 才用上有序这个前提，把判断降到对数级。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "04-02-05-s1",
        "task": "实现 RecordSet 容器：内部用集合维护成员以支持常数级 in，同时按插入顺序支持遍历与下标；再用迭代计数器验证 in 不会触发 __iter__，并覆盖重复添加与越界两条边界。",
        "scaffold": "class RecordSet:\n    def __init__(self, records=()):\n        self._order = []\n        self._index = set()\n        self.iter_count = 0\n\n    def add(self, record):\n        pass\n\n    def __contains__(self, record):\n        pass\n\n    def __iter__(self):\n        pass\n\n    def __len__(self):\n        pass\n\n    def __getitem__(self, index):\n        pass\n\n\nif __name__ == '__main__':\n    print(len(RecordSet(['a', 'b'])))",
        "solution": "class RecordSet:\n    \"\"\"按插入顺序保存不重复记录；in 走集合，不做线性扫描。\"\"\"\n\n    def __init__(self, records=()):\n        self._order = []\n        self._index = set()\n        self.iter_count = 0\n        for record in records:\n            self.add(record)\n\n    def add(self, record):\n        if record in self._index:\n            return False\n        self._index.add(record)\n        self._order.append(record)\n        return True\n\n    def __contains__(self, record):\n        return record in self._index\n\n    def __iter__(self):\n        self.iter_count += 1\n        return iter(self._order)\n\n    def __len__(self):\n        return len(self._order)\n\n    def __getitem__(self, index):\n        return self._order[index]\n\n    def __repr__(self):\n        return f'RecordSet({self._order!r})'\n\n\ndef main():\n    records = RecordSet(['a', 'b', 'a', 'c'])\n    assert len(records) == 3, '重复记录只保留一份'\n    assert list(records) == ['a', 'b', 'c'], '遍历保持插入顺序'\n\n    records.iter_count = 0\n    assert 'b' in records\n    assert records.iter_count == 0, 'in 不应触发 __iter__'\n    assert 'z' not in records\n    assert records.iter_count == 0\n\n    assert records[0] == 'a' and records[-1] == 'c'\n\n    try:\n        records[9]\n    except IndexError:\n        pass\n    else:\n        raise AssertionError('越界必须抛 IndexError')\n\n    assert records.add('d') is True\n    assert records.add('d') is False\n    assert list(records) == ['a', 'b', 'c', 'd']\n\n    joined = RecordSet(list(records) + ['e'])\n    assert 'e' in joined and len(joined) == 5\n    assert 'a' in joined and 'zz' not in joined\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否用 iter_count 证明 in 走的是 __contains__ 而不是迭代",
          "重复添加是否返回 False 且不改变顺序与长度",
          "下标访问是否保持插入顺序，负索引与越界行为是否符合预期",
          "能否说清为什么 membership 与遍历要分开处理"
        ],
        "hints": [
          "把顺序列表与成员集合当成两个索引结构，写入时同步维护，读时各取所需",
          "验证优先顺序的办法是打点：在 __iter__ 里计数，再执行一次 in"
        ]
      }
    ]
  },
  "04-02-06": {
    "concept": {
      "oneLine": "实例挂上调用槽位就能像函数那样被调用，状态从此有地方存",
      "points": [
        "obj(...) 会调用类型上的 __call__，特殊方法查找绕过实例字典，所以在实例上临时赋值不生效",
        "callable() 检查的是类型有没有调用槽位，判的是能否被调用而不是它是不是函数",
        "与闭包相比，__call__ 把状态放成显式属性，可检查、可继承、可序列化，代价是多一个类",
        "lambda 没有可导入的限定名，跨进程传递时序列化失败，用类实例能绕开这个限制"
      ],
      "terms": [
        {
          "name": "__call__",
          "def": "类型上的调用协议方法，让实例支持 obj(...) 语法并携带自身状态"
        },
        {
          "name": "可调用对象",
          "def": "类型实现了调用槽位的实例，函数、类、方法以及这类实例都算"
        },
        {
          "name": "特殊方法查找",
          "def": "解释器在类型而非实例上查找双下划线方法，因此实例属性无法覆盖"
        },
        {
          "name": "可序列化状态",
          "def": "状态是普通属性且类可被导入时，才能被序列化后跨进程搬运"
        }
      ]
    },
    "principle": {
      "body": "函数在 Python 里不是语法结构，而是协议。调用表达式 obj(...) 的实质是取 type(obj) 上的调用槽位并执行它，函数只是恰好实现了这个槽位的最常见类型。所以任何类只要定义 __call__，实例就能出现在回调位置、能被 map 消费、能当排序 key。\n\n一条容易踩的规则：特殊方法在类型上查找，不经过实例字典。给实例写 obj.__call__ = 某个函数，再执行 obj()，走的仍是类上那个方法。这保证协议行为一致，也解释了为什么不能在运行时给单个对象换掉协议方法——要让某个实例行为不同，应该在状态上区分。\n\n与闭包相比，差别在状态放哪里。闭包把变量装在单元格里，外部看不见也改不了，调试时只能看到一串单元格；类实例把状态放成属性，能在日志里打印、能断言、能被继承、能随对象一起序列化。代价是多写一个类。闭包胜在轻量：一次性逻辑、不打算复用状态时，写 lambda 比造类短。\n\n序列化是最硬的边界。lambda 的限定名带着尖括号，序列化时按名字回查模块属性必然失败，跨进程传递回调直接报错；类实例只要定义在模块顶层、状态字段可序列化，就能整体搬过去。可验证结论：定义 __call__ 后 callable(实例) 为 True；实例上赋 __call__ 不影响 obj() 行为；类实例序列化再反序列化，累计状态完整保留。",
      "source": null,
      "pitfalls": [
        "想给单个实例换掉调用行为，直接在实例上赋 __call__，结果完全不生效，排查半天才发现查找走的是类型",
        "用 lambda 保存累积状态，之后要把回调交给多进程或写进缓存，序列化阶段直接失败",
        "在 __call__ 内部调用 self(...) 想复用逻辑，触发无限递归，栈溢出时错误信息毫无指向性",
        "把有状态的可调用对象当无状态函数到处共享，多个调用方互相污染计数，结果随调用顺序变化"
      ]
    },
    "objective": [
      {
        "id": "04-02-06-o1",
        "q": "一个类实现了 __call__，它的实例与普通函数最本质的差别是什么？",
        "options": [
          "实例不能接收关键字参数，只有函数支持按名传参",
          "实例把调用所需的状态存在自己身上，可被检查、继承与序列化",
          "实例的调用不创建新的栈帧，因此完全没有调用开销",
          "实例只能被调用一次，之后会自动失效并拒绝再次调用"
        ],
        "answer": 1,
        "explain": "A 说错了，__call__ 的签名与普通函数一样支持关键字参数；C 声称不建栈帧，任何调用都要建帧，省下的只是语法层一点开销；D 编造了失效机制，可调用对象可以反复调用。B 才是关键：状态从隐式单元格变成显式属性。",
        "tag": "concept"
      },
      {
        "id": "04-02-06-o2",
        "q": "给一个实例动态赋值 obj.__call__ = 某个函数，然后执行 obj()，会发生什么？",
        "options": [
          "返回新函数的结果，实例属性优先于类方法",
          "抛 AttributeError，实例不允许赋值 __call__ 这个名字",
          "抛 RecursionError，因为调用被重定向回对象自身",
          "仍然调用类上定义的 __call__，实例上那份被忽略"
        ],
        "answer": 3,
        "explain": "A 把普通属性查找规则套到特殊方法上，而特殊方法绕过实例字典直接在类型上找；B 想多了，赋值本身合法只是不生效；C 把不生效误解成递归。D 才对，这也解释了为什么不能在实例上临时换掉协议方法。",
        "tag": "principle"
      },
      {
        "id": "04-02-06-o3",
        "q": "用 lambda 的闭包累积计数，之后要把这个回调交给多进程任务队列。会遇到什么问题？",
        "options": [
          "lambda 无法携带状态，计数永远是 0",
          "闭包里的变量在每次调用时都会被重置成初值",
          "lambda 无法被序列化，跨进程传递时直接抛序列化错误",
          "多进程框架会自动把 lambda 改写成普通函数"
        ],
        "answer": 2,
        "explain": "A 与 B 都低估了闭包，它确实能跨调用保留状态，问题不在状态而在传递；D 编造了自动改写，序列化层不会做这种翻译。C 才是真实障碍：lambda 没有可导入的限定名，序列化时按名字查不到它，换成模块顶层的类实例即可。",
        "tag": "pitfall"
      },
      {
        "id": "04-02-06-o4",
        "q": "下面代码两段打印分别是什么？\nclass Counter:\n    def __init__(self):\n        self.calls = 0\n    def __call__(self, step=1):\n        self.calls += step\n        return self.calls\n\nc = Counter()\nfirst = c()\nsecond = c(2)\nc.calls = 100\nthird = c()\nprint(first, second, third)\nprint(c.calls)",
        "options": [
          "1 3 101 然后 101",
          "1 3 3 然后 3",
          "1 3 3 然后 100",
          "1 2 101 然后 101"
        ],
        "answer": 0,
        "explain": "B 与 C 都把计数当成只由调用次数决定，忽略了它就是一个普通实例属性，外部可以直接改写；D 算错第二次调用，step 为 2 让计数从 1 跳到 3。A 才对：状态存在属性上，改了就影响下一次调用。",
        "tag": "practice"
      },
      {
        "id": "04-02-06-o5",
        "q": "需要一个能被多个进程共享调用的回调，回调要保留上次处理到的位置，并且能在日志里看到当前状态。最合适的方案是？",
        "options": [
          "用 lambda 捕获一个列表当累加器，写起来最短",
          "用 partial 固化起始位置，逻辑写在调用处",
          "用全局变量保存位置，函数只负责计算",
          "用模块顶层的类实现 __call__，把位置存成实例属性"
        ],
        "answer": 3,
        "explain": "A 的 lambda 没有可导入的限定名，跨进程传递时序列化失败；B 的 partial 只能固化参数，无法承载跨调用的可变状态；C 用全局变量在子进程里各有一份副本，看着共享实际互不可见。D 才对：属性可读可查，类可被导入，序列化时状态一起走。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "04-02-06-s1",
        "task": "实现可调用对象 Accumulator，调用时累加数值并记录次数，另提供 reset；用序列化往返验证状态被完整保留，再用断言证明 lambda 在序列化这一关上失败。",
        "scaffold": "import pickle\n\n\nclass Accumulator:\n    def __init__(self, start=0):\n        self.total = start\n        self.calls = 0\n\n    def __call__(self, value):\n        pass\n\n    def reset(self):\n        pass\n\n\ndef roundtrip(obj):\n    pass\n\n\nif __name__ == '__main__':\n    acc = Accumulator(10)\n    print(acc(5))",
        "solution": "import pickle\n\n\nclass Accumulator:\n    \"\"\"带状态的可调用对象：状态在实例上，因此可被检查与序列化。\"\"\"\n\n    def __init__(self, start=0):\n        self.total = start\n        self.calls = 0\n\n    def __call__(self, value):\n        self.total += value\n        self.calls += 1\n        return self.total\n\n    def reset(self):\n        self.total = 0\n        self.calls = 0\n\n    def __repr__(self):\n        return f'Accumulator(total={self.total}, calls={self.calls})'\n\n\ndef roundtrip(obj):\n    \"\"\"序列化再反序列化，验证状态是否被完整带过去。\"\"\"\n    return pickle.loads(pickle.dumps(obj))\n\n\ndef main():\n    acc = Accumulator(10)\n    assert acc(5) == 15\n    assert acc(5) == 20\n    assert acc.calls == 2\n\n    restored = roundtrip(acc)\n    assert restored.total == 20 and restored.calls == 2\n    assert restored(1) == 21, '反序列化后状态应继续累积'\n    assert acc.total == 20, '原对象不受反序列化副本影响'\n\n    acc.reset()\n    assert acc.total == 0 and acc.calls == 0\n    assert acc(3) == 3\n\n    try:\n        pickle.dumps(lambda value: value)\n    except (pickle.PicklingError, AttributeError):\n        pass\n    else:\n        raise AssertionError('lambda 不应能通过序列化')\n\n    callables = [Accumulator(), roundtrip(Accumulator(1))]\n    assert all(callable(item) for item in callables)\n    assert sorted(roundtrip(item).total for item in callables) == [0, 1]\n    assert callable(Accumulator), '类本身也是可调用的'\n\n    swapped = Accumulator()\n    swapped.__call__ = lambda value: 999\n    assert swapped(1) == 1, '实例上的赋值不会改变调用协议'\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "序列化往返后 total 与 calls 是否与原来一致，且副本可继续累积",
          "reset 是否把两个状态同时清零，而不是只清一个",
          "能否解释实例上赋 __call__ 为何不生效，并用断言固定这个结论",
          "lambda 序列化失败是否被捕获，而不是让异常冒到外面中断脚本"
        ],
        "hints": [
          "先想清楚状态该放哪：要能被外部读到、能跨进程搬运，就只能放成实例属性",
          "验证协议查找规则最省事的办法，就是在实例上赋值后立刻调用一次看结果"
        ]
      }
    ]
  },
  "04-03-01": {
    "concept": {
      "oneLine": "C3 把继承图压成一条没有重复的线性序，属性查找沿着它一路向右",
      "points": [
        "MRO 在类创建时算好并存进 __mro__ 元组，实例的属性查找就按这个元组的顺序逐项尝试",
        "C3 的合并规则是：子类排在父类之前，每个父类的相对顺序不被重排，出现矛盾就拒绝建类",
        "super() 不带参数时靠编译器注入的 __class__ 单元格定位，语义是「在 MRO 里从我后面继续找」",
        "菱形继承里每一层都用 super 接力，共同祖先的方法只执行一次；任何一层手写 Parent.method(self) 就会破功",
        "super 调的是 MRO 上的下一个类而不是「父类」，同一份代码在不同子类里可能落到完全不同的实现"
      ],
      "terms": [
        {
          "name": "MRO",
          "def": "方法解析顺序，一个类在创建时由 C3 算出的、去重后的线性父类序列"
        },
        {
          "name": "C3 线性化",
          "def": "合并各父类的 MRO 与本类直接父类列表，保持局部优先序且不破坏任一父类的相对次序"
        },
        {
          "name": "协作式继承",
          "def": "每一层只完成自己那段逻辑并调用 super()，把剩下的工作交给 MRO 上的下一项"
        },
        {
          "name": "__class__ 单元格",
          "def": "编译器为含 super() 的方法隐式引入的闭包变量，零参 super 靠它确定起始类"
        }
      ]
    },
    "principle": {
      "body": "CPython 在类对象创建时就把 MRO 固化进 __mro__ 元组，此后属性查找只沿它扫一遍。算法是 C3：把本类直接父类列表与各父类的 MRO 依次合并，每轮挑一个不在任何待合并序列尾部出现的头元素移出，直到清空；挑不出来说明继承图矛盾，建类当场抛 TypeError。\n\n查找路径因此确定：拿到实例先看类型，沿 __mro__ 逐项检查每个类的 __dict__，首个命中即返回。super() 是记录起始类与实例的代理对象，访问属性时从 MRO 中起始类之后继续扫，不是「父类」。零参形式依赖编译器注入的 __class__ 闭包单元格，只能用于类体内的方法，搬到模块级函数会抛 RuntimeError。\n\n这套设计换掉了更早的深度优先、从左到右遍历。DFS 在菱形上会两次走到共同祖先，也无法保证子类方法先于父类这条单调性被各条路径一致遵守。C3 用更强约束换来三件事：每个类只出现一次、子类永远在父类之前、各父类的相对顺序不被重排。代价是表达力收窄，X(A, B) 与 Y(B, A) 同时出现在继承图里必然有一个顺序要放弃，冲突以 TypeError 在建类阶段暴露。\n\n菱形去重靠接力而非算法兜底。B、C 都写 super().__init__()，D 只调一次 super()，A 就只初始化一次；任何一层改成 A.__init__(self)，A 执行两次。可验证判据：菱形的 D 类算上 object 共 4 项 __mro__；三层各打一条 print，接力版本每条一次，手写版本基类两次。",
      "source": null,
      "pitfalls": [
        "在子类里手写 Parent.__init__(self) 而不是 super()，菱形结构下共同祖先被执行两次，状态被后者覆盖",
        "以为 super() 一定调用父类，多继承里它落到 MRO 上的无关类，初始化参数对不上直接 TypeError",
        "把零参 super() 复制到模块级函数或静态方法里，缺少 __class__ 单元格，运行时抛 RuntimeError",
        "靠调换基类的书写顺序来「修」继承问题，遇到真正的一致性问题只会得到 TypeError，冲突在继承图设计上"
      ]
    },
    "objective": [
      {
        "id": "04-03-01-o1",
        "q": "关于 super() 的实际语义，下列描述最准确的是哪一项？",
        "options": [
          "它返回父类的实例，供子类直接复用那份状态",
          "它在实例的 MRO 上，从起始类之后继续查找属性",
          "它等价于把当前类的所有父类按书写顺序逐个调用",
          "它只在单继承下有效，多继承时会退化成父类调用"
        ],
        "answer": 1,
        "explain": "A 把 super 当成父类实例，它返回的是绑定过的代理对象而不是实例；C 描述的正是深度优先逐个调用，恰是 C3 要避免的形态；D 说反了，多继承下 super 才是必需的接力工具。B 指出它在 MRO 上顺延查找，这才是准确语义。",
        "tag": "concept"
      },
      {
        "id": "04-03-01-o2",
        "q": "C3 线性化相比旧的深度优先遍历，额外保证了哪一条性质？",
        "options": [
          "子类在序列中总排在父类之前，且每个类只出现一次",
          "父类的方法总比子类的方法先被调用",
          "所有父类的属性会被复制合并到子类的字典里",
          "同名方法会按继承书写顺序全部执行一遍"
        ],
        "answer": 0,
        "explain": "B 把顺序说反了，子类覆盖父类正是继承的用途；C 混淆了查找与复制，MRO 只决定查找顺序，从不搬运属性；D 描述的是手动链式调用，与解析顺序无关。A 才是 C3 相对 DFS 的核心增益：去重加单调性。",
        "tag": "principle"
      },
      {
        "id": "04-03-01-o3",
        "q": "菱形继承里 A 是共同祖先，B、C 都继承 A，D 继承 B 和 C。若 D 的 __init__ 里依次写 B.__init__(self) 与 C.__init__(self)，而 B、C 各自调用 A.__init__(self)，执行 D() 后 A 的初始化情况是？",
        "options": [
          "A 的初始化执行一次，MRO 会自动去掉重复",
          "抛 TypeError，重复初始化不被允许",
          "A 的初始化执行两次，后一次覆盖前一次写入的状态",
          "A 的初始化一次也不执行，被 C3 直接跳过"
        ],
        "answer": 2,
        "explain": "A 把去重当成自动行为，去重来自 super 接力而不是算法本身；B 的 TypeError 只在继承图无法线性化时出现，这里四类顺序合法；D 方向相反，显式写出的调用一定会执行。C 才对：B、C 各调一次 A.__init__，后写者覆盖前者。",
        "tag": "pitfall"
      },
      {
        "id": "04-03-01-o4",
        "q": "下面代码打印出什么？\nclass A:\n    def hello(self):\n        return ['A']\n\nclass B(A):\n    def hello(self):\n        return ['B'] + super().hello()\n\nclass C(A):\n    def hello(self):\n        return ['C'] + super().hello()\n\nclass D(B, C):\n    def hello(self):\n        return ['D'] + super().hello()\n\nprint(D().hello())",
        "options": [
          "['D', 'B', 'A', 'C']",
          "['D', 'C', 'B', 'A']",
          "['D', 'A']",
          "['D', 'B', 'C', 'A']"
        ],
        "answer": 3,
        "explain": "A 在 B 之后直接跳回 A，忽略了 C3 把 C 排在 A 之前；B 把 C 与 B 的次序调换，违反子类先于父类；C 漏掉中间层，super 只顺延一位，不会跳过尚未执行的类。D 符合 D→B→C→A 的 MRO 顺序。",
        "tag": "practice"
      },
      {
        "id": "04-03-01-o5",
        "q": "一个基类已经规定「父类逻辑必须在子类逻辑之后执行」，现在要用多继承组合日志与缓存两段正交逻辑。下面哪种组织方式最稳？",
        "options": [
          "两个逻辑都写成继承该基类的子类，并各自显式调用 Base.__init__",
          "两个逻辑写成不继承基类的 Mixin，各自重写目标方法并调用 super()，由业务类决定组合",
          "业务类自己写全部逻辑，不引入任何额外类以规避顺序问题",
          "用装饰器包裹基类的方法，在装饰器里依次插入两段逻辑"
        ],
        "answer": 1,
        "explain": "A 让逻辑类显式调用 Base.__init__，菱形下基类初始化必然重复，且逻辑类被迫承担基类契约；C 把正交逻辑硬塞进业务类，两段功能都无法独立复用；D 用装饰器改写的是单个方法，组合顺序由包装层私自决定，绕开了 MRO。B 让 Mixin 只贡献方法、由 super 接力决定顺序。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "04-03-01-s1",
        "task": "用两种方式实现同一个菱形初始化：第一种每层都用 super 接力，第二种在 D 里显式调用 B、C 而 B、C 直接调 Base。记录每次初始化的轨迹，断言接力版本里共同基类只初始化一次、显式版本里被初始化两次且前一层痕迹被覆盖。",
        "scaffold": "class Base:\n    def __init__(self) -> None:\n        self.trace = ['Base']\n\n\nclass Left(Base):\n    def __init__(self) -> None:\n        # 用 super 接力，先调父层再补自己的痕迹\n        ...\n\n\nclass Right(Base):\n    def __init__(self) -> None:\n        ...\n\n\nclass Diamond(Left, Right):\n    def __init__(self) -> None:\n        ...\n\n\nclass BadLeft(Base):\n    def __init__(self) -> None:\n        ...\n\n\nclass BadRight(Base):\n    def __init__(self) -> None:\n        ...\n\n\nclass BadDiamond(BadLeft, BadRight):\n    def __init__(self) -> None:\n        ...\n",
        "solution": "CALLS = []\n\n\nclass Base:\n    def __init__(self) -> None:\n        # 类外可见的调用记录，赋值 trace 会掩盖重复执行\n        CALLS.append(type(self).__name__)\n        self.trace = ['Base']\n\n\nclass Left(Base):\n    def __init__(self) -> None:\n        super().__init__()\n        self.trace.append('Left')\n\n\nclass Right(Base):\n    def __init__(self) -> None:\n        super().__init__()\n        self.trace.append('Right')\n\n\nclass Diamond(Left, Right):\n    def __init__(self) -> None:\n        super().__init__()\n        self.trace.append('Diamond')\n\n\nclass BadLeft(Base):\n    def __init__(self) -> None:\n        Base.__init__(self)\n        self.trace.append('Left')\n\n\nclass BadRight(Base):\n    def __init__(self) -> None:\n        Base.__init__(self)\n        self.trace.append('Right')\n\n\nclass BadDiamond(BadLeft, BadRight):\n    def __init__(self) -> None:\n        BadLeft.__init__(self)\n        BadRight.__init__(self)\n        self.trace.append('BadDiamond')\n\n\ndef main() -> None:\n    CALLS.clear()\n    good = Diamond()\n    assert CALLS == ['Diamond'], CALLS\n    assert good.trace == ['Base', 'Right', 'Left', 'Diamond']\n    assert [cls.__name__ for cls in Diamond.__mro__] == [\n        'Diamond',\n        'Left',\n        'Right',\n        'Base',\n        'object',\n    ]\n\n    CALLS.clear()\n    bad = BadDiamond()\n    assert CALLS == ['BadDiamond', 'BadDiamond'], CALLS\n    assert bad.trace == ['Base', 'Right', 'BadDiamond']\n    assert 'Left' not in bad.trace\n\n    print('good:', good.trace)\n    print('bad :', bad.trace)\n    print('base calls:', len(CALLS))\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否说清接力版本里 Base 只执行一次的原因，并指出是哪一行调用完成接力",
          "Diamond 的轨迹是否恰好是 Base、Right、Left、Diamond 这个逆序压栈结果",
          "BadDiamond 的轨迹里 Left 是否缺席，能否解释它被 BadRight 里那次 Base.__init__ 重置掉了",
          "能否用 Diamond.__mro__ 的打印结果解释为什么 Right 先于 Left 执行"
        ],
        "hints": [
          "先把 super() 读成「MRO 上当前类的后一项」，而不是「父类」，再手推一次执行顺序",
          "想一想 self.trace = ['Base'] 是赋值而不是 append，重复执行会怎样影响已有痕迹"
        ]
      }
    ]
  },
  "04-03-02": {
    "concept": {
      "oneLine": "一条路查族谱，一条路查对象有没有那几件本事；前者靠继承，后者靠成员",
      "points": [
        "ABC 用继承建立名义子类型：不继承就过不了 isinstance，哪怕方法一个不差",
        "Protocol 用结构化子类型：方法名与签名对得上就算符合，完全不要求继承关系",
        "ABC 用 abstractmethod 把「没写完」提前到实例化时报错，Protocol 在运行期不做任何拦截",
        "runtime_checkable 只允许 isinstance 检查成员是否存在，不校验参数个数与返回类型",
        "ABC 可以用 register 把第三方类型挂成虚拟子类，只影响 isinstance 判定，不带去任何实现"
      ],
      "terms": [
        {
          "name": "抽象基类",
          "def": "用 abc.ABC 声明、含 abstractmethod 的类，抽象方法未实现完的子类无法实例化"
        },
        {
          "name": "结构化子类型",
          "def": "兼容性由成员集合决定而不看继承关系，Protocol 是它在类型系统里的表达"
        },
        {
          "name": "runtime_checkable",
          "def": "允许对 Protocol 使用 isinstance 的装饰器，只检查成员是否存在，不检查签名"
        },
        {
          "name": "虚拟子类",
          "def": "通过 register 挂进 ABC 的类型，isinstance 认它，但不会继承到任何实现"
        }
      ]
    },
    "principle": {
      "body": "名义与结构化的差别在判断依据：前者查族谱，后者查成员。ABC 走前者，类体里用 @abstractmethod 标记的方法被登记进 __abstractmethods__，ABCMeta 在实例化时读这个集合，非空就抛 TypeError，把还没写完的状态提前到构造那一刻。\n\nProtocol 走后者，主战场在静态检查期：检查器读它声明的方法签名，逐个比对传入类型的成员，签得上就算兼容。运行期的落差常被忽视：@runtime_checkable 只允许 isinstance，实现上是逐个查成员是否存在，方法收几个参数、返回什么类型一概不看。\n\n同时提供两套是因为代价不同。ABC 侵入性强：第三方类想被当成你的类型，必须改基类列表，或由你调 register 挂进族谱。Protocol 零侵入，适合描述框架只要求你会 read 和 close 这类外部契约。反过来 ABC 能携带实现，模板方法放得进去；Protocol 只能声明，不提供代码。\n\n边界很硬。runtime_checkable 的 Protocol 上 isinstance 不校验签名，参数列表完全不同的同名方法照样通过；Protocol 含数据成员时 issubclass 直接抛 TypeError，属性没法在类对象上验证；register 只影响 isinstance 判定，虚拟子类拿不到默认实现。可验证判据：不继承 ABC 的类哪怕方法齐全，isinstance 仍是 False；Protocol 下同名方法即可通过。",
      "source": null,
      "pitfalls": [
        "以为继承 ABC 就自动获得实现，抽象方法没写，实例化时才抛 TypeError，错误位置比预期晚很多",
        "给 Protocol 加上 runtime_checkable 后当成完整校验用，签名不匹配也判通过，错误推迟到调用那一刻",
        "对含数据成员的 runtime_checkable Protocol 调 issubclass，直接抛 TypeError，校验只能落到实例上",
        "用 register 注册虚拟子类后以为它会继承默认方法，实际只影响 isinstance，调用仍然 AttributeError"
      ]
    },
    "objective": [
      {
        "id": "04-03-02-o1",
        "q": "关于抽象基类与 Protocol 所描述的类型兼容性，下列哪条区分是正确的？",
        "options": [
          "ABC 看继承关系，Protocol 看成员是否齐备",
          "两者都要求显式继承，只是抽象方法的数量不同",
          "ABC 只看成员是否齐备，Protocol 要求显式继承",
          "两者都只在运行时检查，与静态类型检查无关"
        ],
        "answer": 0,
        "explain": "B 把 Protocol 也说成必须继承，与事实正好相反；C 把两者的判据对调，查族谱的是 ABC 那一方；D 忽略了 Protocol 的主要用途在静态检查期。A 才点出名义与结构化的分野。",
        "tag": "concept"
      },
      {
        "id": "04-03-02-o2",
        "q": "一个继承自 ABC 的子类没有实现父类的全部 abstractmethod，这个错误会在什么时候暴露？",
        "options": [
          "导入模块时立即抛 SyntaxError",
          "第一次调用那个未实现的方法时抛 AttributeError",
          "实例化子类时抛 TypeError，因为抽象方法集合非空",
          "永远不报错，未实现的方法被调用时返回 None"
        ],
        "answer": 2,
        "explain": "A 混淆了语法错误与语义检查，缺实现不是语法问题；B 把拦截点推到调用期，实际发生得更早；D 以为抽象方法有默认返回，它连函数体都没有。C 才对：ABCMeta 在构造之前就会读 __abstractmethods__ 并拒绝。",
        "tag": "principle"
      },
      {
        "id": "04-03-02-o3",
        "q": "给一个声明了 read(self, size) 与 close(self) 的 Protocol 加上 @runtime_checkable，再用 isinstance 检查传入对象。下列后果判断正确的是？",
        "options": [
          "isinstance 会连参数个数一起校验，签名不符就被拒绝",
          "isinstance 只检查成员是否存在，同名但参数不同的方法照样通过",
          "不继承该 Protocol 的对象无法通过 isinstance，无论方法多齐全",
          "runtime_checkable 会让 Protocol 在每次调用时重新校验签名"
        ],
        "answer": 1,
        "explain": "A 高估了运行期能力，参数比对属于类型检查器的职责；C 把 Protocol 说成名义子类型，正是它要避免的形态；D 描述的重校验并不存在，注解不会参与调用。B 符合成员存在性检查的真实范围。",
        "tag": "pitfall"
      },
      {
        "id": "04-03-02-o4",
        "q": "下面代码打印出什么？\nfrom abc import ABC, abstractmethod\nfrom typing import Protocol, runtime_checkable\n\nclass Shape(ABC):\n    @abstractmethod\n    def area(self) -> float:\n        ...\n\nclass Rect(Shape):\n    def __init__(self, w, h):\n        self.w, self.h = w, h\n\n    def area(self) -> float:\n        return self.w * self.h\n\n@runtime_checkable\nclass HasArea(Protocol):\n    def area(self) -> float:\n        ...\n\nclass Fake:\n    def area(self, unit):\n        return 0.0\n\nprint(isinstance(Rect(2, 3), Shape), isinstance(Fake(), HasArea))",
        "options": [
          "True False",
          "True True",
          "False True",
          "True 抛 TypeError"
        ],
        "answer": 1,
        "explain": "A 以为 Protocol 会比对签名，Fake.area 多一个参数照样通过；C 误判 Rect，它继承了 Shape 也实现了 area，必然通过；D 把 runtime_checkable 想成会抛错，它只返回布尔值。B 正确：名义判定通过，结构判定也通过。",
        "tag": "practice"
      },
      {
        "id": "04-03-02-o5",
        "q": "你的库要接受调用方传入的任意「可关闭」对象，且不希望对方为此继承你的基类。下列方案最合适的是哪个？",
        "options": [
          "定义一个含 close 的 ABC，要求所有调用方继承它",
          "用 isinstance 检查对象是不是 io.IOBase 的子类",
          "在文档里要求实现 close，运行期不做任何检查",
          "定义含 close 的 Protocol，在需要尽早失败的地方配合 runtime_checkable 查成员"
        ],
        "answer": 3,
        "explain": "A 把改基类的负担推给调用方，正是要避免的侵入；B 绑死了具体家族，鸭子类型对象会被误拒；C 放弃检查，配置错误要到调用时才炸开。D 既保持零侵入，又能在边界上做最低限度的存在性校验。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "04-03-02-s1",
        "task": "定义抽象基类 Shape（含 area 与 perimeter 两个抽象方法）并实现两个子类；再定义加 runtime_checkable 的 Measurable Protocol，写一个按结构而非继承筛选并汇总面积的函数，最后演示方法齐全但不继承 Shape 的类在两种判定下结果相反。",
        "scaffold": "from abc import ABC, abstractmethod\nfrom typing import Protocol, runtime_checkable\n\n\nclass Shape(ABC):\n    @abstractmethod\n    def area(self) -> float:\n        ...\n\n    @abstractmethod\n    def perimeter(self) -> float:\n        ...\n\n\n@runtime_checkable\nclass Measurable(Protocol):\n    def area(self) -> float:\n        ...\n\n\nclass Loose:\n    # 补齐 area 与 perimeter，但不继承 Shape\n    ...\n\n\ndef total_area(items: list) -> float:\n    # 只保留结构上可测量的对象并汇总面积\n    ...\n",
        "solution": "from abc import ABC, abstractmethod\nfrom typing import Protocol, runtime_checkable\n\n\nclass Shape(ABC):\n    @abstractmethod\n    def area(self) -> float:\n        ...\n\n    @abstractmethod\n    def perimeter(self) -> float:\n        ...\n\n\nclass Rect(Shape):\n    def __init__(self, w: float, h: float) -> None:\n        self.w = w\n        self.h = h\n\n    def area(self) -> float:\n        return self.w * self.h\n\n    def perimeter(self) -> float:\n        return 2 * (self.w + self.h)\n\n\nclass Square(Shape):\n    def __init__(self, side: float) -> None:\n        self.side = side\n\n    def area(self) -> float:\n        return self.side ** 2\n\n    def perimeter(self) -> float:\n        return 4 * self.side\n\n\n@runtime_checkable\nclass Measurable(Protocol):\n    def area(self) -> float:\n        ...\n\n\nclass Loose:\n    def area(self) -> float:\n        return 1.5\n\n    def perimeter(self) -> float:\n        return 4.0\n\n\ndef total_area(items: list) -> float:\n    return sum(item.area() for item in items if isinstance(item, Measurable))\n\n\ndef main() -> None:\n    assert isinstance(Rect(2, 3), Shape)\n    assert not isinstance(Loose(), Shape)\n    assert isinstance(Loose(), Measurable)\n\n    shapes = [Rect(2, 3), Square(2)]\n    assert total_area(shapes) == 10.0\n\n    mixed = [Rect(2, 3), Square(2), Loose()]\n    assert total_area(mixed) == 11.5\n\n    unfinished = None\n    try:\n        Rect.__new__(Rect)\n        class Partial(Rect):\n            area = None\n        Partial()\n    except TypeError as exc:\n        unfinished = str(exc)\n    assert isinstance(unfinished, str)\n\n    print('rect area:', Rect(2, 3).area())\n    print('total:', total_area(mixed))\n    print('loose is Shape:', isinstance(Loose(), Shape))\n    print('loose is Measurable:', isinstance(Loose(), Measurable))\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否说清为什么 Loose 在 isinstance(_, Shape) 上失败、在 isinstance(_, Measurable) 上通过",
          "total_area 是否只按协议筛选，而没有把 isinstance(_, Shape) 当成过滤条件",
          "能否用一个未实现 abstractmethod 的子类验证「实例化时报 TypeError」这条拦截时机",
          "是否没有用 register 把 Loose 挂进 Shape 来绕过名义判定的演示目的"
        ],
        "hints": [
          "先分清两次判定吃的依据不同：一次查继承链，一次查成员名字",
          "验证抽象方法拦截时，让子类只实现一半方法，再尝试构造实例"
        ]
      }
    ]
  },
  "04-03-03": {
    "concept": {
      "oneLine": "把字段声明交给装饰器，由它生成构造、打印与比较方法，方法体一行都不用写",
      "points": [
        "@dataclass 读类体里的注解，按字段顺序生成 __init__、__repr__ 与按字段比较的 __eq__",
        "默认值直接写在字段后面；list、dict、set 这类可变默认值必须用 default_factory 提供",
        "frozen=True 在 __setattr__ 上装闸门，赋值抛 FrozenInstanceError，同时让实例可参与哈希",
        "eq=True 生成 __eq__ 并把 __hash__ 置为 None，frozen 与 eq 同时开启时才重新提供 __hash__",
        "继承时字段顺序是父类在前；子类新增字段若带默认值却排在无默认值字段之前，建类直接 TypeError"
      ],
      "terms": [
        {
          "name": "field",
          "def": "dataclasses.field 显式声明默认值工厂、是否参与比较与打印、附加元数据等选项"
        },
        {
          "name": "default_factory",
          "def": "为每个实例调用一次的可调用对象，用来给可变字段生成互不共享的默认值"
        },
        {
          "name": "FrozenInstanceError",
          "def": "frozen=True 的实例被重新绑定属性时抛出的异常，它是 AttributeError 的子类"
        },
        {
          "name": "字段元组哈希",
          "def": "frozen 与 eq 同开时按参与比较的字段元组计算哈希，使实例可作字典键"
        }
      ]
    },
    "principle": {
      "body": "@dataclass 是类装饰器，在类体执行完后读 __annotations__，按声明顺序把字段翻译成 __init__ 形参，再拼出 __repr__ 与 __eq__ 的源码，交给 compile 与 exec 装回类上。字段名与注解就是它的输入。\n\n可变默认值被单独对待：默认值写在函数签名里，而签名在定义时求值一次，所有实例共享那一个对象。list、dict、set 不可哈希，装饰器发现默认值属于这三类就直接抛 ValueError，把错误顶到类定义那一刻。要可变默认值只能给 default_factory，它每个实例调用一次。\n\nfrozen=True 不是把对象放进只读内存，它替换 __setattr__ 与 __delattr__，重新绑定时抛 FrozenInstanceError。于是有两条缝：用 object.__setattr__ 仍能写入；字段是 list 时往里 append 不受阻拦。冻结的粒度是属性重新绑定，不是内容不可变。\n\n哈希与 __eq__ 绑定：eq=True 生成按字段比较的 __eq__，同时把 __hash__ 置为 None；frozen 与 eq 同开才生成 __hash__，按比较用的字段求哈希。硬边界在这里：字段是 list 时 hash(实例) 抛 TypeError，只能用 compare=False 排除。\n\n字段顺序同样是边界：父类字段在前，子类新增字段若无默认值却排在带默认值字段之后，建类期间抛 TypeError。可验证判据：字段相同的实例 a == b 为 True 而 a is b 为 False。",
      "source": null,
      "pitfalls": [
        "给字段写 tags: list = []，类定义时直接 ValueError，必须改成 field(default_factory=list)",
        "以为 frozen 的实例彻底不可变，字段是 list 时照样 append，缓存键与相等判断悄悄失真",
        "frozen 的类在 __post_init__ 里给字段赋值，抛 FrozenInstanceError，得改用 object.__setattr__",
        "frozen 加 list 字段还想 hash 实例，运行期抛 TypeError，必须用 compare=False 或换不可变字段"
      ]
    },
    "objective": [
      {
        "id": "04-03-03-o1",
        "q": "用 @dataclass 装饰一个只写了字段注解的类，默认会自动获得哪些能力？",
        "options": [
          "只生成 __init__，其余方法仍然需要手写",
          "__init__、__repr__ 与按字段比较的 __eq__",
          "__init__ 与 __hash__，实例可直接当字典键",
          "__init__、__eq__ 以及 __lt__ 在内的全套比较方法"
        ],
        "answer": 1,
        "explain": "A 漏掉 repr 与 eq，这两项默认就开启；C 说反了，默认 eq=True 会把 __hash__ 置为 None；D 把 order=True 当成默认值，顺序比较必须显式开启。B 才是默认组合，也是它省掉样板的核心。",
        "tag": "concept"
      },
      {
        "id": "04-03-03-o2",
        "q": "dataclass 字段写成 tags: list = [] 时，装饰器为什么直接报错而不是照常生成？",
        "options": [
          "因为 list 这个注解不合法，必须写成 typing.List",
          "因为 dataclass 不支持容器类型的字段",
          "因为默认值写在函数签名里只求值一次，所有实例会共享同一个列表",
          "因为空列表无法出现在自动生成的 __repr__ 里"
        ],
        "answer": 2,
        "explain": "A 把运行期检查误当成注解语法问题，注解本身完全合法；B 与实际相反，容器字段给了工厂就支持；D 与 repr 无关，空列表打印得好好的。C 指出共享默认值这条真实成因，也解释了为什么要求工厂。",
        "tag": "principle"
      },
      {
        "id": "04-03-03-o3",
        "q": "一个 frozen=True 的 dataclass 实例 obj 带 tags: list 字段。下列操作的结果判断正确的是？",
        "options": [
          "obj.tags.append('x') 成功，而 obj.tags = ['x'] 抛 FrozenInstanceError",
          "两者都抛 FrozenInstanceError，实例完全只读",
          "两者都成功，frozen 只是一条文档约定",
          "obj.tags.append('x') 抛异常，而 obj.tags = ['x'] 反而允许"
        ],
        "answer": 0,
        "explain": "B 高估了冻结范围，被拦的只是属性重新绑定；C 把它当成纯文档约定，实际替换了 __setattr__；D 把两者的行为对调了。A 才对：列表内容可以改，重新绑定属性会被拦下。",
        "tag": "pitfall"
      },
      {
        "id": "04-03-03-o4",
        "q": "下面代码输出什么？\nfrom dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass Point:\n    x: int\n    y: int = 0\n\na = Point(1)\nb = Point(1)\nprint(a == b, hash(a) == hash(b), a.x)\ntry:\n    a.x = 5\nexcept Exception as exc:\n    print(type(exc).__name__)",
        "options": [
          "False True 1 FrozenInstanceError",
          "True False 1 AttributeError",
          "True True 5 FrozenInstanceError",
          "True True 1 FrozenInstanceError"
        ],
        "answer": 3,
        "explain": "A 错判相等，生成的 __eq__ 按字段元组比较，(1, 0) 与 (1, 0) 相等；B 以为哈希不一致，frozen 与 eq 同开时按同一字段元组算哈希；C 以为赋值成功，拦截发生在 __setattr__ 里。D 四项全对。",
        "tag": "practice"
      },
      {
        "id": "04-03-03-o5",
        "q": "需要给配置项建一个不可变、可哈希、能直接当字典键的小值对象，同时要求按字段比较相等。下列组合最合适的是？",
        "options": [
          "普通类手写 __init__ 与 __eq__，__hash__ 自己按字段算",
          "@dataclass(frozen=True)，容器字段用 field(default_factory=...) 且按需设 compare=False",
          "NamedTuple，字段顺序直接对应索引访问",
          "@dataclass 配 eq=False，相等判断交给调用方自己实现"
        ],
        "answer": 1,
        "explain": "A 三份样板都要手写，最容易漏掉 __hash__ 导致不可哈希；C 虽然天然可哈希，但字段被固定成位置语义，加字段与默认值都受限；D 关掉 eq 就丢掉了按字段比较，与需求相反。B 一行声明同时拿到不可变、哈希与相等。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "04-03-03-s1",
        "task": "用 dataclass 定义一个不可变配置对象，包含标量字段与一个容器字段；要求实例能作字典键、按字段相等、容器默认值在每个实例上互相独立。再演示重新绑定属性被拒而修改容器内容仍成功，并说明容器字段为何要排除在相等与哈希之外。",
        "scaffold": "from dataclasses import dataclass, field\n\n\n@dataclass(frozen=True)\nclass Config:\n    name: str\n    retries: int = 3\n    # 在这里补容器字段，注意默认值工厂与是否参与比较\n\n    def with_retries(self, retries: int) -> 'Config':\n        # 返回一个新的 Config，而不是原地修改\n        ...\n",
        "solution": "from dataclasses import FrozenInstanceError, dataclass, field\n\n\n@dataclass(frozen=True)\nclass Config:\n    name: str\n    retries: int = 3\n    # list 不可哈希，必须用工厂产出独立对象，并排除在比较之外\n    tags: list = field(default_factory=list, compare=False)\n\n    def with_retries(self, retries: int) -> 'Config':\n        return Config(name=self.name, retries=retries, tags=list(self.tags))\n\n\ndef main() -> None:\n    a = Config('api')\n    b = Config('api')\n\n    assert a == b\n    assert hash(a) == hash(b)\n    assert a.tags is not b.tags\n\n    lookup = {a: 'value'}\n    assert lookup[b] == 'value'\n\n    a.tags.append('fast')\n    assert a.tags == ['fast']\n    assert a == b, 'tags 不参与比较，容器内容变化不影响相等'\n\n    blocked = False\n    try:\n        a.retries = 9\n    except FrozenInstanceError:\n        blocked = True\n    assert blocked, '属性重新绑定必须被拒绝'\n\n    c = a.with_retries(9)\n    assert c.retries == 9\n    assert c.tags == ['fast'] and c.tags is not a.tags\n\n    print('hash:', hash(a) == hash(b))\n    print('tags :', a.tags)\n    print('clone:', c.retries, c.tags)\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "两个 Config 实例的 tags 是否 is not 关系，能否说明 default_factory 每次都被调用",
          "能否说清为什么 list 字段必须写 compare=False，去掉它之后 hash() 会怎样失败",
          "修改 a.tags 后 a == b 是否仍成立，能否解释这与 compare=False 的关系",
          "with_retries 是否返回新实例且 tags 被复制，而不是共享同一个列表"
        ],
        "hints": [
          "先想清楚 hash 会读到哪些字段，再把不可哈希的那个挑出去",
          "frozen 拦的是 self.x = ... 这种重新绑定，想想它靠替换哪个方法实现"
        ]
      }
    ]
  },
  "04-03-04": {
    "concept": {
      "oneLine": "用注解把「入参与返回值之间怎么牵连」写成规则，运行期它只是一条注释",
      "points": [
        "注解在定义时求值并存进 __annotations__，运行期没有任何代码读它做校验",
        "TypeVar 把一个类型变量绑定到函数内部多处，让返回值跟着入参走而不是放宽成最宽类型",
        "Generic 让类带上类型参数，容器类的元素类型因此能被推断与补全",
        "Optional[X] 等于 X | None，说的是值可能为 None，与「参数可以不传」是两件事",
        "list[int] 在运行期不检查元素，塞进字符串毫无反应，真正干活的是静态检查器"
      ],
      "terms": [
        {
          "name": "TypeVar",
          "def": "声明一个类型变量，在签名多处引用以表达「入参与返回值是同一个类型」"
        },
        {
          "name": "Optional",
          "def": "Optional[X] 是 X | None 的简写，标注值可能为 None 而不是参数可以省略"
        },
        {
          "name": "泛型别名",
          "def": "给带参数的类型起短名，如 Vector = list[float]，复用同一份类型表达"
        },
        {
          "name": "类型擦除",
          "def": "运行期只保留 list 这个原始类，方括号里的参数不参与任何运行时判断"
        }
      ]
    },
    "principle": {
      "body": "注解不是运行期机制。函数或类被定义时，注解表达式求值一次，结果装进 __annotations__，之后没有代码读它做校验。调用 f(x) 时解释器不看形参标了什么，该传什么就传什么。真正读注解的是类型检查器与 IDE，它们只在源码层面推断，发现不符报诊断，不改运行行为。\n\nTypeVar 解决同一份类型贯穿多处。签名 def first(items: list[T]) -> T 里，T 在调用点由实参推断，再统一代入返回位置，检查器因此知道整数列表返回 int、字符串列表返回 str。把返回值写成 object 就把推断抹成最宽类型，补全与检查一起失效。bound 给上界，constraints 给枚举集。\n\nGeneric 让类也带参数。声明 class Box(Generic[T]) 后，Box[int] 只是带实参的同一份类，运行期不生成新类，检查器在属性访问与赋值处替换 T。这条设计来自渐进类型：类型信息必须可省略、运行期无害，否则存量代码全要改，每个容器操作还要付逐元素校验的开销。\n\n失效边界正落在这条设计上。list[int] 里的 int 不参与运行期判断，塞字符串毫无反应；Optional[X] 只说明值可能为 None，不会让参数变得可省略，不传依旧 TypeError；注解写成字符串时直接读 __annotations__ 拿到的是 str，要 get_type_hints 才解析。可验证判据：isinstance([1], list[int]) 抛 TypeError，带参数的类型不能用于 isinstance。",
      "source": null,
      "pitfalls": [
        "把 Optional[X] 当成「参数可以不传」，调用方省略该参数时照样 TypeError，缺省值要自己给",
        "以为 list[int] 会在运行期拦下错误元素，塞进字符串毫无反应，校验只在静态检查器里发生",
        "对带参数的类型写 isinstance(obj, list[int])，运行期直接 TypeError，只能用原始类或类型元组",
        "把返回值注解写成 object 或 Any 图省事，调用方拿不到任何推断信息，类型检查形同虚设"
      ]
    },
    "objective": [
      {
        "id": "04-03-04-o1",
        "q": "注解 value: Optional[int] 精确表达的是什么？",
        "options": [
          "参数 value 可以不传，等价于自动给了一个默认值",
          "value 必须是 int 或 None 之一，且省略不传依然算错",
          "value 既可以是 int，也可以是任意其它类型",
          "value 传入 None 时会被自动转换成 0"
        ],
        "answer": 1,
        "explain": "A 把「可能为 None」读成「参数可选」，省略参数仍然 TypeError；C 把它当成 Any，Optional 只额外放行 None 这一个值；D 描述的是运行期转换，注解不改变任何值。B 才是准确含义。",
        "tag": "concept"
      },
      {
        "id": "04-03-04-o2",
        "q": "Python 选择让类型注解在运行期不生效，这个设计取舍的根本原因是什么？",
        "options": [
          "解释器里还没有实现注解校验的代码",
          "注解只用于生成文档，与类型检查没有关系",
          "保持语言可选类型化，存量代码不改也能跑，且不付逐值校验的开销",
          "静态检查器会在运行时接管全部校验工作"
        ],
        "answer": 2,
        "explain": "A 把设计选择说成实现缺失；B 抹掉了检查器这条真实用途，注解是它的输入；D 弄错了发生时机，检查器只在源码层面工作。C 才是渐进类型的动因：可省略、运行期无害、零逐值开销。",
        "tag": "principle"
      },
      {
        "id": "04-03-04-o3",
        "q": "写 def first(items: list) -> object 与 def first(items: list[T]) -> T，前者的问题主要在哪？",
        "options": [
          "前者语法不合法，list 不能直接用作注解",
          "前者运行更慢，因为 object 需要额外装箱",
          "两者完全等价，只是写法长短不同",
          "前者把返回值抹成最宽类型，调用方丢失元素类型信息"
        ],
        "answer": 3,
        "explain": "A 错在语法判断，list 作为注解完全合法；B 与性能无关，注解不产生任何运行期转换；C 以为两者等价，忽略了 T 把入参与返回值牵连起来。D 才点出关键：object 让推断退化成最宽类型，补全与检查一起失效。",
        "tag": "pitfall"
      },
      {
        "id": "04-03-04-o4",
        "q": "下面代码的执行结果是什么？\nfrom typing import Optional\n\ndef total(nums: list[int]) -> int:\n    return sum(nums)\n\nprint(total(['1', '2']))\nprint(isinstance([1], list[int]))",
        "options": [
          "打印 3，然后打印 True",
          "第一行抛 TypeError，原因是 sum 无法把字符串与起始值相加，与注解无关",
          "第一行因注解校验失败抛 TypeError，根本到不了 sum",
          "打印 3，第二行抛 TypeError"
        ],
        "answer": 1,
        "explain": "A 与 D 都以为 sum 能把字符串拼成 3，实际起始值是 0，0 + '1' 当场失败；C 把异常归因于注解校验，注解在运行期根本不参与判断。B 指出真实原因是 sum 的累加语义，与类型注解无关。",
        "tag": "practice"
      },
      {
        "id": "04-03-04-o5",
        "q": "一个函数接受元素类型随调用方变化的序列，并返回其中一个元素，同时希望 IDE 能正确补全。下列写法最合适的是？",
        "options": [
          "用 TypeVar 声明 T，签名写成 def pick(items: Sequence[T]) -> T",
          "全部用 Any 标注，运行期最省事也不会报错",
          "把返回值注解成 object，让调用方自己用 isinstance 收窄",
          "直接把元素类型固定成 int，要求调用方先做转换"
        ],
        "answer": 0,
        "explain": "B 用 Any 抹平一切，静态检查与补全同时失效；C 把收窄成本推给每个调用点，重复劳动还容易漏；D 强行固定元素类型，泛型需求直接落空。A 用类型变量把入参与返回值牵连起来，推断才有信息可依。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "04-03-04-s1",
        "task": "实现泛型 Stack 类，支持 push、pop、peek 与 len，用 TypeVar 标注元素类型；再写 first_or 函数接受序列与默认值并返回同类型元素。要求注解完整、运行期可跑通，并在最后演示把字符串塞进 Stack[int] 不会在运行期被拦下。",
        "scaffold": "from typing import Generic, Optional, Sequence, TypeVar\n\nT = TypeVar('T')\n\n\nclass Stack(Generic[T]):\n    def __init__(self) -> None:\n        self._items: list[T] = []\n\n    def push(self, item: T) -> None:\n        ...\n\n    def pop(self) -> T:\n        ...\n\n    def peek(self) -> Optional[T]:\n        ...\n\n    def __len__(self) -> int:\n        ...\n\n\ndef first_or(items: Sequence[T], default: T) -> T:\n    ...\n",
        "solution": "from typing import Generic, Optional, Sequence, TypeVar\n\nT = TypeVar('T')\n\n\nclass EmptyStackError(Exception):\n    '''栈为空时抛出。'''\n\n\nclass Stack(Generic[T]):\n    def __init__(self) -> None:\n        self._items: list[T] = []\n\n    def push(self, item: T) -> None:\n        self._items.append(item)\n\n    def pop(self) -> T:\n        if not self._items:\n            raise EmptyStackError('stack is empty')\n        return self._items.pop()\n\n    def peek(self) -> Optional[T]:\n        return self._items[-1] if self._items else None\n\n    def __len__(self) -> int:\n        return len(self._items)\n\n\ndef first_or(items: Sequence[T], default: T) -> T:\n    return items[0] if items else default\n\n\ndef main() -> None:\n    stack: Stack[int] = Stack()\n    stack.push(1)\n    stack.push(2)\n\n    assert len(stack) == 2\n    assert stack.peek() == 2\n    assert stack.pop() == 2\n    assert len(stack) == 1\n\n    assert first_or([], 0) == 0\n    assert first_or(['a', 'b'], 'z') == 'a'\n    assert first_or([], 'z') == 'z'\n\n    empty = Stack()\n    assert empty.peek() is None\n    try:\n        empty.pop()\n    except EmptyStackError as exc:\n        assert str(exc) == 'stack is empty'\n\n    stack.push('not-an-int')\n    assert len(stack) == 2\n\n    print('annotations:', Stack.push.__annotations__)\n    print('items:', stack._items)\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否说清为什么 peek 的返回类型必须写成 Optional[T] 而不是 T",
          "把字符串 push 进 Stack[int] 之后运行期确实没有报错，能否解释注解不起作用的原因",
          "first_or 面对空序列与默认值时返回的是什么，类型是否与元素类型一致",
          "能否用 f.__annotations__ 看到注解对象，并说明它与 get_type_hints 的差别"
        ],
        "hints": [
          "先分清两件事：注解负责让检查器推断，运行期由你自己写代码保证正确性",
          "泛型参数只在方括号里出现，运行期的 cls 仍然是同一个类，可以用 __mro__ 验证"
        ]
      }
    ]
  },
  "04-03-05": {
    "concept": {
      "oneLine": "把可插拔的行为写成不继承业务基类的小类，靠继承顺序插进方法解析链",
      "points": [
        "Mixin 不定义实例状态、不继承业务基类，只提供若干方法，靠被继承进 MRO 生效",
        "Mixin 的方法通常要调用 super()，把控制权交回链上的下一层，才能与其他层协作",
        "Mixin 不得假设子类恰好有某个字段名，对宿主的要求必须用抽象方法或文档显式声明",
        "继承顺序决定优先级，Mixin 写在业务基类左边才会先被命中，从而覆盖同名方法",
        "多条 Mixin 叠加时最终顺序由 C3 决定，冲突的继承图在建类阶段就失败"
      ],
      "terms": [
        {
          "name": "Mixin",
          "def": "只贡献方法实现、不预设实例状态、也不作为业务主基类的可插拔类"
        },
        {
          "name": "协作式 super",
          "def": "Mixin 内部同样调用 super()，让同一条 MRO 上的下一层继续执行"
        },
        {
          "name": "宿主约定",
          "def": "Mixin 对使用它的类提出的字段或方法要求，需用抽象方法或文档显式声明"
        },
        {
          "name": "方法解析顺序",
          "def": "多个基类合成的一条线性序，决定同名方法最终取到哪一份实现"
        }
      ]
    },
    "principle": {
      "body": "Mixin 靠 MRO 生效，本身没有运行时特权。类创建时 C3 把全部基类压成一条线性序，属性查找沿它推进，第一个命中的实现胜出。Mixin 能插进业务类，是因为被排进了这条序，而不是语言为它开了后门。\n\n它解决横切行为的复用：基类继承表达是一个，Mixin 表达能做某件事。日志、序列化、比较、缓存彼此正交，都用基类表达时，两种能力要一个组合子类，三种要三个，数量按幂次膨胀；换成 Mixin，行为是若干独立小类，组合方式只是继承列表里的一个顺序。\n\n协作式调用是关键约束。Mixin 的方法完成自己那段后必须调 super().method(...)，把控制权交给 MRO 的下一层；漏掉这一步链就断在那里，后面的层永远不执行。这也是 Mixin 通常写在业务基类左边的理由：先被命中，做前置处理，再用 super 把主体工作交回业务类。\n\n失效边界集中在没写进契约的假设。Mixin 直接读 self.logger，宿主没这个属性就在 Mixin 内部抛 AttributeError，读栈第一屏停在 Mixin，根因却在宿主；Mixin 定义 __init__ 却忘了调 super().__init__()，宿主字段一个没建；两个 Mixin 同名时谁生效只由书写顺序决定，覆盖是静默的。可验证判据：print(Cls.__mro__) 看完整顺序，把 Mixin 移到右侧后 Cls.method.__qualname__ 立刻指向另一个类。",
      "source": null,
      "pitfalls": [
        "Mixin 里写了 __init__ 却没调 super().__init__()，宿主字段全缺，报错位置还落在 Mixin 外",
        "Mixin 直接读宿主才有的 self.logger，宿主没定义就在 Mixin 内部抛 AttributeError，根因难定位",
        "把 Mixin 写在业务基类右边，同名方法被基类先命中，Mixin 的逻辑一行都没有执行",
        "两个 Mixin 实现同一个方法名，谁生效只取决于书写顺序，覆盖发生得毫无提示"
      ]
    },
    "objective": [
      {
        "id": "04-03-05-o1",
        "q": "在多重继承里，Mixin 与普通业务基类最本质的分工差别是什么？",
        "options": [
          "Mixin 只写接口声明，业务基类写实现，两者代码量不同",
          "Mixin 只贡献可插拔的方法实现、不预设实例状态，业务基类定义主体数据与生命周期",
          "Mixin 必须放在继承列表最右侧，业务基类必须放在最左侧",
          "Mixin 不能被实例化，业务基类可以实例化"
        ],
        "answer": 1,
        "explain": "A 把差别说成接口与实现的二分，Mixin 恰恰是带实现的；C 把顺序规则说反，Mixin 通常写在左边才能先命中；D 不是区分点，Mixin 自身也能实例化。B 抓住了「不带状态、只带行为」这条本质。",
        "tag": "concept"
      },
      {
        "id": "04-03-05-o2",
        "q": "Mixin 的方法在完成自身逻辑后调用 super().method(...)，这一步在多继承里起什么作用？",
        "options": [
          "把控制权交给 MRO 上的下一层，让链上其余实现继续执行",
          "只是形式上的礼节，不调用也不影响其它层的执行",
          "把方法重新绑定到父类上，避免被后续类覆盖",
          "触发一次 MRO 重新计算，保证顺序始终最新"
        ],
        "answer": 0,
        "explain": "B 严重低估后果，漏掉这一步链就断在那里，后面的层完全不执行；C 混淆了调用与绑定，super 不改写任何属性；D 描述的是不存在的机制，MRO 在类创建时就已经算完。A 才是协作式继承的作用。",
        "tag": "principle"
      },
      {
        "id": "04-03-05-o3",
        "q": "写成 class Service(Base, LogMixin) 时两者都定义了 handle，结果 LogMixin 的逻辑一行也没执行。原因是什么？",
        "options": [
          "Mixin 不能与业务基类同时被继承，语言会静默忽略它",
          "handle 在 Base 中先被 MRO 命中，LogMixin 排在后面根本没轮到",
          "LogMixin 缺少 __init__，因此它的方法不会被登记",
          "同名方法会自动合并，Base 的实现把 LogMixin 的覆盖掉了"
        ],
        "answer": 1,
        "explain": "A 与 C 都错在机制层面，Mixin 完全可以与业务基类共存，方法也不需要 __init__ 才生效；D 把查找说成合并，属性查找是命中即停，不会合并两份实现。B 指出的顺序问题才是真因。",
        "tag": "pitfall"
      },
      {
        "id": "04-03-05-o4",
        "q": "下面代码两次打印分别是什么？\nclass Base:\n    def handle(self):\n        return ['base']\n\nclass LogMixin:\n    def handle(self):\n        return ['log'] + super().handle()\n\nclass Service(LogMixin, Base):\n    def handle(self):\n        return ['svc'] + super().handle()\n\nclass Broken(Base, LogMixin):\n    def handle(self):\n        return ['broken'] + super().handle()\n\nprint(Service().handle())\nprint(Broken().handle())",
        "options": [
          "['svc', 'log', 'base'] 然后 ['broken', 'log', 'base']",
          "['svc', 'base'] 然后 ['broken', 'base']",
          "['svc', 'log', 'base'] 然后 ['broken', 'base']",
          "['svc', 'log', 'base'] 然后 ['broken', 'log', 'base', 'base']"
        ],
        "answer": 2,
        "explain": "A 误判第二个结果，Broken 的 MRO 里 Base 排在 LogMixin 之前，super 从 Base 之后接上 LogMixin，但 Base.handle 没有调 super，链在此终止；B 漏掉 LogMixin 在 Service 中的前置层；D 以为基类会被调用两次。C 两项都对。",
        "tag": "practice"
      },
      {
        "id": "04-03-05-o5",
        "q": "要给三个互不相关、字段结构各不相同的业务类加上「导出为字典」的能力。下列做法最合适的是？",
        "options": [
          "抽一个共同基类，把三个业务类都改成继承它",
          "为每个业务类各写一份 to_dict，重复三遍",
          "写一个装饰器，给每个类动态挂上同名方法",
          "写一个只实现 to_dict 的 Mixin，三个类按需继承，字段差异用抽象方法声明"
        ],
        "answer": 3,
        "explain": "A 为复用一段方法强行造共同祖先，三个不相关的类型被绑成一家；B 三份重复代码，字段一改就漏；C 装饰器能挂方法，但绕开了继承体系，静态检查与顺序管理都用不上。D 用 Mixin 隔离行为、用抽象方法把差异显式化。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "04-03-05-s1",
        "task": "写一个只提供 to_json 方法的 JsonMixin，内部通过抽象方法 fields 取数据；再写两个业务子类各自实现 fields。要求断言两个子类的 JSON 输出稳定、JsonMixin 位于 MRO 前部，并验证把 Mixin 放到基类右侧后同名方法来源会改变。",
        "scaffold": "from abc import ABC, abstractmethod\n\n\nclass JsonMixin:\n    def to_json(self) -> str:\n        # 复用 fields()，具体字段交给宿主类\n        ...\n\n\nclass User(JsonMixin, ABC):\n    def __init__(self, name: str, age: int) -> None:\n        self.name = name\n        self.age = age\n\n    @abstractmethod\n    def fields(self) -> dict:\n        ...\n\n\nclass Member(User):\n    ...\n\n\nclass Guest(User):\n    ...\n",
        "solution": "import json\nfrom abc import ABC, abstractmethod\n\n\nclass JsonMixin:\n    '''只贡献方法，不定义实例状态；宿主必须实现 fields。'''\n\n    def to_json(self) -> str:\n        return json.dumps(self.fields(), ensure_ascii=False, sort_keys=True)\n\n\nclass User(JsonMixin, ABC):\n    def __init__(self, name: str, age: int) -> None:\n        self.name = name\n        self.age = age\n\n    @abstractmethod\n    def fields(self) -> dict:\n        ...\n\n\nclass Member(User):\n    def fields(self) -> dict:\n        return {'kind': 'member', 'name': self.name, 'age': self.age}\n\n\nclass Guest(User):\n    def fields(self) -> dict:\n        return {'kind': 'guest', 'name': self.name}\n\n\nclass PlainBase:\n    def to_json(self) -> str:\n        return 'plain'\n\n\nclass Shadowed(PlainBase, JsonMixin):\n    def fields(self) -> dict:\n        return {'kind': 'shadowed'}\n\n\ndef main() -> None:\n    member = Member('ada', 36)\n    guest = Guest('bob', 0)\n\n    assert json.loads(member.to_json()) == {'kind': 'member', 'name': 'ada', 'age': 36}\n    assert json.loads(guest.to_json()) == {'kind': 'guest', 'name': 'bob'}\n\n    # User 的 MRO 里 Mixin 紧跟在本类之后，因此 to_json 命中 Mixin 那一份\n    user_mro = [cls.__name__ for cls in User.__mro__]\n    assert user_mro[:2] == ['User', 'JsonMixin'], user_mro\n    assert 'to_json' in JsonMixin.__dict__\n    assert 'fields' not in JsonMixin.__dict__\n    assert Member.to_json.__qualname__.startswith('JsonMixin')\n\n    shadowed = Shadowed()\n    assert shadowed.to_json() == 'plain'\n    assert Shadowed.to_json.__qualname__.startswith('PlainBase')\n\n    print('mro:', user_mro)\n    print('json:', member.to_json())\n    print('shadowed:', shadowed.to_json())\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "JsonMixin 是否只管 to_json，字段差异全部由子类的 fields 承担",
          "能否用 User.__mro__ 的打印结果说明 to_json 为什么命中 Mixin 那一份",
          "Shadowed 把 Mixin 放到右侧后 to_json 是否变成 plain，能否解释顺序的作用",
          "Member.to_json.__qualname__ 是否指向 JsonMixin，说明最终命中的是哪个类"
        ],
        "hints": [
          "先想清楚属性查找是命中即停，顺序里靠左的先赢",
          "让 Mixin 依赖一个抽象方法而不是依赖具体字段名，宿主缺字段的问题就变成显式契约"
        ]
      }
    ]
  },
  "04-03-06": {
    "concept": {
      "oneLine": "代码跑起来那一刻判断「这个对象能不能当那个类型用」，与静态注解两不相干",
      "points": [
        "isinstance 的第二个参数可以是类型，也可以是类型元组，命中任一即返回 True",
        "issubclass 判断类之间的继承关系，第一个参数传实例会直接 TypeError",
        "对没有 runtime_checkable 的 Protocol 做 isinstance，抛的是 TypeError 而不是返回 False",
        "runtime_checkable 的检查只看成员是否存在，含数据成员的 Protocol 上 issubclass 会抛 TypeError",
        "bool 是 int 的子类，isinstance(True, int) 为 True，数值判定要额外排除布尔值"
      ],
      "terms": [
        {
          "name": "isinstance",
          "def": "按运行期类型判定实例归属，第二个参数可以传类型元组做多选一"
        },
        {
          "name": "issubclass",
          "def": "判定第一个类是否继承自第二个类，两个参数都必须是类对象"
        },
        {
          "name": "runtime_checkable",
          "def": "让 Protocol 支持 isinstance 的装饰器，只验成员存在性，不验签名"
        },
        {
          "name": "虚拟子类",
          "def": "通过 ABC.register 挂进族谱的类型，isinstance 认它，但没有真实继承关系"
        }
      ]
    },
    "principle": {
      "body": "运行期检查只做最少的活。isinstance(obj, C) 先取 type(obj)，沿它的 __mro__ 逐项比对 C，命中返回 True；第二个参数是元组时逐个试。这条路径只读类型关系，不看方法、不看签名，开销与对象成员多少无关。\n\nProtocol 走另一条路。isinstance 允许类型自己接管判定：类型定义 __instancecheck__ 时解释器就调它，runtime_checkable 装饰过的 Protocol 照此实现了一份逐个查成员的检查。它在运行期只能问有没有这个属性，参数个数与返回类型全不在视野里，那部分归静态检查器。\n\n为什么不全量校验：签名比对要读注解、解析默认值、处理重载，成本高，对 C 扩展类型更无从下手。语言的折中是名义类型查 MRO、快且确定，结构类型只查成员存在性、近似但廉价，签名级判定留给静态工具。代价是运行期判定更宽松，会出现检查器通过却运行期炸这类偏差。\n\n失效边界有几处硬点。未加 runtime_checkable 的 Protocol 上 isinstance 抛 TypeError；含数据成员的 Protocol 上 issubclass 同样 TypeError，属性没法在类对象上验证；isinstance 的第二参数不能是有参数的类型，list[int] 会 TypeError。还有一条：bool 是 int 的子类，isinstance(True, int) 为 True 而 isinstance(1, bool) 为 False。可验证判据：issubclass(bool, int) 为 True。",
      "source": null,
      "pitfalls": [
        "对没有 runtime_checkable 的 Protocol 调 isinstance，得到的是 TypeError 而不是 False，异常没接住就崩",
        "用 isinstance(x, int) 判定整数，bool 是 int 的子类，布尔值被当成合法数值混进统计",
        "对含数据成员的 runtime_checkable Protocol 调 issubclass，直接 TypeError，校验只能落到实例上",
        "把 isinstance 的第二参数写成 list[int] 这类带参数的类型，运行期抛 TypeError"
      ]
    },
    "objective": [
      {
        "id": "04-03-06-o1",
        "q": "关于 isinstance 与 issubclass 的参数要求，下列描述正确的是？",
        "options": [
          "两者都接受实例作第一个参数，只是返回值含义不同",
          "isinstance 收实例，issubclass 收类，两者都能接类型元组",
          "issubclass 收实例，isinstance 收类，方向正好相反",
          "两者都不接受元组，多类型判断必须用 or 逐个连接"
        ],
        "answer": 1,
        "explain": "A 错在 issubclass 的第一个参数必须是类，传实例直接 TypeError；C 把两者的方向说反了；D 与事实相反，两个函数的第二个参数都支持类型元组。B 才是准确的参数约定。",
        "tag": "concept"
      },
      {
        "id": "04-03-06-o2",
        "q": "给 Protocol 加上 @runtime_checkable 之后，isinstance 在运行期实际检查的是什么？",
        "options": [
          "逐个确认成员是否存在，不比对参数数量与返回类型",
          "完整比对方法签名，参数不匹配就返回 False",
          "检查对象所属的类是否显式继承了该 Protocol",
          "检查对象的 __annotations__ 与 Protocol 是否一致"
        ],
        "answer": 0,
        "explain": "B 高估了运行期能力，签名比对属于静态检查器；C 描述的正是 Protocol 要避开的名义判定，它不要求继承；D 混淆了注解与成员检查，__annotations__ 不参与判定。A 符合成员存在性检查的真实范围。",
        "tag": "principle"
      },
      {
        "id": "04-03-06-o3",
        "q": "对一个加了 runtime_checkable、且含数据成员 name: str 的 Protocol 调用 issubclass(SomeClass, P)，结果是什么？",
        "options": [
          "返回 True，runtime_checkable 已经放开全部检查",
          "返回 False，数据成员不参与结构匹配",
          "抛 TypeError，含非方法成员的 Protocol 不支持 issubclass",
          "抛 AttributeError，因为类对象上并没有 name 这个属性"
        ],
        "answer": 2,
        "explain": "A 把 runtime_checkable 当成全量开关，它只放开 isinstance；B 以为会静默返回 False，实际直接抛异常；D 报错了异常类型，问题出在协议判定而不是属性访问。C 才是真实行为。",
        "tag": "pitfall"
      },
      {
        "id": "04-03-06-o4",
        "q": "下面代码打印出什么？\nfrom abc import ABC\nfrom typing import Protocol, runtime_checkable\n\nclass P(Protocol):\n    def run(self) -> None:\n        ...\n\n@runtime_checkable\nclass Q(Protocol):\n    def run(self) -> None:\n        ...\n\nclass Runner:\n    def run(self) -> None:\n        pass\n\nclass Base(ABC):\n    pass\n\nBase.register(Runner)\n\nprint(isinstance(Runner(), Base), isinstance(Runner(), Q), isinstance(True, int), isinstance(1, bool))",
        "options": [
          "False True True False",
          "True True True True",
          "True False True False",
          "True True True False"
        ],
        "answer": 3,
        "explain": "A 忽略了 register 的效果，注册成虚拟子类后 isinstance 直接通过；B 把最后一项判错，int 实例并不是 bool 的实例；C 以为 Protocol 要求继承，实际只查成员。D 四项全部正确。",
        "tag": "practice"
      },
      {
        "id": "04-03-06-o5",
        "q": "一个函数要在运行期拒绝没实现 save 的对象，同时给静态检查器提供信息，且不希望强迫调用方继承你的基类。最合适的做法是？",
        "options": [
          "定义带 save 的 Protocol 并加 runtime_checkable，入口处 isinstance 校验，签名用该 Protocol 标注",
          "定义 ABC 并要求调用方继承，靠抽象方法把错误拦在实例化阶段",
          "入口处直接 hasattr(obj, 'save')，静态检查交给 Any 处理",
          "只在文档里写明要求，运行期与静态期都不做检查"
        ],
        "answer": 0,
        "explain": "B 把改基类的负担推给调用方，正是要避免的侵入；C 的 hasattr 能过运行期，但 Any 让静态检查彻底失效；D 两边都放弃，错误推迟到真正调用时。A 同时覆盖运行期早失败与静态推断。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "04-03-06-s1",
        "task": "定义两个 Protocol：Reader 只声明 read，Readable 加 runtime_checkable 同样声明 read。写一个按结构筛选并调用 read 的函数，断言鸭子类型对象通过、无 read 的对象被排除，再验证未加 runtime_checkable 的 Reader 上 isinstance 抛 TypeError。",
        "scaffold": "from typing import Protocol, runtime_checkable\n\n\nclass Reader(Protocol):\n    def read(self) -> str:\n        ...\n\n\n@runtime_checkable\nclass Readable(Protocol):\n    def read(self) -> str:\n        ...\n\n\nclass FileReader:\n    ...\n\n\nclass Silent:\n    ...\n\n\ndef collect(objects: list) -> list:\n    # 只保留结构上可读的对象，并调用它的 read()\n    ...\n\n\ndef probe(obj: object) -> str:\n    # 分别对 Reader 与 Readable 做 isinstance，捕获异常并返回描述\n    ...\n",
        "solution": "from typing import Protocol, runtime_checkable\n\n\nclass Reader(Protocol):\n    def read(self) -> str:\n        ...\n\n\n@runtime_checkable\nclass Readable(Protocol):\n    def read(self) -> str:\n        ...\n\n\nclass FileReader:\n    def read(self) -> str:\n        return 'file'\n\n\nclass Silent:\n    pass\n\n\ndef collect(objects: list) -> list:\n    return [obj.read() for obj in objects if isinstance(obj, Readable)]\n\n\ndef probe(obj: object) -> str:\n    try:\n        strict = isinstance(obj, Reader)\n    except TypeError:\n        strict = 'TypeError'\n    return f'Reader={strict} Readable={isinstance(obj, Readable)}'\n\n\ndef main() -> None:\n    assert isinstance(FileReader(), Readable)\n    assert not isinstance(Silent(), Readable)\n\n    assert collect([FileReader(), Silent(), FileReader()]) == ['file', 'file']\n\n    strict_error = None\n    try:\n        isinstance(FileReader(), Reader)\n    except TypeError as exc:\n        strict_error = str(exc)\n    assert strict_error is not None, '未加 runtime_checkable 的 Protocol 必须抛 TypeError'\n\n    assert Readable not in FileReader.__mro__\n    assert issubclass(bool, int) and not issubclass(int, bool)\n    assert isinstance(True, int) and not isinstance(1, bool)\n\n    print('probe :', probe(FileReader()))\n    print('probe :', probe(Silent()))\n    print('strict:', strict_error)\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "collect 是否只按结构筛选，且对不含 read 的对象直接跳过而不是抛异常",
          "probe 是否捕获了未加 runtime_checkable 时 isinstance 抛出的 TypeError",
          "能否用 Readable not in FileReader.__mro__ 说明结构匹配没有建立继承关系",
          "boolean 与 int 的两条断言是否都通过，能否解释为什么方向只有一个成立"
        ],
        "hints": [
          "先分清 isinstance 与 issubclass 各接受什么参数，再决定在哪一层做校验",
          "runtime_checkable 只放开实例判定，想想它对数据成员还剩下多少能力"
        ]
      }
    ]
  },
  "04-04-01": {
    "concept": {
      "oneLine": "class 语句只是语法糖，真正把名字、基类和方法字典拼成类对象的是 type 的三参数调用",
      "points": [
        "type(obj) 查类型返回一个类，type(name, bases, ns) 造类返回新类，同一对象两种形态靠参数个数区分",
        "类体先在独立命名空间里执行完，再把这份命名空间交给元类，所以类体执行时还没有任何实例",
        "普通类的 __class__ 是 type，而 type 的 __class__ 是它自己，这条自指关系让类对象也受属性查找规则约束",
        "凡是 class 语句能写出来的东西，三参数 type() 都能造出来，稳定差别只在 __qualname__ 与编译器注入的 __classcell__"
      ],
      "terms": [
        {
          "name": "类对象",
          "def": "由元类创建、可被赋值与传参的一等对象，它的类型就是元类"
        },
        {
          "name": "类体命名空间",
          "def": "类体代码执行时使用的临时映射，执行完交给元类组装成类字典"
        },
        {
          "name": "type 的三参数形态",
          "def": "type(name, bases, ns) 在运行时直接构造一个新类并返回"
        },
        {
          "name": "元类冲突",
          "def": "多个基类的元类互不为子类型时，解释器拒绝合成新类抛出的 TypeError"
        }
      ]
    },
    "principle": {
      "body": "执行一条 class 语句时，解释器先为类体准备一个新的命名空间映射，把类体当作一段独立代码在里头跑完：赋值的名字进映射，def 出来的函数对象也进映射，但此时没有任何实例，函数的第一个参数只是个待填的形参。类体执行结束，解释器才调用元类，默认就是 type，把类名、基类元组、这份命名空间三样东西交上去，由 type.__new__ 造出类对象，再 type.__init__ 完成初始化，最后把类名绑定到当前作用域。整个流程等价于手写 Foo = type('Foo', (object,), ns)。\n\n这条路径决定了几件事。类对象是一等公民：它能被赋值、传参、放进列表、被装饰器替换，正因如此 ORM 才能靠声明字段自动生成类，dataclass 才能读完注解回头改类。类体里的 __qualname__ 由编译器按所在作用域写成，函数内定义的类会带 outer.\u003clocals>.Foo 这样的限定名；三参数 type() 默认只把类名填进去，两者在这一点上不等价，这是最稳定的差别。若类体里的方法用了零参 super()，编译器会往命名空间里塞一个 __classcell__ 单元格，type.__new__ 负责填充它；手工构造命名空间时少了这个格子，调用该方法会抛 RuntimeError。\n\n边界有三条。三参数 type 的第二个参数必须是元组，写成 type('Foo', object, {}) 会直接 TypeError；多继承时若各基类的元类互不为子类型，合成失败抛元类冲突；把 '__slots__' 塞进字典同样生效，但之后再往实例加属性就会 AttributeError。\n\n可验证结论：type(Foo) is type 为真，isinstance(Foo, type) 为真，而 type('Foo', (), {}) 的 __bases__ 是 (object,)；用三参数 type() 造出的子类同样会触发父类的 __init_subclass__，说明两条路径在类创建流程上是一致的。",
      "source": null,
      "pitfalls": [
        "把 type('Foo', object, {}) 当成合法写法，第二个参数不是元组，直接抛 TypeError，排查时还以为是类名冲突",
        "以为三参数 type() 绕过了父类钩子，实际上父类的 __init_subclass__ 照样触发，注册表里凭空多出一条记录",
        "手工拼命名空间时漏掉 __classcell__，方法里的零参 super() 到运行时才报错，报错位置离真正原因很远"
      ]
    },
    "objective": [
      {
        "id": "04-04-01-o1",
        "q": "在一个普通类 Foo 的实例 foo 上，表达式 type(Foo) 与 type(foo) 分别得到什么？",
        "options": [
          "前者得到 type，后者得到 type",
          "前者得到 type，后者得到 Foo",
          "前者得到 Foo，后者得到 type",
          "两者都得到 Foo，因为类与实例共享同一个类型"
        ],
        "answer": 1,
        "explain": "A 把类对象和实例混成同一层，类对象本身的类型是元类而不是实例；C 把两个方向对调，type(foo) 不会越过 Foo 去取元类；D 忽略了类与实例分属两层这个前提。B 才对：type(Foo) 是元类 type，type(foo) 是 Foo。",
        "tag": "concept"
      },
      {
        "id": "04-04-01-o2",
        "q": "执行一条 class Foo: 语句时，解释器安排类体执行与元类调用的先后顺序是什么？",
        "options": [
          "先调用元类造出空类，再把类体里的名字逐个 setattr 上去",
          "类体与元类调用同时进行，类体每赋值一次就同步写进类字典",
          "先把类体在独立命名空间里执行完，再把这份命名空间交给元类组装",
          "先由元类执行 __init__，再由类体填充属性，最后调用 __new__"
        ],
        "answer": 2,
        "explain": "A 把顺序倒过来，元类拿到的是一份已填好的命名空间而不是空类；B 描述的是边执行边写入类字典，实际类体用的是临时映射，执行完才交接；D 连 __new__ 与 __init__ 的次序也弄反了。C 才对。",
        "tag": "principle"
      },
      {
        "id": "04-04-01-o3",
        "q": "写出 Foo = type('Foo', object, {}) 时会发生什么？",
        "options": [
          "正常创建 Foo，只是它没有基类",
          "创建成功，但 Foo.__bases__ 是空元组",
          "抛 ValueError，因为命名空间不允许是空字典",
          "抛 TypeError，因为第二个参数必须是基类元组"
        ],
        "answer": 3,
        "explain": "A 与 B 都假设解释器会自动把单个类型包成元组，三参数形态要求显式传入元组；C 报的不是 ValueError，空字典是合法的命名空间。D 描述的 TypeError 才是真实结果，写成 (object,) 就正常了。",
        "tag": "pitfall"
      },
      {
        "id": "04-04-01-o4",
        "q": "下面代码打印什么？\nclass Base:\n    def __init_subclass__(cls, **kwargs):\n        super().__init_subclass__(**kwargs)\n        cls.tag = cls.__name__.lower()\n\nDynamic = type('Dynamic', (Base,), {})\nprint(Dynamic.tag, type(Dynamic) is type, Base.tag if hasattr(Base, 'tag') else 'none')",
        "options": [
          "dynamic True none",
          "dynamic True dynamic",
          "抛 TypeError，因为父类钩子收到了未知关键字",
          "dynamic False none"
        ],
        "answer": 0,
        "explain": "B 以为基类自己也会被钩子处理，钩子只在子类创建时触发；C 误判关键字透传，这里 class 语句并没有多余关键字；D 把动态类的类型判错了，三参数 type() 造出来的普通类仍然由 type 创建。A 才对。",
        "tag": "practice"
      },
      {
        "id": "04-04-01-o5",
        "q": "字段名来自外部 JSON 配置，运行时要把每个字段变成一个带默认值的类属性，字段数量事先不知道。最合适的做法是哪个？",
        "options": [
          "用 exec 拼一段 class 源码字符串再执行",
          "写一个固定类，把所有可能字段名都预留成类属性",
          "用 type(name, bases, ns) 在运行时按配置构造命名空间",
          "为每个字段手写一个子类，再按配置挑一个用"
        ],
        "answer": 2,
        "explain": "A 把外部数据拼进源码，注入风险与调试难度都高；B 要求字段集合封闭，配置一变就失效；D 无法覆盖未知字段名，退化成手写枚举。C 才对：类体命名空间本来就是普通字典，按配置填好交给 type 即可。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "04-04-01-s1",
        "task": "用 type() 实现类工厂 make_record(fields)：为每个字段生成带默认值的类属性，再用断言验证它与等价 class 语句在类型、基类、属性上一致，并覆盖第二个参数必须是元组这一边界。",
        "scaffold": "def make_record(name, fields):\n    # fields 是 {字段名: 默认值}，返回动态创建的类\n    pass\n\n\ndef main():\n    Record = make_record('Record', {'id': 0, 'title': ''})\n    print(Record, Record.id, Record.title)\n\n\nif __name__ == '__main__':\n    main()",
        "solution": "def make_record(name, fields):\n    \"\"\"按字段名与默认值动态构造类，命名空间直接来自配置。\"\"\"\n    namespace = dict(fields)\n    namespace['__doc__'] = 'record with fields: ' + ', '.join(fields)\n    return type(name, (object,), namespace)\n\n\nclass Manual:\n    id = 0\n    title = ''\n\n\ndef main():\n    record_cls = make_record('Record', {'id': 0, 'title': ''})\n\n    assert type(record_cls) is type\n    assert isinstance(record_cls, type)\n    assert record_cls.__name__ == 'Record'\n    assert record_cls.__bases__ == (object,)\n    assert record_cls.id == 0 and record_cls.title == ''\n\n    instance = record_cls()\n    instance.id = 7\n    assert instance.id == 7\n    assert record_cls.title == '', '实例赋值不能污染类属性'\n    assert Manual.id == record_cls.id\n\n    assert set(record_cls.__dict__) >= {'id', 'title'}\n    assert make_record('Empty', {}).__bases__ == (object,)\n\n    try:\n        type('Bad', object, {})\n    except TypeError:\n        pass\n    else:\n        raise AssertionError('第二个参数必须是元组')\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否说清 class 语句与 type(name, bases, ns) 在什么时候等价、在 __qualname__ 上为什么不等价",
          "make_record 造出的类是否满足 type(record_cls) is type 与 isinstance(record_cls, type)",
          "实例赋值后类属性是否仍保持原值",
          "是否用断言覆盖了第二个参数必须是元组这条边界"
        ],
        "hints": [
          "把类体想成一段在临时字典里跑完的代码，type 只负责把这份字典变成类对象",
          "先让 make_record 返回一个最简单的空类，跑通 type(record_cls) 再往里加字段"
        ]
      }
    ]
  },
  "04-04-02": {
    "concept": {
      "oneLine": "父类在子类刚被造好时收到一次回调，注册表这类需求到此为止，不必上元类",
      "points": [
        "__init_subclass__ 定义在基类上，触发时机是子类对象创建完成之后、类名绑定之前",
        "它是隐式的类方法，定义时不用写装饰器，但第一个参数拿到的是新子类而不是基类",
        "class Child(Base, flag=True) 里的多余关键字会原样转给基类的钩子，钩子不接收就抛 TypeError",
        "它只能看到已经造好的子类，改不了类体执行期间的命名空间，需要拦截那一段时才轮到元类"
      ],
      "terms": [
        {
          "name": "__init_subclass__",
          "def": "基类上定义的钩子，在子类被创建完成后由类型构造流程自动调用一次"
        },
        {
          "name": "注册表模式",
          "def": "基类维护一张名字到子类的映射，子类定义时自动把自己登记进去"
        },
        {
          "name": "隐式类方法",
          "def": "不需要写 classmethod 装饰器，但第一个参数绑定到类而非实例的方法"
        },
        {
          "name": "钩子链",
          "def": "多个基类各自实现钩子时必须逐级调用 super，否则链上游的钩子被跳过"
        }
      ]
    },
    "principle": {
      "body": "子类被造出来之后，类型构造流程会去它的基类上找 __init_subclass__ 并调用一次，此时子类对象已经存在，__dict__ 已经装好方法，所以钩子里可以读 cls 的任何属性，也可以往 cls 上写新属性。这个调用由 type.__new__ 发起，实参是新子类本身，加上 class 语句里写在基类之后的那些关键字。定义时不需要 classmethod 装饰器：解释器把它当作隐式类方法来绑定，第一个形参收到的永远是子类。\n\n这条时机线值得记住：类体成员的 __set_name__ 先触发，随后才是 __init_subclass__。也就是说钩子运行时，类体里那些描述符已经知道自己叫什么名字，注册表可以安全地按属性名建键，这一点与直接在类体里写注册代码有本质区别。\n\n注册表之所以能用它实现，是因为钩子拿到的是刚造好、还没绑定到模块全局名的类对象。基类里放一个类级字典，钩子里写 cls.registry[cls.kind] = cls，任何子类一被定义就自动入表。相比之下元类要多写 __new__ 与 super 转发，还要处理元类冲突，收益相同而成本更高。\n\n失效边界集中在继承链。钩子只在子类创建时触发，基类自己不触发，所以注册表里查不到基类；通过三参数 type() 动态建类同样会触发，这一点与 class 语句没有差别；多继承时若某个基类实现了钩子却没有调用 super().__init_subclass__(**kwargs)，链就断在这里，排在它后面的兄弟基类钩子不会执行，而且不报错，只是静默少了一次登记。带关键字时更明显：钩子签名不接受多余关键字，class Child(Base, flag=True) 直接 TypeError。\n\n可验证结论三条：定义子类后注册表立刻多一条记录；基类名不在表里；把钩子里的 super 调用删掉，兄弟基类的注册逻辑就不再执行。",
      "source": null,
      "pitfalls": [
        "多继承时某个基类的钩子忘了调用 super().__init_subclass__(**kwargs)，兄弟基类的注册逻辑静默不执行，表里少一条也很难看出来",
        "以为 __init_subclass__ 会在基类自身定义时触发，于是在钩子里给基类补属性，结果基类永远拿不到",
        "子类 class 语句里写了额外关键字，基类钩子签名却没接收，定义处直接 TypeError，堆栈指向 class 那一行"
      ]
    },
    "objective": [
      {
        "id": "04-04-02-o1",
        "q": "关于 __init_subclass__ 与元类的关系，下列描述哪一项准确？",
        "options": [
          "__init_subclass__ 是元类的简化写法，内部仍会创建一个临时元类",
          "两者都在子类创建完成后被调用，能力完全等价，只是写法不同",
          "__init_subclass__ 是基类上的钩子，只能处理已造好的子类；元类参与造类全过程",
          "__init_subclass__ 只能用于单继承，元类才支持多继承"
        ],
        "answer": 2,
        "explain": "A 编了一个不存在的临时元类机制；B 夸大了能力，元类能改类体命名空间与造类方式，钩子只能改已有的类对象；D 与继承数量无关，多继承时钩子会沿 MRO 逐级调用。C 才对。",
        "tag": "concept"
      },
      {
        "id": "04-04-02-o2",
        "q": "在基类里定义 def __init_subclass__(cls, **kwargs) 时没有加 classmethod 装饰器，为什么第一个参数仍能拿到子类？",
        "options": [
          "因为解释器把它当隐式类方法绑定，由造类流程以子类为第一个实参调用",
          "因为类体里的函数默认就是类方法，与是否写装饰器无关",
          "因为子类创建时会自动把自身塞进所有父类函数的第一个形参",
          "因为 __init_subclass__ 这个名字被硬编码成静态方法"
        ],
        "answer": 0,
        "explain": "B 忽略了普通类体函数是实例方法这一事实，直接调用会缺 self；C 把所有父类函数都卷进来，实际只有钩子被专门调用；D 说反了，静态方法拿不到 cls。A 才对：隐式类方法绑定让 cls 指向子类。",
        "tag": "principle"
      },
      {
        "id": "04-04-02-o3",
        "q": "三个基类都实现了 __init_subclass__ 并各自做注册，其中一个实现里只写了 pass，没有调用 super()，后果是什么？",
        "options": [
          "整个 class 语句抛 TypeError，因为钩子链不完整",
          "三个注册都会执行，super 只影响属性查找，不影响钩子调用",
          "只有写了 pass 的那个生效，其余两个静默不执行",
          "排在它后面的兄弟基类钩子被跳过，注册表静默少记录"
        ],
        "answer": 3,
        "explain": "A 与实际相反，缺 super 不会报错，只是链断了；B 把钩子调用当成属性查找，钩子的传播正是靠 super 显式转发；C 顺序说反了，super 之前的代码仍会执行。D 才对：断链导致后续钩子被跳过。",
        "tag": "pitfall"
      },
      {
        "id": "04-04-02-o4",
        "q": "下面代码打印什么？\nclass Base:\n    registry = {}\n\n    def __init_subclass__(cls, **kwargs):\n        super().__init_subclass__(**kwargs)\n        Base.registry[cls.__name__] = cls\n\nclass Alpha(Base):\n    pass\n\nclass Beta(Alpha):\n    pass\n\nprint(list(Base.registry), 'Base' in Base.registry)",
        "options": [
          "['Alpha', 'Beta'] False",
          "['Base', 'Alpha', 'Beta'] True",
          "['Alpha'] False",
          "['Alpha', 'Beta'] True"
        ],
        "answer": 0,
        "explain": "B 以为基类自己也会被钩子处理，钩子只在子类创建时触发；C 漏掉间接子类，Beta 仍会沿 MRO 找到 Base 的钩子；D 把最后的判断弄反了，基类名从未入表。A 才对：Alpha 与 Beta 都登记，Base 不在表里。",
        "tag": "practice"
      },
      {
        "id": "04-04-02-o5",
        "q": "一个插件系统要求：任何继承 Plugin 的类一被定义就自动进入插件表，并且缺少 name 属性时在定义处立刻报错。最合适的实现方式是？",
        "options": [
          "在每个插件模块末尾手工调用 register(PluginClass)",
          "在 Plugin 里实现 __init_subclass__，检查 cls.name 并写入注册表",
          "写一个元类，在 __new__ 里检查并登记",
          "用 ABC 的 abstractmethod 声明 name，等实例化时报错"
        ],
        "answer": 1,
        "explain": "A 靠人工维护，漏写就静默失效；C 能力够但成本过高，为一个注册动作引入元类会连带元类冲突与调试负担；D 把报错时机推迟到实例化，不满足定义处报错。B 才对。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "04-04-02-s1",
        "task": "实现 Plugin 基类：子类定义时自动登记到 registry，缺少 name 属性或名字重复时在定义处抛错，并断言基类自身不入表、间接子类同样被登记。",
        "scaffold": "class Plugin:\n    registry = {}\n\n    def __init_subclass__(cls, **kwargs):\n        super().__init_subclass__(**kwargs)\n        # 在这里校验 name 并登记\n        pass\n\n\ndef main():\n    class Demo(Plugin):\n        name = 'demo'\n\n    print(Plugin.registry)\n\n\nif __name__ == '__main__':\n    main()",
        "solution": "class Plugin:\n    registry = {}\n\n    def __init_subclass__(cls, **kwargs):\n        super().__init_subclass__(**kwargs)\n        name = getattr(cls, 'name', None)\n        if not name:\n            raise TypeError(cls.__name__ + ' 必须定义非空的 name 属性')\n        if name in Plugin.registry:\n            raise ValueError('插件名重复: ' + name)\n        Plugin.registry[name] = cls\n\n\ndef main():\n    class Alpha(Plugin):\n        name = 'alpha'\n\n    class Beta(Alpha):\n        name = 'beta'\n\n    assert set(Plugin.registry) == {'alpha', 'beta'}\n    assert Plugin.registry['beta'] is Beta\n    assert 'Plugin' not in Plugin.registry\n    assert issubclass(Beta, Plugin)\n\n    try:\n        class NoName(Plugin):\n            pass\n    except TypeError as exc:\n        assert 'name' in str(exc)\n    else:\n        raise AssertionError('缺少 name 必须报错')\n\n    try:\n        class Dup(Plugin):\n            name = 'alpha'\n    except ValueError:\n        pass\n    else:\n        raise AssertionError('重复 name 必须报错')\n\n    assert len(Plugin.registry) == 2\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "子类定义后 registry 是否立刻出现对应条目，且键是 name 的值而不是类名",
          "缺少 name 与名字重复两种错误是否都在 class 语句处抛出",
          "基类 Plugin 自身是否不在 registry 里",
          "多一层继承的间接子类是否同样被登记，说明钩子沿 MRO 生效"
        ],
        "hints": [
          "先想清楚钩子拿到的 cls 是子类本身，校验与登记都应基于 cls 而不是基类",
          "用 getattr(cls, 'name', None) 判空，能同时覆盖未定义与定义为空串两种情况"
        ]
      }
    ]
  },
  "04-04-03": {
    "concept": {
      "oneLine": "元类替换的是造类那一步，能拿到类体执行期的命名空间并改写返回的类对象",
      "points": [
        "class Foo(metaclass=M) 时由 M 负责造 Foo，三步是 __prepare__ 拿命名空间、__new__ 造类、__init__ 收尾",
        "元类不在类的 MRO 里，它只决定类对象怎么被构造，方法查找永远不会走到元类上",
        "元类会被整条继承树继承，子类无法换成不兼容的元类，与第三方库混用时容易撞冲突",
        "__prepare__ 能返回自定义映射，这是唯一能在类体执行期间看到赋值顺序的手段"
      ],
      "terms": [
        {
          "name": "元类",
          "def": "用来创建类的类，默认是 type，通过 metaclass 关键字或继承传播到子类"
        },
        {
          "name": "__prepare__",
          "def": "元类上的钩子，在类体执行前返回一个映射作为类体命名空间"
        },
        {
          "name": "元类冲突",
          "def": "参与合成的基类元类彼此不兼容时抛出的 TypeError"
        },
        {
          "name": "类字典",
          "def": "类对象上保存方法与属性的映射，对外暴露为只读的 mappingproxy"
        }
      ]
    },
    "principle": {
      "body": "元类接管的是类怎么被造出来这一步。写 class Foo(metaclass=M) 时，解释器先调用 M.__prepare__(name, bases) 拿一个映射当类体命名空间，类体在这份映射里执行，所有赋值都写进去，然后调用 M(name, bases, namespace)，也就是 M.__new__ 造对象、M.__init__ 初始化。默认元类 type 的 __prepare__ 返回普通 dict，所以什么都不做时这三步与人手写 type() 完全一致。\n\n真正的能力差在 __prepare__。类体执行期间，命名空间是一个还在生长的映射，返回自定义的 dict 子类就能在 __setitem__ 里看到每个名字被赋值的顺序与次数。这是装饰器和 __init_subclass__ 都拿不到的信息，因为那时类体早已结束。ORM 靠这一点按声明顺序排字段，序列化框架靠它保留字段次序，字段被覆盖时也能留下痕迹。\n\n代价落在继承树上。元类由子类强制继承：一旦 Base 的元类是 M，任何 Base 的子类都必须是 M 的实例，想再混入另一个元类不同的基类，解释器在合成时抛元类冲突，没有任何运行期补救手段。这条约束会传染给使用你的库的下游，是元类最贵的部分。再加上元类的 __new__ 里通常要调 super().__new__(mcls, name, bases, ns)，漏掉 return 会让类名绑定到 None，报错点与真正原因隔了好几层栈帧。\n\n另有两条边界：元类不在 Foo.__mro__ 里，Foo.__mro__ 只含 Foo、基类和 object，所以元类上定义的方法不会被子类实例继承；元类也管不住类创建之后的修改，Foo.attr = 1 照样生效，除非自己实现 __setattr__ 拦截。\n\n可验证结论：type(Foo) is M 为真，isinstance(Foo, M) 为真，而 M not in Foo.__mro__ 也为真，三者同时成立才说明你理解了两层关系。",
      "source": null,
      "pitfalls": [
        "元类的 __new__ 忘了 return super().__new__(...)，类名被绑成 None，后续所有引用都在 None 上炸，堆栈指向使用处而非定义处",
        "给库的基类加元类，下游想混入另一个元类的基类时直接撞元类冲突，且无法在自己的代码里补救",
        "以为元类方法会被子类实例继承，把工具函数写在元类上，结果实例上根本找不到",
        "用元类做自动注册，测试里临时定义的类也被登记进全局表，用例之间互相污染"
      ]
    },
    "objective": [
      {
        "id": "04-04-03-o1",
        "q": "类 Foo 由元类 M 创建，关于 M 与 Foo 的关系，下列哪一项成立？",
        "options": [
          "M 出现在 Foo.__mro__ 里，排在基类之后",
          "M 只决定 Foo 如何被构造，不出现在 Foo.__mro__ 中",
          "M 是 Foo 的基类，所以 Foo 的实例能调用 M 上的方法",
          "M 与 Foo 无关，只有 type 能出现在类的类型位置上"
        ],
        "answer": 1,
        "explain": "A 与 C 都把元类当基类，而方法查找沿 __mro__ 走，元类不在其中；D 否认了自定义元类的存在，type(Foo) 完全可以返回 M。B 才对：元类只参与构造，不进入方法解析顺序。",
        "tag": "concept"
      },
      {
        "id": "04-04-03-o2",
        "q": "元类的 __prepare__ 相比 __init_subclass__，多出来的那部分能力是什么？",
        "options": [
          "能在类体执行期间观察命名空间的写入，因为命名空间由它提供",
          "能把子类自动登记进注册表，钩子完全做不到这件事",
          "能修改基类，钩子只能修改子类",
          "能让类支持多继承，钩子只支持单继承"
        ],
        "answer": 0,
        "explain": "B 说反了，注册是钩子的强项；C 编了一种不存在的修改权限，元类改的是被创建的类；D 与继承数量无关。A 才对：__prepare__ 的返回值得以在类体执行期间被逐次写入，顺序信息只在这里存在。",
        "tag": "principle"
      },
      {
        "id": "04-04-03-o3",
        "q": "元类 M 的 __new__ 写成 def __new__(mcls, name, bases, ns): mcls.mark = 1 却没有 return，随后 class Foo(metaclass=M): pass 会怎样？",
        "options": [
          "Foo 正常创建，只是失去标记属性",
          "解释器自动补上返回值，Foo 指向 type 新建的类",
          "class 语句抛 TypeError，提示元类返回值不合法",
          "Foo 被绑定成 None，之后任何 Foo.xxx 都抛 AttributeError"
        ],
        "answer": 3,
        "explain": "A 与 B 都假设解释器会兜底，元类的返回值就是类对象本身，没人替你补；C 不会在校验处报错，类型检查不发生在这里。D 才对：类名绑到 None，错误推迟到第一次使用。",
        "tag": "pitfall"
      },
      {
        "id": "04-04-03-o4",
        "q": "下面代码打印什么？\nclass Meta(type):\n    def __new__(mcls, name, bases, ns):\n        ns['tag'] = name.lower()\n        return super().__new__(mcls, name, bases, ns)\n\nclass Widget(metaclass=Meta):\n    pass\n\nprint(Widget.tag, type(Widget) is Meta, Meta in Widget.__mro__)",
        "options": [
          "widget True False",
          "widget True True",
          "widget False False",
          "抛错，因为 Widget 的定义里没有 tag 属性"
        ],
        "answer": 0,
        "explain": "B 把元类塞进了 MRO，而元类只负责构造；C 把 type(Widget) 判成非 Meta，实际上指定 metaclass 之后实例的类型就是它；D 忽略 __new__ 在类对象生成前改了命名空间。A 才对。",
        "tag": "practice"
      },
      {
        "id": "04-04-03-o5",
        "q": "框架需要按字段在类体里出现的先后顺序生成序列化布局，字段之间还可能重复赋值覆盖。最合适的实现是？",
        "options": [
          "用 __init_subclass__ 遍历 cls.__dict__ 收集字段名",
          "用装饰器在类定义后读取注解顺序",
          "用元类提供 __prepare__ 返回记录写入顺序的 dict 子类",
          "在 __init__ 里按实例属性赋值顺序推断字段次序"
        ],
        "answer": 2,
        "explain": "A 与 B 都在类体结束后才介入，普通 dict 只保留最终键集，覆盖与顺序信息已丢失；D 拿到的是实例属性，与类体声明顺序无关。C 才对：只有类体执行期间才能看到每次写入。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "04-04-03-s1",
        "task": "实现元类 FieldMeta：用 __prepare__ 记录类体中以下划线 f 开头属性的写入顺序，生成 fields 元组，并断言元类不出现在 MRO 中、子类继承元类、不兼容元类混用会撞冲突。",
        "scaffold": "class FieldMeta(type):\n    @classmethod\n    def __prepare__(mcls, name, bases, **kwargs):\n        # 返回一个能记录写入顺序的映射\n        return dict()\n\n    def __new__(mcls, name, bases, ns, **kwargs):\n        return super().__new__(mcls, name, bases, ns)\n\n\ndef main():\n    class Model(metaclass=FieldMeta):\n        f_a = 1\n        f_b = 2\n\n    print(getattr(Model, 'fields', None))\n\n\nif __name__ == '__main__':\n    main()",
        "solution": "class OrderedNamespace(dict):\n    \"\"\"记录以 f_ 开头的键被写入的先后顺序。\"\"\"\n\n    def __init__(self):\n        super().__init__()\n        self.field_order = []\n\n    def __setitem__(self, key, value):\n        if key.startswith('f_') and key not in self:\n            self.field_order.append(key)\n        super().__setitem__(key, value)\n\n\nclass FieldMeta(type):\n    @classmethod\n    def __prepare__(mcls, name, bases, **kwargs):\n        return OrderedNamespace()\n\n    def __new__(mcls, name, bases, ns, **kwargs):\n        fields = tuple(ns.field_order)\n        cls = super().__new__(mcls, name, bases, dict(ns))\n        cls.fields = fields\n        return cls\n\n\nclass Model(metaclass=FieldMeta):\n    f_id = 0\n    f_title = ''\n    ignored = 'x'\n    f_title = 'again'\n\n\nclass Child(Model):\n    f_extra = 1\n\n\ndef main():\n    assert Model.fields == ('f_id', 'f_title'), Model.fields\n    assert type(Model) is FieldMeta\n    assert isinstance(Model, FieldMeta)\n    assert FieldMeta not in Model.__mro__\n    assert Child.fields == ('f_extra',), Child.fields\n\n    other = type('Other', (type,), {})\n    try:\n        class Clash(Model, metaclass=other):\n            pass\n    except TypeError:\n        pass\n    else:\n        raise AssertionError('不兼容的元类必须撞冲突')\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "Model.fields 是否按类体中出现顺序给出 ('f_id', 'f_title')，且重复赋值不产生重复项",
          "能否用 type(Model) is FieldMeta 与 FieldMeta not in Model.__mro__ 同时说明两层关系",
          "子类 Child 是否继承元类并生成自己的 fields",
          "不兼容元类混用时是否真的抛 TypeError"
        ],
        "hints": [
          "顺序信息只在类体执行期间存在，__prepare__ 是唯一能拿到那段过程的位置",
          "先让 OrderedNamespace 只做一件事：在 __setitem__ 里追加新键，其余都交给 dict"
        ]
      }
    ]
  },
  "04-04-04": {
    "concept": {
      "oneLine": "属性访问先经过 __getattribute__ 这张网，只有它报缺失时才轮到 __getattr__ 兜底",
      "points": [
        "obj.x 实际调用 type(obj).__getattribute__(obj, 'x')，查找发生在类型上，实例字典里放同名函数无效",
        "默认实现的顺序是数据描述符、实例字典、非数据描述符与类属性，全落空才抛 AttributeError",
        "__getattr__ 只在上面那一步抛 AttributeError 后触发，因此它对已存在的属性完全不生效",
        "两者内部要读别的属性必须用 object.__getattribute__(self, name) 绕开自己，否则无限递归"
      ],
      "terms": [
        {
          "name": "__getattribute__",
          "def": "拦截全部属性访问的总入口，每次 obj.x 都会先走它"
        },
        {
          "name": "__getattr__",
          "def": "常规查找失败后才会被调用的兜底钩子，接收缺失的属性名"
        },
        {
          "name": "隐式特殊方法查找",
          "def": "解释器对 dunder 的查找直接走类型，不经过实例的 __getattr__"
        },
        {
          "name": "递归自调用",
          "def": "在钩子内部用 self.attr 读属性，导致再次进入同一个钩子"
        }
      ]
    },
    "principle": {
      "body": "obj.x 不是一个原子动作。解释器先取 type(obj)，在类型上找 __getattribute__，用 (obj, 'x') 调它。默认实现按固定顺序走：先在类型的 MRO 里找数据描述符，也就是同时定义了 __get__ 与 __set__ 或 __delete__ 的对象，命中就直接返回它的 __get__ 结果，实例字典被完全忽略；没有数据描述符就查实例 __dict__；再没有就取类上的非数据描述符或普通类属性；四处全空才抛 AttributeError。只有在这个 AttributeError 冒出之后，解释器才去类型上找 __getattr__，把属性名传进去取兜底值。\n\n把顺序记住就能解释一堆现象。property 是数据描述符，所以实例字典里同名键遮不住它；普通函数是非数据描述符，所以给实例赋一个同名属性会盖住方法。__getattr__ 只处理根本没有的名字，它对已有属性做任何加工都无效，想改已有属性的返回值只能上 __getattribute__ 或描述符。\n\n递归陷阱来自调用方式。在 __getattribute__ 里写 self.x，等价于再调一次自己，直接无限递归到 RecursionError；正确写法是 object.__getattribute__(self, name) 或 super().__getattribute__(name)，绕开覆盖层。__getattr__ 里访问同一个缺失名字同样会递归，因为它每次都重新触发自己。\n\n还有一条常被忽略：隐式特殊方法查找绕开实例层。obj + 1 走的是 type(obj).__add__，不会经过 __getattr__('__add__')，所以靠 __getattr__ 动态补运算符是行不通的。\n\n可验证结论：定义 __getattr__ 无条件返回 42 后，hasattr(obj, 任意名字) 恒为 True，这会让 copy 与 pickle 这类靠探测属性的库行为异常；而 __getattribute__ 在热路径上每次访问都多一层 Python 调用，用 timeit 能直接量出差距。",
      "source": null,
      "pitfalls": [
        "在 __getattribute__ 里用 self.attr 读内部状态，每次访问都重新进入自己，几十层后 RecursionError，堆栈全是同一行",
        "__getattr__ 无条件返回值，hasattr 恒为真，copy 与 pickle 探测到一堆假属性，序列化结果错乱甚至死循环",
        "以为 __getattr__ 能拦住已存在的属性，写了加工逻辑却发现一次都没执行，问题被误判成缓存",
        "指望 __getattr__ 动态提供 __add__ 之类的 dunder，运算符表达式完全不触发它，于是报不支持该运算"
      ]
    },
    "objective": [
      {
        "id": "04-04-04-o1",
        "q": "对一个普通对象 obj，__getattr__ 与 __getattribute__ 的触发条件分别是什么？",
        "options": [
          "两者都在每次属性访问时触发，只是调用顺序相反",
          "__getattribute__ 每次访问都触发，__getattr__ 只在常规查找抛 AttributeError 后触发",
          "__getattr__ 每次访问都触发，__getattribute__ 只在访问 dunder 时触发",
          "两者都只在属性不存在时触发，区别只在参数个数不同"
        ],
        "answer": 1,
        "explain": "A 把按需触发说成每次都触发，__getattr__ 对已有属性根本不执行；C 把两者对调，且 __getattribute__ 与 dunder 无关；D 抹掉了总入口这一层。B 才对：一个负责全部访问，一个只负责缺失兜底。",
        "tag": "concept"
      },
      {
        "id": "04-04-04-o2",
        "q": "默认的 __getattribute__ 实现在查实例字典之前先检查什么，为什么这个顺序重要？",
        "options": [
          "先检查实例字典，所以实例属性总能覆盖类上的任何定义",
          "先检查 __getattr__ 的返回值，再回头查实例字典",
          "先检查基类的字典，再查本类，最后才查实例",
          "先检查类上的数据描述符，所以 property 不会被实例字典里的同名键遮住"
        ],
        "answer": 3,
        "explain": "A 与 C 都把实例或基类的位置提前，实际数据描述符优先级最高；B 把兜底钩子放到最前，而它只在全部落空后才被调用。D 才对：数据描述符先行，正是 property 无法被实例覆盖的原因。",
        "tag": "principle"
      },
      {
        "id": "04-04-04-o3",
        "q": "下面这种写法会在运行时造成什么后果？\nclass Probe:\n    value = 1\n\n    def __getattribute__(self, name):\n        if name == 'value':\n            return self.value\n        return object.__getattribute__(self, name)",
        "options": [
          "正常返回 1，因为 value 是类属性，不会再次进入 __getattribute__",
          "抛 AttributeError，提示 value 不存在",
          "每次访问 value 都重新进入 __getattribute__，递归到 RecursionError",
          "返回 None，因为 self.value 在解析阶段被替换成常量"
        ],
        "answer": 2,
        "explain": "A 忽略了一点：读 self.value 与外部读 obj.value 走的是同一个入口；B 报的是递归错误而不是 AttributeError；D 编了个常量折叠机制，属性访问不会在编译期定型。C 才对，正确写法是 object.__getattribute__(self, 'value')。",
        "tag": "pitfall"
      },
      {
        "id": "04-04-04-o4",
        "q": "下面代码打印什么？\nclass Bag:\n    def __init__(self):\n        self.real = 1\n\n    def __getattr__(self, name):\n        return 'missing:' + name\n\nbag = Bag()\nprint(bag.real, bag.other, hasattr(bag, 'zzz'), getattr(bag, 'real', 'd'))",
        "options": [
          "1 missing:other True 1",
          "1 missing:other False 1",
          "1 抛 AttributeError True 1",
          "1 missing:other True d"
        ],
        "answer": 0,
        "explain": "B 把 hasattr 判成 False，实际它只看 __getattr__ 是否抛异常；C 忽略了兜底钩子会把缺失名字变成返回值；D 把 getattr 的默认值用错了位置，real 是存在的属性。A 才对。",
        "tag": "practice"
      },
      {
        "id": "04-04-04-o5",
        "q": "要给一个配置对象做属性回退：实例上已有就用已有的，缺失时才去环境变量里取。最合适的实现是？",
        "options": [
          "实现 __getattr__，只在常规查找失败时读环境变量",
          "实现 __getattribute__，在里面判断属性是否存在再回退",
          "把每个配置键都写成一个 property",
          "在 __init__ 里预先把所有环境变量灌进实例字典"
        ],
        "answer": 0,
        "explain": "B 会拦截全部访问，成本高且必须小心绕开递归；C 要求键集合固定，配置项一变就要改代码；D 把所有值提前物化，环境变化后读到的仍是旧值。A 才对：只在缺失时付费，已有属性不受干扰。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "04-04-04-s1",
        "task": "实现 LazyConfig（只在属性缺失时回退到内部字典）与 AccessLog（用 __getattribute__ 记录所有公开属性的访问），并断言两者都不会触发递归。",
        "scaffold": "class LazyConfig:\n    def __init__(self, values):\n        self._values = dict(values)\n\n    def __getattr__(self, name):\n        # 只对缺失属性生效\n        pass\n\n\ndef main():\n    cfg = LazyConfig({'port': 8000})\n    print(cfg.port)\n\n\nif __name__ == '__main__':\n    main()",
        "solution": "class LazyConfig:\n    \"\"\"缺失属性才回退到内部字典，已有属性不受干扰。\"\"\"\n\n    def __init__(self, values):\n        self._values = dict(values)\n\n    def __getattr__(self, name):\n        try:\n            return self._values[name]\n        except KeyError:\n            raise AttributeError(name) from None\n\n\nclass AccessLog:\n    \"\"\"拦截全部属性访问并记录公开属性名，内部取值绕开自身。\"\"\"\n\n    def __init__(self):\n        object.__setattr__(self, '_seen', [])\n        object.__setattr__(self, 'value', 7)\n\n    def __getattribute__(self, name):\n        seen = object.__getattribute__(self, '_seen')\n        if not name.startswith('_'):\n            seen.append(name)\n        return object.__getattribute__(self, name)\n\n\ndef main():\n    cfg = LazyConfig({'port': 8000, 'host': 'localhost'})\n    assert cfg.port == 8000\n    assert cfg.host == 'localhost'\n\n    cfg.port = 9000\n    assert cfg.port == 9000, '已有属性必须优先于回退字典'\n    assert cfg._values['port'] == 8000, '回退不应被写入'\n\n    try:\n        cfg.missing\n    except AttributeError:\n        pass\n    else:\n        raise AssertionError('缺失且无回退时必须抛 AttributeError')\n\n    log = AccessLog()\n    assert log.value == 7\n    assert log.value == 7\n    assert log._seen == ['value', 'value'], log._seen\n    assert '_seen' not in log._seen, '下划线属性不记录'\n\n    log.value = 9\n    assert log.value == 9\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "LazyConfig 在属性已存在时是否完全不进 __getattr__，赋值后读到的仍是新值",
          "缺失且字典里也没有时是否抛 AttributeError 而不是 KeyError",
          "AccessLog 内部读 _seen 是否用 object.__getattribute__ 绕开自身，没有递归",
          "下划线开头的属性是否确实不进入访问日志"
        ],
        "hints": [
          "先分清两种需求：只补缺失，还是审全部访问，这决定你该写哪个钩子",
          "凡是钩子内部要读自身状态，一律走 object.__getattribute__(self, name)，不要用点号"
        ]
      }
    ]
  },
  "04-04-05": {
    "concept": {
      "oneLine": "类属性上挂一个实现 __get__ 的对象，就能把该属性的读写过程整段接管",
      "points": [
        "描述符必须是类属性，挂在实例字典里不生效，因为协议只在类型上查找",
        "同时有 __set__ 或 __delete__ 的是数据描述符，只有 __get__ 的是非数据描述符，两者优先级不同",
        "数据描述符优先于实例字典，非数据描述符排在实例字典之后，这就是函数能被同名实例属性盖住的原因",
        "__set_name__ 在类创建时把属性名告诉描述符，省掉手写名字字符串，也让同一份描述符可以复用"
      ],
      "terms": [
        {
          "name": "数据描述符",
          "def": "定义了 __set__ 或 __delete__ 的描述符，优先级高于实例字典"
        },
        {
          "name": "非数据描述符",
          "def": "只定义 __get__ 的描述符，会被实例字典里的同名键覆盖"
        },
        {
          "name": "__set_name__",
          "def": "类创建时自动调用的钩子，把描述符所在属性的名字传进来"
        },
        {
          "name": "绑定方法",
          "def": "函数描述符在实例上取出的对象，已把实例固化进第一个参数"
        }
      ]
    },
    "principle": {
      "body": "描述符是属性访问的一个插入点。把实现了 __get__ 的对象放在类属性上，读 obj.attr 时解释器不会把那个对象原样给你，而是调用它的 __get__(obj, type(obj)) 并把返回值当作 obj.attr 的值。若还实现了 __set__，赋值 obj.attr = v 就走 __set__(obj, v)，实例字典全程不参与。共同点是这段协议只在类型上查找：把描述符对象塞进实例 __dict__，它就是个普通值。\n\n分类决定优先级。有 __set__ 或 __delete__ 的算数据描述符，它排在实例字典之前，所以 property 无法被实例属性覆盖；只有 __get__ 的算非数据描述符，排在实例字典之后，所以给实例赋一个同名属性就能盖住方法，这是 Python 允许把函数挂在实例上的底层原因，也是方法被意外遮蔽时最容易被忽略的解释。\n\n函数本身就是非数据描述符，它的 __get__ 返回绑定方法：把实例塞进第一个参数，self 由此而来。staticmethod 与 classmethod 是包了一层的描述符，前者返回原函数不做绑定，后者把类而不是实例塞进去。property 是数据描述符，内部把读、写、删分派到三个函数上。\n\n写描述符最常见的两个坑都在存储上。描述符实例是类属性，全类共享一份，值不能存在描述符自己身上，否则所有实例串味；正确做法是用 __set_name__ 记下属性名，然后读写 obj.__dict__[self.name]。另一个坑是在 __set__ 里写 obj.attr = value，赋值重新触发 __set__ 直到 RecursionError；写 self.name = value 则改的是描述符自身，不报错但数据全串。\n\n可验证结论：给实例赋同名属性后，非数据描述符失效而数据描述符仍生效；hasattr(type(desc), '__set__') 能直接判断类别；obj.method.__self__ is obj 说明函数确实被绑定了。",
      "source": null,
      "pitfalls": [
        "在 __set__ 里写 obj.attr = value，赋值重新触发 __set__，递归到 RecursionError 才停",
        "把值存在描述符实例的属性上，所有实例共享同一份数据，后赋值的把前面的覆盖掉",
        "只实现 __get__ 却指望它拦住赋值，实例字典一写就把描述符盖住，且没有任何报错",
        "把描述符对象塞进实例字典，协议根本不触发，读到的就是那个对象本身"
      ]
    },
    "objective": [
      {
        "id": "04-04-05-o1",
        "q": "判断一个描述符是数据描述符还是非数据描述符，依据是什么？",
        "options": [
          "看它是否实现了 __get__，实现了就是数据描述符",
          "看它是否实现了 __set__ 或 __delete__，实现了就是数据描述符",
          "看它挂在类上还是实例上，挂在类上的是数据描述符",
          "看它是否被 property 包装过，包装过的才算数据描述符"
        ],
        "answer": 1,
        "explain": "A 把 __get__ 当成判据，而所有描述符都有它；C 混淆了挂载位置与类别，两种描述符都必须挂在类上；D 把 property 当成唯一来源，任何类只要定义了 __set__ 都算。B 才对。",
        "tag": "concept"
      },
      {
        "id": "04-04-05-o2",
        "q": "给实例赋一个与类上方法同名的属性后，为什么 obj.method 拿到的是那个属性而不是绑定方法？",
        "options": [
          "因为函数是数据描述符，数据描述符排在实例字典之前",
          "因为实例赋值会删除类上的同名方法",
          "因为函数是非数据描述符，排在实例字典之后，被同名键遮住",
          "因为方法是特殊属性，实例一旦赋值就永久失效"
        ],
        "answer": 2,
        "explain": "A 把函数的类别说反了，函数只有 __get__，属于非数据描述符；B 赋值不会动类字典，其他实例照旧拿到方法；D 编了永久失效的规则。C 才对：非数据描述符让位于实例字典。",
        "tag": "principle"
      },
      {
        "id": "04-04-05-o3",
        "q": "描述符的 __set__ 里写成 self.value = val，而不是写 obj.__dict__[self.name] = val，会发生什么？",
        "options": [
          "抛 AttributeError，因为描述符不允许有实例属性",
          "赋值被静默丢弃，读取时永远返回 None",
          "每次赋值都重新进入 __set__，最终抛 RecursionError",
          "正常工作，只是值存到了描述符对象身上，所有实例共享一份"
        ],
        "answer": 3,
        "explain": "A 与 B 都假设这里会报错或丢弃，实际 self.value 只是往描述符实例上写普通属性，能成功；C 描述的是 obj.value = val 那种写法，那才会递归。D 才对，代价是所有实例共用一份值。",
        "tag": "pitfall"
      },
      {
        "id": "04-04-05-o4",
        "q": "下面代码打印什么？\nclass OnlyGet:\n    def __get__(self, obj, objtype=None):\n        return 'get'\n\nclass WithSet:\n    def __get__(self, obj, objtype=None):\n        return 'get'\n\n    def __set__(self, obj, value):\n        obj.__dict__['with_set'] = value\n\nclass Demo:\n    only_get = OnlyGet()\n    with_set = WithSet()\n\ndemo = Demo()\ndemo.only_get = 'instance'\ndemo.with_set = 'stored'\nprint(demo.only_get, demo.with_set, demo.__dict__)",
        "options": [
          "instance get {'only_get': 'instance', 'with_set': 'stored'}",
          "get get {'with_set': 'stored'}",
          "instance stored {'only_get': 'instance', 'with_set': 'stored'}",
          "instance get {'with_set': 'stored'}"
        ],
        "answer": 0,
        "explain": "B 忘了非数据描述符会被实例字典盖住；C 把数据描述符的 __get__ 结果当成存储值，实际它固定返回字符串；D 少了一个键，__set__ 确实把值写进了实例字典。A 才对。",
        "tag": "practice"
      },
      {
        "id": "04-04-05-o5",
        "q": "一个类有八个数值字段，都要求赋值时校验为正数，且后续每次赋值都要校验。最合适的做法是？",
        "options": [
          "为每个字段写一个 property 加 setter",
          "实现一个带校验的参数描述符，八个字段各挂一份",
          "在 __setattr__ 里判断字段名再校验",
          "用 dataclass 的 __post_init__ 统一校验"
        ],
        "answer": 1,
        "explain": "A 能实现但把同一段校验抄八遍，字段一多就失控；C 把所有字段的规则挤进一个分支，新增字段就改主逻辑；D 只在初始化时校验一次，后续赋值绕过去。B 才对：规则写一次，靠 __set_name__ 复用。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "04-04-05-s1",
        "task": "实现 Positive 与 ReadOnly 两个描述符：前者校验正数并借助 __set_name__ 把值存进实例字典，后者首次赋值后禁止再改，并用断言验证数据描述符与非数据描述符的优先级差异。",
        "scaffold": "class Positive:\n    def __set_name__(self, owner, name):\n        pass\n\n    def __get__(self, obj, objtype=None):\n        pass\n\n    def __set__(self, obj, value):\n        pass\n\n\ndef main():\n    print('scaffold')\n\n\nif __name__ == '__main__':\n    main()",
        "solution": "class Positive:\n    \"\"\"数据描述符：赋值时校验为正数，值存在实例字典里。\"\"\"\n\n    def __set_name__(self, owner, name):\n        self._name = '_' + name\n\n    def __get__(self, obj, objtype=None):\n        if obj is None:\n            return self\n        return obj.__dict__.get(self._name, 0)\n\n    def __set__(self, obj, value):\n        if isinstance(value, bool) or not isinstance(value, (int, float)):\n            raise TypeError('只接受数值')\n        if value \u003c= 0:\n            raise ValueError('必须是正数: ' + repr(value))\n        obj.__dict__[self._name] = value\n\n\nclass ReadOnly:\n    \"\"\"数据描述符：第一次赋值生效，之后再赋直接拒绝。\"\"\"\n\n    def __set_name__(self, owner, name):\n        self._name = '_' + name\n\n    def __get__(self, obj, objtype=None):\n        if obj is None:\n            return self\n        return obj.__dict__[self._name]\n\n    def __set__(self, obj, value):\n        if self._name in obj.__dict__:\n            raise AttributeError('只读字段: ' + self._name)\n        obj.__dict__[self._name] = value\n\n\nclass OnlyGet:\n    \"\"\"非数据描述符，用来对照优先级。\"\"\"\n\n    def __get__(self, obj, objtype=None):\n        return 'descriptor'\n\n\nclass Model:\n    amount = Positive()\n    ident = ReadOnly()\n    plain = OnlyGet()\n\n\ndef main():\n    model = Model()\n    model.amount = 3\n    assert model.amount == 3\n    model.amount = 5\n    assert model.amount == 5\n\n    try:\n        model.amount = -1\n    except ValueError:\n        pass\n    else:\n        raise AssertionError('负数必须被拒绝')\n\n    try:\n        model.amount = 'x'\n    except TypeError:\n        pass\n    else:\n        raise AssertionError('非数值必须被拒绝')\n\n    model.ident = 'abc'\n    assert model.ident == 'abc'\n    try:\n        model.ident = 'def'\n    except AttributeError:\n        pass\n    else:\n        raise AssertionError('只读字段第二次赋值必须失败')\n\n    assert model.plain == 'descriptor'\n    model.plain = 'shadowed'\n    assert model.plain == 'shadowed', '非数据描述符应被实例字典覆盖'\n\n    model.amount = 9\n    assert model.amount == 9, '数据描述符不受实例字典遮蔽'\n    assert hasattr(Model.amount, '__set__')\n    assert not hasattr(Model.plain, '__set__')\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "Positive 是否用 __set_name__ 取得属性名，值存进实例字典而不是描述符自身",
          "能否用一段赋值实验说明非数据描述符被实例字典覆盖、数据描述符不被覆盖",
          "ReadOnly 第二次赋值是否抛 AttributeError 而不是静默忽略",
          "类上访问描述符（obj 为 None）时是否返回描述符自身而不是报错"
        ],
        "hints": [
          "先判断你要写的是哪种描述符：需要拦住赋值就必须实现 __set__",
          "值一律写进 obj.__dict__[self._name]，绝不写进描述符实例的属性"
        ]
      }
    ]
  },
  "04-04-06": {
    "concept": {
      "oneLine": "进程里所有类和模块都是可变对象，改它们的字典立刻对现有实例生效",
      "points": [
        "setattr 改类字典后，方法解析在调用时才发生，已经创建的实例马上看到新行为",
        "给实例赋同名函数不会自动绑定 self，实例字典里的值是普通对象，不参与描述符协议",
        "内建类型与多数 C 扩展类型拒绝改属性，声明了 __slots__ 的类也只能写已声明的槽位",
        "from mod import func 复制的是引用，改 mod.func 影响不到已经导入的名字，补丁要打在调用方"
      ],
      "terms": [
        {
          "name": "猴子补丁",
          "def": "在运行时替换类或模块上的属性，用新实现顶替原实现"
        },
        {
          "name": "绑定方法",
          "def": "函数描述符在实例上取出的对象，已把实例固化进第一个参数"
        },
        {
          "name": "补丁点",
          "def": "被替换的那个名字所在的命名空间，决定补丁能否被使用方看到"
        },
        {
          "name": "还原",
          "def": "补丁退出时把原对象写回，否则调用方在后续代码里看到被污染的行为"
        }
      ]
    },
    "principle": {
      "body": "类和模块在运行期都是普通对象，Foo.bar = baz 就是往 Foo.__dict__ 里写一个键，对象本身没有被冻结。方法解析发生在调用那一刻：求值 obj.bar() 时，解释器按 type(obj) 的 MRO 找到 bar，再按函数描述符绑定 obj。所以补丁一旦写进类字典，已经存在的实例立刻用上新实现，不需要重建对象，也不需要重新导入模块。\n\n补丁的边界由三处决定。第一是目标可写性：int、str、list 这类内建类型和多数 C 扩展类型不允许加属性，setattr 直接抛 TypeError；声明了 __slots__ 的类只能写已声明的槽位，写别的名字抛 AttributeError。第二是引用位置：from mod import func 在导入时把函数对象复制进当前命名空间，此时改 mod.func 对已经绑定的本地名毫无影响，必须把补丁打在真正的调用点，或者让调用方通过模块属性访问。这是补丁看起来打了却没生效的头号原因，而且不报任何错。\n\n第三是绑定规则。把函数赋给类属性，取出来会走描述符绑定，self 自动传入；把函数赋给实例属性，取出来就是原函数，调用时没人替你塞 self，参数个数对不上就 TypeError。要造实例级绑定方法必须用 types.MethodType(fn, obj) 显式包一层。\n\n设计上 Python 允许这种自由，是因为类和模块的属性表本来就是可变的字典，语言没有额外的权限层。代价是补丁不可追踪：它在进程内生效、重启即消失、多实例部署时只改了一个进程，而且会污染所有使用该类的代码，包括测试之间互相干扰。\n\n可验证结论：setattr(int, 'x', 1) 抛 TypeError；from m import f 之后改 m.f，本地 f 不变；把函数补在类上时，obj.method.__self__ 仍是 obj。",
      "source": null,
      "pitfalls": [
        "把补丁打在定义模块上，调用方早已 from-import 拿到旧引用，补丁静默失效，行为一点没变",
        "手工 setattr 打完补丁不还原，同一进程里后续测试或请求继续跑被替换的实现，用例互相污染",
        "给实例直接赋一个 lambda 当方法，调用时 self 没被传入，参数个数不对抛 TypeError",
        "拿猴子补丁修线上问题，重启后补丁消失，同一个 bug 在下次发布时重新出现"
      ]
    },
    "objective": [
      {
        "id": "04-04-06-o1",
        "q": "猴子补丁与写一个子类，根本区别在哪里？",
        "options": [
          "子类会新建类型，补丁改的是原类对象，所以所有使用者立刻受影响",
          "补丁只能改方法，子类可以改属性和方法",
          "补丁在导入时生效，子类在运行时生效",
          "两者等价，补丁只是子类的一种语法糖"
        ],
        "answer": 0,
        "explain": "B 缩小了补丁的范围，属性同样能改；C 把生效时机说反，补丁正是运行期行为；D 抹掉了改原对象与造新对象这个本质差别。A 才对：补丁的作用域是所有持有该类引用的代码。",
        "tag": "concept"
      },
      {
        "id": "04-04-06-o2",
        "q": "为什么给类打完补丁后，之前创建的实例也立刻表现新行为？",
        "options": [
          "因为补丁会遍历所有实例并逐个更新它们的字典",
          "因为实例在创建时缓存了类字典的引用，补丁写的是同一份字典",
          "因为解释器在补丁后会自动重建所有存活实例",
          "因为方法解析在调用时按类型的 MRO 进行，实例只持有数据不持有方法"
        ],
        "answer": 3,
        "explain": "A 与 C 都编造了遍历或重建实例的机制，解释器不会做这种扫描；B 把缓存引用当成原因，关键在于实例本来就不保存方法，查找发生在调用那一刻。D 才对。",
        "tag": "principle"
      },
      {
        "id": "04-04-06-o3",
        "q": "在 a.py 里写 from util import now，随后在 b.py 里执行 util.now = fake，a.py 调用 now() 会怎样？",
        "options": [
          "调用 fake，因为补丁改的是同一个函数对象",
          "抛 ImportError，提示模块已被修改",
          "仍调用原实现，因为 from-import 已把旧引用复制进 a 的命名空间",
          "抛 AttributeError，提示 now 不存在"
        ],
        "answer": 2,
        "explain": "A 忘了导入时复制的是引用，改模块属性不会回头更新别人的命名空间；B 与 D 都不会发生，模块对象没有被冻结。C 才对，所以补丁必须打在 a.now 这个真正的调用点上。",
        "tag": "pitfall"
      },
      {
        "id": "04-04-06-o4",
        "q": "下面代码打印什么？\nclass Greeter:\n    def hi(self):\n        return 'orig'\n\ng = Greeter()\nGreeter.hi = lambda self: 'patched'\nfirst = g.hi()\ng.hi = lambda: 'instance'\nsecond = g.hi()\nthird = Greeter.hi(g)\nprint(first, second, third)",
        "options": [
          "patched instance patched",
          "patched patched patched",
          "orig instance patched",
          "抛 TypeError，因为实例上的 lambda 少一个参数"
        ],
        "answer": 0,
        "explain": "B 忽略了实例字典里的函数不会被绑定；C 忘了类属性已被替换，第一次调用拿到的是新实现；D 多虑了，实例上的 lambda 不传 self，正好零参数可调。A 才对。",
        "tag": "practice"
      },
      {
        "id": "04-04-06-o5",
        "q": "测试里需要让一段代码以为当前时间固定为某个值，且不能影响其他测试。最合适的做法是？",
        "options": [
          "直接给 time 模块的 time 函数赋值，测试结束后手工改回",
          "用 mock.patch 指向被测模块实际引用的名字，退出时自动还原",
          "在代码里加一个全局开关变量，测试时把它置位",
          "复制一份被测模块，只改副本里的时间调用"
        ],
        "answer": 1,
        "explain": "A 依赖人工还原，断言中途失败就永久污染后续用例；C 把测试专用分支塞进生产代码，长期维护成本高；D 复制模块后被测对象已不是你发布的那份代码。B 才对。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "04-04-06-s1",
        "task": "实现 patched 上下文管理器：临时替换对象属性并在正常与异常两种退出路径上精确还原，再用断言验证绑定规则与 MethodType 的差别。",
        "scaffold": "from contextlib import contextmanager\n\n\n@contextmanager\ndef patched(target, name, value):\n    # 替换 target 上的 name，退出时还原\n    yield\n\n\ndef main():\n    print('scaffold')\n\n\nif __name__ == '__main__':\n    main()",
        "solution": "import types\nfrom contextlib import contextmanager\n\n_MISSING = object()\n\n\n@contextmanager\ndef patched(target, name, value):\n    \"\"\"临时替换属性，退出时还原；原本不存在的属性会被删除。\"\"\"\n    original = getattr(target, name, _MISSING)\n    setattr(target, name, value)\n    try:\n        yield\n    finally:\n        if original is _MISSING:\n            delattr(target, name)\n        else:\n            setattr(target, name, original)\n\n\nclass Clock:\n    def now(self):\n        return 'real'\n\n\nclass Caller:\n    def read(self, clock):\n        return clock.now()\n\n\ndef main():\n    clock = Clock()\n    assert clock.now() == 'real'\n\n    with patched(Clock, 'now', lambda self: 'fake'):\n        assert clock.now() == 'fake', '补丁对已有实例立即生效'\n        assert Caller().read(clock) == 'fake'\n\n    assert clock.now() == 'real', '退出后必须还原'\n    assert 'extra' not in Clock.__dict__\n\n    with patched(Clock, 'extra', 1):\n        assert Clock.extra == 1\n    assert not hasattr(Clock, 'extra'), '原本没有的属性要删掉'\n\n    try:\n        with patched(Clock, 'now', lambda self: 'boom'):\n            raise RuntimeError('inner')\n    except RuntimeError:\n        pass\n    assert clock.now() == 'real', '异常路径同样要还原'\n\n    def free_function(*args):\n        return args\n\n    instance = Clock()\n    instance.detached = free_function\n    assert instance.detached(1) == (1,), '实例上的函数不绑定 self'\n\n    bound = types.MethodType(free_function, instance)\n    assert bound(1) == (instance, 1), 'MethodType 才造出绑定方法'\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "补丁是否对补丁之前创建的实例立即生效",
          "正常退出与异常退出两条路径是否都把原属性写回，原本不存在的属性是否被删除",
          "能否用一段实验说明实例上的函数不会自动绑定 self，而 MethodType 可以",
          "是否避免了只改定义模块、调用方已 from-import 导致补丁无效的那种写法"
        ],
        "hints": [
          "先想清楚补丁打的是哪个命名空间里的名字，而不是哪个函数的定义",
          "还原逻辑要覆盖异常路径，用 try/finally 而不是在 with 末尾顺序执行"
        ]
      }
    ]
  }
});
