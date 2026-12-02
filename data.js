/* 自动生成，请勿手改。真源：parts/*.json（由 scratch/merge-parts.mjs 合成）
   契约：tree{stages→topics→leaves} + content{<leafId>:{concept,principle,objective,subjective}} */
window.LANGTREE_STAGES = window.LANGTREE_STAGES || [];
window.LANGTREE_CONTENT = window.LANGTREE_CONTENT || {};

LANGTREE_STAGES.push({
  "id": "01",
  "title": "环境与语言地基",
  "sub": "解释器 · 语法骨架 · 数值与文本",
  "topics": [
    {
      "id": "01-01",
      "title": "解释器与工具链",
      "leaves": [
        {
          "id": "01-01-01",
          "t": "CPython 如何执行一个 .py",
          "n": "先编译成字节码再交给虚拟机，.pyc 只是缓存",
          "l": 1,
          "k": "把 .pyc 当成机器码"
        },
        {
          "id": "01-01-02",
          "t": "venv 与依赖隔离",
          "n": "每个项目一份 site-packages，互不污染",
          "l": 1,
          "k": "全局 pip install 装出一台机器的脏环境"
        },
        {
          "id": "01-01-03",
          "t": "python -m 与模块入口",
          "n": "-m 以模块方式运行，包内相对导入才生效",
          "l": 2,
          "k": "直接 python 包内文件导致 ImportError"
        },
        {
          "id": "01-01-04",
          "t": "pyproject.toml 与构建后端",
          "n": "现代唯一配置入口，替代 setup.py 的散装写法",
          "l": 2,
          "k": "pyproject 与 setup.py 双写，版本走两份"
        },
        {
          "id": "01-01-05",
          "t": "pip 的解析与依赖冲突",
          "n": "解析器回溯选版本，冲突时直接报错而不是悄悄降级",
          "l": 2,
          "k": "不加约束装出无法复现的环境",
          "isNew": true
        },
        {
          "id": "01-01-06",
          "t": "uv / poetry 与现代包管理",
          "n": "更快的解析与安装，底层仍走 PEP 517/518 构建协议",
          "l": 2,
          "k": "换工具不换锁文件语义，锁文件与声明打架",
          "isNew": true
        }
      ]
    },
    {
      "id": "01-02",
      "title": "语法骨架",
      "leaves": [
        {
          "id": "01-02-01",
          "t": "缩进即语法",
          "n": "用缩进表达块结构，没有花括号兜底",
          "l": 1,
          "k": "Tab 与空格混用触发 TabError"
        },
        {
          "id": "01-02-02",
          "t": "动态类型与鸭子类型",
          "n": "类型在运行时绑定，只看行为不看声明",
          "l": 1,
          "k": "以为类型注解会做运行时校验"
        },
        {
          "id": "01-02-03",
          "t": "真值与布尔上下文",
          "n": "空容器、0、None、空串都判假",
          "l": 1,
          "k": "用 == False 判断，漏掉 None 与空列表"
        },
        {
          "id": "01-02-04",
          "t": "LEGB 与作用域",
          "n": "局部→闭包→全局→内置，逐层向外找",
          "l": 2,
          "k": "函数内给全局变量赋值，直接变成局部变量"
        },
        {
          "id": "01-02-05",
          "t": "语句、表达式与赋值目标",
          "n": "表达式有值，语句不产生值；解包赋值先算右侧再逐个绑定",
          "l": 2,
          "k": "链式赋值让两个名字共享同一个可变对象",
          "isNew": true
        },
        {
          "id": "01-02-06",
          "t": "is 与 == 的边界",
          "n": "is 比身份，== 比值；小整数与字符串驻留让 is 偶尔碰巧为真",
          "l": 1,
          "k": "用 is 判断两个字符串或数字是否相等",
          "isNew": true
        }
      ]
    },
    {
      "id": "01-03",
      "title": "数值与文本",
      "leaves": [
        {
          "id": "01-03-01",
          "t": "int 任意精度与 float 精度",
          "n": "整数不溢出，浮点是 IEEE754 二进制近似",
          "l": 1,
          "k": "用 float 算金额"
        },
        {
          "id": "01-03-02",
          "t": "Decimal 与精确计算",
          "n": "十进制浮点，按上下文精度与舍入规则运算",
          "l": 2,
          "k": "Decimal 仍用浮点字面量构造，误差已带进来"
        },
        {
          "id": "01-03-03",
          "t": "str 与 bytes 的编码边界",
          "n": "str 是码点序列，bytes 是字节，靠编码互转",
          "l": 1,
          "k": "open 不写 encoding，跨平台乱码"
        },
        {
          "id": "01-03-04",
          "t": "f-string 与格式化",
          "n": "在字符串里直接嵌表达式，带格式说明符",
          "l": 1,
          "k": "格式说明符里的引号与嵌套表达式冲突"
        },
        {
          "id": "01-03-05",
          "t": "round 的银行家舍入",
          "n": "round 对 .5 取偶，不是四舍五入",
          "l": 2,
          "k": "用 round 做金额进位",
          "isNew": true
        },
        {
          "id": "01-03-06",
          "t": "Unicode 归一化与大小写",
          "n": "同一字形的不同码点归一化后才相等",
          "l": 3,
          "k": "直接比较用户输入里带重音的字符",
          "isNew": true
        }
      ]
    },
    {
      "id": "01-04",
      "title": "模块、导入与运行时",
      "leaves": [
        {
          "id": "01-04-01",
          "t": "import 的查找顺序",
          "n": "sys.modules 缓存 → 内置模块 → sys.path 逐项，命中即停",
          "l": 2,
          "k": "模块名与标准库重名被本地文件遮蔽",
          "isNew": true
        },
        {
          "id": "01-04-02",
          "t": "__init__.py 与命名空间包",
          "n": "普通包靠 __init__ 标记，PEP 420 允许没有 __init__ 的目录也是包",
          "l": 2,
          "k": "两个同名目录意外合并成一个包",
          "isNew": true
        },
        {
          "id": "01-04-03",
          "t": "循环导入的成因与解法",
          "n": "导入期执行模块顶层代码，互相引用就在半初始化状态下死锁",
          "l": 3,
          "k": "两个模块在顶层互相 import 常量",
          "isNew": true
        },
        {
          "id": "01-04-04",
          "t": "__name__ 与脚本入口",
          "n": "直接运行时 __name__ 是 __main__，被导入时是模块名",
          "l": 1,
          "k": "把可导入模块写成顶层就有副作用",
          "isNew": true
        },
        {
          "id": "01-04-05",
          "t": "sys 与运行时内省",
          "n": "sys.path / argv / modules 反映真实运行态，是排障第一现场",
          "l": 2,
          "k": "用 sys.path.insert 当依赖管理手段",
          "isNew": true
        },
        {
          "id": "01-04-06",
          "t": "importlib 与动态加载",
          "n": "按字符串路径加载模块，是插件与热加载的基础",
          "l": 3,
          "k": "动态加载后忘记注册进 sys.modules",
          "isNew": true
        }
      ]
    }
  ]
});

LANGTREE_STAGES.push({
  "id": "02",
  "title": "容器、推导式与迭代",
  "sub": "内置容器 · 推导式 · 迭代协议",
  "topics": [
    {
      "id": "02-01",
      "title": "内置容器",
      "leaves": [
        {
          "id": "02-01-01",
          "t": "list 与切片语义",
          "n": "动态数组，切片返回新列表，赋值可改长度",
          "l": 1,
          "k": "以为切片是视图，改它会影响原列表"
        },
        {
          "id": "02-01-02",
          "t": "dict 的哈希与保序",
          "n": "哈希表实现，3.7 起保证插入顺序",
          "l": 1,
          "k": "用可变对象当 key"
        },
        {
          "id": "02-01-03",
          "t": "set 与 frozenset",
          "n": "去重与集合运算，元素必须可哈希",
          "l": 1,
          "k": "往 set 里塞 list，直接 TypeError"
        },
        {
          "id": "02-01-04",
          "t": "tuple 与 namedtuple",
          "n": "不可变序列，元素都不可变时可作 dict 的 key",
          "l": 2,
          "k": "tuple 里放 list，整体就不可哈希"
        },
        {
          "id": "02-01-05",
          "t": "dict 的视图与合并",
          "n": "keys / values / items 是实时视图不是副本；| 与 update 语义不同",
          "l": 2,
          "k": "边遍历 dict 边改大小触发 RuntimeError",
          "isNew": true
        },
        {
          "id": "02-01-06",
          "t": "deque 与固定长度缓冲",
          "n": "两端 O(1)，list 头部插入是 O(n)",
          "l": 2,
          "k": "用 list.pop(0) 当队列用",
          "isNew": true
        }
      ]
    },
    {
      "id": "02-02",
      "title": "推导式与惰性求值",
      "leaves": [
        {
          "id": "02-02-01",
          "t": "三种推导式",
          "n": "列表/字典/集合推导式，一行完成过滤与变换",
          "l": 1,
          "k": "推导式里塞副作用，可读性崩塌"
        },
        {
          "id": "02-02-02",
          "t": "生成器表达式",
          "n": "圆括号版本，惰性产出，内存恒定",
          "l": 2,
          "k": "把生成器存下来复用，第二次是空的"
        },
        {
          "id": "02-02-03",
          "t": "嵌套顺序与条件过滤",
          "n": "for 的书写顺序就是嵌套层级，从左到右",
          "l": 2,
          "k": "把两个 for 的顺序写反，结果维度错位"
        },
        {
          "id": "02-02-04",
          "t": "海象运算符 :=",
          "n": "在条件或推导式里同时赋值与判断",
          "l": 2,
          "k": "在推导式里赋值给外部变量，作用域超出预期"
        },
        {
          "id": "02-02-05",
          "t": "推导式的作用域隔离",
          "n": "推导式有自己的作用域，循环变量不外泄",
          "l": 2,
          "k": "指望推导式里的变量泄漏出来接着用",
          "isNew": true
        },
        {
          "id": "02-02-06",
          "t": "条件表达式的优先级",
          "n": "x if c else y 是表达式，与推导式里 if 过滤是两回事",
          "l": 2,
          "k": "把三元表达式和推导式过滤条件混读",
          "isNew": true
        }
      ]
    },
    {
      "id": "02-03",
      "title": "迭代协议",
      "leaves": [
        {
          "id": "02-03-01",
          "t": "iter / next 协议",
          "n": "实现 __iter__ 与 __next__ 即可被 for 消费",
          "l": 2,
          "k": "同时实现 __getitem__ 与 __iter__ 时优先级搞错"
        },
        {
          "id": "02-03-02",
          "t": "解包与星号",
          "n": "a, *rest = seq；调用时 * 与 ** 展开参数",
          "l": 1,
          "k": "解包元素个数不匹配直接 ValueError"
        },
        {
          "id": "02-03-03",
          "t": "zip / enumerate / itertools",
          "n": "并行遍历、带下标遍历、组合与切片式迭代",
          "l": 2,
          "k": "zip 按最短截断，长度不一致会静默丢数据"
        },
        {
          "id": "02-03-04",
          "t": "sorted 与 key 函数",
          "n": "稳定排序，key 决定比较依据，可多级排序",
          "l": 1,
          "k": "key 返回混合类型（None 与 str）直接 TypeError"
        },
        {
          "id": "02-03-05",
          "t": "可迭代对象与迭代器的区别",
          "n": "__iter__ 返回迭代器，迭代器自身有 __next__ 且只能走一次",
          "l": 2,
          "k": "对同一个迭代器遍历第二次，结果是空的",
          "isNew": true
        },
        {
          "id": "02-03-06",
          "t": "切片与切片赋值",
          "n": "切片产生新对象，切片赋值可以增删改原列表",
          "l": 2,
          "k": "以为 lst[:] 是深拷贝",
          "isNew": true
        }
      ]
    },
    {
      "id": "02-04",
      "title": "对象模型与内存",
      "leaves": [
        {
          "id": "02-04-01",
          "t": "名字、引用与对象",
          "n": "变量是贴在对象上的名字，赋值只改绑定关系不复制对象",
          "l": 2,
          "k": "以为 b = a 把列表复制了一份",
          "isNew": true
        },
        {
          "id": "02-04-02",
          "t": "浅拷贝与深拷贝",
          "n": "copy 只复制一层容器，deepcopy 递归复制并处理循环引用",
          "l": 2,
          "k": "嵌套列表用 copy.copy 后内层仍联动",
          "isNew": true
        },
        {
          "id": "02-04-03",
          "t": "可变性作为参数契约",
          "n": "函数是否原地修改入参必须由签名和文档约定清楚",
          "l": 2,
          "k": "函数内部原地排序，悄悄改了调用方列表",
          "isNew": true
        },
        {
          "id": "02-04-04",
          "t": "弱引用与缓存释放",
          "n": "weakref 不增加引用计数，适合做对象旁路缓存",
          "l": 3,
          "k": "用普通 dict 做缓存导致对象永不回收",
          "isNew": true
        },
        {
          "id": "02-04-05",
          "t": "哈希与可变对象的冲突",
          "n": "可哈希要求哈希值在生命周期内不变，可变对象因此不可哈希",
          "l": 2,
          "k": "把 list 当 dict 的键",
          "isNew": true
        },
        {
          "id": "02-04-06",
          "t": "内存视图与零拷贝",
          "n": "memoryview / bytearray 让大块字节按视图读写而不复制",
          "l": 3,
          "k": "对大 bytes 反复切片，每刀都产生副本",
          "isNew": true
        }
      ]
    }
  ]
});

Object.assign(LANGTREE_CONTENT, {
  "01-01-01": {
    "concept": {
      "oneLine": "源码先编成与架构无关的字节码，再由虚拟机逐条解释，缓存只是编译结果的复用",
      "points": [
        "执行链路是源码、语法树、code object、字节码、虚拟机循环，任何一步失败都不会进入下一步。",
        "code object 携带常量、名字表与求值栈深度，是可被序列化复用的编译产物，不含任何机器指令。",
        ".pyc 只在 import 时写进 __pycache__，用 python 直接运行的主脚本不会产生缓存文件。",
        "字节码是 CPython 的实现细节，指令集随版本变化，换解释器版本必须重新编译。"
      ],
      "terms": [
        {
          "name": "字节码",
          "def": "CPython 虚拟机执行的低级指令序列，与 CPU 架构无关。"
        },
        {
          "name": "code object",
          "def": "编译产物，装着字节码、常量元组、名字表与求值栈深度。"
        },
        {
          "name": "求值栈",
          "def": "虚拟机内部维护的 PyObject 指针栈，指令从它上面取操作数。"
        },
        {
          "name": "__pycache__",
          "def": "存放 .pyc 的目录，文件名带解释器版本标签以避免误加载。"
        }
      ]
    },
    "principle": {
      "body": "执行 python app.py 时，CPython 读取源码字节流，先做词法分析与语法分析得到抽象语法树，再构建符号表并生成代码，为模块、函数、类分别产出 code object。code object 里装的是字节码、常量元组、名字表与求值栈深度，本身不含任何机器指令。\n\n执行发生在虚拟机主循环：解释器逐条取字节码，按操作码分派到对应的 C 实现，操作数栈随之压入与弹出。一次 x + 1 要经过取指令、解引用两个 PyObject、判断类型、调用数值加法、为新对象分配内存，因此比一条机器加法慢两个数量级。\n\n动因是分层解耦：先编译一次，语法错误在导入阶段就暴露；字节码与架构无关，同一份产物可在 x86 与 ARM 上共用。代价是放弃了为具体硬件做寄存器分配与指令选择的机会，这正是纯 Python 计算密集代码追不上 C 的原因。\n\n.pyc 只是缓存。导入时解释器比对源文件的修改时间与大小（哈希模式下比对源码哈希）判断缓存是否失效，命中就直接反序列化 code object 跳过编译。缓存文件名带解释器版本标签，因为指令集随版本变化，跨版本复用会读出错乱指令。用 python app.py 直接运行的主脚本走 __main__ 路径，不写 .pyc，它没有可被复用的导入身份。\n\n约束在于字节码不是稳定接口：3.11 起引入的自适应特化会在运行中改写热点指令，dis 的结果可能与源码直觉不一致，反编译也还原不出注释与排版。可验证结论有三个：删掉 __pycache__ 后程序行为不变，只多出首次导入的编译耗时；python -m py_compile 只产出缓存而不执行代码；.pyc 换到另一台机器仍需匹配版本的 CPython。",
      "source": null,
      "pitfalls": [
        "把 .pyc 当成机器码直接分发，目标机缺少匹配版本的 CPython 时仍然无法加载，而且反编译还原不出注释。",
        "以为删掉 __pycache__ 会改变程序行为，实际只影响首次导入的编译耗时，语义完全一致。",
        "用旧版本编译出的 .pyc 覆盖到新环境，解释器按标签拒绝加载并回退编译，增量部署的收益归零。"
      ]
    },
    "objective": [
      {
        "id": "01-01-01-o1",
        "q": "关于 CPython 执行 .py 文件时得到的编译产物，下列描述哪一项准确？",
        "options": [
          "编译产物是可被操作系统直接加载的机器码文件",
          "编译产物是带字节码与常量表的 code object，由虚拟机解释执行",
          "编译产物是语法树，虚拟机遍历语法树求值",
          "编译产物是中间表示，运行时再编译成机器码并缓存"
        ],
        "answer": 1,
        "explain": "A 把 .pyc 当成可执行二进制，它没有 ELF 或 PE 头部，操作系统无法直接加载；C 停在语法树阶段，CPython 会先把语法树降成字节码再执行；D 描述的是带即时编译的运行时的行为。B 准确对应 code object 的构成。",
        "tag": "concept"
      },
      {
        "id": "01-01-01-o2",
        "q": "CPython 在主循环里执行一条加法字节码时，实际发生了哪些事？",
        "options": [
          "直接调用 CPU 的加法指令，操作数栈由硬件维护",
          "取指令、分派到对应的 C 实现、解引用 PyObject 并新建结果对象",
          "先把整段字节码翻译成机器码，再一次性执行",
          "交给操作系统的动态链接器按符号解析后执行"
        ],
        "answer": 1,
        "explain": "A 混淆了虚拟机栈与硬件栈，CPython 的求值栈是 PyObject 指针数组；C 描述的是即时编译或提前编译流程，本解释器逐条分派；D 把普通字节码执行与动态链接混为一谈。B 描述的是取指、分派加对象操作的完整链路。",
        "tag": "principle"
      },
      {
        "id": "01-01-01-o3",
        "q": "同事把一个 .pyc 文件发给同事，说这样不必提供源码也能部署，这个做法的问题在哪？",
        "options": [
          "加载时仍要求匹配的解释器版本与字节码格式，且无法还原注释与排版",
          ".pyc 里保存的是源码副本，等于把源码一起发了出去",
          ".pyc 缺少常量表，运行时会重新编译源码补全",
          "只要目标机装了任意版本的 Python，.pyc 都能被加载执行"
        ],
        "answer": 0,
        "explain": "B 把缓存文件当成了源码容器，.pyc 存的是序列化后的 code object；C 方向相反，常量表就写在 code object 里；D 忽略了版本标签机制，跨版本缓存会被拒绝。A 指出了版本绑定这一真实约束。",
        "tag": "pitfall"
      },
      {
        "id": "01-01-01-o4",
        "q": "执行下面这段代码，输出是什么？\nimport dis\ndef f(x):\n    return x + 1\nprint(dis.dis(f) is None, f.__code__.co_consts)",
        "options": [
          "打印 False 与 (None, 1)，说明 dis 返回了函数对象本身",
          "打印 None 与 (1,)，说明常量表只保留被引用的常量",
          "打印 True 与 (None, 1)，说明 dis 无返回值且常量表含 None 占位",
          "抛 AttributeError，因为函数对象没有 __code__ 属性"
        ],
        "answer": 2,
        "explain": "A 把返回值判断反了，dis.dis 不返回函数；B 漏掉了文档字符串占位，co_consts 首位是 None；D 记错了属性名，函数对象确实带 __code__。C 两项都对：dis.dis 返回 None 并打印反汇编，co_consts 为 (None, 1)。",
        "tag": "practice"
      },
      {
        "id": "01-01-01-o5",
        "q": "交付一个纯 Python 内部工具，希望启动快且不暴露源码，部署机器的手动操作越少越好，最合适的做法是？",
        "options": [
          "只分发 .py 源码，让目标机用同版本解释器直接运行",
          "只分发预编译的 .pyc 并删除源码目录",
          "用 zipapp 把源码打成单文件，靠解释器执行",
          "用打包工具把解释器与代码冻结成独立可执行文件"
        ],
        "answer": 3,
        "explain": "A 满足同版本前提但直接暴露源码；B 的缓存文件与解释器版本强绑定，升级即失效且不是加密；C 只是打包方式，源码仍可从压缩包里解出。D 冻结解释器后不依赖目标机的 Python 版本，也隐藏了源码。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "01-01-01-s1",
        "task": "写脚本 dump_exec_model.py：把一段源码编译成模块级 code object，数出模块与函数的字节码指令数，再用 marshal 往返写入缓存文件并比较字节码是否一致。",
        "scaffold": "'''观察编译产物：编译、反汇编、常量表。'''\n\nimport dis\nimport marshal\nimport types\nfrom pathlib import Path\n\nSOURCE = '''\ndef add_one(x):\n    return x + 1\n'''\n\n\ndef compile_module(source):\n    '''返回 exec 模式下编译出的模块级 code object。'''\n    # 在这里补全编译调用\n    raise NotImplementedError\n\n\ndef find_function_code(module_code):\n    '''从 co_consts 里找出函数的 code object。'''\n    # 在这里补全查找逻辑\n    raise NotImplementedError\n\n\ndef main():\n    module_code = compile_module(SOURCE)\n    func_code = find_function_code(module_code)\n    print('函数常量表:', func_code.co_consts)\n    dis.dis(func_code)\n\n\nif __name__ == '__main__':\n    main()",
        "solution": "'''把源码编译成 code object，观察字节码，再用 marshal 做一次缓存往返。'''\n\nimport dis\nimport marshal\nimport types\nfrom pathlib import Path\n\nSOURCE = '''\ndef add_one(x):\n    return x + 1\n'''\n\n\ndef compile_module(source: str) -> types.CodeType:\n    return compile(source, '\u003cdemo>', 'exec')\n\n\ndef find_function_code(module_code: types.CodeType) -> types.CodeType:\n    for const in module_code.co_consts:\n        if isinstance(const, types.CodeType):\n            return const\n    raise LookupError('模块里没有函数定义')\n\n\ndef count_instructions(code: types.CodeType) -> int:\n    return sum(1 for _ in dis.get_instructions(code))\n\n\ndef roundtrip(module_code: types.CodeType, path: Path) -> bool:\n    path.write_bytes(marshal.dumps(module_code))\n    restored = marshal.loads(path.read_bytes())\n    return restored.co_code == module_code.co_code\n\n\ndef main() -> None:\n    module_code = compile_module(SOURCE)\n    func_code = find_function_code(module_code)\n    print('模块字节码指令数:', count_instructions(module_code))\n    print('函数字节码指令数:', count_instructions(func_code))\n    print('函数常量表:', func_code.co_consts)\n    print('求值栈深度:', func_code.co_stacksize)\n    dis.dis(func_code)\n\n    cache_path = Path('demo.cpython.pyc')\n    try:\n        print('marshal 往返后字节码一致:', roundtrip(module_code, cache_path))\n    finally:\n        cache_path.unlink(missing_ok=True)\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否说出模块级 code object 与函数 code object 在 co_consts 里的包含关系",
          "能否用 dis.get_instructions 数出指令条数，并解释 RESUME 这类指令的作用",
          "能否用 marshal 往返后比较 co_code，确认缓存不改变字节码内容",
          "能否说明主脚本直接运行时不产生 .pyc 的原因"
        ],
        "hints": [
          "先看 compile 的第三个参数，mode 取 exec 才对应整个模块。",
          "函数体不会出现在模块层的指令里，它以嵌套 code object 的形式存在于 co_consts。",
          "marshal 只负责序列化 code object 本身，路径与版本校验由导入系统负责。"
        ]
      }
    ]
  },
  "01-01-02": {
    "concept": {
      "oneLine": "每个环境一套独立的解释器入口与 site-packages，靠路径而非开关实现隔离",
      "points": [
        "venv 是一个目录：pyvenv.cfg 记录基础解释器位置，bin 或 Scripts 放解释器入口，另有一份 site-packages。",
        "激活脚本只改 PATH 与命令提示符，隔离效果来自解释器自身位置，与是否激活无关。",
        "全局 pip install 写进系统 site-packages，多个项目的版本需求在那里互相覆盖。",
        "环境目录不进版本库，只提交依赖声明与锁文件，换机器时按声明重建。"
      ],
      "terms": [
        {
          "name": "pyvenv.cfg",
          "def": "环境根目录的标记文件，记录 home 指向的基础解释器与版本。"
        },
        {
          "name": "site-packages",
          "def": "第三方包的安装目录，每个环境各有一份，是隔离的实际载体。"
        },
        {
          "name": "sys.base_prefix",
          "def": "基础解释器的安装前缀，与 sys.prefix 比较即可判断是否在环境内。"
        }
      ]
    },
    "principle": {
      "body": "venv 的本质是一个目录加一个标记文件。创建时，标准库把基础解释器可执行文件（Windows 是副本，类 Unix 系统是符号链接）放进环境的 bin 或 Scripts 目录，并在环境根目录写下 pyvenv.cfg，记录 home 指向的基础安装位置与版本。此后每次启动，解释器读取自己旁边的 pyvenv.cfg，把 sys.prefix 设为环境根目录、sys.base_prefix 设为 home 指向的安装。\n\nsite 模块据此构造 sys.path：只把 sys.prefix 下的 site-packages 加入搜索路径，跳过基础安装的那一份。这就是隔离的全部机制，判定依据是解释器自己的位置，与任何外部开关无关。激活脚本做的是另一件事：把环境的 bin 目录前置到 PATH、设置 VIRTUAL_ENV 变量、改命令提示符。它的价值是可读性，直接调用环境内的解释器绝对路径得到完全相同的 sys.path。\n\n这样设计是为了让隔离落在解释器自身上。若没有这层隔离，两个项目要求同一库的不同主版本时无解，而系统 Python 往往被操作系统工具依赖，随意升级会破坏系统组件，部分发行版因此给系统环境写了外部管理标记，直接 pip install 会被拒绝。\n\n隔离边界只在 Python 包这一层。venv 不隔离共享库、编译工具链与下载缓存，多个环境仍共用同一份基础解释器二进制，基础解释器被升级或删除，环境随即失效。它也不处理传递依赖的版本选择，那是解析器的职责，把隔离当成依赖管理会漏掉冲突问题。\n\n验证方式直接可测：在环境内执行一行打印 sys.prefix 与 sys.base_prefix 的代码，会看到两个不同路径；pip -V 显示的路径落在环境内；把 pyvenv.cfg 里的 include-system-site-packages 改成 true，基础安装的包会重新出现在 sys.path 里。",
      "source": null,
      "pitfalls": [
        "在激活了环境的终端里用 sudo 跑 pip，权限提升会切到 root 的环境，包装进系统目录，项目运行时仍报找不到模块。",
        "把整个 .venv 提交进仓库，几十兆二进制进版本库，换机器后内部的解释器链接全部失效。",
        "多个项目共用一个环境，A 项目升级公共库后 B 项目下次启动就因 API 变更崩溃。"
      ]
    },
    "objective": [
      {
        "id": "01-01-02-o1",
        "q": "关于虚拟环境与激活脚本的关系，下列说法哪一项正确？",
        "options": [
          "不执行激活脚本，环境内的解释器就无法使用自己的 site-packages",
          "激活脚本的作用是改 PATH 与提示符，直接调用环境内的解释器效果相同",
          "激活会把当前 shell 里的 Python 包复制进环境，形成隔离",
          "激活会修改全局 pip 的默认安装目录，退出后依然有效"
        ],
        "answer": 1,
        "explain": "A 把命令行的可见提示当成了机制本身，解释器按自身路径推导站点目录；C 混淆了复制与路径隔离，环境不复制任何包；D 错误地认为环境变量被持久化，激活只影响当前 shell。B 正确描述了 activate 的实际作用。",
        "tag": "concept"
      },
      {
        "id": "01-01-02-o2",
        "q": "CPython 启动时靠什么判断自己处在一个虚拟环境里？",
        "options": [
          "检查环境变量 VIRTUAL_ENV 是否存在",
          "检查当前工作目录下有没有 pyvenv.cfg",
          "读取可执行文件旁的 pyvenv.cfg，据此设置 sys.prefix 与 sys.base_prefix",
          "比对站点目录里的包数量与系统目录的差异"
        ],
        "answer": 2,
        "explain": "A 把 shell 的辅助变量当成判定依据，未激活时它不存在但解释器仍在环境内；B 找错了位置，标记文件在解释器所在目录；D 把结果当原因，包的数量不参与判定。C 描述的是 site 模块的实际逻辑。",
        "tag": "principle"
      },
      {
        "id": "01-01-02-o3",
        "q": "在已激活环境的终端里执行了 sudo pip install requests，随后项目运行时报 ModuleNotFoundError，最可能的原因是？",
        "options": [
          "环境里的 pip 版本过低，无法解析 requests 的依赖",
          "sudo 切到 root 的环境，包被装进系统 site-packages 而非当前环境",
          "requests 需要编译，缺少 C 编译器导致安装静默失败",
          "激活脚本把 pip 指向了下载缓存，安装没有落盘"
        ],
        "answer": 1,
        "explain": "A 把装到别处误判成解析问题，解析失败会给出冲突链；C 现代 requests 提供 wheel，缺编译器会明确报错；D 编造了 pip 指向缓存的行为。B 指出了权限提升导致的环境切换，是最常见成因。",
        "tag": "pitfall"
      },
      {
        "id": "01-01-02-o4",
        "q": "在虚拟环境内执行 python -c \"import sys; print(sys.prefix != sys.base_prefix, sys.path[0])\"，输出最可能是？",
        "options": [
          "False 与环境的 site-packages 路径",
          "False 与当前工作目录",
          "True 与环境内解释器的绝对路径",
          "True 与空字符串"
        ],
        "answer": 3,
        "explain": "A 把前缀判断反了，环境内 sys.prefix 与 base_prefix 不同；B 同样判断错误，且把站点目录当成了 path 首项；C 混淆了 sys.executable 与 sys.path[0]。D 两项都符合：-c 模式把 path 首项设为空串表示当前目录。",
        "tag": "practice"
      },
      {
        "id": "01-01-02-o5",
        "q": "一个仓库要同时支持 Python 3.10 与 3.12，依赖含需要编译的 C 扩展，团队要求开发者与 CI 装到完全一致的包，最合适的组合是？",
        "options": [
          "每个项目一个环境，依赖用带精确版本与哈希的锁文件固定",
          "所有项目共用一个全局环境，靠 pip install -U 保持最新",
          "只用一个环境装全部项目的依赖，减少重复下载",
          "依赖版本写在 README 里，安装时手工指定"
        ],
        "answer": 0,
        "explain": "B 会让不同项目的版本需求互相覆盖，且无法复现；C 与 B 同类，共享环境必然出现版本争用；D 依赖人的记忆，等同于没有约束。A 用环境隔离站点目录、用锁文件固定版本与哈希，两端一致。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "01-01-02-s1",
        "task": "写脚本 inspect_env.py：判断当前解释器是否运行在虚拟环境里，打印 sys.prefix、sys.base_prefix 与主要站点目录，并给出是否与基础安装共享 site-packages 的结论。",
        "scaffold": "'''判断当前解释器是否在虚拟环境中，并定位站点目录。'''\n\nimport sys\nimport sysconfig\n\n\ndef in_venv():\n    '''返回布尔值：当前解释器是否处在虚拟环境中。'''\n    # 在这里比较两个前缀\n    raise NotImplementedError\n\n\ndef primary_site_dir():\n    '''返回当前解释器使用的主要 site-packages 目录。'''\n    # 在这里读取 sysconfig 的路径表\n    raise NotImplementedError\n\n\ndef main():\n    print('sys.prefix     :', sys.prefix)\n    print('是否在虚拟环境 :', in_venv())\n    print('站点目录       :', primary_site_dir())\n\n\nif __name__ == '__main__':\n    main()",
        "solution": "'''判断当前解释器是否在虚拟环境中，并定位真实使用的站点目录。'''\n\nimport sys\nimport sysconfig\n\n\ndef in_venv() -> bool:\n    return sys.prefix != getattr(sys, 'base_prefix', sys.prefix)\n\n\ndef primary_site_dir() -> str:\n    paths = sysconfig.get_paths()\n    return paths.get('purelib') or paths.get('platlib') or ''\n\n\ndef shares_site_with_base() -> bool:\n    site_dir = primary_site_dir()\n    base = getattr(sys, 'base_prefix', '')\n    return bool(base) and site_dir.startswith(base)\n\n\ndef main() -> None:\n    site_dir = primary_site_dir()\n    base_prefix = getattr(sys, 'base_prefix', '\u003c缺失>')\n    print(f'解释器可执行文件 : {sys.executable}')\n    print(f'sys.prefix       : {sys.prefix}')\n    print(f'sys.base_prefix  : {base_prefix}')\n    print(f'是否在虚拟环境   : {in_venv()}')\n    print(f'主要站点目录     : {site_dir}')\n    print(f'与 base 共享站点 : {shares_site_with_base()}')\n    if in_venv():\n        print('结论             : 该解释器使用独立的 site-packages')\n    else:\n        print('结论             : 该解释器与系统共享 site-packages')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否用两个前缀的关系解释「是否在环境内」的判定，而不是检查环境变量",
          "能否指出站点目录落在哪个前缀下，并据此判断隔离是否成立",
          "能否在不激活环境的情况下，用解释器绝对路径复现同样的输出",
          "能否说明 pyvenv.cfg 里的 include-system-site-packages 改成 true 后会发生什么"
        ],
        "hints": [
          "venv 会把 sys.prefix 指向环境根目录，而 sys.base_prefix 仍指向原始安装。",
          "sysconfig.get_paths() 返回的字典里，purelib 是纯 Python 包的安装目录。",
          "判断共享时看站点目录是否落在 base_prefix 之下，而不是看包的数量。"
        ]
      }
    ]
  },
  "01-01-03": {
    "concept": {
      "oneLine": "让导入系统按模块名接管入口，包上下文因此成立，相对导入才有父包可解析",
      "points": [
        "python -m pkg.mod 经由导入系统定位模块，把它以 __main__ 身份执行，__package__ 被设为 pkg。",
        "直接运行 python pkg/mod.py 时 __package__ 为空，相对导入在编译期就失败。",
        "-m 模式下 sys.path[0] 是当前工作目录，直接运行时是脚本所在目录，这决定了模块能否被找到。",
        "python -m pkg 会执行 pkg/__main__.py，这是包对外暴露命令行的约定入口。"
      ],
      "terms": [
        {
          "name": "__main__ 模块",
          "def": "以主程序身份执行的模块，其 __name__ 被设为字符串 __main__。"
        },
        {
          "name": "__package__",
          "def": "模块所属包名，相对导入据此计算父包；作为脚本直接运行时为空。"
        },
        {
          "name": "sys.path[0]",
          "def": "解释器最先搜索的目录，-m 模式下是当前工作目录。"
        },
        {
          "name": "__main__.py",
          "def": "包目录下的可选入口文件，执行 python -m 包名 时被运行。"
        }
      ]
    },
    "principle": {
      "body": "python -m pkg.mod 走的是导入系统，而不是文件执行路径。启动后，运行器按模块名找到对应的 spec，创建模块对象并注册到 sys.modules 的 __main__ 位置，把 __name__ 设为 __main__、__package__ 设为父包名 pkg，然后执行 code object。因为整个过程经过包机制，pkg/__init__.py 会在模块体执行前先被导入，__package__ 有值，相对导入在编译期转换出的绝对名才有父包可解析。\n\n直接执行 python pkg/mod.py 时，解释器把 pkg/mod.py 所在目录放进 sys.path[0]，把文件当作独立脚本编译执行，__package__ 为空，__name__ 仍是 __main__。相对导入在编译阶段就要求有父包上下文，此时直接抛出 ImportError: attempted relative import with no known parent package，模块体一行都跑不到。\n\n两者在 sys.path[0] 上也不同：-m 模式下它是当前工作目录，直接运行时它是脚本所在目录。这个差异意味着 -m 必须在能找到包的目录里执行，而直接运行则把脚本目录变成导入根，这正是本地能跑、装完就崩的常见来源。\n\n设计动因是给包内模块一个官方入口。包内代码需要包上下文才能用相对导入，也需要能 import 同包其它模块；没有 -m 时只能靠 sys.path.insert 或把项目根手工塞进环境变量，这类写法在打包安装后失效。-m 还把 python -m venv、python -m json.tool、python -m pytest 统一成同一种调用形态，工具不必额外提供命令行脚本。\n\n边界在副作用：-m 会先导入父包，pkg/__init__.py 里的注册、读配置、建连接都会先执行，测试时容易连到真实资源。可验证结论有两组：python -m pkg.mod 打印出的 __package__ 是 pkg，python pkg/mod.py 打印为空或直接抛 ImportError；建好 pkg/__main__.py 后，python -m pkg 会执行它。",
      "source": null,
      "pitfalls": [
        "在包内模块顶部写相对导入，然后用 python pkg/mod.py 运行，直接报 ImportError: attempted relative import with no known parent package。",
        "用 -m 跑测试或脚本时忽略父包 __init__.py 会先执行，结果连上了真实数据库或改了全局状态。",
        "在错误的目录下执行 -m，当前目录不是搜索起点，模块根本找不到，报 No module named。"
      ]
    },
    "objective": [
      {
        "id": "01-01-03-o1",
        "q": "python -m pkg.mod 与 python pkg/mod.py 的关键差别是什么？",
        "options": [
          "前者先把当前目录放进 sys.path[0] 并把模块作为 __main__ 执行，包上下文完整",
          "前者会生成字节码缓存，后者不产生任何编译产物",
          "前者只能运行包，不能运行单文件模块",
          "前者执行更快，因为跳过了语法分析阶段"
        ],
        "answer": 0,
        "explain": "B 把缓存产物当成两种方式的分界，两者都要编译；C 说反了范围，-m 同样能跑单文件模块；D 编造了跳过解析的优化，-m 仍要编译。A 点出了 sys.path[0] 与 __package__ 这两个实质差异。",
        "tag": "concept"
      },
      {
        "id": "01-01-03-o2",
        "q": "以 -m 方式运行时，模块里的相对导入 from . import util 为什么能成立？",
        "options": [
          "解释器把当前目录当作包根，自动把所有子目录登记为包",
          "运行器把 __package__ 设成父包名，相对导入据此解析出绝对模块名",
          "相对导入在 -m 下被改写成基于文件路径的导入",
          "只要目标文件存在，相对导入在任何运行方式下都成立"
        ],
        "answer": 1,
        "explain": "A 混淆了路径与包身份，目录不会被自动登记为包；C 编造了路径改写机制，相对导入在编译期就转成绝对名；D 与事实相反，直接跑文件会报无父包。B 正确：__package__ 提供解析所需的包上下文。",
        "tag": "principle"
      },
      {
        "id": "01-01-03-o3",
        "q": "在 pkg/mod.py 顶部写 from . import util，执行 python pkg/mod.py 报 no known parent package，原因是？",
        "options": [
          "缺少 __init__.py，包没有被正确标记",
          "util 模块里有语法错误，导入时被提前中断",
          "作为脚本直接运行时 __package__ 为空，相对导入没有父包可解析",
          "相对导入只允许出现在包的 __init__.py 中"
        ],
        "answer": 2,
        "explain": "A 把包标记当成原因，即使有 __init__.py 也同样报错；B 的报错文本不同，语法错误会指明行号；D 与实际语法规则不符。C 指出了 __package__ 缺失这一直接成因。",
        "tag": "pitfall"
      },
      {
        "id": "01-01-03-o4",
        "q": "pkg/__init__.py 里写 print('init')，pkg/mod.py 里写 print(__name__, __package__)，执行 python -m pkg.mod 的输出是？",
        "options": [
          "先打印 init，再打印 __main__ pkg",
          "先打印 __main__ pkg，再打印 init",
          "只打印 __main__ pkg，__init__ 不会被执行",
          "先打印 init，再打印 pkg.mod pkg"
        ],
        "answer": 0,
        "explain": "B 把顺序颠倒了，父包必须在目标模块执行前完成导入；C 漏掉了 -m 触发父包导入这一步；D 弄错了 __name__，以主程序身份运行时它被改成 __main__。A 两项都对：先导入父包，再执行模块。",
        "tag": "practice"
      },
      {
        "id": "01-01-03-o5",
        "q": "包的入口逻辑写在 pkg/cli.py 的 main() 里，团队希望用户执行 python -m pkg 就能启动，应当怎么做？",
        "options": [
          "在 pkg/cli.py 里加 if __name__ == '__main__' 分支",
          "在项目根新建 pkg.py 作为启动脚本",
          "让用户执行 python pkg/cli.py，并接受相对导入报错",
          "新增 pkg/__main__.py，在其中导入并调用 cli.main()"
        ],
        "answer": 3,
        "explain": "A 的守卫只在直接运行该文件时触发，python -m pkg 不会执行 cli.py；B 会与包同名冲突，导入时遮蔽包；C 会因缺少包上下文而在相对导入处失败。D 才是 -m 运行包的约定入口。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "01-01-03-s1",
        "task": "写脚本 build_and_probe.py：用标准库生成一个最小包（含 __init__.py、util.py、__main__.py），再分别以 python -m 和直接运行文件两种方式执行，打印并对比 __name__、__package__ 与 sys.path[0]。",
        "scaffold": "'''生成一个最小包，对比 -m 与直接运行的差异。'''\n\nimport os\nimport subprocess\nimport sys\nimport tempfile\nfrom pathlib import Path\n\nMAIN_SOURCE = '''\nimport sys\n\nfrom . import util\n\nprint('__package__ :', __package__)\nprint('util.VALUE  :', util.VALUE)\n'''\n\n\ndef build_package(root):\n    '''在 root 下创建 demo_pkg，返回包目录。'''\n    # 在这里写三个文件\n    raise NotImplementedError\n\n\ndef run(args, cwd):\n    '''用当前解释器执行 args，返回退出码与输出。'''\n    # 在这里调用 subprocess\n    raise NotImplementedError\n\n\ndef main():\n    with tempfile.TemporaryDirectory() as tmp:\n        root = Path(tmp)\n        pkg = build_package(root)\n        print(run(['-m', 'demo_pkg'], root))\n        print(run([str(pkg / '__main__.py')], root))\n\n\nif __name__ == '__main__':\n    main()",
        "solution": "'''生成一个最小包，用 -m 与直接运行两种方式对比包上下文。'''\n\nimport os\nimport subprocess\nimport sys\nimport tempfile\nfrom pathlib import Path\n\nINIT_SOURCE = '# 演示用最小包\\n'\nUTIL_SOURCE = 'VALUE = 42\\n'\nMAIN_SOURCE = '''\\\nimport sys\n\nfrom . import util\n\n\ndef main() -> None:\n    print('__name__    :', __name__)\n    print('__package__ :', __package__)\n    print('sys.path[0] :', repr(sys.path[0]))\n    print('util.VALUE  :', util.VALUE)\n\n\nmain()\n'''\n\n\ndef build_package(root: Path) -> Path:\n    pkg = root / 'demo_pkg'\n    pkg.mkdir()\n    (pkg / '__init__.py').write_text(INIT_SOURCE, encoding='utf-8')\n    (pkg / 'util.py').write_text(UTIL_SOURCE, encoding='utf-8')\n    (pkg / '__main__.py').write_text(MAIN_SOURCE, encoding='utf-8')\n    return pkg\n\n\ndef run(args: list[str], cwd: Path) -> tuple[int, str]:\n    env = {**os.environ, 'PYTHONIOENCODING': 'utf-8', 'PYTHONUTF8': '1'}\n    result = subprocess.run(\n        [sys.executable, *args],\n        cwd=cwd,\n        capture_output=True,\n        encoding='utf-8',\n        errors='replace',\n        env=env,\n    )\n    return result.returncode, (result.stdout + result.stderr).strip()\n\n\ndef main() -> None:\n    with tempfile.TemporaryDirectory() as tmp:\n        root = Path(tmp)\n        pkg = build_package(root)\n\n        code_m, out_m = run(['-m', 'demo_pkg'], root)\n        print('=== python -m demo_pkg ===')\n        print(f'退出码 {code_m}')\n        print(out_m)\n\n        code_f, out_f = run([str(pkg / '__main__.py')], root)\n        print('=== python demo_pkg/__main__.py ===')\n        print(f'退出码 {code_f}')\n        print(out_f.splitlines()[-1] if out_f else '')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否对比两种方式下 __package__ 的值，并解释它为何决定相对导入是否成立",
          "能否说出 -m 模式下 sys.path[0] 是当前目录，而直接运行时是脚本所在目录",
          "能否解释父包 __init__.py 在 -m 场景下会先执行，并指出这带来的副作用风险",
          "能否说明为什么直接运行包内文件时 __name__ 仍是 __main__ 却依然导入失败"
        ],
        "hints": [
          "subprocess 调用时把 cwd 设为临时根目录，-m 才能找到 demo_pkg。",
          "子进程的输出编码要显式约定，否则跨平台读回中文可能解码失败。",
          "直接运行文件时模块体的第一行相对导入就会失败，所以输出只剩最后一行错误信息。"
        ]
      }
    ]
  },
  "01-01-04": {
    "concept": {
      "oneLine": "一份 TOML 同时声明构建方式与包元数据，由独立后端完成实际的构建动作",
      "points": [
        "[build-system] 的 requires 与 build-backend 决定用哪个后端、装什么才能构建。",
        "[project] 按 PEP 621 声明 name、version、dependencies 与 requires-python 等元数据。",
        "元数据与构建逻辑分离后，工具可以在不执行代码的前提下读取依赖信息。",
        "version 只能来自静态值或 dynamic 二选一，两处都写属于配置错误。"
      ],
      "terms": [
        {
          "name": "build backend",
          "def": "实现 PEP 517 钩子的包，负责把源码树变成 wheel 或 sdist。"
        },
        {
          "name": "PEP 621",
          "def": "规定 [project] 表中标准元数据字段应当怎么写。"
        },
        {
          "name": "wheel",
          "def": "预构建的分发包，安装时只解压，不执行构建脚本。"
        },
        {
          "name": "sdist",
          "def": "源码分发包，目标机安装时要再走一次构建。"
        }
      ]
    },
    "principle": {
      "body": "pyproject.toml 解决两件事：构建过程怎么被调用，以及包本身是什么。前者写在 [build-system]，用 requires 列出构建依赖、用 build-backend 指向实现 PEP 517 钩子的模块；后者写在 [project]，用 PEP 621 规定的字段声明 name、version、dependencies、requires-python 与可选依赖分组。\n\npip 拿到项目目录后先读 [build-system]。有 requires 时，它建一个临时隔离环境，把 requires 里的依赖装进去，再在该环境里导入 build-backend 指定的模块，调用 build_wheel 钩子。后端负责把源码树变成符合 wheel 命名规范的产物，前端完全不关心后端是 setuptools、hatchling 还是 poetry-core。缺少 [build-system] 时前端会走 legacy 回退路径，具体行为随 pip 版本浮动。\n\n动因是旧方案把元数据与构建逻辑都塞进 setup.py，安装即执行任意代码，仓库索引无法静态审查；而且 import setuptools 之前得先有 setuptools，形成先后依赖。把 requires 显式写进配置，等于把构建前置条件固化；把元数据抽成声明式表，则让依赖分析、镜像与审计工具能在不执行代码的前提下读到版本与依赖。\n\n约束是字段唯一性：version 要么给静态值，要么写进 dynamic 由后端提供，两者同时出现属于配置错误。requires-python 与分类器里的版本声明可能互相矛盾，安装时只有 requires-python 参与候选过滤。产物分两种：wheel 是安装单元，安装时只解压；sdist 携带源码，目标机安装时还要再构建一次，构建环境不同就可能装出不同结果。\n\n验证方式很直接：pip wheel . --no-deps 只产出 wheel 不改动当前环境；pip install -e . 之后用 importlib.metadata.version 读到的版本应等于 pyproject 里写的值；把 dependencies 改一行再装，依赖会被重新解析并落盘。",
      "source": null,
      "pitfalls": [
        "pyproject 与 setup.py 同时写 version 与 install_requires，构建以 pyproject 为准，setup.py 里那份成了永不生效的假真相。",
        "只在 [build-system].requires 写 setuptools 却没写 build-backend，不同 pip 版本回退策略不同，本地与 CI 的构建行为分叉。",
        "把 version 同时写成静态值和 dynamic 条目，构建直接失败，报错指向元数据不一致。"
      ]
    },
    "objective": [
      {
        "id": "01-01-04-o1",
        "q": "pyproject.toml 里 [build-system] 与 [project] 两张表分别承担什么职责？",
        "options": [
          "前者声明构建所需依赖与后端，后者声明包的元数据与运行依赖",
          "前者声明运行依赖，后者声明构建工具版本",
          "两者等价，写一张即可，另一张是为了兼容旧工具",
          "前者只在发布到索引时读，后者只在本地安装时读"
        ],
        "answer": 0,
        "explain": "B 把两者职责对调，运行依赖属于 [project]；C 抹掉了区分，缺 [build-system] 会走回退路径；D 编造了场景差异，安装与发布都会读这两张表。A 准确：一张管怎么构建，一张管是什么。",
        "tag": "concept"
      },
      {
        "id": "01-01-04-o2",
        "q": "pip 安装一个带 [build-system] 的项目时，构建依赖是怎么被满足的？",
        "options": [
          "直接使用当前环境的包，缺失就让用户手动安装",
          "创建隔离环境，先装 requires 里列的依赖，再在其中调用 build-backend",
          "把 requires 里的依赖装进目标 site-packages，安装完成后保留",
          "由 pip 自己内置全部构建工具，忽略 requires 声明"
        ],
        "answer": 1,
        "explain": "A 是旧行为，也是缺依赖报错的来源；C 混淆了构建期与运行期依赖，构建依赖不该留在目标环境；D 与事实相反，pip 不会内置所有后端。B 描述的是 PEP 517 的隔离构建流程。",
        "tag": "principle"
      },
      {
        "id": "01-01-04-o3",
        "q": "pyproject.toml 写 version = '1.2.0'，setup.py 里又写 version='1.1.0'，装到的版本号会是？",
        "options": [
          "两份都进元数据，可能出现两个版本号",
          "取两者中较大的那个，避免版本回退",
          "pyproject 的 1.2.0 生效，setup.py 那份不再参与构建",
          "构建直接失败，因为版本冲突无法确定"
        ],
        "answer": 2,
        "explain": "A 想当然地认为两份都会被读取，实际只有一份进 wheel；B 编造了取大值规则；D 过于绝对，构建不会因此失败。C 正确：元数据以 pyproject 为准，setup.py 里那份成为不生效的假真相。",
        "tag": "pitfall"
      },
      {
        "id": "01-01-04-o4",
        "q": "pyproject.toml 的 [project] 里同时写了 version = '2.0.0' 和 dynamic = ['version']，构建时会发生什么？",
        "options": [
          "正常构建，dynamic 只是给工具看的提示",
          "构建成功，动态版本会覆盖静态版本",
          "构建成功，但版本号退回到 0.0.0",
          "构建失败，version 静态值与 dynamic 声明互斥"
        ],
        "answer": 3,
        "explain": "A 低估了校验，元数据一致性由前端与后端共同检查；B 与互斥规则相反，不能既静态又动态；C 编造了默认版本号行为。D 正确：PEP 621 规定字段只能二选一，同时出现属于配置错误。",
        "tag": "practice"
      },
      {
        "id": "01-01-04-o5",
        "q": "一个内部库要同时产出 sdist 与 wheel，且不希望安装时执行任意代码，构建配置应当怎么组织？",
        "options": [
          "只用 setup.py，把元数据写在 setup() 调用里",
          "用 setup.cfg 承载元数据，不写 pyproject",
          "在 pyproject 里声明元数据与 build-backend，用声明式后端构建",
          "手工打包 zip 并改名成 .whl 分发"
        ],
        "answer": 2,
        "explain": "A 会让安装期执行代码，正是要避免的做法；B 缺少构建协议声明，pip 仍会回退到 legacy 路径；D 的 wheel 缺少 dist-info 元数据，pip 会拒绝。C 用声明式元数据配合 PEP 517 后端，符合目标。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "01-01-04-s1",
        "task": "写脚本 inspect_pyproject.py：用 tomllib 解析两份 pyproject.toml 文本，检查 [build-system] 与 [project] 的必备字段，识别 version 与 dynamic 互斥这类配置错误，输出结构化报告。",
        "scaffold": "'''解析 pyproject.toml 并检查字段自洽性。'''\n\nimport tomllib\n\nGOOD = '''\n[build-system]\nrequires = ['setuptools>=68']\nbuild-backend = 'setuptools.build_meta'\n\n[project]\nname = 'demo-pkg'\nversion = '1.2.0'\n'''\n\n\ndef load(text):\n    '''把 TOML 文本解析成字典。'''\n    # 在这里调用标准库\n    raise NotImplementedError\n\n\ndef check(doc):\n    '''返回问题列表，空列表表示通过。'''\n    # 在这里逐项校验\n    raise NotImplementedError\n\n\ndef main():\n    print(check(load(GOOD)))\n\n\nif __name__ == '__main__':\n    main()",
        "solution": "'''解析 pyproject.toml，检查构建系统与项目元数据是否自洽。'''\n\nimport tomllib\n\nGOOD = '''\n[build-system]\nrequires = ['setuptools>=68', 'wheel']\nbuild-backend = 'setuptools.build_meta'\n\n[project]\nname = 'demo-pkg'\nversion = '1.2.0'\nrequires-python = '>=3.10'\ndependencies = ['requests>=2.31,\u003c3']\n'''\n\nCONFLICT = '''\n[build-system]\nrequires = ['setuptools>=68']\n\n[project]\nname = 'demo-pkg'\nversion = '1.2.0'\ndynamic = ['version']\n'''\n\n\ndef load(text: str) -> dict:\n    return tomllib.loads(text)\n\n\ndef check(doc: dict) -> list[str]:\n    problems: list[str] = []\n    build = doc.get('build-system')\n    if not isinstance(build, dict):\n        problems.append('[build-system] 缺失，前端会回退到 legacy 构建路径')\n    else:\n        if not build.get('requires'):\n            problems.append('[build-system].requires 为空，构建依赖没有声明')\n        if not build.get('build-backend'):\n            problems.append('[build-system].build-backend 缺失，前端无法确定调用谁')\n\n    project = doc.get('project')\n    if not isinstance(project, dict):\n        problems.append('[project] 缺失，元数据无处声明')\n        return problems\n    if not project.get('name'):\n        problems.append('[project].name 缺失，是必填字段')\n    dynamic = project.get('dynamic') or []\n    if 'version' in dynamic and 'version' in project:\n        problems.append('version 既有静态值又列入 dynamic，二者互斥')\n    elif 'version' not in project and 'version' not in dynamic:\n        problems.append('version 既没有静态值也没有列入 dynamic')\n    if 'requires-python' not in project:\n        problems.append('[project].requires-python 缺失，装到不支持的版本上不会拦')\n    deps = project.get('dependencies')\n    if deps is not None and not isinstance(deps, list):\n        problems.append('dependencies 必须是字符串数组')\n    return problems\n\n\ndef report(title: str, text: str) -> None:\n    print(f'=== {title} ===')\n    problems = check(load(text))\n    if not problems:\n        print('未发现问题')\n    for item in problems:\n        print(' -', item)\n    print()\n\n\ndef main() -> None:\n    report('样本 A（字段齐全）', GOOD)\n    report('样本 B（version 与 dynamic 冲突）', CONFLICT)\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否解释为什么 [build-system] 缺失会让构建行为随工具版本变化",
          "能否指出 version 与 dynamic 互斥的规则来源，并说清违反后的后果",
          "能否让检查函数对两份样本分别给出空列表与非空列表",
          "能否说明 requires-python 与分类器声明冲突时，安装阶段实际采信哪一个"
        ],
        "hints": [
          "tomllib 在 3.11 起进入标准库，用 loads 直接解析字符串。",
          "dynamic 是列表，判断某字段是否动态要看它是否在里面。",
          "检查顺序影响报告可读性：先判 [build-system]，再判 [project] 的必填项。"
        ]
      }
    ]
  },
  "01-01-05": {
    "concept": {
      "oneLine": "把全部版本约束当约束满足问题，用回溯找可行解，无解就让安装整体失败",
      "points": [
        "解析器把直接依赖与传递依赖的版本区间合并成一个约束集合，逐个尝试候选版本。",
        "候选按版本降序枚举，并过滤掉被撤回的版本与不满足 requires-python 的版本。",
        "某个包的所有候选都与已选约束冲突时，回溯到最近的选择点换下一个候选。",
        "无解就直接报 ResolutionImpossible 并给出冲突链，不会擅自挑一个接近的组合。"
      ],
      "terms": [
        {
          "name": "依赖解析",
          "def": "为所有待装包挑一组同时满足全部版本约束的版本。"
        },
        {
          "name": "版本说明符",
          "def": "如 >=1.2,\u003c2.0 的区间写法，逗号表示条件同时成立。"
        },
        {
          "name": "回溯",
          "def": "某个候选导致后续无解时，退回上一层换下一个候选再试。"
        },
        {
          "name": "冲突链",
          "def": "报错里从直接依赖一路展开到两个相互矛盾约束的来源。"
        }
      ]
    },
    "principle": {
      "body": "pip 现在的解析器把安装看成一个约束满足问题。它先收集所有待装包，从索引取候选版本列表，按版本降序并过滤掉被撤回的、以及不满足 requires-python 的项；选定一个版本后，把该版本的依赖约束加入待满足集合，继续往下选；若某个包的所有候选都与已选约束冲突，就回溯到最近的选择点换一个候选重来。整个过程是深度优先加约束传播，不保证全局最优，只保证找到一组自洽的解。\n\n代价是组合爆炸。候选多、约束松时回溯次数会显著上升，命令行长时间停在解析阶段是常见现象。缓解手段有两条：已安装且满足约束的版本优先复用，以及按固定偏好顺序枚举候选，让常见情形快速收敛。\n\n动因是让无解在安装期暴露。旧实现按顺序装、遇到冲突就覆盖或忽略，结果是环境里同时存在互斥的版本需求，直到运行到某条代码路径才崩。显式失败把问题前移，代价是解析时间上升，并要求使用者学会读冲突链：报错会从直接依赖展开到两个矛盾的约束来源，说明是谁要求了什么版本，读不懂就只能反复重装。\n\n约束在于可行解不等于想要的解。约束写得松、只给下界时，解析器每次都挑当时最新的可行组合，上游发新版，同一条命令在不同日期装出不同环境。所以声明与锁定必须分开：声明写可接受范围，锁文件固定实际版本与哈希。解析器也只保证声明自洽，不保证 C 扩展的 ABI 兼容，不解决同一包被不同可选依赖组拉入时的需求冲突，遇到只能失败。\n\n可验证的结论：pip install --dry-run 能在不落盘的情况下打印将要安装的版本；pip check 会列出已装包中不满足声明的项；在已装 2.x 的环境里执行带 urllib3\u003c2 约束的安装，能看到卸载旧版再装回退版本的过程。",
      "source": null,
      "pitfalls": [
        "requirements.txt 全用 >= 不设上限，半年后重装拿到新的主版本，API 变更让服务在启动时就崩。",
        "在已经装满全局包的环境里装新包，已安装版本会参与约束，明明存在可行组合却报无解。",
        "只读报错最后一行 ResolutionImpossible，不看冲突链，反复重装也定位不到是谁锁死了版本。"
      ]
    },
    "objective": [
      {
        "id": "01-01-05-o1",
        "q": "pip 的依赖解析与按顺序逐个安装相比，本质区别在哪？",
        "options": [
          "解析器会并发下载所有候选版本，再挑下载最快的一个",
          "解析器把全部约束当成一个求解问题，用回溯找一组同时满足的版本",
          "解析器只检查直接依赖，传递依赖一律装最新版",
          "解析器在冲突时自动选择版本号最高的包，忽略低版本约束"
        ],
        "answer": 1,
        "explain": "A 把下载调度当成了求解策略；C 与实际相反，传递依赖同样进约束集；D 描述的是旧版粗暴覆盖的行为。B 说清了约束集合与回溯求解这两个核心。",
        "tag": "concept"
      },
      {
        "id": "01-01-05-o2",
        "q": "无解时 pip 抛错终止，而不是挑一个接近的组合装上，这样设计的理由是什么？",
        "options": [
          "无解意味着装完必有声明被违反，静默降级会把问题推迟到运行期",
          "因为索引里缺少元数据，无法计算接近程度",
          "因为 pip 必须在安装前完成全部下载，冲突会导致下载失败",
          "因为旧版本 pip 也是这么做的，属于历史遗留"
        ],
        "answer": 0,
        "explain": "B 把元数据缺失当成原因，真实索引通常带完整依赖信息；C 混淆了下载与求解的顺序；D 用历史惯性解释设计意图，说不通。A 指出了显式失败的工程价值：让问题在安装期暴露。",
        "tag": "principle"
      },
      {
        "id": "01-01-05-o3",
        "q": "requirements.txt 只写 requests>=2.0，半年后在新机器重装，代码因 API 变更崩溃，根本原因是？",
        "options": [
          "pip 缓存过期，装到了损坏的 wheel",
          "约束只给了下界，解析器每次都挑当时最新的可行版本",
          "requests 的主版本号不参与解析，pip 只比较次版本",
          "新机器的 Python 版本更高，导致所有包被强制升级"
        ],
        "answer": 1,
        "explain": "A 把确定性问题归因于缓存，缓存不会改变版本选择；C 编造了版本号比较规则；D 说反了，Python 版本只做候选过滤，不会强制升级。B 指出无上界约束导致结果随时间漂移。",
        "tag": "pitfall"
      },
      {
        "id": "01-01-05-o4",
        "q": "环境里已装 urllib3 2.2.0，此时执行 pip install 'urllib3\u003c2' 会发生什么？",
        "options": [
          "直接报错，因为已安装版本不满足约束",
          "跳过安装并提示约束已被忽略",
          "卸载 2.2.0，安装最新的 1.x 版本并打印版本变更",
          "同时保留两个版本，按导入顺序选用"
        ],
        "answer": 2,
        "explain": "A 与 pip 的行为相反，它会主动调整已装包；B 把已装即满足的规则套错了方向；D 编造了多版本共存机制，站点目录里同名包只能存在一个。C 正确：解析器把已装版本纳入约束后重新安装。",
        "tag": "practice"
      },
      {
        "id": "01-01-05-o5",
        "q": "一个长期维护的服务，依赖数量中等，团队要求每次部署装到的包完全一致，最合适的做法是？",
        "options": [
          "只维护 requirements.txt，全部写 >= 下界",
          "只维护一份冻结输出，手工保持更新",
          "不写依赖文件，靠部署镜像里已有的包",
          "声明直接依赖并生成带精确版本与哈希的锁文件，安装时按锁复现"
        ],
        "answer": 3,
        "explain": "A 让传递依赖随上游漂移，无法复现；B 把直接与传递依赖混在一张表里，无法分辨该升级谁；C 等于放弃声明，换机器即失效。D 把声明与锁定分开，兼顾可维护与可复现。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "01-01-05-s1",
        "task": "写脚本 resolve_demo.py：用一个内存索引模拟包仓库，解析 requirements 文本，标出缺少上界的声明，再用深度优先加回溯求出一组可行版本，并统计尝试次数。",
        "scaffold": "'''在内存索引上做依赖解析。'''\n\nOPS = ('>=', '\u003c=', '==', '>', '\u003c')\n\nINDEX = {\n    'app': {\n        '1.0.0': [('lib', '>=1.0'), ('cli', '>=0.5')],\n        '0.9.0': [('lib', '>=0.8'), ('cli', '>=0.4')],\n    },\n    'lib': {'2.0.0': [('core', '>=2.0')], '1.1.0': [('core', '>=1.0')], '1.0.0': [('core', '>=1.0')]},\n    'cli': {'0.9.0': [('core', '\u003c2.0')], '0.5.0': [('core', '\u003c2.0')]},\n    'core': {'2.0.0': [], '1.2.0': [], '1.0.0': []},\n}\n\nREQUIREMENTS = 'app>=0.9\\ncore>=1.0\\n'\n\n\ndef matches(version, spec):\n    '''判断版本是否满足逗号分隔的说明符。'''\n    # 在这里实现比较\n    raise NotImplementedError\n\n\ndef candidates(name, specs):\n    '''按版本降序返回满足全部约束的候选。'''\n    # 在这里过滤并排序\n    raise NotImplementedError\n\n\ndef resolve(pending, chosen):\n    '''返回可行解字典，无解返回 None。'''\n    # 在这里写回溯\n    raise NotImplementedError\n\n\ndef main():\n    print(resolve({'app': ['>=0.9'], 'core': ['>=1.0']}, {}))\n\n\nif __name__ == '__main__':\n    main()",
        "solution": "'''在内存索引上用回溯做依赖解析，并检查声明是否留下版本漂移的缺口。'''\n\nfrom __future__ import annotations\n\nOPS = ('>=', '\u003c=', '==', '>', '\u003c')\n\nINDEX: dict[str, dict[str, list[tuple[str, str]]]] = {\n    'app': {\n        '1.0.0': [('lib', '>=1.0'), ('cli', '>=0.5')],\n        '0.9.0': [('lib', '>=0.8'), ('cli', '>=0.4')],\n    },\n    'lib': {\n        '2.0.0': [('core', '>=2.0')],\n        '1.1.0': [('core', '>=1.0')],\n        '1.0.0': [('core', '>=1.0')],\n        '0.8.0': [('core', '>=0.9')],\n    },\n    'cli': {\n        '0.9.0': [('core', '\u003c2.0')],\n        '0.5.0': [('core', '\u003c2.0')],\n        '0.4.0': [('core', '\u003c1.5')],\n    },\n    'core': {'2.0.0': [], '1.2.0': [], '1.0.0': [], '0.9.0': []},\n}\n\nREQUIREMENTS = '''\n# 直接依赖，只写了下界\napp>=0.9\ncore>=1.0\n'''\n\n\ndef parse_version(text: str) -> tuple[int, ...]:\n    parts = text.split('.')\n    return tuple(int(''.join(ch for ch in part if ch.isdigit()) or 0) for part in parts)\n\n\ndef matches(version: str, spec: str) -> bool:\n    current = parse_version(version)\n    for clause in spec.split(','):\n        clause = clause.strip()\n        for op in OPS:\n            if clause.startswith(op):\n                target = parse_version(clause[len(op):])\n                if op == '==' and current != target:\n                    return False\n                if op == '>=' and current \u003c target:\n                    return False\n                if op == '\u003c=' and current > target:\n                    return False\n                if op == '>' and current \u003c= target:\n                    return False\n                if op == '\u003c' and current >= target:\n                    return False\n                break\n    return True\n\n\ndef parse_requirements(text: str) -> dict[str, str]:\n    specs: dict[str, str] = {}\n    for raw in text.splitlines():\n        line = raw.strip()\n        if not line or line.startswith('#'):\n            continue\n        for op in OPS:\n            if op in line:\n                name, _, rest = line.partition(op)\n                specs[name.strip()] = op + rest.strip()\n                break\n        else:\n            specs[line] = ''\n    return specs\n\n\ndef lacks_upper_bound(spec: str) -> bool:\n    return '\u003c' not in spec and '==' not in spec\n\n\nclass Resolver:\n    def __init__(self, index: dict[str, dict[str, list[tuple[str, str]]]]) -> None:\n        self.index = index\n        self.attempts = 0\n\n    def candidates(self, name: str, specs: list[str]) -> list[str]:\n        versions = self.index.get(name, {})\n        usable = [v for v in versions if all(matches(v, s) for s in specs)]\n        return sorted(usable, key=parse_version, reverse=True)\n\n    def resolve(\n        self,\n        pending: dict[str, list[str]],\n        chosen: dict[str, str],\n    ) -> dict[str, str] | None:\n        pending = {n: list(s) for n, s in pending.items() if n not in chosen}\n        if not pending:\n            return dict(chosen)\n\n        name = min(pending, key=lambda n: len(self.candidates(n, pending[n])))\n        for version in self.candidates(name, pending[name]):\n            self.attempts += 1\n            next_pending = {n: list(s) for n, s in pending.items() if n != name}\n            for dep_name, dep_spec in self.index[name][version]:\n                next_pending.setdefault(dep_name, []).append(dep_spec)\n            next_chosen = dict(chosen)\n            next_chosen[name] = version\n            broken = [\n                n\n                for n, v in next_chosen.items()\n                if n in next_pending and not all(matches(v, s) for s in next_pending[n])\n            ]\n            if broken:\n                continue\n            solved = self.resolve(next_pending, next_chosen)\n            if solved is not None:\n                return solved\n        return None\n\n    def solve(self, direct: dict[str, str]) -> dict[str, str] | None:\n        self.attempts = 0\n        return self.resolve({n: [s] for n, s in direct.items()}, {})\n\n\ndef main() -> None:\n    direct = parse_requirements(REQUIREMENTS)\n    print('解析出的直接依赖:')\n    for name, spec in direct.items():\n        shown = spec or '任意版本'\n        gap = '（缺上界，会随上游漂移）' if lacks_upper_bound(spec) else ''\n        print(f'  {name} {shown}{gap}')\n\n    resolver = Resolver(INDEX)\n    solution = resolver.solve(direct)\n    print('')\n    print('求解结果:')\n    if solution is None:\n        print('  无可行解，解析器会以 ResolutionImpossible 结束')\n    else:\n        for name in sorted(solution):\n            print(f'  {name}=={solution[name]}')\n    print('')\n    print(f'共尝试候选 {resolver.attempts} 次（含回溯）')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否说明为什么先选候选最少的包可以减少无谓回溯",
          "能否指出 lib 2.0.0 被跳过的原因，并解释这次跳过属于哪一步约束传播",
          "能否把 matches 的逗号分隔逻辑扩展到三条件区间而结果不变",
          "能否说清可复现安装为什么需要锁文件，而单靠声明无法做到"
        ],
        "hints": [
          "先把版本切成整数元组再比较，字符串比较会把 1.10.0 判成小于 1.9.0。",
          "递归进入下一层前，先检查新加入的约束是否会打破已选版本。",
          "统计尝试次数能看出回溯规模，把候选顺序改一下再看次数如何变化。"
        ]
      }
    ]
  },
  "01-01-06": {
    "concept": {
      "oneLine": "用锁文件固化整棵依赖树，把解析结果与安装动作分开，构建仍交回后端",
      "points": [
        "工作流拆成解析、锁定、同步三段，同步阶段只按锁文件安装，不再求解版本。",
        "解析器换成编译实现并并行读取候选，解析耗时不再随包数线性膨胀。",
        "全局缓存配合硬链接，同一份 wheel 不必为每个环境重复解压。",
        "构建仍走 PEP 517：后端是 setuptools 时照样要建隔离环境调用它。"
      ],
      "terms": [
        {
          "name": "锁文件",
          "def": "记录整棵依赖树的精确版本、来源与环境标记，用于复现安装。"
        },
        {
          "name": "通用锁",
          "def": "同时覆盖多个平台与 Python 版本分支的解，锁内带环境标记。"
        },
        {
          "name": "硬链接缓存",
          "def": "全局缓存里的文件被链接进环境，避免重复解压同一份 wheel。"
        }
      ]
    },
    "principle": {
      "body": "uv、poetry 这类工具把工作拆成三段：解析、锁定、同步。解析阶段读 pyproject 的依赖声明，产出整棵依赖树的解；锁定阶段把每个包的版本、来源、哈希与环境标记写进锁文件；同步阶段不再解析，只把锁里列出的发行版取来装进环境。三段分开之后，安装速度与声明复杂度脱钩，环境是否一致只取决于锁文件。\n\n机制上还有两处加速。解析器用编译语言实现，候选获取与元数据读取并行进行，解析耗时不会随包数线性膨胀；安装阶段维护一个全局缓存目录，把缓存里的文件硬链接进项目环境的站点目录，同一份 wheel 不必为每个环境重复解压。这两点共同把安装从分钟级压到秒级，但它们都不改变依赖解本身。\n\n动因是 pip 的设计目标为装一个包，没有项目概念，因此没有锁、没有环境同步，也无法从环境反推声明。工程上需要的是一条从声明到环境的可复现映射：锁文件把解析结果固化，让持续集成与本地装出同一组版本，wheel 哈希一致时甚至字节内容相同。\n\n约束有两处容易被忽略。构建环节没有被替换：pyproject 的 build-backend 仍按 PEP 517 被调用，后端是 setuptools 就仍要创建一个隔离构建环境跑它，速度优势只体现在依赖解析与下载安装上。锁文件也不是跨工具标准：不同工具的锁互不识别，换工具必须重新解析一次，此时若声明写得松，新锁与旧锁可能差出多个主版本。\n\n锁与声明的一致性由工具检查：改了 pyproject 却没重新锁，同步命令会报锁文件过期；带冻结语义的参数更是直接拒绝执行，这是为了防止本地用新版本、持续集成装旧版本的分叉。可验证的结论：断网执行同步应成功，全部命中缓存；改一行声明但不重新锁，同步应报锁文件过期；把锁里的版本与环境里已装列表对比，应逐条一致。",
      "source": null,
      "pitfalls": [
        "换用新工具后直接拿旧声明重新求解，声明粒度从精确版本变成区间，锁出与原来不同的依赖树。",
        "改了 pyproject 的依赖但没有重新锁，持续集成用冻结模式安装，装上的还是旧版本，本地与线上分叉。",
        "以为换了更快的工具构建也会变快，后端仍是 setuptools 时构建阶段的开销一点没少。"
      ]
    },
    "objective": [
      {
        "id": "01-01-06-o1",
        "q": "uv 与 poetry 的锁文件，同 pip 的 requirements.txt 最本质的差异是什么？",
        "options": [
          "锁文件是二进制格式，无法被人工阅读",
          "锁文件记录整棵依赖树的精确版本与来源哈希，安装阶段不再重新解析",
          "锁文件只记录直接依赖，传递依赖由安装时决定",
          "锁文件只能在创建它的那台机器上使用"
        ],
        "answer": 1,
        "explain": "A 说错了格式，两者都是可读文本；C 与事实相反，锁文件的价值正是覆盖传递依赖；D 编造了机器绑定，锁文件随仓库分发。B 指出了冻结解析结果这一核心差异。",
        "tag": "concept"
      },
      {
        "id": "01-01-06-o2",
        "q": "同步命令在断网环境下仍能完成安装，主要依赖什么？",
        "options": [
          "它跳过安装步骤，只做环境校验",
          "它把 wheel 内嵌在可执行文件里，自带全部包",
          "它按锁文件从全局缓存取已下载的发行版，链接进项目环境",
          "它在断网时回退到系统站点目录里的同名包"
        ],
        "answer": 2,
        "explain": "A 把同步当成了检查，环境里确实会生成文件；B 夸大其词，缓存来自之前的下载而非内嵌；D 编造了回退路径，工具不会去借系统包。C 描述了锁文件加全局缓存的实际链路。",
        "tag": "principle"
      },
      {
        "id": "01-01-06-o3",
        "q": "团队从一种工具迁到另一种，直接拿旧声明生成新锁，结果依赖树差了好几个主版本，最可能的原因是？",
        "options": [
          "旧声明的依赖写成区间，重新解析时才选中新的可行版本",
          "新工具不支持旧的依赖写法，把版本约束全部忽略",
          "新工具强制把所有包升级到最新，无法保留旧版本",
          "旧锁文件被新工具读取后格式转换出错"
        ],
        "answer": 0,
        "explain": "B 与事实不符，区间写法是标准说明符；C 编造了强制升级行为，锁文件正是用来固定版本的；D 的因果站不住，旧锁不参与新解析。A 指出声明粒度决定重新解析的结果。",
        "tag": "pitfall"
      },
      {
        "id": "01-01-06-o4",
        "q": "pyproject 里某依赖从 1.4.0 改成 1.5.0，但没有重新生成锁文件，随后用冻结语义执行同步，结果是？",
        "options": [
          "自动按新声明重新解析并安装 1.5.0",
          "报错，提示锁文件与项目声明不一致，需要重新锁",
          "静默安装锁文件里的 1.4.0，不提示任何差异",
          "卸载该依赖，等待下次运行再装"
        ],
        "answer": 1,
        "explain": "A 与冻结语义相反，该参数就是禁止重新解析；C 忽略了工具的一致性检查，实际会拒绝执行；D 编造了卸载行为。B 正确：冻结要求锁与声明一致，否则直接失败。",
        "tag": "practice"
      },
      {
        "id": "01-01-06-o5",
        "q": "一个只在本机跑的小脚本项目，依赖三个纯 Python 包，只有作者一人维护，是否值得引入锁文件工具？",
        "options": [
          "必须引入，否则无法保证依赖可复现",
          "完全不需要，用虚拟环境加固定版本就够，工具越少越好",
          "用锁文件可以替代虚拟环境，不必再建环境",
          "视情况：单人短周期项目用环境加固定版本即可，多人协作或需跨平台复现时再上锁文件"
        ],
        "answer": 3,
        "explain": "A 把可复现绝对化，给三个包的项目加锁收益很小；B 过于绝对，协作或跨平台场景确实需要；C 混淆了锁定与隔离，锁文件不能替代站点目录隔离。D 按项目规模与协作面给条件判断。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "01-01-06-s1",
        "task": "写脚本 compare_locks.py：把两种工具的锁文件内容解析成统一的名字到版本映射，输出同名包的版本变化、只在一侧出现的包，并按声明检查新锁是否仍然满足约束。",
        "scaffold": "'''比对两种锁文件，找出迁移时的版本漂移。'''\n\nimport json\n\nDECLARED = {'click': '>=8.1,\u003c9', 'rich': '>=13,\u003c15'}\n\n\ndef from_poetry(raw):\n    '''把第一种锁格式归一化成名字到版本的映射。'''\n    # 在这里读对应的键\n    raise NotImplementedError\n\n\ndef from_uv(raw):\n    '''把第二种锁格式归一化成名字到版本的映射。'''\n    # 在这里读对应的键\n    raise NotImplementedError\n\n\ndef satisfies(version, spec):\n    '''判断版本是否满足逗号分隔的说明符。'''\n    # 在这里实现比较\n    raise NotImplementedError\n\n\ndef main():\n    print(DECLARED)\n\n\nif __name__ == '__main__':\n    main()",
        "solution": "'''把两种锁文件格式归一化后比对，找出迁移时的版本漂移。'''\n\nimport json\n\nDECLARED = {\n    'click': '>=8.1,\u003c9',\n    'rich': '>=13,\u003c15',\n    'markdown-it-py': '>=2,\u003c4',\n    'rich-text': '>=1',\n}\n\nPOETRY_RAW = json.dumps({\n    'package': [\n        {'name': 'attrs', 'version': '23.2.0'},\n        {'name': 'click', 'version': '8.1.7'},\n        {'name': 'rich', 'version': '13.7.0'},\n    ]\n}, indent=2)\n\nUV_RAW = json.dumps({\n    'version': 1,\n    'packages': [\n        {'name': 'attrs', 'version': '25.1.0'},\n        {'name': 'click', 'version': '8.1.7'},\n        {'name': 'rich', 'version': '14.0.0'},\n        {'name': 'markdown-it-py', 'version': '3.0.0'},\n    ]\n}, indent=2)\n\n\ndef parse_version(text: str) -> tuple[int, ...]:\n    parts = text.split('.')\n    return tuple(int(''.join(ch for ch in part if ch.isdigit()) or 0) for part in parts)\n\n\ndef satisfies(version: str, spec: str) -> bool:\n    current = parse_version(version)\n    for clause in spec.split(','):\n        clause = clause.strip()\n        for op in ('>=', '\u003c=', '==', '>', '\u003c'):\n            if clause.startswith(op):\n                target = parse_version(clause[len(op):])\n                if op == '>=' and current \u003c target:\n                    return False\n                if op == '\u003c=' and current > target:\n                    return False\n                if op == '==' and current != target:\n                    return False\n                if op == '>' and current \u003c= target:\n                    return False\n                if op == '\u003c' and current >= target:\n                    return False\n                break\n    return True\n\n\ndef from_poetry(raw: str) -> dict[str, str]:\n    doc = json.loads(raw)\n    return {item['name']: item['version'] for item in doc.get('package', [])}\n\n\ndef from_uv(raw: str) -> dict[str, str]:\n    doc = json.loads(raw)\n    return {item['name']: item['version'] for item in doc.get('packages', [])}\n\n\ndef main() -> None:\n    old = from_poetry(POETRY_RAW)\n    new = from_uv(UV_RAW)\n    print(f'旧锁条目 {len(old)} 个，新锁条目 {len(new)} 个')\n\n    print('')\n    print('同名包版本变化:')\n    changed = [n for n in sorted(set(old) & set(new)) if old[n] != new[n]]\n    for name in changed:\n        print(f'  {name}: {old[name]} -> {new[name]}')\n    if not changed:\n        print('  无')\n\n    print('')\n    print('只在一侧出现的包:')\n    print('  仅旧锁 :', sorted(set(old) - set(new)))\n    print('  仅新锁 :', sorted(set(new) - set(old)))\n\n    print('')\n    print('按声明检查新锁的合规性:')\n    for name, spec in DECLARED.items():\n        version = new.get(name)\n        if version is None:\n            print(f'  {name}: 锁中缺失，声明为 {spec}')\n        else:\n            state = '满足' if satisfies(version, spec) else '超出范围'\n            print(f'  {name}: {version} 对 {spec} {state}')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否把两种锁格式的差异收敛到两个解析函数里，比对逻辑只写一遍",
          "能否解释为什么只比对版本号不足以证明环境一致，还要看来源与哈希",
          "能否指出冻结语义与重新解析在什么场景下各自合适",
          "能否说出构建阶段为什么不会因为换工具而变快"
        ],
        "hints": [
          "先看两份数据的顶层键名不同，归一化就是把它们各自投影成同一张表。",
          "真正的锁文件从磁盘读入，这里用序列化代替文件读取，便于单文件跑通。",
          "比对结果要能回答三个问题：谁变了、谁只在一边、变完是否还符合声明。"
        ]
      }
    ]
  },
  "01-02-01": {
    "concept": {
      "oneLine": "空白字符承担了别的语言里花括号的职责，块边界在词法阶段就被确定",
      "points": [
        "冒号结尾的复合语句开启新块，块在缩进退回上一级时结束，同一块内所有语句的行首必须对齐到完全相同的字符前缀。",
        "行首缩进的宽度没有语法上限，但缩进必须回到缩进栈里已经存在的某一级，凭空冒出一个新宽度不会被接受。",
        "括号内、反斜杠续行、三引号字符串这三处的换行不参与缩进计算，只有逻辑行的开头才比较缩进。",
        "Tab 与空格在列数上可能等价，但文本上不等价，Python 3 遇到混用直接报错而不去猜测作者的意图。"
      ],
      "terms": [
        {
          "name": "逻辑行",
          "def": "解释器真正解析的一行，由若干物理行经续行规则拼接而成，缩进只在逻辑行开头有意义。"
        },
        {
          "name": "缩进栈",
          "def": "词法分析器维护的列数栈，压栈产生块开始，弹栈产生块结束，文件末尾会把剩余层级补齐。"
        },
        {
          "name": "TabError",
          "def": "IndentationError 的子类，专指同一份源码里 Tab 与空格混用且前缀不一致的情况。"
        }
      ]
    },
    "principle": {
      "body": "词法分析器逐物理行扫描源码，维护一个初始为 [0] 的缩进栈。每进入新的逻辑行，它先算出该行行首的缩进列数：大于栈顶就压栈并发一个块开始记号；小于栈顶就反复弹栈，每弹一层发一个块结束记号，直到列数相等；若弹到不相等，说明这个宽度从未出现过，直接报缩进错误。文件结束时把剩余层级补发结束记号。语法分析器消费这些记号的方式与解析花括号一致，缩进因此是语法组件而非排版偏好。\n\nTab 处理是这套机制的失效边界。分析器按八列制表位展开 Tab 算列数，同时比较缩进前缀的字面内容，同一层级必须逐字符相同。四个空格与一个 Tab 列数不同，报层级不匹配；一个 Tab 与八个空格列数相同，仍报混用错误。这条检查的意义是消除歧义：编辑器各设制表宽度，若解释器静默按自己的展开方式接受，同一份代码在不同工具里的嵌套看起来会不同。\n\n设计动因是省掉块分隔符，代价是把空白提升为语义，只能靠工具链守纪律：显示不可见字符、统一为四个空格、检查拦住 Tab 回流。约束是空块不合法，冒号后必须至少有一条语句或文档字符串，否则报期望缩进的错误；注释不算语句，不能拿来占位。\n\n可验证结论有三条。第一，把第二层缩进改成五个空格，compile 抛出的是 IndentationError 而非逻辑错误，说明缩进在词法阶段就被消费。第二，混排源码交给 compile 抛 TabError，它是 IndentationError 的子类，一次 except 可同时覆盖。第三，行首混入不间断空格时，报错位置会指向你以为已经对齐的那一行。",
      "source": null,
      "pitfalls": [
        "从网页或聊天窗口复制代码时行首常混入不间断空格，肉眼与普通空格无法区分，解释器报缩进错误而你在编辑器里怎么数都对不上。",
        "把一个 Tab 当四个空格用，本地编辑器显示宽度恰好一致所以能跑，换台机器或换个工具看就错位，报错信息指向的行往往不是元凶。",
        "在 if 分支下只写注释就以为块体已存在，注释不构成语句，空块会报期望缩进的错误，必须补一个占位语句。"
      ]
    },
    "objective": [
      {
        "id": "01-02-01-o1",
        "q": "关于缩进在 Python 里的角色，下面哪种说法准确描述了它在语言机制中的位置？",
        "options": [
          "缩进只是社区约定的排版风格，解析器会忽略它，块边界由冒号的数量决定",
          "缩进只在函数体内生效，模块顶层和 if 分支可以按任意宽度书写",
          "缩进的作用与其它语言的换行符相同，只用来标记一条语句在哪里结束",
          "缩进是词法阶段产生的块标记，解析器用它代替花括号来划分语句块"
        ],
        "answer": 3,
        "explain": "A 把约定当成了语法真相，冒号只负责开启一个块而不划定边界；B 编造了作用范围，模块顶层与任何复合语句都受同一套规则约束；C 混淆了换行与缩进，换行只切分逻辑行。D 才对：词法分析产出块开始与块结束记号，作用等价于别的语言的花括号。",
        "tag": "concept"
      },
      {
        "id": "01-02-01-o2",
        "q": "解释器读到一条缩进变浅的行时，靠什么机制确定当前块在哪里结束？",
        "options": [
          "维护一个缩进列数栈，弹出到与当前列数相等的层级，每弹一层发一个块结束记号",
          "回退扫描函数开头，找到第一条列数相同的语句，把它当作当前块的尾部",
          "按空行分组，遇到第一个空行就判定当前块已经结束，空行之后自动降级",
          "统计冒号的配对数量，配对数够了就关闭最内层块，多余冒号被忽略"
        ],
        "answer": 0,
        "explain": "B 描述的是回溯式重扫，词法分析只做一遍顺扫，不会回头；C 把空行当分隔符，块内的空行会被整条忽略；D 混淆了冒号与块结构，冒号只是发出信号让下一行可能开启新块。A 正确：栈在文件末尾还会补发剩余层级的结束记号。",
        "tag": "principle"
      },
      {
        "id": "01-02-01-o3",
        "q": "一个文件里第一层缩进用四个空格、第二层用一整个制表符，运行时最可能得到什么结果？",
        "options": [
          "正常运行，制表符按八列展开后与两层空格的宽度关系完全吻合",
          "抛 TabError，因为同一文件里的缩进前缀在字面上并不一致",
          "静默按四列处理制表符，代码按作者原本的排版意图执行",
          "抛 SyntaxError，因为制表符根本不是合法的空白字符"
        ],
        "answer": 1,
        "explain": "A 只算了列数是否对齐，忽略了分析器还比较缩进前缀的字面内容；C 说会静默执行，这种宽容在 Python 3 里已经取消；D 归错了异常类型，制表符是合法空白，问题出在混用。B 才是实际行为：即使列数算得上相等，前缀不同也报错。",
        "tag": "pitfall"
      },
      {
        "id": "01-02-01-o4",
        "q": "执行下面这段代码会发生什么？\n\ndef f(n):\n    if n > 0:\n        return 'pos'\n     return 'nonpos'\n\nprint(f(3))",
        "options": [
          "打印 pos，因为 if 分支在缩进错误被发现之前就先返回了",
          "打印 nonpos，五个空格被视为函数体合法的一层缩进",
          "抛 IndentationError，五个空格不对应任何已经存在的缩进层级",
          "抛 TabError，因为缩进宽度不是四的整数倍"
        ],
        "answer": 2,
        "explain": "A 假设解析成功，但缩进错误发生在编译阶段，函数体一行都不会执行；B 把五空格当合法层级，缩进必须回到栈里已有的列数；D 归错类型，TabError 只针对制表符与空格的混用。C 正确：栈里只有零、四、八三级，落点不在其中即报错。",
        "tag": "practice"
      },
      {
        "id": "01-02-01-o5",
        "q": "团队要在一个已有三万行的项目里统一缩进风格，最稳妥的落地方式是哪种？",
        "options": [
          "先用格式化工具全量规整为空格缩进，再在持续集成里加检查阻止制表符回流",
          "安排人手逐个文件替换制表符，靠代码评审保证后续不再引入",
          "在解释器启动时打开一个开关，让制表符与空格按列数自动等价",
          "只在新文件里使用空格，历史文件继续保持混用状态不做改动"
        ],
        "answer": 0,
        "explain": "B 靠人力在万行级代码上逐文件替换，漏一处就留下随机触发的隐患；C 期望的开关并不存在，运行时没有放宽混用检查的选项；D 让混用长期共存，任何人改动老文件都可能踩到。A 才是可验证的路径：工具一次改完，持续集成守住回归。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "01-02-01-s1",
        "task": "写一个缩进体检脚本：读入一个 .py 文件的源码，逐行报告哪些行的行首混用了制表符与空格、哪些行含不间断空格，再对整份源码调用 compile 捕获具体的语法错误类型并打印行号。",
        "scaffold": "import sys\nfrom pathlib import Path\n\n\ndef scan(path):\n    # 读取文件、按物理行切分、检查每行行首的空白字符组成\n    # 返回 (源码文本, 问题列表)，问题项为 (行号, 类别, 缩进原样)\n    pass\n\n\ndef check_syntax(text, name):\n    # 用 compile 复核整份源码，返回 (错误类型名, 细节)\n    pass\n\n\nif __name__ == '__main__':\n    pass",
        "solution": "import sys\nfrom pathlib import Path\n\nTAB = chr(9)\nNBSP = chr(160)\nWS = ' ' + TAB + NBSP\n\n\ndef scan(path):\n    text = Path(path).read_text(encoding='utf-8')\n    problems = []\n    for lineno, line in enumerate(text.splitlines(), start=1):\n        indent = line[: len(line) - len(line.lstrip(WS))]\n        if TAB in indent and ' ' in indent:\n            problems.append((lineno, 'MIXED_TAB_SPACE', repr(indent)))\n        if NBSP in indent:\n            problems.append((lineno, 'NBSP_INDENT', repr(indent)))\n    return text, problems\n\n\ndef check_syntax(text, name):\n    try:\n        compile(text, name, 'exec')\n    except TabError as exc:\n        return 'TabError', str(exc)\n    except IndentationError as exc:\n        return 'IndentationError', str(exc)\n    except SyntaxError as exc:\n        return 'SyntaxError', str(exc)\n    return 'OK', ''\n\n\ndef main(argv):\n    path = argv[1] if len(argv) > 1 else __file__\n    if not Path(path).exists():\n        print('目标文件不存在:', path)\n        return 1\n    text, problems = scan(path)\n    for lineno, kind, raw in problems:\n        print(path + ':' + str(lineno) + ': ' + kind + ' ' + raw)\n    status, detail = check_syntax(text, path)\n    print('syntax:', status, detail)\n    return 0\n\n\nif __name__ == '__main__':\n    sys.exit(main(sys.argv))",
        "checks": [
          "能否把脚本指向自身运行并打印出 syntax: OK，说明它读到的文件与解释器解析的是同一份",
          "能否构造一个制表符与空格混排的样本，让报告里出现 MIXED_TAB_SPACE 而不是泛泛的缩进错误",
          "能否解释 TabError 为什么必须写在 IndentationError 之前捕获，两者是子类关系",
          "能否说明行首的不间断空格为什么会让肉眼对齐的代码仍然报错"
        ],
        "hints": [
          "先用 repr 把每行行首的缩进原样打出来，看清里面到底是空格、制表符还是别的字符，再谈判定逻辑。",
          "剥离行首空白时不要用默认的 strip，它只认空格与制表符，把不间断空格留在前缀里会导致判定失真。",
          "异常捕获的顺序按继承关系从窄到宽排，父类写在前面会把子类分支变成死代码。"
        ]
      }
    ]
  },
  "01-02-02": {
    "concept": {
      "oneLine": "名字本身不带类型，运行时绑定到对象后才有行为，调用方只看方法在不在",
      "points": [
        "变量是名字到对象的引用，同一个名字在两次赋值之间可以指向类型完全不同的对象，类型挂在对象上而不是名字上。",
        "类型注解被记录进函数的注解字典里，解释器不会据此做任何检查，读注解的只有静态工具与框架。",
        "鸭子类型按对象有没有被调用的属性来决定能否使用，不看继承声明，属性查找失败才报错。",
        "错误因此被推到运行期：拼错方法名、传错类型都在真正调用那一刻才暴露，需要测试与静态检查补位。"
      ],
      "terms": [
        {
          "name": "动态类型",
          "def": "类型信息存在运行时对象里，名字在执行到赋值语句时才绑定到某个具体对象。"
        },
        {
          "name": "鸭子类型",
          "def": "不检查对象的声明类型，只要求它提供被调用的属性或方法，行为对了就算对了。"
        },
        {
          "name": "类型注解",
          "def": "写在形参或变量后面的类型表达式，被收集进注解字典，默认不参与运行时判定。"
        }
      ]
    },
    "principle": {
      "body": "在 CPython 里，模块字典与函数帧的局部槽位存的都是对象指针，赋值只是把这个指针换成另一个对象的指针。类型信息在对象头里，名字那一侧没有类型字段。所以同一个名字连续指向整数与字符串完全合法，两个对象各带自己的类型，先前那个对象是否还存在只取决于有没有别的引用。属性访问是这套机制里唯一接近检查的动作：沿类型和方法解析顺序找同名属性，找到就取，找不到抛属性错误，查找发生在调用那一刻。\n\n鸭子类型的含义落在这里：只要传进来的对象能响应被调用的方法，函数就能跑完。迭代只要求取迭代器的方法，取长度只要求长度方法，上下文管理只要求进入与退出。自定义容器与内置列表因此能互换，无需事先定义共同接口。设计动因是解耦：调用方不必为每种实现引入基类，接口靠使用方式隐式形成。代价是错误发现点后移，一个拼错的方法名可能在被调用多次之后才第一次触发。\n\n失效边界有两处。注解不是契约：给形参标注整数、返回标注字符串，函数照样接收字符串并原样返回整数，解释器只把注解记进字典，要校验得在边界显式读注解比对。协议无法区分同名不同义：两个类都有读取方法，一个返回文本一个返回字节，替换实现后类型不匹配的错误会在下游很远的地方出现。\n\n可验证结论有三条。第一，读取注解字典能拿到完整的形参与返回类型，而反汇编出的指令序列里没有任何一条做类型比对，证明注解不产生运行期开销。第二，传一个缺少目标方法的替身对象，异常在调用行抛出而不是传参行，说明检查点在使用处。第三，把属性链取到局部变量再进热循环，耗时下降，因为每次点号访问都要走一遍类型字典查找。",
      "source": null,
      "pitfalls": [
        "把形参上的类型注解当成入口校验，外部传进来字符串时函数照常进入，直到在算术或索引里才炸，报错位置离真正原因很远。",
        "两个类实现了同名方法但语义相反，一个用返回 None 表示失败、一个用抛异常表示失败，鸭子类型无法分辨，替换实现后静默出错。",
        "在热循环里反复访问形如配置对象的属性链，动态查找的开销被循环次数放大成主要耗时，换成局部变量才有改善。"
      ]
    },
    "objective": [
      {
        "id": "01-02-02-o1",
        "q": "下面哪一项最准确地说明 Python 中类型归属于谁？",
        "options": [
          "类型归属于变量名，名字一旦被赋过整数就永久固定为整数类型",
          "类型归属于运行时对象，名字只是指向对象的引用，可以随时改指别的类型",
          "类型归属于模块，同一个模块里的所有名字共享一份声明类型",
          "类型归属于函数签名，形参的注解决定了实参能否被接受"
        ],
        "answer": 1,
        "explain": "A 把名字当成带类型的槽位，重新赋值只是换掉指向，并不触碰类型；C 编造了模块级类型，模块字典里没有这样的声明；D 混淆了注解与检查，注解只写进注解字典。B 正确：对象头记录类型，名字在赋值时改指向。",
        "tag": "concept"
      },
      {
        "id": "01-02-02-o2",
        "q": "调用对象的一个方法时，解释器在哪一步才会发现这个方法根本不存在？",
        "options": [
          "在模块导入时扫描全部调用点，提前把缺失的方法汇总报告出来",
          "在函数定义时比对形参注解与即将传入的实参类型是否匹配",
          "在字节码编译阶段解析属性名，缺失就让整个模块编译失败",
          "在执行到该属性查找时沿类型的方法解析顺序找不到，抛属性错误"
        ],
        "answer": 3,
        "explain": "A 描述的是静态分析工具做的事，解释器不做全量扫描；B 把注解当成契约，注解默认不参与运行；C 混淆了编译期与运行期，属性名在编译期只是一个常量。D 正确：查找发生在执行那一刻，失败即抛属性错误。",
        "tag": "principle"
      },
      {
        "id": "01-02-02-o3",
        "q": "函数写成 def handle(payload: dict) -> int，调用 handle('not-a-dict') 时会发生什么？",
        "options": [
          "正常进入函数体，注解不产生运行时检查，错误要等函数内部用到字典操作才暴露",
          "立刻抛类型错误，提示传入的实参类型与形参注解不一致",
          "抛名称错误，因为 dict 在注解求值时还没有被定义到命名空间里",
          "把字符串自动转换成字典之后再进入函数体执行"
        ],
        "answer": 0,
        "explain": "B 把注解当成了运行时契约，Python 默认不做这种校验；C 混淆了名称解析与类型检查，dict 是内置名，求值没有问题；D 描述的是数据校验框架的行为，不属于解释器。A 正确：注解只存进注解字典，与执行完全无关。",
        "tag": "pitfall"
      },
      {
        "id": "01-02-02-o4",
        "q": "下面代码依次打印什么？\n\ndef total(x: int) -> int:\n    return x * 2\n\nprint(total(3))\nprint(total('ab'))\nprint(len(total.__annotations__))",
        "options": [
          "先打印 6，第二次调用抛类型错误，注解长度不打印",
          "两次都打印 6，最后一行打印 0 因为注解被丢弃",
          "先打印 6 再打印 abab，最后一行打印 2",
          "先打印 6 再打印 ab，最后一行打印 0"
        ],
        "answer": 2,
        "explain": "A 预期运行期校验，实际不会发生；B 算错了字符串乘法的结果，字符串乘二得到 abab 而不是 6；D 把乘法结果算成了 ab，还错判注解被丢弃。C 正确：字符串乘法得到 abab，注解字典里存着形参与返回两个键。",
        "tag": "practice"
      },
      {
        "id": "01-02-02-o5",
        "q": "服务边界要接收外部传进来的结构化数据，希望字段缺失或类型错误在入口就被拦住，最合适的做法是哪种？",
        "options": [
          "给每个形参加上类型注解，依赖解释器在调用时自动校验",
          "在函数体开头写一串类型断言，缺失字段交给属性错误兜底",
          "把所有参数统一改成字符串接收，进函数后再逐个转换，靠异常兜底",
          "用数据模型类定义请求结构，在入口解析并显式捕获校验异常"
        ],
        "answer": 3,
        "explain": "A 依赖解释器校验注解，而注解默认不执行；B 的类型断言在优化模式下会被整体剥离，等于没有保护；C 把类型问题推给转换异常，报错信息定位不到字段。D 正确：模型在边界完成解析，字段级错误带得出具体位置。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "01-02-02-s1",
        "task": "写一个运行时鸭子类型体检工具：给定对象和一组方法名，返回缺失的可调用属性清单；再写一个求和函数，接受任意可迭代对象，遇到不可迭代输入时抛出带类型名的清晰错误而不是让循环直接崩。",
        "scaffold": "def missing_methods(obj, names):\n    # 逐个检查 names 里的名字在 obj 上是否存在且可调用\n    pass\n\n\ndef summarize(seq):\n    # 先判断是否可迭代，再累加；不可迭代时抛 TypeError 并带上类型名\n    pass",
        "solution": "from collections.abc import Iterable\n\n\ndef missing_methods(obj, names):\n    return [name for name in names if not callable(getattr(obj, name, None))]\n\n\ndef summarize(seq):\n    if not isinstance(seq, Iterable):\n        raise TypeError('需要可迭代对象，收到 ' + type(seq).__name__)\n    total = 0\n    for item in seq:\n        total += item\n    return total\n\n\nclass CsvRow:\n    def __iter__(self):\n        return iter([1, 2, 3])\n\n\nif __name__ == '__main__':\n    print(missing_methods([1, 2], ['append', 'read']))\n    print(summarize(CsvRow()))\n    try:\n        summarize(42)\n    except TypeError as exc:\n        print('拦截:', exc)",
        "checks": [
          "能否解释为什么 missing_methods 要用可调用性判断，而不是用是否继承自某个基类",
          "能否说明 summarize 用可迭代协议做前置判断，与直接循环相比错误信息好在哪里",
          "能否构造一个只有迭代方法、没有任何继承关系的类，并让 summarize 正常处理它",
          "能否指出 isinstance 对可迭代判断依赖的是抽象基类的钩子，而不是显式继承"
        ],
        "hints": [
          "取属性时给 getattr 一个默认值，可以一次性避开属性错误，再对结果做可调用性判断。",
          "把异常信息拼上类型名，调用方一眼能知道传错了什么，这比依赖下游算术运算报错可靠。",
          "想验证鸭子类型，就造一个不继承任何基类、只实现迭代方法的类，看求和函数是否接受它。"
        ]
      }
    ]
  },
  "01-02-03": {
    "concept": {
      "oneLine": "任何对象都能被问一句「你算真吗」，答案来自布尔方法或长度方法，而不是与真值比较",
      "points": [
        "条件判断、循环条件、逻辑运算、断言、过滤谓词，这些位置都在做真值测试，不要求传入布尔对象。",
        "判假有两条来源：定义了布尔方法就用它；没有就回落到长度方法，长度为零即假；两者都没有则恒为真。",
        "与假值比较和判定假值是两件事，空列表、空串、零、None 在条件里都为假，却都不等于假值本身。",
        "逻辑运算的返回值是操作数本身而不是布尔值，这使得它常被用来取默认值，也常因此掩盖类型错误。"
      ],
      "terms": [
        {
          "name": "真值测试",
          "def": "在布尔上下文里对对象求值，结果由布尔方法或长度方法决定，两条都没有则一律为真。"
        },
        {
          "name": "假值",
          "def": "布尔上下文中被判为假的对象集合，包括 None、假、数值零、空容器与空字符串。"
        },
        {
          "name": "短路求值",
          "def": "逻辑运算在结果已定时不再求值右侧，并把决定结果的那个操作数原样返回。"
        }
      ]
    },
    "principle": {
      "body": "所有布尔上下文最终归到同一个内部判定：先看类型有没有定义布尔方法，有就调用它，并要求返回真正的布尔值，返回别的类型直接报类型错误；没有布尔方法就看有没有长度方法，长度不为零即为真；两条都没有，对象一律为真。这条回落链解释了为什么自定义容器只要实现长度方法就能融进条件判断，也解释了只做数据流的对象为何意外恒真。\n\n逻辑运算的语义常被误读。与运算和或运算都先对左操作数做真值测试，结果一旦确定就返回该操作数本身，而不是压成布尔值。所以零或空列表返回空列表，一与某字符串返回那个字符串。这让逻辑运算可以直接当默认值语法：左侧为假就交到右侧，右侧对象原样带出来。代价是返回类型随输入变化，把结果继续参与算术运算时，类型错误会在很远的地方出现。\n\n设计动因是用一套统一协议取代按类型写的分支。要求调用方每次写长度大于零的判断，代码冗长且对空值不安全；采用空即假的约定，判断只需要一个名字。代价是零、空串、空容器、空值在条件里不可区分，需要区分未提供与空值时必须显式引入哨兵对象。\n\n失效边界有两处。第一，某些数组类型在多元素时对真值有歧义，直接抛值错误，必须改用元素个数或任一判断。第二，自定义类定义了长度方法而长度恒为零，实例会意外为假，把对象放进条件会走进错误分支。\n\n可验证结论有三条。第一，空列表、空串、浮点零、空值的布尔转换都为假，而空列表与假值相等比较为假，一行代码就证明假值与等于假值是两件事。第二，定义布尔方法返回假的类，实例布尔值为假；删掉布尔方法只留长度为 1 的长度方法，布尔值翻成真。第三，零或空列表返回空列表本身，用身份比较能确认返回的就是右侧对象。",
      "source": null,
      "pitfalls": [
        "用变量与假值做相等比较来判断空，变量为空值或空列表时条件不成立，恰好漏掉最需要处理的两类输入。",
        "把取反判断用在数值参数上，调用方传零表示关闭功能，却被当成没传值而套上默认配置。",
        "对多维数组直接写条件判断，元素多于一个就抛值错误，真值在这种对象上本来就没有单一定义。"
      ]
    },
    "objective": [
      {
        "id": "01-02-03-o1",
        "q": "布尔上下文里判断一个对象是真是假，最终依据是什么？",
        "options": [
          "先看类型有没有布尔方法，没有就回落到长度方法是否为零，两者都没有则为真",
          "与真值做相等比较，相等即判为真，其余全部判为假",
          "检查对象的类型是否属于布尔、整数、字符串这几个内置类型",
          "检查对象是否为空值，只要不是空值就一律判为真"
        ],
        "answer": 0,
        "explain": "B 把真值测试降级成相等比较，空列表与真值不相等但依然是假值；C 按类型白名单判断，自定义容器会永远为假；D 只覆盖空值一种假值，空列表和数值零会被误判为真。A 正确：布尔方法优先，其次长度方法，最后恒真。",
        "tag": "concept"
      },
      {
        "id": "01-02-03-o2",
        "q": "表达式「零 or 空列表」的求值结果是什么？",
        "options": [
          "假值，因为两个操作数在布尔上下文里都是假",
          "真值，因为或运算至少要有一个操作数为真才成立",
          "空列表本身，因为或运算短路后返回的是操作数对象",
          "空值，因为整个表达式没有可用的真值可以返回"
        ],
        "answer": 2,
        "explain": "A 把或运算当成返回布尔的函数，实际它返回操作数；B 混淆了判定过程与返回值；D 凭空引入了空值。C 正确：左操作数为假时继续求右操作数，并把它原样作为整个表达式的结果，用身份比较能确认就是同一个列表对象。",
        "tag": "principle"
      },
      {
        "id": "01-02-03-o3",
        "q": "用「变量与假值相等」这种写法判断参数是不是假值，会在哪类输入上判断失误？",
        "options": [
          "只在变量是字符串形式的假字时才会判断失误",
          "不会失误，相等比较与布尔判定在这种场景下完全等价",
          "只在变量是自定义类的实例时才会判断失误",
          "变量为空值或空列表时判为不成立，而它们其实都是假值"
        ],
        "answer": 3,
        "explain": "A 把问题窄化成一种输入，真正漏判的是一整类假值；B 直接否认差异，空值与假值做相等比较就得到假；C 把范围限定在自定义对象，内置容器同样会漏判。D 正确：相等比较只看值，空值与空列表都不等于假值。",
        "tag": "pitfall"
      },
      {
        "id": "01-02-03-o4",
        "q": "下面代码依次打印什么？\n\nprint(bool(''), bool('0'), bool(0.0), bool([0]))\nprint([] == False, 0 == False, None == False)",
        "options": [
          "False True False True / False False False",
          "False True False True / False True False",
          "False False False True / False True True",
          "True True False True / False True False"
        ],
        "answer": 1,
        "explain": "字符串零是非空字符串，布尔值为真，因此 A 与 C 在这一项上判错；空值与假值做相等比较得到假，D 把这一项判成了真。B 正确：空串与浮点零为假、非空字符串与非空列表为真，且只有整数零与假值相等。",
        "tag": "practice"
      },
      {
        "id": "01-02-03-o5",
        "q": "函数需要区分「调用方没传超时」与「显式传了零表示不超时」，最合适的写法是哪种？",
        "options": [
          "形参默认写零，函数里用取反判断来决定是否走默认逻辑",
          "形参默认写假值，再用相等比较判断调用方是否传了值",
          "形参默认写空值，用身份比较判断是否显式提供，再单独处理零",
          "形参默认写空字符串，用判空来区分两种情况"
        ],
        "answer": 2,
        "explain": "A 让零与未传值无法区分，这正是要避免的混淆；B 把超时当布尔，零与假值会被合并成同一种情况；D 用字符串做哨兵，类型与语义都错位。C 正确：空值是独立哨兵，身份比较不受假值干扰，零可以单独赋予含义。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "01-02-03-s1",
        "task": "实现一个真值分类器：复现 Python 的布尔判定规则，同时把假值细分成缺失、空容器、数值零、假值本身四档，并让自定义对象走布尔方法或长度方法的回落链。",
        "scaffold": "MISSING = 'MISSING'\nEMPTY = 'EMPTY'\nZERO = 'ZERO'\nFALSE = 'FALSE'\nTRUE = 'TRUE'\n\n\ndef classify(obj):\n    # 按优先级判断：空值、假值本身、数值零、空容器、其余为真\n    pass",
        "solution": "from numbers import Number\n\nMISSING = 'MISSING'\nEMPTY = 'EMPTY'\nZERO = 'ZERO'\nFALSE = 'FALSE'\nTRUE = 'TRUE'\n\n\ndef classify(obj):\n    if obj is None:\n        return MISSING\n    if obj is False:\n        return FALSE\n    if isinstance(obj, Number) and not bool(obj):\n        return ZERO\n    if not bool(obj):\n        try:\n            len(obj)\n        except TypeError:\n            return FALSE\n        return EMPTY\n    return TRUE\n\n\nif __name__ == '__main__':\n    samples = [None, False, 0, 0.0, '', [], {}, [0], '0']\n    for item in samples:\n        print(repr(item), '->', classify(item))",
        "checks": [
          "能否说明为什么假值本身必须在数值零之前判断，假值在类型上是整数的子类",
          "能否让分类器对空集合、空字典、空字符串都返回空容器这一档",
          "能否指出长度方法不可用时回落到假值档的理由，这类对象通常是刻意定义为假",
          "能否解释数值零与空容器在布尔上下文里等价，但在分类结果上必须区分"
        ],
        "hints": [
          "判断顺序就是优先级，先处理最具体的再处理最一般的，否则会被父类条件提前截走。",
          "想区分空容器与恒假对象，就看它的类型有没有可用的长度方法，能否调用成功是关键信号。",
          "数值判断不要只写整数，浮点零同样属于数值零这一档，用抽象基类一次性覆盖。"
        ]
      }
    ]
  },
  "01-02-04": {
    "concept": {
      "oneLine": "名字解析路径由定义位置决定，函数里出现赋值就会让这个名字在整个函数体内变成局部",
      "points": [
        "四级作用域依次是函数局部、外层函数的闭包变量、模块全局、内置命名空间，查找命中即停。",
        "赋值、循环目标、异常别名、导入、函数与类定义名，这些绑定动作都会在编译期把名字登记为局部，与语句顺序无关。",
        "要把函数内的赋值作用到模块级必须显式声明全局，要作用到外层函数必须显式声明非局部变量。",
        "类体不构成闭包作用域，类里的方法看不到类体的局部名字，只能通过实例或类名访问属性。"
      ],
      "terms": [
        {
          "name": "闭包单元",
          "def": "内层函数引用外层函数的局部变量时，该变量被放进共享的单元对象，供双方通过间接引用读写。"
        },
        {
          "name": "全局声明",
          "def": "让函数内的赋值目标指向模块字典，而不是当前帧的局部槽位，必须在名字被使用前出现。"
        },
        {
          "name": "未绑定局部错误",
          "def": "名字在编译期被判为局部，但执行到读取时局部槽位仍未赋值，抛出的名称错误子类。"
        }
      ]
    },
    "principle": {
      "body": "函数体在编译阶段先做一遍符号表分析，把每个名字归入局部、自由、全局、内置四类，结果写进代码对象的局部名表与自由变量表。归类规则只有一条：凡在函数体内出现绑定动作的名字，一律算局部。绑定动作包括赋值、循环目标、异常别名、导入与定义名。这条判定只看有没有，不看语句在读取之前还是之后，所以先打印再赋值的写法，读取时抛的是未绑定局部错误。\n\n运行时，函数帧按局部名表长度分配槽位数组，初始全空。读取空槽位的名字就报错，槽位访问是数组下标而不是哈希，所以比字典查找快。自由变量被提升为单元对象，内层函数通过间接引用指令从单元读取，外层函数返回后内层依然能访问，闭包靠这个共享单元成立，而不是靠保留整个外层帧。\n\n查找顺序不是运行时逐层试探，而是编译期就确定的指令序列：模块级代码走名称加载指令，函数内先走局部快速加载，再走单元引用，最后走全局加载并回落到内置命名空间。四级顺序是编译产物，查找路径在编译时固定。\n\n失效边界有三处。第一，全局声明必须写在名字被使用之前，且不能与形参同名，否则是语法错误。第二，类体的名字不进入闭包：方法里访问类体定义的名字会报名称错误。第三，推导式在 Python 3 里有独立函数作用域，循环目标不会泄漏到外层，也让类体里依赖同名推导式的写法失败。\n\n可验证结论有三条。第一，函数内先读取后赋值的名字，调用即报未绑定局部错误，证明局部判定先于执行顺序。第二，代码对象的局部名表与自由变量表能直接读出编译器对名字的分类。第三，函数里打印内置函数名正常，一旦在函数某处给同名名字赋值，同一位置的读取立刻报错，证明内置名也会被局部声明遮蔽。",
      "source": null,
      "pitfalls": [
        "在函数里给模块级计数器累加却漏了全局声明，结果只是建了个局部变量，模块里的值从头到尾没变。",
        "函数开头读一次全局配置、后面又给它赋值，整段函数里这个名字都成了局部，读取时直接抛未绑定局部错误。",
        "以为类体里的常量能被方法直接引用，方法里访问同名名字得到名称错误，误判成导入出了问题。"
      ]
    },
    "objective": [
      {
        "id": "01-02-04-o1",
        "q": "函数体内一个名字被判定为局部变量的依据是什么？",
        "options": [
          "依据第一条赋值语句在函数体里的位置，位于它之前的部分按全局处理",
          "依据调用时当前帧里这个名字是否已经保存了值",
          "依据函数体内是否出现过对这个名字的绑定语句，与语句位置无关",
          "依据形参列表里是否出现过同名参数，只有形参才算局部"
        ],
        "answer": 2,
        "explain": "A 把编译期判定说成按行推进，实际判定发生在任何执行之前；B 混淆了运行时是否已有值与编译期的名字分类；D 只覆盖形参一种绑定来源，普通赋值同样会把名字登记为局部。C 正确：符号表分析只看有没有绑定动作。",
        "tag": "concept"
      },
      {
        "id": "01-02-04-o2",
        "q": "内层函数在外层函数返回之后仍能读到外层的局部变量，靠的是什么？",
        "options": [
          "外层函数的帧对象被完整保留在内存里，直到内层函数被回收为止",
          "该变量被提升为单元对象，内层函数通过间接引用指令从单元读取",
          "解释器在调用内层函数时重新执行一遍外层函数以重建这些变量",
          "变量被复制进内层函数代码对象的常量表，成为只读快照"
        ],
        "answer": 1,
        "explain": "A 夸大了保留范围，帧会被回收，只有被引用的变量进单元；C 描述了重复执行，外层函数实际只跑过一次；D 混淆了常量与变量，单元里的内容可以在运行期改变。B 正确：单元是内外层共享的可变容器。",
        "tag": "principle"
      },
      {
        "id": "01-02-04-o3",
        "q": "下面这种写法为什么会在运行时失败？\n\ncounter = 0\n\ndef bump():\n    counter = counter + 1",
        "options": [
          "counter 因函数内的赋值被判为局部，读取时局部槽位还空，抛未绑定局部错误",
          "抛名称错误，因为模块级变量在函数内部根本不可见",
          "正常运行，模块级的 counter 会被自增成 1",
          "抛类型错误，因为整数不可变，不能做自增"
        ],
        "answer": 0,
        "explain": "B 说模块级变量不可见，实际它在函数内是可读的，问题出在赋值改变了分类；C 预期能改到全局，实际赋值只落在局部；D 把不可变类型的语义搞错，自增是重新绑定而不是修改原对象。A 正确：分类在编译期完成，读取发生在绑定之前。",
        "tag": "pitfall"
      },
      {
        "id": "01-02-04-o4",
        "q": "执行这段代码，输出是什么？\n\nv = 'global'\n\ndef outer():\n    v = 'outer'\n    def inner():\n        return v\n    return inner\n\nprint(outer()())",
        "options": [
          "打印 global，因为模块级名字在查找顺序里优先级最高",
          "抛名称错误，因为内层函数看不到外层函数的局部变量",
          "打印空字符串，因为 v 在内层函数里没有定义过",
          "打印 outer，因为内层函数按闭包读到了外层函数的 v"
        ],
        "answer": 3,
        "explain": "A 把模块级当成优先命中，实际查找从内向外，先命中外层函数；B 否认闭包，内层函数能够读取外层局部变量；C 凭空给出空值。D 正确：v 被提升为单元，内层通过间接引用读取到 outer。",
        "tag": "practice"
      },
      {
        "id": "01-02-04-o5",
        "q": "一个模块有多个函数要读同一份配置，其中只有一个函数负责刷新它，怎样组织最稳妥？",
        "options": [
          "让每个函数都声明全局，需要时直接改模块级变量",
          "把配置封装进一个可变对象或配置类，各函数只读属性，刷新函数改对象内部状态",
          "给每个函数加一个配置形参，由调用方各自传一份副本进去",
          "把配置写进内置命名空间，靠查找顺序的最后一层兜底读取"
        ],
        "answer": 1,
        "explain": "A 让多处赋值都能改全局，改动点分散且难以追踪；C 传副本会让各函数看到不同状态，一致性丢失；D 污染内置命名空间，任何模块都能改，风险最高。B 正确：名字只绑定一次，状态变化收敛在对象内部，读方无需声明。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "01-02-04-s1",
        "task": "写一段能跑的代码复现四级作用域的遮蔽关系：用模块级、外层函数局部、内层闭包、形参各造一个同名名字，打印每层读到的是哪一层，并用全局声明与非局部声明各改一次值验证生效。",
        "scaffold": "LEVEL = 'GLOBAL'\n\n\ndef outer():\n    level = 'ENCLOSING'\n    # 造一个读外层局部变量的内层函数\n    # 造一个用非局部声明改写它的内层函数\n    pass\n\n\ndef bump_global():\n    # 用全局声明改写 LEVEL\n    pass",
        "solution": "LEVEL = 'GLOBAL'\n\n\ndef outer():\n    level = 'ENCLOSING'\n\n    def with_param(level='LOCAL-PARAM'):\n        return level\n\n    def reader():\n        return level\n\n    def writer():\n        nonlocal level\n        level = 'ENCLOSING-CHANGED'\n        return level\n\n    print('param shadows ->', with_param())\n    print('reader before ->', reader())\n    print('writer ->', writer())\n    print('reader after ->', reader())\n    return level\n\n\ndef bump_global():\n    global LEVEL\n    LEVEL = 'GLOBAL-CHANGED'\n    return LEVEL\n\n\nif __name__ == '__main__':\n    print('module before ->', LEVEL)\n    outer()\n    print('global fn ->', bump_global())\n    print('module after ->', LEVEL)",
        "checks": [
          "能否说明形参为何能遮蔽外层同名变量，形参本身就是一种局部绑定",
          "能否解释写出非局部声明前后 reader 的返回值为什么变了，单元对象被写入",
          "能否指出漏掉全局声明时 bump_global 里会发生什么，模块级值保持不变",
          "能否用代码对象的局部名表与自由变量表验证编译器对名字的分类"
        ],
        "hints": [
          "先不加任何声明跑一遍，观察哪些名字报错、哪些读到的是外层值，再逐个补声明。",
          "非局部声明只能指向外层函数的局部变量，指向模块级名字会直接被语法错误拒绝。",
          "想看清分类结果，打印函数的代码对象里的局部名表与自由变量表，比猜更可靠。"
        ]
      }
    ]
  },
  "01-02-05": {
    "concept": {
      "oneLine": "表达式能被求值成一个对象，赋值是把右侧算出的那个对象绑定到左侧目标上，不做复制",
      "points": [
        "表达式有值，算术、函数调用、条件表达式、匿名函数都属于这一类；语句没有值，条件、循环、定义、导入、赋值本身都属于这一类。",
        "赋值的执行分成两段：先把右侧完整求值成一个对象，再从左到右把目标逐个绑定到这个对象上。",
        "链式赋值只创建一次对象、连续绑定两次，所以两个名字指向同一个对象；解包赋值按目标个数分别取值。",
        "赋值目标可以是名字、属性、下标、切片、星号目标，但它们只在绑定阶段被写入，右侧求值阶段不会被触碰。"
      ],
      "terms": [
        {
          "name": "目标列表",
          "def": "赋值号左侧由逗号分隔的一组绑定目标，允许嵌套结构，允许其中一个带星号。"
        },
        {
          "name": "增强赋值",
          "def": "形如加等号的赋值，先尝试就地运算，类型不支持就地实现时才退化成先算再绑定。"
        },
        {
          "name": "表达式语句",
          "def": "把表达式放在语句位置，只为它的副作用而写，求值结果被直接丢弃。"
        }
      ]
    },
    "principle": {
      "body": "赋值语句在字节码层面分成两段。右侧表达式先被编译成完整求值序列，结果留在求值栈顶；随后按目标从左到右生成存储指令，把栈顶那个对象依次绑定到名字槽位、对象属性或容器下标。链式赋值只有一次右侧求值，同一个对象被连续存储两次，所以两个名字的身份相同，用链式赋值初始化两个列表就得到互相牵连的结果。\n\n解包赋值走另一条路径：右侧求值成一个对象后拆成迭代器，按目标个数取元素，取多了报值错误并提示元素过多，取少了同样报错并提示不足。带星号的目标用专门指令收集中间剩余元素，收集结果固定为列表，与原容器类型无关，即使原对象是元组也是如此。\n\n增强赋值与普通赋值不同源。它先尝试就地运算：列表实现了就地拼接，返回同一个对象，所有指向它的名字都看到变化；元组没有就地实现，运算退化成先建新对象再绑定，原来指向旧元组的名字看不到变化。同一个加等号在列表与元组上的别名可见性因此相反。\n\n设计动因是把先求值再绑定固定成两段，保证右侧只算一次、目标从左到右依次可见，并让名字赋值与属性、下标赋值共享同一套语法。代价是链式赋值天然共享对象，想要独立副本必须显式复制。\n\n可验证结论有三条。第一，链式赋值后对一个名字追加元素，另一个名字看到同样内容，身份比较返回真；写成解包形式则返回假。第二，把链式赋值反汇编，只看到一次常量加载与两次存储。第三，对列表做加等号之后，事先保存的别名能看到新元素；改成先加再赋值，别名保持原样。",
      "source": null,
      "pitfalls": [
        "用链式赋值一次初始化两个容器，以为是两次独立构造，结果任意一边追加另一边跟着变。",
        "把列表加等号与先加再赋值当成等价，前者改到所有别名可见，后者只改当前名字，替换实现后行为静默变化。",
        "在形参默认值里写一个空列表，默认值只在定义时创建一次，之后所有调用共享它，累积结果跨调用泄漏。"
      ]
    },
    "objective": [
      {
        "id": "01-02-05-o1",
        "q": "关于 Python 的赋值语句，下面哪种描述符合它的实际语义？",
        "options": [
          "赋值把右侧的值复制一份放进左侧名字对应的存储位置",
          "赋值把左侧目标绑定到右侧求值得到的那个对象上，不复制对象",
          "赋值是一个表达式，本身会返回被赋的值，可以嵌在其它表达式内部",
          "赋值先绑定左侧目标，再对右侧表达式求值，以便目标提前就位"
        ],
        "answer": 1,
        "explain": "A 把绑定说成复制，可变对象因此被误认为彼此隔离；C 把赋值当表达式，实际它是语句，把赋值写进括号里是语法错误；D 颠倒了顺序，右侧必须先算完才能知道要绑定什么。B 正确：名字与对象之间是引用关系。",
        "tag": "concept"
      },
      {
        "id": "01-02-05-o2",
        "q": "执行 a = b = [] 之后，a 与 b 之间的关系是什么？",
        "options": [
          "两个名字指向同一个列表对象，任意一边修改另一边都能看到",
          "两个名字各自指向独立的空列表，互相之间没有任何影响",
          "b 指向 a 的一份副本，只有在首次修改时才分离成两个对象",
          "语法错误，链式赋值的右侧不允许出现可变对象"
        ],
        "answer": 0,
        "explain": "B 把链式赋值当成两次独立构造，实际右侧只构造一次；C 描述的写时复制在 Python 里并不存在；D 编造了语法限制，这种写法完全合法。A 正确：右侧求值一次，同一个对象被连续存储两次，身份相同。",
        "tag": "principle"
      },
      {
        "id": "01-02-05-o3",
        "q": "下面代码执行后 alias 的值是什么？\n\nitems = [1]\nalias = items\nitems += [2]",
        "options": [
          "[1]，因为 alias 在增强赋值发生之前就已经取好了值",
          "[2]，因为加等号会先用右侧列表整体替换掉原列表的内容",
          "[1, 2]，因为列表的加等号是就地扩展，items 指向的对象本身被改了",
          "抛类型错误，同一个列表被两个名字引用时不允许做增强赋值"
        ],
        "answer": 2,
        "explain": "A 把绑定当成取值快照，alias 持有一份对象引用而不是拷贝；B 把加等号误解成整体替换，实际是追加；D 编造了限制，别名与增强赋值可以共存。C 正确：就地扩展返回同一个对象，所有别名都看到新元素。",
        "tag": "pitfall"
      },
      {
        "id": "01-02-05-o4",
        "q": "下面代码的输出是什么？\n\nx, *mid, y = [1, 2, 3, 4]\nprint(mid, type(mid).__name__)",
        "options": [
          "打印 [2, 3] 与 tuple，星号目标收成元组",
          "打印 2 3 与 str，星号目标把剩余元素拼成字符串",
          "抛值错误，因为目标个数与元素个数不一致",
          "打印 [2, 3] 与 list，星号目标固定收成列表"
        ],
        "answer": 3,
        "explain": "A 结论对但类型错，星号目标不会沿用原容器的类型；B 把剩余元素当成字符串拼接；C 误判解包规则，星号目标吸收多余元素正是它的用途。D 正确：拆包指令把中间剩余元素收集为列表。",
        "tag": "practice"
      },
      {
        "id": "01-02-05-o5",
        "q": "要在一次循环里把字典的键与值分别累加到两个容器，同时保持原字典不变，哪种写法最稳？",
        "options": [
          "循环解包出键与值，分别追加到两个独立构造的容器里",
          "先把两个名字用链式赋值指向同一个空列表，循环里省一次构造",
          "循环取键之后用下标取首尾字符，避免解包的额外开销",
          "把原字典直接赋给键容器，循环结束后再按位置切片分离"
        ],
        "answer": 0,
        "explain": "B 让两个名字共享同一个列表，键与值混在一起；C 对迭代得到的键做下标运算，键是字符串时拿到的是字符而不是值；D 让键容器指向原字典，根本没有分离。A 正确：解包拿到键值对，两个独立容器语义清晰。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "01-02-05-s1",
        "task": "写一个函数把形如键值对列表的行拆成两个列表返回；再写一段演示代码，对比链式赋值与解包赋值在可变对象上的差异，输出身份比较结果以及两次修改之后的内容。",
        "scaffold": "def split_pairs(rows):\n    # rows 形如 [('x', 1), ('y', 2)]\n    # 返回 (keys, values) 两个列表\n    pass\n\n\ndef demo_chain_vs_unpack():\n    # 造一组链式赋值、一组解包赋值，各自追加元素后打印身份与内容\n    pass",
        "solution": "def split_pairs(rows):\n    keys, values = [], []\n    for key, value in rows:\n        keys.append(key)\n        values.append(value)\n    return keys, values\n\n\ndef demo_chain_vs_unpack():\n    a = b = []\n    a.append(1)\n    c, d = [], []\n    c.append(1)\n    print('a is b ->', a is b, a, b)\n    print('c is d ->', c is d, c, d)\n\n\nif __name__ == '__main__':\n    print(split_pairs([('x', 1), ('y', 2)]))\n    demo_chain_vs_unpack()",
        "checks": [
          "能否解释链式赋值下 a 与 b 的身份比较为什么为真，而解包形式为假",
          "能否让 split_pairs 返回两个可独立修改的列表，修改其中一个不影响另一个",
          "能否说明循环解包 key, value 与直接遍历 items 得到的对象差异",
          "能否指出把形参默认值写成空列表会带来哪种跨调用污染"
        ],
        "hints": [
          "一次构造再绑定两次，与构造两次再各绑一次，是两个完全不同的动作，先想清楚右侧被求值了几次。",
          "身份比较用 is，打印时把两个名字与它们的内容一起输出，能直接看出共享还是独立。",
          "返回值是两个名字时，括号省略也构成元组解包，调用方同样可以按位置接住。"
        ]
      }
    ]
  },
  "01-02-06": {
    "concept": {
      "oneLine": "一个问是不是同一个对象，一个问值是否相等，两者在不可变小对象上会偶然给出相同答案",
      "points": [
        "身份比较只看两个指针是否指向同一个对象，不调用任何相等协议；相等比较调用类型的相等方法，可以被重载。",
        "身份相同必然值相等，值相等却不代表同一对象，所以用身份判断相等会在某些输入上碰巧正确。",
        "小整数在启动时被预先创建并复用，短字符串字面量在编译期被驻留，这两类对象让身份比较偶然为真。",
        "只有与单例比较时才应该用身份判断，其余场景一律用相等比较，否则测试在不同版本或不同构造路径下会翻转。"
      ],
      "terms": [
        {
          "name": "驻留",
          "def": "把内容相同的不可变对象复用成同一个实例，使身份比较在无意中成立，属于实现层面优化。"
        },
        {
          "name": "对象标识",
          "def": "对象在整个生命周期内唯一的整数，CPython 里通常就是内存地址，回收后可能被复用。"
        },
        {
          "name": "单例",
          "def": "进程内只存在一个实例的对象，比较它们的正确方式是身份判断，不受相等方法影响。"
        }
      ]
    },
    "principle": {
      "body": "身份比较编译成一条指针比较指令，只判断两个栈上对象是否为同一个，不触发任何 Python 层协议，代价恒定。相等比较先做身份快速路径，同一个对象直接判真；否则调用左操作数的相等方法，返回未实现时再试右操作数的反射版本，都没有实现才回落到身份比较。所以相等比较的代价由类型决定，长列表比较要逐元素递归，耗时与长度成正比。\n\n身份会偶然等于值相等，根子在解释器的复用策略。小整数在启动阶段被预先创建并长期复用，两个小整数字面量往往指向同一个对象；超出范围之后，是否同一个取决于常量折叠与构造路径：同一代码对象里的相同字面量可能被合并，两次函数调用产生的整数则各是各的对象。字符串同理，只含标识符字符的字面量会被驻留，运行时拼接出来的同内容字符串通常不会。这些属于实现细节，语言规范只保证空值、真、假这类单例的唯一性。\n\n设计动因是提供一种常数时间、不受类型实现干扰的同一性判断，用于回答是不是那个特定对象：缓存是否命中、哨兵是否被替换、可选参数是否被显式提供。用相等比较做这件事不可靠，重载相等方法的类可以让任意对象与空值比较时返回真。\n\n失效边界有两处。第一，拿身份比较整数或字符串，在小对象与短驻留字符串上通过，换大数或换成运行时拼接就失败，测试与线上行为可能相反。第二，用相等比较判空值，重载相等方法的对象可能误判，某些数组的相等比较返回逐元素布尔数组，放进条件直接抛值错误。\n\n可验证结论有三条。第一，两次字符串转换构造的大整数相等但身份不同。第二，同一次编译里的相同字面量身份比较为真，拼接出的同内容字符串为假，驻留发生在编译期。第三，相等方法恒返回真的类与空值比较得到真，身份比较得到假，说明单例判断为何必须用身份。",
      "source": null,
      "pitfalls": [
        "在单元测试里用身份比较断言一个大整数或字符串，本地通过、换版本或换成计算得到的值就失败，报错信息还看不出原因。",
        "用相等比较判断参数是否为空值，遇到重载了相等方法的框架对象时得到意外的真值，分支走错。",
        "对多维数组写相等比较再放进条件，得到的是布尔数组而不是单个布尔值，条件判断直接抛值错误。"
      ]
    },
    "objective": [
      {
        "id": "01-02-06-o1",
        "q": "运算符 is 与 == 各自的判断依据是什么？",
        "options": [
          "is 比较两个对象的哈希值，== 比较两个对象的字符串表示",
          "两者都调用相等方法，只是 is 会先额外做一次类型检查",
          "is 比较类型是否相同，== 比较值是否相同，类型不同则 is 为假",
          "is 比较对象身份，== 调用相等协议比较值"
        ],
        "answer": 3,
        "explain": "A 把身份说成哈希，哈希相同并不代表同一个对象；B 让 is 也走相等方法，实际 is 不触发任何 Python 协议；C 把 is 降级成类型比较，同类型的两个不同对象身份比较通常为假。D 正确：一个是指针比较，一个走相等协议。",
        "tag": "concept"
      },
      {
        "id": "01-02-06-o2",
        "q": "写下 a = 100 与 b = 100 之后，身份比较为真，主要原因是？",
        "options": [
          "整数的相等方法被解释器优化成了身份比较",
          "赋值语句会把值相同的两个名字合并成同一个符号",
          "解释器预先创建并复用了常用范围内的整数对象",
          "编译器把两次赋值折叠成一次，只保留后一个名字"
        ],
        "answer": 2,
        "explain": "A 因果颠倒，是对象相同让相等比较的快速路径命中，而不是相等方法被改写；B 编造了符号合并，两个名字在命名空间里独立存在；D 说赋值被消除，前一个名字依然可读。C 正确：小整数缓存让两个名字指向同一对象。",
        "tag": "principle"
      },
      {
        "id": "01-02-06-o3",
        "q": "测试里写身份比较断言一个整数常量并通过了，为什么这种断言不可靠？",
        "options": [
          "因为身份比较对整数永远返回假，只是断言没被执行到",
          "因为该整数超出小整数缓存范围，是否同一对象取决于常量合并与构造路径",
          "因为断言语句在优化模式下会被整体剥离，与身份比较无关",
          "因为整数比较必须用成员运算而不是身份比较"
        ],
        "answer": 1,
        "explain": "A 与事实相反，同一常量表里的字面量可能让身份比较为真；C 描述的是断言自身的另一条风险，没有解释身份为何不稳定；D 把成员运算当成相等比较，属于概念混用。B 正确：换个构造路径或换个版本，身份就可能翻转。",
        "tag": "pitfall"
      },
      {
        "id": "01-02-06-o4",
        "q": "下面代码的输出是什么？\n\nx = int('257')\ny = int('257')\nprint(x is y, x == y)",
        "options": [
          "打印 False True",
          "打印 True True",
          "打印 False False",
          "打印 True False"
        ],
        "answer": 0,
        "explain": "B 假设这个整数也被缓存，缓存范围上界到不了这里；C 认为值相等也不成立，两个整数内容相同必然相等比较为真；D 把两者关系倒置，身份相同才蕴含值相等，反过来不成立。A 正确：两次转换各建一个对象，值相等而身份不同。",
        "tag": "practice"
      },
      {
        "id": "01-02-06-o5",
        "q": "函数用空值表示「调用方没有传这个参数」，判断时该用哪种写法？",
        "options": [
          "用相等比较判断是否为空值，因为它更通用，能覆盖更多类型",
          "用一个零值代表未传，省掉空值判断，让缺省更简单",
          "用身份比较判断是否为空值，不会被重载的相等方法干扰",
          "用取反判断，凡是假值都视为未传，写法最短"
        ],
        "answer": 2,
        "explain": "A 会被自定义相等方法影响，框架对象对空值也可能返回真；B 把零与未传混为一谈，零是合法输入；D 把空字符串、空列表、零都当成未传，语义被压缩。C 正确：空值是单例，身份判断精确且开销恒定。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "01-02-06-s1",
        "task": "写一个探查函数，用代码实测三件事：常用整数范围的身份复用情况、字面量与运行时拼接字符串的身份差异、自定义相等方法对空值比较的干扰；每组结果按身份结果与相等结果的格式成对打印。",
        "scaffold": "class AlwaysEqual:\n    pass\n\n\ndef probe_small_int():\n    # 比较两小整数字面量、两个大整数字面量、两次转换得到的同一数值\n    pass\n\n\ndef probe_interned():\n    # 比较字面量与拼接结果，再比较两次相同字面量\n    pass\n\n\ndef probe_eq_hijack():\n    # 造一个相等方法恒真的对象，分别与空值做身份比较与相等比较\n    pass",
        "solution": "class AlwaysEqual:\n    def __eq__(self, other):\n        return True\n\n\ndef probe_small_int():\n    a, b = 256, 256\n    print('256 literal ->', a is b, a == b)\n    c, d = 257, 257\n    print('257 literal ->', c is d, c == d)\n    e, f = int('257'), int('257')\n    print('257 from int ->', e is f, e == f)\n\n\ndef probe_interned():\n    literal = 'abab'\n    again = 'abab'\n    built = 'ab' * 2\n    print('literal vs built ->', literal is built, literal == built)\n    print('literal vs literal ->', literal is again, literal == again)\n\n\ndef probe_eq_hijack():\n    obj = AlwaysEqual()\n    print('obj vs None ->', obj is None, obj == None)\n\n\nif __name__ == '__main__':\n    probe_small_int()\n    probe_interned()\n    probe_eq_hijack()",
        "checks": [
          "能否指出大整数字面量的身份结果依赖常量合并，属于实现细节而不能写进断言",
          "能否解释拼接字符串与字面量为什么相等却不一定是同一个对象",
          "能否用重载相等方法的对象演示身份比较与相等比较给出相反结论",
          "能否说明为什么与空值比较时必须用身份判断而不是相等判断"
        ],
        "hints": [
          "想稳定复现身份不同，就用同一条构造语句跑两次，让解释器各建一个对象，别依赖字面量。",
          "字符串驻留发生在编译期，拼接在运行期，把这两种来源放在一起对比差异最明显。",
          "让相等方法无条件返回真，就能看出相等比较被劫持时单例判断会怎样失效。"
        ]
      }
    ]
  },
  "01-03-01": {
    "concept": {
      "oneLine": "整数按需扩容所以不溢出，浮点用 53 位二进制有效数近似十进制小数",
      "points": [
        "int 的长度只受内存限制，2**1000 也能精确算出全部数位，不存在定长整数那种静默回绕。",
        "float 是 64 位 IEEE 754 双精度：1 位符号、11 位指数、52 位尾数，隐含前导 1 后有效位为 53 位。",
        "0.1、0.2、0.3 这类十进制小数在二进制里是无限循环，写进 float 的那一刻就已经被舍入。",
        "int 与 float 混合运算先把 int 转成 float，超过 2**53 的整数会丢掉低位，但 int 与 float 的比较本身是精确的。",
        "金额、累计求和、精确相等判断这三类场景不要用 float，改用整数分、Decimal 或 Fraction。"
      ],
      "terms": [
        {
          "name": "任意精度整数",
          "def": "按需扩展数位数组的整数表示，位数只受可用内存限制。"
        },
        {
          "name": "尾数",
          "def": "浮点数中承载有效数字的位段，双精度固定 53 个二进制位。"
        },
        {
          "name": "ulp",
          "def": "相邻两个可表示浮点数之间的间距，数值量级越大间距越宽。"
        },
        {
          "name": "最短往返表示",
          "def": "repr 打印的十进制串能唯一还原原浮点值，是 3.1 起的默认行为。"
        }
      ]
    },
    "principle": {
      "body": "CPython 的 int 是变长对象：符号单独存，绝对值拆成若干个 30 位的 digit 组成数组，数组按需扩容。加法从低位 digit 开始逐段相加并向下一段传进位；乘法按 digit 分段乘再累加，段数超过阈值后换成 Karatsuba 分治减少乘法次数。所以 2**1000 能算出完整结果，代价是每次运算都要在数组上循环，比单条指令完成的硬件整数慢得多。\n\nfloat 走硬件路径，对应 IEEE 754 双精度：1 位符号、11 位指数、52 位尾数，规格化数隐含前导 1，有效二进制位是 53 位。任何十进制数进入 float 前都要舍入到最近的二进制分数，默认就近取偶。0.1 的二进制展开是 0.0001100110011… 的循环小数，只能截断保存。于是 0.1 + 0.2 得到 0.30000000000000004：两个操作数一开始就不是精确的 0.1 与 0.2，误差在相加后落到第 17 位有效数字上。\n\n让 int 不溢出，是拿运算速度换正确性：在语言层面消除回绕这类静默错误，代价是数组循环与内存占用。让 float 直接映射硬件格式，是拿十进制精确性换吞吐：FPU 一条指令就能完成一次双精度加法。两种表示并存，等于把精度需求交回给调用方判断。\n\n边界可以实测：float(2**53 + 1) == 2.0**53 为 True，低位被舍掉；而 2**53 + 1 == 2.0**53 为 False，因为 CPython 比较 int 与 float 时做精确比较，不是先转 float。循环把 0.1 累加十次得 0.9999999999999999；但从 3.12 起内置 sum 对浮点改用补偿求和，sum([0.1] * 10) 反而等于 1.0，同一组数换个写法换结果，说明误差取决于运算顺序。浮点加法还不满足结合律，(0.1 + 0.2) + 0.3 与 0.1 + (0.2 + 0.3) 的位模式不同。结论是可验证的：判等用 math.isclose，精确有理数用 Fraction，金额用整数分或 Decimal。",
      "source": null,
      "pitfalls": [
        "用 float 存金额并按分累加，一万笔之后总额变成 100.00000000001425 这类带尾巴的数，对账时两个系统怎么都对不上。",
        "把 x == 0.3 当作判等条件，0.1 + 0.2 得到的 0.30000000000000004 永远匹配不上，分支会静默走错一边。",
        "以为 int 与 float 比较会先转 float，于是用 2**53 + 1 == 2.0**53 去证明精度丢失，结论正好反了。"
      ]
    },
    "objective": [
      {
        "id": "01-03-01-o1",
        "q": "关于 Python 3 的 int 与 float，下面哪一项描述是准确的？",
        "options": [
          "int 是 64 位有符号整数，超出范围后会静默回绕成负数",
          "int 是变长表示、位数只受内存限制；float 是 64 位 IEEE 754 双精度",
          "两者都用硬件定长寄存器存储，区别只是有效位数不同",
          "float 能精确表示任意十进制小数，只要有效数字不超过 15 位"
        ],
        "answer": 1,
        "explain": "A 把 Python 的 int 当成 C 的定长整数，回绕只发生在定宽类型上；C 说两者都走定长寄存器，实际 int 是变长数组；D 混淆了「15 位十进制可往返」与「可精确表示」，0.1 本身就不精确。B 才对：int 变长，float 是 53 位有效位的双精度。",
        "tag": "concept"
      },
      {
        "id": "01-03-01-o2",
        "q": "0.1 + 0.2 在 Python 里得到 0.30000000000000004，最根本的原因是什么？",
        "options": [
          "因为加号对 float 会先 round 到 15 位有效数字再相加",
          "因为 == 比较两个 float 时启用了容差，打印出来的值才是假象",
          "因为 0.1 与 0.2 的二进制展开是无限循环，入存时已被舍入，两段误差相加后落在末位",
          "因为 float 只有 32 位尾数，装不下 0.1 的完整小数"
        ],
        "answer": 2,
        "explain": "A 把舍入说成加法的内建步骤，加号不做任何 round；B 说 == 有容差，实际 == 是精确位比较，容差只在 math.isclose 里；D 把双精度说成 32 位，双精度尾数共 52 位加隐含位。C 对：两个操作数入存即被舍入，误差相加后落到末位。",
        "tag": "principle"
      },
      {
        "id": "01-03-01-o3",
        "q": "有人写 total = 0.0，循环 10000 次执行 total += 0.01，最后判断 total == 100.0。这段代码的问题是什么？",
        "options": [
          "误差逐次累积，total 实际是 100.00000000001425，相等判断会失败",
          "循环 10000 次会触发整数溢出，Python 抛出 OverflowError",
          "float 加法满足结合律，问题只是 += 被误写成了 = +",
          "total 会被自动提升为 Decimal，与 float 比较时抛 TypeError"
        ],
        "answer": 0,
        "explain": "B 把定宽整数的溢出搬到 Python，任意精度 int 不会溢出；C 说 float 加法满足结合律，恰好相反，浮点加法不满足结合律；D 说会自动提升为 Decimal，Python 从不做这种隐式提升。A 对：误差逐次累积，结果带尾数偏差，== 精确比较必然失败。",
        "tag": "pitfall"
      },
      {
        "id": "01-03-01-o4",
        "q": "下面代码输出什么？\n\nx = 2 ** 53\nprint(x == float(x), float(x + 1) == float(x))",
        "options": [
          "False False",
          "True False",
          "False True",
          "True True"
        ],
        "answer": 3,
        "explain": "A 与 C 都认为 x == float(x) 为假，但 2**53 恰好能被双精度精确表示，该式为 True；B 认为 float(2**53 + 1) 能与 float(2**53) 区分开，实际低位被舍入掉，两者相等。D 对：比较 int 与 float 时做的是精确比较，两个 print 都是 True。",
        "tag": "boundary"
      },
      {
        "id": "01-03-01-o5",
        "q": "要做一个小型记账功能，累加大量两位小数金额并要求总额精确到分，最合适的方案是？",
        "options": [
          "全程用 float 累加，最后对总额调用 round(total, 2)",
          "用 int 以「分」为单位存储与累加，输出时再格式化成元",
          "用 float 累加，比较时用 math.isclose 把容差放宽到 0.01",
          "用字符串拼接金额，靠补齐位数做进位"
        ],
        "answer": 1,
        "explain": "A 的误差在累加阶段已经产生，最后 round 只是盖住误差而非消掉误差；C 放宽容差会让「差一分」也判成相等，账目失去意义；D 用字符串做算术，进位要自己实现且极易错位。B 对：整数域内没有舍入，结果精确且可复现。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "01-03-01-s1",
        "task": "写 sum_demo.py：用循环把 0.1 累加十次、用 math.fsum 再算一次、用 Fraction 精确算一次，打印三者的 repr 并断言只有后两者等于 1.0；再用整数分累加 10000 笔 0.01 元，验证总额精确到分。",
        "scaffold": "import math\nfrom fractions import Fraction\n\n\ndef accumulate(step: float, times: int) -> float:\n    total = 0.0\n    # 在这里补全循环累加\n    return total\n\n\ndef main() -> None:\n    # 在这里比较三种算法并写断言\n    pass\n\n\nif __name__ == '__main__':\n    main()",
        "solution": "import math\nfrom fractions import Fraction\n\n\ndef accumulate(step: float, times: int) -> float:\n    total = 0.0\n    for _ in range(times):\n        total += step\n    return total\n\n\ndef main() -> None:\n    naive = accumulate(0.1, 10)\n    fused = math.fsum([0.1] * 10)\n    exact = sum(Fraction(1, 10) for _ in range(10))\n\n    print('逐次累加:', repr(naive))\n    print('fsum    :', repr(fused))\n    print('Fraction:', exact, '->', float(exact))\n\n    assert naive != 1.0\n    assert fused == 1.0\n    assert exact == Fraction(1, 1)\n\n    cents = sum([1] * 10000)\n    assert cents == 10000\n    print('整数分:', cents, '->', f'{cents / 100:.2f} 元')\n    print('float 累加 0.01 一万次:', repr(accumulate(0.01, 10000)))\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否用 repr 而不是 print 直接观察，看到 0.9999999999999999 的完整位数",
          "能否说清 naive 与 fsum 结果不同源于求和方式，而 Fraction 是精确推理",
          "能否解释整数分累加为什么不会出现浮点尾巴",
          "能否把断言写成 naive != 1.0，而不是靠打印后肉眼比对"
        ],
        "hints": [
          "先把每次累加的中间值打印出来，观察误差从第几步开始出现",
          "math.fsum 接收一个可迭代对象，先把 0.1 复制成列表再传进去",
          "Fraction(1, 10) 是精确表示，不要写成 Fraction(0.1)，那会把 float 误差带进来"
        ]
      }
    ]
  },
  "01-03-02": {
    "concept": {
      "oneLine": "按十进制语义存值与运算，精度和舍入方式由上下文显式控制",
      "points": [
        "构造方式决定精度：Decimal('0.1') 是精确的十进制 0.1，Decimal(0.1) 会把 float 的二进制误差整段继承下来。",
        "每次运算结果都按上下文 prec（默认 28 位有效数字）与 rounding 规则舍入，除法几乎总是要舍入。",
        "Decimal 与 float 不能混合运算，Decimal('1') + 0.1 直接抛 TypeError，这是刻意的隔离设计。",
        "== 比较的是数值，Decimal('1.20') 与 Decimal('1.2') 相等；要区分尾随零得用 compare_total 或 as_tuple。",
        "金额落地用 quantize(Decimal('0.01'), rounding=ROUND_HALF_UP) 明确到分，别依赖上下文默认的 ROUND_HALF_EVEN。"
      ],
      "terms": [
        {
          "name": "上下文 precision",
          "def": "有效数字位数上限，默认 28，超出部分按当前 rounding 规则舍入。"
        },
        {
          "name": "quantize",
          "def": "把 Decimal 舍入到指定指数，例如 Decimal('0.01')，可同时指定舍入方式。"
        },
        {
          "name": "ROUND_HALF_EVEN",
          "def": "就近取偶的舍入规则，也是 Decimal 上下文的默认值。"
        },
        {
          "name": "trap",
          "def": "上下文中控制某类异常是否抛出的开关，例如除零与非法运算。"
        }
      ]
    },
    "principle": {
      "body": "Decimal 的值由三部分组成：符号、十进制系数、指数，数值等于系数乘以 10 的指数次幂。加减乘都在十进制数字上做软件运算，结果按当前 context 的 prec 舍入到指定位数，默认 prec=28、rounding=ROUND_HALF_EVEN。除法一定可能不精确，所以 Decimal(1) / Decimal(3) 得到 28 个 3，再乘 3 得 0.9999999999999999999999999999，而不是 1。\n\nfloat 转 Decimal 是精确转换，不是「看起来像」：Decimal(0.1) 会展开成 0.1000000000000000055511151231257827021181583404541015625，因为二进制近似值本身就等于这个十进制数。字符串构造只走十进制解析，Decimal('0.1') 就是 0.1。这条差异决定了 Decimal 的可靠性完全取决于入口，先转字符串再构造是最省事的纪律。\n\n浮点用二进制是硬件效率的选择，会计与计费要的是十进制语义：0.1 元就是 0.1。Fraction 能精确表示有理数，但分母会随运算膨胀，也不方便按两位小数舍入；Decimal 用十进制系数加指数，既能精确表示常见小数，又能逐步显式控制舍入，是折中方案。代价是纯软件运算比 float 慢，且每次运算都可能丢精度。\n\n约束有三条容易踩：prec 说的是有效数字而不是小数位，prec=28 时 Decimal('1e30') + Decimal('1') 里的 1 会被直接舍掉；Decimal 与 float 混合运算抛 TypeError，必须先显式转换；上下文是线程与协程局部的，多线程各自设 prec 会得到不同结果。可验证结论：Decimal('0.1') + Decimal('0.2') == Decimal('0.3') 为 True；Decimal('2.675').quantize(Decimal('0.01'), rounding=ROUND_HALF_UP) 得 2.68，而 round(2.675, 2) 得 2.67；Decimal('1.20') == Decimal('1.2') 为 True，但两者 as_tuple() 的指数不同，compare_total 判为不相等。",
      "source": null,
      "pitfalls": [
        "用 Decimal(19.99) 这种 float 字面量构造，二进制误差被完整带进来，后面再 quantize 也回不到干净的 19.99。",
        "以为 prec 是小数位数，把 prec 设成 2 想保留两位小数，结果整数部分一长就被截断，正确做法是调用 quantize。",
        "在函数里改 getcontext().prec 却不还原，同进程后续所有 Decimal 运算都跟着变，测试之间互相污染。"
      ]
    },
    "objective": [
      {
        "id": "01-03-02-o1",
        "q": "Decimal 与 float 最本质的区别是什么？",
        "options": [
          "Decimal 是把 float 包了一层，只是打印时补齐小数位",
          "Decimal 内部保存字符串，因此只能做加减法",
          "Decimal 用十进制系数与指数存值、按上下文精度与舍入规则运算；float 用二进制分数并由硬件格式定精度",
          "Decimal 的精度不受任何限制，运算结果永远精确"
        ],
        "answer": 2,
        "explain": "A 把 Decimal 说成 float 的包装，实际它是独立的十进制实现；B 说内部存字符串，实际存的是整数系数与指数，乘除照样可用；D 说精度无上限，默认 prec 只有 28 位有效数字。C 对：十进制存值加显式上下文，才是它与二进制浮点的分界。",
        "tag": "concept"
      },
      {
        "id": "01-03-02-o2",
        "q": "Decimal(1) / Decimal(3) * 3 得到 0.9999999999999999999999999999，原因是什么？",
        "options": [
          "默认上下文 prec=28，1/3 先被舍入成 28 位有效数字，再乘 3 回不到 1",
          "先除后乘的顺序被 Decimal 优化掉了，结果与运算顺序无关",
          "因为 1/3 是无限小数，Decimal 会抛异常并返回上一次的缓存值",
          "因为乘号会把 Decimal 隐式转成 float 再计算，误差来自二进制"
        ],
        "answer": 0,
        "explain": "B 说运算顺序被优化，Decimal 不会做代数化简；C 说抛异常并返回缓存，除法只会按上下文舍入，不抛异常；D 说隐式转 float，Decimal 与 float 混算直接 TypeError。A 对：28 位有效数字的舍入在除法那一步就发生了。",
        "tag": "principle"
      },
      {
        "id": "01-03-02-o3",
        "q": "金额计算里写 price = Decimal(19.99) 为什么不可靠？",
        "options": [
          "Decimal 构造函数只接受字符串，传 float 会抛 TypeError",
          "19.99 会先被转成字符串 '19.99'，末尾的 9 在解析时丢失",
          "这样构造的 Decimal 精度被固定为两位小数，乘法后会溢出",
          "float 字面量 19.99 本身已是二进制近似值，Decimal(float) 把这段误差完整继承下来"
        ],
        "answer": 3,
        "explain": "A 说传 float 会抛 TypeError，构造可以接受 float，抛错的只是混合运算；B 说会经字符串解析，float 构造走的是精确转换而非十进制解析；C 说精度被固定成两位，Decimal 不按构造方式定精度。D 对：19.99 的 float 值已是近似值，继承下来就是 19.98999… 那一长串。",
        "tag": "pitfall"
      },
      {
        "id": "01-03-02-o4",
        "q": "下面代码输出什么？\n\nfrom decimal import Decimal, ROUND_HALF_UP\nprint(Decimal('2.675').quantize(Decimal('0.01'), rounding=ROUND_HALF_UP))\nprint(round(2.675, 2))",
        "options": [
          "2.68 与 2.68",
          "2.68 与 2.67",
          "2.67 与 2.67",
          "2.67 与 2.68"
        ],
        "answer": 1,
        "explain": "A 认为两者一致，忽略了 float 那条路径先受二进制近似影响；C 把 Decimal 那条也算成 2.67，但十进制 2.675 的 half-up 就该进到 2.68；D 把两者位置对调了。B 对：quantize 在十进制上精确进位，round 看到的是略小于 2.675 的二进制值。",
        "tag": "boundary"
      },
      {
        "id": "01-03-02-o5",
        "q": "需要按会计规则把每笔金额四舍五入到分并入库，最合适的做法是？",
        "options": [
          "直接 round(amount, 2)，默认行为已经够用",
          "先转成 float 再 round，最后把结果转成字符串存库",
          "用 Decimal 配合 quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)，以定点值存储",
          "用 Fraction 保存金额，舍入时直接截断分子"
        ],
        "answer": 2,
        "explain": "A 的 round 走就近取偶且受二进制近似影响，同一笔金额可能少一分；B 转 float 等于把误差再引进一次；D 截断分子得到的是向下取整，永远少收。C 对：定点指数加显式舍入规则，结果可复现也便于入库。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "01-03-02-s1",
        "task": "写 split_bill.py：实现 split_amount(total, weights)，用 Decimal 把一笔金额按权重拆成若干份，每份精确到分且总和必须严格等于原金额，多出的分补给最后一份。至少用 100.00 分三份和 0.10 分三份两组数据验证。",
        "scaffold": "from decimal import Decimal, ROUND_HALF_UP\n\nCENT = Decimal('0.01')\n\n\ndef split_amount(total: str, weights: list) -> list:\n    \"\"\"按权重拆分金额，返回精确到分的 Decimal 列表，总和等于 total。\"\"\"\n    # 在这里补全拆分逻辑\n    raise NotImplementedError\n\n\ndef main() -> None:\n    # 在这里调用并写断言\n    pass\n\n\nif __name__ == '__main__':\n    main()",
        "solution": "from decimal import Decimal, ROUND_HALF_UP\n\nCENT = Decimal('0.01')\n\n\ndef split_amount(total: str, weights: list) -> list:\n    \"\"\"按权重拆分金额，返回精确到分的 Decimal 列表，总和等于 total。\"\"\"\n    total_d = Decimal(total).quantize(CENT, rounding=ROUND_HALF_UP)\n    weight_d = [Decimal(str(w)) for w in weights]\n    weight_sum = sum(weight_d)\n    if weight_sum \u003c= 0:\n        raise ValueError('权重之和必须为正')\n    parts = []\n    allocated = Decimal('0.00')\n    for w in weight_d[:-1]:\n        share = (total_d * w / weight_sum).quantize(CENT, rounding=ROUND_HALF_UP)\n        parts.append(share)\n        allocated += share\n    parts.append((total_d - allocated).quantize(CENT))\n    return parts\n\n\ndef main() -> None:\n    for total, weights in (('100.00', [1, 1, 1]), ('0.10', [1, 1, 1]), ('99.99', [3, 5, 2])):\n        parts = split_amount(total, weights)\n        print(total, weights, '->', parts, '合计', sum(parts))\n        assert sum(parts) == Decimal(total).quantize(CENT)\n        assert all(p.as_tuple().exponent == -2 for p in parts)\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否保证任意 total 与 weights 下，各部分之和严格等于原金额而不是差一分",
          "能否让每份的指数都是 -2，用 as_tuple() 检查而不是只看打印结果",
          "能否说出为什么最后一份要用总额减已分配额，而不是同样按权重算",
          "能否用字符串构造 Decimal，避免 float 字面量把误差带进来"
        ],
        "hints": [
          "先算前面 n-1 份并累加，最后一份用减法兜底，余数自然落到它身上",
          "quantize 的第二个参数决定小数位，rounding 决定 .5 往哪边走",
          "检查指数可以直接看 as_tuple().exponent，它为 -2 才说明确实是分"
        ]
      }
    ]
  },
  "01-03-03": {
    "concept": {
      "oneLine": "str 存 Unicode 码点、bytes 存字节，两者只能在显式编码下互转",
      "points": [
        "长度语义不同：len('中文') 是 2 个码点，len('中文'.encode('utf-8')) 是 6 个字节。",
        "encode 是 str 到 bytes，decode 是 bytes 到 str，方向写反会在运行时抛 AttributeError。",
        "两侧失败模式不同：编码侧遇到孤立代理项抛 UnicodeEncodeError，解码侧遇到非法字节抛 UnicodeDecodeError。",
        "open() 不写 encoding 就用平台默认值，中文 Windows 常是 cp936，Linux 常是 UTF-8，同一个文件跨平台读出不同文本。",
        "bytes 是整数序列：b'abc'[0] 得到 97，只有切片 b'abc'[0:1] 才回到 bytes。"
      ],
      "terms": [
        {
          "name": "码点",
          "def": "Unicode 为每个字符分配的整数编号，例如字母 A 是 U+0041。"
        },
        {
          "name": "UTF-8",
          "def": "把码点编成 1 到 4 个字节的变长编码，ASCII 区间保持单字节。"
        },
        {
          "name": "默认编码",
          "def": "open 未指定 encoding 时实际采用的编码，取自运行环境的 locale 设置。"
        },
        {
          "name": "errors 策略",
          "def": "encode 与 decode 遇到非法数据时的处理方式，取值为 strict、ignore、replace 等。"
        }
      ]
    },
    "principle": {
      "body": "str 的语义单位是码点：'中' 是 U+4E2D 一个码点，索引、切片、len 全按码点计。bytes 的语义单位是字节，下标得到 0 到 255 的整数。encode 按指定编码把每个码点展开成字节序列，decode 反向把字节序列组装回码点。UTF-8 的展开规则由码点区间决定：U+0000 到 U+007F 占 1 字节，U+0080 到 U+07FF 占 2 字节，U+0800 到 U+FFFF 占 3 字节，更高码点占 4 字节。中文常用字落在三字节区，emoji 落在四字节区，所以同一个字符串按字符数和按字节数算出的长度可以差三倍。\n\n解码要逐段校验起始字节的高位前缀与后续字节的 10 开头格式，任何不合法就抛 UnicodeDecodeError；编码遇到 U+D800 到 U+DFFF 的代理项会抛 UnicodeEncodeError，因为 UTF-8 不允许单独编码代理。errors 参数把异常降级：replace 用 U+FFFD 顶替坏数据，ignore 直接丢弃，两者都会让原始信息不可逆地丢失。\n\nPython 2 的 str 实际是字节串，文本与二进制混在一起，任何隐式解码都在猜编码，中文环境最典型的结果就是乱码。Python 3 把两者拆开，强制每个转换点显式声明编码，代价是所有 I/O 都要写 encoding，换来的是「哪里需要解码」在代码里直接可见。\n\nopen() 的默认编码来自 locale 设置，中文 Windows 上是 cp936，Linux 上常是 UTF-8，同一份 UTF-8 文件在两处读出的文本不同。可验证结论：len('中文') 为 2 而 len('中文'.encode()) 为 6；b'\\xff\\xfe'.decode('utf-8') 抛 UnicodeDecodeError；带 BOM 的文件用 encoding='utf-8' 打开会在开头留一个 U+FEFF 字符，改用 utf-8-sig 才会剥掉；把多字节字符按字节截断后再用 errors='replace' 解码，会得到一个 U+FFFD。",
      "source": null,
      "pitfalls": [
        "open(path) 不写 encoding，在 Windows 上按 cp936 写盘、在 Linux 上按 UTF-8 读，跨平台部署后全文乱码且不报错。",
        "用 len(s) 当字节数去做长度校验或分页截断，遇到中文与 emoji 直接算错，还会把多字节序列切断。",
        "用 errors='ignore' 掩盖解码错误，脏数据被静默丢掉，等统计结果对不上时已经无法定位源头。"
      ]
    },
    "objective": [
      {
        "id": "01-03-03-o1",
        "q": "关于 Python 3 的 str 与 bytes，下面哪一项正确？",
        "options": [
          "str 是 UTF-8 字节序列，bytes 是 Latin-1 字节序列",
          "str 是 Unicode 码点序列，bytes 是不可变的原始字节序列，两者互转必须显式指定编码",
          "bytes 可以直接和 str 用加号拼接，Python 会按 UTF-8 自动解码",
          "str 不可变而 bytes 可变，这是两者唯一的区别"
        ],
        "answer": 1,
        "explain": "A 把 str 说成 UTF-8，str 在内存里与具体编码无关；C 说可以加号拼接，bytes 与 str 相加直接抛 TypeError；D 把可变性当成唯一区别，实际根本区别是码点与字节两种语义。B 对：转换必须显式指定编码，这条约束正是 Python 3 的设计核心。",
        "tag": "concept"
      },
      {
        "id": "01-03-03-o2",
        "q": "为什么 len('中') 是 1，而 len('中'.encode('utf-8')) 是 3？",
        "options": [
          "因为 UTF-8 给所有非 ASCII 字符统一补 3 个字节，与码点大小无关",
          "因为 len 作用在 str 上统计的是显示宽度，全角字符按 1 计",
          "因为 encode 会给每个字符附加 3 字节的编码头",
          "因为 str 长度按码点计，而 UTF-8 把 U+4E2D 这类码点编成 3 个字节，bytes 长度按字节计"
        ],
        "answer": 3,
        "explain": "A 说非 ASCII 一律 3 字节，实际两字节区与四字节区都存在；B 把 len 说成显示宽度统计，len 数的是码点；C 说会加编码头，UTF-8 没有逐字符头。D 对：三字节属于 U+0800 到 U+FFFF 区间，两个 len 量的根本不是同一种单位。",
        "tag": "principle"
      },
      {
        "id": "01-03-03-o3",
        "q": "执行 b'\\xff\\xfe'.decode('utf-8') 会发生什么？",
        "options": [
          "抛出 UnicodeDecodeError，因为 0xFF 不是 UTF-8 里合法的起始字节",
          "返回由 U+00FF 与 U+00FE 两个码点组成的字符串，非法字节被原样保留",
          "返回空字符串，非法字节被自动丢弃",
          "抛出 AttributeError，因为 bytes 类型没有 decode 方法"
        ],
        "answer": 0,
        "explain": "B 把拉丁字母的映射规则套到 UTF-8 上，UTF-8 不会把 0xFF 解释成字符；C 说自动丢弃，丢弃只在显式传 errors='ignore' 时发生；D 说 bytes 没有 decode，decode 正是 bytes 的方法之一。A 对：UTF-8 的默认策略是严格校验，非法字节直接报错。",
        "tag": "pitfall"
      },
      {
        "id": "01-03-03-o4",
        "q": "下面代码输出什么？\n\ns = 'a中'\nb = s.encode('utf-8')\nprint(len(s), len(b), b[:2].decode('utf-8', errors='replace') == 'a' + chr(0xFFFD))",
        "options": [
          "2 4 False，因为 b[:2] 恰好切开了一个完整字符",
          "2 3 True，因为切片按字符而不是按字节进行",
          "2 4 True，截断的半个序列被替换成一个替换字符",
          "1 4 True，str 的长度按显示宽度算"
        ],
        "answer": 2,
        "explain": "A 把切片说成按字符切，bytes 切片按字节切，所以第 2 个字节后剩下的半个序列会触发替换；B 把 bytes 切片当成字符切片，长度也不对，b 实际 4 字节；D 把 len 说成显示宽度。C 对：errors='replace' 把不完整序列换成一个 U+FFFD。",
        "tag": "boundary"
      },
      {
        "id": "01-03-03-o5",
        "q": "要读用户上传的 UTF-8 CSV，并保证 Windows 与 Linux 上结果一致，最稳妥的做法是？",
        "options": [
          "依赖 open() 的默认编码，让运行时按平台决定",
          "显式 open(path, encoding='utf-8', newline='')，遇到带 BOM 的文件改用 utf-8-sig",
          "以二进制模式读入整块 bytes，然后直接对整块调用 str(blob)",
          "用 latin-1 读入，再逐字符转成 UTF-8"
        ],
        "answer": 1,
        "explain": "A 的平台默认编码不同，正是乱码的来源；C 的 str(blob) 得到的是 b 开头的字节表示，不是解码后的文本；D 用 latin-1 会把每个字节当独立字符，中文全变乱码且不可逆。B 对：显式指定编码与换行策略，BOM 交给 utf-8-sig 处理。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "01-03-03-s1",
        "task": "写 safe_truncate.py：实现 safe_truncate(text, max_bytes)，在 UTF-8 编码后不超过 max_bytes 的前提下保留尽量多的完整字符，绝不返回半个字符；再对同一段中文分别用 0、3、9、26、100 五个上限测试并断言结果是原文前缀。",
        "scaffold": "def safe_truncate(text: str, max_bytes: int) -> str:\n    \"\"\"按 UTF-8 字节数截断，保证不产生不完整的多字节字符。\"\"\"\n    # 在这里补全截断逻辑\n    raise NotImplementedError\n\n\ndef main() -> None:\n    text = '订单已提交，请稍候'\n    # 在这里遍历上限并写断言\n    pass\n\n\nif __name__ == '__main__':\n    main()",
        "solution": "def safe_truncate(text: str, max_bytes: int) -> str:\n    \"\"\"按 UTF-8 字节数截断，保证不产生不完整的多字节字符。\"\"\"\n    if max_bytes \u003c 0:\n        raise ValueError('max_bytes 不能为负')\n    data = text.encode('utf-8')\n    if len(data) \u003c= max_bytes:\n        return text\n    cut = data[:max_bytes]\n    while cut:\n        try:\n            return cut.decode('utf-8')\n        except UnicodeDecodeError:\n            cut = cut[:-1]\n    return ''\n\n\ndef main() -> None:\n    text = '订单已提交，请稍候'\n    print(f'原文 {len(text)} 字符 / {len(text.encode(\"utf-8\"))} 字节')\n    for limit in (0, 3, 9, 26, 100):\n        out = safe_truncate(text, limit)\n        assert text.startswith(out)\n        assert len(out.encode('utf-8')) \u003c= limit\n        print(f'limit={limit:>3} chars={len(out):>2} bytes={len(out.encode(\"utf-8\")):>2} -> {out!r}')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否保证返回值解码后不超过 max_bytes，且不出现替换字符",
          "能否处理 max_bytes 为 0 与大于整体字节数这两种边界",
          "能否说清为什么不能先按字符数算长度再截断",
          "能否用 startswith 验证结果是原文前缀，而不是只看字节数"
        ],
        "hints": [
          "先整体 encode，再在字节层面切，切完尝试 decode",
          "捕获 UnicodeDecodeError 后每次少切一个字节，直到能解开",
          "空字节串 decode 得到空字符串，可以直接作为兜底返回值"
        ]
      }
    ]
  },
  "01-03-04": {
    "concept": {
      "oneLine": "在字符串字面量里直接写表达式，并用格式说明符控制宽度、精度与对齐",
      "points": [
        "f-string 在求值时就把表达式算完并生成新的 str，之后原变量再变也不影响已生成的字符串。",
        "格式说明符从冒号开始，顺序是填充与对齐、符号、宽度、分组、精度、类型，写错顺序会抛 ValueError。",
        "转换符 !r、!s、!a 先于格式说明符生效，先把值转成 repr、str 或 ascii 形式再套宽度与精度。",
        "3.12 之前表达式里不能出现与外层相同的引号，也不能含反斜杠，嵌套字典取值最容易撞上这条限制。",
        "说明符里还能再嵌一层花括号做动态宽度，f'{v:{w}.2f}' 比手工拼接更不容易漏空格。"
      ],
      "terms": [
        {
          "name": "格式说明符",
          "def": "冒号后那段迷你语言，控制填充、对齐、宽度、精度与呈现类型。"
        },
        {
          "name": "转换符",
          "def": "!r、!s、!a，在套用格式之前先把值转成 repr、str 或 ascii 形式。"
        },
        {
          "name": "嵌套替换字段",
          "def": "说明符内部再出现的花括号，用来动态给出宽度或精度。"
        },
        {
          "name": "调试等号",
          "def": "f'{x=}' 的写法，会连表达式源码一起输出，3.8 起可用。"
        }
      ]
    },
    "principle": {
      "body": "f-string 不是运行时模板引擎，而是语法结构：编译器把字面量切成固定文本段与替换字段，生成一串字节码，每个字段依次求值、按需调用转换函数，再调用 format(value, spec) 得到片段，最后拼成一个新字符串。说明符在编译期就被识别，运行时只需按迷你语言逐段解释填充、对齐、宽度、精度、类型。\n\n迷你语言的分段顺序是固定的：先看前两个字符里有没有对齐符号，有则第一个字符是填充；接着是正负号与 # 前缀；然后是补零标志与宽度；再是千分位分组；最后是精度与类型。顺序一旦写错，解析器会把多余部分当类型，于是抛 ValueError: Unknown format code。例如 format('x', '.2f') 报错，是因为字符串没有定点小数表示。\n\n相比百分号与 str.format，f-string 把表达式放在出现位置，参数不会错位，也不会出现漏写占位符导致的静默错误；相比用加号拼接，它避免了中间对象和漏空格。代价是引入新语法约束：表达式必须能在同一行字面量里写完，3.12 之前还受同种引号与反斜杠限制。\n\n立即求值是最容易被忽略的边界：写 logger.debug(f'x={x}') 时，即使日志级别屏蔽了这条记录，表达式已经算完，重计算与副作用都发生了。可验证结论：f'{3.14159:.2f}' 得 3.14；f'{42:05d}' 得 00042；f'{1234567:,}' 得 1,234,567；f'{0.5:.0%}' 得 50%；f'{7:>08.3f}' 得 0007.000，其中大于号是对齐符、0 是补零标志而不是填充字符；f'{3.14159:.3}' 不写类型时精度指有效数字，得到 3.14，写成 .3f 才是三位小数。",
      "source": null,
      "pitfalls": [
        "用 f-string 拼日志消息，日志级别没开启时表达式照样执行，一次序列化或网络调用白跑。",
        "在 3.11 及以前用同种引号嵌套字典键，直接 SyntaxError，只能外层单引号内层双引号，或先把值取到变量。",
        "把精度当成小数位，f'{3.14159:.3}' 少写类型，得到的是 3 位有效数字，和 .3f 的结果不是一回事。"
      ]
    },
    "objective": [
      {
        "id": "01-03-04-o1",
        "q": "关于 f-string 的行为，下面哪一项正确？",
        "options": [
          "f-string 在字符串创建时就完成求值与格式化，得到的是普通 str",
          "f-string 是延迟求值的模板，每次取用变量时才重新计算",
          "f-string 返回模板对象，必须再调用 str() 才能变成字符串",
          "f-string 只能嵌入变量名，不能写函数调用或运算表达式"
        ],
        "answer": 0,
        "explain": "B 把 f-string 当成延迟求值的模板，实际求值发生在字面量执行的那一刻；C 混淆了模板引擎的模板类型，f-string 的结果本身就是 str；D 说只能嵌变量名，花括号里可以写任意表达式，包括函数调用与运算。A 对：求值立即发生，之后变量再变也不会回头改已生成的字符串。",
        "tag": "concept"
      },
      {
        "id": "01-03-04-o2",
        "q": "f'{value:>08.3f}' 里的说明符是由谁按什么顺序解释的？",
        "options": [
          "由运行时正则逐段匹配，等价于手写 split 再拼接",
          "由 str.format 再解析一次，一次 f-string 等于两次解析",
          "由整数字面量解析器处理，开头的 0 被当成八进制前缀",
          "由格式说明符迷你语言解析：先取对齐符，再取补零标志与宽度，最后是精度与类型"
        ],
        "answer": 3,
        "explain": "A 说用正则切分，说明符由固定规则解析而非正则；B 说会解析两次，f-string 只把片段交给 format，不存在二次解析；C 把补零标志当成八进制前缀，宽度与进制无关。D 对：大于号是对齐符，0 是补零标志，宽度 8，最后 .3f 决定精度与类型。",
        "tag": "principle"
      },
      {
        "id": "01-03-04-o3",
        "q": "在 Python 3.10 下，f-string 表达式里出现与外层相同的双引号（例如对字典用双引号取键）会发生什么？",
        "options": [
          "正常运行，Python 会从内向外自动配对引号",
          "报 SyntaxError，3.12 之前 f-string 表达式内部不允许使用与外层相同的引号",
          "正常运行，但取到的是字符串键名而不是键对应的值",
          "运行时报 KeyError，因为内层引号被当成空字符串"
        ],
        "answer": 1,
        "explain": "A 说会自动配对，旧版解析器在第一个内层引号处就认为字面量结束；C 说能运行但取到键名，语法阶段就过不去；D 把语法错误说成运行期 KeyError。B 对：3.12 起才允许复用同种引号，旧版只能换引号或先取变量。",
        "tag": "pitfall"
      },
      {
        "id": "01-03-04-o4",
        "q": "下面代码输出什么？\n\nname = 'pi'\nvalue = 3.14159\nprint(f'{name=} {value:.2f} {value:>8.3f}')",
        "options": [
          "name='pi' 3.14 3.142，三段之间各一个空格",
          "pi=name 3.14 3.142，调试等号会把名字和值交换",
          "name='pi' 3.14 加三个空格再加 3.142，第三段按宽度 8 右对齐",
          "name=pi 3.14 3.142，调试等号输出的值不带引号"
        ],
        "answer": 2,
        "explain": "A 漏掉了宽度 8 的对齐效果，第三段实际占 8 列；B 把调试等号的输出顺序说反，它输出的是源码加等号加 repr；D 说值不带引号，字符串会以 repr 形式带引号。C 对：3.142 占 5 列，宽度 8 右对齐需补 3 个空格。",
        "tag": "boundary"
      },
      {
        "id": "01-03-04-o5",
        "q": "要给日志框架传消息，并希望日志级别不够时完全不做字符串构造，最合适的写法是？",
        "options": [
          "用 f-string 先拼好整条消息再传给 logger.debug",
          "把占位符与参数分开传，如 logger.debug('用户 %s 登录失败', name)，由框架按需格式化",
          "用 str.format 先算出完整字符串再交给 logger",
          "在循环里用加号累积消息文本"
        ],
        "answer": 1,
        "explain": "A 的 f-string 在调用前就求值，级别屏蔽也照算不误；C 的 str.format 同样先算出完整字符串，还多一次方法调用；D 在循环里累加会不断生成新字符串。B 对：参数留给框架，级别不满足时连格式化都不发生。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "01-03-04-s1",
        "task": "写 render_table.py：给定商品名、Decimal 单价与数量，用 f-string 输出等宽表格，名称左对齐、单价与金额右对齐并带千分位与两位小数，列宽按数据动态计算，再用 unicodedata.east_asian_width 处理中文字符占两列的问题。",
        "scaffold": "import unicodedata\nfrom decimal import Decimal\n\nITEMS = [\n    ('键盘', Decimal('1299.50'), 2),\n    ('鼠标', Decimal('89.00'), 10),\n    ('显示器支架', Decimal('399.90'), 1),\n]\n\n\ndef display_width(text: str) -> int:\n    # 在这里按东亚字符宽度计算显示列数\n    raise NotImplementedError\n\n\ndef pad(text: str, width: int, align: str = 'left') -> str:\n    # 在这里按显示宽度补空格\n    raise NotImplementedError\n\n\ndef render_table(items) -> str:\n    # 在这里生成表头与数据行\n    raise NotImplementedError\n\n\ndef main() -> None:\n    print(render_table(ITEMS))\n\n\nif __name__ == '__main__':\n    main()",
        "solution": "import unicodedata\nfrom decimal import Decimal\n\n\ndef display_width(text: str) -> int:\n    return sum(2 if unicodedata.east_asian_width(ch) in ('W', 'F') else 1 for ch in text)\n\n\ndef pad(text: str, width: int, align: str = 'left') -> str:\n    gap = width - display_width(text)\n    if gap \u003c= 0:\n        return text\n    return ' ' * gap + text if align == 'right' else text + ' ' * gap\n\n\nITEMS = [\n    ('键盘', Decimal('1299.50'), 2),\n    ('鼠标', Decimal('89.00'), 10),\n    ('显示器支架', Decimal('399.90'), 1),\n]\n\n\ndef render_table(items) -> str:\n    header = ('商品', '单价', '数量', '金额')\n    rows = [(n, f'{p:,.2f}', str(q), f'{p * q:,.2f}') for n, p, q in items]\n    widths = [max(display_width(header[i]), *(display_width(r[i]) for r in rows)) for i in range(4)]\n    aligns = ('left', 'right', 'right', 'right')\n    lines = ['| ' + ' | '.join(pad(header[i], widths[i], aligns[i]) for i in range(4)) + ' |']\n    for row in rows:\n        cells = [pad(row[i], widths[i], aligns[i]) for i in range(4)]\n        lines.append('| ' + ' | '.join(cells) + ' |')\n    return '\\n'.join(lines)\n\n\ndef main() -> None:\n    print(render_table(ITEMS))\n    total = sum(p * q for _, p, q in ITEMS)\n    print(f'合计 {total:,.2f}')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否让三行数据在终端里真正对齐，而不只是 len 相等",
          "能否用 f-string 的宽度与对齐说明符完成补位，而不是自己写 while 循环",
          "能否让金额列按千分位与两位小数输出，且合计与逐行相加一致",
          "能否说出为什么中文需要按 east_asian_width 计算占位宽度"
        ],
        "hints": [
          "先用 format 或 f-string 把数值转成字符串，再按字符串宽度补空格",
          "宽度取表头与所有数据行的最大值，用 max 加星号展开即可",
          "对齐方向分两种：文本左对齐，数字右对齐，可以放进一个 aligns 元组按列取"
        ]
      }
    ]
  },
  "01-03-05": {
    "concept": {
      "oneLine": "遇到恰好一半时把结果推向偶数方向，而不是一律进位",
      "points": [
        "round 的 .5 行为是就近取偶：round(0.5) 是 0、round(1.5) 是 2、round(2.5) 是 2、round(-0.5) 是 0。",
        "对 float 舍入看的是二进制实际值而不是十进制写法，所以 round(2.675, 2) 得 2.67。",
        "ndigits 可以是负数，表示按十位、百位舍入：round(1250, -2) 得 1200，round(1350, -2) 得 1400。",
        "不带 ndigits 时返回 int，带 ndigits 时返回同类型值；int() 是向零截断，两者不能混用。",
        "要按四舍五入处理金额，用 Decimal 的 quantize 显式指定 ROUND_HALF_UP，别依赖 round 的默认行为。"
      ],
      "terms": [
        {
          "name": "银行家舍入",
          "def": "恰好一半时取使末位为偶数的方向，也称就近取偶。"
        },
        {
          "name": "ndigits",
          "def": "round 的第二个参数，指定保留的小数位，负数表示舍入到十位百位。"
        },
        {
          "name": "就近取偶",
          "def": "IEEE 754 的默认舍入模式，两个候选值等距时选尾数为偶的那个。"
        },
        {
          "name": "quantize",
          "def": "Decimal 的定点舍入方法，可同时指定目标指数与舍入规则。"
        }
      ]
    },
    "principle": {
      "body": "round(float) 走 float 的舍入协议，底层按 IEEE 754 的就近取偶模式作用于二进制值：先找到最近的两个可表示值，等距时选尾数最低位为 0 的那个，再转成十进制输出。传了 ndigits 时，先按 10 的幂缩放、舍入、再还原；round(int, ndigits) 完全走整数运算，按十的幂做整除与修正，因此 round(1250, -2) 得 1200。\n\n严格四舍五入在大量数据上会引入系统偏差：末位 5 一律进位会让求和结果持续偏大。就近取偶让进位与舍去在统计上互相抵消，因此 IEEE 754 把它定为默认舍入模式，Python 的 round 直接继承这套语义。代价是与日常「四舍五入」的直觉不一致，叠加二进制近似之后，行为看起来更像随机。\n\n最容易误判的是「十进制写得像 .5」而二进制不是：2.675 的双精度值略小于 2.675，舍入看到的是 2.67499999…，于是 round(2.675, 2) 得 2.67；10.005 的双精度值略大于 10.005，round(10.005, 2) 得 10.01。同一个函数给出两种方向，取决于该十进制值落在二进制格点的哪一侧，这就是它不适合做金额规则的根本原因。\n\n可验证结论：round(0.5) 为 0、round(1.5) 为 2、round(2.5) 为 2、round(-0.5) 为 0；round(1250, -2) 为 1200 而 round(1350, -2) 为 1400；int(-2.7) 为 -2 而 round(-2.7) 为 -3；round(Decimal('2.5')) 返回 int 2，走的是 Decimal 的舍入而不是 float 的；Decimal('2.675').quantize(Decimal('0.01'), rounding=ROUND_HALF_UP) 得 2.68，与 round 的结果不同。要按分四舍五入，就显式写出 quantize 与舍入规则。",
      "source": null,
      "pitfalls": [
        "用 round 做金额进位，2.675 元按分舍入得 2.67，每笔都可能少一分，累积后差额可观且难追。",
        "以为 round 默认就是四舍五入，把 round(0.5) 与 round(2.5) 的偶数结果当 bug，补一层加 0.5 的偏方反而更不稳定。",
        "用 int(x) 代替 round(x) 处理负数：int(-2.7) 得 -2，round(-2.7) 得 -3，方向差出整整一个单位。"
      ]
    },
    "objective": [
      {
        "id": "01-03-05-o1",
        "q": "round(2.5) 在 Python 3 里返回什么，体现了哪种规则？",
        "options": [
          "3，体现了四舍五入",
          "2，体现了就近取偶，即银行家舍入",
          "2.5，因为不传 ndigits 时 round 不做任何处理",
          "2，因为 2.5 被向零截断"
        ],
        "answer": 1,
        "explain": "A 是日常四舍五入的直觉，Python 不采用；C 说 round 不做事，不传 ndigits 时它返回 int；D 混淆了结果与 int() 的截断，2.5 向零截断得 2 只是巧合，round(2.7) 得 3 而 int(2.7) 得 2。B 对：尾数取偶，2 是偶数。",
        "tag": "concept"
      },
      {
        "id": "01-03-05-o2",
        "q": "round(2.675, 2) 得到 2.67 而不是 2.68，最准确的原因是什么？",
        "options": [
          "round 的十进制实现有舍入错误，遇到 5 会向前借位",
          "Python 默认使用向下取整，所有舍入都是截断",
          "2.675 的双精度值略小于 2.675，舍入时看到的是 2.67499999…，落在 2.67 一侧",
          "因为 2.675 超过两位小数的表示能力，Python 先转成整数再除以 100"
        ],
        "answer": 2,
        "explain": "A 把浮点表示问题当成实现缺陷，换成 10.005 立刻得到进位结果；B 说默认向下取整，round(2.7) 会得 3，明显不符；D 说先转整数再除，这条路径并不存在。C 对：误差来自入存时的二进制近似，不是舍入规则本身。",
        "tag": "principle"
      },
      {
        "id": "01-03-05-o3",
        "q": "代码 amount = round(10.005, 2) 被用来把金额四舍五入到分，问题是什么？",
        "options": [
          "round 依据二进制值就近取偶，10.005 恰好偏大所以得 10.01，换成 2.675 就会得 2.67，结果随数值漂移",
          "round 只能处理整数，传入两位小数会抛 TypeError",
          "round 的第二个参数必须大于 0，这行会抛 ValueError",
          "round 返回字符串，与 10.01 比较时永远不相等"
        ],
        "answer": 0,
        "explain": "B 说 round 只收整数，它接受 float 与 Decimal；C 说 ndigits 必须为正，负数完全合法，round(1250, -2) 就靠它；D 说返回字符串，round 返回数值类型。A 对：看似同一规则，实际结果由二进制近似落在哪一侧决定，无法稳定复现。",
        "tag": "pitfall"
      },
      {
        "id": "01-03-05-o4",
        "q": "下面代码输出什么？\n\nprint(round(0.5), round(1.5), round(2.5), round(1250, -2))",
        "options": [
          "1 2 3 1300",
          "0 2 2 1300",
          "1 1 2 1200",
          "0 2 2 1200"
        ],
        "answer": 3,
        "explain": "A 按四舍五入推演三个 .5，全错了；B 前三个对，但 1250 按百位舍入时 12 与 13 等距，取偶得 12 而不是 13；C 把 0.5 与 1.5 都当成进位。D 对：.5 一律取偶，1250 舍到 1200。",
        "tag": "boundary"
      },
      {
        "id": "01-03-05-o5",
        "q": "需要按「四舍五入到分」处理金额，并保证每笔结果可复现，应该怎么做？",
        "options": [
          "直接用 round(x, 2)，默认行为就是四舍五入",
          "先加 0.005 再取整，写成 int(x * 100 + 0.005) / 100",
          "用 Decimal(str(x)) 转成十进制值，再 quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)",
          "用 math.floor(x * 100) / 100，向下取整最稳妥"
        ],
        "answer": 2,
        "explain": "A 的 round 是就近取偶且受二进制近似影响；B 加 0.005 又引入新的浮点误差，边界值照样翻车；D 向下取整会把每笔都少算，不是四舍五入。C 对：先进十进制语义，再显式指定舍入规则，同一笔金额每次都得到同一个结果。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "01-03-05-s1",
        "task": "写 rounding_demo.py：用 Decimal(str(x)) 实现到分的 HALF_UP 与 HALF_EVEN 两种舍入，对 2.5、2.675、0.125、10.005 四个值分别与 round 的结果对照打印，并断言 HALF_UP(2.675) 为 2.68、round(2.675, 2) 为 2.67。",
        "scaffold": "from decimal import Decimal, ROUND_HALF_EVEN, ROUND_HALF_UP\n\nCENT = Decimal('0.01')\nCASES = ['2.5', '2.675', '0.125', '10.005']\n\n\ndef quantize_half_up(value: str) -> Decimal:\n    # 在这里补全 HALF_UP 舍入\n    raise NotImplementedError\n\n\ndef quantize_half_even(value: str) -> Decimal:\n    # 在这里补全 HALF_EVEN 舍入\n    raise NotImplementedError\n\n\ndef main() -> None:\n    # 在这里打印对照表并写断言\n    pass\n\n\nif __name__ == '__main__':\n    main()",
        "solution": "from decimal import Decimal, ROUND_HALF_EVEN, ROUND_HALF_UP\n\nCENT = Decimal('0.01')\nCASES = ['2.5', '2.675', '0.125', '10.005']\n\n\ndef quantize_half_up(value: str) -> Decimal:\n    return Decimal(value).quantize(CENT, rounding=ROUND_HALF_UP)\n\n\ndef quantize_half_even(value: str) -> Decimal:\n    return Decimal(value).quantize(CENT, rounding=ROUND_HALF_EVEN)\n\n\ndef main() -> None:\n    print(f'{\"值\":>8} {\"float版\":>10} {\"HALF_UP\":>10} {\"HALF_EVEN\":>10}')\n    for case in CASES:\n        print(f'{case:>8} {round(float(case), 2):>10} {quantize_half_up(case):>10} {quantize_half_even(case):>10}')\n\n    assert quantize_half_up('2.675') == Decimal('2.68')\n    assert quantize_half_even('0.125') == Decimal('0.12')\n    assert quantize_half_up('0.125') == Decimal('0.13')\n    assert round(2.675, 2) == 2.67\n    assert round(1250, -2) == 1200\n    print('断言全部通过')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否说清 float 版与 HALF_UP 列在 2.675 与 10.005 上方向相反的原因",
          "能否保证 HALF_EVEN 在 0.125 上给出 0.12 而不是 0.13",
          "能否用 Decimal(str(x)) 构造，避免把 float 误差带进对照表",
          "能否解释为什么金额场景应固定舍入规则而不是沿用默认值"
        ],
        "hints": [
          "先把每个用例的字符串放进列表遍历，别为每个值手写一遍",
          "quantize 的第一个参数是目标指数，Decimal('0.01') 表示保留到分",
          "对照 round 时先 float(case) 再 round，才能看到二进制近似的影响"
        ]
      }
    ]
  },
  "01-03-06": {
    "concept": {
      "oneLine": "同一字形的字符可能有多种码点写法，先归一化到同一形式才能可靠比较",
      "points": [
        "带重音的字符既可以是单码点，也可以是基字母加组合符两个码点，字形一样但直接比较不相等。",
        "NFC 先分解再合成，NFD 只分解，NFKC 与 NFKD 还会把连字、全角、带圈数字折叠成基字符。",
        "casefold 比 lower 更彻底：德文 sharp s 折叠成两个 s，而 lower 保持原样，忽略大小写比较要用 casefold。",
        "归一化返回新字符串，原对象不变；但哈希、字典键、索引全按码点算，所以要在入库前先归一化。",
        "NFKC 有损：连字变两个字母、全角变半角，用于展示与查重可以，用于保存原始文本会丢信息。"
      ],
      "terms": [
        {
          "name": "NFC",
          "def": "规范等价的合成形式，把基字符与组合符合成尽量少的码点。"
        },
        {
          "name": "NFKC",
          "def": "在规范分解基础上再折叠兼容字符，例如连字、全角与上标。"
        },
        {
          "name": "组合字符",
          "def": "附加在前一个字符上的修饰码点，例如 U+0301 组合锐音符。"
        },
        {
          "name": "casefold",
          "def": "面向无大小写匹配的折叠操作，覆盖比 lower 更多的映射。"
        }
      ]
    },
    "principle": {
      "body": "Unicode 为了兼容既有编码，允许同一个字形有多套码点表示：预组合的带音符是单个码点，分解形式是基字母加组合符。Unicode 定义规范分解映射与组合类，NFC 的流程是逐字符查表分解、按组合类做规范排序、再对可组合序列做合成；NFD 只做前两步；NFKC 与 NFKD 在分解阶段额外应用兼容映射，把连字、全角字母、带圈数字还原成基字符。整段处理是线性查表加排序，结果长度可能变短，也可能不变。\n\n允许旧编码无损映射到 Unicode，就必须保留「看起来一样、码点不同」的写法，否则历史文本无法往返转换。语言层不自动归一化字符串，因为自动归一化会改掉用户输入的码点、破坏往返保真，还会让索引位置漂移。Python 因此把归一化做成显式调用，把选择权交给应用。\n\n归一化形式不可混用：用 NFC 存的键去匹配 NFD 的输入，永远不相等。相等在多个层面都受影响，哈希值与字典键同样按码点算，所以基字母加组合符与预组合字符是两个不同的字典键，取不到彼此的值。casefold 也不是简单小写：它会把某些字符映射成多个字符，长度随之变化；土耳其语大写带点字母小写后是基字母加点两个码点。\n\n可验证结论：基字母加 U+0301 的 len 为 2，NFC 之后为 1，归一化前相等判断为 False、之后为 True；对连字做 NFC 仍是连字，做 NFKC 才得到两个普通字母，说明兼容折叠只在 K 系列生效；大写 sharp s 用 upper 得到两个 s，长度变 2。归一化后排序仍按码点，分解形式因为首码点是基字母而排在预组合形式之前，所以「相等」与「有序」是两件事，需要语言相关排序时要另换方案。",
      "source": null,
      "pitfalls": [
        "直接比较用户输入里带重音的字符，NFC 与 NFD 两种写法被判为不同，注册时提示用户名已存在却查不出冲突。",
        "把 NFKC 当成通用清洗步骤，连字、全角、上标都被折叠成普通字符，原始文本再也还原不回去。",
        "用 lower 做忽略大小写比较，德文 sharp s 与土耳其语带点大写字母这类映射漏掉，去重逻辑留下漏网项。"
      ]
    },
    "objective": [
      {
        "id": "01-03-06-o1",
        "q": "预组合的带重音字母，与基字母加组合符 U+0301，在 Python 里是什么关系？",
        "options": [
          "相等，Unicode 规定显示相同即视为同一字符",
          "不相等，它们是长度不同的两段码点序列，归一化后才等价",
          "相等，Python 在比较字符串前会自动做 NFC 归一化",
          "不相等，且没有任何标准库调用能让它们变成相等"
        ],
        "answer": 1,
        "explain": "A 把「看起来一样」当成「码点一样」，显示相同不代表码点相同；C 说比较前会自动归一化，Python 比较字符串时不做任何归一化；D 说没有办法，unicodedata.normalize 正是干这个的。B 对：长度不同，必须先归一化。",
        "tag": "concept"
      },
      {
        "id": "01-03-06-o2",
        "q": "对基字母加 U+0301 的字符串调用 normalize('NFC', s) 做了什么？",
        "options": [
          "先按规范分解并重排组合类，再在可组合处合成，得到单码点的带音字母",
          "删掉组合字符，只留基字母",
          "把字符串转成 UTF-8 字节再转回来，长度保持不变",
          "把单码点的带音字母拆成基字母与 U+0301 两个码点"
        ],
        "answer": 0,
        "explain": "B 把归一化当成清洗，NFC 不删除任何字符；C 把归一化当成编码转换，两者是不同层次的操作；D 描述的是 NFD 的方向，正好相反。A 对：分解、排序、合成三步，长度从 2 变 1。",
        "tag": "principle"
      },
      {
        "id": "01-03-06-o3",
        "q": "用户输入的标题里用了全角字母，与半角字母比较总是不相等，正确处理是？",
        "options": [
          "调用 lower()，全角字母会被转成半角",
          "用 encode('ascii', 'ignore') 丢掉所有非 ASCII 字符",
          "用 normalize('NFKC', s) 做兼容归一化，全角字母会折叠成半角",
          "按 len(s) 判断宽度后逐字符替换"
        ],
        "answer": 2,
        "explain": "A 的 lower 只改大小写，全角仍是全角；B 会把中文等字符一并去掉，信息损失更大；D 靠长度猜宽度，与字符映射无关。C 对：全角与半角属于兼容等价，只有 K 系列归一化才会折叠。",
        "tag": "pitfall"
      },
      {
        "id": "01-03-06-o4",
        "q": "下面代码输出什么？\n\nimport unicodedata\n\na = 'e' + chr(0x0301)\nb = unicodedata.normalize('NFC', a)\nprint(len(a), len(b), a == b, b == chr(0xE9))",
        "options": [
          "2 2 False True",
          "1 1 True True",
          "2 1 True True",
          "2 1 False True"
        ],
        "answer": 3,
        "explain": "A 认为 NFC 不改变长度，实际合成后少一个码点；B 把 a 当成已经合成好的单码点；C 认为归一化前后相等，但归一化返回新对象，a 本身没变。D 对：长度 2 变 1，原串与新串不等，新串等于预组合码点。",
        "tag": "boundary"
      },
      {
        "id": "01-03-06-o5",
        "q": "要做「忽略大小写且忽略重音差异」的用户名查重，最稳妥的流程是？",
        "options": [
          "直接对原字符串调用 lower 再比较",
          "存储时保留原值，另存一个 NFC 归一化后 casefold 的查重键，比较走这个键",
          "先 casefold 再 encode('ascii', 'ignore')，只留 ASCII 部分比较",
          "比较时改用 startswith，放宽匹配范围"
        ],
        "answer": 1,
        "explain": "A 的 lower 不处理组合符差异，也不覆盖全部大小写映射；C 丢掉非 ASCII 会把不同名字压成同一个空壳，误判冲突；D 的 startswith 是前缀匹配，方向完全不对。B 对：原值保真，查重键统一归一化与折叠，冲突判断才稳定。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "01-03-06-s1",
        "task": "写 normalize_key.py：实现查重键函数，先做 NFC 归一化再 casefold，用它对五条含带音字符、连字与全角的输入分组，打印每组命中的原始写法与是否冲突，并断言两种带音写法归一化后相等、归一化前长度不同。",
        "scaffold": "import unicodedata\n\n\ndef normalize_key(text: str) -> str:\n    \"\"\"返回用于查重的规范化键。\"\"\"\n    # 在这里补全归一化与折叠\n    raise NotImplementedError\n\n\ndef main() -> None:\n    raw = ['CAFÉ', 'cafe' + chr(0x0301), 'Café', ' \\ufb01le ', '\\uff21dmin']\n    # 在这里分组打印并写断言\n    pass\n\n\nif __name__ == '__main__':\n    main()",
        "solution": "import unicodedata\n\n\ndef normalize_key(text: str) -> str:\n    \"\"\"返回用于查重的规范化键。\"\"\"\n    return unicodedata.normalize('NFC', text).casefold()\n\n\ndef main() -> None:\n    raw = ['CAFÉ', 'cafe' + chr(0x0301), 'Café', ' \\ufb01le ', '\\uff21dmin']\n    seen = {}\n    for item in raw:\n        seen.setdefault(normalize_key(item.strip()), []).append(item)\n\n    for key, group in seen.items():\n        flag = '冲突' if len(group) > 1 else '唯一'\n        print(f'{key!r:>10} \u003c- {group}  {flag}')\n\n    assert normalize_key('CAFÉ') == normalize_key('cafe' + chr(0x0301))\n    assert len('cafe' + chr(0x0301)) != len(unicodedata.normalize('NFC', 'cafe' + chr(0x0301)))\n    assert normalize_key(' \\ufb01le ') != normalize_key('file')\n    assert normalize_key('\\uff21dmin') != 'admin'\n    print('断言通过')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否让两种带音写法在查重键上相等，同时原始输入仍可追溯",
          "能否说清为什么连字与全角在 NFC 后仍不与普通字母相等",
          "能否解释 casefold 与 lower 的差别，并举出长度会变的例子",
          "能否把归一化放在入库前做，而不是每次比较时临时处理"
        ],
        "hints": [
          "先 strip 去掉首尾空白，再归一化，顺序反了会留下不同的空白形态",
          "用 dict 的 setdefault 把相同键的原始写法收集到同一个列表",
          "想知道某个字符会不会折叠，可以对比 NFC 与 NFKC 在同一串上的结果"
        ]
      }
    ]
  },
  "01-04-01": {
    "concept": {
      "oneLine": "导入时先查已加载缓存，再查内建模块，最后按搜索路径逐项定位。",
      "points": [
        "sys.modules 是已加载模块的字典缓存，命中就直接返回模块对象，不再执行它的顶层代码，这是 import 幂等的根源。",
        "编译进解释器的内建模块由内建查找器返回，排在文件搜索之前，因此本地同名文件无法遮蔽它们。",
        "缓存和内置都没命中时，才按 sys.path 的顺序逐项扫描目录，某个路径项命中后立即停止，后面的项不再检查。",
        "查找失败抛 ModuleNotFoundError，而模块顶层代码执行出错抛的是别的异常，两类报错要分清。",
        "脚本运行时脚本所在目录会进入 sys.path 前部，这正是本地文件能遮蔽纯 Python 标准库模块的前提。"
      ],
      "terms": [
        {
          "name": "sys.modules",
          "def": "解释器维护的已导入模块缓存字典，键是模块全名，值是模块对象本身。"
        },
        {
          "name": "sys.path",
          "def": "字符串列表，导入系统按它的当前顺序逐项搜索，列表顺序就是优先级。"
        },
        {
          "name": "sys.meta_path",
          "def": "查找器清单，导入系统按顺序询问每个查找器，第一个给出结果的胜出。"
        }
      ]
    },
    "principle": {
      "body": "import 语句先按名字去 sys.modules 里取，取到就把对象直接绑定到当前命名空间，后续步骤全部跳过。这个缓存表是所有导入语义的起点，也是 import 幂等的原因——第二次导入不重复执行模块代码，模块级状态成为进程内单例。\n\n缓存未命中时，解释器按 sys.meta_path 顺序逐个询问查找器。前几项负责解释器内部：编译进可执行文件的内建模块（sys、builtins、marshal 这类）由内建查找器直接返回；之后才是按 sys.path 逐项扫描文件的路径查找器，它在每个目录下尝试匹配包目录、源码文件、扩展模块，哪个查找器先给出结果就停在哪个。\n\n内建模块排在文件搜索之前，是为了让 sys 这类名字不可能被同目录的同名文件劫持；缓存排在最前，是把重复导入压到一次字典查找。两个顺序共同决定了同名遮蔽只在纯 Python 标准库模块上成立：脚本运行时脚本目录被插到 sys.path 首位，同目录的 random.py 会先于标准库 random 命中，而 sys.py 永远不会。\n\n失效边界有三处：缓存命中优先于一切，改了源文件却不重启进程，导入到的仍是旧对象；路径顺序即优先级，改动只影响当前进程，不传给子进程；模块在登记之后、顶层代码执行完之前就已对别人可见，这是循环导入能拿到半成品对象的原因。\n\n可验证结论：空目录放一个只打印一行的 random.py，import random 会打印该行且 random.__file__ 指向该目录；改名后重跑，__file__ 回到标准库路径。换成 sys 不生效，内建查找器不把机会交给文件系统。",
      "source": null,
      "pitfalls": [
        "在同目录下建 random.py 或 typing.py，运行时悄悄遮蔽标准库，报错还说标准库里没有某个名字。",
        "把模块文件命名成与第三方包同名，编辑器里补全正常，命令行却导入到另一个对象，排查方向被带偏。",
        "改过 sys.path 或换过实现文件后仍在旧进程里测试，缓存里的模块对象没换，误判成修改没生效。"
      ]
    },
    "objective": [
      {
        "id": "01-04-01-o1",
        "q": "关于 sys.modules 与 sys.path 的分工，下列哪一项描述准确？",
        "options": [
          "sys.modules 是查找缓存，sys.path 是文件搜索路径列表",
          "sys.modules 记录搜索目录，sys.path 缓存已导入的模块对象",
          "两者都是目录列表，区别只在于 sys.modules 只存包不存单文件模块",
          "sys.modules 由使用者手动维护，sys.path 由解释器自动生成"
        ],
        "answer": 0,
        "explain": "B 把两者的职责完全对调，缓存里存的是模块对象而不是目录；C 编造了包与模块的存储差异，单文件模块同样进缓存；D 弄反了维护方，sys.modules 由导入系统写入而不是使用者。A 与运行时行为一致：先按名字在缓存表取，取不到才按路径列表找文件。",
        "tag": "concept"
      },
      {
        "id": "01-04-01-o2",
        "q": "内建模块 sys 之所以不会被同目录下的 sys.py 遮蔽，根本原因是什么？",
        "options": [
          "内建模块的文件名带保留前缀，目录扫描时会主动跳过",
          "内建查找器在 sys.meta_path 中位置更靠前，命中后不再走文件系统",
          "sys.path 里不包含当前目录，所以扫不到同目录下的文件",
          "解释器启动时会删除所有与内建模块同名的本地文件"
        ],
        "answer": 1,
        "explain": "A 虚构了文件名前缀规则，内建模块根本没有独立文件；C 与事实相反，脚本方式运行时脚本目录会进 sys.path；D 描述了解释器删除用户文件的行为，这不存在。B 才对：查找器按 sys.meta_path 的顺序被询问，内建命中即停，文件搜索这一层根本没有机会执行。",
        "tag": "principle"
      },
      {
        "id": "01-04-01-o3",
        "q": "项目目录里存在 utils.py，同时环境里也装了名为 utils 的第三方包，脚本直接 import utils 时最可能发生什么？",
        "options": [
          "两份内容被合并，同名函数以后加载的那份为准",
          "必定抛出 ImportError 并提示命名冲突",
          "脚本目录位于 sys.path 前部，导入到本地 utils.py，第三方包被整体跳过",
          "解释器随机选中其中一个，多次运行结果不同"
        ],
        "answer": 2,
        "explain": "A 把包合并的行为安到了模块查找上，两个不同来源的同名单文件不会合并；B 只有同名对象同时被一个路径项命中才谈得上歧义，正常情况是静默选中一个；D 描述成随机，实际顺序由 sys.path 决定且每次都一样。C 正确：脚本方式运行时脚本目录通常排在首位。",
        "tag": "pitfall"
      },
      {
        "id": "01-04-01-o4",
        "q": "在一个空目录下执行下面代码，输出是什么？\nimport sys\nprint('json' in sys.modules, end=' ')\nimport json\nprint('json' in sys.modules)",
        "options": [
          "True True",
          "False False",
          "抛出 ModuleNotFoundError",
          "False True"
        ],
        "answer": 3,
        "explain": "A 假设标准库模块在解释器启动时就全部加载，实际是按需导入；B 忽略了 import 语句执行后会把模块登记进缓存；C 把缓存命中判断误当成导入失败，json 是标准库模块不会找不到。D 正确：首次 import 之前不在缓存，语句执行后由导入系统写入。",
        "tag": "practice"
      },
      {
        "id": "01-04-01-o5",
        "q": "在测试里需要让被测代码使用另一份 config 实现，最稳妥的做法是哪一项？",
        "options": [
          "在测试文件顶部把 sys.path[0] 改成新实现所在的目录",
          "把 sys.modules 里的 config 提前替换成替身模块对象，再导入被测代码",
          "重命名被测模块，让它不再能找到真正的 config",
          "把两份实现放进同一个包，靠 import 的先后顺序区分"
        ],
        "answer": 1,
        "explain": "A 改 sys.path 只在目标模块尚未进入缓存时有效，测试进程里通常已经导入过；C 靠改文件名绕开依赖，会把痕迹留在生产代码里；D 让包内两份文件互相覆盖，结果取决于加载顺序。B 直接作用在缓存这一层，命中即返回替身，行为可预期。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "01-04-01-s1",
        "task": "实现 inspect_import(name)：先判断该名字是否已在 sys.modules，未加载则按需导入，然后打印它是否命中缓存、来源文件路径；再实现 report_path 打印 sys.path 的前三项。用一个标准库模块和一个不存在的名字各验证一次。",
        "scaffold": "import sys\nimport importlib\n\n\ndef inspect_import(name, probe=True):\n    # 补全：判断缓存、按需导入、打印来源\n    pass\n\n\ndef report_path(limit=3):\n    # 补全：按顺序打印 sys.path 的前几项\n    pass\n\n\nif __name__ == '__main__':\n    report_path()\n    inspect_import('json')\n    inspect_import('no_such_module_xyz')",
        "solution": "import sys\nimport importlib\n\n\ndef inspect_import(name, probe=True):\n    cached = name in sys.modules\n    if not cached and probe:\n        try:\n            importlib.import_module(name)\n        except ModuleNotFoundError as exc:\n            print(f'{name}: not found -> {exc}')\n            return None\n        cached = name in sys.modules\n    module = sys.modules.get(name)\n    origin = getattr(module, '__file__', None) or 'built-in'\n    print(f'{name}: cached={cached} origin={origin}')\n    return module\n\n\ndef report_path(limit=3):\n    print(f'sys.path head ({limit}):')\n    for index, entry in enumerate(sys.path[:limit]):\n        print(f'  [{index}] {entry}')\n\n\nif __name__ == '__main__':\n    report_path()\n    inspect_import('json')\n    inspect_import('json')\n    inspect_import('no_such_module_xyz')",
        "checks": [
          "能否说明第一次调用与第二次调用 inspect_import('json') 时 cached 的差异来自哪一层机制",
          "能否指出不存在的模块名抛出的是哪一种异常，并在代码里单独捕获它",
          "能否解释 origin 打印出 built-in 说明该模块走的不是文件搜索",
          "能否说出 report_path 打印的顺序为什么就是导入优先级"
        ],
        "hints": [
          "先用 sys.modules.get 取一次，拿到 None 说明还没加载，再决定是否调用导入函数",
          "标准库模块的 __file__ 在源码实现时存在，纯内建模块没有这个属性，用 getattr 带默认值",
          "捕获异常时只抓 ModuleNotFoundError，其它导入期异常应当继续向上抛"
        ]
      }
    ]
  },
  "01-04-02": {
    "concept": {
      "oneLine": "__init__.py 标记常规包，PEP 420 让无标记目录也成为包。",
      "points": [
        "常规包是带 __init__.py 的目录，导入 pkg 时会执行该文件，并把结果作为包对象的初始化内容。",
        "PEP 420 命名空间包没有 __init__.py，它的 __path__ 是一个动态对象，可以同时包含多个目录。",
        "导入 pkg.sub 时先完成 pkg 本身，再在 pkg.__path__ 上继续搜索 sub，父包没有完成时子模块无法导入。",
        "只要某一个 sys.path 项给出了同名常规包，命名空间候选全部作废，合并不会发生。",
        "命名空间包方便多个独立发行的包共享同一个顶层名字，代价是包的边界不再由单个目录确定。"
      ],
      "terms": [
        {
          "name": "常规包",
          "def": "带 __init__.py 的目录，该文件在包被导入时执行，其结果为包对象提供初始化内容。"
        },
        {
          "name": "命名空间包",
          "def": "没有 __init__.py 的目录，由 PEP 420 支持，可把多个路径项下的同名目录合成一个包。"
        },
        {
          "name": "__path__",
          "def": "包对象上的属性，导入子模块时以它为搜索路径；常规包里是普通列表，命名空间包里是动态对象。"
        }
      ]
    },
    "principle": {
      "body": "目录能否被 import，取决于查找器在某个 sys.path 项下发现了什么。路径查找器遇到与模块名同名的目录时，检查里面有没有 __init__.py。有就当作常规包，spec 记录该目录为唯一来源；没有就只登记为命名空间候选，不立刻返回结果。\n\n所有路径项扫完、没有任何一项给出常规包、且至少收集到一个候选目录时，导入系统才构造命名空间包：它的 __path__ 按 sys.path 顺序装下全部候选目录。只要某一项给出常规包，合并立刻作废，只有那个常规包生效。\n\n设计动因是分包发布：顶层包名可以拆成多个独立安装的发行版，各自装到 site-packages 的不同位置，运行时自然合成一个逻辑包，无需在安装阶段互相写对方目录。代价是包的边界不再由单个目录确定，读代码要靠 __path__ 才知道模块来自哪一份。\n\n失效边界集中在部分安装：某个发行版错误地带了一个空的 __init__.py，它就从命名空间成员变成常规包，独占整个包名，其余成员的模块全部 ImportError，而报错只说找不到某个子模块，不会提示合并已经作废。测试替身也会踩线：测试目录与被测包同名并进了 sys.path，合并后谁生效取决于顺序。\n\n可验证结论：打印 isinstance(pkg.__path__, list)，常规包为真且长度为 1，命名空间包为假，元素个数等于参与合并的目录数。两个各含同名子目录、都不带 __init__.py 的路径项，导入后长度为 2；给任一个补上 __init__.py，长度立刻回到 1。",
      "source": null,
      "pitfalls": [
        "测试目录与源码目录都叫 app，运行时 app.__path__ 同时含两者，测试替身被真实模块盖住。",
        "项目依赖包级常量初始化，却省掉了 __init__.py，于是 import pkg.CONST 稳定报属性不存在。",
        "以为没有 __init__.py 就不算包，于是手工补一个空文件，反而阻断了本应发生的多目录合并。"
      ]
    },
    "objective": [
      {
        "id": "01-04-02-o1",
        "q": "关于常规包与命名空间包的区别，下列哪一项描述准确？",
        "options": [
          "常规包有 __init__.py 且导入时执行它，命名空间包没有该文件因而不执行包级代码",
          "常规包只能使用绝对导入，命名空间包只能使用相对导入",
          "常规包放在 site-packages 里，命名空间包只能放在项目源码目录",
          "常规包必须含子模块，命名空间包必须是空目录"
        ],
        "answer": 0,
        "explain": "B 把导入风格与包的类型绑定，两类包都支持绝对与相对导入；C 编造了存放位置的限制，两种包都可以出现在任意 sys.path 目录下；D 与事实相反，目录是否含子模块与包的类型无关。A 正确：差别就在那个初始化文件是否存在、是否被执行。",
        "tag": "concept"
      },
      {
        "id": "01-04-02-o2",
        "q": "当 sys.path 上两个不同目录都含有名为 plugins 的子目录、且两处都没有 __init__.py 时，import plugins 会得到什么？",
        "options": [
          "抛出 ImportError，因为检测到了同名目录冲突",
          "只加载 sys.path 中靠前的那个目录，另一个被忽略",
          "把两个目录的内容复制到一个临时包目录后再导入",
          "一个命名空间包，其 __path__ 按 sys.path 顺序包含两个目录"
        ],
        "answer": 3,
        "explain": "A 把合并机制当成了冲突报错，缺 __init__.py 时正是合并的条件；B 描述的是常规包的排他行为，这里没有常规包；C 编造了复制文件的动作，导入系统从不搬运源码。D 正确：PEP 420 会把所有匹配目录收集进 __path__。",
        "tag": "principle"
      },
      {
        "id": "01-04-02-o3",
        "q": "项目里已有带 __init__.py 的 pkg 目录，之后又在另一个 sys.path 目录放了不带 __init__.py 的同名 pkg 目录，运行时会怎样？",
        "options": [
          "两个目录合并，缺失的模块从第二个目录补齐",
          "第二个目录整体生效，第一个被忽略",
          "带 __init__.py 的目录胜出，第二个目录里的同名包不参与合并",
          "解释器提示版本冲突并要求重新安装"
        ],
        "answer": 2,
        "explain": "A 把命名空间合并的条件放宽了，常规包存在时不会合并；B 把优先级弄反，同时忽略了常规包的排他性；D 描述的是包管理器行为，导入系统不做这种一致性检查。C 正确：只要某一个路径项给出了常规包，命名空间候选就全部作废。",
        "tag": "pitfall"
      },
      {
        "id": "01-04-02-o4",
        "q": "在只有一个常规包 demo 的环境里执行下面代码，输出是什么？\nimport demo\nprint(isinstance(demo.__path__, list), len(demo.__path__))",
        "options": [
          "False 1",
          "True 1",
          "True 0",
          "AttributeError，包对象没有 __path__ 属性"
        ],
        "answer": 1,
        "explain": "A 误以为常规包的 __path__ 是特殊对象而不是列表；C 把包的搜索路径当成空集，实际至少有它所在的那个目录；D 忽略了 __path__ 是所有包都具备的属性，这正是子模块能被找到的依据。B 正确：常规包的 __path__ 是普通列表，长度通常为 1。",
        "tag": "practice"
      },
      {
        "id": "01-04-02-o5",
        "q": "要把若干独立发布的插件合并到同一个顶层包名下，各插件由不同团队分别打包安装，最合适的结构是哪一项？",
        "options": [
          "每个插件都建带 __init__.py 的同名包，靠安装顺序决定谁生效",
          "把所有插件源码复制进一个仓库，由核心团队统一发布",
          "各插件目录都不放 __init__.py，共享顶层包名，靠 PEP 420 合并",
          "插件改用不同顶层包名，运行时按名字前缀分发"
        ],
        "answer": 2,
        "explain": "A 会让后安装的常规包整体覆盖前者，插件互相顶掉；B 放弃了独立发布这个前提，等于把问题换成单仓库管理；D 能达到隔离，但把名字前缀变成调用方的负担，并不是合并方案。C 正确：多目录共享同一顶层名正是 PEP 420 的设计目标。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "01-04-02-s1",
        "task": "写一个 classify(pkg_name) 函数，打印给定名字属于常规包还是命名空间包、其 __path__ 有几项、每项具体路径；再用临时目录构造两个都不带 __init__.py 的同名目录，验证合并后的项数为 2。",
        "scaffold": "import sys\nimport tempfile\nfrom pathlib import Path\n\n\ndef classify(pkg_name):\n    # 补全：导入包，判断 __path__ 是否为 list，打印各项\n    pass\n\n\ndef build_namespace_demo(root):\n    # 补全：在 root/left/nsdemo 与 root/right/nsdemo 下各放一个模块文件\n    pass\n\n\nif __name__ == '__main__':\n    classify('json')",
        "solution": "import sys\nimport tempfile\nfrom pathlib import Path\n\n\ndef classify(pkg_name):\n    package = __import__(pkg_name)\n    kind = 'regular' if isinstance(package.__path__, list) else 'namespace'\n    entries = list(package.__path__)\n    print(f'{pkg_name}: {kind}, entries={len(entries)}')\n    for entry in entries:\n        print(f'  - {entry}')\n    return kind\n\n\ndef build_namespace_demo(root):\n    for side in ('left', 'right'):\n        target = root / side / 'nsdemo'\n        target.mkdir(parents=True)\n        (target / f'{side}.py').write_text(f'VALUE = {side!r}', encoding='utf-8')\n\n\nif __name__ == '__main__':\n    classify('json')\n    with tempfile.TemporaryDirectory() as tmp:\n        root = Path(tmp)\n        build_namespace_demo(root)\n        for side in ('right', 'left'):\n            sys.path.insert(0, str(root / side))\n        kind = classify('nsdemo')\n        print('merged:', kind == 'namespace')",
        "checks": [
          "能否说明为什么常规包的 __path__ 满足 isinstance(..., list) 而命名空间包不满足",
          "能否解释两个临时目录下的 nsdemo 为什么会被合成一个包而不是报错",
          "能否预测给任一目录补上 __init__.py 之后 entries 的数值变化",
          "能否说出多出的那条搜索路径对导入同名子模块的实际影响"
        ],
        "hints": [
          "先用 __import__ 或 importlib.import_module 拿到包对象，再看它的 __path__",
          "判断类型用 isinstance(package.__path__, list)，不要靠打印出来的类型名去认",
          "构造演示目录时确保两个 nsdemo 目录里都没有 __init__.py，否则合并不会发生"
        ]
      }
    ]
  },
  "01-04-03": {
    "concept": {
      "oneLine": "两个模块在导入期互相引用，后者只拿到未执行完的半成品对象。",
      "points": [
        "模块对象在执行顶层代码之前就已登记进 sys.modules，所以别的模块能提前拿到它并读属性。",
        "顶层写 from a import X 会在导入期就取属性，对方没执行到那一行就会失败，这是最常见的触发点。",
        "只写 import a 并把属性访问推迟到函数调用时，循环引用通常能正常跑完，因为调用发生时双方都已完成。",
        "根治办法是把双方共用的部分抽到第三个模块，让依赖方向变成单向，而不是靠调整 import 位置绕过。",
        "包内 __init__.py 与子模块互相引用会触发同一机制，但报错位置在 __init__，调用链更难看清。"
      ],
      "terms": [
        {
          "name": "半初始化模块",
          "def": "已经放进 sys.modules、但顶层代码尚未执行完的模块对象，部分属性还不存在。"
        },
        {
          "name": "延迟导入",
          "def": "把 import 语句放进函数或方法内部，等到真正调用时才执行导入动作。"
        },
        {
          "name": "依赖方向",
          "def": "模块之间引用关系的有向图，出现环就说明两边在导入期互相等待。"
        }
      ]
    },
    "principle": {
      "body": "导入分三步：先在 sys.modules 里造一个空模块对象并登记，再执行顶层代码，最后绑定到导入方。中间那步可能很长，而登记已经发生。当 a 的顶层导入 b、b 的顶层又导入 a 时，第二次导入直接命中缓存里的 a，拿到只执行了一半的对象，导入系统既不等待也不重试。\n\n会不会报错取决于 b 在顶层对 a 做了什么。如果 b 写 from a import CONST，这条语句在导入期就要取 a.CONST，而 a 还没执行到那一行，于是抛 ImportError。如果 b 只写 import a，把属性访问推迟到函数调用时，那时 a 早已执行完，一切正常。所以循环引用本身不是错误，错误是在半初始化状态下取属性。提示措辞随版本变化，较新版本给出的是 cannot import name，判断依据应是异常类型而不是某个固定短语。\n\n设计动因是单例与可解性：若模块要等执行完才登记，任何互相引用都会必然死锁，双方都在等对方先完成。先登记后执行牺牲一点封装，换来循环引用至少还有机会跑通。\n\n失效边界有三处。包内 __init__.py 与子模块互相 from 导入，触发同一机制，但报错落在 __init__，真实调用链藏得很深。把默认参数写成 x=a.CONST 这类定义期求值的表达式，同样在导入期失败。用 sys.modules 手工删除再导入，同一份源码出现两个模块对象，跨模块 isinstance 失效。\n\n可验证结论：两个各含一行顶层 from 导入的小文件，子进程执行 import 必然以非零码失败；把一侧改成函数内 import，同一命令即可通过且不改功能代码。最小修复是推迟属性读取，不是消灭 import 语句。",
      "source": null,
      "pitfalls": [
        "在 __init__.py 顶层 from .sub import X，而 sub 又 from . import Y，报错指向 __init__ 却难定位真凶。",
        "为绕开循环把 import 全塞进函数，结果每次调用都要查一次缓存，热路径上被放大成额外开销。",
        "靠删除 sys.modules 里的条目强制重新导入，同一份源码出现两个类对象，跨模块判断悄悄失效。"
      ]
    },
    "objective": [
      {
        "id": "01-04-03-o1",
        "q": "循环导入之所以有可能不报错，关键在于哪一项机制？",
        "options": [
          "解释器检测到循环时会自动跳过第二次导入并返回 None",
          "import 语句被编译成延迟求值，导入期不执行任何模块代码",
          "模块对象先登记进 sys.modules 再执行顶层代码，重复导入直接拿缓存",
          "解释器在启动时预加载了所有会用到的模块，运行期不再导入"
        ],
        "answer": 2,
        "explain": "A 编造了返回 None 的行为，实际拿到的是真实的半成品模块对象；B 与事实相反，导入期确实执行顶层代码，这正是问题来源；D 描述的是打包工具的行为，与导入系统无关。C 正确：先登记后执行的顺序让第二次导入能拿到一个可用的、尚未完成的对象。",
        "tag": "concept"
      },
      {
        "id": "01-04-03-o2",
        "q": "执行 import a 时，a.py 顶层导入 b，b.py 顶层写 from a import CONST，报错的确切原因是什么？",
        "options": [
          "a 的顶层代码只执行了一半，a.CONST 尚未绑定，属性查找失败",
          "两个模块被放在不同的 sys.path 目录里，导入系统找不到对方",
          "from 语句要求模块已经完整加载，Python 因此主动拒绝循环引用",
          "b 的模块对象还没创建，导致 a 无法完成自身的初始化"
        ],
        "answer": 0,
        "explain": "B 把属性缺失误判成路径问题，能找到 a 才能走到取属性这一步；C 把结果当成规则，导入系统并不检查循环；D 方向反了，报错时 b 正在被执行，缺的是 a 里的名字。A 正确：错误出在对半初始化对象做属性查找。",
        "tag": "principle"
      },
      {
        "id": "01-04-03-o3",
        "q": "下面哪种写法最容易把本可运行的循环引用变成导入期就失败？",
        "options": [
          "在函数体内 import 对方模块，函数被调用时才使用其属性",
          "只在类型注解里以字符串形式引用对方的类名",
          "在对方模块执行完之后，于运行时通过属性访问取常量",
          "在顶层写 from other import CONST，并在顶层立刻使用 CONST"
        ],
        "answer": 3,
        "explain": "A 把导入推迟到调用期，是标准的最小修复；B 用字符串注解避开了真实的属性查找；C 的时机在双方都加载完成之后，安全。D 正确：顶层 from 会在对方未执行完时取属性，必然失败。",
        "tag": "pitfall"
      },
      {
        "id": "01-04-03-o4",
        "q": "现有 a.py 顶层写 from b import B 并在下面定义 class A，b.py 顶层写 from a import A 并在下面定义 class B，先执行 import a，结果是什么？",
        "options": [
          "两个类都正常创建，import a 成功返回",
          "ImportError，提示无法从该模块导入这个名字并指向循环引用",
          "RecursionError，导入被无限递归触发",
          "导入成功，但名字 A 被绑定成 None"
        ],
        "answer": 1,
        "explain": "A 忽略了顶层 from 会在对方尚未完成时取属性；C 把导入期的属性缺失误判成递归，导入系统不会重复执行同一个模块；D 编造了失败时返回 None 的行为。B 正确：a 尚未执行到 class A，b 的 from 取不到该名字。",
        "tag": "practice"
      },
      {
        "id": "01-04-03-o5",
        "q": "两个模块确实需要互相调用对方的功能，从长期维护角度看最合适的处理是哪一项？",
        "options": [
          "在两个文件顶部都写完整 import，靠运行时再取属性绕过去",
          "用 sys.modules 在导入前预置空模块对象作为占位",
          "把双方都依赖的部分抽到第三个模块，让依赖方向变成单向",
          "把其中一个模块改造成包，用包级 __init__ 统一导出名字"
        ],
        "answer": 2,
        "explain": "A 把问题留在顶层，任何一次提前的属性访问都会再次爆炸；B 让 sys.modules 里出现手工伪造的模块，后续真实导入行为不可预测；D 只是换了文件位置，依赖仍然双向，环还在。C 正确：依赖图变成有向无环，问题从根上消失。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "01-04-03-s1",
        "task": "写脚本复现循环导入：在临时目录生成两个顶层互相 from 导入的模块，用子进程执行 import 并断言它以非零码失败、报错提到无法从模块导入名字；再把一侧改成函数内导入，重新执行并确认通过。",
        "scaffold": "import subprocess\nimport sys\nimport tempfile\nfrom pathlib import Path\n\nBROKEN_A = 'from b import B\\n\\n\\nclass A:\\n    pass\\n'\nBROKEN_B = 'from a import A\\n\\n\\nclass B:\\n    pass\\n'\n\n\ndef run_import(workdir, code):\n    # 补全：用 sys.executable 起子进程执行 code，返回 CompletedProcess\n    pass\n\n\nif __name__ == '__main__':\n    with tempfile.TemporaryDirectory() as tmp:\n        pass",
        "solution": "import subprocess\nimport sys\nimport tempfile\nfrom pathlib import Path\n\nBROKEN_A = 'from b import B\\n\\n\\nclass A:\\n    pass\\n'\nBROKEN_B = 'from a import A\\n\\n\\nclass B:\\n    pass\\n'\nFIXED_A = 'class A:\\n    pass\\n\\n\\ndef make_b():\\n    from b import B\\n    return B()\\n'\nFIXED_B = 'from a import A\\n\\n\\nclass B:\\n    def __init__(self):\\n        self.peer = A()\\n'\n\n\ndef write(workdir, name, text):\n    (Path(workdir) / name).write_text(text, encoding='utf-8')\n\n\ndef run_import(workdir, code):\n    return subprocess.run(\n        [sys.executable, '-c', code],\n        cwd=workdir,\n        capture_output=True,\n        text=True,\n        encoding='utf-8',\n        errors='replace',\n    )\n\n\ndef reports_missing_name(stderr):\n    hints = ('cannot import name', 'partially initialized', 'circular import')\n    return any(item in stderr for item in hints)\n\n\nif __name__ == '__main__':\n    with tempfile.TemporaryDirectory() as tmp:\n        write(tmp, 'a.py', BROKEN_A)\n        write(tmp, 'b.py', BROKEN_B)\n        broken = run_import(tmp, 'import a')\n        print('broken rc:', broken.returncode)\n        print('blames the import:', reports_missing_name(broken.stderr))\n        write(tmp, 'a.py', FIXED_A)\n        write(tmp, 'b.py', FIXED_B)\n        fixed = run_import(tmp, 'import a, b; print(\"peer:\", b.B().peer.__class__.__name__)')\n        print('fixed rc:', fixed.returncode)\n        print('stdout:', fixed.stdout.strip())\n        if fixed.returncode:\n            print('stderr:', fixed.stderr.strip())",
        "checks": [
          "能否指出失败消息里提示的是无法从模块中导入某个名字，而不是找不到文件",
          "能否说明把 from 改成函数内 import 之后，为什么同一份功能代码就能通过",
          "能否解释修复版本里两个模块的依赖方向发生了什么变化",
          "能否判断自己写出的修复是否只是延迟了属性读取，而没有改变真实依赖"
        ],
        "hints": [
          "子进程里执行 import 才能拿到干净的失败现场，在当前进程里试会被缓存干扰",
          "断言不要绑定某个版本的固定措辞，检查是否以非零码失败并提到导入名字即可",
          "修复版本要让一侧在构造实例时才去取对方的名字，而不是在模块顶层"
        ]
      }
    ]
  },
  "01-04-04": {
    "concept": {
      "oneLine": "直接运行时 __name__ 是 __main__，被导入时是模块全名。",
      "points": [
        "解释器把要执行的文件当作主模块，先设 __name__ 为 __main__，再执行其顶层字节码。",
        "被导入时 __name__ 是登记用的全名，包内模块还带包前缀，__package__ 由它推出。",
        "if __name__ == '__main__' 把命令行入口与可复用逻辑隔开，避免导入即执行。",
        "python -m pkg.mod 同样以 __main__ 身份运行模块，但因为先解析了包，相对导入可用。",
        "python -m 与直接跑文件时 sys.path 首项不同，同为相对导入的边界条件也不同。"
      ],
      "terms": [
        {
          "name": "__name__",
          "def": "模块级变量，值是导入系统给该模块取的名字，在模块执行前就已确定。"
        },
        {
          "name": "主模块",
          "def": "以 __main__ 身份运行的那个模块，以该名字登记进 sys.modules。"
        },
        {
          "name": "python -m",
          "def": "按包路径把模块当主程序运行，并把当前工作目录放进 sys.path 首位。"
        }
      ]
    },
    "principle": {
      "body": "解释器启动时先创建一个名为 __main__ 的模块对象，把它的 __name__ 设为字符串 __main__，然后才执行目标文件的字节码。所以顶层语句看到的 __name__ 永远是 __main__，与文件名无关，也与是否叫 main.py 无关。\n\nimport 走另一条路径：按名字在 sys.path 上找到源文件，新建模块对象，把 __name__ 设成登记用的全名（包内模块带包前缀），执行顶层代码，再绑定到导入方。两条路径的差别只有一个变量，却足以让同一份代码在不同用法下表现不同。\n\n设计动因是低成本的入口标识。不用 __name__ 就只能靠启动参数、环境变量或这个文件是否被直接执行这类外部信号，而 __name__ 在模块执行前已确定，读取它只是一次普通名字查找。它同时是相对导入的解析基础：解释器用它推出 __package__，相对导入才知道父包是谁。\n\n失效边界比想象的大。python -m pkg.mod 先导入 pkg 再以 __main__ 运行 mod，mod 里相对导入可用；python pkg/mod.py 只把文件当脚本，__package__ 为空，相对导入直接失败。两种方式的 sys.path 首项也不同，前者是当前目录，后者是文件所在目录，靠 __file__ 推同级模块位置的代码会得出不同结论。\n\n可验证结论：同一文件打印 __name__，用文件路径运行得到 __main__，用 -c 加 import 导入得到模块名，且导入那次不执行保护块里的代码。再往包内子模块放一句 from . import helper，分别用 -m 与文件路径运行，后者报 attempted relative import with no known parent package。",
      "source": null,
      "pitfalls": [
        "把参数解析与业务逻辑写在顶层，别的模块一导入就解析命令行，缺参数时直接退出进程。",
        "在模块里用 __name__ 拼日志通道，主程序运行时的日志全归到 __main__ 名下，难以按模块过滤。",
        "以为 python -m 与直接跑文件等价，结果相对导入后续者报错，排查方向被引到文件内容上。"
      ]
    },
    "objective": [
      {
        "id": "01-04-04-o1",
        "q": "关于 __name__ 的取值，下列哪一项说法准确？",
        "options": [
          "__name__ 恒等于源文件名去掉扩展名，两者总是同步",
          "它由加载方式决定：作为主程序运行时是 __main__，被导入时是模块全名",
          "__name__ 只在包内模块里存在，顶层脚本没有这个变量",
          "它由 __file__ 派生而来，所以改文件名会同时改变两者"
        ],
        "answer": 1,
        "explain": "A 在被导入时成立，但作为主程序运行时不成立，所以不能算恒等；C 与事实相反，任何模块都有 __name__，顶层脚本也有；D 把派生方向弄反，__file__ 来自加载路径。B 正确：取值只取决于这个模块是以主程序身份运行还是被导入。",
        "tag": "concept"
      },
      {
        "id": "01-04-04-o2",
        "q": "解释器为什么要把主模块的 __name__ 设成 __main__，而不是保留文件名？",
        "options": [
          "为了让异常回溯里显示的文件名更短",
          "为了让主模块自动获得最高的导入优先级",
          "为了避免与同名的第三方包冲突时报出错误",
          "为了让入口判定与库判定有一个与文件名无关的统一信号"
        ],
        "answer": 3,
        "explain": "A 把可读性当成设计目的，回溯用的是文件名与行号，与 __name__ 无关；B 编造了导入优先级，主模块不参与那套排序；C 只是附带的好处，不是机制动因。D 正确：__name__ 在模块执行前就确定，是零成本的入口标识，改名不影响判断。",
        "tag": "principle"
      },
      {
        "id": "01-04-04-o3",
        "q": "模块把 parse_args() 的调用写在顶层而不是保护块内，被其它模块 import 时会发生什么？",
        "options": [
          "导入方立刻触发参数解析，缺参数时可能直接以 SystemExit 结束进程",
          "只有 import 语句所在的那个函数被调用时才解析参数",
          "参数解析库会识别出非主程序运行并自动跳过解析",
          "导入失败，因为顶层代码里不允许出现函数调用"
        ],
        "answer": 0,
        "explain": "B 把顶层语句误当成惰性代码，顶层语句在导入期就执行；C 编造了第三方库的自检行为，它无法判断调用方意图；D 与语法无关，顶层函数调用完全合法。A 正确：导入即执行，副作用在导入时发生。",
        "tag": "pitfall"
      },
      {
        "id": "01-04-04-o4",
        "q": "目录含 pkg/__init__.py 与 pkg/mod.py，mod.py 里写 from . import helper，分别用 python -m pkg.mod 与 python pkg/mod.py 在上级目录运行，结果如何？",
        "options": [
          "两种方式都能运行，且 mod 里的 __name__ 都是 pkg.mod",
          "前者失败后者成功，因为 -m 不支持相对导入",
          "前者成功且 __name__ 为 __main__，后者因缺少包上下文而报错",
          "两者都失败，相对导入只允许出现在 __init__.py 内"
        ],
        "answer": 2,
        "explain": "A 忽略了以主程序身份运行后 __name__ 已被改成 __main__；B 把两种方式的能力说反了，-m 恰恰会保留包上下文；D 与事实不符，子模块里使用相对导入是常规做法。C 正确：-m 先解析包因此 __package__ 有值，直接跑文件时它为空。",
        "tag": "practice"
      },
      {
        "id": "01-04-04-o5",
        "q": "一个既要被别的项目 import、又要提供命令行入口的工具模块，入口代码应当放在哪里？",
        "options": [
          "放在模块顶层，外面用 try/except 包住以防导入时报错",
          "放进 main() 函数，并在文件底部用 if __name__ == '__main__' 调用",
          "另写一个只含顶层调用的 run.py，与库代码完全分离",
          "放进 __init__.py 的顶层，让包一被导入就可用"
        ],
        "answer": 1,
        "explain": "A 仍然在导入期执行，只是把崩溃换成静默异常，问题更难查；C 可行却把入口与实现拆成两个文件，用 -m 复用时不方便；D 会让每次 import 包都触发入口。B 正确：入口判定与库判定分离，两种用法互不干扰。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "01-04-04-s1",
        "task": "用临时文件写一个含 probe() 与入口保护块的模块，然后用 runpy 以不同 run_name 执行同一个文件，打印两种身份下 __name__ 的取值，并说明保护块在哪一次运行中被触发。",
        "scaffold": "import runpy\nimport tempfile\nfrom pathlib import Path\n\nMODULE_LINES = [\n    'def probe():',\n    '    return __name__',\n]\n\n\ndef write_module(path):\n    # 补全：把 MODULE_LINES 写成文件\n    pass\n\n\nif __name__ == '__main__':\n    pass",
        "solution": "import runpy\nimport tempfile\nfrom pathlib import Path\n\nMODULE_LINES = [\n    'def probe():',\n    '    return __name__',\n    '',\n    \"if __name__ == '__main__':\",\n    \"    print('entry ran as', probe())\",\n]\n\n\ndef write_module(path):\n    path.write_text('\\n'.join(MODULE_LINES) + '\\n', encoding='utf-8')\n\n\nif __name__ == '__main__':\n    with tempfile.TemporaryDirectory() as tmp:\n        target = Path(tmp) / 'demo_entry.py'\n        write_module(target)\n        as_library = runpy.run_path(str(target), run_name='demo_entry')\n        print('library name:', as_library['probe']())\n        print('--- second run ---')\n        runpy.run_path(str(target), run_name='__main__')",
        "checks": [
          "能否说明两次运行里 __name__ 分别被设成了什么值",
          "能否解释为什么第一次运行没有打印入口那行文字",
          "能否指出 runpy 的 run_name 参数与 python -m 在语义上的相似之处",
          "能否预测把 run_name 改成模块的完整包路径后 probe 的返回值"
        ],
        "hints": [
          "run_path 的 run_name 决定被运行模块的 __name__，先把它当成可调参数看",
          "保护块判定的是 __name__ 是否等于字符串 __main__，改 run_name 就能切换结果",
          "第一次返回值从 run_path 的返回字典里取，键是模块里的函数名"
        ]
      }
    ]
  },
  "01-04-05": {
    "concept": {
      "oneLine": "sys 暴露解释器自身的路径、参数与已加载模块，是排障第一现场。",
      "points": [
        "sys.path 是导入搜索顺序的当前值，sys.argv 是命令行参数列表，下标 0 是脚本名。",
        "sys.modules 记录已加载模块对象，用它确认某个名字究竟绑定到了哪一份实现。",
        "sys.executable 与 sys.version_info 确定当前解释器身份，多环境排障先看这两个。",
        "sys.path 的修改只作用于当前进程，不会传给子进程，也不影响下一次启动。",
        "sys.stdin 与 sys.stdout 可以被替换，输出重定向与测试里的捕获都作用在这一层。"
      ],
      "terms": [
        {
          "name": "sys.argv",
          "def": "命令行参数列表，下标 0 是脚本名，用 -c 启动时是字符串 -c。"
        },
        {
          "name": "sys.executable",
          "def": "当前解释器可执行文件的路径，用来确认实际跑的是哪个 Python。"
        },
        {
          "name": "sys.modules",
          "def": "已导入模块的字典缓存，可以直接查询某个名字对应的模块对象。"
        }
      ]
    },
    "principle": {
      "body": "sys 是解释器自身状态的一层薄视图：C 层把运行时字段暴露成模块属性，读取时按需构造 Python 对象。它不是启动快照，多数属性每次访问都反映当前值。\n\n四种状态值得分清。sys.path 是真正的列表，导入系统每次查找都读它当前内容，就地插入、删除、清空会立刻改变后续导入。sys.modules 是真正的字典，导入系统把它当权威缓存，手工写入直接改变缓存命中。sys.argv 在启动时构造一次，之后不再与操作系统同步，下标 0 是脚本名，用 -c 启动时是字符串 -c。sys.executable 与 sys.version_info 描述解释器身份，是判断究竟跑了哪个 Python 最直接的证据。\n\n设计动因是环境可诊断。Python 把大量行为留到运行期决定：路径来自环境变量与启动方式，模块来源可能是源码、字节码、扩展或冻结产物。没有稳定的观察窗口，多环境的差异只能靠猜。把内部状态暴露成公开接口的代价是它会被当成配置手段，往 sys.path 塞目录看似解决依赖，实际把隐式依赖藏进了代码。\n\n失效边界：路径修改只对当前进程有效，不传给子进程，也不影响已进入 sys.modules 的模块。sys.stdout 被替换后，之前保存的引用仍指向旧对象，重定向对持有旧引用的一方无效。argv 首项随启动方式变化，用它推脚本目录在 -c 与 -m 下会得出错误结论。\n\n可验证结论：打印 sys.path[0] 的三种取值，脚本方式得到脚本所在目录，-c 得到空字符串，-m 得到当前工作目录；在进程内往 sys.path 插入新目录后再导入同名模块，若该名字已在 sys.modules 中，模块的 __file__ 保持不变。",
      "source": null,
      "pitfalls": [
        "用 sys.path.insert 解决依赖缺失，换台机器或换个启动方式就崩，问题被推迟到部署阶段暴露。",
        "把 sys.argv 当纯业务参数使用，忘了下标 0 是脚本名，取第一个参数拿到的是文件路径。",
        "依赖 sys.stdout 的旧引用做日志，输出重定向之后内容仍流向原始终端，让人以为重定向失效。"
      ]
    },
    "objective": [
      {
        "id": "01-04-05-o1",
        "q": "sys.argv 与 sys.path 各自反映什么，下列描述正确的是哪一项？",
        "options": [
          "两者都是解释器启动参数的拷贝，运行期只能读取",
          "sys.argv 存放已导入模块，sys.path 存放搜索目录顺序",
          "sys.argv 是命令行参数列表，sys.path 是导入搜索路径的顺序列表",
          "sys.argv 是环境变量集合，sys.path 是模块缓存字典"
        ],
        "answer": 2,
        "explain": "A 把两者都说成只读拷贝，实际都是可修改的普通容器；B 把 argv 的职责错换成模块列表，那是 sys.modules 的职责；D 把 argv 当成环境变量，环境变量在 os.environ 里。C 正确：一个是参数序列，一个是搜索路径序列。",
        "tag": "concept"
      },
      {
        "id": "01-04-05-o2",
        "q": "为什么修改 sys.path 不能让已经导入的模块换一份实现？",
        "options": [
          "导入时会先查 sys.modules 缓存，已加载的名字直接返回旧对象",
          "sys.path 只在解释器启动时读取一次，之后的修改无效",
          "模块文件被操作系统锁定，运行期无法替换成另一份",
          "修改 sys.path 会触发解释器重启，进程状态被重置"
        ],
        "answer": 0,
        "explain": "B 与事实相反，每次查找都读当前列表内容；C 编造了文件锁，源码文件随时可以改；D 描述了解释器重启这种并不存在的联动。A 正确：缓存的优先级高于路径搜索，路径只影响尚未加载的名字。",
        "tag": "principle"
      },
      {
        "id": "01-04-05-o3",
        "q": "脚本第一行写 print(sys.argv[1])，用户以 python tool.py --dry-run 运行，实际会打印什么？",
        "options": [
          "打印 tool.py",
          "打印空字符串",
          "抛 IndexError，因为选项在进入 argv 之前就被过滤掉了",
          "打印 --dry-run"
        ],
        "answer": 3,
        "explain": "A 取到的是 argv[0]，脚本名占了零号位；B 把未过滤与空字符串混为一谈，选项不会被移除；C 把参数解析库的过滤行为安到了原始 argv 上，原始列表不做解析。D 正确：是否把 --dry-run 当选项，取决于后续的解析代码。",
        "tag": "pitfall"
      },
      {
        "id": "01-04-05-o4",
        "q": "依次执行下面代码，两次输出分别是什么？\nimport sys\nprint(sys is sys.modules['sys'])\nprint(type(sys.path).__name__)",
        "options": [
          "False list",
          "True list",
          "True list_iterator",
          "False dict"
        ],
        "answer": 1,
        "explain": "A 忽略了 sys 自身也登记在 sys.modules 里，取到的就是同一个对象；C 把路径列表换成了迭代器，它是可重复遍历的列表；D 两个判断都不成立，__path__ 与 dict 无关。B 正确：同一对象，且 sys.path 一直是列表。",
        "tag": "practice"
      },
      {
        "id": "01-04-05-o5",
        "q": "排查同事机器上能跑、自己这里报 ImportError 的问题，最先该看哪一组信息？",
        "options": [
          "把项目依赖整体重装一遍，再对比报错是否消失",
          "把 sys.path 清空后重新导入，检查能否恢复",
          "sys.executable、sys.version_info 与 sys.path 的实际内容",
          "把依赖全部升级到最新版本后重新尝试"
        ],
        "answer": 2,
        "explain": "A 用环境重建掩盖原因，问题可能换个形式重现；B 清空搜索路径会让标准库也无法导入，属于破坏性操作；D 引入新变量，让差异更难定位。C 正确：解释器身份与搜索路径是两个环境最直接、最可比较的差异来源。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "01-04-05-s1",
        "task": "实现 environment_report()：打印当前解释器路径、前三段版本号、argv、sys.path 前三项，以及一组给定模块是否已加载和它们的来源文件，用于快速对比两台机器的运行环境。",
        "scaffold": "import sys\n\n\ndef environment_report(names=('json', 'os', 'sys')):\n    # 补全：打印解释器身份、路径前几项、模块来源\n    pass\n\n\nif __name__ == '__main__':\n    environment_report()",
        "solution": "import sys\n\n\ndef environment_report(names=('json', 'os', 'sys')):\n    version = '.'.join(str(part) for part in sys.version_info[:3])\n    print(f'executable: {sys.executable}')\n    print(f'version: {version}')\n    print(f'argv: {sys.argv}')\n    print('search path head:')\n    for index, entry in enumerate(sys.path[:3]):\n        print(f'  [{index}] {entry!r}')\n    print('module origins:')\n    for name in names:\n        module = sys.modules.get(name)\n        origin = getattr(module, '__file__', 'built-in') if module else 'not loaded'\n        print(f'  {name}: {origin}')\n\n\nif __name__ == '__main__':\n    environment_report()",
        "checks": [
          "能否解释 argv 的首项在不同启动方式下为什么不同",
          "能否说明为什么某个模块打印出 built-in 表示它不来自文件系统",
          "能否指出这份报告里哪些信息在同一进程内改过就会立刻变化",
          "能否判断把这份输出附在问题报告里能排掉哪一类环境问题"
        ],
        "hints": [
          "版本号取 sys.version_info 的前三段拼成字符串，别直接打印整个元组",
          "模块来源优先用 getattr 带默认值取 __file__，纯内建模块没有这个属性",
          "path 只打印前三项就够定位问题，全量输出会淹没关键差异"
        ]
      }
    ]
  },
  "01-04-06": {
    "concept": {
      "oneLine": "用字符串或路径在运行期定位模块并执行，是插件系统的基础设施。",
      "points": [
        "importlib.import_module 接收模块名字符串，走与 import 语句相同的查找、创建、执行流程。",
        "按文件路径加载要自己拼三段：用 spec_from_file_location 拿 spec，用 module_from_spec 造对象，再调用 exec_module 执行。",
        "按名字导入会自动登记进 sys.modules，按路径加载不会，这一步要由调用方决定做不做。",
        "同名模块换路径重新加载会得到新的模块对象，旧对象仍被别的模块持有，出现两套全局状态。",
        "热重载需要重新构建 spec 或调用重载接口，已经持有旧引用的地方不会自动更新。"
      ],
      "terms": [
        {
          "name": "import_module",
          "def": "importlib 中按名字导入的函数，语义等价于 import 语句，可接受变量传来的名字。"
        },
        {
          "name": "ModuleSpec",
          "def": "描述模块从哪加载、由哪个加载器执行的结构，通常由查找器产生。"
        },
        {
          "name": "exec_module",
          "def": "在给定模块对象上执行其源码，把顶层定义写进该模块的命名空间。"
        }
      ]
    },
    "principle": {
      "body": "导入被拆成三段，这套拆分是公开的：查找（查找器按 sys.meta_path 顺序返回 ModuleSpec）、创建（module_from_spec 依据 spec 造出空模块对象）、执行（spec.loader.exec_module 在模块命名空间里跑源码）。import 语句与 importlib.import_module 都是这套流程的封装，前者用编译期确定的字面名字，后者允许名字来自变量或配置。\n\n按文件路径加载要自己拼三段：spec_from_file_location 给出 spec，module_from_spec 造对象，exec_module 执行。与按名字导入的关键差异在第三步之后：import_module 会把对象写进 sys.modules，手工路径加载不会。后果有两个：模块没登记，它内部的相对导入拿不到包上下文；同一文件加载两次得到两个互不相认的对象。\n\n设计动因是来源多样性。把查找、创建、执行分开，同一套语义才能覆盖文件系统、zip 归档、内存字节码乃至下载的源码；插件系统的需求（名字来自配置、路径来自目录扫描）正落在名字不是字面量这个缺口上。\n\n失效边界：不登记 sys.modules 时，同名模块第二次加载会重新执行顶层代码，副作用翻倍；登记了却不清理，热重载留下旧对象，其它模块持有的引用不会更新。用打开文件再 exec 的方式更糟：没有 __name__、__file__、__package__，模块内自省全部失效。\n\n可验证结论：对同一路径连续两次执行 spec_from_file_location 加 module_from_spec 加 exec_module，两个对象 id 不同，各自定义的类不满足跨对象 isinstance；把第二个对象写进 sys.modules 后再用 import_module 取同名模块，返回的是这个对象而不是重新执行。",
      "source": null,
      "pitfalls": [
        "动态加载完不写 sys.modules，插件内部的相对导入立刻报缺少父包上下文。",
        "同名模块换路径重新加载，旧对象仍被其它模块持有，两套全局状态同时存在。",
        "用打开文件再 exec 的方式代替加载器，模块没有 __name__ 与 __file__，内部自省全部失效。"
      ]
    },
    "objective": [
      {
        "id": "01-04-06-o1",
        "q": "关于 importlib.import_module 与打开文件后 exec 的区别，哪一项描述正确？",
        "options": [
          "两者完全等价，import_module 只是多了一层函数包装",
          "import_module 只能加载标准库，exec 才能加载任意文件",
          "exec 会自动把模块登记进 sys.modules，import_module 不会",
          "import_module 走查找器并登记缓存，exec 只执行代码文本，不产生模块身份"
        ],
        "answer": 3,
        "explain": "A 忽略了模块身份与缓存这两层差异；B 把能力范围说反了，import_module 加载第三方包与本地模块都可以；C 把登记行为安到了 exec 上，exec 不碰 sys.modules。D 正确：模块身份由 spec 与加载器共同确定，单纯执行文本得不到它。",
        "tag": "concept"
      },
      {
        "id": "01-04-06-o2",
        "q": "按文件路径动态加载模块时，调用方必须自己补上的关键一步是什么？",
        "options": [
          "用 spec 造出模块对象并执行它，再自行决定是否登记进 sys.modules",
          "先删除 sys.path 里的旧条目，否则新路径不会生效",
          "把源文件改名为字节码文件，加载器只接受编译产物",
          "调用内建导入函数并把文件路径当作模块名传进去"
        ],
        "answer": 0,
        "explain": "B 把路径查找与路径加载混为一谈，按路径加载不依赖 sys.path；C 编造了扩展名要求，源码文件可以直接执行；D 把模块名参数当成了路径，内建导入函数不接受文件路径。A 正确：造对象、执行、登记这三步里，登记要由调用方决定。",
        "tag": "principle"
      },
      {
        "id": "01-04-06-o3",
        "q": "用 spec_from_file_location 加载插件后没有登记 sys.modules，插件内部写 from . import util 会怎样？",
        "options": [
          "正常导入，因为同目录的 util.py 会被自动发现",
          "导入成功但 util 是空模块，访问属性时才报错",
          "报错，缺少包上下文，相对导入无法确定父包",
          "无限递归，加载器会重复加载插件自身"
        ],
        "answer": 2,
        "explain": "A 把相对导入当成基于文件目录的查找，实际它依赖 __package__；B 编造了空模块这种中间结果，解析父包时就已经失败；D 描述了递归加载，实际是第一步解析就中断。C 正确：没有包上下文，点号前的父包无从确定。",
        "tag": "pitfall"
      },
      {
        "id": "01-04-06-o4",
        "q": "对同一路径连续两次执行 spec_from_file_location 加 module_from_spec 加 exec_module，两次得到的模块对象关系是？",
        "options": [
          "同一个对象，第二次返回缓存里的实例",
          "两个不同对象，各自持有独立的类与顶层变量",
          "第二次返回 None，因为路径已经被占用",
          "第二次抛出文件已存在的错误"
        ],
        "answer": 1,
        "explain": "A 把 import 语句的缓存语义套到了手工加载上，这条路径不查 sys.modules；C 与 D 都是编造的失败方式，加载器不记录路径占用状态。B 正确：每次 module_from_spec 都造新对象，状态互不相通。",
        "tag": "practice"
      },
      {
        "id": "01-04-06-o5",
        "q": "要做一个从配置目录扫描 .py 文件、逐个注册处理器的插件系统，哪种加载方式最合适？",
        "options": [
          "把插件目录加进 sys.path，再逐个 exec 文件内容",
          "把插件目录加进 sys.path，按文件名调用内建导入函数",
          "启动时把所有插件写进一个硬编码的导入清单",
          "用 importlib 按路径加载每个文件，并以唯一名字登记进 sys.modules"
        ],
        "answer": 3,
        "explain": "A 用 exec 执行会丢掉模块身份，插件之间无法互相引用；B 依赖插件文件名不冲突，同名文件会互相顶掉；C 违背扫描发现的初衷，新增插件还得改代码。D 正确：路径加载保证来源可控，唯一名字登记保证可引用与可重载。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "01-04-06-s1",
        "task": "实现 load_plugin(path, name)：用 importlib 从文件路径加载插件模块、执行它、以给定名字登记进 sys.modules 后返回；再连续加载两次同一文件，验证得到两个不同对象，而缓存里保存的是后一个。",
        "scaffold": "import importlib.util\nimport sys\nimport tempfile\nfrom pathlib import Path\n\nPLUGIN_LINES = [\n    'def handle(text):',\n    '    return text.upper()',\n]\n\n\ndef load_plugin(path, name):\n    # 补全：建 spec、造模块、执行、登记\n    pass\n\n\nif __name__ == '__main__':\n    pass",
        "solution": "import importlib.util\nimport sys\nimport tempfile\nfrom pathlib import Path\n\nPLUGIN_LINES = [\n    'def handle(text):',\n    '    return \"[plugin] \" + text.upper()',\n]\n\n\ndef load_plugin(path, name):\n    spec = importlib.util.spec_from_file_location(name, path)\n    if spec is None or spec.loader is None:\n        raise ImportError(f'cannot build a spec for {path}')\n    module = importlib.util.module_from_spec(spec)\n    spec.loader.exec_module(module)\n    sys.modules[name] = module\n    return module\n\n\nif __name__ == '__main__':\n    with tempfile.TemporaryDirectory() as tmp:\n        target = Path(tmp) / 'demo_plugin.py'\n        target.write_text('\\n'.join(PLUGIN_LINES) + '\\n', encoding='utf-8')\n        first = load_plugin(target, 'demo_plugin')\n        first_id = id(first)\n        second = load_plugin(target, 'demo_plugin')\n        print('new object:', id(second) != first_id)\n        print('cache points to last:', sys.modules['demo_plugin'] is second)\n        print('call result:', second.handle('ok'))",
        "checks": [
          "能否解释两次加载得到不同对象的原因，并说出 id 为什么不同",
          "能否说明把对象写进 sys.modules 之后，import_module 取到的是哪一个",
          "能否指出未登记时插件内部的相对导入会失败在哪一步",
          "能否判断这套加载方式在重复调用时会带来哪些副作用"
        ],
        "hints": [
          "spec_from_file_location 的第一个参数是模块名，第二个才是文件路径，别写反",
          "spec 或 loader 可能为 None，先判空再往下走，否则报错信息很难读",
          "登记动作放在 exec_module 之后，避免执行失败时缓存里留下半成品"
        ]
      }
    ]
  },
  "02-01-01": {
    "concept": {
      "oneLine": "底层是一段可扩容的指针数组,读取与尾部追加都接近常数时间",
      "points": [
        "append 追加到尾部,均摊代价为常数;insert(0, x) 与 pop(0) 要整体搬移指针,代价随长度线性增长。",
        "切片 lst[a:b:c] 复制出一段新的列表对象,元素本身不复制,所以修改其中的可变元素会穿透到原列表。",
        "切片赋值的左端是一段区间,右端是可迭代对象,长度可以不同,这是列表在中间整段增删的唯一语法。",
        "越界切片不报错而是截断到边界;按下标取单个元素的 lst[i] 越界则抛 IndexError,两者规则不同。"
      ],
      "terms": [
        {
          "name": "均摊复杂度",
          "def": "单次操作偶尔很贵,但把总代价摊到每次调用上仍是常数级。"
        },
        {
          "name": "浅拷贝",
          "def": "只复制最外层容器里的引用,内层对象仍与原容器共享。"
        },
        {
          "name": "步长",
          "def": "切片的第三个参数,决定取值方向与间隔,负数表示从右往左。"
        },
        {
          "name": "已分配容量",
          "def": "底层指针数组实际分配的长度,大于等于元素个数,不够时才扩容。"
        }
      ]
    },
    "principle": {
      "body": "list 的对象本体只保存三样东西:指向连续指针数组的引用、元素个数、已分配容量。元素本身不在这一块内存里,放进去的是指向 Python 对象的指针,所以同一个列表可以混装任意类型;读取 lst[i] 只是先算出第 i 个指针的地址再解引用,这是常数级算术,与元素个数无关。\n\nappend 把指针写到末尾空位后把长度加一,只有长度超过容量才重新分配。扩容不按格加,而是按固定公式扩大:新容量 = 旧长度 + (旧长度 >> 3) + 常数,长度较大时按八分之一追加,小列表额外多给几个槽位。这样设计的动因是避免每加一个元素就向系统申请一次内存:从空的列表长到 n 个元素,总的搬移次数与 n 成正比,单次 append 的均摊代价回到常数。代价是常有多余容量。\n\n切片走的是另一条路径:先按长度归一化负数下标,越界位置截断到边界,再按步长算出结果长度,新建一个列表并逐个复制指针。因此切片永远不会抛越界异常,也永远不影响原列表;但它是浅拷贝,改切片里的可变元素会穿透,因为两层容器指的是同一个对象。切整段时结果仍是新对象,lst[:] is lst 为 False,这是复制列表最常用的写法。\n\n切片赋值不是复制,而是重建:先把右侧具体化成序列,再按位置写入,右侧长度与左侧区间长度不同就整体挪动后面的元素。列表能在任意位置改长度,靠的就是这条语句,insert 与 del 都是它的特例。\n\n边界可以实测两条:容量变化时 sys.getsizeof(lst) 会跳跃,而 len 连续增长,两者不同步;遍历列表时 append 会让迭代器继续看到新元素,循环没有天然上界。",
      "source": null,
      "pitfalls": [
        "把 lst[:] 当成深拷贝使用:内层列表仍与原列表共享,改新列表里的元素会连带改掉原数据。",
        "用 lst.pop(0) 当队列:每次都要前移全部指针,循环十万次时耗时随规模平方增长。",
        "切片赋值的右侧传入单个值,如 lst[0:1] = 9,直接抛 TypeError,应写成 [9]。",
        "遍历列表的同时 remove 或 insert,下标与长度错位,导致元素被漏删或重复处理。"
      ]
    },
    "objective": [
      {
        "id": "02-01-01-o1",
        "q": "关于 list 的对象模型,下列哪一项描述是准确的?",
        "options": [
          "它保存一段连续的指针数组,元素对象本身存放在数组之外",
          "它保存元素对象的完整副本,所以混装不同类型会复制多份内存",
          "它是链表结构,在任意位置插入都不需要搬移已有元素",
          "它的容量始终等于元素个数,因此不会浪费内存"
        ],
        "answer": 0,
        "explain": "B 把引用数组与对象本体混为一谈,列表只存指针不复制对象;C 把 list 当成链表,中间插入仍要整体搬移;D 与容量机制相反,已分配容量通常大于元素个数。A 描述的指针数组才是真实结构。",
        "tag": "concept"
      },
      {
        "id": "02-01-01-o2",
        "q": "append 在尾部追加元素时,底层怎么做到单次均摊代价为常数?",
        "options": [
          "每次追加都申请恰好大一格的内存,靠操作系统的内存缓存摊平成本",
          "容量不足时按固定比例扩大并重分配,把搬移成本分摊到多次调用上",
          "追加时总在索引 0 处插入,再把整段指针位移一位",
          "追加不对数组操作,而是写入独立节点,再由索引表间接寻址"
        ],
        "answer": 1,
        "explain": "A 会导致每次追加都重分配并全量复制,总代价变成平方级;C 描述的是头部插入,与尾部追加的路径相反;D 属于链表加索引表的另一套结构。B 点出按比例扩容与均摊这层因果。",
        "tag": "principle"
      },
      {
        "id": "02-01-01-o3",
        "q": "有人用 x = lst[:] 来隔离原列表,认为改 x 不会影响 lst。这种写法什么时候会失效?",
        "options": [
          "只要 lst 非空就一定失效,空列表才安全",
          "只有当 lst 的长度超过一千时才会失效",
          "当 lst 的元素是可变对象时失效,因为浅拷贝共享同一批内层对象",
          "永不失效,切片会把每一层都复制一份"
        ],
        "answer": 2,
        "explain": "A 把失效条件归为非空,与元素类型无关;B 编造了长度阈值;D 把浅拷贝当成深拷贝。C 指出共享内层对象才是根因,与切片只复制指针的事实一致。",
        "tag": "pitfall"
      },
      {
        "id": "02-01-01-o4",
        "q": "下面代码输出什么?\nlst = [0, 1, 2, 3, 4]\nlst[1:3] = [9]\nprint(lst)",
        "options": [
          "[0, 9, 2, 3, 4]",
          "[0, 1, 9, 2, 3, 4]",
          "[0, 1, 2, 9, 4]",
          "[0, 9, 3, 4]"
        ],
        "answer": 3,
        "explain": "A 以为只替换区间首位的元素;B 把替换当成插入,长度反而加一;C 从后往前对齐区间,起点算错。切片赋值的左端是 [1:3] 这段两个元素,整段换成 [9],长度由 5 变 4,故 D 正确。",
        "tag": "practice"
      },
      {
        "id": "02-01-01-o5",
        "q": "需要一个不断从头部取出、从尾部加入的任务队列,元素规模可能达到几十万。哪种实现最合适?",
        "options": [
          "用 list,另外维护一个整数记录当前队头位置",
          "用 collections.deque,两端进出都是常数代价",
          "用 tuple,每次取出后切片重建一个新元组",
          "用 dict,以自增整数为键顺序遍历取出"
        ],
        "answer": 1,
        "explain": "A 能绕开 pop(0) 的搬移,但要自己回收已消费的前缀,内存只增不减;C 每次切片都重建整个元组,总代价平方级;D 依赖键顺序遍历,删除队头后还要额外维护计数。B 用双端队列直接给出两端常数级进出。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "02-01-01-s1",
        "task": "实现滑动平均函数 rolling_average(nums, k):返回每个长度为 k 的窗口的平均值列表;要求校验 k 小于等于 0 的情况,序列短于 k 时返回空列表,并用累加增量避免重复求和。",
        "scaffold": "def rolling_average(nums, k):\n    # 先校验 k,再逐窗累加\n    pass\n\n\nprint(rolling_average([1, 2, 3, 4, 5], 3))",
        "solution": "def rolling_average(nums, k):\n    # 返回长度为 len(nums) - k + 1 的滑动平均列表\n    if k \u003c= 0:\n        raise ValueError('k must be positive')\n    nums = list(nums)\n    if len(nums) \u003c k:\n        return []\n    result = []\n    total = sum(nums[:k])\n    result.append(total / k)\n    for i in range(k, len(nums)):\n        total += nums[i] - nums[i - k]\n        result.append(total / k)\n    return result\n\n\ndef demo():\n    assert rolling_average([1, 2, 3, 4, 5], 3) == [2.0, 3.0, 4.0]\n    assert rolling_average([1, 2], 5) == []\n    try:\n        rolling_average([1], 0)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError('k = 0 应抛 ValueError')\n    print(rolling_average([1, 2, 3, 4, 5], 3))\n\n\ndemo()",
        "checks": [
          "能否说明 lst[:k] 取到的是前 k 个元素的浅拷贝,而不是视图",
          "能否确认窗口数等于 len(nums) - k + 1,并用断言固定下来",
          "能否解释为什么用增量更新 sum 而不是每次 sum(window)",
          "能否验证 k 为 0 或负数时抛出 ValueError,而不是返回空列表"
        ],
        "hints": [
          "先把第一个窗口的和算出来,后面每次减去离开窗口的元素、加上进入窗口的元素。",
          "区间上界可以用两个下标滚动:进入的是 i,离开的是 i - k。",
          "参数校验放在最前面,越界与非法参数的处理方式要分开写。"
        ]
      }
    ]
  },
  "02-01-02": {
    "concept": {
      "oneLine": "用哈希把键映射到槽位,插入顺序另由条目数组记住",
      "points": [
        "查找先用 hash(key) 定位槽位,再用相等比较确认冲突项,所以键既要可哈希也要能比较。",
        "插入顺序是 3.7 起的语言保证,由只追加的条目数组记录,不是按哈希值排序的结果。",
        "键被删除后再插入同一键会回到原位置,而新增的其它键按当前条目次序排在其后。",
        "1、1.0、True 哈希相同且互相相等,放进同一个字典只保留最先插入的那个键对象。"
      ],
      "terms": [
        {
          "name": "哈希冲突",
          "def": "两个不同的键算出同一个槽位,于是继续探测并用相等比较区分。"
        },
        {
          "name": "填充因子",
          "def": "已用槽位数与索引表长度的比值,超过阈值就扩容并重排。"
        },
        {
          "name": "可哈希",
          "def": "对象能算出稳定哈希值并支持相等比较,才允许作为字典的键。"
        },
        {
          "name": "条目数组",
          "def": "按插入顺序保存键与值的密集数组,顺序保证由它提供。"
        }
      ]
    },
    "principle": {
      "body": "字典靠两张表配合:一张稀疏的索引数组,槽位里存的是条目下标;一张密集的条目数组,按插入顺序保存哈希值、键引用、值引用。查找时先算 hash(key),用它的低位定位索引数组的槽位,拿到条目下标,再比对条目里的键:哈希相同且键相等才算命中,不等就沿固定探测序列找下一个槽位。这条路径让查找代价与元素总量无关,因为它跳过了对所有键的顺序扫描。\n\n保序不是额外排序,而是结构的副产品:条目数组只追加不重排,新键写在末尾,遍历字典就是顺序读这张数组。3.6 落地紧凑结构,3.7 把它写进语言规范。删除键时条目位置被标记为空位,后续插入优先填补这些空位,因此删掉再插入同一个键会落回原处;而插入的是别的键,就按条目数组当前的有效次序排在后面。\n\n扩容发生在索引表填充度超过阈值时:新表长度翻倍,所有条目按新表长重算槽位,这一步叫 rehash。rehash 只改索引数组,条目数组的相对次序不变,这就是扩容之后顺序依旧的根因。反过来,集合只保留哈希表而没有条目数组,迭代顺序随哈希值与表长变化,不能当有序容器用。\n\n键能否使用由两条契约决定:哈希必须与相等一致,即 a == b 时 hash(a) == hash(b);哈希值在对象存活期间必须稳定。自定义类只重写 __eq__ 而不重写 __hash__,解释器会把哈希置为空,实例立刻不可作为键。把可变对象当键,改掉参与哈希的字段后再查找,会落到别的槽位并报 KeyError。\n\n可验证结论:对同一进程内的两个字典以不同顺序插入相同键,遍历顺序随插入顺序而变;把 (1, 2) 与 [1, 2] 分别当键,后者在插入时就抛 TypeError。",
      "source": null,
      "pitfalls": [
        "把 list 或 dict 直接当键使用,两者不可哈希,插入时立即抛 TypeError。",
        "自定义类只写了 __eq__ 没写 __hash__,实例变成不可哈希,放进字典就报错。",
        "以为 1、1.0、True 是三个不同的键,实际上它们哈希相同且相等,后写覆盖前值。",
        "修改作为键的对象中参与哈希的字段,再按原样查找会得到 KeyError 而非旧值。"
      ]
    },
    "objective": [
      {
        "id": "02-01-02-o1",
        "q": "「dict 从 3.7 起保证插入顺序」这句话的准确含义是什么?",
        "options": [
          "字典会按键的哈希值从小到大排列输出",
          "遍历顺序等于键首次插入的次序,删除不影响其余键的相对次序",
          "字典对键自动排序,字符串按键名编码顺序输出",
          "只有字符串键保持插入顺序,其它类型的键无序"
        ],
        "answer": 1,
        "explain": "A 把保序误解成按哈希排序;C 把保序当成自动排序,与实现无关;D 编造了键类型限制。B 描述的正是条目数组只追加所带来的真实语义。",
        "tag": "concept"
      },
      {
        "id": "02-01-02-o2",
        "q": "字典扩容时要为所有键重新计算槽位,为什么遍历顺序却可以完全不变?",
        "options": [
          "因为扩容只复制值,键的引用被保留在原来的数组里",
          "因为解释器在扩容后按旧顺序重新排列了索引数组",
          "因为顺序信息存在条目数组里,rehash 只重排索引数组",
          "因为扩容前后索引表长度不变,槽位自然一致"
        ],
        "answer": 2,
        "explain": "A 把扩容说成只复制值,漏掉了重算槽位这一步;B 把结果当成原因,重排索引本身不产生顺序;D 与扩容事实矛盾,表长会翻倍。C 点明两张表的分工,才是顺序得以保留的原因。",
        "tag": "principle"
      },
      {
        "id": "02-01-02-o3",
        "q": "下面这个类作为字典键会怎样?\nclass P:\n    def __init__(self, x):\n        self.x = x\n    def __eq__(self, other):\n        return isinstance(other, P) and other.x == self.x",
        "options": [
          "正常工作,相等的实例会合并成同一个键",
          "可以插入,但查找时永远返回最后一个值",
          "抛 AttributeError,因为构造函数参数不匹配",
          "实例不可哈希,插入字典时抛 TypeError"
        ],
        "answer": 3,
        "explain": "A 以为只写 __eq__ 就满足契约,忽略了哈希;C 把问题指向构造参数,与哈希无关;B 描述的是不存在的覆盖行为。只定义 __eq__ 会让哈希变为空值,插入即失败,故 D 正确。",
        "tag": "pitfall"
      },
      {
        "id": "02-01-02-o4",
        "q": "下面代码输出什么?\nd = {1: 'a'}\nd[True] = 'b'\nd[1.0] = 'c'\nprint(d)",
        "options": [
          "{1: 'c'}",
          "{1: 'a', True: 'b', 1.0: 'c'}",
          "{1: 'a'}",
          "抛 TypeError,键类型冲突"
        ],
        "answer": 0,
        "explain": "B 以为三种写法是三个键,忽略了相等与同哈希;C 以为后写的不生效;D 编造了类型冲突异常。1、True、1.0 哈希相同且互相相等,后写覆盖前值,键对象仍是最先插入的 1,故 A 正确。",
        "tag": "practice"
      },
      {
        "id": "02-01-02-o5",
        "q": "要统计十万条日志里每个 IP 的出现次数,还要按首次出现顺序输出结果。选哪种结构最直接?",
        "options": [
          "用两个 list,一个存 IP 一个存计数,查找时线性扫描",
          "用 dict 累加计数,再按字典的插入顺序输出",
          "用 set 去重后,对每个元素重新统计一遍次数",
          "用排序后的元组列表,再合并相邻的重复项"
        ],
        "answer": 1,
        "explain": "A 每次累加都扫全表,总代价平方级;C 对每个元素重扫一遍,同样是平方级;D 需要额外排序,还丢掉了首次出现的顺序。B 用字典作计数表,插入顺序天然就是首次出现顺序。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "02-01-02-s1",
        "task": "实现 top_k_words(text, k):统计文本中单词出现次数,返回次数最高的前 k 个单词;次数相同时按首次出现顺序靠前,并用断言验证空串与 k 为 0 的边界。",
        "scaffold": "import re\n\n\ndef top_k_words(text, k):\n    # 先用 dict 计数,再按次数稳定排序\n    pass\n\n\nprint(top_k_words('the cat the dog', 2))",
        "solution": "import re\n\n\ndef top_k_words(text, k):\n    if k \u003c= 0:\n        return []\n    counts = {}\n    for word in re.findall(r'[a-z]+', text.lower()):\n        counts[word] = counts.get(word, 0) + 1\n    ordered = sorted(counts.items(), key=lambda kv: -kv[1])\n    return [word for word, _ in ordered[:k]]\n\n\ndef demo():\n    text = 'the cat the dog the bird cat'\n    assert top_k_words(text, 2) == ['the', 'cat']\n    assert top_k_words(text, 0) == []\n    assert top_k_words('', 3) == []\n    assert top_k_words('a b', 5) == ['a', 'b']\n    print(top_k_words(text, 3))\n\n\ndemo()",
        "checks": [
          "能否说明 sorted 是稳定排序,因此同词频的项保留字典的插入顺序",
          "能否验证空串与 k 为 0 时返回空列表而不是抛异常",
          "能否解释为什么不在循环里对 list 做 in 判断,而直接用 dict 计数",
          "能否用同一段文本跑两次,确认输出顺序一致"
        ],
        "hints": [
          "先用正则把文本切成小写单词,再用 counts.get 累加。",
          "排序键取负的次数,正序排序就等价于次数从大到小。",
          "只有在需要第 k 名之后继续比较时,才需要考虑堆;这里 k 很小,排序足够。"
        ]
      }
    ]
  },
  "02-01-03": {
    "concept": {
      "oneLine": "只有键没有值的哈希表,承担判重与集合代数两类工作",
      "points": [
        "元素进入 set 时先算哈希,重复元素按相等判断合并,所以元素必须可哈希。",
        "frozenset 是不可变版本,内容不变使哈希值固定,因此能当字典键或另一个集合的元素。",
        "成员判断的期望代价是常数,把 list 里的 in 换成 set 能把整体代价从平方级压到线性。",
        "set 的迭代顺序不做承诺,同一份数据在不同进程里的输出次序可能不同。"
      ],
      "terms": [
        {
          "name": "集合代数",
          "def": "并、交、差、对称差四类运算,分别写作 | & - ^。"
        },
        {
          "name": "集合式视图",
          "def": "具备成员判断与集合运算能力的容器视图,如字典的键视图。"
        },
        {
          "name": "冻结集合",
          "def": "frozenset,构造后不能增删,哈希值随内容固定。"
        },
        {
          "name": "对称差",
          "def": "只出现在其中一个集合里的元素构成的集合,运算符为 ^。"
        }
      ]
    },
    "principle": {
      "body": "set 复用了字典的哈希表,只是把值那一列去掉:索引数组定位槽位,条目数组只保存元素引用与哈希值。add 先算 hash,找到槽位后与已有条目比对,相等就什么也不做,不等且遇到空槽才写入。先哈希后相等的顺序解释了为什么元素必须可哈希:哈希只给出候选范围,相等才是最终判据,两者配合才能把查找压到期望常数时间。\n\n去重只是副产物。真正的收益在成员判断:对 list 做 x in seq 要逐个比较,代价与长度线性相关;set 把这一步变成一次哈希加少量冲突比对。把双重循环里的 in 换成 set 操作,总代价从平方级降到线性。\n\n集合代数用位运算符号表达:| 是并,& 是交,- 是差,^ 是对称差,运算结果都是新集合,不修改操作数;带 update 后缀的方法才就地修改。子集关系用 \u003c= 与 >= 判断,与数值比较共用符号但语义是包含关系。这里有一处真实的类型边界:运算符只接受集合,与列表做 & 会抛 TypeError,而 intersection 方法接受任意可迭代对象。\n\nfrozenset 与 set 的元素规则相同,区别在构造后不可变,于是哈希值可以固定下来。字典的键必须可哈希,所以 frozenset 能当键而 set 不能;把一组标签做成复合键时,正确做法就是 frozenset(tags)。\n\n失效边界可以实测:一,往集合里 add 一个列表会抛 TypeError,因为列表没有稳定哈希;二,集合的迭代顺序取决于哈希值与表长,字符串哈希在每个进程启动时被随机化,同一程序两次运行的输出次序可能不同,依赖顺序的逻辑要改用 sorted;三,集合运算会复制指针,对大集合求并集会新建一份同规模的对象,内存翻倍。",
      "source": null,
      "pitfalls": [
        "往集合里 add 一个列表或字典,立即抛 TypeError: unhashable type。",
        "把集合的迭代结果当稳定顺序写进断言或文件,换进程后比对结果就不一致。",
        "对集合与列表直接做 & 运算,运算符拒绝列表,应改用 intersection 方法。",
        "用集合去重后又直接遍历集合输出,原始顺序已经丢失,需要额外记录次序。"
      ]
    },
    "objective": [
      {
        "id": "02-01-03-o1",
        "q": "set 与 frozenset 最本质的差别是什么?",
        "options": [
          "set 能存任意对象,frozenset 只能存数字和字符串",
          "set 会自动排序,frozenset 保持插入顺序",
          "frozenset 构造后不可修改,哈希值固定,因此可以当字典的键",
          "frozenset 的成员判断是线性代价,set 是常数代价"
        ],
        "answer": 2,
        "explain": "A 编造了元素类型限制,两者都要求元素可哈希;B 把两者都说成有序,实际都不保证顺序;D 把复杂度说反,两者共用同一套哈希表。C 指出不可变带来可哈希,才是真正的差别。",
        "tag": "concept"
      },
      {
        "id": "02-01-03-o2",
        "q": "集合的成员判断为什么能做到期望常数代价,而不是逐项比较?",
        "options": [
          "因为集合内部维护有序数组,可以二分查找",
          "因为集合把最近访问过的元素缓存在一个小列表里",
          "因为集合在插入时建立了从元素到下标的完整映射表",
          "因为先算哈希定位槽位,再用相等比较确认,跳过了大部分元素"
        ],
        "answer": 3,
        "explain": "A 描述的是有序数组加二分,与哈希表无关;B 编造了访问缓存;C 把索引结构说成元素到下标的完整映射,不是实际结构。D 概括了哈希定位加相等确认这两步。",
        "tag": "principle"
      },
      {
        "id": "02-01-03-o3",
        "q": "执行 s = {1, 2} 之后接着执行 s.add([3, 4]),会发生什么?",
        "options": [
          "抛 TypeError,列表不可哈希",
          "集合变成 {1, 2, [3, 4]},列表整体作为一个元素",
          "列表被展开,集合变成 {1, 2, 3, 4}",
          "静默忽略,集合保持 {1, 2}"
        ],
        "answer": 0,
        "explain": "B 以为集合能装任意对象,忽略了哈希要求;C 把 add 当成 update,展开是 update 的行为;D 以为失败会被静默吞掉。列表没有稳定哈希,add 直接抛 TypeError,故 A 正确。",
        "tag": "pitfall"
      },
      {
        "id": "02-01-03-o4",
        "q": "下面代码输出什么?\na = {1, 2, 3}\nb = {2, 3, 4}\nprint(sorted(a & b), sorted(a ^ b))",
        "options": [
          "[2, 3] [1, 4]",
          "[2, 3] [1, 2, 3, 4]",
          "[1, 2, 3, 4] [2, 3]",
          "[1, 4] [2, 3]"
        ],
        "answer": 0,
        "explain": "B 把对称差当成并集,并集应是 {1, 2, 3, 4};C 把交运算当成了并运算,方向相反;D 把交集与对称差的结果对调。交集为 {2, 3},对称差是只在一边出现的 {1, 4},故 A 正确。",
        "tag": "practice"
      },
      {
        "id": "02-01-03-o5",
        "q": "要判断两批各十万个 ID 是否有重复,并取出只在第一批出现的 ID。哪种写法最合适?",
        "options": [
          "两层 for 循环逐一比对,发现重复就记录下来",
          "先把两批都转成 set,用 & 与 - 直接得到交集和差集",
          "把两批都排序,再用 list 的 count 统计每个 ID 的出现次数",
          "用 dict 记录每个 ID 的出现次数,再筛出次数为 1 的项"
        ],
        "answer": 1,
        "explain": "A 是平方级比对,十万规模会明显超时;C 的 count 每次都要全表扫描,排序也不解决归属判断;D 能统计次数,但筛选只在第一批出现的 ID 还要额外记录批号。B 用集合代数一次得到交集与差集,代价接近线性。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "02-01-03-s1",
        "task": "实现 dedup_keep_order(items) 与 same_elements(left, right):前者借集合做判重但保留首次出现顺序,后者忽略重复次数判断两个序列的元素集合是否相同,并补断言验证。",
        "scaffold": "def dedup_keep_order(items):\n    # 用 seen 集合记录已出现的元素\n    pass\n\n\ndef same_elements(left, right):\n    pass\n\n\nprint(dedup_keep_order([3, 1, 3, 2, 1]))",
        "solution": "def dedup_keep_order(items):\n    seen = set()\n    result = []\n    for item in items:\n        if item not in seen:\n            seen.add(item)\n            result.append(item)\n    return result\n\n\ndef same_elements(left, right):\n    return set(left) == set(right)\n\n\ndef demo():\n    assert dedup_keep_order([3, 1, 3, 2, 1]) == [3, 1, 2]\n    assert same_elements([1, 1, 2], [2, 1]) is True\n    assert same_elements([1, 2], [1, 3]) is False\n    print(dedup_keep_order('banana'))\n\n\ndemo()",
        "checks": [
          "能否说明为什么必须用结果列表保留顺序,而集合本身不保证顺序",
          "能否验证重复元素只出现一次且首次出现的位置不变",
          "能否解释 same_elements 比较的是集合而不是长度或列表本身",
          "能否处理元素不可哈希时抛出的 TypeError 并说明原因"
        ],
        "hints": [
          "把判重与保存分开:集合只负责判断是否见过,列表负责记住顺序。",
          "成员判断写在 add 之前,顺序反了会把所有重复项都记进结果。",
          "same_elements 只需要比较两个 set,长度与重复次数都不参与。"
        ]
      }
    ]
  },
  "02-01-04": {
    "concept": {
      "oneLine": "位置在构造时绑定后不能再替换的序列,元素都稳定时才可哈希",
      "points": [
        "不可变指的是元组槽位上的引用不能被替换,元组里装着的列表仍然可以原地修改内容。",
        "元组逐元素计算哈希,只要有一个元素不可哈希,整个元组就不能作为字典的键使用。",
        "namedtuple 是元组的子类,字段名只是取值语法糖,实例仍可按下标访问并与普通元组相等。",
        "元组的 += 会构造新对象再重新绑定,列表的 += 是原地扩展,别名看到的结果完全不同。"
      ],
      "terms": [
        {
          "name": "不可变序列",
          "def": "长度与槽位在构造时确定,之后不能增删或替换槽位的序列。"
        },
        {
          "name": "结构化元组",
          "def": "带字段名的元组子类,字段集合在创建类的时候固定下来。"
        },
        {
          "name": "拆包",
          "def": "把序列按位置依次赋给多个名字的赋值语法。"
        },
        {
          "name": "值语义",
          "def": "相等只看内容而不看对象身份的比较方式,元组按此方式比较。"
        }
      ]
    },
    "principle": {
      "body": "元组的对象结构比列表紧凑:它在一块连续内存里直接内嵌长度与元素指针数组,没有单独的容量字段,构造时长度即确定,之后不再变化。省下的内存不是重点,重点是长度与槽位固定这一约束让它可以被当作值使用:内容不会变,哈希值就能算一次并稳定复用,而字典的键正需要这种稳定性。\n\n哈希算法很直接:对每个元素依次取哈希并混合成一个整数。因此元组的可哈希性完全取决于元素:(1, 2) 可哈希,(1, [2]) 不可哈希,后者在计算时抛 TypeError。这解释了为什么元组能当字典键:键的哈希必须在生命周期内稳定,元组满足这一点,前提是它装的东西也稳定。反过来说,把列表塞进元组再当键,错误不会在构造元组时出现,而是在取哈希时爆出来,报错位置与真正的起因隔了一段距离,这是排查时最容易走偏的地方。\n\nnamedtuple 由工厂函数生成新类,继承元组,字段名映射到下标。它不引入额外的实例状态,实例大小与普通元组一致,仍可拆包、仍可与 (x, y) 直接比较相等。用它的动因是给位置数据加上可读名字,同时保留元组的轻量与不可变;代价是字段集合在类创建时固化,想加字段只能换一个新类型,而且字段名写错时属性访问才会报错。\n\n不可变的边界要认清:不可变的是元组持有的引用,不是被引用对象。t = (1, [2]) 之后 t[1].append(3) 合法,修改发生在列表内部;t[1] = [9] 则抛 TypeError,那是在改元组的槽位。由此还能推出可验证结论:含可变元素的元组即使能构造,也不能作为字典键,取哈希时会失败,而 set 里的同款元素同理。",
      "source": null,
      "pitfalls": [
        "把含列表的元组当字典键,插入时抛 TypeError,错误发生在取哈希而不是构造时。",
        "以为元组不可变就安全:内部列表被原地修改,元组里的内容悄悄变了。",
        "写单元素元组时漏掉逗号,(1) 是整数,后面按元组使用会抛 TypeError。",
        "用 t += (x,) 期望原地追加,实际生成新对象,其它名字看不到这次变化。"
      ]
    },
    "objective": [
      {
        "id": "02-01-04-o1",
        "q": "关于元组的「不可变」,下面哪种理解是准确的?",
        "options": [
          "元组里所有对象都被冻结,任何层级的修改都会被拒绝",
          "元组可以追加元素,只是速度比列表慢",
          "不可变意味着元组的哈希值每次使用都要重新计算",
          "不可变指槽位上的引用不能替换,被引用对象本身仍可修改"
        ],
        "answer": 3,
        "explain": "A 把不可变扩展到内层对象,实际只约束槽位;B 与元组长度固定的事实矛盾;C 说反了,内容不变才让哈希值稳定。D 区分引用与对象,才是准确理解。",
        "tag": "concept"
      },
      {
        "id": "02-01-04-o2",
        "q": "为什么元组能作为字典的键,而列表不能?",
        "options": [
          "元组内容不可变,哈希值在生命周期内稳定;列表内容可变,哈希随时失效",
          "元组的哈希值是随机分配的,天然唯一,列表没有哈希",
          "元组插入字典时会被复制成不可变快照,列表按引用保存",
          "元组长度比列表短,哈希表只接受短对象作为键"
        ],
        "answer": 0,
        "explain": "B 把哈希说成随机分配,实际由内容决定;C 编造了插入时复制快照的行为;D 用长度设限,与规则无关。A 抓住哈希稳定性这一真实条件。",
        "tag": "principle"
      },
      {
        "id": "02-01-04-o3",
        "q": "执行 d = {(1, [2]): 'x'} 会发生什么?",
        "options": [
          "正常创建,整个元组作为一个键",
          "抛 TypeError,因为元组内的列表不可哈希",
          "自动把内层列表转成元组,键变成 (1, (2,))",
          "创建成功,只是查找时永远返回 None"
        ],
        "answer": 1,
        "explain": "A 以为元组可哈希就够了,漏掉元素也要可哈希;C 编造了自动类型转换;D 描述了不存在的查找语义。计算元组哈希要对每个元素取哈希,列表在这一步失败,故 B 正确。",
        "tag": "pitfall"
      },
      {
        "id": "02-01-04-o4",
        "q": "下面代码输出什么?\nt = (1, [2])\na = t\nt[1].append(3)\nprint(a, len(t))",
        "options": [
          "(1, [2]) 2",
          "抛 TypeError,元组不可修改",
          "(1, [2, 3]) 2",
          "(1, [2, 3]) 3"
        ],
        "answer": 2,
        "explain": "A 以为 append 没有生效,忽略了内层列表被共享;B 把改内层对象误判为改元组槽位;D 以为元组长度会跟着变,长度只由槽位数量决定。修改发生在列表内部,a 与 t 指向同一个元组,故 C 正确。",
        "tag": "practice"
      },
      {
        "id": "02-01-04-o5",
        "q": "需要一个表示二维坐标的轻量值类型,既要能作为字典的键,又希望代码里用 x、y 读取字段。选哪种最合适?",
        "options": [
          "用 namedtuple 生成 Point 类型,字段可读且实例可哈希",
          "用普通 dict 存两个键 x 与 y,字段名清晰",
          "用 list 存两个数字,按下标访问最快",
          "用普通元组存两个数字,再在注释里说明哪个是 x"
        ],
        "answer": 0,
        "explain": "B 的字典不可哈希,当键会直接失败;C 的列表同样不可哈希,下标访问还丢掉了字段含义;D 虽然可哈希,但字段靠注释约定,容易对调。A 同时满足可哈希与可读字段名两个要求。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "02-01-04-s1",
        "task": "用 namedtuple 定义 Point,实现 manhattan(a, b) 求两点曼哈顿距离,以及 count_points 统计一组坐标的出现次数,并用断言证明 Point 实例能作为字典键。",
        "scaffold": "from collections import namedtuple\n\nPoint = namedtuple('Point', 'x y')\n\n\ndef manhattan(a, b):\n    # 横纵坐标差的绝对值之和\n    pass\n\n\ndef count_points(points):\n    pass\n\n\nprint(manhattan(Point(1, 2), Point(4, 6)))",
        "solution": "from collections import namedtuple\n\nPoint = namedtuple('Point', 'x y')\n\n\ndef manhattan(a, b):\n    return abs(a.x - b.x) + abs(a.y - b.y)\n\n\ndef count_points(points):\n    counts = {}\n    for p in points:\n        counts[p] = counts.get(p, 0) + 1\n    return counts\n\n\ndef demo():\n    a, b = Point(1, 2), Point(4, 6)\n    assert manhattan(a, b) == 7\n    assert a == (1, 2)\n    assert a._replace(x=5) == Point(5, 2)\n    counts = count_points([Point(0, 0), Point(0, 0), Point(1, 1)])\n    assert counts[Point(0, 0)] == 2\n    print(sorted(counts.items()))\n\n\ndemo()",
        "checks": [
          "能否说明 Point 是元组子类,因此能直接与 (x, y) 比较相等",
          "能否验证 Point 实例作为字典键时,相同坐标合并为同一个键",
          "能否解释 _replace 返回新实例而不是原地修改的原因",
          "能否确认 sorted 输出时 Point 之间按元组顺序比较"
        ],
        "hints": [
          "字段访问只是下标访问的语法糖,a.x 等价于 a[0]。",
          "计数可以直接复用字典的 get 累加,不需要额外的 Counter。",
          "想验证可哈希性,就用实例作键插入字典并读回。"
        ]
      }
    ]
  },
  "02-01-05": {
    "concept": {
      "oneLine": "绑定在原字典上的只读窗口,跟随字典变化而不是元素副本",
      "points": [
        "视图不复制数据,遍历时才去读字典,所以字典后续的增删会立刻反映到视图上。",
        "keys 与 items 是集合式视图,支持交并差;values 只可迭代,做集合运算会抛错。",
        "d1 | d2 生成新字典且右侧覆盖左侧,|= 就地更新,两者对操作数的影响不同。",
        "遍历字典时增删键会改变表大小,解释器在下一轮迭代抛 RuntimeError。"
      ],
      "terms": [
        {
          "name": "视图对象",
          "def": "绑定在原字典上的只读窗口,长度与内容随字典变化。"
        },
        {
          "name": "集合式视图",
          "def": "支持成员判断与集合运算的视图,如键视图与项视图。"
        },
        {
          "name": "合并运算符",
          "def": "3.9 引入的 | 与 |=,按右侧优先合并两个字典的键值。"
        },
        {
          "name": "迭代器失效",
          "def": "容器大小在遍历期间变化,导致迭代器被判定不能继续。"
        }
      ]
    },
    "principle": {
      "body": "d.keys() 返回的不是列表,而是视图对象:它只持有对原字典的引用与遍历位置,长度在调用 len 时才去问字典,成员判断直接走字典的哈希查找。因此 v = d.keys() 之后写 d['new'] = 1,len(v) 立刻加一,'new' in v 立刻为真,不需要重新取一次视图。实时意味着视图既不缓存内容,也不制造副本。\n\n三类视图能力不同。键视图与项视图的元素是键或键值对,键唯一,因此它们实现了集合协议,可以用 & | - ^ 求交并差,也能用 \u003c= 判断子集;值视图里允许重复值,不具备集合语义,只支持迭代、len 与 in,对它做集合运算会抛 TypeError。\n\n合并有两种语义。d1 | d2 返回新字典,先放入 d1 的条目再放入 d2 的条目,同名键被 d2 覆盖,两个操作数都不被修改;d1 |= d2 等价于对 d1 调用更新,就地写入并返回 None,原对象身份不变,已经持有 d1 引用的其它变量会看到这次变化。选哪种取决于是否需要保留旧字典:需要快照就用 |,要节省内存就用 update 或 |=。此外 update 的入参比 | 宽松,接受键值二元组构成的可迭代对象。\n\n失效边界可以用实验确认。其一,遍历字典的过程中新增或删除键,下一轮取元素时抛 RuntimeError: dictionary changed size during iteration,因为迭代器记录了版本标记,尺寸一变就作废。其二,只改已有键的值不改变尺寸,迭代继续,但可能读到新值,顺序不变而内容已变。其三,视图持有字典引用,只要视图存活字典就不会被回收,误以为视图是轻量快照会造成内存滞留。",
      "source": null,
      "pitfalls": [
        "遍历 items() 时删掉某个键,下一轮抛 RuntimeError: dictionary changed size during iteration。",
        "把 values() 当集合用,直接做 & 运算抛 TypeError,因为它不实现集合协议。",
        "以为 d1 | d2 会修改 d1,实际返回的是新字典,d1 原封不动。",
        "缓存 keys() 结果当快照使用,后续增删让长度变化,统计结果与预期不符。"
      ]
    },
    "objective": [
      {
        "id": "02-01-05-o1",
        "q": "d.keys() 返回的是什么?",
        "options": [
          "绑定在 d 上的动态视图,内容随 d 变化",
          "一个包含全部键的新列表副本",
          "一个只读元组,创建时就把键固定下来",
          "一个迭代器,取完一次就耗尽"
        ],
        "answer": 0,
        "explain": "B 把视图当副本,后续增删不会同步;C 把视图当冻结元组,长度其实随字典变;D 混淆了视图与迭代器,视图可以反复遍历。A 点明绑定与动态这两个特征。",
        "tag": "concept"
      },
      {
        "id": "02-01-05-o2",
        "q": "为什么 keys() 与 items() 能做集合运算,values() 却不能?",
        "options": [
          "因为 values 的元素是弱引用,无法比较相等",
          "因为 values 返回的是列表,列表不支持集合运算符",
          "键唯一,键视图与项视图满足集合协议;值可重复,没有集合语义",
          "因为 values 的哈希计算被禁用,只能逐个遍历"
        ],
        "answer": 2,
        "explain": "A 编造了弱引用,值就是普通的对象引用;B 说错了返回类型,values 也是视图;D 把缺少集合协议归因于哈希被禁用。C 从键唯一这一数据约束解释协议差异。",
        "tag": "principle"
      },
      {
        "id": "02-01-05-o3",
        "q": "下面这段遍历写法错在哪?\nfor k, v in d.items():\n    if v == 0:\n        del d[k]",
        "options": [
          "items() 不支持同时拆包两个值,应改用 keys",
          "遍历期间删除键会改变字典大小,下一轮抛 RuntimeError",
          "del 不能作用于字典,应改用 remove 方法",
          "写法完全正确,被删除的项会被安全跳过"
        ],
        "answer": 1,
        "explain": "A 把拆包当成错误,items 本就产出键值二元组;C 编造了 remove 方法,字典没有它;D 忽略了迭代器的尺寸校验。删除键改变表大小,迭代器下一轮即判定失效,故 B 正确。",
        "tag": "pitfall"
      },
      {
        "id": "02-01-05-o4",
        "q": "下面代码输出什么?\na = {'x': 1, 'y': 2}\nb = {'y': 9, 'z': 3}\nc = a | b\na |= b\nprint(c, a['y'], len(c))",
        "options": [
          "{'x': 1, 'y': 2, 'z': 3} 2 3",
          "{'x': 1, 'y': 9} 9 2",
          "{'y': 9, 'z': 3} 9 2",
          "{'x': 1, 'y': 9, 'z': 3} 9 3"
        ],
        "answer": 3,
        "explain": "A 以为右侧不覆盖左侧,保留了旧值 2;B 漏掉了只存在于右侧的 z;C 漏掉了只存在于左侧的 x。合并时先放左侧再放右侧,同名键取右侧值,c 是独立新字典,故 D 正确。",
        "tag": "practice"
      },
      {
        "id": "02-01-05-o5",
        "q": "要把一份全局配置与用户覆盖配置合并成新字典,同时保证全局配置对象不被污染。选哪种做法?",
        "options": [
          "对 global_cfg 调用 update(user_cfg),再继续使用它",
          "用 chain 把两个字典串起来,取值时再逐层查找",
          "用 global_cfg | user_cfg 得到新字典,原对象保持不变",
          "写 copy = global_cfg 后对 copy 调用 update,把 copy 作为结果"
        ],
        "answer": 2,
        "explain": "A 就地修改全局配置,污染后续所有使用者;B 得到的是惰性串联视图,不是独立字典;D 里 copy 只是另一个名字,update 改的仍是同一个对象。C 用合并运算符直接产出新字典。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "02-01-05-s1",
        "task": "实现 merge_configs(*configs):按参数顺序合并多份字典并返回新字典,任何入参都不被修改;再实现 changed_keys(before, after) 用键视图差集列出新增的键。",
        "scaffold": "def merge_configs(*configs):\n    # 依次把每份配置合并进结果\n    pass\n\n\ndef changed_keys(before, after):\n    pass\n\n\nprint(merge_configs({'a': 1}, {'b': 2}))",
        "solution": "def merge_configs(*configs):\n    merged = {}\n    for cfg in configs:\n        merged |= dict(cfg)\n    return merged\n\n\ndef changed_keys(before, after):\n    return sorted(after.keys() - before.keys())\n\n\ndef demo():\n    base = {'host': 'localhost', 'port': 80}\n    override = {'port': 8080, 'debug': True}\n    merged = merge_configs(base, override)\n    assert merged == {'host': 'localhost', 'port': 8080, 'debug': True}\n    assert base == {'host': 'localhost', 'port': 80}\n    assert changed_keys(base, merged) == ['debug']\n    view = merged.keys()\n    merged['timeout'] = 30\n    assert 'timeout' in view\n    print(merged)\n\n\ndemo()",
        "checks": [
          "能否验证调用后原始字典 base 内容完全未变",
          "能否说明 |= 就地更新而 | 返回新对象的使用区别",
          "能否解释键视图差集的实时性,以及为什么保存视图后仍能看到新增键",
          "能否确认同名键被后面的配置覆盖"
        ],
        "hints": [
          "每份配置先复制成 dict 再合并,避免把外部对象直接挂在结果上。",
          "键视图支持集合运算,差集就能拿到新增的键。",
          "想要保留旧字典时不能用 |=,它改的是原对象。"
        ]
      }
    ]
  },
  "02-01-06": {
    "concept": {
      "oneLine": "由定长块链接而成的双端队列,首尾进出都是常数代价",
      "points": [
        "deque 的 append 与 popleft 只改首尾块的状态,与队列里已有多少元素无关。",
        "list.pop(0) 必须前移其后全部指针,代价随长度增长,不适合当队列使用。",
        "deque(maxlen=n) 满员后继续 append 会自动从另一端丢弃最旧元素,不抛异常。",
        "deque 支持两端进出与旋转,但按下标随机访问是线性代价,而且不支持切片。"
      ],
      "terms": [
        {
          "name": "双端队列",
          "def": "首尾两端都能以常数代价插入与删除的序列结构。"
        },
        {
          "name": "容量上限",
          "def": "构造时指定的 maxlen,到达上限后写入会自动挤出另一端元素。"
        },
        {
          "name": "分块存储",
          "def": "元素按定长块组织并由块索引链接,避免整块内存搬移。"
        },
        {
          "name": "旋转",
          "def": "rotate 把元素整体左右移动若干位,越界的元素从另一端绕回。"
        }
      ]
    },
    "principle": {
      "body": "deque 由若干定长块加一张块索引组成,块与块之间双向链接:头部块与尾部块的位置单独记录,append 只往尾块的下一个空位写,写满就挂一个新块;popleft 只把头部块的元素数减一,块空了就把头指针移到下一块。两条操作都只碰首尾这一小块状态,所以代价与队列中已有元素的数量无关。\n\n这正是它替代列表做队列的原因。list 底层是一整块连续指针数组,pop(0) 之后必须把下标 1 到末尾的指针全部向前挪一格,代价与长度线性相关;在循环里反复 pop(0),总代价随处理量平方增长,十万级数据就能看出明显卡顿。deque 把这一步变成改指针,总代价回到线性。判断标准:头部增删并顺序消费用 deque,随机读写与切片用 list。\n\nmaxlen 把 deque 变成环形缓冲:长度到达上限后,append 先丢弃头部最旧元素再写入新元素,appendleft 则相反地丢弃尾部元素。写入永远成功,不抛异常,也不扩容,代价是静默丢弃:忘记记录丢弃事件,日志场景会悄悄丢数据。\n\n边界要记清两条。一,deque 支持下标访问 d[i],但实现要沿块索引走到第 i 个元素,越靠近中间代价越高,所以遍历要用 for 而不是 for i in range(len(d))。二,deque 不支持切片,取 d[1:3] 抛 TypeError,需要切片就先转成 list。\n\n可验证结论:在百万次进出队的循环里比较 list.pop(0) 与 popleft,耗时差距随规模放大;对 deque(maxlen=3) 连续 append 五个元素,最终只保留最后三个,len 始终为 3。",
      "source": null,
      "pitfalls": [
        "用 list.pop(0) 实现队列,数据量大时耗时随规模平方增长,表现为程序卡顿。",
        "以为 deque(maxlen=n) 满了会抛异常,实际是静默丢弃另一端的元素。",
        "对 deque 做切片操作,直接抛 TypeError,需要先转成列表再切。",
        "用 extendleft 期望按下标顺序把元素放在左侧,实际插入次序被反转。"
      ]
    },
    "objective": [
      {
        "id": "02-01-06-o1",
        "q": "deque 与 list 在存储结构上的关键差别是什么?",
        "options": [
          "deque 只能存可哈希元素,list 不限类型",
          "deque 用定长块加双向链接,list 用一整块连续指针数组",
          "deque 是集合的变体,插入时自动去重",
          "deque 容量固定,创建之后不能再增长"
        ],
        "answer": 1,
        "explain": "A 编造了哈希限制,两者都能装任意对象;C 把 deque 说成集合变体,它不去重;D 与容量可选的事实相反,不指定上限时它会增长。B 描述了块链接与连续数组的结构差异。",
        "tag": "concept"
      },
      {
        "id": "02-01-06-o2",
        "q": "为什么 deque.popleft() 是常数代价,而 list.pop(0) 是线性代价?",
        "options": [
          "deque 只改头块指针,list 要把后续所有指针整体前移一格",
          "deque 用哈希表定位元素,list 靠二分查找定位",
          "deque 删除时把元素标记为墓碑,list 立即释放内存",
          "deque 的容量更小,所以需要搬移的数据更少"
        ],
        "answer": 0,
        "explain": "B 把双端队列误当成哈希结构;C 描述的是哈希表的删除方式,与 deque 无关;D 用容量解释代价,忽略了是否发生搬移。A 指出是否整体前移,才是复杂度差异的来源。",
        "tag": "principle"
      },
      {
        "id": "02-01-06-o3",
        "q": "执行 d = deque(maxlen=3) 之后接着执行 d.extend([1, 2, 3, 4, 5]),d 变成什么?",
        "options": [
          "deque([1, 2, 3, 4, 5], maxlen=3),长度自动变成 5",
          "抛 IndexError,因为超出最大长度",
          "deque([1, 2, 3], maxlen=3),后两个元素被拒绝",
          "deque([3, 4, 5], maxlen=3),最旧的两个被挤出"
        ],
        "answer": 3,
        "explain": "A 以为上限会被突破,实际写入时仍强制维持;B 编造了越界异常,到达上限并不会报错;C 以为新元素被拒绝,实际是旧元素被丢弃。上限满后新元素一定写入,最旧的从另一端挤出,故 D 正确。",
        "tag": "pitfall"
      },
      {
        "id": "02-01-06-o4",
        "q": "下面代码输出什么?\nd = deque([9])\nd.appendleft(1)\nd.append(2)\nd.rotate(1)\nprint(list(d))",
        "options": [
          "[1, 9, 2]",
          "[2, 9, 1]",
          "[2, 1, 9]",
          "[9, 1, 2]"
        ],
        "answer": 2,
        "explain": "A 漏掉了旋转这一步;B 把旋转方向弄反,正数表示整体右移;D 把 appendleft 当成追加到尾部。三步之后为 1、9、2,右移一位让末尾的 2 绕到头部,得到 [2, 1, 9]。",
        "tag": "practice"
      },
      {
        "id": "02-01-06-o5",
        "q": "要持续记录最近 100 次请求的耗时供监控页面随时读取,并且内存占用必须恒定。选哪种结构?",
        "options": [
          "用 list.append 累积全部记录,读取时取末尾一百条",
          "用 set 收集耗时,读取时取最大的那些值",
          "用 dict 以请求序号为键保存,读取时取最后一百个键",
          "用 deque(maxlen=100),写入即自动淘汰最旧记录"
        ],
        "answer": 3,
        "explain": "A 的列表随请求数无限增长,内存不恒定;B 去重会丢掉重复耗时,顺序也不可靠;C 要自己维护序号并清理旧键,容易泄漏。D 用容量上限把内存和驱逐逻辑一起固定下来。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "02-01-06-s1",
        "task": "用 deque(maxlen=...) 实现一个固定容量的滑动窗口最大值追踪器:push 加入数值并返回当前窗口最大值,values 返回窗口内元素,窗口大小非法时抛 ValueError。",
        "scaffold": "from collections import deque\n\n\nclass WindowMax:\n    def __init__(self, size):\n        self.size = size\n        self.window = deque(maxlen=size)\n\n    def push(self, value):\n        pass\n\n    def values(self):\n        pass\n\n\nprint(WindowMax(3).push(5))",
        "solution": "from collections import deque\n\n\nclass WindowMax:\n    def __init__(self, size):\n        if size \u003c= 0:\n            raise ValueError('size must be positive')\n        self.size = size\n        self.window = deque(maxlen=size)\n\n    def push(self, value):\n        self.window.append(value)\n        return max(self.window)\n\n    def values(self):\n        return list(self.window)\n\n\ndef demo():\n    tracker = WindowMax(3)\n    assert tracker.push(5) == 5\n    assert tracker.push(2) == 5\n    assert tracker.push(7) == 7\n    assert tracker.push(1) == 7\n    assert tracker.values() == [2, 7, 1]\n    try:\n        WindowMax(0)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError('size = 0 应抛 ValueError')\n    print(tracker.values())\n\n\ndemo()",
        "checks": [
          "能否验证连续写入超过容量后,len 始终等于容量",
          "能否说明 maxlen 到达上限后挤出的是最旧元素而非拒绝新元素",
          "能否确认 values 返回的是列表快照,外部修改它不影响窗口",
          "能否解释为什么这里不用 list.pop(0) 维护窗口"
        ],
        "hints": [
          "容量交给 deque 的 maxlen,自己不要手写判满逻辑。",
          "push 返回当前窗口最大值,窗口随写入自动淘汰。",
          "对外暴露窗口内容时转成列表,避免调用方直接改内部结构。"
        ]
      }
    ]
  },
  "02-02-01": {
    "concept": {
      "oneLine": "用方括号或花括号把循环与映射压成一个表达式，直接产出容器",
      "points": [
        "列表推导式写成 [表达式 for 目标 in 可迭代对象 if 条件]，方括号固定产出 list。",
        "花括号里写 key: value 产出 dict，只写单值表达式则产出 set，两者靠冒号区分。",
        "推导式是表达式而非语句，可以出现在函数实参、返回值，甚至另一个推导式的循环头里。",
        "集合推导式按哈希去重且不保序，字典推导式遇到重复 key 时后写的覆盖先写的。"
      ],
      "terms": [
        {
          "name": "列表推导式",
          "def": "方括号包裹的生成式，按遍历顺序把每个变换结果追加进新列表。"
        },
        {
          "name": "字典推导式",
          "def": "花括号内写 key: value，用每轮产出的键值对构造新字典。"
        },
        {
          "name": "集合推导式",
          "def": "花括号内只写单值表达式，结果按哈希去重、不保留书写顺序。"
        }
      ]
    },
    "principle": {
      "body": "推导式在编译期被改写成一个独立函数：外层把可迭代对象作为实参传进去，函数内部承担循环与表达式求值，结果容器由语言在字节码层直接填充。列表推导追加元素走的是专用指令，而不是每轮调用一次 append 方法，省掉属性查找与函数调用的开销；字典与集合推导同样各有专用追加指令，这也是同规模下推导式比 for 加 append 快一截的原因。\n\n执行顺序遵循书写顺序：第一个 for 建立最外层循环，后面的 for 逐层内嵌，if 子句挂在它左侧那一层循环里，在进入表达式之前判断，为假就跳过当前项。所以 [f(x) for x in it if p(x)] 的语义等价于先筛再变换，而不是先变换再筛。\n\n设计动因是把构造容器的意图收进一个表达式：与先建空列表、再循环追加相比，容器生命周期、追加动作和过滤条件都在同一处声明，读者不必跨三行去拼装逻辑；同时它不污染外层作用域，循环变量不外泄。代价是推导式只能容纳表达式，无法写 break、continue 或 try，控制流一旦复杂就只能退回普通循环。\n\n失效边界有三处：字典推导遇到重复键时后者覆盖前者而不报错，需要唯一性校验就必须另写判断；集合推导按哈希去重且不保序，拿它当有序结果用会出错；推导式里调用带副作用的函数时，执行次数与顺序依赖遍历结构，这类代码应当改写成显式循环。可验证的结论：对同一数据分别用推导式和 for 加 append 构建列表，元素与顺序完全一致，用 dis 模块反汇编能看到推导式使用的是专用追加指令而非方法调用；把 key 改成重复值再跑字典推导，结果条目数会小于原始数据条数。",
      "source": null,
      "pitfalls": [
        "在推导式里调用写文件、改全局计数这类有副作用的函数，一旦遍历顺序或过滤条件理解错，数据被静默改写且难以定位。",
        "用嵌套过深的推导式替代三段清晰的循环，半年后没人能从一行里读出各层的维度含义，改需求时只能整行重写。",
        "字典推导里 key 重复时以为会报错，实际后出现的条目安静覆盖前面的条目，得到的条目数比输入条数少。"
      ]
    },
    "objective": [
      {
        "id": "02-02-01-o1",
        "q": "以下哪一项正确描述了三种推导式各自的产出类型？",
        "options": [
          "方括号产出 tuple，花括号产出 list 或 set",
          "方括号产出 list，花括号写 key: value 产出 dict，只写单值则产出 set",
          "三种推导式都返回迭代器，取用时才构造容器",
          "花括号无论怎么写都产出 dict，集合只能靠 set() 转换"
        ],
        "answer": 1,
        "explain": "A 把方括号的结果说成 tuple，实际 tuple 根本没有推导式语法；C 混淆了推导式与生成器表达式，推导式返回的是已经装满的容器；D 忽略了花括号里只有单值表达式时构造的是 set。B 与语法结构一致：方括号固定 list，花括号按有没有冒号区分 dict 与 set。",
        "tag": "concept"
      },
      {
        "id": "02-02-01-o2",
        "q": "列表推导式在 CPython 里被编译成隐式函数，其循环体追加元素时使用哪种方式？",
        "options": [
          "每轮调用一次内置 append，做一次属性查找",
          "先把元素存进临时 tuple，结束后一次性转成 list",
          "使用专用的字节码指令把元素直接推入正在构建的列表",
          "调用 list.extend 把整个可迭代对象展开后去重"
        ],
        "answer": 2,
        "explain": "A 描述的属性查找开销正是推导式要省掉的东西，普通循环才逐次分派方法；B 的临时 tuple 不存在，元素是边算边追加的；D 把 extend 与去重混在一起，去重是集合的语义。C 与编译产物一致：推导式有专用追加指令直接操作正在构建的容器。",
        "tag": "principle"
      },
      {
        "id": "02-02-01-o3",
        "q": "执行 {k: len(k) for k in ['ab', 'ab', 'c']} 这段代码会发生什么？",
        "options": [
          "抛出 KeyError，字典不允许写入已经存在的键",
          "得到三个条目，顺序由字符串哈希值决定",
          "得到三个条目，重复的键会各自保留一份",
          "得到两个条目，重复键按书写顺序被后者覆盖"
        ],
        "answer": 3,
        "explain": "A 把字典的覆盖语义误当成唯一性约束，重复赋值只覆盖不报错；B 把顺序归因于哈希，实际字典按首次插入的位置保序；C 认为重复键会共存，而一个键只能对应一个值。D 正确：后写入的值覆盖先前值，位置仍留在首次插入处，因此条目数从三降到二。",
        "tag": "pitfall"
      },
      {
        "id": "02-02-01-o4",
        "q": "data = [1, 2, 3, 4]，执行 result = [x * 2 for x in data if x % 2 == 0] 之后，data 与 result 分别是什么？",
        "options": [
          "data 仍是 [1, 2, 3, 4]，result 是 [4, 8]",
          "data 与 result 都是 [4, 8]，推导式原地改写",
          "data 变成 [4, 8]，result 也是 [4, 8]",
          "data 未变，result 是 [1, 4, 9, 16]"
        ],
        "answer": 0,
        "explain": "B 与 C 都以为推导式会原地修改，实际它新建容器，原列表保持四个元素；D 把 if 过滤误读成对全部元素做平方，忽略了条件先剔除奇数。A 同时说对两件事：过滤偶数再乘二得到 [4, 8]，且 data 完全不受影响。",
        "tag": "practice"
      },
      {
        "id": "02-02-01-o5",
        "q": "需要边读取上百万元素边做变换并写出结果，内存只够容纳几千条，应该选哪种写法？",
        "options": [
          "列表推导式，一次性构建完整结果再写出",
          "for 循环里逐个 append 到列表，循环结束后写出",
          "生成器表达式，逐条消费并立即写出",
          "字典推导式，用元素本身作键去重后再写出"
        ],
        "answer": 2,
        "explain": "A 与 B 的终态都是把全部结果留在内存里，百万级元素会直接把内存压满；D 引入去重语义，改变了数据条数，与写出全部结果的要求不符。C 保持惰性，任何时刻只持有当前一条，占用与元素总量无关。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "02-02-01-s1",
        "task": "给定一份销售记录（城市、品类、金额），用列表、字典、集合三种推导式分别产出：金额达到阈值的记录、按城市聚合的总金额、出现过的品类集合，并打印三份结果。",
        "scaffold": "RECORDS = [\n    ('北京', '图书', 120),\n    ('上海', '数码', 800),\n]\n\n\ndef big_deals(records, threshold=100):\n    # 在这里用列表推导式补全\n    pass\n\n\ndef total_by_city(records):\n    # 在这里用字典推导式补全\n    pass\n\n\ndef categories(records):\n    # 在这里用集合推导式补全\n    pass",
        "solution": "'''用三种推导式整理一份销售记录。'''\n\nRECORDS = [\n    ('北京', '图书', 120),\n    ('上海', '数码', 800),\n    ('北京', '数码', 450),\n    ('广州', '图书', 90),\n    ('上海', '图书', 260),\n    ('北京', '图书', 75),\n]\n\nTHRESHOLD = 100\n\n\ndef big_deals(records, threshold=THRESHOLD):\n    '''返回金额达到阈值的记录，条数只减不增。'''\n    return [rec for rec in records if rec[2] >= threshold]\n\n\ndef total_by_city(records):\n    '''先取城市集合，再用字典推导式给每个城市求和。'''\n    cities = {rec[0] for rec in records}\n    return {city: sum(rec[2] for rec in records if rec[0] == city) for city in cities}\n\n\ndef categories(records):\n    '''品类集合天然去重，不需要额外的判断。'''\n    return {rec[1] for rec in records}\n\n\ndef main():\n    print('大额记录:', big_deals(RECORDS))\n    print('按城市汇总:', total_by_city(RECORDS))\n    print('品类集合:', sorted(categories(RECORDS)))\n\n\nif __name__ == '__main__':\n    main()\n",
        "checks": [
          "能否说出三份结果的容器类型，并指认代码里对应的那一行",
          "能否验证大额记录条数少于原始记录数，且原列表没有被修改",
          "能否解释按城市聚合时为什么要先取出城市集合再求和",
          "能否说明品类集合为什么不需要再调用去重操作"
        ],
        "hints": [
          "先把三个函数各写一句注释：输入是什么、要产出哪种容器，再动代码。",
          "聚合时先确定唯一键的集合，再对每个键求和，能避免同一城市被重复写入。",
          "结果顺序会影响打印，集合与字典的键用 sorted 固定下来更便于核对。"
        ]
      }
    ]
  },
  "02-02-02": {
    "concept": {
      "oneLine": "圆括号写的同款遍历，按需吐出一个元素，不预先占用整块内存",
      "points": [
        "(表达式 for 目标 in 可迭代对象 if 条件) 返回生成器对象，函数体在第一次取元素时才开始执行。",
        "生成器只能被完整遍历一次，第二次遍历拿到空序列，因为它已经停在末尾。",
        "把它直接交给 sum、max、any 这类只扫一遍的消费者最省，交给需要多轮遍历的代码就会出错。",
        "元素在需要时才计算，表达式里的副作用时机被推迟到取值那一刻，源数据此时的状态决定结果。"
      ],
      "terms": [
        {
          "name": "生成器表达式",
          "def": "圆括号形式的推导结构，返回生成器对象而不构造容器。"
        },
        {
          "name": "惰性求值",
          "def": "表达式不在书写处执行，等到真正需要结果时才推进计算。"
        },
        {
          "name": "一次性迭代器",
          "def": "内部保存遍历位置的对象，走完即耗尽，无法复位重来。"
        }
      ]
    },
    "principle": {
      "body": "生成器表达式被编译成一个带 yield 的隐式函数，调用它并不执行函数体，只是立刻返回一个生成器对象，帧在挂起状态等待第一次取值。每次 next 推进到下一个 yield，局部变量与指令指针留在帧里。取完最后一个元素后再调用 next，帧已经结束，直接抛出 StopIteration，for 循环正是靠捕获它来判断结束。\n\n内存恒定的原因是元素不落地：任何时刻，生成器只持有当前元素和它的局部状态，完整容器从未存在。用 sys.getsizeof 对比可见差距：十万条字符串的列表占几百 KB 指针数组，生成器对象始终两百字节上下，与元素总量无关。\n\n设计动因是让逐条处理成为默认可行的选项。列表推导要求结果全部同时在内存里，处理超过内存的数据流就只能改写成手写循环；生成器表达式把生产者与消费者解耦，sum、max、any 这类只扫一遍的消费者可以直接接上去，任意长的输入都只占常量内存。代价是牺牲可重复遍历与随机访问：len、按下标取值、第二次完整遍历全部不可用。\n\n失效边界要分清两类：需要多轮遍历时，要么转成列表，要么用 itertools.tee 复制出多条流，后者是用缓冲换遍历次数，缓冲随消费者进度差增长；需要长度或索引时，生成器不提供这些方法，调用直接抛 TypeError。隐蔽边界是求值时机被推迟：函数调用直到取值那刻才发生，源数据期间被改，产出就与预期不同。可验证的结论：同一生成器对象连续两次 list()，第二次必然为空列表；把生成器传给 len 会抛 TypeError；用 tracemalloc 记录处理大文件前后的峰值内存，生成器版本不随行数增长。",
      "source": null,
      "pitfalls": [
        "把生成器赋给变量后反复传给需要多轮遍历的函数，第二轮拿到空结果，聚合值静默变成零却没有任何报错。",
        "调试时随手写 print(list(gen)) 观察一眼，生产代码里的数据流就此被吃掉，后续逻辑全部走空分支。",
        "对生成器调用 len 或下标访问，直接抛 TypeError，因为它既不是序列也不提供长度协议。"
      ]
    },
    "objective": [
      {
        "id": "02-02-02-o1",
        "q": "生成器表达式与列表推导式在何时计算元素这件事上的根本差别是什么？",
        "options": [
          "前者在每次取值时才计算下一个元素，后者在构造时就算完全部元素",
          "前者在构造时计算但结果写入磁盘，后者全部留在内存",
          "两者都在构造时计算，只是前者因为迭代协议而延后返回",
          "前者在取值时才计算，后者同样是惰性的，只是返回类型不同"
        ],
        "answer": 0,
        "explain": "B 把内存差异说成落盘，生成器不写任何文件；C 与 D 都坚持两者同时机，把返回类型差异当成了求值时机差异。A 指出的才是本质：生成器在 next 时推进一格，列表推导在表达式求值那一刻就已经把全部元素算完了。",
        "tag": "concept"
      },
      {
        "id": "02-02-02-o2",
        "q": "生成器耗尽之后再调用一次 next()，CPython 的行为是什么？",
        "options": [
          "返回最后一个元素，形成循环产出",
          "返回 None，并用警告提示已经耗尽",
          "重置到起点，从头再产出一遍",
          "立刻抛出 StopIteration，循环体不再执行"
        ],
        "answer": 3,
        "explain": "A 把生成器当循环队列，实际不会回绕；B 把耗尽当成普通空值返回，而 for 依赖的正是 StopIteration 这个异常；C 误以为会自动复位，生成器没有回到起点的操作。D 正确：帧已结束，之后每次 next 都在入口处直接抛 StopIteration。",
        "tag": "principle"
      },
      {
        "id": "02-02-02-o3",
        "q": "有人写 lines = (line.strip() for line in open('data.txt'))，随后两次用 for 循环统计，第二次统计得到 0 条，根源是什么？",
        "options": [
          "open 返回的文件句柄在第一次循环结束后被关闭",
          "生成器对象只能被遍历一次，第一次循环已把它推进到末尾",
          "strip 改变了生成器的内部结构，导致第二遍无法读取",
          "文件内容被第一次循环删除，第二次自然读不到数据"
        ],
        "answer": 1,
        "explain": "A 把迭代耗尽误判成文件关闭，两次循环用的是同一个句柄；C 把无副作用的 strip 说成会改写结构；D 混淆了读取与删除，读文件不会删掉数据。B 命中根因：生成器是一次性迭代器，耗尽后恒定为空。",
        "tag": "pitfall"
      },
      {
        "id": "02-02-02-o4",
        "q": "gen = (x * x for x in range(4))，先执行 first = next(gen)，再执行 rest = list(gen)，first 与 rest 分别是什么？",
        "options": [
          "first 是 0，rest 是 [1, 4, 9]",
          "first 是 0，rest 是 [0, 1, 4, 9]",
          "first 是 1，rest 是 [4, 9]",
          "first 是 0，rest 是 []，因为 next 已耗尽生成器"
        ],
        "answer": 0,
        "explain": "B 忽略了 next 已经消费掉第一个元素，剩余项不会包含零的平方；C 把起始值当成 1，range(4) 从 0 开始；D 夸大了消耗程度，next 只取一个元素，其余三个仍在。A 正确：0 被单独取出，剩下 1、4、9 组成列表。",
        "tag": "practice"
      },
      {
        "id": "02-02-02-o5",
        "q": "需要统计一个 20 GB 日志文件的行数并累加某字段，可用内存只有 2 GB，应该怎么选？",
        "options": [
          "用列表推导式把所有行读进列表再统计",
          "用生成器表达式读入后转成 list，再统计",
          "直接用生成器表达式逐行喂给 sum，全程不保留整行集合",
          "用集合推导式去重后再统计，减少重复计算"
        ],
        "answer": 2,
        "explain": "A 与 B 的终态都是构造完整列表，20 GB 会直接耗尽内存，B 只是多绕一步；D 引入去重语义，行数与累加值都会被改错。C 保持单遍惰性消费，任意时刻只持有一行，峰值内存与文件大小无关。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "02-02-02-s1",
        "task": "写两个统计函数：一个用三条生成器表达式分别求非空行数、最长行长度、总字符数；另一个只遍历一次就同时算出这三个指标。再用 sys.getsizeof 对比整列表与生成器对象本身的字节数。",
        "scaffold": "import sys\n\nLINES = ['第一行', '', '   ', '第二行', '第三行', '']\n\n\ndef non_empty(lines):\n    # 返回一个只吐非空行的生成器\n    pass\n\n\ndef stats_over_list(lines):\n    # 三条生成器管道各算一个指标\n    pass\n\n\ndef stats_streaming(lines):\n    # 源只能遍历一次时，单遍累积\n    pass",
        "solution": "'''用生成器表达式做单遍流式统计。'''\n\nimport sys\n\nLINES = ['第一行', '', '   ', '第二行', '第三行', '']\n\n\ndef non_empty(lines):\n    '''逐行去掉首尾空白并跳过空行，返回生成器。'''\n    return (line.strip() for line in lines if line.strip())\n\n\ndef stats_over_list(lines):\n    '''源可重复遍历时，三个指标各建一条生成器管道。'''\n    return {\n        'count': sum(1 for _ in non_empty(lines)),\n        'longest': max((len(s) for s in non_empty(lines)), default=0),\n        'chars': sum(len(s) for s in non_empty(lines)),\n    }\n\n\ndef stats_streaming(lines):\n    '''源只能遍历一次时，单遍推进并就地累积。'''\n    count = 0\n    longest = 0\n    chars = 0\n    for raw in lines:\n        text = raw.strip()\n        if not text:\n            continue\n        count += 1\n        chars += len(text)\n        if len(text) > longest:\n            longest = len(text)\n    return {'count': count, 'longest': longest, 'chars': chars}\n\n\ndef memory_report(size=100000):\n    '''对比整列表与生成器对象本身的占用。'''\n    rows = ['row-%d' % i for i in range(size)]\n    lazy = (row for row in rows)\n    return sys.getsizeof(rows), sys.getsizeof(lazy)\n\n\ndef main():\n    print('列表源:', stats_over_list(LINES))\n    print('一次性源:', stats_streaming(iter(LINES)))\n    list_bytes, gen_bytes = memory_report()\n    print('列表对象字节:', list_bytes, '生成器对象字节:', gen_bytes)\n    gen = non_empty(LINES)\n    print('第一次取值:', list(gen))\n    print('第二次取值:', list(gen))\n\n\nif __name__ == '__main__':\n    main()\n",
        "checks": [
          "能否说明为什么 stats_over_list 要求源可重复遍历，而 stats_streaming 不需要",
          "能否验证两个函数的三个指标完全一致",
          "能否观察到最后一次打印是空列表，并解释原因",
          "能否说出列表对象与生成器对象的字节数差了几个数量级"
        ],
        "hints": [
          "先想清楚每个指标需要扫几遍数据，再决定用几条生成器管道。",
          "单遍版本要在循环里同时更新三个累加变量，注意最大值要用当前长度比较。",
          "对照实验的关键是同一个生成器对象连续消费两次，观察第二次的结果。"
        ]
      }
    ]
  },
  "02-02-03": {
    "concept": {
      "oneLine": "多个 for 从左往右依次展开，左边是最外层循环，顺序决定结果形状",
      "points": [
        "[f(a, b) for a in A for b in B] 等价于外层跑 a、内层跑 b 的双层循环，a 变化最慢。",
        "把两个 for 的位置对调，元素个数不变，但排列顺序整体改变，依赖顺序的代码会错位。",
        "if 子句只作用于它左侧已经绑定过的名字，引用右侧才出现的变量在编译期就报 NameError。",
        "多个 if 之间是逻辑与，可以合并成一个条件；多个 for 之间是笛卡尔积，不能合并。"
      ],
      "terms": [
        {
          "name": "笛卡尔积",
          "def": "两个集合两两配对得到的全部组合，条数为两者大小之积。"
        },
        {
          "name": "子句顺序",
          "def": "推导式里 for 与 if 的书写次序，决定嵌套层级与过滤生效的位置。"
        },
        {
          "name": "过滤子句",
          "def": "跟在 for 后面、不带 else 的 if，条件为假时丢弃当前元素。"
        }
      ]
    },
    "principle": {
      "body": "多个 for 子句的展开规则由语法位置决定，不由数据决定：写在最左边的 for 是最外层循环，它每前进一步，右边的 for 才完整跑一轮。编译器按这个顺序逐层内嵌，最终执行顺序与把推导式改写成缩进循环完全一致。因此 [(a, b) for a in A for b in B] 的产出条数是两个集合大小的乘积，排列顺序是先固定 a，再穷举 b。\n\n把两个 for 对调，条数不变而顺序整体改变，效果相当于把二维结果转置。这个差别在数据量上完全看不出来，只有按下标取值或按首元素分组时才会暴露：外层等于分组维度时，同一组的元素天然相邻；外层被换成另一维，同组元素就被打散到整个序列里。\n\nif 子句绑定在它左边的循环层上，只作用于该层已经绑定的名字。多条 for 与多条 if 可以任意穿插，只要每个 if 引用的变量在它左侧已经出现过，否则编译期就抛 NameError。过滤子句之间是逻辑与的关系，可以合并成一个条件；for 子句之间是笛卡尔积，不能合并。这个不对称是设计上的取舍：过滤只会减少元素，合并安全；两个独立维度的遍历无法压成一维。\n\n失效边界集中在可读性与规模：三层以上嵌套、每层再挂条件时，书写顺序与缩进顺序的对应关系只能靠数 for 的个数来还原，改动需求极易错层；笛卡尔积的条数随层数指数增长，两个千级列表就会产生百万级元素，此时应改用生成器表达式或提前过滤。可验证的结论：对长度分别为 m、n 的序列做双层推导，产出条数恒为 m 乘以 n；打印首个元素可见外层变量在前、内层变量在后；对调两层后首个元素的内外分量互换，而把两个结果都转成集合则相等。",
      "source": null,
      "pitfalls": [
        "把两个 for 的顺序写反，产出条数一致却整体转置，下游按下标取值的逻辑全部错位且不报错。",
        "在推导式里写 break 或 continue，直接 SyntaxError，跳过元素这件事只能靠 if 子句表达。",
        "三层嵌套加两个条件挤在一行里，层与层的对应关系只能靠数 for 的个数推断，改需求时极易写错层。"
      ]
    },
    "objective": [
      {
        "id": "02-02-03-o1",
        "q": "[(a, b) for a in [1, 2] for b in 'xy'] 的产出顺序由什么决定？",
        "options": [
          "由 b 的取值决定，因为 b 在内层变化更快",
          "由两个可迭代对象的长度决定，较短的那个放在外层",
          "由 for 的书写顺序决定，先写的 a 是最外层，变化最慢",
          "由解释器实现决定，不同实现可能给出不同顺序"
        ],
        "answer": 2,
        "explain": "A 看到了内层变化更快这个现象，却把它当成原因，因果方向反了；B 把长度与嵌套层级挂钩，语法里没有这条规则；D 低估了语言规范，顺序是确定的。C 指出书写顺序即嵌套层级：a 固定后 b 才遍历完，所以 a 变化最慢。",
        "tag": "concept"
      },
      {
        "id": "02-02-03-o2",
        "q": "[x for x in range(3) if x for y in range(2) if y] 中第二个 if y 在什么时候求值？",
        "options": [
          "在 x 循环开始前求值一次，作为整条推导式的前置开关",
          "在 y 循环的每一轮、计算表达式之前求值，为假就跳过本次",
          "在表达式算出结果之后再求值，用来过滤已经产出的结果",
          "在整条推导式结束后统一求值，用于收尾清理"
        ],
        "answer": 1,
        "explain": "A 把过滤子句当成全局开关，实际它只绑定在所在的循环层；C 把过滤放到结果之后，条件为假时元素根本不会产生，谈不上过滤输出；D 编造了一个收尾阶段，推导式没有这种阶段。B 与编译结果一致：条件挂在对应循环层内、表达式求值之前。",
        "tag": "principle"
      },
      {
        "id": "02-02-03-o3",
        "q": "pairs = [(i, j) for j in range(2) for i in range(2)] 与 [(i, j) for i in range(2) for j in range(2)] 的关系是什么？",
        "options": [
          "前者报错，后者正常，因为内层变量不能先出现",
          "两者产出完全相同，因为 i 与 j 都取自同一个 range",
          "前者比后者多出两项，重复遍历导致膨胀",
          "两者元素相同但顺序不同，相当于换了哪个分量先变化"
        ],
        "answer": 3,
        "explain": "A 误判为语法错误，任何名字都能作为任一层的循环目标；B 忽略了顺序差异，(0, 0) 之后接的是 (1, 0) 还是 (0, 1) 并不相同；C 说数量不同，实际都是四项。D 正确：条数一致，只是外层换成 j 后排列整体改变。",
        "tag": "pitfall"
      },
      {
        "id": "02-02-03-o4",
        "q": "执行 [[x * y for y in range(3)] for x in range(1, 3)]，结果是什么？",
        "options": [
          "[0, 1, 2, 0, 2, 4]，六个数被压平成一个列表",
          "[[0, 1, 2], [0, 2, 4]]，内层列表分别对应 x 等于 1 与 x 等于 2",
          "[[0, 0], [1, 2], [2, 4]]，外层维度变成了 y",
          "[[1, 2, 3], [2, 4, 6]]，乘法从 1 开始逐项递增"
        ],
        "answer": 1,
        "explain": "A 把两层结构压平了，外层推导式的表达式本身就是一个列表，不会被展平；C 把内外层对调，range(1, 3) 里的 x 才是外层；D 让 y 从 1 起算，而 range(3) 是 0、1、2。B 对应 x 等于 1 与 2 两组结果。",
        "tag": "practice"
      },
      {
        "id": "02-02-03-o5",
        "q": "要生成包含全部城市与月份组合的列表，供后续按城市分组统计，最合适的写法是？",
        "options": [
          "外层写城市、内层写月份的双层推导式，结果天然按城市聚在一起",
          "外层写月份、内层写城市，再用 sorted 整体重排一遍",
          "用字典推导式以城市为键，值是该城市的月份列表",
          "用生成器表达式按月份展开后交给 set 去重"
        ],
        "answer": 0,
        "explain": "B 先产生错序再排序，多出一趟不必要的开销，而且排序键还得额外指定；C 虽然也按城市聚合，但产出结构变成字典，与要列表的验收不一致；D 用 set 会丢掉组合的重复计数。A 让外层等于分组维度，产出顺序直接可用。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "02-02-03-s1",
        "task": "用双层推导式生成城市与月份的全部组合，并写函数验证外层顺序是否让同城组合保持连续；再写一个对调顺序的版本做对比，最后加一层月份过滤看条数变化。",
        "scaffold": "CITIES = ['北京', '上海', '广州']\nMONTHS = [1, 2, 3]\n\n\ndef pairs_by_city(cities, months):\n    # 外层城市、内层月份\n    pass\n\n\ndef pairs_by_month(cities, months):\n    # 把两层对调\n    pass\n\n\ndef is_grouped(pairs):\n    # 判断第一个分量是否只占连续的一段\n    pass",
        "solution": "'''双层推导式的嵌套顺序与过滤。'''\n\nCITIES = ['北京', '上海', '广州']\nMONTHS = [1, 2, 3]\n\n\ndef pairs_by_city(cities, months):\n    '''外层城市、内层月份，结果按城市聚在一起。'''\n    return [(city, month) for city in cities for month in months]\n\n\ndef pairs_by_month(cities, months):\n    '''外层月份、内层城市，条数相同但顺序整体改变。'''\n    return [(city, month) for month in months for city in cities]\n\n\ndef group_by_first(pairs):\n    '''按第一个分量收集，观察同组是否相邻。'''\n    groups = {}\n    for key, value in pairs:\n        groups.setdefault(key, []).append(value)\n    return groups\n\n\ndef is_grouped(pairs):\n    '''判断第一个分量是否只占据连续的一段。'''\n    seen = []\n    for key, _ in pairs:\n        if not seen or seen[-1] != key:\n            if key in seen:\n                return False\n            seen.append(key)\n    return True\n\n\ndef filtered(cities, months, min_month=2):\n    '''只保留月份达到阈值的组合。'''\n    return [(city, month) for city in cities for month in months if month >= min_month]\n\n\ndef main():\n    by_city = pairs_by_city(CITIES, MONTHS)\n    by_month = pairs_by_month(CITIES, MONTHS)\n    print('按城市展开:', by_city)\n    print('按月份展开:', by_month)\n    print('条数相同:', len(by_city) == len(by_month))\n    print('分组连续:', is_grouped(by_city), is_grouped(by_month))\n    print('分组结果:', group_by_first(by_city))\n    print('过滤后:', filtered(CITIES, MONTHS))\n\n\nif __name__ == '__main__':\n    main()\n",
        "checks": [
          "能否说出两个版本条数相同而顺序不同的原因",
          "能否验证按城市展开时同城组合全部相邻，对调版本则被打散",
          "能否解释过滤后条数为什么正好少了三分之一",
          "能否指出 is_grouped 里 seen 列表的作用"
        ],
        "hints": [
          "先在纸上写出前四个元素，顺序差异会立刻显现。",
          "判断分组是否连续，只需要记住上一个出现的键和已经见过的键集合。",
          "过滤条件写在最右侧的 for 之后，它对外层与内层都可见。"
        ]
      }
    ]
  },
  "02-02-04": {
    "concept": {
      "oneLine": "在表达式内部完成绑定并顺手返回该值，避免同一计算写两遍",
      "points": [
        "name := value 是表达式，它既把值绑定给 name，又把这个值返回给外层使用。",
        "典型用法是 while (chunk := f.read(n)): 和 [y for x in data if (y := f(x)) > 0]，一次计算两处用。",
        "它不能单独成句，必须嵌在更大的表达式里；绑定目标也只能是纯名字，属性与下标都不合法。",
        "在推导式里绑定会写进最近的外层函数作用域，看起来像泄漏，实际是作用域规则的直接结果。"
      ],
      "terms": [
        {
          "name": "海象运算符",
          "def": "写作 := 的赋值表达式，绑定名字的同时把值作为表达式结果返回。"
        },
        {
          "name": "赋值表达式",
          "def": "在表达式位置完成赋值的语法形式，因此可以嵌入条件与推导式。"
        },
        {
          "name": "表达式上下文",
          "def": "能出现值的位置，例如条件、实参、返回值与推导式的过滤子句。"
        }
      ]
    },
    "principle": {
      "body": "赋值表达式在编译期被拆成两步语义：先求右侧的值，把它存进目标名字，同时把同一个值留在求值栈上供外层表达式继续使用。这就是它一次计算、两处可用的来历，不是缓存了函数结果，而是把本次求出的值既绑定又返回。它与普通赋值的区别不在功能而在语法类别：赋值是语句，语句不产生值；赋值表达式是表达式，因此能出现在条件、循环条件、函数实参和推导式里。\n\n设计动因是消除重复求值。旧写法要么调用两次同一个函数，第二次结果可能不同，有副作用时更危险；要么引入一个只活几行的临时变量并打乱代码主线。赋值表达式把算出来与用这个值判断压进同一个位置，读者不必回头找临时变量的来源。\n\n约束来自可读性与歧义控制：它不能单独成句，必须嵌在更大的表达式里，因为裸写会与真正的赋值混淆；绑定目标只能是纯名字，属性、下标、解包目标一律非法，这是为了避免看起来像赋值其实在改对象的歧义；在许多位置需要加括号，括号是给读者的显式标记。\n\n作用域是它最容易误判的地方。在函数或模块层，绑定写进当前位置的作用域；在推导式里，绑定写进包含该推导式的那个作用域，而不是推导式内部的隐式函数，因此循环结束后名字仍然可见，值等于最后一次赋到的结果。如果外层是生成器表达式，绑定时机还被惰性推迟：没消费到那一项，赋值就从未发生。可验证的结论：print((n := 7) * 2) 输出 14，之后 n 的值是 7；[y := i for i in range(3)] 执行后 y 等于 2；把 x := 1 单独写成一行会得到 SyntaxError；对生成器表达式里的绑定，在消费之前访问该名字会失败。",
      "source": null,
      "pitfalls": [
        "在推导式里给外部名字赋值，本意只是临时缓存，结果函数返回后这个名字仍在，且值是最后一轮的结果。",
        "把海象当普通赋值用，写成 x := 1 这样的独立语句，直接 SyntaxError，报错位置还会指向下一行让人误判。",
        "在惰性的生成器表达式里写绑定，以为绑定当场发生，实际要等到消费到那一项才赋值，调试时读到的永远是旧值。"
      ]
    },
    "objective": [
      {
        "id": "02-02-04-o1",
        "q": "关于 := 与 = 的区别，下列哪一项描述准确？",
        "options": [
          "两者完全等价，只是 := 能出现在更多位置",
          ":= 只能用在 if 与 while 的条件里，其他位置一律非法",
          "= 会返回被赋的值，:= 不返回值只做绑定",
          ":= 是有值的表达式，可以嵌进更大的表达式；= 是语句，不产生值"
        ],
        "answer": 3,
        "explain": "A 忽略了语句与表达式的类别差异，正是这个差异决定它能嵌在哪里；B 把典型用法当成唯一用法，推导式与函数实参里都能用；C 恰好说反了，普通赋值不产生值，海象才有值。D 指出了本质差别。",
        "tag": "concept"
      },
      {
        "id": "02-02-04-o2",
        "q": "while (chunk := f.read(1024)): 这种写法相对 while True 加 break 的主要收益是什么？",
        "options": [
          "读取只发生一次，结果同时用于判断与循环体，省掉重复求值和额外临时变量",
          "让循环体在条件判断之前执行，从而改变执行顺序",
          "让 f.read 的返回值被缓存，后续调用不再真正读取文件",
          "把循环改写成推导式，因此获得更快的执行速度"
        ],
        "answer": 0,
        "explain": "B 把海象说成改变控制流，判断仍然在循环体之前；C 混淆了值被留给本次表达式与函数结果被缓存，read 下次仍会读文件；D 说成换了语法结构，while 还是 while。A 描述了赋值表达式真正的收益。",
        "tag": "principle"
      },
      {
        "id": "02-02-04-o3",
        "q": "values = [(y := int(s)) for s in ['1', '2', '3']] 执行完后，关于变量 y 的说法哪一项正确？",
        "options": [
          "y 不存在，推导式作用域把绑定完全隔离在内部",
          "y 存在且等于 3，绑定写进外层作用域，值是最后一次的结果",
          "y 存在且是一个列表，内容为 [1, 2, 3]",
          "这段代码报 NameError，因为 y 在推导式里没有声明"
        ],
        "answer": 1,
        "explain": "A 与 D 都以为推导式会隔离绑定，实际海象故意绑定到外层；C 把绑定到的单个值与整个结果列表混为一谈。B 正确：y 依次被赋为 1、2、3，循环结束后留在外层，值是 3。",
        "tag": "pitfall"
      },
      {
        "id": "02-02-04-o4",
        "q": "执行 print((n := 7) * 2) 的输出，以及之后 n 的值分别是什么？",
        "options": [
          "输出 14，n 未定义",
          "输出 7，n 的值是 14",
          "输出 14，n 的值是 7",
          "抛出 SyntaxError，赋值表达式不能放进函数实参"
        ],
        "answer": 2,
        "explain": "A 以为绑定只活在括号内，实际写进当前作用域；B 把乘法结果回写成 n，海象绑定的是 7 本身；D 误判为语法错误，加括号后放进实参完全合法。C 正确：表达式值是 14，n 保持 7。",
        "tag": "practice"
      },
      {
        "id": "02-02-04-o5",
        "q": "要在代码里先算出复杂表达式、满足阈值就把结果加入列表，最清晰的写法是？",
        "options": [
          "在推导式的过滤子句里用海象绑定一次，条件与结果共用同一个值",
          "写 for 循环，每轮调用两遍那个复杂函数，分别用于判断与收集",
          "用 filter 配 lambda，在 lambda 内部用全局变量暂存中间值",
          "用嵌套推导式，把同一个计算在外层再算一遍"
        ],
        "answer": 0,
        "explain": "B 把同一计算做两遍，函数有副作用时两次结果还会不一致；C 靠全局变量传递中间值，可读性与线程安全都差；D 重复计算，代价随数据量线性翻倍。A 用一次绑定同时喂给条件与结果，意图最直接。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "02-02-04-s1",
        "task": "用海象运算符写两个函数：一个按固定块大小循环读取字符串流直到读空，保证每轮只调用一次 read；另一个在推导式的过滤子句里绑定转换结果，只保留能转成整数的项。再写一个函数观察循环结束后绑定的名字是否还在。",
        "scaffold": "import io\n\nTEXT = 'abcdefghij'\n\n\ndef read_chunks(stream, size=4):\n    # 用 while 加海象控制读取\n    pass\n\n\ndef parse_ints(raw_values):\n    # 在过滤子句里绑定转换结果\n    pass\n\n\ndef countdown(items):\n    # 观察 while 条件里的绑定在循环后是否可见\n    pass",
        "solution": "'''海象运算符在循环条件与推导式里的用法。'''\n\nimport io\n\nTEXT = 'abcdefghij'\n\n\ndef read_chunks(stream, size=4):\n    '''按块读取直到返回空串，read 每轮只调用一次。'''\n    chunks = []\n    while (blob := stream.read(size)):\n        chunks.append(blob)\n    return chunks\n\n\ndef safe_int(text):\n    '''转换失败时返回 None。'''\n    try:\n        return int(text)\n    except ValueError:\n        return None\n\n\ndef parse_ints(raw_values):\n    '''在过滤子句里绑定，表达式位置复用同一个值。'''\n    return [value for text in raw_values if (value := safe_int(text)) is not None]\n\n\ndef countdown(items):\n    '''演示绑定写进函数作用域：循环结束后 n 仍然可见。'''\n    total = 0\n    while (n := len(items)) > 0:\n        total += items.pop()\n    return total, n\n\n\ndef main():\n    print('分块结果:', read_chunks(io.StringIO(TEXT)))\n    print('整数提取:', parse_ints(['3', 'x', '0', '7']))\n    total, last_n = countdown([1, 2, 3, 4])\n    print('累加值:', total, '循环结束时的 n:', last_n)\n\n\nif __name__ == '__main__':\n    main()\n",
        "checks": [
          "能否说明 read_chunks 里 read 每轮只被调用一次的具体位置",
          "能否验证 0 没有被过滤掉，而非法字符串被剔除",
          "能否说出 countdown 返回后 n 为什么仍然可访问，以及它的值",
          "能否把 parse_ints 的写法改成两遍调用并说明代价"
        ],
        "hints": [
          "循环条件里先赋值再判断，赋值结果就是判断依据，不必再取一次。",
          "过滤时用 is not None 而不是直接判断真假，零会被当真值处理掉之外还可能误伤。",
          "绑定写在哪个作用域，看绑定表达式所在的函数体，而不是看它出现在哪个语法结构里。"
        ]
      }
    ]
  },
  "02-02-05": {
    "concept": {
      "oneLine": "推导式在独立帧里跑，循环变量留在内部，不覆盖外层同名名字",
      "points": [
        "当前版本里，列表、字典、集合推导式各有一个隐式函数作用域，for 的目标名不进入外层命名空间。",
        "这修掉了旧版本的问题：跑完 [x for x in ...] 之后，外层同名变量被悄悄覆盖。",
        "隔离只挡住写入；推导式内部读取外层名字仍然按局部、闭包、全局、内置的顺序逐层向上找。",
        "生成器表达式同样隔离，但它的局部变量挂在生成器对象上，直到对象被回收才释放。"
      ],
      "terms": [
        {
          "name": "隐式函数作用域",
          "def": "推导式在编译期被包装成的独立函数所拥有的局部名字空间。"
        },
        {
          "name": "名字泄漏",
          "def": "循环变量在结构结束后仍留在外层作用域，覆盖了本来同名的绑定。"
        },
        {
          "name": "闭包查找",
          "def": "内层函数读取外层函数局部变量时沿作用域链向上查找的过程。"
        }
      ]
    },
    "principle": {
      "body": "推导式的作用域隔离不是约定，而是编译产物决定的：CPython 为推导式生成独立的代码对象，运行时把它包装成函数并立即调用，外层只负责把可迭代对象传进去。循环变量属于那个隐式函数的局部名字，函数返回、帧销毁，名字随之消失，外层同名变量毫发无损。字典与集合推导从一开始就这样，列表推导在旧版本里直接在当前位置执行，循环变量会覆盖外层，现在的行为是对齐之后的结果。\n\n隔离的边界需要说清：可见性上，推导式内部读外层名字照常按局部、闭包、全局、内置的顺序向上找，隔离挡住的只是写入。也就是说，循环变量不会漏出去，但外层变量能被读到；想在推导式里改外层名字，只能借助赋值表达式这种显式例外。\n\n一个容易踩到的地方是类体：类体作用域不参与闭包查找，写在类体里的推导式看不到同类定义的其他类属性，会直接抛 NameError，而同样代码搬进方法里就正常，因为方法体是函数作用域。这不是隔离失效，而是类作用域本身的规则。\n\n设计动因是让推导式成为真正的表达式：表达式应当只产出值，不应在求值后留下可见的副作用。旧行为让推导式在无意间改写外层变量，产生只在后续几行才暴露的缺陷；统一成函数作用域后，推导式可以安全地嵌在任何位置，包括另一个推导式的循环头。代价是想要循环变量残留的场景需要显式再赋值一次，多写一行。\n\n可验证的结论：先在函数里把 item 绑成字符串，再跑一次以 item 为循环目标的列表推导，函数返回时 item 仍是原来的字符串；把推导式里的绑定换成赋值表达式，同名名字会在推导式结束后留在外层，值为最后一轮的结果；在类体里引用其他类属性的推导式抛 NameError，把它搬进方法则正常。",
      "source": null,
      "pitfalls": [
        "在函数里先跑推导式、再想用循环变量做后续处理，轻则拿到外层旧值，重则直接 NameError。",
        "在类体里写引用同类其他类属性的推导式，运行到那一行就 NameError，报错信息还会指向看似无关的属性名。",
        "反过来把隔离理解成完全不可见，于是在推导式里访问外层变量时反复加参数传递，做了多余的工作。"
      ]
    },
    "objective": [
      {
        "id": "02-02-05-o1",
        "q": "x = '外层'，执行 [x for x in range(3)] 之后，x 的值是什么？",
        "options": [
          "2，推导式的循环变量覆盖了它",
          "'外层'，推导式的循环变量留在自己的作用域",
          "抛出 NameError，因为 x 被推导式删除了",
          "[0, 1, 2]，x 被重新绑定成结果列表"
        ],
        "answer": 1,
        "explain": "A 是旧版本的行为，现在循环变量不会外泄；C 把隔离说成删除，外层绑定根本没被动过；D 把推导式的产出与循环变量混为一谈。B 正确：推导式里的 x 是隐式函数的局部变量，外层的字符串保持不变。",
        "tag": "concept"
      },
      {
        "id": "02-02-05-o2",
        "q": "编译 [f(x) for x in data] 时，CPython 为推导式内部结构生成的是什么？",
        "options": [
          "一个直接展开在当前函数里的普通 for 循环，变量存进当前局部槽",
          "一个全局字典，循环变量作为键临时存放",
          "一个独立的代码对象，被包装成函数对象并在创建时立即调用",
          "一个匿名类，循环变量作为类属性保存"
        ],
        "answer": 2,
        "explain": "A 描述的正是旧版本的做法，会让循环变量污染当前作用域；B 编造了全局字典，循环变量从不上全局表；D 把作用域说成类属性，类与推导式无关。C 与实际编译产物一致：独立代码对象承载循环与表达式。",
        "tag": "principle"
      },
      {
        "id": "02-02-05-o3",
        "q": "class C: v = 10; w = [v for _ in range(2)] 这段代码为什么会报 NameError？",
        "options": [
          "类体作用域不参与推导式的闭包查找，推导式内部看不到 v",
          "类里不允许出现列表推导式这种类属性",
          "range(2) 在类体里无法调用",
          "v 定义在 w 之后，属于先用后定义"
        ],
        "answer": 0,
        "explain": "B 误判语法，类体里写推导式完全合法；C 把内置函数当成受限资源，类体里可以正常调用；D 顺序判断错误，v 明明写在 w 之前。A 才是原因：类作用域不是闭包作用域，隐式函数只能看到模块层与内置层。",
        "tag": "pitfall"
      },
      {
        "id": "02-02-05-o4",
        "q": "names = ['a', 'b']，执行 upper = [s.upper() for s in names] 之后，s 与 upper 分别处于什么状态？",
        "options": [
          "s 是 'b'，upper 是 ['A', 'B']",
          "s 是 ['a', 'b']，upper 是 ['A', 'B']",
          "访问 s 会抛 NameError，upper 是 ['A', 'B']",
          "s 未定义，upper 是 ['A', 'B']"
        ],
        "answer": 3,
        "explain": "A 按旧版本的泄漏行为推断，现在 s 不会留下；B 把名字绑成原列表，赋值目标没有这种语义；C 说访问时报错，但题目问的是变量本身的状态而不是某次访问的结果。D 正确：s 未定义，结果列表正常产出。",
        "tag": "practice"
      },
      {
        "id": "02-02-05-o5",
        "q": "完成一次推导式之后还需要拿到最后一个元素做收尾处理，下面哪种做法最稳？",
        "options": [
          "直接用推导式的循环变量，它应该还留在作用域里",
          "用生成器表达式配显式变量，或在推导式外用下标取最后一项",
          "在推导式里用海象把每项存到外部变量，靠最后一次赋值收尾",
          "改用 while 循环手动推进下标，彻底避开作用域问题"
        ],
        "answer": 1,
        "explain": "A 依赖不存在的泄漏，会直接 NameError；C 能让值漏出来，但依赖最后一次赋值这种隐式时序，改惰性结构就失效；D 把简单需求改成手工下标，成本过高也易越界。B 用显式手段取名，意图清楚且不依赖实现细节。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "02-02-05-s1",
        "task": "写三个小实验验证推导式的作用域：函数里用同名循环变量跑一次推导并返回外层变量的值；把引用类属性的推导式放进类体与方法各试一次；再写一个显式取得最后一项的函数，不依赖循环变量。",
        "scaffold": "class Probe:\n    base = 10\n\n    @staticmethod\n    def build():\n        # 在方法里访问类属性\n        pass\n\n\ndef check_no_leak():\n    # 返回推导式外层同名变量的值\n    pass\n\n\ndef explicit_last(values):\n    # 返回翻倍后的列表与最后一项\n    pass",
        "solution": "'''验证推导式的作用域隔离。'''\n\n\nclass Probe:\n    '''方法体是函数作用域，可以看到类属性。'''\n\n    base = 10\n\n    @staticmethod\n    def build():\n        '''用类名取属性，不依赖类体作用域。'''\n        return [Probe.base + i for i in range(3)]\n\n\ndef check_no_leak():\n    '''推导式的循环变量不会覆盖外层同名变量。'''\n    item = '外部值'\n    _ = [item for item in range(3)]\n    return item\n\n\ndef class_scope_probe():\n    '''把类体里的结果捕获成可检查的返回值。'''\n    try:\n        class Broken:\n            base = 10\n            values = [base + i for i in range(3)]\n    except NameError as exc:\n        return True, str(exc)\n    return False, ''\n\n\ndef explicit_last(values):\n    '''需要最后一项时用显式取值，不依赖循环变量。'''\n    doubled = [v * 2 for v in values]\n    return doubled, (doubled[-1] if doubled else None)\n\n\ndef main():\n    print('方法内访问类属性:', Probe.build())\n    print('推导式外读同名变量:', check_no_leak())\n    print('类体里的结果:', class_scope_probe())\n    print('显式取最后一项:', explicit_last([1, 2, 3]))\n\n\nif __name__ == '__main__':\n    main()\n",
        "checks": [
          "能否解释 check_no_leak 返回的为什么仍是外部那个字符串",
          "能否说明类体里的推导式失败而方法里的成功，差别在哪一层作用域",
          "能否指出 explicit_last 里最后一项是从哪一步取得的",
          "能否把类体那一段改写成不依赖类属性的形式并跑通"
        ],
        "hints": [
          "先确定推导式内部的隐式函数能看到哪些外层，再看它写入的名字落在哪。",
          "类体的作用域规则与函数不同，先分别验证再比较。",
          "需要最后一项就用容器自己的下标，别指望循环变量残留。"
        ]
      }
    ]
  },
  "02-02-06": {
    "concept": {
      "oneLine": "三元写法产出一个值，推导式里的 if 负责筛选，位置决定它属于哪种",
      "points": [
        "a if cond else b 是条件表达式，必须带 else，整体是一个值，可出现在任何表达式位置。",
        "推导式末尾的 if 是过滤子句，不带 else，条件为假时该元素被丢弃而不是替换成别的值。",
        "同一个推导式里可以两者并存：前面的 if 与 else 属于表达式，末尾的 if 才属于过滤。",
        "判别依据只有位置：if 在 for 后面是过滤，if 在 for 前面且带 else 是条件表达式。"
      ],
      "terms": [
        {
          "name": "条件表达式",
          "def": "写作 a if cond else b 的表达式，按条件在两个值之间选一个。"
        },
        {
          "name": "过滤子句",
          "def": "推导式里跟在 for 之后、不带 else 的 if，为假时跳过当前元素。"
        },
        {
          "name": "右结合",
          "def": "同级运算从右侧开始分组，嵌套三元因此把后面的整体当作最后的分支。"
        }
      ]
    },
    "principle": {
      "body": "条件表达式的求值顺序是先算条件，再只算被选中的分支，未选中的分支完全不求值，除数可能为零时写 a / b if b else 0 就是安全的。它的优先级低于 or，a or b if c else d 解析成 (a or b) if c else d；它在 else 之后右结合，a if c else b if d else e 等于 a if c else (b if d else e)，嵌套三元的语义全靠这条规则。\n\n推导式里的 if 有两种，靠位置区分。写在 for 之后的 if 属于语法本身，是过滤子句，没有 else，条件为假时元素被丢弃，条数变少。写在表达式位置的 if 与 else 是条件表达式，必须带 else，条件为假时换成另一个值，条数不变。先看 if 在 for 前还是 for 后，这是唯一判别依据。\n\n设计动因是让两种意图不可混淆：过滤子句负责筛掉元素，条件表达式负责替换值。若允许过滤子句带 else，语言就得回答假分支是丢弃还是替换成什么；若让条件表达式省略 else，缺失分支就无法确定值。两者各自强制一种形态，一眼能分出是在减条数还是改值。\n\n失效边界具体：把条件表达式当过滤写、漏掉 else，编译期直接 SyntaxError。多层嵌套不带括号时，右结合会把条件配错，分支看似对称却跑反，这类缺陷在结果长度正确时极难发现。可验证的结论：比较 [x if x % 2 else -1 for x in range(4)] 与 [x for x in range(4) if x % 2]，前者长度 4、偶数位替换成负一，后者长度 2、只留奇数。",
      "source": null,
      "pitfalls": [
        "把条件表达式当过滤写，写成 [x * 2 if x > 0 for x in data]，漏掉 else，编译期直接 SyntaxError。",
        "在推导式前部写 if 与 else 却以为在过滤，结果条数没变，只是部分元素被换成了别的值。",
        "多层嵌套三元不加括号，右结合把条件配错，分支跑反而代码看上去还是漂亮的对称结构。"
      ]
    },
    "objective": [
      {
        "id": "02-02-06-o1",
        "q": "[x if x > 1 else 0 for x in range(4)] 与 [x for x in range(4) if x > 1] 的关键区别是什么？",
        "options": [
          "前者报错，因为推导式里不能写 else",
          "两者产出的元素完全相同，只是写法不同",
          "前者长度恒为 4、不满足的替换成 0；后者只保留满足条件的 2 个元素",
          "前者只保留满足条件的元素，后者把不满足的补成 0"
        ],
        "answer": 2,
        "explain": "A 误判语法，表达式位置的 if 与 else 合法；B 忽略了长度差异，而长度正是最直接的判别标准；D 把两者语义完全对调。C 正确：条件表达式替换值、长度不变，过滤子句减少元素、长度变短。",
        "tag": "concept"
      },
      {
        "id": "02-02-06-o2",
        "q": "a if c else b if d else e 按优先级与结合性会被解析成什么？",
        "options": [
          "(a if c else b) if d else e",
          "a if (c else b) if d else e，语法上非法",
          "a if c else (b if d) else e，语法上非法",
          "a if c else (b if d else e)，else 之后右结合"
        ],
        "answer": 3,
        "explain": "A 把外层条件换成 d，等于把嵌套搬到更外层，与语法不符；B 与 C 都构造了 else 后面直接跟条件的非法形式。D 正确：条件表达式右结合，第二个 if 与 else 整体成为第一个表达式在条件为假时的分支。",
        "tag": "principle"
      },
      {
        "id": "02-02-06-o3",
        "q": "写成 [x * 2 if x > 0 for x in data] 会发生什么？",
        "options": [
          "SyntaxError，条件表达式缺少 else 分支",
          "正常运行，条件为假时丢弃该元素",
          "正常运行，条件为假时输出 None",
          "TypeError，因为 if 不能出现在表达式位置"
        ],
        "answer": 0,
        "explain": "B 把缺 else 的表达式当成过滤子句，两者的语法位置规则不同；C 假设语言会自动补一个默认值，实际没有这种补齐；D 把编译期错误说成运行期类型错误。A 正确：条件表达式强制要求 else，缺失就编译失败。",
        "tag": "pitfall"
      },
      {
        "id": "02-02-06-o4",
        "q": "[x if x % 2 else -x for x in [1, 2, 3, 4]] 的结果是什么？",
        "options": [
          "[1, 3]，只留下奇数",
          "[1, -2, 3, -4]，长度为 4",
          "[-1, 2, -3, 4]，条件判断方向相反",
          "[1, 2, 3, 4]，条件表达式没有生效"
        ],
        "answer": 1,
        "explain": "A 把条件表达式误当成过滤，元素个数立刻能戳破这种理解；C 把真假分支对调，奇数走的是条件为真的分支；D 认为表达式被忽略，实际每个元素都按条件选了一个分支。B 正确：奇数保留原值，偶数取负，长度保持 4。",
        "tag": "practice"
      },
      {
        "id": "02-02-06-o5",
        "q": "要把价格列表里的 None 替换成 0 并保持条数，同时单独统计缺失条数，最合适的写法是？",
        "options": [
          "用过滤子句剔除 None，条数变化之后再另行补零",
          "用嵌套三元在表达式里连写两层，顺带完成计数",
          "用条件表达式替换值，再用一次条件计数统计缺失条数",
          "改用 while 循环手动维护下标与两个累加器"
        ],
        "answer": 2,
        "explain": "A 改变了条数，与保持条数的要求直接冲突；B 把替换与统计挤进同一个表达式，缺失数量根本拿不到；D 把简单聚合写成手工下标，成本高且容易越界。C 用一处替换加一处计数，职责分明，两件事互不干扰。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "02-02-06-s1",
        "task": "对比条件表达式与过滤子句：写函数把价格列表里的 None 替换成 0 并保持长度，另一个函数丢弃 None，再写函数统计缺失条数并用嵌套三元给价格分档，最后打印四组结果。",
        "scaffold": "PRICES = [120, None, 80, None, 45]\n\n\ndef fill_missing(prices, default=0):\n    # 用条件表达式替换，长度不变\n    pass\n\n\ndef drop_missing(prices):\n    # 用过滤子句丢弃，长度变短\n    pass\n\n\ndef count_missing(prices):\n    # 统计 None 的条数\n    pass",
        "solution": "'''条件表达式与过滤子句的对比实验。'''\n\nPRICES = [120, None, 80, None, 45]\n\n\ndef fill_missing(prices, default=0):\n    '''替换缺失值，长度保持不变。'''\n    return [default if price is None else price for price in prices]\n\n\ndef drop_missing(prices):\n    '''丢弃缺失值，长度会缩短。'''\n    return [price for price in prices if price is not None]\n\n\ndef count_missing(prices):\n    '''统计缺失条数，与替换动作互不影响。'''\n    return sum(1 for price in prices if price is None)\n\n\ndef label_prices(prices):\n    '''嵌套条件表达式从高到低分档，过滤子句写在后面。'''\n    return [\n        '贵' if price >= 100 else '中' if price >= 50 else '低'\n        for price in prices\n        if price is not None\n    ]\n\n\ndef main():\n    filled = fill_missing(PRICES)\n    dropped = drop_missing(PRICES)\n    print('替换后:', filled, '条数:', len(filled))\n    print('丢弃后:', dropped, '条数:', len(dropped))\n    print('缺失条数:', count_missing(PRICES))\n    print('分档:', label_prices(PRICES))\n\n\nif __name__ == '__main__':\n    main()\n",
        "checks": [
          "能否验证替换版本长度仍是 5，丢弃版本长度变成 3",
          "能否说清两个版本的 if 分别位于表达式的哪个位置",
          "能否解释分档函数为什么没有把 None 打进结果",
          "能否把嵌套三元改写成两个 if 语句并保持结果一致"
        ],
        "hints": [
          "先数元素的去向：被换成另一个值，还是整条被丢掉。",
          "条件表达式一定要有 else，写成两个分支才能保住条数。",
          "嵌套三元从右往左分组，写的时候从最高档开始判断。"
        ]
      }
    ]
  },
  "02-03-01": {
    "concept": {
      "oneLine": "让对象自己报告「下一个元素是什么」，for 只负责反复索取直到它说没有了",
      "points": [
        "for 的执行拆开就是三步：iter() 取迭代器、反复 next()、捕获 StopIteration 后静默结束",
        "iter() 优先走 __iter__，只有该属性缺失时才回退到 __getitem__ 的旧式序列协议",
        "__next__ 返回下一个元素；抛出 StopIteration 表示耗尽，抛别的异常会直接穿出 for",
        "同一对象既写 __iter__ 又写 __getitem__ 时，for 一定用 __iter__，__getitem__ 只服务下标访问"
      ],
      "terms": [
        {
          "name": "迭代器",
          "def": "实现了 __next__ 且 __iter__ 返回自身的对象，只有一个位置游标"
        },
        {
          "name": "StopIteration",
          "def": "迭代器报告耗尽的信号异常，for 捕获它并结束循环而不外泄"
        },
        {
          "name": "旧式序列协议",
          "def": "缺 __iter__ 时按 0 起递增下标一直取到 IndexError 的兜底方式"
        },
        {
          "name": "自身迭代器",
          "def": "iter(obj) is obj 为真的对象，位置状态存在自己身上，不能重复消费"
        }
      ]
    },
    "principle": {
      "body": "for 语句的展开是固定三步：先调用 iter() 拿到迭代器，再反复调用 next() 取元素，一旦 next() 抛出 StopIteration 就静默结束循环，其余异常原样向上传播。\n\niter() 的查找分两层。第一层找 __iter__，调用它并把返回值当迭代器；返回值若没有 __next__，解释器立刻抛 TypeError。第二层是旧式序列协议：没有 __iter__ 但有 __getitem__ 时，iter() 合成从 0 递增取值的迭代器，取到 IndexError 才停。优先级是混乱的主要来源——两个方法同时存在时 for 走的一定是 __iter__；反过来，为了 lst[0] 才写的 __getitem__ 会让对象顺带变成可迭代的。\n\n这套设计把「容器持有数据」和「迭代器持有位置」拆成两个角色。list 的 __iter__ 每次返回新的 list_iterator，三个 for 可同时遍历同一个 list 而互不干扰；生成器的 __iter__ 返回 self，游标只有一份，第二次遍历自然空了。用异常而非哨兵值表示结束，让任意对象都能表达「没有更多元素」，代价是 StopIteration 被特许当作正常控制流。\n\n边界很硬：__next__ 抛出的非 StopIteration 异常会穿出 for，循环当场中断；迭代器耗尽后不重置，继续 next() 一直抛 StopIteration；用 return None 当结束标记会被当成合法元素。可验证判据是 iter(obj) is obj：list 为 False，生成器为 True。",
      "source": null,
      "pitfalls": [
        "只写了 __iter__ 却 return self，忘了实现 __next__，for 首轮直接抛 TypeError",
        "在 __next__ 里用 return None 表示结束，for 会把 None 当元素反复取，循环停不下来",
        "用 __getitem__ 描述无限序列却永远等不到 IndexError，for 循环变成死循环",
        "把迭代器当容器缓存起来复用，第二次遍历拿到空序列，下游静默算出错误结果"
      ]
    },
    "objective": [
      {
        "id": "02-03-01-o1",
        "q": "关于内置函数 iter() 与 next() 的职责划分，下列哪一项描述是正确的？",
        "options": [
          "iter() 取出迭代器，next() 从迭代器取下一个元素",
          "iter() 取下一个元素，next() 返回迭代器本身",
          "两者只对内置容器有效，自定义类无法参与",
          "iter() 会把所有元素预先加载成一个列表再返回"
        ],
        "answer": 0,
        "explain": "B 把这两个内置函数的职责对调了，next() 不会返回迭代器；C 忽略了自定义类实现 __iter__ 后同样能被 iter() 消费；D 把迭代器当成预先物化的列表，iter() 不做任何预取。A 才是两层职责的正确划分。",
        "tag": "concept"
      },
      {
        "id": "02-03-01-o2",
        "q": "for 循环判断「已经没有更多元素」时，真正依赖的信号是什么？",
        "options": [
          "每次循环都调用 len() 比较已取个数",
          "迭代器抛出的 StopIteration 异常",
          "看 __next__ 的返回值是不是 None",
          "读取迭代器对象上的 exhausted 标志位"
        ],
        "answer": 1,
        "explain": "A 站不住：迭代器协议不要求 __len__，生成器就完全没有长度；C 把 None 当结束标记，而 None 是合法元素，for 会照常交出去；D 提到的 exhausted 成员并不存在，协议里没有这个属性。B 才是规范定义的终止条件。",
        "tag": "principle"
      },
      {
        "id": "02-03-01-o3",
        "q": "类 A 只实现了 __iter__ 且直接 return self，没有定义 __next__，执行 for x in A() 会怎样？",
        "options": [
          "什么也不迭代，静默返回空序列",
          "正常迭代，解释器会自动补一个 __next__",
          "抛 TypeError，提示该对象不是迭代器",
          "抛 RuntimeError，提示迭代器已耗尽"
        ],
        "answer": 2,
        "explain": "A 以为会静默返回空，实际解释器拿到 iter() 的返回值后立刻校验 __next__ 是否存在；B 认为语言会自动补齐，协议要求显式实现；D 报的不是 RuntimeError。C 描述的 TypeError 才是真实异常。",
        "tag": "pitfall"
      },
      {
        "id": "02-03-01-o4",
        "q": "下面代码打印出什么？\nclass Counter:\n    def __init__(self):\n        self.n = 0\n    def __iter__(self):\n        return self\n    def __next__(self):\n        if self.n >= 2:\n            raise StopIteration\n        self.n += 1\n        return self.n\n\nc = Counter()\nprint(list(c), list(c))",
        "options": [
          "[1, 2] [1, 2]",
          "[1] [2]",
          "第一次打印后抛 StopIteration",
          "[1, 2] []"
        ],
        "answer": 3,
        "explain": "A 假定 list() 会重置迭代器，而 __iter__ 返回 self 时游标不会复位；B 算错边界，条件是 n>=2 才停，第一遍正好产出 1 和 2；C 误解了异常归属，StopIteration 被 list() 当作正常终止吞掉。D 才是实际结果。",
        "tag": "practice"
      },
      {
        "id": "02-03-01-o5",
        "q": "需要一个自定义容器同时支持下标访问和多次重复遍历，下列做法最合适的是哪个？",
        "options": [
          "实现 __iter__ 并每次返回一个全新的独立迭代器对象",
          "只实现 __getitem__，完全依赖旧式序列协议兜底",
          "实现 __iter__ 返回 self，把游标存在实例属性上",
          "实现 __iter__ 但内部直接 return iter(list(self))"
        ],
        "answer": 0,
        "explain": "B 靠 __getitem__ 兜底虽然能迭代，但每次遍历都逐下标取值，且缺了显式签名与清晰的错误提示；C 把容器变成自身迭代器，第二次遍历必然为空；D 每次迭代都物化一份列表，容器一大就把惰性优势丢掉。A 正解。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "02-03-01-s1",
        "task": "实现 Countdown 容器：构造参数 start 生成倒序整数序列，支持 len()、下标访问与不限次数的 for 遍历；再写 classify 函数，用协议判据把任意外部对象分成可迭代对象、迭代器、不可迭代三类并打印结果。",
        "scaffold": "from collections.abc import Iterator\n\n\nclass Countdown:\n    def __init__(self, start: int) -> None:\n        # 在这里保存数据\n        pass\n\n    def __len__(self) -> int:\n        pass\n\n    def __getitem__(self, index: int) -> int:\n        pass\n\n    def __iter__(self) -> Iterator[int]:\n        # 每次都要返回独立的迭代器\n        pass\n\n\ndef classify(obj: object) -> str:\n    pass\n\n\nif __name__ == \"__main__\":\n    print(classify(Countdown(3)), classify([1, 2]), classify(7))",
        "solution": "from collections.abc import Iterator\n\n\nclass Countdown:\n    \"\"\"倒序容器：__iter__ 每次返回新迭代器，因此可重复遍历。\"\"\"\n\n    def __init__(self, start: int) -> None:\n        self._items = list(range(start, 0, -1))\n\n    def __len__(self) -> int:\n        return len(self._items)\n\n    def __getitem__(self, index: int) -> int:\n        return self._items[index]\n\n    def __iter__(self) -> Iterator[int]:\n        return iter(self._items)\n\n\ndef classify(obj: object) -> str:\n    \"\"\"用协议判据分类，而不是靠类型名去猜。\"\"\"\n    try:\n        iterator = iter(obj)\n    except TypeError:\n        return \"not-iterable\"\n    return \"iterator\" if iterator is obj else \"iterable\"\n\n\ndef main() -> None:\n    countdown = Countdown(3)\n    assert classify(countdown) == \"iterable\"\n    assert classify([1, 2, 3]) == \"iterable\"\n    assert classify(iter([1, 2, 3])) == \"iterator\"\n    assert classify(42) == \"not-iterable\"\n\n    assert list(countdown) == [3, 2, 1]\n    assert list(countdown) == [3, 2, 1], \"第二次遍历必须仍完整\"\n    assert countdown[0] == 3 and len(countdown) == 3\n\n    gen = (value for value in range(3))\n    assert classify(gen) == \"iterator\"\n    assert list(gen) == [0, 1, 2]\n    assert list(gen) == [], \"生成器只能走一次\"\n    print(\"ok\")\n\n\nif __name__ == \"__main__\":\n    main()",
        "checks": [
          "能否用 iter(obj) is obj 说清为什么 list 可重复遍历而生成器不行",
          "Countdown 连续两次 list() 是否都拿到完整三元组而非第二次为空",
          "classify 对不可迭代对象是否返回 not-iterable 而不是抛异常",
          "是否没有把 __iter__ 写成 return self"
        ],
        "hints": [
          "先想清楚 for 到底调用了哪两个方法、按什么顺序、靠什么信号停下来",
          "把「位置状态」当成独立的东西：它应该存在迭代器里，而不是存在容器实例上"
        ]
      }
    ]
  },
  "02-03-02": {
    "concept": {
      "oneLine": "一次把可迭代对象拆成多个名字，星号吸收剩余部分，调用时星号反向展开",
      "points": [
        "赋值左侧的星号目标收集剩余元素，结果固定是 list，不论右侧是 tuple 还是生成器",
        "调用实参里的 * 展开可迭代对象为位置参数，** 展开映射为关键字参数，发生在调用之前",
        "同一层目标里星号只能出现一次，写两个星号会直接 SyntaxError",
        "元素个数与目标个数对不上且没有星号兜底时，抛 ValueError 而不是静默截断"
      ],
      "terms": [
        {
          "name": "序列解包",
          "def": "把右侧可迭代对象按位置逐个绑定到左侧目标名上的动作"
        },
        {
          "name": "星号目标",
          "def": "形如 *rest 的赋值目标，把多余元素收成一个新列表"
        },
        {
          "name": "参数展开",
          "def": "调用时用 * 把序列摊成位置实参、用 ** 把映射摊成关键字实参"
        },
        {
          "name": "嵌套解包",
          "def": "左侧目标本身是序列，按结构递归匹配右侧的嵌套可迭代对象"
        }
      ]
    },
    "principle": {
      "body": "解包不是语法魔法，而是一条明确的执行序：先把右侧表达式整体求值一次，再用解释器专门的分包指令按目标个数逐个取值绑定。带星号时指令变成可变长版本，把剩余元素装进新列表。两个细节常被忽略：右侧只求值一次，所以 a, b = b, a 能靠先打包右侧完成交换；星号目标的结果类型恒为 list，与右侧是 tuple、字符串还是生成器无关，因为剩余个数编译期不可知，只能装进可增长容器。\n\n调用时的 * 与 ** 走另一条路：在调用前把实参重建成新的位置参数序列与新关键字字典，函数体收到的是摊平结果。** 要求键是字符串，非字符串键抛 TypeError；同一参数既被位置实参填过又被关键字写一次，得到的是「重复赋值」TypeError，而不是后者覆盖前者。\n\n设计动因是消除下标。命令式写法要先取长度、再按下标切、再拼回去，每步都可能错位；解包把「结构」直接写在赋值语句里，head, *body, tail = line 用一个表达式替代三次切片与两次边界判断。代价是形态必须匹配，错了要到运行时才报——静态语言里由编译器承担的工作，Python 交给了执行期。\n\n边界集中在三处。无星号目标与右侧长度不等时抛 ValueError，且在已取走元素后才报，右侧若是生成器那部分数据就没了。对无限迭代器写带星号解包会收集到内存耗尽。嵌套解包的层级与右侧结构不对应时抛的是 TypeError 而不是 ValueError。可验证结论：type(rest) 恒为 list；a, *b, c = [1, 2, 3] 得 b == [2]；f(*[1, 2], c=3) 与 f(1, 2, c=3) 等价。",
      "source": null,
      "pitfalls": [
        "以为解包会像切片那样丢弃多余元素，少写星号后直接吃 ValueError",
        "对生成器做长度不匹配的解包，异常抛出时前几个元素已被消费掉，数据无法回滚",
        "把 ** 展开的字典当成可覆盖位置实参的写法，同参数重复传值抛 TypeError",
        "以为 *rest 得到的是 tuple，后续代码按 tuple 处理，遇到原地修改就报错"
      ]
    },
    "objective": [
      {
        "id": "02-03-02-o1",
        "q": "赋值目标里的星号与调用实参里的星号，语义上有什么不同？",
        "options": [
          "两处都是把对象整体复制成一个新的元组",
          "前者收集剩余元素成列表，后者把序列展开成位置实参",
          "两处完全等价，只是允许出现的位置不同",
          "前者展开元素，后者收集参数"
        ],
        "answer": 1,
        "explain": "A 把收集与复制混为一谈，收集只搬引用不复制元素；C 忽略了一收一展这个方向差别，写反了就会把序列当成单个参数；D 把两处语义整个颠倒过来。B 描述的才是赋值收、调用展。",
        "tag": "concept"
      },
      {
        "id": "02-03-02-o2",
        "q": "执行 a, *rest = (1, 2, 3) 之后，type(rest) 得到什么，原因是什么？",
        "options": [
          "list，因为剩余元素个数编译期未知，只能装进可增长容器",
          "tuple，因为右侧是元组，结果会继承右侧的容器类型",
          "tuple，因为解包总是保持原容器类型不变",
          "list，因为解包会先调用 list() 把整体转成列表"
        ],
        "answer": 0,
        "explain": "B 与 C 都把右侧容器的类型错当成收集结果的类型，实际星号目标固定产出 list；D 描述错了实现路径，解包不会把整体先物化再切片，它是边取边装。A 才对。",
        "tag": "principle"
      },
      {
        "id": "02-03-02-o3",
        "q": "执行 a, b = 1, 2, 3 时会发生什么？",
        "options": [
          "a 得 1、b 得 2，多余的那个被静默忽略",
          "抛 IndexError，因为索引超出边界",
          "a 得 1、b 得 (2, 3)，剩余部分自动打包",
          "抛 ValueError，右侧元素比左侧目标多"
        ],
        "answer": 3,
        "explain": "A 以为会像切片一样截断，解包不做截断；B 报的是 ValueError，IndexError 属于按下标取越界；C 只有显式写 *b 才会收集剩余，不写星号不会自动打包。D 正确。",
        "tag": "pitfall"
      },
      {
        "id": "02-03-02-o4",
        "q": "下面代码的输出是什么？\ndef f(a, b, c):\n    return a + b + c\n\nprint(f(*[1, 2], c=3))\nprint(f(*[1, 2, 3], **{'c': 4, 'b': 5}))",
        "options": [
          "6 然后 12",
          "6 然后 10",
          "第一行输出 6，第二行抛 TypeError 提示 c 被重复赋值",
          "第一行就抛 TypeError，因为列表只有两个元素"
        ],
        "answer": 2,
        "explain": "A 与 B 都以为后面的关键字实参会覆盖位置实参，实际重复赋值直接报错；D 错在展开后正好补齐 a 与 b，第一行完全合法。C 才符合规则：同一参数被填两次不允许。",
        "tag": "practice"
      },
      {
        "id": "02-03-02-o5",
        "q": "要写一个包装函数，它接收不定数量的位置参数与关键字参数并原样转发给下游函数，同时不把下游签名复制到上游，最稳的写法是？",
        "options": [
          "用 *args 收集，把下游需要的参数逐个写成固定位置参数",
          "用 *args, **kwargs 收集后原样展开转发，签名里不预设下游参数",
          "先拼一个列表，调用时手工按下标逐个取值传入",
          "只用 **kwargs 收集，把位置参数也塞进字典里"
        ],
        "answer": 1,
        "explain": "A 把下游签名复制到上游，下游一改就要同步两处，最容易漏改；C 丢掉解包的结构校验，下标错位只在运行时炸；D 把位置语义硬塞进关键字，下游按位置传参时立刻不匹配。B 对。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "02-03-02-s1",
        "task": "实现 split_row 把任意长度的行拆成「首字段、中间字段列表、末字段」，不足两个字段时抛出自定义信息的 ValueError；再实现 forward 用 * 与 ** 把收集到的参数原样转发给下游函数，并用断言验证两种场景。",
        "scaffold": "def split_row(row):\n    # 用带星号的解包完成拆分，并处理长度不足\n    pass\n\n\ndef forward(func, args, kwargs):\n    pass\n\n\nif __name__ == \"__main__\":\n    print(split_row([\"id\", \"name\", \"age\"]))",
        "solution": "def split_row(row: list[str]) -> tuple[str, list[str], str]:\n    \"\"\"拆成 (首字段, 中间字段列表, 末字段)，字段不足两个时报清晰错误。\"\"\"\n    try:\n        head, *middle, tail = row\n    except ValueError as exc:\n        raise ValueError(f\"行至少需要 2 个字段，实际收到 {len(row)} 个\") from exc\n    return head, middle, tail\n\n\ndef forward(func, args: list, kwargs: dict):\n    \"\"\"把收集到的位置参数与关键字参数原样展开给下游函数。\"\"\"\n    return func(*args, **kwargs)\n\n\ndef main() -> None:\n    assert split_row([\"id\", \"name\", \"age\"]) == (\"id\", [\"name\"], \"age\")\n    assert split_row([\"a\", \"b\"]) == (\"a\", [], \"b\")\n    assert split_row([\"x\", \"y\", \"z\", \"w\"])[1] == [\"y\", \"z\"]\n\n    try:\n        split_row([\"only\"])\n    except ValueError as exc:\n        assert \"至少需要 2 个字段\" in str(exc)\n    else:\n        raise AssertionError(\"单字段行必须报错\")\n\n    rows = [[\"a\", \"b\", \"c\"], [\"x\", \"y\"]]\n    widths = [len(middle) for _, middle, _ in map(split_row, rows)]\n    assert widths == [1, 0]\n\n    def add(a, b, *, scale=1):\n        return (a + b) * scale\n\n    assert forward(add, [1, 2], {\"scale\": 10}) == 30\n\n    try:\n        forward(add, [1, 2], {\"a\": 9})\n    except TypeError:\n        pass\n    else:\n        raise AssertionError(\"重复传值必须报 TypeError\")\n    print(\"ok\")\n\n\nif __name__ == \"__main__\":\n    main()",
        "checks": [
          "能否说清 *rest 的结果类型为什么恒为 list",
          "两字段、三字段、四字段三种输入是否都给出正确的中段列表",
          "单字段输入是否抛出带元素个数的 ValueError 而不是原始报错",
          "forward 在关键字与位置重复传值时是否确实抛 TypeError"
        ],
        "hints": [
          "先跑一遍 a, *b, c = [1, 2, 3]，把 b 的类型打印出来再看你的假设",
          "边界情况只有三类：元素比目标少、正好相等、比目标多，逐个用断言覆盖"
        ]
      }
    ]
  },
  "02-03-03": {
    "concept": {
      "oneLine": "把多个序列按位置配对、给元素编号、对迭代流做切片与串联的现成工具",
      "points": [
        "zip 每次向各参数迭代器各取一个值配成元组，任一先耗尽就整体停止，默认不校验长度",
        "enumerate 把单个序列的下标与值配成对，start 参数决定起始编号而非从 1 固定",
        "islice 给迭代器做切片但不支持负索引，因为它看不到末尾也没法回退",
        "groupby 只合并相邻的同键元素，输入没按同一键排序时分组会被切成多段"
      ],
      "terms": [
        {
          "name": "zip 截断",
          "def": "长度不齐时以最短序列为准停止，多余元素被静默丢弃的行为"
        },
        {
          "name": "enumerate",
          "def": "包装单个可迭代对象，逐项产出 (下标, 元素) 二元组的迭代器"
        },
        {
          "name": "islice",
          "def": "对任意迭代器按起止与步长取片段的函数，不支持负索引"
        },
        {
          "name": "tee",
          "def": "把一个迭代器复制成若干个，靠内部缓存差值实现分流"
        }
      ]
    },
    "principle": {
      "body": "zip 的内部模型是「n 个迭代器加一次向量取值」：它把每个参数转成迭代器保存，每次 next() 按顺序向各迭代器各取一个值凑成元组；某个迭代器抛 StopIteration，整体就停，本轮已取到的值被丢弃。这解释了三个现象：结果长度等于最短参数；多余元素不是报错而是消失；zip 对象被消费一次就空。较新的实现把参数求值顺序明确为从左到右，避免短路时后续参数没被转换，让「传进去的生成器有没有被消耗」变得可推断。\n\nenumerate 的机制是给原迭代器加一层计数器，返回 (下标, 元素)。它不复制序列，对生成器同样可用；start 只决定编号起点。历史上大量 range(len(items)) 再按下标取值的写法，等于把「位置」与「元素」拆成两个真相源，中间一旦过滤或排序就错位；enumerate 把两者绑在一次取值里。\n\nitertools 的定位是把迭代器当流加工。islice 按次数取、不依赖长度，因此能处理无限流；它不支持负索引，因为流没有末尾。chain 把多段接成一段；tee 分流靠内部缓冲，两分支进度差多少就缓存多少，长期只推进一边会让缓存一直增长。groupby 只看相邻元素，键一变就切新组，正确用法是先用同一个键排好序。\n\n失效边界可归成三条可验证判断：zip 的两参数长度不等时结果条数等于较短者；zip_longest 默认补 None，会把缺失变成看起来合法的数据；对无限流用 islice 必须给次数，否则取片本身也会挂住。工程上的取舍是「默认静默」还是「默认报错」，标准库选了前者，因为流式拼接里长度不等常常合法，代价是数据损坏会被悄悄吞掉。",
      "source": null,
      "pitfalls": [
        "用 zip 对齐两份来源不同的数据，长度不等时多的部分静默消失，报表少了行也无人报警",
        "以为 zip 返回列表，把它存下来第二次遍历，实际拿到的是空迭代器",
        "对无限流用 islice 却漏掉次数参数，进程卡死在取片这一步",
        "groupby 之前没有按同一键排序，同一组数据被切成多段，聚合结果翻倍"
      ]
    },
    "objective": [
      {
        "id": "02-03-03-o1",
        "q": "zip(names, scores) 与 enumerate(scores) 产出的单组值分别是什么？",
        "options": [
          "前者是 (下标, 元素)，后者是 (元素, 下标)",
          "两者都是 (下标, 元素)，只差起始编号",
          "前者把多个序列同位置的值配成元组，后者把单个序列的下标与值配成对",
          "前者返回列表，后者返回生成器"
        ],
        "answer": 2,
        "explain": "A 把两者的产出对调了；B 把 zip 当成多序列版 enumerate，实际前者不含下标；D 说反了，Python 3 的 zip 同样返回迭代器而不是列表。C 才是各自的真实形态。",
        "tag": "concept"
      },
      {
        "id": "02-03-03-o2",
        "q": "zip 遇到两个参数长度不一致时，内部实际发生了什么？",
        "options": [
          "以较长序列为准，较短的那个用 None 补齐",
          "立刻抛 ValueError 提示长度不相等",
          "以第一个序列长度为准，其余按余数循环取值",
          "逐个迭代器取下一个值，任一先耗尽就停止且不再消耗其余"
        ],
        "answer": 3,
        "explain": "A 是 zip_longest 的默认行为，与 zip 不同；B 只有显式开启严格模式才会报错，默认不校验；C 混淆了 zip 与 cycle 的语义，zip 不做循环。D 描述的截断机制才对。",
        "tag": "principle"
      },
      {
        "id": "02-03-03-o3",
        "q": "用 zip([1, 2, 3], ['a', 'b']) 对齐两份数据，后果是什么？",
        "options": [
          "只得到 2 对结果，第 3 个元素被静默丢弃且不报错",
          "立刻抛异常，长度不一致无法配对",
          "得到 3 对，缺失的那项被补成 None",
          "得到 2 对结果，但标准库会打印一条警告"
        ],
        "answer": 0,
        "explain": "B 默认不报错，只有显式严格模式才抛；C 补 None 是 zip_longest 的行为，zip 从不补齐；D 标准库不会替你打警告，这正是问题隐蔽的原因。A 描述的是真实后果。",
        "tag": "pitfall"
      },
      {
        "id": "02-03-03-o4",
        "q": "下面代码三次打印分别是什么？\nfrom itertools import islice, count\n\npairs = zip([1, 2, 3], \"abcd\")\nprint(list(pairs))\nprint(list(pairs))\nprint(list(islice(count(10, 2), 4)))",
        "options": [
          "3 对、3 对、[10, 11, 12, 13]",
          "3 对、空列表、[10, 12, 14, 16]",
          "第一行抛 ValueError，因为 \"abcd\" 更长",
          "4 对、4 对、[10, 12, 14, 16]"
        ],
        "answer": 1,
        "explain": "A 以为 zip 对象可重复遍历，还把 count 的步长当成 1；C 默认 zip 不校验长度，不会因长短不等报错；D 把较长序列当成结果长度。B 才对：三次分别是 3 对、空、等差 4 项。",
        "tag": "practice"
      },
      {
        "id": "02-03-03-o5",
        "q": "要把两个长度可能不等的列表配对，且长度不等就意味着上游数据损坏，最合适的方案是？",
        "options": [
          "直接用 zip，长度差异靠事后翻日志发现",
          "用 zip_longest 补 None，再过滤掉含 None 的对",
          "用 zip 的严格模式，长度不等时立刻抛 ValueError 暴露问题",
          "先自己算 min(len) 再切片配对，保证不越界"
        ],
        "answer": 2,
        "explain": "A 把截断变成静默数据丢失，最难排查；B 补 None 会污染下游判断，脏数据看起来合法；D 能防越界却把「数据损坏」掩盖成一次正常截断。C 让错误在发生点暴露，最符合意图。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "02-03-03-s1",
        "task": "实现两个函数：chunk 用 islice 把任意可迭代对象按固定大小切块（含最后不完整的一块）；zip_checked 在长度不等时抛 ValueError，长度相等时返回带序号的三元组列表，并用断言覆盖三种边界。",
        "scaffold": "from itertools import islice\n\n\ndef chunk(iterable, size):\n    pass\n\n\ndef zip_checked(left, right):\n    pass\n\n\nif __name__ == \"__main__\":\n    print(list(chunk(range(7), 3)))",
        "solution": "from itertools import islice\n\n\ndef chunk(iterable, size: int):\n    \"\"\"按 size 切块，最后不足一块也产出，整体只走一遍迭代器。\"\"\"\n    if size \u003c= 0:\n        raise ValueError(\"size 必须为正整数\")\n    iterator = iter(iterable)\n    while True:\n        block = list(islice(iterator, size))\n        if not block:\n            return\n        yield block\n\n\ndef zip_checked(left: list, right: list) -> list[tuple[int, object, object]]:\n    \"\"\"长度不等即报错，避免 zip 的静默截断。\"\"\"\n    if len(left) != len(right):\n        raise ValueError(f\"长度不一致：{len(left)} != {len(right)}\")\n    return [(index, a, b) for index, (a, b) in enumerate(zip(left, right))]\n\n\ndef main() -> None:\n    assert list(chunk(range(7), 3)) == [[0, 1, 2], [3, 4, 5], [6]]\n    assert list(chunk([], 3)) == []\n    assert list(chunk(\"abc\", 2)) == [[\"a\", \"b\"], [\"c\"]]\n\n    pairs = zip_checked([10, 20, 30], [\"a\", \"b\", \"c\"])\n    assert pairs[0] == (0, 10, \"a\") and len(pairs) == 3\n\n    try:\n        zip_checked([1, 2, 3], [1, 2])\n    except ValueError as exc:\n        assert \"长度不一致\" in str(exc)\n    else:\n        raise AssertionError(\"长度不等必须报错\")\n    print(\"ok\")\n\n\nif __name__ == \"__main__\":\n    main()",
        "checks": [
          "chunk 是否能处理空输入与不能整除的长度，且不把整体物化成列表",
          "zip_checked 在长度相等与不等两种输入下是否分别返回结果与抛错",
          "能否解释为什么 islice 不能接受负索引",
          "chunk 对同一迭代器是否只消费一遍，没有回头重取"
        ],
        "hints": [
          "明确区分「长度可预知」和「长度不可预知」两类输入，前者能校验，后者只能流式处理",
          "切块的核心是「取一批、判空、再取」，循环条件不要写成依赖长度"
        ]
      }
    ]
  },
  "02-03-04": {
    "concept": {
      "oneLine": "不改元素本身，只给每个元素算一个用于比较的代理值，再据此排定次序",
      "points": [
        "sorted 接受任意可迭代对象并返回新列表，list.sort 只属于列表且原地改、返回 None",
        "排序稳定，相等元素的原有相对次序被保留，这正是多级排序能分两步完成的前提",
        "key 对每个元素只调用一次，结果被缓存，所以比较次数远多于 key 的调用次数",
        "key 的返回值必须彼此可比较，混入 None 会直接抛 TypeError 而不是排到末尾"
      ],
      "terms": [
        {
          "name": "稳定性",
          "def": "比较结果为相等时，保留元素在输入中的原始先后位置"
        },
        {
          "name": "key 函数",
          "def": "接收单个元素并返回一个用于比较的代理值，每个元素只被调用一次"
        },
        {
          "name": "多级排序",
          "def": "用元组作 key，按元素位置依次比较，前面相等才看后面"
        },
        {
          "name": "Timsort",
          "def": "识别已有序片段并归并的排序实现，稳定且最坏 O(n log n)"
        }
      ]
    },
    "principle": {
      "body": "sorted 与 list.sort 共用同一套实现：先把每个元素喂给 key 得到代理值并缓存成平行数组，再只对代理值做比较排序，最后按排好的位置重排元素引用。这个「先算键、再排键」的结构决定 key 的调用次数等于元素个数 n，而不是比较次数 O(n log n)——所以 key 里做一点计算可接受，但对需要网络请求的字段做 key 就是灾难。\n\n底层是 Timsort：先扫描输入，识别连续上升或下降的片段，把下降片段就地反转，再把有序片段按规则归并。因此最坏 O(n log n)，对已部分有序的输入接近 O(n)。它不交换相等元素，稳定性由此而来。稳定性的价值在于可组合：先按次要键排一遍，再按主键排一遍，同主键内部自动保持次要键次序；用元组 key 一次写完两层等价，但分两步在需要动态决定排序层数时更灵活。\n\n设计上是把「比较函数」换成「变换函数」。旧式三路比较要求返回负、零、正，每次比较都要调一次，回调成本高，还容易写出不自洽的比较（既不传递也不对称），结果依赖具体算法。key 只要求「能把元素映射成可比较的值」，把一致性的负担从用户挪到语言，代价是无法直接表达非传递的偏好顺序。\n\n失效边界有三条可验证判断：key 返回混合类型时抛 TypeError，因为 None 与 str 之间没有大小关系；key 含 NaN 时结果不保证有序，因为 NaN 与任何值的比较都为假；对生成器排序会先整体物化，内存峰值等于整个序列。想强制某种并列处理，就在 key 里返回元组，把「缺失」编码成可比较的哨兵值。",
      "source": null,
      "pitfalls": [
        "写 x = y.sort() 以为拿到排好的列表，实际得到 None，后续操作在 None 上炸",
        "key 直接返回可能为 None 的字段，遇到混合数据抛 TypeError 才发现线上有条脏记录",
        "对需要多级排序的场景重复调用 sorted 却把两次的键顺序写反，主次完全颠倒",
        "在 key 里做重计算或查库，n 次调用被放大成接口上的 n 次往返"
      ]
    },
    "objective": [
      {
        "id": "02-03-04-o1",
        "q": "sorted() 与 list.sort() 的关键区别是什么？",
        "options": [
          "前者原地排序并返回 None，后者返回新列表",
          "两者都返回新列表，只差是否接受 key 参数",
          "前者只能用于列表，后者可用于任意可迭代对象",
          "前者接受任意可迭代对象并返回新列表，后者只属于列表、原地修改并返回 None"
        ],
        "answer": 3,
        "explain": "A 把两个函数的行为对调了，原地改并返回 None 的是方法；B 忽略「新建还是原地」这个根本差异；C 说反了，能吃任意可迭代对象的是 sorted。D 才对。",
        "tag": "concept"
      },
      {
        "id": "02-03-04-o2",
        "q": "为什么排序的稳定性让「先按次要键排、再按主键排」这种两步做法成立？",
        "options": [
          "相等元素保持原有相对次序，第二步按主键排时同主键内部仍留着第一步的次序",
          "稳定排序比较次数更少，所以能承受两轮排序的额外开销",
          "稳定意味着 key 只被调用一次，多级排序靠缓存的键值实现",
          "稳定排序保证结果唯一，因此两步排序的结果可以复现"
        ],
        "answer": 0,
        "explain": "B 把复杂度差异当成正确性前提，稳定性与比较次数无关；C 把「key 只调一次」与稳定性混为一谈，那是键缓存的效果；D 稳定性恰恰意味着并列元素存在多个合法次序，并非唯一。A 才对。",
        "tag": "principle"
      },
      {
        "id": "02-03-04-o3",
        "q": "对 rows = [{'n': 'a'}, {'n': None}] 用 key=lambda r: r['n'] 排序，结果如何？",
        "options": [
          "None 被当成空串参与比较，排在最前面",
          "抛 TypeError，NoneType 与 str 之间无法比较",
          "None 被自动丢弃，结果只剩一条记录",
          "排序成功，None 被排到末尾"
        ],
        "answer": 1,
        "explain": "A 与 D 都假设 None 在大小关系里有位置，Python 3 中 None 不参与排序比较；C 排序不会删元素。B 描述的 TypeError 才是真实结果，处理办法是在 key 里返回可比较的哨兵元组。",
        "tag": "pitfall"
      },
      {
        "id": "02-03-04-o4",
        "q": "下面代码三次打印分别是什么？\ndata = [('b', 1), ('a', 2), ('b', 0)]\nprint(sorted(data, key=lambda p: p[0]))\nprint(data)\nresult = data.sort(key=lambda p: p[1])\nprint(data, result)",
        "options": [
          "第二行打印排好的新列表，result 也是那个列表",
          "第三行打印结果时因为 result 是 None 而抛异常",
          "第三行打印 [('b', 0), ('b', 1), ('a', 2)] 和 None",
          "第一行打印 [('b', 1), ('b', 0), ('a', 2)]，因为稳定排序保留原序"
        ],
        "answer": 2,
        "explain": "A 把方法当成返回新列表的函数，它原地改并返回 None；B 打印 None 本身合法，不会抛异常；D 误用稳定性，key 取 p[0] 时 'b' 与 'a' 不相等，仍按字母重排。C 才对。",
        "tag": "practice"
      },
      {
        "id": "02-03-04-o5",
        "q": "要按「优先级降序、同级按时间升序」对几十万条字典记录排序，且这段在热路径上，最合适的做法是？",
        "options": [
          "写一个三路比较函数，在一次比较里同时判断两级",
          "先按时间排序，再手工按优先级分桶拼接结果",
          "把两级拼成一个字符串键再直接排序",
          "用 key 返回 (优先级取负, 时间) 的元组，一次排序完成"
        ],
        "answer": 3,
        "explain": "A 的比较函数会在每次比较时被调用，几十万条上是上百万次回调，成本远高于只调 n 次 key；B 手工分桶容易在并列值与边界上出错，还多一次完整遍历；C 拼字符串键在优先级超过一位数时退化成字典序。D 对。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "02-03-04-s1",
        "task": "实现 sort_records 对字典列表做多级排序：优先级降序、同级按名称升序，且名称缺失或为 None 的记录统一排在所有有名称的记录之后；再实现一个 top_names 取前 N 个名称，并用断言验证稳定性与混合类型两种情况。",
        "scaffold": "def sort_records(records, descending_priority=True):\n    pass\n\n\ndef top_names(records, limit):\n    pass\n\n\nif __name__ == \"__main__\":\n    data = [\n        {\"priority\": 2, \"name\": \"beta\"},\n        {\"priority\": 3, \"name\": None},\n        {\"priority\": 2, \"name\": \"alpha\"},\n    ]\n    print(sort_records(data))",
        "solution": "def sort_records(records: list[dict], descending_priority: bool = True) -> list[dict]:\n    \"\"\"优先级降序、同级按名称升序，名称为 None 的排到有名称者之后。\"\"\"\n\n    def key(record: dict) -> tuple:\n        name = record.get(\"name\")\n        name_part = (1, \"\") if name is None else (0, name)\n        priority = record[\"priority\"]\n        return (-priority if descending_priority else priority, name_part)\n\n    return sorted(records, key=key)\n\n\ndef top_names(records: list[dict], limit: int) -> list[str]:\n    \"\"\"按排定次序取前 limit 个非空名称。\"\"\"\n    names = [record[\"name\"] for record in sort_records(records) if record.get(\"name\")]\n    return names[:limit]\n\n\ndef main() -> None:\n    data = [\n        {\"priority\": 2, \"name\": \"beta\"},\n        {\"priority\": 3, \"name\": None},\n        {\"priority\": 2, \"name\": \"alpha\"},\n        {\"priority\": 1, \"name\": \"gamma\"},\n    ]\n    ordered = sort_records(data)\n    assert [r[\"priority\"] for r in ordered] == [3, 2, 2, 1]\n    assert [r[\"name\"] for r in ordered[1:3]] == [\"alpha\", \"beta\"]\n    assert ordered[0][\"name\"] is None\n\n    assert top_names(data, 2) == [\"alpha\", \"beta\"]\n\n    tied = [{\"priority\": 1, \"name\": \"x\"}, {\"priority\": 1, \"name\": \"x\"}, {\"priority\": 1, \"name\": \"a\"}]\n    assert [r[\"name\"] for r in sort_records(tied)] == [\"a\", \"x\", \"x\"]\n\n    assert sort_records(data, descending_priority=False)[-1][\"priority\"] == 1\n    print(\"ok\")\n\n\nif __name__ == \"__main__\":\n    main()",
        "checks": [
          "能否解释为什么 sorted 返回新列表而 list.sort 返回 None",
          "混合 None 与字符串时是否不再抛 TypeError 且缺失值排到末尾",
          "同名同优先级的两条记录是否保持输入中的相对次序",
          "是否用元组 key 一次完成两级比较，而不是排序两遍"
        ],
        "hints": [
          "把「缺失」编码成元组的第一个分量，让它天然排在有值者之后，而不是在排序后手工搬移",
          "想清楚降序怎么实现：取负只适用于数值，非数值字段要先转成可比较的替代值"
        ]
      }
    ]
  },
  "02-03-05": {
    "concept": {
      "oneLine": "能反复交出遍历器的叫可迭代对象，自己记着走到哪儿的才叫迭代器",
      "points": [
        "可迭代对象只承诺 iter() 能返回迭代器；迭代器还承诺自己有 __next__ 且 iter() 返回自身",
        "list 每次 iter() 都造一个新迭代器，所以能反复遍历；生成器返回 self，只能走一次",
        "迭代器耗尽后不重置，继续 next() 一直抛 StopIteration，遍历第二次得到空而非报错",
        "判断标准是一行代码：iter(obj) is obj，为真说明位置状态存在对象自己身上"
      ],
      "terms": [
        {
          "name": "可迭代对象",
          "def": "实现 __iter__ 的对象，只负责生产迭代器，本身不必记录遍历位置"
        },
        {
          "name": "迭代器",
          "def": "实现 __next__ 且 __iter__ 返回自身的对象，持有唯一一份游标"
        },
        {
          "name": "一次性消费",
          "def": "数据在第一次遍历时被抽干，后续遍历只能拿到空结果"
        },
        {
          "name": "物化",
          "def": "把惰性序列整体取进列表，用内存换取可重复遍历能力"
        }
      ]
    },
    "principle": {
      "body": "这两个概念的区别不在名字，而在「谁持有遍历位置」。可迭代对象只承诺调用 iter() 能得到迭代器；迭代器承诺两件事：自己有 __next__，且 iter() 返回自身。for 只依赖前者，因此任何可迭代对象都能进 for；迭代器额外把「走到哪了」这个可变状态放在自己身上，这份状态只有一份，所以只能被消费一次。\n\nlist 的 __iter__ 每次调用都新建 list_iterator，把列表引用与初始下标装进去。三个 for 同时遍历同一个 list，是三个互不相干的迭代器各自记位置。生成器函数返回的对象本身就是迭代器，__iter__ 返回 self，游标存在帧对象里；第二次 for 时游标已在末尾，第一次 next() 立刻抛 StopIteration，for 当作正常结束，循环体一次都不执行。危险在于「空结果」不报错——下游算出 0，错误被推到很远的地方才暴露。\n\n这种分层是刻意的。若让容器自己持游标，嵌套遍历同一容器会互相踩：内层结束会把外层位置也推到末尾。把位置抽到独立迭代器后，同一份数据支持任意多个并发遍历，容器只需保证 iter() 能造出新游标。代价是出现两种对象，且对生成器这类双角色对象，使用者必须记得它只有一份状态。语言不提供统一重置接口：对无限流，重置本身无法实现。\n\n可验证判断：iter(lst) is lst 为 False，iter(gen) is gen 为 True；把同一个 gen 传给两个函数各遍历一次，第二次拿到空；有 len() 不代表可重复遍历。工程上只有一个方向：在函数边界约定入参能否重复消费，需要两遍就显式物化并写明代价。",
      "source": null,
      "pitfalls": [
        "把生成器存进属性或全局变量当缓存，第二次读取拿到空，业务静默返回零值",
        "函数入参可能是列表也可能是生成器，按容器写法遍历两遍，只有列表那条路径正确",
        "用 list(it) 判断迭代器是否为空，这一取就把数据抽干，后续逻辑全部落空",
        "以为迭代器耗尽后再 next() 会返回 None，实际一直抛 StopIteration，循环外的调用直接中断"
      ]
    },
    "objective": [
      {
        "id": "02-03-05-o1",
        "q": "区分「可迭代对象」与「迭代器」的判据，下列哪一项是对的？",
        "options": [
          "有 __iter__ 的是迭代器，有 __next__ 的是可迭代对象",
          "可迭代对象只要求 iter() 能取到迭代器，迭代器还要求自己有 __next__ 且 iter() 返回自身",
          "能放进 for 的就是迭代器，其余是可迭代对象",
          "两者是同义词，只是不同版本文档的叫法不同"
        ],
        "answer": 1,
        "explain": "A 把两个协议的名字对调了；C 用「能不能进 for」作判据，而 for 只要求可迭代，几乎所有容器都满足，无法区分两者；D 抹掉了「位置状态归谁持有」这个关键差别。B 才是准确定义。",
        "tag": "concept"
      },
      {
        "id": "02-03-05-o2",
        "q": "为什么同一个 list 能被反复遍历，而生成器不行？",
        "options": [
          "因为 list 自己实现了 __next__ 而生成器没有",
          "因为 list 每次把元素复制进新迭代器，生成器只存引用",
          "因为 list 的 __iter__ 每次返回新的独立迭代器，而生成器的 __iter__ 返回 self，只有一份位置状态",
          "因为生成器只能用于一次推导式，之后会被立即回收"
        ],
        "answer": 2,
        "explain": "A 说反了，list 本身没有 __next__，它只提供 __iter__；B 用复制解释重复遍历，真正原因是位置状态是否独立；D 编了个不存在的回收机制。C 才对。",
        "tag": "principle"
      },
      {
        "id": "02-03-05-o3",
        "q": "写 it = iter(data) 后把 it 分别传给两个都要完整遍历的函数，通常会发生什么？",
        "options": [
          "两次都能拿到全部元素，因为 iter() 会重置位置",
          "第二次抛 StopIteration，程序在循环外中断",
          "第二次只拿到剩余元素，两份结果拼起来正好不重不漏",
          "第二次拿到空序列，函数通常静默返回空结果而不是报错"
        ],
        "answer": 3,
        "explain": "A 误以为 iter() 会重置，实际对迭代器返回的是它自身；B 空迭代在 for 里不会抛异常，StopIteration 被 for 吞掉；C 只有在第一次没走完时才成立，而两侧都做了完整遍历。D 才对。",
        "tag": "pitfall"
      },
      {
        "id": "02-03-05-o4",
        "q": "下面代码四次打印分别是什么？\ndata = [10, 20, 30]\nit = iter(data)\nprint(next(it))\nprint(sum(it))\nprint(sum(it))\nprint(next(it, 'done'))",
        "options": [
          "10 / 50 / 0 / done",
          "10 / 60 / 60 / 30",
          "10 / 50 / 0 / 抛 StopIteration",
          "10 / 50 / 50 / done"
        ],
        "answer": 0,
        "explain": "B 把已经取走的 10 又算了一次，还忽略了默认值语义；C 忘记 next 的第二个参数正是耗尽时的默认返回；D 以为迭代器耗尽后能重放。A 是逐行执行的真实结果。",
        "tag": "practice"
      },
      {
        "id": "02-03-05-o5",
        "q": "某个函数要读同一份数据两遍（第一遍统计、第二遍输出），入参既可能是列表也可能是生成器，最合适的写法是？",
        "options": [
          "直接把入参当容器，用两个 for 各遍历一次",
          "在函数入口用一次 list() 物化，并在文档里写明内存代价",
          "先调用 iter() 保存返回值，两次都用它遍历",
          "用 tee 分流成两个迭代器，两遍都比较省内存"
        ],
        "answer": 1,
        "explain": "A 对列表成立、对生成器第二遍就空，行为取决于入参类型；C 只是拿到同一个迭代器，第二遍照样为空；D 的 tee 在两条分支进度差很大时要缓存差值，两次完整遍历结束时缓存等价于全量物化，收益消失且更难推理。B 对。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "02-03-05-s1",
        "task": "实现 reiterable 函数：接收任意可迭代对象，若入参是自身迭代器（只能消费一次）则物化成列表并返回，否则原样返回；再用断言验证生成器与列表两条路径在两次遍历下都能拿到完整结果。",
        "scaffold": "def reiterable(data, verbose=False):\n    # 判断入参是否可重复遍历\n    pass\n\n\ndef total(values):\n    return sum(values)\n\n\ndef dump(values):\n    return list(values)\n\n\nif __name__ == \"__main__\":\n    gen = (x * x for x in range(4))\n    print(total(reiterable(gen)))",
        "solution": "def reiterable(data, verbose: bool = False):\n    \"\"\"保证返回值可被重复遍历；对一次性迭代器显式物化并说明代价。\"\"\"\n    try:\n        iterator = iter(data)\n    except TypeError as exc:\n        raise TypeError(\"入参必须可迭代\") from exc\n\n    if iterator is not data:\n        return data\n\n    materialized = list(data)\n    if verbose:\n        print(f\"入参是一次性迭代器，已物化 {len(materialized)} 个元素\")\n    return materialized\n\n\ndef total(values) -> int:\n    return sum(values)\n\n\ndef dump(values) -> list:\n    return list(values)\n\n\ndef main() -> None:\n    data = [1, 2, 3]\n    assert reiterable(data) is data\n    assert total(reiterable(data)) == total(dump(reiterable(data)))\n\n    gen = (value * value for value in range(4))\n    safe = reiterable(gen, verbose=True)\n    assert total(safe) == 14\n    assert dump(safe) == [0, 1, 4, 9]\n    assert dump(safe) == [0, 1, 4, 9], \"物化之后必须能重复遍历\"\n\n    iterator_only = iter([5, 6])\n    assert reiterable(iterator_only) == [5, 6]\n\n    try:\n        reiterable(42)\n    except TypeError:\n        pass\n    else:\n        raise AssertionError(\"不可迭代对象必须报 TypeError\")\n    print(\"ok\")\n\n\nif __name__ == \"__main__\":\n    main()",
        "checks": [
          "能否用 iter(obj) is obj 一行说清判据，而不是靠类型名判断",
          "列表路径是否原样返回、没有多余复制",
          "生成器路径在两次 sum 或 list 之后结果是否一致",
          "不可迭代入参是否抛出明确的 TypeError 而不是让 iter 的原始报错穿透"
        ],
        "hints": [
          "先想：谁持有游标？持有游标的那个对象被遍历一次之后就废了",
          "把判断写成 iter(x) is x，这比检查任何类型名都可靠"
        ]
      }
    ]
  },
  "02-03-06": {
    "concept": {
      "oneLine": "读出子序列时得到新对象，写回子序列时改的却是原容器本身",
      "points": [
        "切片读取按索引规则复制出被选中的元素，原容器一字不改，元素仍是同一批引用",
        "切片赋值把右侧物化成列表后替换被切出的区间，步长为 1 时可增可删，长度不必相等",
        "带步长的扩展切片赋值要求右侧长度与切出长度严格相等，否则抛 ValueError",
        "越界切片被截断成空或短片段而不报错，越界单索引则抛 IndexError"
      ],
      "terms": [
        {
          "name": "浅拷贝",
          "def": "只复制容器这一层，元素仍是原对象，改动内层可变对象会互相可见"
        },
        {
          "name": "扩展切片",
          "def": "带步长的切片形式，赋值时不允许改变被切区间的长度"
        },
        {
          "name": "切片赋值",
          "def": "用右侧可迭代对象替换指定区间的写操作，可改变容器长度"
        },
        {
          "name": "memoryview",
          "def": "对缓冲区做零拷贝视图的包装对象，切片产生视图而非副本"
        }
      ]
    },
    "principle": {
      "body": "同一个方括号语法在读和写两个位置走的是不同方法。读 lst[i:j:k] 时调用 __getitem__ 并传入切片对象，内置列表用切片自己的归一化规则换算起止与步长：步长为 0 抛 ValueError；步长为负时默认起止点整体翻转；越界下标被夹到合法边界，所以 lst[6:100] 得到空列表。换算完成后按步长复制引用到新列表，切片一定是新对象，里面的元素还是原来那些对象。\n\n写的时候调用 __setitem__，语义完全不同：先把右侧整体取成列表，再用它替换被切出的那一段。步长为 1 时允许改变长度——右侧更长就是插入，右侧为空就是删除，等价于 del 那段区间；带步长时不允许改变长度，右侧个数必须与被切出的位置数严格相等，否则抛 ValueError。原因是步长不为 1 时选中位置不连续，无法用连续内存替换，长度一变还得挪动。\n\n设计动因是让「取子序列」和「改子序列」共享一套索引语法，并把改变长度的能力收敛到显式赋值。代价是同一语法两侧含义相反：读是复制，写是变异；lst[:] = other 会原地替换掉调用方持有的列表内容，所有别名都会看到变化——这与 lst = other 只是把名字重新绑定到另一个对象，完全不同。\n\n边界：lst[:] 只复制一层，内层列表仍共享；字符串与元组切片返回同类型新对象；memoryview 是反例，它的切片是视图，改视图等于改原始缓冲区。可验证判断：a = b[:] 之后 a is b 为 False 但 a[0] is b[0] 为 True；lst 有 6 个元素时 lst[::2] = [1] 抛 ValueError。",
      "source": null,
      "pitfalls": [
        "把 lst[:] 当成深拷贝，改内层列表后发现原数据也被改了",
        "对带步长的切片做不等长赋值，抛 ValueError 才发现规则与普通切片赋值不同",
        "用 lst[:] = new 替换内容，以为只影响局部，实际所有别名都变了",
        "对大 bytes 反复切片处理，每一刀都复制一份，内存峰值成倍上涨"
      ]
    },
    "objective": [
      {
        "id": "02-03-06-o1",
        "q": "切片读取与切片赋值在语义上的根本区别是什么？",
        "options": [
          "两者都会修改原列表，只是返回值不同",
          "切片赋值只允许等长替换，切片读取允许任意长度",
          "读取生成新对象且不动原容器，赋值原地替换被切区间并可改变长度",
          "切片是原容器的视图，赋值改的是视图背后的缓冲区"
        ],
        "answer": 2,
        "explain": "A 误以为读取也会改原容器；B 说反了，正是切片赋值在步长为 1 时允许改变长度；D 把列表切片当成视图，实际它是新建的列表。C 才是两者的正确分工。",
        "tag": "concept"
      },
      {
        "id": "02-03-06-o2",
        "q": "为什么 lst[100] 抛 IndexError，而 lst[6:100] 在只有三个元素时却不报错？",
        "options": [
          "单索引越界算错误，切片边界会被截断到合法范围而不报错",
          "切片会先检查长度，超界时返回 None",
          "切片走的是另一套对象类型，根本不做边界检查",
          "只有步长为负数时切片才做边界处理"
        ],
        "answer": 0,
        "explain": "B 返回的是空列表或截断结果，绝不是 None；C 切片确实处理边界，只是策略选成截断；D 步长不决定是否截断，lst[6:100:-1] 同样得到空列表。A 才对。",
        "tag": "principle"
      },
      {
        "id": "02-03-06-o3",
        "q": "lst 有 6 个元素时执行 lst[::2] = [1, 2, 3]，会发生什么？",
        "options": [
          "把前三个位置分别替换成 1、2、3，其余保留",
          "抛 ValueError，扩展切片赋值的右侧长度必须与切出长度相同",
          "正常执行，多余元素被追加到列表末尾",
          "抛 TypeError，因为带步长的切片不允许赋值"
        ],
        "answer": 1,
        "explain": "A 把步长为 1 的规则套到了扩展切片上；C 赋值不会追加元素到末尾；D 语法上合法，lst[::2] = [...] 是允许的写法。真正原因是长度不匹配，报的是 ValueError，B 对。",
        "tag": "pitfall"
      },
      {
        "id": "02-03-06-o4",
        "q": "下面代码两次打印分别是什么？\na = [1, 2, 3]\nb = a[:]\nc = a\nb[0] = 99\nprint(a, b)\nc[1] = 88\nprint(a, b, c)",
        "options": [
          "两次都是 [1, 2, 3] 与 [99, 2, 3]，最后 c 仍是 [1, 2, 3]",
          "第一次 [99, 2, 3] 两次相同，三行打印完全一致",
          "第二次打印 [1, 2, 3] [99, 2, 3] [1, 2, 3]",
          "第一次 [1, 2, 3] [99, 2, 3]，第二次 [1, 88, 3] [99, 2, 3] [1, 88, 3]"
        ],
        "answer": 3,
        "explain": "A 与 C 都以为 c 是副本，实际 c 只是贴在同一个列表上的另一个名字；B 把 b 的修改算回到 a 上，而 a[:] 建的是新容器。D 才符合浅拷贝与别名的区别。",
        "tag": "practice"
      },
      {
        "id": "02-03-06-o5",
        "q": "函数收到一个很大的 bytes，需要按每 100 字节切块交给下游逐块处理，最合适的是？",
        "options": [
          "用 memoryview 包一层后切片，得到零拷贝视图再按偏移处理",
          "直接用 buf[i:j] 逐块切片，代码最短",
          "先 buf = buf[::1] 复制一份再切，避免改到原数据",
          "用 list(buf) 摊成整数列表再逐块拼回 bytes"
        ],
        "answer": 0,
        "explain": "B 每切一次复制一份，累计等于把整个缓冲区又搬了一遍；C 的 [::1] 本身只是复制，对「避免修改」没有帮助；D 把字节摊成上百万个整数对象，内存放大数十倍。A 是唯一不复制正文的做法。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "02-03-06-s1",
        "task": "实现 chunked_view 用 memoryview 对大 bytes 做零拷贝分块并在每块上读首字节，再实现 shallow_trap 演示 lst[:] 只复制一层导致的联动修改，最后用断言验证视图不复制数据、浅拷贝会互相影响。",
        "scaffold": "def chunked_view(buf, size):\n    pass\n\n\ndef shallow_trap():\n    pass\n\n\nif __name__ == \"__main__\":\n    data = bytes(range(250))\n    print([len(chunk) for chunk in chunked_view(data, 100)])",
        "solution": "def chunked_view(buf: bytes, size: int) -> list:\n    \"\"\"用 memoryview 分块，块是视图不是副本，不复制正文。\"\"\"\n    if size \u003c= 0:\n        raise ValueError(\"size 必须为正整数\")\n    view = memoryview(buf)\n    return [view[offset:offset + size] for offset in range(0, len(view), size)]\n\n\ndef shallow_trap() -> tuple[list, list]:\n    \"\"\"演示 lst[:] 只复制一层：内层列表仍被两个容器共享。\"\"\"\n    inner = [1, 2]\n    original = [inner, inner]\n    copied = original[:]\n    copied[0].append(99)\n    return original, copied\n\n\ndef main() -> None:\n    data = bytes(range(250))\n    chunks = chunked_view(data, 100)\n    assert [len(chunk) for chunk in chunks] == [100, 100, 50]\n    assert bytes(chunks[0]) == data[:100]\n    assert chunks[0].obj is data, \"视图必须指回原缓冲区，说明没有复制\"\n    assert chunks[1][0] == 100\n\n    try:\n        chunked_view(data, 0)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError(\"size 为 0 必须报错\")\n\n    original, copied = shallow_trap()\n    assert original[0] is copied[0], \"内层仍是同一个列表\"\n    assert original[0] == [1, 2, 99]\n    assert len(original) == 2 and len(copied) == 2\n\n    plain = [1, 2, 3]\n    clone = plain[:]\n    clone[0] = 0\n    assert plain == [1, 2, 3] and clone == [0, 2, 3]\n\n    slots = [0, 1, 2, 3, 4, 5]\n    try:\n        slots[::2] = [9, 9, 9]\n    except ValueError:\n        pass\n    else:\n        raise AssertionError(\"扩展切片赋值长度不等必须报错\")\n    print(\"ok\")\n\n\nif __name__ == \"__main__\":\n    main()",
        "checks": [
          "能否说清为什么 memoryview 切片不复制而 bytes 切片复制",
          "分块结果的长度序列是否为 100、100、50，末块不丢",
          "shallow_trap 是否证明内层列表被两个容器共享",
          "扩展切片赋值长度不等时是否确实抛 ValueError"
        ],
        "hints": [
          "把「读切片」和「写切片」当成两个不同的方法去看，别用一个直觉覆盖两种语义",
          "验证零拷贝不要数内存，直接看视图的 obj 属性是不是原始缓冲区"
        ]
      }
    ]
  },
  "02-04-01": {
    "concept": {
      "oneLine": "变量只是命名空间里指向对象的键，赋值改的是绑定不是数据",
      "points": [
        "名字存在命名空间字典或帧的局部槽里，值是对象地址，赋值只写这个槽位",
        "id() 返回对象地址且存活期内不变，is 比较地址，== 调用 __eq__ 比较内容",
        "调用函数时形参拿到同一对象的又一个引用，能不能改到调用方取决于对象是否可变",
        "小整数与编译期常量字符串会被复用，is 在这些类型上做等值判断随时可能翻车"
      ],
      "terms": [
        {
          "name": "绑定（binding）",
          "def": "把一个名字写进命名空间并指向某个对象，改名不改对象"
        },
        {
          "name": "对象身份",
          "def": "对象在内存中的唯一标识，CPython 用地址表示，id 与 is 都基于它"
        },
        {
          "name": "驻留（interning）",
          "def": "小整数与部分字符串被复用为同一对象，省内存却让身份比较失去意义"
        },
        {
          "name": "按对象引用传递",
          "def": "函数收到的是对象引用而非副本，副作用由对象的可变性决定"
        }
      ]
    },
    "principle": {
      "body": "在 CPython 里，名字不占对象的存储，它只是命名空间字典（模块的 __dict__、类体的 __dict__、函数帧里的局部槽）中的一个键，值是指向堆上对象结构的指针。语句 a = [1, 2] 分两步完成：先创建列表对象，再把它的地址写进名为 a 的槽位。因此 b = a 只是把这个地址复制到另一个槽位，引用计数加一，没有任何对象被复制。id() 返回的就是这个地址，CPython 保证它在对象存活期间不变；is 直接比较两个地址；== 则调用 __eq__ 比较内容。\n\n对象的存活由对象头部的引用计数决定：新增绑定加一，重新绑定、离开作用域或 del 时减一，归零即释放；互相引用的环形结构计数永不为零，需要分代 GC 兜底。函数调用遵循同一条规则，形参只是同一个对象的又一个名字，所以 f(lst) 内部执行 append 在调用方可见，而 f(lst) 内部执行 lst = [] 只让形参改绑到新对象，调用方的名字一动不动。\n\n这样设计是为了让 int、str、list、函数、类共享一套语义，不必像 C++ 那样维护值语义与引用语义两套规则，赋值、传参、返回、容器存储全部退化成指针拷贝。代价是隔离必须显式申请：需要独立副本时得调用 copy 或重建，语言不会替你做防御性拷贝，读到 b = a 就默认隔离会在嵌套结构上直接出错。\n\n边界有两处。其一是驻留：区间 [-5, 256] 内的小整数与编译期可确定的短字符串会被复用，a = 256 与 b = 256 得到同一个对象，换成 1000 就可能不同，所以 is 只适合与 None 这类单例比较，不能用来判等值。其二是 += 的双重身份：列表实现了原地加法，a += [3] 走就地扩展，所有别名同时看见；没有该协议的类型退化成 a = a + b 并产生新对象。验证方式很直接：a = [1]; b = a; b += [2]; 观察 len(a) 与 id(a)，再把 b += [2] 换成 b = b + [2] 重跑一次做对比。",
      "source": null,
      "pitfalls": [
        "对列表写 b = a 后就当拿到了副本，修改 b 时 a 一起变，线上数据被联动改掉才发现",
        "用 is 比较整数或字符串，小值驻留让测试通过，真实数据量一大判定就翻转，故障极难复现",
        "在函数里对形参重新赋值以为能清空调用方的列表，实际只是改了局部名字的绑定，调用方毫无变化"
      ]
    },
    "objective": [
      {
        "id": "02-04-01-o1",
        "q": "关于 Python 中变量名与对象的关系，下列说法正确的是哪一项？",
        "options": [
          "变量是一块固定内存，赋值把数据抄进这块内存",
          "变量保存对象的值副本，是一个自动管理的引用计数包装",
          "变量是命名空间里的键，赋值把该键重新绑定到对象，对象本身不动",
          "变量保存对象地址，等价于 C 的指针，可以直接参与指针算术"
        ],
        "answer": 2,
        "explain": "A 把名字当成内存盒子，是 C 语言值语义的直觉，Python 的名字里没地方存数据；B 把引用计数机制与赋值语义搅在一起，赋值既不复制值也不额外计数；D 见过一半，名字确实存地址，但不能做指针算术，也没有取地址语法。C 正确：名字是命名空间的键，赋值只改绑定关系。",
        "tag": "concept"
      },
      {
        "id": "02-04-01-o2",
        "q": "CPython 依靠引用计数管理对象生命周期，下列描述与它的实际行为一致的是？",
        "options": [
          "每次新增绑定让计数加一，计数归零立即释放，环形结构靠循环 GC 兜底",
          "计数归零后对象延迟到下一次回收周期才统一释放，平时只做标记",
          "引用计数只统计函数形参，模块级名字与容器元素不计入",
          "对象一旦被创建，计数在存活期内只增不减，直到程序退出"
        ],
        "answer": 0,
        "explain": "B 描述的是分代回收的清理时机，混淆了两套机制，计数归零是即时释放；C 把计数范围缩到形参，模块字典与容器里的引用同样计数；D 与事实相反，重新绑定、离开作用域与 del 都会让计数下降。A 才是真实行为：计数驱动释放，环形结构留给循环 GC。",
        "tag": "principle"
      },
      {
        "id": "02-04-01-o3",
        "q": "下面这行判断在真实项目里最可能导致什么后果？写成 if value is 1000: 之后进入分支。",
        "options": [
          "语法错误，is 的右侧只允许写 None",
          "每次都会抛 TypeError，因为整数不支持身份比较",
          "只在 32 位解释器上出错，64 位环境下永远正确",
          "结果依赖整数对象是否被复用，同一段代码可能时对时错"
        ],
        "answer": 3,
        "explain": "A 误判语法，is 两侧可以是任意表达式；B 混淆了类型检查与身份比较，is 对整数完全合法；C 把问题归给字长，真正的变量是对象有没有被驻留复用，与位数无关。D 说明真实风险：字面量是否共享对象不可依赖，判定会随数值改变而翻转。",
        "tag": "pitfall"
      },
      {
        "id": "02-04-01-o4",
        "q": "执行下面这段代码，输出的两个数字是什么？\na = [1, 2]\nb = a\nb += [3]\nc = a + [4]\nprint(len(a), len(c))",
        "options": [
          "2 4",
          "3 4",
          "2 3",
          "3 3"
        ],
        "answer": 1,
        "explain": "A 认为 += 会新建列表，但列表实现了原地加法协议，a 也会变成三项；C 以为 c 与 a 指向同一个对象，实际上 + 一定返回新列表，长度是 4；D 在两个环节都判错。B 才对：a 被就地扩到三项，c 是独立的新列表长度 4。",
        "tag": "practice"
      },
      {
        "id": "02-04-01-o5",
        "q": "一个函数需要在不影响调用方的前提下修改传入的二维列表，最稳妥的做法是？",
        "options": [
          "在函数开头写 lst = list(lst)，之后照常修改 lst",
          "直接用 lst 修改，序列类型作为参数天然按值传递",
          "先做能穿透内层的复制，或改为返回新结构而不碰入参",
          "用 global 声明参数名，让函数持有独立的全局副本"
        ],
        "answer": 2,
        "explain": "A 只复制了外层，内层子列表仍与调用方共享，改内层照样穿透；B 与语言事实相反，传的是对象引用而不是值；D 把 global 当拷贝手段，它只改变名字的解析位置。C 才是正确方向：要么深一层的复制，要么用返回值代替副作用。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "02-04-01-s1",
        "task": "实现两个函数：一个对列表原地追加并返回同一对象，另一个返回追加后的新列表。再写一个验证函数，用 id 与断言证明前者被别名看见、后者不碰入参。",
        "scaffold": "def append_in_place(target, item):\n    # 在这里补全：原地追加，并返回同一个对象\n    pass\n\n\ndef extended_copy(target, item):\n    # 在这里补全：返回新列表，入参保持不变\n    pass\n\n\ndef reference_trace():\n    original = [1, 2]\n    alias = original\n    # 在这里补全：调用上面两个函数，用 assert 校验别名与入参\n    return original\n\n\nif __name__ == '__main__':\n    print(reference_trace())",
        "solution": "def append_in_place(target, item):\n    # 原地追加并返回同一对象，用于观察别名可见性。\n    target.append(item)\n    return target\n\n\ndef extended_copy(target, item):\n    # 返回新列表，绝不触碰入参。\n    return target + [item]\n\n\ndef reference_trace():\n    original = [1, 2]\n    alias = original\n    before_id = id(alias)\n    append_in_place(alias, 3)\n    assert original == [1, 2, 3], '原地操作应当被别名看见'\n    assert id(alias) == before_id, '原地操作不应替换对象'\n    fresh = extended_copy(original, 4)\n    assert original == [1, 2, 3], '返回新列表不应改动入参'\n    assert fresh is not original, '返回值必须是另一个对象'\n    return original, fresh\n\n\nif __name__ == '__main__':\n    print(reference_trace())",
        "checks": [
          "能否用 id() 说明原地追加前后是同一个对象",
          "能否解释为什么 extended_copy 不会让 original 变成四项",
          "断言是否同时覆盖了别名可见与入参不变两个方向"
        ],
        "hints": [
          "先想清楚两个函数里哪一个会写下同一个列表对象的内部数组",
          "before_id 要在调用之前取，否则断言永远成立"
        ]
      }
    ]
  },
  "02-04-02": {
    "concept": {
      "oneLine": "浅拷贝复制外层指针，深拷贝递归重建并用 memo 保证环形结构收敛",
      "points": [
        "浅拷贝只新建外层容器，元素仍是原来那些对象，改内层会从两个容器同时看见",
        "深拷贝递归复制每一层，并按对象 id 登记已复制的副本，环形引用因此能终止",
        "切片、list(d)、dict(d)、copy.copy 都是浅拷贝，b = a 根本不是拷贝",
        "不可变原子在深拷贝中直接返回原对象，不产生新实例"
      ],
      "terms": [
        {
          "name": "浅拷贝",
          "def": "只复制容器本身的指针数组，元素对象一个都不新建"
        },
        {
          "name": "深拷贝",
          "def": "递归复制整张对象图，副本与原图不共享任何可变节点"
        },
        {
          "name": "memo 表",
          "def": "按 id 记录已复制对象的字典，是深拷贝处理环形结构的依据"
        },
        {
          "name": "__deepcopy__",
          "def": "自定义类可实现的钩子，接管本类型在深拷贝中的复制方式"
        }
      ]
    },
    "principle": {
      "body": "copy.copy 的行为由对象类型决定：列表走 list.copy，新建一个列表对象并把源列表内部的指针数组逐项复制，元素对象一个都不新建；字典与集合同理，只重建哈希表并填入键值指针。所以浅拷贝的成本是 O(n) 次指针拷贝，与元素本身多大毫无关系，一个装着十个大字典的列表做浅拷贝依然很便宜。\n\ncopy.deepcopy 走另一条路：先按类型查模块内的复制分派表选出复制函数，进入复制前先看 memo 字典里有没有这个对象的 id，有就直接返回已建好的副本，没有才创建新对象、登记进 memo，然后递归处理成员。memo 是它能处理环形结构的唯一原因：A 引用 B、B 又引用 A 时，第二次遇到 A 会命中 memo 并返回副本，递归不会无限展开。对 int、str、None 这类不可变原子，深拷贝直接返回原对象；tuple 只有在所有元素都被原样返回时才复用自身，否则重建。\n\n语言把两档能力分开，是因为代价差异悬殊：浅拷贝只与元素个数有关，深拷贝与整张对象图的规模、深度有关，可能把一个 O(n) 操作放大成遍历全图。默认入口（切片、构造函数、copy.copy）统一选便宜的浅档，把昂贵的深档做成显式函数，等于把成本决策交回给写代码的人。自定义类可以通过 __copy__ 与 __deepcopy__ 精确控制这两条路径，用哪个档位成了可读的代码意图。\n\n失效边界集中在三处：深拷贝无法复制打开的文件、套接字、线程锁这类持有外部资源的对象，遇到会直接抛错；memo 的语义是同一个对象只复制一次，所以指向同一子对象的两个槽位在副本里仍指向同一个新子对象，这不是漏复制，而是保持了原图的共享结构；所谓隔离也不绝对，副本里若含模块级全局对象，改它照样穿透。验证方式：a = [[1], [2]]，让 b = a[:] 后执行 b[0].append(9) 再看 a；换成深拷贝重跑，并用 id(a[0]) == id(b[0]) 判断内层是否同一个对象；再造一个自引用列表 lst.append(lst) 交给深拷贝，确认它返回而不是抛递归错误。",
      "source": null,
      "pitfalls": [
        "对嵌套列表用 a[:] 或 list(a) 后就当隔离完成，内层子列表仍是共享对象，改一个等于改两个",
        "把深拷贝当成通用传递与持久化手段，遇到文件句柄、锁、套接字直接抛错，大对象图的耗时也远超预期",
        "在 __deepcopy__ 里忘了把新对象登记进 memo，环形结构会退化成无限递归直到抛递归错误"
      ]
    },
    "objective": [
      {
        "id": "02-04-02-o1",
        "q": "下列操作中，真正产生了新的容器对象的是哪一个？",
        "options": [
          "b = a，其中 a 是一个列表",
          "b = a[:]，其中 a 是一个列表",
          "b = a，随后执行 b is a 做检查",
          "b = a，并把 a 当作实参传进函数"
        ],
        "answer": 1,
        "explain": "A 只是新增一个绑定，两个名字指向同一对象；C 改变不了任何事实，身份检查本身不产生新对象；D 传参同样只复制引用，函数内形参与实参是同一个列表。B 用切片新建了外层列表，虽然元素仍共享，但容器确实是新的。",
        "tag": "concept"
      },
      {
        "id": "02-04-02-o2",
        "q": "深拷贝能处理自引用列表（执行 lst.append(lst) 之后再复制）而不无限递归，关键原因是？",
        "options": [
          "解释器检测到递归深度上限后会自动截断循环",
          "列表类型会把自引用元素单独跳过，不参与复制",
          "深拷贝先把整张对象图转成文本再反序列化回来",
          "已复制的对象按 id 登记在 memo 表里，第二次遇到直接返回副本"
        ],
        "answer": 3,
        "explain": "A 把递归错误当成正常机制，截断会丢数据而不是完成复制；B 捏造了跳过规则，元素不会因为自指被豁免；C 混淆了实现，深拷贝不走文本序列化，也不要求对象可序列化。D 才是关键：memo 让递归在环形结构上收敛。",
        "tag": "principle"
      },
      {
        "id": "02-04-02-o3",
        "q": "同事写下 b = copy.copy(a)，其中 a 是 [[1, 2], [3, 4]]，随后修改 b[0][0]。后果是什么？",
        "options": [
          "a[0][0] 一起被改，因为内层子列表仍是同一个对象",
          "a 完全不受影响，浅拷贝会递归复制所有层",
          "只有 b[0] 这个槽位被替换，a 的内层长度随之变化",
          "抛 ValueError，浅拷贝遇到嵌套结构时直接报错"
        ],
        "answer": 0,
        "explain": "B 把 copy.copy 当成深拷贝，两者档位不同；C 描述的是整体替换一个槽位，与修改内层元素不是一回事；D 捏造异常，浅拷贝对嵌套结构照样能正常完成。A 才对：外层是新的、内层是旧的，改动会从两个容器同时看见。",
        "tag": "pitfall"
      },
      {
        "id": "02-04-02-o4",
        "q": "执行下列代码，两次打印的结果依次是什么？\nimport copy\na = [[1], [2]]\nb = a[:]\nc = copy.deepcopy(a)\nb[0].append(9)\nprint(a[0], c[0])",
        "options": [
          "[1] [1, 9]",
          "[1, 9] [1, 9]",
          "[1, 9] [1]",
          "[1] [1]"
        ],
        "answer": 2,
        "explain": "A 把两个副本的效果弄反了，切片会传递修改、深拷贝会隔离修改；B 以为深拷贝也共享内层元素；D 以为切片同样隔离。C 正确：b 的内层就是 a[0]，追加可见；c 的内层是独立副本，仍是 [1]。",
        "tag": "practice"
      },
      {
        "id": "02-04-02-o5",
        "q": "要在多线程之间传递一份只读配置结构，内部是多层嵌套字典，且不能因为改副本而影响原配置。最合适的选择是？",
        "options": [
          "直接传引用，靠约定禁止修改，这样性能最好",
          "用 copy.copy 逐层复制，每层都调用一次",
          "把配置转成 JSON 字符串传过去，接收方再解析回来",
          "用 copy.deepcopy 一次复制整棵结构，或改用不可变映射"
        ],
        "answer": 3,
        "explain": "A 只靠口头约定，任何一处越界写入都会污染全局配置；B 逐层浅拷贝容易漏层，漏一层就留下共享路径；C 能隔离但要求所有值可 JSON 化，元组与日期对象会失真，还多出编解码开销。D 既保证隔离又保留类型，或从源头用不可变结构消除风险。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "02-04-02-s1",
        "task": "实现两个函数：compare_copy_modes 用浅拷贝与深拷贝各复制一份嵌套列表，修改副本内层后返回原对象是否被污染的布尔对；self_referencing_demo 构造自引用列表，验证深拷贝返回的副本自引用指向自身。",
        "scaffold": "import copy\n\n\ndef compare_copy_modes(original):\n    # 在这里补全：分别浅拷贝与深拷贝，改内层后判断原对象是否被污染\n    # 返回 (浅拷贝是否改到原对象, 深拷贝是否改到原对象)\n    pass\n\n\ndef self_referencing_demo():\n    # 在这里补全：构造自引用列表，深拷贝后断言副本的自引用指向自身\n    pass\n\n\nif __name__ == '__main__':\n    print(compare_copy_modes([[1, 2], [3, 4]]))",
        "solution": "import copy\n\n\ndef compare_copy_modes(original):\n    # 用两个不同的标记，避免判定互相干扰。\n    shallow = copy.copy(original)\n    deep = copy.deepcopy(original)\n    shallow[0].append('via-shallow')\n    deep[0].append('via-deep')\n    shallow_leak = 'via-shallow' in original[0]\n    deep_leak = 'via-deep' in original[0]\n    return shallow_leak, deep_leak\n\n\ndef self_referencing_demo():\n    loop = [1]\n    loop.append(loop)\n    cloned = copy.deepcopy(loop)\n    assert cloned[1] is cloned, '副本的自引用必须指向副本自身'\n    assert cloned[0] == 1, '标量元素应被正常复制'\n    return True\n\n\nif __name__ == '__main__':\n    base = [[1, 2], [3, 4]]\n    shallow_leak, deep_leak = compare_copy_modes(base)\n    print('浅拷贝改到原对象:', shallow_leak)\n    print('深拷贝改到原对象:', deep_leak)\n    print('自引用深拷贝成功:', self_referencing_demo())\n    assert shallow_leak is True\n    assert deep_leak is False",
        "checks": [
          "能否说明浅拷贝为什么会让内层修改穿透到原对象",
          "能否用 id() 证明浅拷贝后内外层元素仍是同一个对象",
          "能否解释 memo 表如何让自引用的深拷贝终止",
          "断言是否覆盖了原对象未被深拷贝改动这一点"
        ],
        "hints": [
          "两个副本要用不同的标记字符串，否则判定会串味",
          "自引用副本的正确形态是 cloned[1] is cloned，而不是指向原始 loop"
        ]
      }
    ]
  },
  "02-04-03": {
    "concept": {
      "oneLine": "函数会不会改动入参必须写进签名与文档，因为形参与实参是同一个对象",
      "points": [
        "形参只是对象的新名字，函数里对可变入参的原地调用会立刻被调用方看见",
        "原地 API 用返回 None 作为信号，返回新对象的写法则保留入参不动",
        "可变默认参数在 def 执行时求值一次并挂在函数对象上，所有调用共享同一份",
        "类型注解只约束形状，不表达是否原地修改，契约要靠命名与文档落字"
      ],
      "terms": [
        {
          "name": "按对象引用传递",
          "def": "调用时把对象引用交给形参，不复制也不重绑定调用方的名字"
        },
        {
          "name": "原地操作",
          "def": "直接修改对象内部状态并返回 None，用返回值标记副作用"
        },
        {
          "name": "可变默认参数",
          "def": "默认值对象随 def 一起创建，挂在函数上被所有调用复用"
        },
        {
          "name": "防御性拷贝",
          "def": "函数主动复制入参以获得隔离，代价是内存与时间开销"
        }
      ]
    },
    "principle": {
      "body": "调用函数时，Python 把实参对象的一个新引用放进形参槽位，形参与实参共享同一个对象，引用计数因此加一；函数返回、栈帧销毁时计数减一。这条规则对 int 和 list 完全一样，区别只在对象自身是否可变：对列表调 append、sort、clear 会写入同一块内部数组，调用方的名字看得见；而对整数执行 x += 1 只是改绑到新的整数对象，调用方的名字看不见。所以函数有没有副作用，在这里等价于函数有没有对可变入参做原地操作。\n\ndef 语句执行时，默认值表达式只求值一次，结果存进函数对象的 __defaults__ 元组，之后每次调用都复用这份对象。默认值是 int、str、None 时看不出问题，是空列表时第一次调用追加的元素会留到第二次、第三次。修复方式是把默认值写成 None，进函数后 if acc is None: acc = []，让每次调用都拿到新列表。关键不在语法糖，而在默认值属于函数对象而非调用帧，它的生命周期和函数一样长。\n\n不自动复制是刻意的：函数可能收到几百万项的列表或一个大字典，无条件防御性拷贝会把每次调用变成 O(n) 的内存开销，而很多场景调用方就是希望就地整理数据，比如原地排序、原地过滤、原地去重。Python 用返回 None 作为原地操作的约定信号，list.sort 返回 None 而不是列表本身，让调用方一眼看出副作用在哪；代价是这条约定不写在语法里，只能靠命名、文档与类型传递，看漏一处就会把共享状态改掉。\n\n边界在于：不可变入参无法被原地修改，函数只能返回新对象，于是同一个签名在不同类型上语义并不一致；用 tuple 冻住列表能让越界写入抛 AttributeError，但冻结只作用在表层，内层若仍是 list 照样可改。验证方式：把函数对象的 __defaults__ 打出来，看默认值是否被某次调用污染；对同一个列表调用两次原地函数，比较 id 是否不变、长度是否变化；把入参换成 tuple 重跑，观察它是抛错还是静默产生副本。",
      "source": null,
      "pitfalls": [
        "用空列表做默认参数收集结果，函数被多次调用后结果互相污染，污染状态藏在函数对象里难以定位",
        "函数内部调用 list.sort 或 dict.update，本意是返回整理后的数据，实际把调用方的数据改了",
        "以为类型注解 list[int] 已经声明了不修改语义，交接时没人看文档，调用方仍按无副作用使用"
      ]
    },
    "objective": [
      {
        "id": "02-04-03-o1",
        "q": "关于 Python 的函数参数传递语义，下列描述准确的是？",
        "options": [
          "传对象引用：形参与实参指向同一对象，能否改到实参取决于对象是否可变",
          "传值：所有实参在调用前都被复制一份，函数内的改动与调用方无关",
          "传引用：形参是实参的别名，函数内重新赋值会改掉调用方的名字",
          "按类型分派：可变对象传引用，不可变对象传值"
        ],
        "answer": 0,
        "explain": "B 描述的是 C 语言的值语义，Python 不做自动复制；C 只对了一半，重新赋值只改形参自己的绑定，动不到调用方的名字；D 编造了分派规则，两种对象走的是同一条路径。A 准确：共享对象，副作用与否取决于对象能否就地修改。",
        "tag": "concept"
      },
      {
        "id": "02-04-03-o2",
        "q": "def f(acc=[]) 里的默认列表，为什么会在多次调用之间保留上次追加的元素？",
        "options": [
          "因为列表是可变的，可变对象在 Python 里具有全局作用域",
          "因为函数返回时解释器缓存了局部变量，下次调用直接恢复",
          "因为默认值在 def 执行时只求值一次，存在函数对象的 __defaults__ 里被复用",
          "因为每次调用都会把参数重新绑定到同一个全局常量"
        ],
        "answer": 2,
        "explain": "A 把可变性错误地等同于全局作用域，局部列表照样可以被释放；B 混淆了栈帧回收与默认值存储，返回值缓存不会复活局部变量；D 说的是全局名字，默认值属于函数对象。C 才是机制：默认值一次性求值，之后每次调用复用同一个对象。",
        "tag": "principle"
      },
      {
        "id": "02-04-03-o3",
        "q": "一个名为 normalize 的函数在内部对入参执行 items.sort()，然后 return items，调用方继续使用自己原来的 items。最可能出问题的地方是？",
        "options": [
          "sort 一定抛 TypeError，因为入参可能不是列表",
          "调用方的 items 已被就地排序，若它同时是别处的缓存或共享状态，顺序被悄悄改掉",
          "sort 返回 None，所以 return items 一定也返回 None",
          "函数返回的是副本，调用方数据不受影响，不存在风险"
        ],
        "answer": 1,
        "explain": "A 只在入参确实是 tuple 时成立，题目场景是列表，不是通用风险点；C 把 sort 的返回值与 items 本身混为一谈，sort 返回 None 但 items 仍是列表；D 与事实相反，sort 是原地操作。B 是真实后果：共享状态被静默改写。",
        "tag": "pitfall"
      },
      {
        "id": "02-04-03-o4",
        "q": "执行下面这段代码，最后打印出来的是什么？\ndef collect(item, bucket=[]):\n    bucket.append(item)\n    return bucket\n\ncollect('a')\ncollect('b')\nprint(collect('c'))",
        "options": [
          "['a']",
          "['b']",
          "['a', 'b', 'c']，并且 collect.__defaults__[0] 仍是空列表",
          "['a', 'b', 'c']，并且 collect.__defaults__[0] 就是同一个列表"
        ],
        "answer": 3,
        "explain": "A 以为每次调用都拿到新的空列表，忽略默认值只求值一次；B 把上次的结果当成本次起点，同样不对；C 看出累积却断言函数对象里的默认值没变，与共享同一对象的事实冲突。D 才对：三次调用写的是同一个列表，__defaults__[0] 也就是它。",
        "tag": "practice"
      },
      {
        "id": "02-04-03-o5",
        "q": "要给一个公共函数设计参数契约：它需要把传入的记录列表按时间排序后返回，并且不能影响调用方的数据。最合适的是？",
        "options": [
          "沿用原地排序后返回入参，少一次复制更省内存",
          "用内置的 sorted 生成新列表返回，命名与文档明确说明不改入参",
          "在函数开头对入参原地排序，然后要求调用方自己再复制一份",
          "把入参标注成 list[int] 类型注解，靠类型系统保证不被修改"
        ],
        "answer": 1,
        "explain": "A 与不影响调用方直接冲突，省下的是复制却换来副作用；C 把复制责任推给调用方，契约反而更模糊；D 误解类型注解能力，注解只描述形状，运行时不拦截修改。B 用 sorted 天然隔离，并把不改入参写进命名与文档。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "02-04-03-s1",
        "task": "实现 summarize_records 与 collect_tag：前者按 score 降序返回新列表且不改动入参，后者用 None 哨兵避免可变默认值跨调用共享，并用断言证明这两条契约。",
        "scaffold": "def summarize_records(records):\n    # 在这里补全：按 score 降序返回新列表，入参保持不变\n    pass\n\n\ndef collect_tag(tag, into=None):\n    # 在这里补全：用 None 哨兵创建每调用独立的结果容器\n    pass\n\n\nif __name__ == '__main__':\n    data = [{'name': 'a', 'score': 3}, {'name': 'b', 'score': 9}]\n    print(summarize_records(data))",
        "solution": "def summarize_records(records):\n    # 按 score 降序返回新列表，绝不改动入参。\n    ordered = sorted(records, key=lambda item: item['score'], reverse=True)\n    snapshot = [dict(item) for item in records]\n    assert ordered is not records, '返回值必须是新列表'\n    assert snapshot == records, '排序不应改动入参内容'\n    return ordered\n\n\ndef collect_tag(tag, into=None):\n    # 可变默认值一律走 None 哨兵，避免跨调用共享。\n    if into is None:\n        into = []\n    into.append(tag)\n    return into\n\n\nif __name__ == '__main__':\n    data = [{'name': 'a', 'score': 3}, {'name': 'b', 'score': 9}]\n    print(summarize_records(data))\n    print('入参仍为:', data)\n    print(collect_tag('x'), collect_tag('y'))\n    assert collect_tag('p') == ['p']",
        "checks": [
          "能否说明 sorted 与原地排序在契约上的差别",
          "断言是否证明入参内容未被改动",
          "能否解释 None 哨兵为什么能消除跨调用共享"
        ],
        "hints": [
          "内置的 sorted 天然返回新列表，先看能不能直接用",
          "核对契约要用调用前后一致的快照，别拿同一个列表自己跟自己比"
        ]
      }
    ]
  },
  "02-04-04": {
    "concept": {
      "oneLine": "弱引用只旁观对象而不延长其生命周期，对象一死引用立刻失效",
      "points": [
        "弱引用不增加目标引用计数，目标被回收后调用引用得到 None",
        "弱值字典适合做旁路缓存：没有别处引用时条目自动消失，缓存不会无界增长",
        "list、dict、tuple、int、str 等内置类型不支持弱引用，自定义类默认支持",
        "只保留弱引用而不留任何强引用的对象会立刻被回收，这是最反直觉的失效方式"
      ],
      "terms": [
        {
          "name": "弱引用",
          "def": "指向对象但不参与引用计数的引用，目标释放后自动置空"
        },
        {
          "name": "WeakValueDictionary",
          "def": "值为弱引用的映射，值被回收时对应条目随之删除"
        },
        {
          "name": "__weakref__ 槽",
          "def": "对象上供弱引用登记的入口，__slots__ 类必须显式声明"
        },
        {
          "name": "缓存泄漏",
          "def": "缓存持有强引用使对象无法回收，内存随插入次数单调上涨"
        }
      ]
    },
    "principle": {
      "body": "weakref.ref(obj) 创建一个独立的小对象，它记录目标地址并把自己挂进目标对象的弱引用链表，但不碰目标的引用计数，因此创建前后 sys.getrefcount 的数值不变。目标计数归零时，释放路径遍历这条链表，把每个弱引用指向置空并依次调用注册的回调，之后 ref() 返回 None。WeakValueDictionary 在此基础上做了一层字典：内部保存键与弱引用的映射，值被回收时通过回调删除对应条目，于是缓存大小随活跃对象数量浮动，而不随插入次数单调增长。\n\n用普通 dict 做缓存，键和值都是强引用：缓存持有对象，对象就永远活着，进程内存只涨不落，这是缓存泄漏的典型形态。理想语义是有人用就留着、没人用就丢掉，而引用计数正好能回答还有没有人用，弱引用就是把这个问题暴露给应用程序的入口。代价是命中不再可预期：条目可能在两次读取之间消失，调用方必须把取到空值当作正常情况处理，不能当成异常。\n\n边界有三处。内置的 list、dict、tuple、int、str 没有 __weakref__ 槽，对它们创建弱引用会抛 TypeError；自定义类默认带这个槽，但一旦声明 __slots__ 就必须显式列出 '__weakref__'。更隐蔽的是把弱引用当强引用用：ref = weakref.ref(HeavyConfig()) 之后临时对象计数已是零，ref() 立刻返回 None，看起来像弱引用失灵，其实是没人持有它。涉及环形引用时回收时机由分代 GC 决定，弱引用失效会推迟到显式回收之后，而不是计数归零的瞬间。\n\n验证手段很直接：定义一个普通类，对比 sys.getrefcount 在创建弱引用前后的数值是否相同；删掉唯一强引用后断言 ref() is None；用弱值字典插入若干对象，删掉一半强引用再看长度与键集合的变化；对 list 尝试创建弱引用，确认抛出的 TypeError 文本，这样就能把可弱引用的类型边界钉死。",
      "source": null,
      "pitfalls": [
        "用普通 dict 缓存昂贵对象，缓存命中越多内存越难释放，进程常驻内存持续攀升",
        "只保留弱引用而不留任何强引用，对象创建后立刻被回收，缓存永远拿不到值",
        "给自定义类加 __slots__ 时忘了写 __weakref__，原本能弱引用的对象突然抛 TypeError"
      ]
    },
    "objective": [
      {
        "id": "02-04-04-o1",
        "q": "弱引用与普通引用的根本区别在于哪一点？",
        "options": [
          "弱引用只能指向不可变对象，普通引用没有类型限制",
          "弱引用访问速度更慢，因为每次都要走一次哈希查找来定位目标",
          "弱引用是线程安全的，普通引用在多线程下会失效",
          "弱引用不增加目标引用计数，目标被回收后引用自动失效"
        ],
        "answer": 3,
        "explain": "A 把可变性与可弱引用性混为一谈，自定义可变类完全可以被弱引用；B 描述的是实现开销而非本质区别，解析弱引用只是一次指针判空；C 编造了线程语义差异，引用计数本身不提供线程安全承诺。D 才是区别所在：不延长生命周期，失效是设计好的结果。",
        "tag": "concept"
      },
      {
        "id": "02-04-04-o2",
        "q": "为一个对象创建弱引用之后，该对象的引用计数会发生什么变化？",
        "options": [
          "加一，因为弱引用同样是一次绑定",
          "不变，弱引用只在目标旁登记，不计入计数",
          "减一，弱引用会把一次所有权转移出去",
          "变成两倍，弱引用与普通引用各算一份"
        ],
        "answer": 1,
        "explain": "A 把弱引用当成普通名字，只有普通绑定才加一；C 方向反了，弱引用不承担所有权也不削减计数；D 无依据地翻倍，计数是按绑定次数逐次加减的。B 才是定义：它登记在目标的弱引用链表上，不参与计数，因此创建前后 getrefcount 数值一致。",
        "tag": "principle"
      },
      {
        "id": "02-04-04-o3",
        "q": "执行 ref = weakref.ref(SomeClass()) 之后立刻调用 ref() 得到 None，最可能的原因是？",
        "options": [
          "weakref.ref 需要一个回调参数，缺省时引用立即失效",
          "SomeClass 没有定义 __weakref__，引用被静默丢弃",
          "临时实例没有任何强引用，创建完就被回收，弱引用自然指向空",
          "ref() 返回 None 说明对象还活着，只是内容为空"
        ],
        "answer": 2,
        "explain": "A 捏造了必需参数，回调是可选的，且在目标释放时才调用；B 混淆了报错与静默，不支持弱引用会直接抛 TypeError 而不是返回 None；D 把 None 的语义读反了，返回 None 恰恰表示目标已不存在。C 描述了真实成因：没有强引用，计数立刻归零。",
        "tag": "pitfall"
      },
      {
        "id": "02-04-04-o4",
        "q": "关于下面这段代码的两次打印，正确的是？\nimport weakref\nclass Node:\n    pass\nn = Node()\nr = weakref.ref(n)\nprint(r() is None)\ndel n\nprint(r() is None)",
        "options": [
          "先 False，后 True",
          "先 True，后 True",
          "先 False，后 False",
          "抛 TypeError，因为 Node 缺少 __weakref__"
        ],
        "answer": 0,
        "explain": "B 忽略了 n 这个强引用，只要它还活着弱引用就能取到对象；C 以为弱引用会阻止对象释放，这正是弱引用不会做的事；D 判断错类型支持，普通类默认带 __weakref__ 槽。A 正确：删掉唯一强引用后目标被回收，弱引用解析为空。",
        "tag": "practice"
      },
      {
        "id": "02-04-04-o5",
        "q": "要为解析结果做进程内缓存：对象体积大、构造耗时长，且不希望缓存阻止对象被回收。最合适的结构是？",
        "options": [
          "用模块级 dict，键用文件路径字符串，值存解析结果",
          "用 lru_cache 且不设上限，让所有结果长期驻留",
          "用 weakref.WeakValueDictionary，值为解析结果，键为路径字符串",
          "用全局列表追加每次结果，使用前先遍历比对路径"
        ],
        "answer": 2,
        "explain": "A 用强引用缓存，值一旦存入就不再释放，正是要避免的泄漏形态；B 不设上限等于让缓存无界增长，与允许被回收相反；D 遍历查找是线性复杂度，而且同样持有强引用。C 用弱值字典，别处仍在用对象时命中，没人用时条目自动消失。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "02-04-04-s1",
        "task": "用 WeakValueDictionary 实现一个解析结果缓存：命中时返回已有对象，未命中时构造并写入；再写一个证明函数，删掉所有强引用后断言缓存条目已消失。",
        "scaffold": "import gc\nimport weakref\n\n\nclass ParsedDocument:\n    def __init__(self, path, payload):\n        self.path = path\n        self.payload = payload\n\n\ndef load_document(cache, path):\n    # 在这里补全：先查缓存，未命中则构造并写入，返回 (对象, 是否命中)\n    pass\n\n\ndef prove_collection():\n    # 在这里补全：建立缓存，取两次验证命中，删引用后断言条目消失\n    pass\n\n\nif __name__ == '__main__':\n    print(prove_collection())",
        "solution": "import gc\nimport weakref\n\n\nclass ParsedDocument:\n    def __init__(self, path, payload):\n        self.path = path\n        self.payload = payload\n\n\ndef load_document(cache, path):\n    cached = cache.get(path)\n    if cached is not None:\n        return cached, True\n    document = ParsedDocument(path, 'x' * 1024)\n    cache[path] = document\n    return document, False\n\n\ndef prove_collection():\n    cache = weakref.WeakValueDictionary()\n    first, hit = load_document(cache, 'a.txt')\n    assert hit is False, '第一次应当未命中'\n    second, hit = load_document(cache, 'a.txt')\n    assert hit is True and second is first, '第二次应命中同一个对象'\n    del first, second\n    gc.collect()\n    assert 'a.txt' not in cache, '没有强引用后条目应消失'\n    return True\n\n\nif __name__ == '__main__':\n    print('缓存回收验证:', prove_collection())",
        "checks": [
          "能否说明弱值缓存为什么不会阻止对象被回收",
          "断言是否证明了命中与未命中两条路径",
          "能否解释 gc.collect 在环形引用场景下为什么是必要的"
        ],
        "hints": [
          "命中的返回值必须与写入时的对象是同一个，用 is 比内容更严格",
          "先想清楚谁还持有对象，再决定 del 哪些名字"
        ]
      }
    ]
  },
  "02-04-05": {
    "concept": {
      "oneLine": "可哈希要求哈希值在驻留期内不变，可变对象因此被排除在键之外",
      "points": [
        "字典与集合先用哈希值定位桶，再用相等比较确认，两步都依赖同一个稳定的哈希",
        "list、dict、set 把哈希入口设为不可用，作为键会直接抛 unhashable 类型错误",
        "自定义类定义相等之后哈希入口会被自动置空，必须显式实现才能进集合",
        "把对象放进集合后再改参与哈希的字段，条目会失联：找不到也删不掉"
      ],
      "terms": [
        {
          "name": "哈希值",
          "def": "由对象内容算出的整数，用于把键映射到哈希表的具体桶位"
        },
        {
          "name": "桶（bucket）",
          "def": "哈希表中存放键值对指针的槽位，由哈希值取掩码得到"
        },
        {
          "name": "不可哈希",
          "def": "对象未提供可用的哈希入口，不能作为字典键或集合元素"
        },
        {
          "name": "哈希与相等契约",
          "def": "相等对象必须有相同哈希，否则哈希表无法正确定位条目"
        }
      ]
    },
    "principle": {
      "body": "dict 和 set 是哈希表：插入时先算键的哈希值，用它对表的容量取掩码得到桶下标，桶里存键指针与值指针；发生冲突时按探测序列往后推。查找时用同一个哈希重算起点，逐个比较候选键的身份或相等结果。注意查找只走哈希这一条路，不会遍历全部键去比对内容。因此键的哈希值必须在整个驻留期内保持不变，否则插入时落在某个桶，查找时被送到另一个桶，明明存在也取不出来。\n\nlist、dict、set 的哈希入口被显式设为不可用，作为键会抛 unhashable 类型错误。这不是遗漏，而是与哈希表前提的直接冲突：列表可以 append，内容一变哈希就该变，而哈希表没有能力就地重排已有条目。tuple 是否可哈希取决于元素，元组里塞一个列表，整个元组同样不可哈希；frozenset 不可变，因此可以做键，常用来给一组无序值当标识。\n\n选择不可变性作为可哈希的必要条件，是用最便宜的方式保证稳定性，也让键可以安全地被共享与复用。代价是需要变通写法：以一组值为键时用 frozenset 或排好序的 tuple；以可变记录为键时，把参与相等判断的字段提出来做成不可变标识，而不是把整个对象塞进字典，因为容器无法跟踪对象内部变化。\n\n自定义类有两段容易踩的语义。默认哈希基于身份，默认相等也基于身份，两者一致。一旦定义相等，解释器会把哈希入口置空，因为它无法推断你的相等语义对应什么哈希，而相等对象必须有相等哈希。于是定义了相等的类默认不能进集合，需要手写哈希（对参与比较的字段元组求哈希）并保证这些字段之后不再修改。验证方式：定义一个哈希依赖可变字段的类，把它放进集合后修改该字段，断言成员判断返回 False 而长度仍为 1；以及确认含列表的元组求哈希时抛类型错误。",
      "source": null,
      "pitfalls": [
        "把列表或字典直接当字典键或塞进集合，运行时抛不可哈希错误，静态检查阶段看不出来",
        "自定义类里让可变字段参与哈希，对象进集合后再改字段，条目失联且删不掉，集合悄悄泄漏",
        "只定义相等忘了实现哈希，类突然不可哈希，原本能放进集合的代码在改名后崩溃"
      ]
    },
    "objective": [
      {
        "id": "02-04-05-o1",
        "q": "下列对象中，可以直接作为字典键使用的是哪一个？",
        "options": [
          "[1, 2]，一个两元素列表",
          "(1, [2])，含列表的元组",
          "frozenset({1, 2})，一个不可变集合",
          "{'a': 1}，一个单键字典"
        ],
        "answer": 2,
        "explain": "A 的列表没有可用的哈希入口，直接抛不可哈希错误；B 的元组本身没问题，但内含列表导致整体不可哈希；D 的字典内容会变，同样不可哈希。C 是不可变集合，哈希值由元素决定且永不改变，可以稳定当键。",
        "tag": "concept"
      },
      {
        "id": "02-04-05-o2",
        "q": "字典查找一个键时，解释器实际做的第一件事是什么？",
        "options": [
          "从头遍历所有键，逐个用相等比较直到命中",
          "按插入顺序做二分查找，前提是键本身有序",
          "比较键对象的身份编号，编号相同即视为同一个键",
          "计算键的哈希值并映射到桶下标，再在桶内做相等确认"
        ],
        "answer": 3,
        "explain": "A 描述的是线性查找，那会让字典退化成 O(n)；B 与实现无关，字典不维护有序数组，也不要求键可排序；C 用身份比较会让内容相同的两个键被当成不同键。D 是真实流程：哈希定位桶，桶内再确认相等，这就是哈希必须稳定的原因。",
        "tag": "principle"
      },
      {
        "id": "02-04-05-o3",
        "q": "一个类把哈希写成对 self.tags 求哈希，而 tags 是列表属性。把实例放进集合后再修改 tags，会发生什么？",
        "options": [
          "对象仍在集合里，但成员判断失败、discard 也删不掉，形成失联条目",
          "集合会自动重排，把对象移到新的桶位置，一切正常",
          "修改 tags 的瞬间抛 TypeError，集合拒绝这次变更",
          "对象被自动移出集合，集合长度减一"
        ],
        "answer": 0,
        "explain": "B 把哈希表想成会自动重建索引，实际上只有扩容或显式重建才会重排；C 混淆了不可哈希与禁止修改，失败发生在查找阶段而不是赋值阶段；D 没有任何自动移除机制。A 是真实后果：桶位置按旧哈希算，新哈希找不到它。",
        "tag": "pitfall"
      },
      {
        "id": "02-04-05-o4",
        "q": "执行下面这段代码，最后打印的数字是多少？\nclass Box:\n    def __init__(self, v):\n        self.v = v\n    def __eq__(self, other):\n        return isinstance(other, Box) and self.v == other.v\n    def __hash__(self):\n        return hash(self.v)\n\ns = {Box(1)}\ns.add(Box(1))\nprint(len(s))",
        "options": [
          "2，因为两个实例是不同对象",
          "1，因为相等且哈希相同，插入时命中了已有条目",
          "抛 TypeError，定义了相等的类不能进集合",
          "1，但第二个对象被垃圾回收了"
        ],
        "answer": 1,
        "explain": "A 只看对象身份，忽略了自定义的相等与哈希契约；C 说反了，正是显式实现哈希才让类可哈希，缺哈希才会抛错；D 编造了回收机制，去重发生在插入比较阶段。B 正确：哈希相同且相等为真，视为同一个键。",
        "tag": "practice"
      },
      {
        "id": "02-04-05-o5",
        "q": "需要以一组标签作为缓存键，标签集合无序且可能含重复项，最合适的键类型是？",
        "options": [
          "直接用集合，反正集合支持相等比较",
          "把集合转成字符串再当键，保留原始书写顺序",
          "用列表，比较时逐项比对速度也够快",
          "先去重再转成 frozenset，用 frozenset 作为键"
        ],
        "answer": 3,
        "explain": "A 的集合不可哈希，作为键直接抛错；B 依赖字符串顺序，同一组标签换个顺序就成了不同键，命中率塌陷；C 的列表同样不可哈希，且逐项比较是线性而非哈希定位。D 用不可变集合，去重不影响语义，集合语义与键语义一致。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "02-04-05-s1",
        "task": "实现不可变的 TagSet 值对象（标签去重、可作字典键、创建后禁止修改），再写一个可变键类作为反例，用断言证明修改哈希字段后条目失联但集合长度不变。",
        "scaffold": "class TagSet:\n    __slots__ = ('_tags',)\n\n    def __init__(self, tags):\n        # 在这里补全：去重并冻结成不可变集合\n        pass\n\n    def __eq__(self, other):\n        # 在这里补全：按标签集合比较\n        pass\n\n    def __hash__(self):\n        # 在这里补全：对不可变标签集合求哈希\n        pass\n\n\nclass MutableKey:\n    pass\n\n\nif __name__ == '__main__':\n    pass",
        "solution": "class TagSet:\n    # 不可变标签集合，可作为字典键。\n    __slots__ = ('_tags',)\n\n    def __init__(self, tags):\n        object.__setattr__(self, '_tags', frozenset(tags))\n\n    def __setattr__(self, name, value):\n        raise AttributeError('TagSet 是值对象，创建后不允许修改')\n\n    def __eq__(self, other):\n        return isinstance(other, TagSet) and self._tags == other._tags\n\n    def __hash__(self):\n        return hash(self._tags)\n\n    def __repr__(self):\n        return 'TagSet(' + repr(sorted(self._tags)) + ')'\n\n\nclass MutableKey:\n    def __init__(self, score):\n        self.score = score\n\n    def __eq__(self, other):\n        return isinstance(other, MutableKey) and self.score == other.score\n\n    def __hash__(self):\n        return hash(self.score)\n\n\ndef prove_tagset_is_usable_key():\n    cache = {TagSet(['a', 'b']): 'hit'}\n    assert TagSet(['b', 'a', 'a']) in cache, '去重与乱序应命中同一个键'\n    assert cache[TagSet(['b', 'a'])] == 'hit'\n    try:\n        TagSet(['x'])._tags = frozenset()\n    except AttributeError:\n        pass\n    else:\n        raise AssertionError('值对象不应允许修改属性')\n    return True\n\n\ndef prove_mutable_key_gets_lost():\n    key = MutableKey(1)\n    index = {key}\n    key.score = 2\n    return key in index, len(index)\n\n\nif __name__ == '__main__':\n    print('TagSet 可作键:', prove_tagset_is_usable_key())\n    found, size = prove_mutable_key_gets_lost()\n    print('修改后成员判断:', found, '集合长度:', size)\n    assert found is False and size == 1",
        "checks": [
          "能否解释为 tagset 去重后仍能命中同一个字典键的原因",
          "断言是否同时证明了成员判断失败与集合长度不变",
          "能否说明为什么值对象要禁止属性赋值"
        ],
        "hints": [
          "哈希要落在不可变的东西上，frozenset 是现成的选择",
          "反例类的哈希字段必须真的可改，否则失联现象复现不出来"
        ]
      }
    ]
  },
  "02-04-06": {
    "concept": {
      "oneLine": "内存视图把一段已有内存映射成可切片窗口，切片只挪边界不复制",
      "points": [
        "bytes 不可变，任何切片都新建对象并复制数据，成本与切片长度成正比",
        "memoryview 实现缓冲区协议，切片只新建视图对象，读写仍落在同一块内存上",
        "bytearray 可变，配合视图可以原地改写大块字节而不产生副本",
        "导出视图期间底层缓冲区不能改变尺寸，否则抛缓冲区错误"
      ],
      "terms": [
        {
          "name": "缓冲区协议",
          "def": "对象向外界暴露自身内存的接口，视图据此跨类型共享同一段字节"
        },
        {
          "name": "零拷贝",
          "def": "只传递窗口参数而不复制底层数据，切分成本与数据量无关"
        },
        {
          "name": "视图（view）",
          "def": "持有源缓冲引用与偏移、长度、格式的轻量对象，读写映射到源内存"
        },
        {
          "name": "导出计数",
          "def": "源缓冲区被多少个视图引用，非零时禁止改变尺寸"
        }
      ]
    },
    "principle": {
      "body": "bytes 切片的实现是分配一个新的字节对象，把源对象对应区间的字节逐个拷过去，复杂度与切片长度成正比；对 1MB 的报文切 1000 次，就复制了将近 1GB 数据。memoryview 走另一条路：它不复制数据，而是持有对源对象缓冲区的引用，外加偏移、长度、元素格式、步长这几个窗口参数；切一段只创建新的视图对象并调整偏移，复杂度是常数，真正访问某个元素时才按窗口参数换算到源缓冲区里的那一个字节。\n\n支撑这套行为的是缓冲区协议：bytes、bytearray、array.array、mmap，以及第三方库的数组都实现同一套取缓冲区的接口，视图因此能在不同类型之间传递同一段内存而不做转换。设计动机来自二进制数据的实际形态：解网络包要把头部与载荷分开，读大文件只处理其中一段，图像处理按行访问同一块像素缓冲。如果每一步都复制，内存占用与 CPU 会被无意义的拷贝吃掉，就地修改也会变得不可能。\n\n三个边界必须记住。视图不是字节序列：它不能与 str 直接拼接，比较也不走内容比较，需要先落地成 bytes 或转成十六进制文本。源为 bytes 时视图只读，赋值抛类型错误，要写必须基于 bytearray。导出期间源缓冲区不允许改变尺寸，对持有视图的 bytearray 做 append 或扩容会抛缓冲区错误，因为扩容可能搬移内存，让已有视图指向已释放的地址。此外视图持有对源对象的强引用，视图不释放，源就不会被回收。\n\n验证方式：对一个 bytearray 取视图，切出中间一段并赋新字节，再看源对象是否随之改变；用 sys.getsizeof 对比 bytes 切片与视图切片的对象大小差异；对持有视图的 bytearray 调用 extend，捕获缓冲区错误；对 10MB 数据分别做 1000 次 bytes 切片与视图切片，比较耗时量级是否相差两个数量级以上。",
      "source": null,
      "pitfalls": [
        "对大 bytes 反复切片解析协议字段，每一刀都产生副本，内存峰值与耗时随包体线性上涨",
        "持有视图时对 bytearray 扩容，抛缓冲区错误却不是每次都复现，排查方向容易跑偏",
        "把视图当字节串去做字符串拼接或正则匹配，得到的是类型错误而不是预期结果"
      ]
    },
    "objective": [
      {
        "id": "02-04-06-o1",
        "q": "memoryview 与 bytes 切片的关键区别是什么？",
        "options": [
          "memoryview 只能用于只读数据，bytes 切片的结果可以写入",
          "memoryview 切片只产生新视图不复制数据，bytes 切片必定复制",
          "memoryview 切片返回 bytes，bytes 切片返回视图",
          "memoryview 支持字符串编码转换，bytes 切片不支持"
        ],
        "answer": 1,
        "explain": "A 把可写性说反了，视图能否写入取决于源对象是不是 bytearray；C 把返回类型颠倒了，视图切片仍然是视图；D 编造了编码能力，视图不做编解码。B 是区别所在：视图只调整窗口参数，切片成本与长度无关。",
        "tag": "concept"
      },
      {
        "id": "02-04-06-o2",
        "q": "memoryview 能跨不同类型共享同一段内存，依赖的语言机制是哪一个？",
        "options": [
          "缓冲区协议：bytes、bytearray、array、mmap 等都实现了统一的取缓冲区接口",
          "序列协议：只要实现了按下标取元素就能被视图包装",
          "序列化协议：视图内部先把对象转成统一的字节流再暴露",
          "引用计数：视图通过增加源对象计数来保证数据不被复制"
        ],
        "answer": 0,
        "explain": "B 混淆了两套协议，实现了下标访问的列表并不能被视图包装；C 与实现相反，正是不做序列化才谈得上零拷贝；D 只解释了生命周期保障，说明不了按窗口读取同一块内存。A 是机制：统一缓冲区接口让视图直接映射源内存。",
        "tag": "principle"
      },
      {
        "id": "02-04-06-o3",
        "q": "已经持有某个 bytearray 的视图，此时再执行 extend 追加更多字节，最可能发生什么？",
        "options": [
          "视图自动跟着变长，能读到新追加的字节",
          "extend 静默失败，缓冲区长度不变且不抛异常",
          "视图被自动置空，之后读取返回空字节",
          "抛缓冲区错误，因为存在导出的缓冲区时不允许改变尺寸"
        ],
        "answer": 3,
        "explain": "A 假设视图会跟随内存重分配，实际扩容可能搬移内存，旧视图无法安全跟随；B 不是静默失败，解释器会明确报错；C 编造了自动失效，视图不会被置空。D 是真实行为：导出中的缓冲区禁止改变尺寸，避免视图指向已释放内存。",
        "tag": "pitfall"
      },
      {
        "id": "02-04-06-o4",
        "q": "执行下面这段代码，两次打印依次是什么？\nbuf = bytearray(b'abcdef')\nmv = memoryview(buf)\nmv[1:3] = b'XY'\nprint(bytes(buf), mv[0:3].tobytes())",
        "options": [
          "b'abcdef' b'abc'",
          "b'aXYdef' b'abc'",
          "b'aXYdef' b'aXY'",
          "b'aXYdef' b'XYd'"
        ],
        "answer": 2,
        "explain": "A 以为视图是只读副本，忽略了 bytearray 源本身可写；B 写对了源对象却漏看切片生效后视图内容同样改变；D 把切片起点算错，从下标 0 开始取三个字节得到的是前三项。C 正确：写入落在源缓冲区，视图读到的也是同一块内存。",
        "tag": "practice"
      },
      {
        "id": "02-04-06-o5",
        "q": "要解析一个 200MB 的二进制文件，按固定长度逐段处理，且只需要读不需要改。最合适的做法是？",
        "options": [
          "用 mmap 映射文件，再用 memoryview 逐段取窗口处理",
          "一次性读成 bytes，再用循环切片逐段取出",
          "用 open 反复 seek 并 read 小段，每段读一次",
          "读成 bytes 后先复制一份 bytearray，再切片处理"
        ],
        "answer": 0,
        "explain": "B 把 200MB 全量读进内存，再对切片逐段复制，内存与拷贝成本双高；C 每段一次系统调用，调用次数过多且没有利用顺序读的优势；D 先整体复制成 bytearray，等于把内存占用翻倍。A 用 mmap 让内核按页提供数据，视图切片不复制，适合大文件顺序扫描。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "02-04-06-s1",
        "task": "实现分段打标：给定 bytearray 与块大小，用 memoryview 在不复制数据的前提下把每块首字节改成块序号，返回各块长度之和，并用断言证明源对象被就地修改且对象身份不变。",
        "scaffold": "def stamp_chunks(buf, chunk_size):\n    # 在这里补全：用 memoryview 逐块取窗口，把首字节改为块序号\n    # 返回各块长度之和\n    pass\n\n\ndef prove_in_place(buf, chunk_size):\n    # 在这里补全：调用上面的函数并用断言证明对象身份不变、长度守恒\n    pass\n\n\nif __name__ == '__main__':\n    data = bytearray(range(16))\n    print(stamp_chunks(data, 4))",
        "solution": "def stamp_chunks(buf, chunk_size):\n    # 用视图逐块打标，全程不复制底层字节。\n    if chunk_size \u003c= 0:\n        raise ValueError('chunk_size 必须为正')\n    view = memoryview(buf)\n    total = 0\n    for index, start in enumerate(range(0, len(buf), chunk_size)):\n        chunk = view[start:start + chunk_size]\n        chunk[0] = index % 256\n        total += len(chunk)\n    view.release()\n    return total\n\n\ndef prove_in_place(buf, chunk_size):\n    before_id = id(buf)\n    total = stamp_chunks(buf, chunk_size)\n    assert id(buf) == before_id, '不得替换源对象'\n    assert total == len(buf), '各块长度之和应等于原始长度'\n    return buf\n\n\nif __name__ == '__main__':\n    data = bytearray(range(16))\n    prove_in_place(data, 4)\n    print(list(data))\n    print('各块首字节:', [data[i] for i in range(0, 16, 4)])\n    assert [data[i] for i in range(0, 16, 4)] == [0, 1, 2, 3]",
        "checks": [
          "能否说明视图切片为什么不会复制底层字节",
          "断言是否证明了源对象身份不变而内容被修改",
          "能否解释释放视图与后续扩容之间的关系"
        ],
        "hints": [
          "块序号直接写进视图元素就等于写进源缓冲区",
          "视图用完主动释放，后续若要对源对象扩容才不会报错"
        ]
      }
    ]
  }
});
