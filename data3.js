/* 自动生成，请勿手改。真源：parts/*.json（由 scratch/merge-parts.mjs 合成）
   契约：tree{stages→topics→leaves} + content{<leafId>:{concept,principle,objective,subjective}} */
window.LANGTREE_STAGES = window.LANGTREE_STAGES || [];
window.LANGTREE_CONTENT = window.LANGTREE_CONTENT || {};

LANGTREE_STAGES.push({
  "id": "05",
  "title": "异常、IO 与并发",
  "sub": "异常与资源 · 文件与序列化 · 线程/进程/协程",
  "topics": [
    {
      "id": "05-01",
      "title": "异常与资源",
      "leaves": [
        {
          "id": "05-01-01",
          "t": "EAFP 与异常层次",
          "n": "先做再捕获，比事先检查更 Pythonic",
          "l": 1,
          "k": "except 写得太宽，把编程错误一起吞掉"
        },
        {
          "id": "05-01-02",
          "t": "finally 与异常链",
          "n": "finally 一定执行，raise from 保留根因",
          "l": 2,
          "k": "finally 里 return 或 raise，覆盖原始异常"
        },
        {
          "id": "05-01-03",
          "t": "with 与 contextlib 组合",
          "n": "ExitStack 动态管理多个资源",
          "l": 2,
          "k": "退出顺序与进入顺序相反，依赖关系搞反"
        },
        {
          "id": "05-01-04",
          "t": "自定义异常设计",
          "n": "按调用方可处理性分层，而不是按模块分层",
          "l": 2,
          "k": "给每个函数造一个新异常，调用方无法统一处理"
        },
        {
          "id": "05-01-05",
          "t": "异常的性能与误用",
          "n": "try 本身几乎零成本，抛异常才贵，但不能拿异常当流程控制",
          "l": 2,
          "k": "用 StopIteration 之外的自定义异常做正常分支",
          "isNew": true
        },
        {
          "id": "05-01-06",
          "t": "BaseException 与 KeyboardInterrupt",
          "n": "BaseException 分支含信号与退出，except Exception 才不吞掉它们",
          "l": 2,
          "k": "裸 except 把 Ctrl-C 一起吞了",
          "isNew": true
        }
      ]
    },
    {
      "id": "05-02",
      "title": "文件与序列化",
      "leaves": [
        {
          "id": "05-02-01",
          "t": "pathlib 路径操作",
          "n": "/ 拼路径、读属性、做遍历，跨平台一致",
          "l": 1,
          "k": "用字符串拼路径，Windows 反斜杠与转义踩雷"
        },
        {
          "id": "05-02-02",
          "t": "open 模式与编码",
          "n": "r/w/a/x 与 b/t 组合，编码必须显式",
          "l": 1,
          "k": "w 模式直接清空原文件，误用丢数据"
        },
        {
          "id": "05-02-03",
          "t": "json / csv / pickle",
          "n": "文本交换用 json，表格用 csv，pickle 只用于可信数据",
          "l": 2,
          "k": "反序列化不可信 pickle 等于执行任意代码"
        },
        {
          "id": "05-02-04",
          "t": "大文件与流式处理",
          "n": "按行或按块读，避免整体载入内存",
          "l": 2,
          "k": "read() 读 10GB 文件直接 OOM"
        },
        {
          "id": "05-02-05",
          "t": "临时文件与原子写入",
          "n": "写临时文件再 os.replace，才有原子替换语义",
          "l": 2,
          "k": "直接覆写目标文件，进程被杀留下半截内容",
          "isNew": true
        },
        {
          "id": "05-02-06",
          "t": "编码检测与 BOM",
          "n": "utf-8-sig 会吃掉 BOM，自动检测只能猜不能保证",
          "l": 2,
          "k": "用 utf-8 读带 BOM 的 csv，首列多出不可见字符",
          "isNew": true
        }
      ]
    },
    {
      "id": "05-03",
      "title": "并发与异步",
      "leaves": [
        {
          "id": "05-03-01",
          "t": "GIL 与 threading",
          "n": "同一时刻只有一个线程跑字节码，IO 等待时会释放",
          "l": 2,
          "k": "用多线程做 CPU 密集计算，比单线程还慢"
        },
        {
          "id": "05-03-02",
          "t": "multiprocessing",
          "n": "多进程绕开 GIL，代价是序列化与启动开销",
          "l": 2,
          "k": "Windows 用 spawn，忘记 if __name__ 保护导致递归启动"
        },
        {
          "id": "05-03-03",
          "t": "asyncio 事件循环与 Task",
          "n": "单线程内协作式调度，靠 await 让出控制权",
          "l": 2,
          "k": "在协程里调用阻塞库，整个事件循环卡死"
        },
        {
          "id": "05-03-04",
          "t": "并发模型怎么选",
          "n": "IO 密集用线程或协程，CPU 密集用多进程",
          "l": 3,
          "k": "把「并发」等同于「更快」，没算调度与序列化成本"
        },
        {
          "id": "05-03-05",
          "t": "线程同步原语",
          "n": "Lock / RLock / Event / Condition 各自解决不同的等待问题",
          "l": 2,
          "k": "持锁做网络 IO，吞吐直接塌陷",
          "isNew": true
        },
        {
          "id": "05-03-06",
          "t": "asyncio 的取消与超时",
          "n": "cancel 在挂起点抛 CancelledError，必须让它继续向上传播",
          "l": 3,
          "k": "在 except 里吞掉 CancelledError，任务再也停不下来",
          "isNew": true
        }
      ]
    },
    {
      "id": "05-04",
      "title": "网络、序列化与协议",
      "leaves": [
        {
          "id": "05-04-01",
          "t": "socket 与 HTTP 客户端",
          "n": "TCP 是字节流无边界，HTTP 在其上定义了请求响应报文格式",
          "l": 2,
          "k": "不设超时，请求卡住时线程永久挂起",
          "isNew": true
        },
        {
          "id": "05-04-02",
          "t": "超时、重试与退避",
          "n": "连接超时与读超时要分开设，重试必须指数退避加随机抖动",
          "l": 2,
          "k": "重试没有上限，把下游故障放大成雪崩",
          "isNew": true
        },
        {
          "id": "05-04-03",
          "t": "连接复用与连接池",
          "n": "keep-alive 省掉握手，池的上限就是实际并发上限",
          "l": 2,
          "k": "每次请求新建连接，端口和延迟双爆",
          "isNew": true
        },
        {
          "id": "05-04-04",
          "t": "struct 与二进制协议",
          "n": "按格式串在字节与字段之间打包解包，必须显式声明字节序",
          "l": 3,
          "k": "网络字节序与主机字节序混用，数值全错",
          "isNew": true
        },
        {
          "id": "05-04-05",
          "t": "序列化格式选型",
          "n": "json 通用、msgpack 紧凑、pickle 能执行代码只能用于可信数据",
          "l": 2,
          "k": "用 pickle 接收外部不可信数据",
          "isNew": true
        },
        {
          "id": "05-04-06",
          "t": "流式响应与背压",
          "n": "边收边处理保持内存恒定，慢消费时要让上游降速",
          "l": 3,
          "k": "对大响应一次性 read() 把内存打满",
          "isNew": true
        }
      ]
    }
  ]
});

LANGTREE_STAGES.push({
  "id": "06",
  "title": "工程化与测试",
  "sub": "项目结构 · 依赖管理 · pytest · 质量门禁",
  "topics": [
    {
      "id": "06-01",
      "title": "项目与依赖",
      "leaves": [
        {
          "id": "06-01-01",
          "t": "包结构与 src 布局",
          "n": "src/ 隔离源码，避免「本地能导入、装完不能」",
          "l": 1,
          "k": "把包放在仓库根，测试跑的是当前目录而非安装产物"
        },
        {
          "id": "06-01-02",
          "t": "pyproject 与工具链",
          "n": "一份配置管构建、测试、格式化、类型检查",
          "l": 2,
          "k": "工具配置散落在多个 ini，改一处漏一处"
        },
        {
          "id": "06-01-03",
          "t": "版本约束与锁文件",
          "n": "声明可接受范围，锁文件固定实际版本",
          "l": 2,
          "k": "用 >= 不设上限，上游破坏性更新直接打挂"
        },
        {
          "id": "06-01-04",
          "t": "可编辑安装与入口点",
          "n": "pip install -e 让源码改动立即生效；entry_points 暴露命令",
          "l": 2,
          "k": "改了代码但没重装，运行的是旧副本"
        },
        {
          "id": "06-01-05",
          "t": "依赖分层与可选依赖",
          "n": "extras 把重依赖隔离成可选组，安装时按需勾选",
          "l": 2,
          "k": "把测试和文档依赖都塞进运行时依赖",
          "isNew": true
        },
        {
          "id": "06-01-06",
          "t": "私有源与镜像配置",
          "n": "index-url 与 extra-index-url 的解析顺序会影响装到哪个包",
          "l": 2,
          "k": "只配镜像不锁来源，包名抢注即中招",
          "isNew": true
        }
      ]
    },
    {
      "id": "06-02",
      "title": "测试",
      "leaves": [
        {
          "id": "06-02-01",
          "t": "pytest 基础与断言",
          "n": "裸 assert 即可，失败时自动展示两侧值",
          "l": 1,
          "k": "把测试写成只跑通不校验，覆盖率虚高"
        },
        {
          "id": "06-02-02",
          "t": "fixture 与作用域",
          "n": "function/class/module/session 决定复用粒度",
          "l": 2,
          "k": "session 级 fixture 里放可变状态，测试互相污染"
        },
        {
          "id": "06-02-03",
          "t": "参数化与 mock",
          "n": "parametrize 展开用例，mock 隔离外部依赖",
          "l": 2,
          "k": "mock 掉被测逻辑本身，测了个空气"
        },
        {
          "id": "06-02-04",
          "t": "覆盖率与测试边界",
          "n": "行覆盖只是底线，边界与异常路径才是价值",
          "l": 3,
          "k": "为凑覆盖率写无断言的测试"
        },
        {
          "id": "06-02-05",
          "t": "测试分层与依赖替换",
          "n": "单元 / 集成 / 端到端按 IO 边界切分，替换点在边界上",
          "l": 2,
          "k": "全用 mock，集成问题全漏到线上",
          "isNew": true
        },
        {
          "id": "06-02-06",
          "t": "并发与时间相关测试",
          "n": "冻结时间、控制调度才能让异步测试稳定",
          "l": 3,
          "k": "用固定 sleep 等异步结果，机器一慢就红",
          "isNew": true
        }
      ]
    },
    {
      "id": "06-03",
      "title": "质量与可观测",
      "leaves": [
        {
          "id": "06-03-01",
          "t": "ruff 与格式化",
          "n": "一个工具同时做 lint 与 format，替代 flake8+isort+black",
          "l": 1,
          "k": "全量格式化历史文件，产出巨型无意义 diff"
        },
        {
          "id": "06-03-02",
          "t": "mypy 与类型检查",
          "n": "在 CI 里跑静态检查，把类型错误挡在合并前",
          "l": 2,
          "k": "一上来开 strict，历史代码报错上千条被迫放弃"
        },
        {
          "id": "06-03-03",
          "t": "日志而非 print",
          "n": "logging 分级、可配置、带上下文",
          "l": 1,
          "k": "用 print 打日志，线上无法分级也无法关闭"
        },
        {
          "id": "06-03-04",
          "t": "pre-commit 与 CI 门禁",
          "n": "本地钩子挡住格式问题，CI 挡住测试与类型",
          "l": 2,
          "k": "只配本地钩子不配 CI，绕过一次就再也没人跑"
        },
        {
          "id": "06-03-05",
          "t": "结构化日志与上下文",
          "n": "JSON 日志配 logger adapter 把 trace id 贯穿全链路",
          "l": 2,
          "k": "字符串拼接日志，关键字段搜不出来",
          "isNew": true
        },
        {
          "id": "06-03-06",
          "t": "SLO 与错误预算",
          "n": "错误预算把「还能不能发版」变成可计算的问题",
          "l": 3,
          "k": "只有告警没有预算，报警越看越麻木",
          "isNew": true
        }
      ]
    },
    {
      "id": "06-04",
      "title": "文档、类型与协作",
      "leaves": [
        {
          "id": "06-04-01",
          "t": "docstring 与文档生成",
          "n": "一致的 docstring 风格才能被 Sphinx / mkdocstrings 自动抽取",
          "l": 2,
          "k": "文档与函数签名长期不同步",
          "isNew": true
        },
        {
          "id": "06-04-02",
          "t": "类型注解进阶",
          "n": "Protocol / Literal / TypedDict / ParamSpec 表达比 Optional 更细的约束",
          "l": 3,
          "k": "用 Any 抹平一切，类型检查形同虚设",
          "isNew": true
        },
        {
          "id": "06-04-03",
          "t": "doctest 与示例即测试",
          "n": "文档里的交互示例可以被执行，过期示例立刻暴露",
          "l": 2,
          "k": "示例依赖网络或时间，一跑就红",
          "isNew": true
        },
        {
          "id": "06-04-04",
          "t": "提交规范与变更日志",
          "n": "约定式提交让 changelog 与版本号可以自动生成",
          "l": 2,
          "k": "提交信息只有「fix」，回溯时无从查起",
          "isNew": true
        },
        {
          "id": "06-04-05",
          "t": "多版本矩阵测试",
          "n": "tox / nox 组合多个 Python 版本与依赖版本跑测试",
          "l": 3,
          "k": "只在本地那一个版本上测过就发布",
          "isNew": true
        },
        {
          "id": "06-04-06",
          "t": "代码审查清单",
          "n": "按正确性、边界、可读性分层审，而不是逐行挑风格",
          "l": 2,
          "k": "审查只讨论格式，逻辑漏洞被放过",
          "isNew": true
        }
      ]
    }
  ]
});

Object.assign(LANGTREE_CONTENT, {
  "05-01-01": {
    "concept": {
      "oneLine": "先直接执行目标操作，失败时按异常类型接手，而不是在执行前单独探测状态",
      "points": [
        "EAFP 的收益不是代码短，而是把检查与操作合并成一次动作，消除了检查通过到执行之间资源被改动的空窗。",
        "异常类构成一棵继承树，except 的匹配语义是 isinstance，写父类就把整棵子树一起接住。",
        "选哪个异常类就是选捕获粒度：内置的 KeyError、ValueError 语义明确，except Exception 只应出现在进程或框架的最外层。",
        "EAFP 与 LBYL 不是审美之争，命中率高时前者更快，命中率低时反复抛异常会拖慢热路径。"
      ],
      "terms": [
        {
          "name": "EAFP",
          "def": "先尝试执行、失败再按异常类型处理的写法，与先检查后执行的 LBYL 相对。"
        },
        {
          "name": "异常继承层次",
          "def": "从 BaseException 分出的树状结构，except 按 isinstance 匹配整棵子树。"
        },
        {
          "name": "栈展开",
          "def": "抛出后沿调用栈逐帧回退、直到找到匹配 handler 的过程。"
        }
      ]
    },
    "principle": {
      "body": "try 块编译后并不插入「进入异常模式」的指令：3.11 起解释器把 try 覆盖的字节码区间与 handler 入口记在一张异常表里，正常路径不执行任何附加操作，只有真的抛出时才查表。抛出时先构造异常实例，再把当前帧链挂到 __traceback__ 上，然后沿调用栈逐帧回退；每到一层就按 isinstance 语义比较异常与 except 列出的类，写 OSError 会连带接住 FileNotFoundError 与 PermissionError 整棵子树。第一个匹配的 handler 接管后其余帧不再回退，所以一次抛出只被捕获一次。\n\n语言把 EAFP 摆在前台，是因为 LBYL 无法消除检查与操作之间的空窗。`if path.exists(): open(path)` 在两次系统调用之间文件可能被删除，检查通过不等于操作成功；EAFP 把判断交给真正执行操作的那一次调用，内核返回 ENOENT 时由 FileNotFoundError 承载，决策点只剩一个。对字典同理：`d[k]` 配一个 KeyError handler 只做一次哈希查找，`if k in d: d[k]` 要做两次。\n\n代价集中在抛出侧：构造实例、填充 traceback、逐帧展开，单次成本远高于一次字典查找。所以 EAFP 的收益依赖失败罕见——若十次里有九次 KeyError，循环里累积的开销会让它反过来更慢，此时 `dict.get` 或 `collections.Counter` 这类不抛异常的接口更合适。另一条边界是 except 的宽度：`except Exception` 会把 TypeError、AttributeError、NameError 这类本该立刻暴露的编程错误一并吞掉，函数从「当场崩溃」退化成「返回半成品」，定位成本剧增。\n\n判断写法是否真省，用 timeit 在同一字典上对比两种实现：命中率百分之百时 try/except 通常快于 in 加下标，把键全换成不存在的再测，结论会反过来。判断 except 是否过宽，在 handler 里打印 type(e).__name__ 跑一遍测试，看是否出现预期之外的类名。两条实验都能在几十行脚本里复现，不需要读解释器源码。",
      "source": null,
      "pitfalls": [
        "在业务函数里写 except Exception，把 TypeError、AttributeError 一起吞掉，程序不再崩溃而是返回半成品数据，真正的问题被推迟到很远的地方才暴露。",
        "把 except 的顺序写反，父类放在子类前面，子类分支永远走不到，异常处理被降级成父类的粗粒度逻辑。",
        "在 except ... as e 的块里定义闭包并让闭包继续引用 e，块结束时解释器会解除该绑定以打断引用环，事后调用闭包抛 NameError。",
        "对可能返回 None 的接口做 LBYL 检查却忘了 None 也是合法结果，把「没有值」与「出错」混成同一个分支。"
      ]
    },
    "objective": [
      {
        "id": "05-01-01-o1",
        "q": "EAFP 与 LBYL 的真正分歧，落在下面哪一个判断上？",
        "options": [
          "EAFP 用 try 包住代码，LBYL 用 if 包住代码，差别只在缩进层级",
          "EAFP 只适用于文件操作，LBYL 只适用于字典与列表下标",
          "EAFP 把校验合并进真正执行操作的那次调用，LBYL 在执行前单独探测状态",
          "EAFP 能接住所有失败，LBYL 只能接住可以预先想到的失败"
        ],
        "answer": 2,
        "explain": "A 把分歧降级成排版差异，真正的区别是校验发生在操作内还是操作前；B 窄化了适用范围，字典下标同样是 EAFP 的典型场景；D 夸大了能力，没写 handler 的异常两种风格都接不住。C 说中本质：决策点合并进一次调用，才消除了检查与执行之间的空窗。",
        "tag": "concept"
      },
      {
        "id": "05-01-01-o2",
        "q": "CPython 3.11 之后，一段从未被触发的 try 块在正常路径上付出什么代价？",
        "options": [
          "几乎没有额外指令开销，异常处理信息记在独立的异常表里",
          "每次进入 try 都压入一个块栈条目，退出时再弹出",
          "每次进入 try 都复制一份当前帧的局部变量做快照",
          "每次进入 try 都向操作系统注册一次信号处理器"
        ],
        "answer": 0,
        "explain": "B 描述的是早期块栈式实现，3.11 起改由异常表描述覆盖区间，不再压栈；C 凭空发明快照机制，帧的局部变量不会被复制；D 把解释器内部的异常处理与信号机制混为一谈。A 正确：代价后移到真正抛出并展开的那一侧。",
        "tag": "principle"
      },
      {
        "id": "05-01-01-o3",
        "q": "函数里写 `try: return int(text) except Exception: return 0`，最需要警惕的后果是什么？",
        "options": [
          "int() 不接受字符串，异常永远不会被触发",
          "return 写在 try 内部，finally 不会执行",
          "捕获范围过窄，ValueError 之外的异常会漏出去",
          "把 TypeError 等编程错误一起吞掉，非法输入与代码缺陷都变成 0"
        ],
        "answer": 3,
        "explain": "A 说反了，int() 正是为解析字符串设计的；B 与事实不符，return 之前 finally 照样执行；C 把宽度说反，Exception 覆盖整棵子树而非过窄。D 才是真问题：调用方拿到 0 无法区分「输入是空串」和「传进来的是 None」，缺陷被静默。",
        "tag": "pitfall"
      },
      {
        "id": "05-01-01-o4",
        "q": "执行下面代码，屏幕上会打印出什么？\n```py\nd = {'a': 1}\ntry:\n    v = d['b']\nexcept KeyError:\n    print('miss')\nexcept LookupError:\n    print('lookup')\nfinally:\n    print('done')\n```",
        "options": [
          "打印 miss 与 lookup 两行",
          "打印 miss 与 done 两行",
          "只打印 lookup 一行",
          "什么都不打印，KeyError 继续向外抛"
        ],
        "answer": 1,
        "explain": "A 误以为多个 handler 会依次匹配，实际上第一个匹配的分支执行完就跳出整个 try 语句；C 忽略了 KeyError 是 LookupError 的子类，靠前的分支先命中；D 漏掉已有 handler 会接管异常这一点。B 正确：KeyError 命中第一分支，finally 再补一行。",
        "tag": "practice"
      },
      {
        "id": "05-01-01-o5",
        "q": "一个每秒调用十万次的解析循环里，输入九成是非法格式，应该在哪种写法之间取舍？",
        "options": [
          "先用 str.isdigit 之类的轻量判断过滤，只有通过校验的少数才进解析",
          "坚持 EAFP，用 try/except ValueError 包住每一次解析",
          "把所有异常收集进列表，循环结束后统一 raise 一次",
          "关掉异常传播，用 sys.settrace 统计失败次数"
        ],
        "answer": 0,
        "explain": "B 忽略了抛出侧成本，九成失败意味着九成调用要走构造与展开；C 只是把抛出次数攒起来，单次成本没变还多一次汇总；D 用跟踪钩子做统计会让整个循环更慢。A 让常态路径承担开销、异常路径回归例外，符合这个失败率下的取舍。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "05-01-01-s1",
        "task": "写一个 fetch_fields(records, keys)：对每条记录用 EAFP 方式逐键取值，成功与失败分别计入两个列表，失败明细要带记录下标、键名与异常类名，最后打印统计结果。用给出的四条样例记录跑通，并观察缺少 id 的那条与空记录分别产生几条失败明细。",
        "scaffold": "records = [\n    {'id': 1, 'name': 'ada'},\n    {'id': 2},\n    {'id': 3, 'name': 'lin'},\n    {},\n]\n\n\ndef fetch_fields(records, keys):\n    # 在此用 try/except KeyError 取值，失败只记录不中断\n    pass\n\n\nif __name__ == '__main__':\n    ok, bad = fetch_fields(records, ['id', 'name'])\n    print('ok =', ok)\n    print('bad =', bad)\n",
        "solution": "records = [\n    {'id': 1, 'name': 'ada'},\n    {'id': 2},\n    {'id': 3, 'name': 'lin'},\n    {},\n]\n\n\ndef fetch_fields(records, keys):\n    ok = []\n    bad = []\n    for index, record in enumerate(records):\n        row = {}\n        for key in keys:\n            try:\n                row[key] = record[key]\n            except KeyError as exc:\n                bad.append({\n                    'index': index,\n                    'key': key,\n                    'error': type(exc).__name__,\n                })\n        if row:\n            ok.append(row)\n    return ok, bad\n\n\nif __name__ == '__main__':\n    ok, bad = fetch_fields(records, ['id', 'name'])\n    print('ok =', ok)\n    print('bad =', bad)\n    print('成功', len(ok), '失败', len(bad))\n",
        "checks": [
          "能否在某个键缺失时只记录失败、不让整批处理中断",
          "能否让每条失败明细同时包含记录下标、键名与异常类名",
          "能否避免用返回 None 表示失败，保持返回值结构稳定",
          "能否用 type(exc).__name__ 取类名而不是把字符串硬编码进分支"
        ],
        "hints": [
          "先决定失败粒度是整条记录还是单个字段，这决定 bad 列表的长度",
          "用 enumerate 拿下标，捕获到的异常对象有类型信息可读",
          "不要在 except 分支里 pass 掉，否则统计无从下手"
        ]
      }
    ]
  },
  "05-01-02": {
    "concept": {
      "oneLine": "收尾代码进 finally 才保证执行，被顶掉的异常靠上下文指针留证",
      "points": [
        "try/except/else/finally 四个子句分工明确：else 只在无异常时走，finally 无论正常返回、抛异常还是 break 都走。",
        "finally 中的 return 或 raise 会替换正在传播的异常，原异常只剩 __context__ 里一条引用。",
        "raise 新异常时解释器自动把当前活动异常挂到 __context__，形成隐式链。",
        "raise X from Y 显式写入 __cause__ 并置 __suppress_context__，展示时只报直接原因那一层。"
      ],
      "terms": [
        {
          "name": "finally",
          "def": "无论 try 正常结束、return 还是抛异常都会执行的分支，用于释放资源。"
        },
        {
          "name": "__context__",
          "def": "隐式异常链指针，指向处理上一个异常过程中又抛出的新异常所参照的原始异常。"
        },
        {
          "name": "__cause__",
          "def": "由 raise ... from 显式设置的因果指针，展示时优先于上下文链。"
        },
        {
          "name": "__suppress_context__",
          "def": "raise ... from 会把它置真，让解释器不再打印自动推断的上下文。"
        }
      ]
    },
    "principle": {
      "body": "进入 try 后，解释器用异常表记录 handler 与 finally 的落点。正常走完 try 主体后先执行 else——else 的意义是把「只在成功时做的事」与「必须收尾的事」分开，避免把成功分支的代码塞进 try 而被自己的 except 误捕。无论 try 是正常结束、被 return 中断还是异常向上传播，控制流都会先跳到 finally 入口。return 的实现是先把返回值算出来暂存，再走 finally，最后才真的返回，这正是 finally 里的 return 能覆盖前一个返回值的机制来源。\n\n异常链的存在是为了不丢信息。函数把底层 OSError 包装成业务异常时，调用方需要业务语义，排查的人需要根因，只保留一层必然牺牲一方。语言因此给了两条通道：隐式通道 __context__ 由解释器自动维护，处理异常过程中再抛新异常时，新异常的 __context__ 指向旧异常；显式通道 __cause__ 由 raise X from Y 写入，同时把 __suppress_context__ 置真。traceback 打印优先用 __cause__，因为程序员显式声明的因果比自动推断更可信；raise X from None 则是「知道原因但不想让它出现在日志里」的开关。\n\nfinally 并非绝对执行：os._exit 直接结束进程、进程收到 SIGKILL、以及 finally 之前的代码陷入死循环，都会让它等不到执行机会，它只覆盖「解释器还活着」的范围。更常见的问题是 finally 自身抛异常：它替换掉正在传播的原始异常，原始异常退到 __context__，若日志只打最外层类型，真正的失败原因就被掩盖。finally 里 return 同理，它让异常凭空消失，调用方看到的是正常返回。\n\n两段小实验足够定论：在 try 里 return 1、finally 里 return 2，函数返回 2，证明返回值在 finally 之后才定稿；写 try 抛 ValueError、except 里 raise RuntimeError，打印 e.__context__ 与 e.__cause__ 会看到前者是 ValueError、后者为 None，改写成 raise RuntimeError from exc 后 cause 被填上、suppress_context 变成 True。判断清理是否可靠，只需检查 finally 块内是否可能再次抛出或提前 return。",
      "source": null,
      "pitfalls": [
        "在 finally 里写 return，异常被静默吞掉，调用方拿到正常返回值，很久以后才发现那批数据从未写成功。",
        "except 里 raise 新异常却不带 from，日志只显示包装后的类型，根因藏在 __context__ 里没被打印出来。",
        "把成功分支的代码也塞进 try，它抛出的 KeyError 被同一个 except 捕获，被误判成「取数失败」。",
        "在 finally 里关闭一个可能已关闭的句柄却不处理二次关闭的异常，收尾代码自己变成新的故障点。"
      ]
    },
    "objective": [
      {
        "id": "05-01-02-o1",
        "q": "try/except/else/finally 里，else 分支的执行条件是什么？",
        "options": [
          "try 里发生了异常并且没有任何 except 匹配时执行",
          "try 主体没有抛出异常、正常执行完毕时执行",
          "无论 try 是否抛出异常都会执行，与 finally 等价",
          "只有在 try 里写了 return 的时候才执行"
        ],
        "answer": 1,
        "explain": "A 与事实相反，没被匹配的异常会直接越过 else 向外传播；C 把 else 与 finally 混成一个分支，后者才是无条件执行；D 把 return 当成触发条件，实际没有 return 时 else 同样运行。B 正确：else 专放「成功后才做的事」。",
        "tag": "concept"
      },
      {
        "id": "05-01-02-o2",
        "q": "`raise RuntimeError('wrap') from exc` 相比直接 `raise RuntimeError('wrap')`，解释器多做了什么？",
        "options": [
          "把 exc 的 traceback 复制到新异常上，覆盖原有的帧链",
          "把新异常的类型改成 exc 的类型，便于调用方按原类型捕获",
          "把 exc 加入 sys.modules，让它在进程内长期存活",
          "设置新异常的 __cause__ 并置 __suppress_context__，展示时只报直接原因"
        ],
        "answer": 3,
        "explain": "A 混淆了因果链与 traceback 本身，新异常保留自己的帧链；B 说反了，异常类型不变，from 只影响属性与展示；C 凭空发明注册表行为，异常对象不进 sys.modules。D 正确：cause 记录显式因果，suppress_context 让自动推断的上下文不再重复打印。",
        "tag": "principle"
      },
      {
        "id": "05-01-02-o3",
        "q": "在 finally 块里写 `return result`，而 try 里刚刚抛出 ValueError，最终发生了什么？",
        "options": [
          "ValueError 被丢弃，函数正常返回 result，调用方看不到失败",
          "ValueError 优先传播，finally 的 return 被忽略",
          "两个结果同时生效，函数返回元组 (result, ValueError)",
          "解释器直接报错，禁止在 finally 里写 return"
        ],
        "answer": 0,
        "explain": "B 把优先级弄反，finally 里的 return 会中断传播；C 发明了不存在的合并语义，Python 不会把返回值与异常打包；D 高估了限制，语法上允许这样写，代价是吞异常。A 正确：这正是最危险的写法，缺陷变成静默的成功。",
        "tag": "pitfall"
      },
      {
        "id": "05-01-02-o4",
        "q": "下面代码的最终输出是什么？\n```py\ndef f():\n    try:\n        return 'try'\n    finally:\n        print('cleanup')\n\nprint(f())\n```",
        "options": [
          "只输出 try，cleanup 被 return 跳过",
          "输出 try 与 cleanup，且 try 在前",
          "先输出 cleanup，再输出 try",
          "输出 cleanup 后抛出异常，因为 finally 覆盖了返回值"
        ],
        "answer": 2,
        "explain": "A 以为 return 能跳过 finally，实际上返回值先暂存、finally 执行完才定稿；B 把顺序弄反，finally 在返回动作之前运行；D 混淆了「执行 finally」与「修改返回值」，没写 return 就不会覆盖。C 正确：cleanup 先打印，随后返回 'try' 并打印。",
        "tag": "practice"
      },
      {
        "id": "05-01-02-o5",
        "q": "一个函数要读取配置并解析，失败时抛带业务语义的 ConfigError，同时希望排查时能看到原始解析异常的类型，最合适的写法是？",
        "options": [
          "在 except 里只记一条字符串日志，然后 raise ConfigError(msg)，不保留原异常",
          "在 except 里用 raise ConfigError(path) from exc，让 cause 指向原始解析异常",
          "用 except BaseException 捕获后统一 raise ConfigError(path)",
          "把所有异常转成字符串拼进 ConfigError 的消息，不再 raise from"
        ],
        "answer": 1,
        "explain": "A 与 D 都只留文本，机器可读的因果链丢失，日志里既无法按类型过滤也看不到原始 traceback；C 把捕获面扩到 BaseException，连带接住 KeyboardInterrupt 与 SystemExit。B 正确：业务语义交给外层类型，根因交给 cause，两层信息都不丢。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "05-01-02-s1",
        "task": "写 load_config(path)：读取并解析 JSON 配置，路径打不开时抛 ConfigError 并把 OSError 设为直接原因，内容不是合法 JSON 时也抛 ConfigError 但因果指向解析异常。要求两类失败都能通过 __cause__ 追溯到具体类型，并打印出该类型名。",
        "scaffold": "import json\nimport tempfile\nfrom pathlib import Path\n\n\nclass ConfigError(Exception):\n    pass\n\n\ndef load_config(path):\n    # 用 raise ... from 把底层异常挂成直接原因\n    pass\n\n\nif __name__ == '__main__':\n    with tempfile.TemporaryDirectory() as tmp:\n        base = Path(tmp)\n        (base / 'broken.json').write_text('{oops', encoding='utf-8')\n        for name in ('missing.json', 'broken.json'):\n            try:\n                load_config(base / name)\n            except ConfigError as exc:\n                print(name, '->', exc, '| cause =', type(exc.__cause__).__name__)\n",
        "solution": "import json\nimport tempfile\nfrom pathlib import Path\n\n\nclass ConfigError(Exception):\n    pass\n\n\ndef load_config(path):\n    target = Path(path)\n    try:\n        text = target.read_text(encoding='utf-8')\n    except OSError as exc:\n        raise ConfigError(f'读取失败: {target.name}') from exc\n    try:\n        return json.loads(text)\n    except json.JSONDecodeError as exc:\n        raise ConfigError(f'格式错误: {target.name}') from exc\n\n\nif __name__ == '__main__':\n    with tempfile.TemporaryDirectory() as tmp:\n        base = Path(tmp)\n        (base / 'good.json').write_text('{\"a\": 1}', encoding='utf-8')\n        (base / 'broken.json').write_text('{oops', encoding='utf-8')\n        for name in ('missing.json', 'broken.json', 'good.json'):\n            try:\n                print(name, '->', load_config(base / name))\n            except ConfigError as exc:\n                cause = type(exc.__cause__).__name__\n                print(name, '->', exc, '| cause =', cause)\n",
        "checks": [
          "能否让文件缺失与解析失败分别表现为 ConfigError 的 __cause__，且类型不同",
          "能否不在 except 里打印完整堆栈，而是把信息交给上层统一处理",
          "能否保证没有任何一条失败路径返回 None 来掩盖问题",
          "能否用断言检查 type(exc.__cause__) 与预期类型一致"
        ],
        "hints": [
          "把读取与解析分成两个 try，才能让两类底层异常各自作为 cause",
          "Path.read_text 抛出的失败属于 OSError 子树，捕获父类即可",
          "想验证链路是否成立，就在外层打印 type(exc.__cause__).__name__"
        ]
      }
    ]
  },
  "05-01-03": {
    "concept": {
      "oneLine": "with 把进入与释放编译成固定结构，ExitStack 支持动态数量的资源",
      "points": [
        "with 只要求对象实现 __enter__ 与 __exit__，两个方法的返回值分别决定绑定变量与是否吞掉异常。",
        "多个 with 或 ExitStack 中的多个注册项按后进先出释放，顺序由依赖关系决定而不是书写习惯。",
        "contextlib.contextmanager 用一个生成器把 yield 前后切成进入与退出两段，异常在 yield 处注入。",
        "ExitStack 适合数量在运行时才确定的资源，close 时按注册逆序统一关闭。"
      ],
      "terms": [
        {
          "name": "上下文管理器",
          "def": "实现 __enter__ 与 __exit__ 的对象，能在 with 块结束时保证释放动作执行。"
        },
        {
          "name": "__exit__",
          "def": "接收异常三元组的方法，返回真值表示异常已被处理、不再向外传播。"
        },
        {
          "name": "ExitStack",
          "def": "运行时按需注册多个清理动作、退出时逆序执行的容器。"
        },
        {
          "name": "@contextmanager",
          "def": "把单 yield 生成器适配成上下文管理器的装饰器。"
        }
      ]
    },
    "principle": {
      "body": "with 在编译期被改写成带 finally 的结构：先调用 mgr.__enter__()，把返回值绑定到 as 后面的名字（没有 as 就丢弃），然后进入块体；块体正常结束或带异常离开时，都调用 mgr.__exit__(exc_type, exc, tb)。正常退出的三个参数是 None；异常退出时分别是异常类、实例与 traceback。__exit__ 返回真值，解释器把这个异常当作已处理，继续执行 with 之后的语句；返回假值或 None，异常继续向外传播。释放动作因此由语言结构保证，而不是靠调用者记得写 close。\n\n同时写 `with A() as a, B() as b:` 与嵌套两个 with 等价：先进入 A 再进入 B，退出时先退 B 再退 A，是严格的栈序。顺序不是风格问题——B 的构造可能依赖 A 已就绪，那么释放就必须反过来，先让 B 停止使用 A。contextlib.ExitStack 把这套栈序搬到运行期：enter_context 立即进入并压栈，callback 只登记不调用，close 时按注册逆序逐个执行；pop_all 把全部登记项转移到新栈，用于把清理责任交给别人。\n\n@contextmanager 用生成器实现协议：进入时把执行推进到 yield，yield 的值成为 as 的绑定；退出时把控制流送回 yield 之后。块体抛异常时，异常被 throw 进生成器并在 yield 处重新抛出；生成器若用 try/except 接住并正常结束，__exit__ 相当于返回真值，异常被吞掉；没接住就继续向外传播。关键约束是 yield 之后的清理代码只有写在 finally 里才能在异常路径上执行，因为异常在 yield 那一行炸开，后面的普通语句没有机会运行。另一个约束是必须恰好 yield 一次。\n\n三条实验足以定论：用打印语句观察两个嵌套 with 的进入与退出顺序是否互为镜像；在 @contextmanager 函数里把清理写在 yield 之后而不加 finally，制造块内异常，会看到清理没有执行；把 __exit__ 的返回值改成 True，同样的异常不再出现在调用方。ExitStack 的栈序也能直接观察：注册三个打印型 callback，close 后输出是注册的反序。",
      "source": null,
      "pitfalls": [
        "在 @contextmanager 里把释放代码写在 yield 之后却没有 try/finally，块内一抛异常，文件或锁就永远不释放。",
        "多个 with 按依赖正序书写却以为释放也正序，先关掉被依赖的对象，后关的对象在退出时访问已释放资源报错。",
        "让 __exit__ 返回 True 来顺手忽略异常，调用方拿不到任何信号，故障被静默降级成正常流程。",
        "把只提供 close 方法的对象直接塞进 with，运行到那一行就抛 AttributeError，因为协议方法不存在。"
      ]
    },
    "objective": [
      {
        "id": "05-01-03-o1",
        "q": "一个对象要能被 with 语句使用，最少需要满足什么条件？",
        "options": [
          "实现 __enter__ 与 __exit__ 两个方法",
          "实现 __init__ 与 close 两个方法",
          "继承 contextlib.ContextDecorator 基类",
          "实现 __iter__ 并返回自身作为迭代器"
        ],
        "answer": 0,
        "explain": "B 描述的是文件式资源的手写习惯，with 只认协议方法，close 不在协议里；C 把可选工具当必需基类，装饰器只是适配手段；D 混淆了迭代协议与上下文协议，两者没有继承关系。A 正确：两个方法构成完整的上下文管理器协议。",
        "tag": "concept"
      },
      {
        "id": "05-01-03-o2",
        "q": "`with A() as a, B() as b:` 执行时，进入与退出分别是什么顺序？",
        "options": [
          "进入 A、进入 A，退出 B、退出 A",
          "进入 B、进入 A，退出 A、退出 B",
          "进入 A、进入 B，退出 B、退出 A",
          "进入 A、进入 B，退出 A、退出 B"
        ],
        "answer": 2,
        "explain": "A 把进入写重复了，两个对象各进入一次；B 让后面的先进入，与从左到右求值的规则相反；D 让退出与进入同序，等于没有栈结构，依赖关系会被破坏。C 正确：进入按书写顺序，退出严格逆序，B 的清理先于 A。",
        "tag": "principle"
      },
      {
        "id": "05-01-03-o3",
        "q": "下面的上下文管理器在块内抛异常时会发生什么？\n```py\n@contextlib.contextmanager\ndef guard():\n    print('in')\n    yield\n    print('out')\n```",
        "options": [
          "打印 in 与 out，异常被吞掉",
          "只打印 in，异常越过 out 继续向外传播",
          "打印 in 与 out，然后抛出新的 RuntimeError",
          "进入时就报错，因为生成器必须 yield 一个值"
        ],
        "answer": 1,
        "explain": "A 以为 yield 之后的代码是必经路径，实际异常在 yield 处炸开，后面的 print 不会执行；C 混淆了「跳过清理」与「抛新异常」，这里没有新异常产生；D 把 yield 的返回值当必需项，yield 空值完全合法。B 正确：没有 finally 包住 yield，清理就被跳过。",
        "tag": "pitfall"
      },
      {
        "id": "05-01-03-o4",
        "q": "d 是空字典，执行下面代码后屏幕上是什么？\n```py\nimport contextlib\n\nwith contextlib.suppress(KeyError):\n    d['k']\nprint('after')\n```",
        "options": [
          "先打印 traceback，after 不执行",
          "什么都不打印，异常继续传播",
          "打印 after，同时 KeyError 被重新抛出一次",
          "只打印 after，KeyError 被 suppress 吞掉"
        ],
        "answer": 3,
        "explain": "A 误判 suppress 的作用，它正是让指定异常安静通过的；B 以为异常照旧外抛，那 suppress 就失去意义；C 发明了「吞掉再抛一次」的语义，解释器不会重复抛出同一异常。D 正确：suppress 的 __exit__ 对匹配类型返回真值，后续语句照常执行。",
        "tag": "practice"
      },
      {
        "id": "05-01-03-o5",
        "q": "一个函数要在运行时按配置打开 1 到 20 个文件，且必须全部成功才继续，最合适的资源管理方式是？",
        "options": [
          "把打开的对象放进列表，最后在 finally 里循环 close",
          "写 20 层嵌套的 with，用不到的层传 None",
          "用 ExitStack，在循环里 enter_context 打开，异常时统一逆序关闭",
          "用 contextlib.closing 逐个包一层，不考虑打开顺序"
        ],
        "answer": 2,
        "explain": "A 能跑但需要手写关闭循环，中途 open 失败时列表里只有半批对象，容易漏关；B 把数量写死在源码里，配置一变就要改代码；D 的 closing 只补 close，不解决动态数量与逆序释放。C 正确：ExitStack 在运行期登记任意多个资源，失败时按逆序回滚已进入的部分。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "05-01-03-s1",
        "task": "实现上下文管理器 open_all(paths)：进入时按顺序打开全部文件，任何一个失败都要把已打开的文件逆序关闭后再抛出原异常，退出时同样逆序关闭。用 ExitStack 实现，并用两个真实路径加一个不存在路径验证回滚是否发生。",
        "scaffold": "import tempfile\nfrom contextlib import ExitStack, contextmanager\nfrom pathlib import Path\n\n\n@contextmanager\ndef open_all(paths):\n    # 用 ExitStack 逐个 enter_context，让 with 结构负责回滚\n    pass\n\n\nif __name__ == '__main__':\n    with open_all(['a.txt']) as handles:\n        print([h.name for h in handles])\n",
        "solution": "import tempfile\nfrom contextlib import ExitStack, contextmanager\nfrom pathlib import Path\n\n\n@contextmanager\ndef open_all(paths):\n    with ExitStack() as stack:\n        handles = [stack.enter_context(open(p, 'r', encoding='utf-8')) for p in paths]\n        yield handles\n\n\nif __name__ == '__main__':\n    with tempfile.TemporaryDirectory() as tmp:\n        base = Path(tmp)\n        for name in ('a.txt', 'b.txt'):\n            (base / name).write_text(name, encoding='utf-8')\n\n        with open_all([str(base / 'a.txt'), str(base / 'b.txt')]) as handles:\n            print('已打开:', [h.name for h in handles])\n            print('内容:', [h.read().strip() for h in handles])\n\n        try:\n            with open_all([str(base / 'a.txt'), str(base / 'nope.txt'), str(base / 'b.txt')]):\n                print('不该走到这里')\n        except FileNotFoundError as exc:\n            print('回滚后抛出原始异常:', exc.filename)\n",
        "checks": [
          "能否在第二个文件打开失败时自动关闭已打开的第一个文件",
          "能否让异常保持原始类型向外传播，而不是包装成自定义异常",
          "能否让成功路径与失败路径共用同一段释放逻辑",
          "能否不手写 close 循环就完成清理"
        ],
        "hints": [
          "ExitStack 的 enter_context 会立即进入并把退出动作压栈",
          "把打开动作写进列表推导，失败时栈里已有的项照样会被关闭",
          "用 try/finally 手写也能过，但会让释放逻辑出现两处"
        ]
      }
    ]
  },
  "05-01-04": {
    "concept": {
      "oneLine": "异常类按调用方能否分别处理来分层，让 except 的粒度等于业务决策的粒度",
      "points": [
        "异常类是公开接口，类名与继承位置一旦发布就被调用方按类型捕获，改名等于破坏性变更。",
        "分层依据应是调用方能否采取不同补救动作（可重试、需改输入、需人介入），而不是代码模块或函数。",
        "异常应携带结构化字段（下标、键名、路径），消息只负责给人看，程序判定读字段。",
        "自定义异常从 Exception 派生而不是 BaseException，避免被当作控制信号而绕过常规捕获。"
      ],
      "terms": [
        {
          "name": "异常根类",
          "def": "一个库对外暴露的顶层异常，调用方用一个 except 就能兜住该库全部失败。"
        },
        {
          "name": "异常分层",
          "def": "按可处理性把异常组织成父子关系的做法，父类用于粗捕获，子类用于分流。"
        },
        {
          "name": "结构化字段",
          "def": "挂在异常实例上的具名属性，供调用方程序化读取，不必解析消息文本。"
        }
      ]
    },
    "principle": {
      "body": "raise 语句接受异常类或实例，接受类时解释器会无参构造一个实例。异常一旦被捕获，调用方拿到的是实例，可以用 isinstance 判定类型、用属性取上下文、用 str() 取消息。except 的匹配走 isinstance，因此异常类的继承树就是调用方的选择菜单：写父类等于声明这些失败我用同一种方式处理，写子类等于声明这一种要单独处理。pickle 传输异常时默认按类与 args 重建实例，所以自定义 __init__ 若把关键信息放进关键字参数而不写进 args，跨进程回传异常会在重建阶段失败。\n\n一个库若每层函数都造新异常，调用方写不出稳定的 except，只能在最外层写 except Exception，等于放弃按类型分流的能力。反过来，全库只抛 ValueError，调用方也无法区分用户输入错了和远端返回了畸形数据。可处理性是唯一稳定的切分维度：调用方对可重试与需改配置的反应完全不同，而对错误来自哪个模块通常并不关心。这也解释了标准库为什么把 OSError 细分成 FileNotFoundError、PermissionError 等子类——它们对应不同的补救动作。\n\n过度细分同样有害：为每个函数造一个新异常，调用方要么逐个列举，要么退化成捕获父类，细分没有换来任何决策能力。另一条边界是构造签名：带必填关键字参数的异常在 raise 时更啰嗦，在 pickle 重建、日志格式化、被框架统一包装时都可能出问题。还有一条容易被忽略：把敏感数据塞进异常消息（完整连接串、令牌）会随日志扩散，结构化字段应存标识而不是凭据。\n\n验证分层是否合理，可以站到调用方视角写测试：只 import 该库的根异常，尝试用一个 except 覆盖最常见的三种失败，看是否成立；再针对其中一种写更窄的 except，看是否只影响那一类。验证 pickle 兼容性，可以把带自定义 __init__ 的异常实例用 pickle.dumps 与 loads 往返一次，成功与否直接暴露签名问题。验证字段可用性，检查调用方是否必须先解析 str(exc) 才能拿到下标或路径，若是则说明该信息该升级为属性。",
      "source": null,
      "pitfalls": [
        "为每个函数造一个新异常类，调用方只能写 except Exception，分层白做还多出一堆类要维护。",
        "自定义 __init__ 只收关键字参数、不把参数写进 args，异常跨进程回传时在 pickle 重建阶段直接失败。",
        "异常消息里拼进完整连接串或令牌，一次日志采集就把凭据扩散到多处存储。",
        "让根异常继承 BaseException 以便捕获一切，结果 Ctrl-C 也被业务分支接住，进程无法正常中断。"
      ]
    },
    "objective": [
      {
        "id": "05-01-04-o1",
        "q": "判断一个自定义异常该放在继承树的哪一层，最可靠的依据是什么？",
        "options": [
          "抛出它的函数属于哪个模块，就归到该模块的异常类下",
          "按抛出点的代码行号顺序，从前往后编号分层",
          "按消息文本的长度，消息越长归到越具体的子类",
          "按调用方是否需要采取不同补救动作来划分父子关系"
        ],
        "answer": 3,
        "explain": "A 按模块切分只对维护者有意义，调用方关心的是补救动作而不是错误出自哪个文件；B 把行号当层次依据，重构一次就全乱；C 用消息长度决定类型，与处理方式毫无关系。D 正确：分层的价值在于让 except 的粒度贴合决策粒度。",
        "tag": "concept"
      },
      {
        "id": "05-01-04-o2",
        "q": "`raise MyError` 与 `raise MyError('detail')` 在解释器层面有什么区别？",
        "options": [
          "前者不创建实例，捕获时拿到的是类对象",
          "前者无参构造实例，捕获到的仍是实例，只是 args 为空",
          "前者抛出的是异常类本身，isinstance 判定会失败",
          "前者会跳过 except 匹配，直接终止进程"
        ],
        "answer": 1,
        "explain": "A 与 C 都把类与实例弄混，raise 类时解释器会实例化，捕获到的永远是实例；D 高估了后果，两种写法都走同一套匹配流程。B 正确：区别只在实例的 args 是否为空，从而影响 str() 的输出。",
        "tag": "principle"
      },
      {
        "id": "05-01-04-o3",
        "q": "某库为 30 个函数各定义一个异常类，全部直接继承 Exception 而没有共同父类，调用方最可能遇到什么问题？",
        "options": [
          "异常无法被 raise，必须继承 BaseException 才行",
          "异常消息会自动丢失，只剩类型名",
          "无法用一个 except 覆盖整库失败，只能逐个列举或退回宽捕获",
          "异常类数量会让 import 慢到不可接受"
        ],
        "answer": 2,
        "explain": "A 错在继承方向，Exception 正是常规异常的基类；B 与事实不符，消息仍保存在 args 与 str() 中；D 夸大导入成本，几十个类定义对导入时间没有可感影响。C 才是真实代价：缺少共同父类，调用方失去粗粒度兜底的能力。",
        "tag": "pitfall"
      },
      {
        "id": "05-01-04-o4",
        "q": "下面代码最终会打印什么？\n```py\nclass Root(Exception):\n    pass\n\n\nclass Sub(Root):\n    pass\n\n\ntry:\n    raise Sub('x')\nexcept Root:\n    print('root')\nexcept Sub:\n    print('sub')\n```",
        "options": [
          "打印 root，Sub 分支永远走不到",
          "打印 sub，更具体的子类会自动优先",
          "两个分支依次打印 root 与 sub",
          "抛出异常，因为匹配出现歧义"
        ],
        "answer": 0,
        "explain": "B 假设解释器会按具体程度自动排序，实际按书写顺序取第一个匹配项；C 误以为会继续匹配后续分支，命中即跳出；D 凭空发明歧义报错，isinstance 匹配没有歧义。A 正确：Root 在前就把整棵子树截走，Sub 分支成了死代码。",
        "tag": "practice"
      },
      {
        "id": "05-01-04-o5",
        "q": "给一个会被多进程调用的解析库设计异常，下面哪种方案最经得起长期使用？",
        "options": [
          "每个解析函数各定义一个异常，消息里写清函数名便于定位",
          "统一抛 RuntimeError，把细节全部拼进消息字符串",
          "所有失败都返回 None，由调用方判断结果是否为空",
          "一个公共根异常加少量按可处理性划分的子类，关键上下文放具名属性"
        ],
        "answer": 3,
        "explain": "A 会让调用方无法统一捕获，函数改名还会连带改异常名；B 丢掉类型信息，调用方只能解析字符串；C 用返回值代替异常，把「空结果合法」与「解析失败」混成一个信号。D 正确：根类保证可兜底，子类保留分流能力，属性让信息可程序化读取。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "05-01-04-s1",
        "task": "为文本解析模块设计异常层次：根异常 ParseError 下分 EmptyInputError 与 BadSyntaxError，后者要带 line 与 column 两个属性，并把构造参数写进 args 以便跨进程重建。实现 parse_lines(text)，空输入抛前者、出现合法字符集之外的字符抛后者，最后分别演示粗捕获与细分捕获。",
        "scaffold": "class ParseError(Exception):\n    pass\n\n\nclass EmptyInputError(ParseError):\n    pass\n\n\nclass BadSyntaxError(ParseError):\n    def __init__(self, message, line, column):\n        super().__init__(message, line, column)\n        self.line = line\n        self.column = column\n\n\ndef parse_lines(text):\n    # 逐行检查，按情况抛不同子类\n    pass\n",
        "solution": "class ParseError(Exception):\n    \"\"\"解析模块的根异常，调用方可用它兜住全部失败。\"\"\"\n\n\nclass EmptyInputError(ParseError):\n    \"\"\"整段输入为空，调用方应提示补内容。\"\"\"\n\n\nclass BadSyntaxError(ParseError):\n    \"\"\"出现非法字符，调用方应定位到行列后修正输入。\"\"\"\n\n    def __init__(self, message, line, column):\n        super().__init__(message, line, column)\n        self.line = line\n        self.column = column\n\n\ndef parse_lines(text):\n    if not text or not text.strip():\n        raise EmptyInputError('输入为空')\n    rows = []\n    for line_no, line in enumerate(text.splitlines(), start=1):\n        for col_no, ch in enumerate(line, start=1):\n            if ch == '#':\n                break\n            if not (ch.isalnum() or ch in ' \\t_-'):\n                raise BadSyntaxError(f'非法字符 {ch}', line_no, col_no)\n        rows.append(line)\n    return rows\n\n\nif __name__ == '__main__':\n    samples = ['', 'ok line\\n', 'bad $ line\\n']\n    for text in samples:\n        try:\n            print('ok:', parse_lines(text))\n        except ParseError as exc:\n            print('粗捕获:', type(exc).__name__, exc)\n            if isinstance(exc, BadSyntaxError):\n                print('细分处理: line', exc.line, 'column', exc.column)\n",
        "checks": [
          "能否用一个 except ParseError 兜住两种失败，再用 isinstance 分流其中一种",
          "能否让 BadSyntaxError 的 line 与 column 为独立属性而不是拼在消息里",
          "能否让构造参数进入 args，使 pickle 往返不报错",
          "能否验证空字符串与全空白字符串走同一分支"
        ],
        "hints": [
          "先把根异常与两个子类的父子关系定下来，再想各自的字段",
          "super().__init__(message, line, column) 决定 args 的内容",
          "用 isinstance 而不是比较 type()，让子类也能被识别"
        ]
      }
    ]
  },
  "05-01-05": {
    "concept": {
      "oneLine": "写 try 几乎不花钱，抛出才花钱，所以异常适合罕见分支而不适合当返回通道",
      "points": [
        "3.11 起进入 try 的成本接近零，异常信息以表的形式与代码分离，正常路径不执行附加指令。",
        "抛出成本由构造实例、填充 traceback、沿栈展开三部分构成，帧越深越贵。",
        "异常对象持有 traceback，traceback 持有帧，帧持有局部变量，长期保存异常就拖住整条引用链。",
        "用异常表达正常分支会让热路径成本随失败率线性上升，迭代协议里的 StopIteration 是语言内置的例外。"
      ],
      "terms": [
        {
          "name": "零成本异常",
          "def": "正常路径不产生附加指令、只在抛出时查表的异常实现方式。"
        },
        {
          "name": "traceback",
          "def": "异常发生时逐帧记录的位置链，由异常对象通过 __traceback__ 持有。"
        },
        {
          "name": "异常控制流",
          "def": "用抛出与捕获承担正常分支跳转的写法，可读性尚可但热路径代价高。"
        }
      ]
    },
    "principle": {
      "body": "3.11 之前的实现靠 SETUP_FINALLY 这类指令在进入 try 时压入块栈条目、退出时弹出，即使从不抛异常也要付出这点固定开销。3.11 起改成异常表：编译器把 try 覆盖的字节码范围与对应 handler 入口记进一张表，与代码并存但不被执行，正常路径上一条附加指令都没有。真正抛出时才走另一条路：构造异常实例（分配对象、执行 __init__）、沿当前帧链填充 traceback（每层记一个位置）、再从最内层逐帧回退并查表匹配。这三步都不便宜，且 traceback 的填充成本随调用深度线性增长。\n\n把进入成本压到零，等于宣布写 try 不需要犹豫，语言因此可以放心地把异常用于罕见但真实的失败：文件缺失、键不存在、连接断开。但这条设计有意不为高频失败优化——异常一旦被当作正常返回通道，构造与展开的成本就落到了主路径上。这也解释了迭代协议为什么用 StopIteration：它由 for 循环按固定协议在内部消费，不需要携带上下文，也不需要用户写 handler；业务代码模仿这种做法，就得自己承担每次构造的开销。\n\n成本的量级要靠测量而不是直觉：同一循环里抛一次并捕获的开销明显高于一次字典查找，差距可到两个数量级，而未抛异常的 try 块几乎测不出差异。另一条失效路径在内存：异常对象的 __traceback__ 持有帧，帧持有局部变量，把异常存进列表或挂在全局状态上，等于把当时的整个调用现场钉在内存里；except ... as e 在分支结束时由解释器解除绑定，正是为了避免 e、traceback、帧三者构成引用环。\n\n用 timeit 在同一段逻辑上分别测 try 包裹但不抛、以及必定抛异常两种情况，差值就是抛出路径的成本；把调用深度从一层加到十层，差值随之上升。用 tracemalloc 观察：捕获后把异常存进列表，再看该对象能否拿到帧的局部变量，即可确认现场被拖住。判断某处是否误用，只看失败率——失败是常态就该改用返回值或 dict.get，失败是例外才保留异常。",
      "source": null,
      "pitfalls": [
        "在每秒数十万次的循环里用异常表示「没找到，继续下一个」，失败率高时整个循环被抛出成本主导，profile 里却容易被归因成语言慢。",
        "把捕获到的异常对象长期存进列表或缓存，traceback 拖住帧与局部变量，内存随运行时间持续上涨。",
        "为了省一次判断把 KeyError 当成正常分支，同时用宽泛的 except 包住整个循环，真实的编程错误被一起吞掉。",
        "在 except 里调用可能再次失败的清理代码而不加保护，清理抛出的新异常替换了原始异常，现场信息丢失。"
      ]
    },
    "objective": [
      {
        "id": "05-01-05-o1",
        "q": "关于 try 语句的开销，下面哪种描述与 CPython 3.11 之后的实现一致？",
        "options": [
          "进入 try 要压栈，开销与块内语句数量成正比",
          "进入 try 几乎没有开销，代价集中在真正抛出并展开的那一侧",
          "try 的开销与 except 分支数量成正比，分支越多越慢",
          "try 的开销等于一次函数调用，与是否抛出无关"
        ],
        "answer": 1,
        "explain": "A 描述的是旧版块栈实现，且开销也不随块内语句数增长；C 把 handler 数量当成本因素，查表发生在抛出之后；D 把进入成本抬到函数调用级别，实测几乎测不出差异。B 正确：异常表让正常路径零成本，代价后移到抛出侧。",
        "tag": "principle"
      },
      {
        "id": "05-01-05-o2",
        "q": "一次异常的抛出成本主要由哪几部分构成？",
        "options": [
          "构造实例、逐帧填充 traceback、沿栈回退并匹配 handler",
          "编译期生成异常表、运行期查表、以及垃圾回收扫描",
          "分配栈帧、切换线程状态、刷新标准输出缓冲",
          "解析异常消息字符串、写入日志文件、同步磁盘"
        ],
        "answer": 0,
        "explain": "B 把编译期工作算进运行期，异常表在编译时生成；C 与 D 描述的是外部副作用，抛异常本身不写日志也不刷缓冲。A 正确：实例化、traceback 填充、栈展开三步构成主要成本，且随调用深度增长。",
        "tag": "principle"
      },
      {
        "id": "05-01-05-o3",
        "q": "把捕获到的异常对象存进一个长期存在的列表，最需要警惕的副作用是什么？",
        "options": [
          "异常对象会在下一次 raise 时被自动复用，导致类型错乱",
          "列表会自动把异常转成字符串，属性全部丢失",
          "traceback 持有帧与局部变量，整条引用链被拖住不放",
          "解释器会拒绝把异常放进容器，运行时报 TypeError"
        ],
        "answer": 2,
        "explain": "A 凭空发明复用机制，每次 raise 都构造新实例；B 错在容器不做隐式转换，存进去的仍是对象；D 与事实不符，异常可以自由放进任何容器。C 正确：__traceback__ 指向帧，帧指向局部变量，长期持有等于长期驻留内存。",
        "tag": "pitfall"
      },
      {
        "id": "05-01-05-o4",
        "q": "d 有一万个键，下面循环每次都能命中，最可能观察到什么现象？\n```py\nfor k in keys:\n    try:\n        v = d[k]\n    except KeyError:\n        v = None\n```",
        "options": [
          "每次迭代都抛一次 KeyError，循环极慢",
          "try 块让每次迭代多一次函数调用开销",
          "KeyError 分支被预先执行，覆盖了正常取值",
          "几乎没有额外开销，与 d.get(k) 处于同一量级"
        ],
        "answer": 3,
        "explain": "A 误判命中率，全部命中时一次异常都不会抛出；B 把 try 想成函数调用，它不产生调用；C 颠倒执行顺序，handler 只在异常发生时才进入。D 正确：进入 try 零成本，命中路径只做一次下标查找。",
        "tag": "practice"
      },
      {
        "id": "05-01-05-o5",
        "q": "一个函数约九成调用都会遇到「目标不存在」，此时最合适的实现策略是？",
        "options": [
          "改用返回哨兵值或 dict.get 这类不抛异常的接口，把异常留给真正罕见的情况",
          "继续用异常表示未找到，因为 EAFP 是推荐风格",
          "在异常里附带完整 traceback 字符串，方便事后统计失败率",
          "用 sys.settrace 记录每次调用的结果，再决定是否抛异常"
        ],
        "answer": 0,
        "explain": "B 把风格当无条件规则，EAFP 的收益建立在失败罕见的前提上；C 让每次失败多付一次 traceback 格式化成本，失败越多越慢；D 用跟踪钩子处理业务分支，开销远超异常本身。A 正确：失败是常态时，让常态路径走廉价分支。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "05-01-05-s1",
        "task": "写一个基准脚本：对同一个字典，用 timeit 比较 try/except KeyError 与 dict.get 在命中率百分之百与命中率为零两种情形下的耗时，打印四种组合的结果，并按命中率给出该选哪种写法的结论。",
        "scaffold": "import timeit\n\n\ndef bench(hit_ratio):\n    # 构造键列表，按比例掺入不存在的键，分别测两种写法\n    pass\n\n\nif __name__ == '__main__':\n    for ratio in (1.0, 0.0):\n        print(ratio, bench(ratio))\n",
        "solution": "import timeit\n\n\ndef make_keys(total, hit_ratio):\n    hit = int(total * hit_ratio)\n    keys = [f'k{i}' for i in range(hit)]\n    keys += [f'miss{i}' for i in range(total - hit)]\n    return keys\n\n\ndef bench(hit_ratio, total=2000, repeat=5):\n    data = {f'k{i}': i for i in range(total)}\n    keys = make_keys(total, hit_ratio)\n\n    def with_try():\n        out = []\n        for key in keys:\n            try:\n                out.append(data[key])\n            except KeyError:\n                out.append(None)\n        return out\n\n    def with_get():\n        return [data.get(key) for key in keys]\n\n    t_try = min(timeit.repeat(with_try, number=20, repeat=repeat))\n    t_get = min(timeit.repeat(with_get, number=20, repeat=repeat))\n    faster = 'try/except' if t_try \u003c t_get else 'dict.get'\n    return {'try': round(t_try, 4), 'get': round(t_get, 4), 'faster': faster}\n\n\nif __name__ == '__main__':\n    for ratio in (1.0, 0.0):\n        print('命中率', ratio, bench(ratio))\n",
        "checks": [
          "能否让两种写法使用完全相同的输入键序列",
          "能否用 min(repeat) 而不是单次计时来压低噪声",
          "能否在看到两种命中率的结果后说出取舍关系",
          "能否避免把异常对象存进列表从而干扰内存与计时"
        ],
        "hints": [
          "命中率靠构造键列表实现，不要在同一份数据上改两次",
          "timeit.repeat 返回一组时间，取最小值更稳定",
          "结论要按命中率给，而不是给出一个固定答案"
        ]
      }
    ]
  },
  "05-01-06": {
    "concept": {
      "oneLine": "根异常分支下混着中断与退出信号，只有写 Exception 才不把它们当错误吞掉",
      "points": [
        "BaseException 的直接子类包含 SystemExit、KeyboardInterrupt、GeneratorExit 与 Exception，前三个是控制信号而非错误。",
        "except Exception 只覆盖错误分支，因此不会拦下 Ctrl-C、sys.exit 与生成器关闭。",
        "需要在任何退出路径上清理资源就用 try/finally 或 with，不要指望捕获异常来承担清理职责。",
        "捕获 BaseException 只应出现在进程入口或任务框架最外层，记录后必须原样重抛。"
      ],
      "terms": [
        {
          "name": "BaseException",
          "def": "所有异常的根类，其直接子类包含中断、退出与生成器关闭三类控制信号。"
        },
        {
          "name": "KeyboardInterrupt",
          "def": "由 SIGINT 触发、在解释器主线程抛出的异常，用于打断正在运行的代码。"
        },
        {
          "name": "GeneratorExit",
          "def": "生成器被关闭时在其内部抛出的信号，用于结束 yield 循环。"
        },
        {
          "name": "SystemExit",
          "def": "由 sys.exit 抛出的退出请求，解释器接管后按状态码结束进程。"
        }
      ]
    },
    "principle": {
      "body": "except 的匹配走 isinstance，写 Exception 时匹配集合是 Exception 及其全部子类，BaseException 自身与另外三个直接子类不在其中：SystemExit、KeyboardInterrupt、GeneratorExit。这三者的共同点不是程序出了错，而是控制流要改变：SystemExit 表示调用方要求结束进程，KeyboardInterrupt 表示用户按下了中断键，GeneratorExit 表示有人正在关闭生成器。把它们放到 Exception 之外，是为了让常规错误处理在结构上无法拦截它们。\n\nCtrl-C 的链路从信号层通到字节码层：终端把 SIGINT 送给进程，解释器注册的处理器只设置一个待处理标志，真正的抛出发生在主线程的下一条字节码边界，类型是 KeyboardInterrupt。因此它不在任意时刻出现，而是在指令之间被插入；长时间停留在一次 C 扩展调用里的代码感受不到中断。信号处理器只在主线程运行，工作线程不会凭空收到 KeyboardInterrupt，这也是多线程程序里 Ctrl-C 有时只结束主线程的原因。\n\n裸 except 等价于 except BaseException，一旦出现在业务循环里，Ctrl-C 会被当成普通失败接住，循环继续，用户按多少次都退不出去；更隐蔽的是它同样接住 SystemExit，导致 sys.exit 失效，脚本对外的退出码永远是 0。GeneratorExit 更严格：生成器捕获它之后如果继续 yield 出值，解释器抛 RuntimeError，因为关闭流程已宣告结束。反过来，若用 except Exception 描述业务失败，就得接受一个事实：清理代码不能挂在这条分支上，因为进程被中断时它根本不会进入。\n\n把 `try: raise KeyboardInterrupt except Exception: print('caught')` 写成脚本，会看到没有任何输出，异常照样冒到顶层；改成 except BaseException 或裸 except 才打印 caught。清理是否可靠可以直接测：在 with 块里 sleep，从另一个终端发 SIGINT，观察文件是否被关闭、临时目录是否被删除。要确认某个 except 会否误吞信号，只需检查它是否写了 Exception 之外的宽类型，或在 handler 里打印 type(e) 与 isinstance(e, Exception) 的结果。",
      "source": null,
      "pitfalls": [
        "在轮询循环里写裸 except 兜住所有失败，Ctrl-C 被当成普通错误吞掉，用户只能强行杀掉进程。",
        "用 except BaseException 包住主流程来保证不崩，结果 sys.exit 的退出码被吃掉，脚本对外永远报告成功。",
        "捕获 GeneratorExit 后继续产出值，解释器抛 RuntimeError，生成器的清理逻辑本身变成新的失败源。",
        "以为 finally 覆盖一切退出路径，进程被强制杀死或调用 os._exit 时清理代码根本没有机会执行。"
      ]
    },
    "objective": [
      {
        "id": "05-01-06-o1",
        "q": "下面哪个异常不是 Exception 的子类，因此不会被 `except Exception` 捕获？",
        "options": [
          "KeyboardInterrupt，由用户中断信号触发",
          "ValueError，参数值不符合预期时抛出",
          "FileNotFoundError，目标路径不存在时抛出",
          "RuntimeError，运行期状态不满足要求时抛出"
        ],
        "answer": 0,
        "explain": "B 与 C 都是常见的内置错误，仍在 Exception 子树内；D 同样继承 Exception，写 except Exception 会把它接住。A 正确：KeyboardInterrupt 直接继承 BaseException，与 Exception 平级，常规错误处理在结构上碰不到它。",
        "tag": "concept"
      },
      {
        "id": "05-01-06-o2",
        "q": "Python 收到 SIGINT 之后，KeyboardInterrupt 是在什么位置被抛出的？",
        "options": [
          "在信号处理器内部立即抛出，与当前执行位置无关",
          "在主线程的下一条字节码边界，由解释器检查待处理标志后抛出",
          "在任意一个工作线程里抛出，取决于哪个线程空闲",
          "在进程退出时统一抛出，作为收尾阶段的最后一个异常"
        ],
        "answer": 1,
        "explain": "A 把信号处理器想成直接抛异常的地方，它只设置标志；C 违背了信号处理器只在主线程运行这一约束；D 把中断推迟到退出阶段，与实际时机不符。B 正确：抛出发生在字节码之间的检查点，长时间停留在 C 调用里的代码感知不到。",
        "tag": "principle"
      },
      {
        "id": "05-01-06-o3",
        "q": "一个后台轮询函数写成 `while True: try: poll() except: continue`，用户按 Ctrl-C 后会发生什么？",
        "options": [
          "循环立即结束，KeyboardInterrupt 正常向外传播",
          "进程立刻退出，退出码为 130",
          "循环结束一次迭代后正常返回 None",
          "KeyboardInterrupt 被接住，循环继续，用户无法用 Ctrl-C 退出"
        ],
        "answer": 3,
        "explain": "A 与 B 都假设裸 except 不拦中断，实际上它等价于 except BaseException；C 把 continue 的效果猜错，它回到循环开头而不是返回。D 正确：中断被当成普通失败处理，只能靠关闭终端或更强的手段停下。",
        "tag": "pitfall"
      },
      {
        "id": "05-01-06-o4",
        "q": "执行下面代码，屏幕上会输出什么？\n```py\ntry:\n    raise KeyboardInterrupt\nexcept Exception:\n    print('error')\nfinally:\n    print('clean')\n```",
        "options": [
          "输出 error 与 clean 两行",
          "什么都不输出，进程被中断",
          "输出 clean 一行，KeyboardInterrupt 继续向外传播",
          "输出 error 一行，finally 被异常跳过"
        ],
        "answer": 2,
        "explain": "A 误以为 Exception 能接住中断，两者是平级分支；B 漏掉了 finally 的执行保证；D 把 finally 当可被异常绕过的普通语句。C 正确：handler 不匹配，异常继续传播，但 finally 在离开前必然执行一次。",
        "tag": "practice"
      },
      {
        "id": "05-01-06-o5",
        "q": "批处理脚本要在任何退出路径上删除临时目录，同时不干扰 Ctrl-C 的中断语义，最合适的做法是？",
        "options": [
          "在最外层写 except BaseException，捕到后先删目录再 pass",
          "用 try/finally 或 with 包住主流程，清理放 finally，异常原样传播",
          "注册 atexit 回调删目录，主流程不做任何捕获",
          "在每个函数里写 try/except Exception，逐个删自己创建的文件"
        ],
        "answer": 1,
        "explain": "A 把中断吃掉，Ctrl-C 的语义被破坏；C 的 atexit 在进程被强制杀死或 os._exit 时不会运行，也覆盖不了中途失败；D 把清理散落到各处，漏一处就残留。B 正确：finally 只负责清理、不改变异常传播，中断语义与资源释放兼得。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "05-01-06-s1",
        "task": "写 run_batch(paths)：在临时目录里为每个输入建一份副本，处理结束后删除临时目录。要求用 try/finally 保证清理，except 分支只捕获 Exception 并在记录类型后重抛，最后用一个伪造的 KeyboardInterrupt 验证中断不会被业务分支吞掉。",
        "scaffold": "import shutil\nimport tempfile\nfrom pathlib import Path\n\nTEMP_ROOT = None\n\n\ndef run_batch(paths):\n    # 建临时目录、逐个复制、在 finally 里清理\n    pass\n\n\nif __name__ == '__main__':\n    print(run_batch(['x.txt']))\n",
        "solution": "import shutil\nimport tempfile\nfrom pathlib import Path\n\nTEMP_ROOT = None\n\n\ndef run_batch(paths):\n    global TEMP_ROOT\n    TEMP_ROOT = Path(tempfile.mkdtemp(prefix='batch-'))\n    try:\n        done = []\n        for src in paths:\n            source = Path(src)\n            target = TEMP_ROOT / source.name\n            shutil.copyfile(source, target)\n            done.append(target.name)\n        return done\n    except Exception as exc:\n        print('业务失败，类型:', type(exc).__name__)\n        raise\n    finally:\n        shutil.rmtree(TEMP_ROOT, ignore_errors=True)\n\n\nif __name__ == '__main__':\n    with tempfile.TemporaryDirectory() as tmp:\n        base = Path(tmp)\n        (base / 'x.txt').write_text('hello', encoding='utf-8')\n\n        print('正常路径:', run_batch([str(base / 'x.txt')]))\n        print('临时目录已清理:', not TEMP_ROOT.exists())\n\n        try:\n            run_batch([str(base / 'missing.txt')])\n        except FileNotFoundError as exc:\n            print('缺失文件按 Exception 处理:', exc.filename)\n        print('临时目录已清理:', not TEMP_ROOT.exists())\n\n        try:\n            raise KeyboardInterrupt\n        except Exception:\n            print('不该走到这里')\n        except BaseException as exc:\n            print('中断未被业务分支吞掉:', type(exc).__name__)\n",
        "checks": [
          "能否在正常结束与异常结束两条路径上都删掉临时目录",
          "能否让 except 分支只捕获 Exception 而中断继续向外传播",
          "能否用 TEMP_ROOT.exists() 断言清理已经发生",
          "能否不把清理逻辑写进 except 分支"
        ],
        "hints": [
          "清理动作放在 finally，异常处理只负责记录后重抛",
          "裸 raise 可以保留原异常而不改变类型",
          "验证中断是否被吞，用一个显式抛出的 KeyboardInterrupt 就够"
        ]
      }
    ]
  },
  "05-02-01": {
    "concept": {
      "oneLine": "把路径当成对象而不是字符串，拼接用运算符、属性直接查，平台差异由实现吸收",
      "points": [
        "Path('a') / 'b' 返回一个新对象，只做词法拼接，既不访问磁盘也不检查目标是否存在",
        "name、stem、suffix、parent、parts 全是纯计算属性，文件不存在同样能取到值",
        "字符串不能与 Path 相加，Path 也不能直接 join 字符串，混用要显式转换",
        "iterdir、glob、rglob 返回生成器，目录再大也不会一次性全部列进内存",
        "read_text、write_text、open 是带 encoding 参数的便捷封装，默认整文件读写"
      ],
      "terms": [
        {
          "name": "PurePath",
          "def": "只负责路径词法运算、不接触文件系统的基类，PosixPath 与 WindowsPath 都从它派生"
        },
        {
          "name": "词法规范化",
          "def": "只合并多余的点和分隔符、不查询文件系统的整理方式，与 resolve 的实质解析不同"
        },
        {
          "name": "路径分隔符",
          "def": "平台相关的目录分隔字符，Windows 两种都接受，POSIX 只用正斜杠"
        },
        {
          "name": "相对与绝对",
          "def": "以根开始的路径为绝对路径，否则按当前工作目录解析成绝对位置"
        }
      ]
    },
    "principle": {
      "body": "pathlib 把路径拆成两层。PurePath 只保存驱动器和切开的部件元组，所有运算都在这份元组上做字符串处理；Path 继承它，再加 is_file、stat、open 这些真正触碰文件系统的能力。/ 运算符背后是 __truediv__，它把右侧当成一段路径追加到现有部件之后，用 with_segments 造新对象返回，原对象不变。这一步不需要磁盘，也不检查目标是否存在。\n\n设计动因是消除字符串拼接的平台差异。os.path.join 参数顺序错了不报错而是静默拼错；pathlib 把路径变成可运算的值，配合类型注解就能在接口层声明收 Path 而不是 str。代价是多一层对象开销。\n\n拼接不等于规范化，这是最容易误判的边界。Path('data') / '..' / 'out.txt' 的部件里原样保留两个点，只有 resolve() 才会向文件系统查询并折叠它。也就是说运算符之后的路径在字面上可以指向父目录之外，做安全检查时必须在拼完之后 resolve，再判断结果是否仍落在基准目录之下。\n\nPath('q1.tar.gz').suffix 只取最后一个点号之后的部分，得到 '.gz'，全部后缀要用 suffixes；Path('.bashrc') 的 suffix 是空串，因为开头的点号是隐藏标记而非扩展名分隔符。\n\n可验证的行为：在 Windows 上 Path('A') == Path('a') 为真，POSIX 上为假；跨平台代码拿路径当字典键时，这条差异会改变分组结果。",
      "source": null,
      "pitfalls": [
        "用加号拼路径，反斜杠在普通字符串里会被当成转义起点，路径里凭空多出制表符或换行，报错还指向一个不存在的文件",
        "以为运算符会顺手折叠两个点，安全检查里直接比较字符串前缀，一路穿越到上级目录也判定通过",
        "把 Path 当 str 传给只收字符串的老接口，或者对 Path 调 split，得到的是 AttributeError 而不是预期结果",
        "用 glob('*') 指望列出隐藏文件，POSIX 下点号开头的文件默认不匹配，统计结果少一批"
      ]
    },
    "objective": [
      {
        "id": "05-02-01-o1",
        "q": "PurePath 与 Path 在职责上的分界线是什么？",
        "options": [
          "PurePath 只做路径词法运算，Path 在其上追加访问文件系统的能力",
          "PurePath 是抽象基类无法实例化，只有 Path 能创建对象",
          "PurePath 用于相对路径，Path 只接受绝对路径",
          "两者完全等价，Path 只是 PurePath 的可读别名"
        ],
        "answer": 0,
        "explain": "B 把抽象与实际搞反了，PurePath 可以直接实例化并参与拼接；C 编了一条不存在的分工，两者都能表示相对与绝对路径；D 忽略了 stat、open 这些方法只存在于 Path。A 才对：分界线就在是否触碰文件系统。",
        "tag": "concept"
      },
      {
        "id": "05-02-01-o2",
        "q": "执行 Path('logs') / 'app.log' 时，解释器实际做了什么？",
        "options": [
          "调用 os.path.join 拼接字符串，并立刻 stat 目标确认可写",
          "调 __truediv__ 把右侧作为一段部件追加，用 with_segments 返回新 Path",
          "原地修改左侧对象的分隔符与部件，并把自身返回给调用方",
          "先把两侧都 resolve 成绝对路径，再做字符串连接"
        ],
        "answer": 1,
        "explain": "A 把纯词法运算说成了带 IO 的检查，拼接阶段不会访问磁盘；C 错在可变性，Path 运算返回新对象而原对象不变；D 描述的 resolve 是单独一步，拼接本身不做规范化。B 才是实际路径。",
        "tag": "principle"
      },
      {
        "id": "05-02-01-o3",
        "q": "有人写 p = Path('data') / '..' / 'out.txt'，随后直接 open(p, 'w')，会发生什么？",
        "options": [
          "抛 ValueError，pathlib 在拼接时禁止出现两个点的部件",
          "等价于 Path('data/out.txt')，斜杠运算符会自动折叠上级引用",
          "得到 data/../out.txt，但 open 会拒绝含上级引用的路径",
          "路径字面保留上级引用，实际写入的是 data 父目录下的 out.txt"
        ],
        "answer": 3,
        "explain": "A 与 C 都假设存在一层守卫，实际 open 只把路径交给系统调用，不会检查部件；B 把 resolve 的折叠行为错安到了运算符上。D 才对：拼接不折叠，写出去的文件落在 data 的父目录。",
        "tag": "pitfall"
      },
      {
        "id": "05-02-01-o4",
        "q": "下面代码打印什么？\nfrom pathlib import Path\np = Path('reports/2024/q1.tar.gz')\nprint(p.name, p.stem, p.suffix, len(p.suffixes))",
        "options": [
          "q1.tar.gz q1 .tar.gz 2",
          "q1.tar.gz q1.tar .gz 1",
          "q1.tar.gz q1.tar .gz 2",
          "q1.tar.gz q1 .gz 3"
        ],
        "answer": 2,
        "explain": "A 与 D 都把 stem 当成去掉全部后缀，实际 stem 只去掉最后一个后缀；B 把 suffixes 的长度算成一，它按每个点号切一段，这里是两段。C 才对：名字完整、stem 为 q1.tar、suffix 为 .gz、后缀共两个。",
        "tag": "practice"
      },
      {
        "id": "05-02-01-o5",
        "q": "Web 服务要把用户传来的相对路径拼到上传根目录下，且不允许读到根目录之外的文件。哪种做法可靠？",
        "options": [
          "拼完用字符串 startswith 判断前缀是否为上传根目录",
          "拼完 resolve 成绝对路径，再用 is_relative_to 判断是否落在根目录内",
          "拼之前检查字符串里有没有连续两个点，有就拒绝",
          "拼完用 normpath 整理，路径变短就说明发生了穿越"
        ],
        "answer": 1,
        "explain": "A 的前缀比较会被同前缀的兄弟目录骗过；C 太粗，合法文件名里也可能出现两个点，符号链接还能绕过；D 用长度变化推断穿越，没有因果关系。B 才对：先把路径落到真实位置，再比包含关系。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "05-02-01-s1",
        "task": "实现 safe_join(base, user_path) 与 top_files(root, n)：前者把用户给的相对路径拼到 base 下并拒绝逃逸，后者按体积列出目录里最大的 n 个文件；用断言覆盖上级目录逃逸、绝对路径重置与正常拼接三种情况。",
        "scaffold": "from pathlib import Path\n\n\ndef safe_join(base, user_path):\n    # 返回解析后的绝对路径；越界时抛 ValueError\n    pass\n\n\ndef top_files(root, n=3):\n    # 返回 [(相对路径的 posix 形式, 字节数), ...]，按体积降序\n    pass\n\n\ndef main():\n    print(safe_join('data', 'a/b.txt'))\n\n\nif __name__ == '__main__':\n    main()",
        "solution": "import tempfile\nfrom pathlib import Path\n\n\ndef safe_join(base, user_path):\n    \"\"\"把 user_path 拼到 base 下，解析后必须仍在 base 内部。\"\"\"\n    root = Path(base).resolve()\n    candidate = (root / user_path).resolve()\n    if candidate == root or root in candidate.parents:\n        return candidate\n    raise ValueError(f'path escapes base: {user_path}')\n\n\ndef top_files(root, n=3):\n    \"\"\"按文件体积降序列出最大的 n 个文件。\"\"\"\n    root = Path(root)\n    files = [p for p in root.rglob('*') if p.is_file()]\n    files.sort(key=lambda p: (p.stat().st_size, p.name), reverse=True)\n    return [(p.relative_to(root).as_posix(), p.stat().st_size) for p in files[:n]]\n\n\ndef main():\n    with tempfile.TemporaryDirectory() as tmp:\n        base = Path(tmp) / 'data'\n        (base / 'sub').mkdir(parents=True)\n        (base / 'sub' / 'a.txt').write_text('a' * 10, encoding='utf-8')\n        (base / 'b.txt').write_text('b' * 100, encoding='utf-8')\n        (base / 'skip').mkdir()\n\n        assert safe_join(base, 'sub/a.txt') == base / 'sub' / 'a.txt'\n        assert safe_join(base, 'sub/missing.txt').name == 'missing.txt'\n\n        try:\n            safe_join(base, '../evil.txt')\n        except ValueError:\n            pass\n        else:\n            raise AssertionError('应该拒绝上级目录逃逸')\n\n        outside = (Path(tmp) / 'x.txt').resolve()\n        try:\n            safe_join(base, str(outside))\n        except ValueError:\n            pass\n        else:\n            raise AssertionError('绝对路径会重置拼接，应被拒绝')\n\n        ranking = top_files(base, 1)\n        assert ranking == [('b.txt', 100)], ranking\n        print('ok', ranking)\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否说清运算符只做词法拼接、resolve 才折叠上级引用这条分界",
          "safe_join 对上级目录逃逸与绝对路径重置是否都抛 ValueError",
          "top_files 返回的相对路径是否用 posix 形式，排序是否按字节数降序",
          "是否验证了目标不存在时 resolve 也不会抛错"
        ],
        "hints": [
          "先用 resolve() 把 base 和拼出来的路径都变成真实绝对路径，再判断包含关系",
          "判断包含用 candidate == root or root in candidate.parents，比字符串前缀可靠",
          "top_files 可以先 rglob 过滤 is_file，再用 stat().st_size 当排序键"
        ]
      }
    ]
  },
  "05-02-02": {
    "concept": {
      "oneLine": "模式字母决定截断与读写方向，编码决定字节怎么变成字符，两个参数都该写全",
      "points": [
        "r 要求文件已存在，w 打开即截断，a 写到末尾，x 独占创建且目标存在就报错",
        "b 与 t 互斥：二进制模式返回 bytes 且禁用 encoding，文本模式返回 str 并做编码",
        "加号只叠加读写权限，不改变四个基础模式的截断与定位语义，r+ 可以边读边改",
        "文本模式的默认编码取自平台与运行环境，同一份文件换台机器就可能解不开",
        "文件对象要及时关闭，with 退出时关闭并刷新缓冲，异常路径也不会漏"
      ],
      "terms": [
        {
          "name": "模式串",
          "def": "open 的第二个参数，由 r、w、a、x 之一叠加 b 或 t、再加可选加号组成的标志组合"
        },
        {
          "name": "换行翻译",
          "def": "文本模式下把回车换行折算成单个换行符的读时行为，写时按平台反向转换"
        },
        {
          "name": "errors 处理器",
          "def": "解码失败时的策略，strict 抛错、replace 塞替换字符、ignore 直接丢字节"
        },
        {
          "name": "编码 cookie",
          "def": "文本模式 tell 返回的不透明位置标记，只能原样交给 seek 使用"
        }
      ]
    },
    "principle": {
      "body": "open 在文本模式下返回三层对象：最里面是操作文件描述符的原始层，中间是按块读写的缓冲层，最上面是负责编码与换行翻译的文本层。写字符串时，文本层先按 encoding 编成字节交给缓冲层，缓冲层攒够一块再交给操作系统；读的时候方向反过来，缓冲层一次从内核取一大块，文本层在块内增量解码。编码不是逐字符转换，而是按块转换，解码器必须处理块边界上被切断的多字节序列。\n\n这种分层解释了文本模式的一条硬限制：seek 不能随便给字节偏移。文本层解码时维护的状态让它无法从任意字节位置重新对齐，所以 tell 返回不透明 cookie，seek 只接受这个 cookie 或零。二进制模式跳过文本层，位置就是真实字节偏移，可以随意 seek。\n\n模式语义有几条容易想当然。w 在打开那一刻就截断文件，哪怕随后一行都不写；两个进程先后用 w 打开同一路径，后开的那次已经把前者的内容清空。a 在 POSIX 上以追加标志打开，每次写都定位到末尾，先 seek 再写也不改变落点。x 用独占创建实现，目标已存在就抛 FileExistsError。\n\n默认编码是最隐蔽的失效点。文本模式不写 encoding 时，编码由 locale 决定，同一份 UTF-8 文件在另一台机器上可能被当成本地编码解释，抛 UnicodeDecodeError，或者更糟，静默产出错字。\n\n可验证结论：用 w 打开后立刻关闭，文件长度变为零；a 模式下 seek(0) 再 write，内容仍追加在末尾；文本模式 tell 得到的数值与字节数不相等。",
      "source": null,
      "pitfalls": [
        "拿 w 模式做读改写，打开瞬间原内容已被清空，再读只拿到空串，原有数据无法恢复",
        "文本模式不写 encoding，换台机器或换个容器就解码失败，报错位置还指向无关的行",
        "用追加加读的模式想既读又写，忘了追加时读指针也在末尾，read 立刻返回空字符串",
        "二进制模式传 encoding，或文本模式写 bytes，都直接抛异常，报错信息却只说类型不对"
      ]
    },
    "objective": [
      {
        "id": "05-02-02-o1",
        "q": "r+ 与 w+ 都能读写，它们在打开文件时的差别是什么？",
        "options": [
          "r+ 不截断且要求文件存在，w+ 先清空内容再进入读写",
          "r+ 只能读不能写，w+ 才是真正的读写模式",
          "r+ 把写操作追加到末尾，w+ 从头覆盖",
          "两者行为完全相同，只是错误提示文案不同"
        ],
        "answer": 0,
        "explain": "B 把加号的作用看漏了，r+ 本身就可写；C 描述的是 a 系列的追加语义，r+ 的写落点在当前位置；D 忽略了打开瞬间是否截断这个关键差别。A 才对：一个保留原名内容，一个先清零。",
        "tag": "concept"
      },
      {
        "id": "05-02-02-o2",
        "q": "文本模式下为什么不能随意 seek 到一个字节偏移？",
        "options": [
          "可以随意 seek，文本模式内部就是按字节定位的",
          "只有 UTF-8 编码可以，其它编码都需要先转码",
          "文本层解码有状态，tell 返回的是不透明 cookie，seek 只认这种标记",
          "只要把换行参数设成空串就解除限制"
        ],
        "answer": 2,
        "explain": "A 把文本层当成透明外壳，忽略了编码与换行翻译带来的状态；B 编了一条与编码相关的规则，限制与具体编码无关；D 混淆了换行参数与定位能力。C 才对：cookie 是解码器对齐位置的唯一凭据。",
        "tag": "principle"
      },
      {
        "id": "05-02-02-o3",
        "q": "以 a 模式打开文件后先 seek(0) 再 write('xx')，写入位置在哪里？",
        "options": [
          "覆盖文件开头的两个字节，因为 seek 已经把位置移过去了",
          "抛 OSError，追加模式禁止调用 seek",
          "插在当前位置，后面的内容整体后移两个字节",
          "仍然追加到文件末尾，seek 不改变追加落点"
        ],
        "answer": 3,
        "explain": "A 用普通读写模式的行为去推追加模式；B 把限制说重了，追加模式允许 seek，只是写不认它；C 描述的是插入语义，普通文件系统不支持在中间插入。D 才对：追加标志让每次写都重新定位到末尾。",
        "tag": "pitfall"
      },
      {
        "id": "05-02-02-o4",
        "q": "下面代码执行后打印什么？\nfrom pathlib import Path\np = Path('demo.txt')\np.write_text('abc', encoding='utf-8')\nwith open(p, 'w', encoding='utf-8') as f:\n    f.write('x')\nprint(p.stat().st_size, repr(p.read_text(encoding='utf-8')))",
        "options": [
          "4 'xabc'",
          "3 'abc'",
          "1 'x'",
          "抛 FileExistsError，因为目标已经存在"
        ],
        "answer": 2,
        "explain": "A 把 w 当成追加，实际 w 不保留旧内容；B 假设第二次打开没有生效，但 w 已经截断过；D 混淆了 w 与 x，只有 x 才因目标存在而报错。C 才对：打开即截断，写入一个字符后文件长度为 1。",
        "tag": "practice"
      },
      {
        "id": "05-02-02-o5",
        "q": "要给一个可能已存在的日志文件持续追加记录，且不允许清空历史内容，应该用哪种打开方式？",
        "options": [
          "以 w 模式打开，每次写入前先读旧内容再一起写回",
          "以 a 模式打开并显式指定编码与换行参数，只在末尾追加",
          "以 x 模式打开，靠独占创建保证不与其他写者冲突",
          "以 r+ 模式打开后手动 seek 到末尾再写"
        ],
        "answer": 1,
        "explain": "A 用 w 打开瞬间就清空，读旧内容的时机已经太晚；C 在文件已存在时直接抛 FileExistsError，无法持续追加；D 依赖手动定位，多进程并发时容易互相覆盖。B 才对，追加由系统保证落点在末尾。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "05-02-02-s1",
        "task": "实现 append_line(path, text) 与 tail(path, n)：前者以 UTF-8 追加一行，后者只保留最后 n 行；再用断言验证 w 会清空文件、x 在目标存在时抛 FileExistsError、中文写入读回完全一致。",
        "scaffold": "from pathlib import Path\n\n\ndef append_line(path, text):\n    # 追加一行，编码固定为 utf-8\n    pass\n\n\ndef tail(path, n=3):\n    # 返回最后 n 行，去掉行尾换行\n    pass\n\n\ndef main():\n    append_line('log.txt', 'hello')\n\n\nif __name__ == '__main__':\n    main()",
        "solution": "import tempfile\nfrom collections import deque\nfrom pathlib import Path\n\n\ndef append_line(path, text):\n    \"\"\"以 utf-8 追加一行，不触碰已有内容。\"\"\"\n    with open(path, 'a', encoding='utf-8', newline='') as f:\n        print(text, file=f)\n\n\ndef tail(path, n=3):\n    \"\"\"只保留最后 n 行，内存占用与文件行数无关。\"\"\"\n    with open(path, 'r', encoding='utf-8', newline='') as f:\n        return [line.rstrip('\\r\\n') for line in deque(f, maxlen=n)]\n\n\ndef main():\n    with tempfile.TemporaryDirectory() as tmp:\n        log = Path(tmp) / 'app.log'\n        append_line(log, '第一行')\n        append_line(log, '第二行')\n        append_line(log, '第三行')\n        assert tail(log, 2) == ['第二行', '第三行']\n\n        with open(log, 'w', encoding='utf-8') as f:\n            f.write('x')\n        assert log.read_text(encoding='utf-8') == 'x'\n        assert log.stat().st_size == 1\n\n        try:\n            open(log, 'x', encoding='utf-8')\n        except FileExistsError:\n            pass\n        else:\n            raise AssertionError('x 模式在目标存在时应报错')\n\n        append_line(log, '恢复追加')\n        assert log.read_text(encoding='utf-8').splitlines() == ['x恢复追加']\n        print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否说清 w 打开即截断、a 每次写到末尾这两条语义差别",
          "append_line 是否固定 encoding 与 newline，避免平台差异",
          "tail 是否用定长双端队列只保留最后 n 行，而不是读全文件再切片",
          "x 模式在目标存在时是否真的抛 FileExistsError"
        ],
        "hints": [
          "append_line 用 a 模式，不要用 r+ 再手动 seek 到末尾",
          "只需最后 n 行时，给双端队列设 maxlen，它会边读边丢头部",
          "想验证截断语义，写完一个字符后看 st_size 是不是 1"
        ]
      }
    ]
  },
  "05-02-03": {
    "concept": {
      "oneLine": "同一份数据要过线，选哪种格式取决于对方是谁、数据可不可信",
      "points": [
        "json 只表达对象、数组、字符串、数字、布尔与空值，元组变数组、集合与日期要自己转",
        "csv 是按行按分隔符切分的表格文本，读回来全是字符串，不做任何类型推断",
        "pickle 记录类的模块路径与还原指令，反序列化会导入模块，等于让数据带上执行权",
        "json 的 ensure_ascii 默认为真，中文被写成转义序列，文件变大但仍是合法 JSON",
        "三者都只负责结构，不负责并发与原子性，写入路径仍要靠临时文件加替换"
      ],
      "terms": [
        {
          "name": "序列化",
          "def": "把内存里的对象转成可存储或可传输的字节流，反序列化是逆过程"
        },
        {
          "name": "default 钩子",
          "def": "json 编码的参数，遇到不认识的类型时被调用，返回可序列化的替身"
        },
        {
          "name": "表格方言",
          "def": "csv 的一组格式约定，涵盖分隔符、引号字符、行终止符与转义规则"
        },
        {
          "name": "白名单还原器",
          "def": "限制只放行声明过的类，用来收窄 pickle 反序列化可触达的范围"
        }
      ]
    },
    "principle": {
      "body": "json 的编码是一次递归下降：dumps 把对象按类型分派到六种 JSON 形态，字典的键必须先转成字符串，整数键与空值键都会变成字符串键；值类型不在这六种之内就抛 TypeError，除非给了 default 钩子。这套映射单向有损：元组编码成数组，解回来是列表，集合与日期根本没有对应形态。设计动因很直接，JSON 要跨语言可用，就不能携带任何 Python 特有语义。\n\ncsv 更薄，它只是按方言切分与引用文本。写入时字段里若出现分隔符、引号或换行，writer 会加引号并转义；读取时 reader 按同一套规则还原，所有字段都是字符串。它没有 schema，也没有类型，列对齐完全依赖两边约定一致。这既是优点，也是失效点：多行字段与错误的分隔符会让列数错位，而错位不会报错，只会静默搬移数据。\n\npickle 走的是另一条路。它不描述数据，而是描述如何重建对象：编码流里记录类的模块名与限定名，以及一串还原指令。加载时解释器按这些指令导入模块、取到类、调用它的还原方法，对象就这样被造出来。这意味着反序列化等于执行对方指定的构造代码，只要控制字节流就能触发任意调用。所以 pickle 只用于自己写自己读的文件，不是风格建议，而是执行模型推出的结论。\n\n最省事的判据是：跨语言或跨信任域用 json，给人看的表格用 csv，进程间传 Python 对象且通道可信才用 pickle。\n\n可验证结论：把元组编码再解码回来，类型已经从元组变成列表；整数键编码后变成字符串键；对一个匿名函数做 pickle 会直接抛 PicklingError。",
      "source": null,
      "pitfalls": [
        "把 pickle 用在接收外部上传或跨服务传参上，反序列化瞬间就执行对方构造的还原指令",
        "直接编码含日期或集合的对象，抛 TypeError 才发现要准备 default 钩子做转换",
        "用 utf-8 打开带 BOM 的 json 文件再解析，抛 JSONDecodeError 提示 BOM 未处理",
        "csv 读回来的数字是字符串，直接参与算术就报 TypeError，或悄悄做成了字符串拼接"
      ]
    },
    "objective": [
      {
        "id": "05-02-03-o1",
        "q": "json 与 pickle 在表达能力上的根本差异来自什么？",
        "options": [
          "json 是文本所以更慢，pickle 是二进制所以更快，能力相同",
          "json 只表达六种通用类型，pickle 记录类路径因此绑定 Python 运行时",
          "pickle 是二进制所以更安全，json 是文本所以容易被篡改",
          "json 支持全部 Python 类型，pickle 只支持基础类型"
        ],
        "answer": 1,
        "explain": "A 把速度差异当成了能力差异，两者可表达的类型集合根本不同；C 把二进制误当成安全，pickle 反而能触发代码执行；D 说反了，受限制的是 json。B 才对：通用格式必须放弃语言特有类型。",
        "tag": "concept"
      },
      {
        "id": "05-02-03-o2",
        "q": "为什么加载不可信的 pickle 数据可能导致代码执行？",
        "options": [
          "因为 pickle 文件里内嵌了一段可执行的机器码",
          "因为 pickle 用 eval 解析字符串形式的表达式",
          "因为还原对象时会导入记录的模块，并调用还原方法构造实例",
          "因为 pickle 底层用 marshal 加载字节码并直接运行"
        ],
        "answer": 2,
        "explain": "A 描述的像原生可执行文件，pickle 存的是还原指令而非机器码；B 混淆了 pickle 与 eval，它不走字符串求值；D 把 pickle 与 marshal 的职责搞混了。C 才对：导入加构造这条路径本身就是攻击面。",
        "tag": "principle"
      },
      {
        "id": "05-02-03-o3",
        "q": "执行 json.dumps({1: 'a', None: 'b'}) 的结果是什么？",
        "options": [
          "抛 TypeError，JSON 对象的键必须是字符串",
          "原样输出，JSON 允许非字符串的键",
          "抛 ValueError，空值不能出现在对象里",
          "正常输出，两个键都被强制转成字符串"
        ],
        "answer": 3,
        "explain": "A 与 C 都以为会报错，实际编码器对键做了强制转换；B 忽略了 JSON 规范要求键是字符串，输出里不会是裸的整数键。D 才对：键先转成字符串再编码，空值变成字面的 null 字符串。",
        "tag": "pitfall"
      },
      {
        "id": "05-02-03-o4",
        "q": "下面代码打印什么？\nimport json\ndata = {'tags': ('a', 'b'), 'score': 1}\nback = json.loads(json.dumps(data))\nprint(type(back['tags']).__name__, back['tags'] == ['a', 'b'])",
        "options": [
          "tuple True",
          "list True",
          "list False",
          "抛 TypeError，元组无法序列化"
        ],
        "answer": 1,
        "explain": "A 以为类型能原样保留，JSON 没有元组这种形态；C 判断相等时出了问题，元素与顺序都一致所以为真；D 误判了元组的处理方式，它会被当成数组编码。B 才对：解码回来是列表，内容相等。",
        "tag": "practice"
      },
      {
        "id": "05-02-03-o5",
        "q": "服务端要把一份含日期与集合的配置发给浏览器里的前端代码消费，应该怎么做？",
        "options": [
          "用 json.dumps 配 default 钩子，把日期转成 ISO 字符串、集合转成列表",
          "用 pickle.dumps 输出二进制，让前端自己找库解析",
          "用 repr 生成字符串，前端拿到后 eval 还原",
          "用 str 直接传输，前端按普通文本处理"
        ],
        "answer": 0,
        "explain": "B 行不通，浏览器没有 pickle 解码器，还会暴露内部类路径；C 依赖 eval，既脆弱又有注入风险；D 丢掉全部结构，前端无法还原字段。A 才对：通用格式加显式转换规则，两边都能解。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "05-02-03-s1",
        "task": "实现 to_json 与 from_json（支持日期与集合的往返）、write_csv 与 read_csv（正确处理含逗号的字段），以及只放行内置类型的白名单还原器；用断言验证三者的往返与拦截效果。",
        "scaffold": "import json\nimport pickle\n\n\ndef to_json(data):\n    # 把日期与集合转成可序列化形式\n    pass\n\n\ndef from_json(text):\n    # 把 to_json 的产物还原\n    pass\n\n\ndef main():\n    text = to_json({'when': __import__('datetime').date(2024, 1, 2)})\n    print(text)\n\n\nif __name__ == '__main__':\n    main()",
        "solution": "import csv\nimport io\nimport json\nimport pickle\nimport tempfile\nfrom datetime import date, datetime\nfrom pathlib import Path\n\nALLOWED = {\n    ('builtins', name)\n    for name in ('set', 'frozenset', 'list', 'dict', 'tuple',\n                 'int', 'float', 'str', 'bytes', 'bool', 'complex')\n}\n\n\ndef _default(obj):\n    if isinstance(obj, (datetime, date)):\n        return {'__type__': 'date', 'value': obj.isoformat()}\n    if isinstance(obj, (set, frozenset)):\n        return {'__type__': 'set', 'value': sorted(obj)}\n    raise TypeError(f'not serializable: {type(obj).__name__}')\n\n\ndef _hook(obj):\n    kind = obj.get('__type__')\n    if kind == 'date':\n        return datetime.fromisoformat(obj['value'])\n    if kind == 'set':\n        return set(obj['value'])\n    return obj\n\n\ndef to_json(data):\n    return json.dumps(data, default=_default, ensure_ascii=False, sort_keys=True)\n\n\ndef from_json(text):\n    return json.loads(text, object_hook=_hook)\n\n\ndef write_csv(path, rows):\n    with open(path, 'w', encoding='utf-8', newline='') as f:\n        csv.writer(f).writerows(rows)\n\n\ndef read_csv(path):\n    with open(path, 'r', encoding='utf-8', newline='') as f:\n        return list(csv.reader(f))\n\n\nclass SafeUnpickler(pickle.Unpickler):\n    def find_class(self, module, name):\n        if (module, name) in ALLOWED:\n            return super().find_class(module, name)\n        raise pickle.UnpicklingError(f'blocked: {module}.{name}')\n\n\ndef safe_loads(blob):\n    return SafeUnpickler(io.BytesIO(blob)).load()\n\n\ndef main():\n    payload = {'when': date(2024, 1, 2), 'tags': {'b', 'a'}}\n    restored = from_json(to_json(payload))\n    assert restored['when'] == datetime(2024, 1, 2, 0, 0)\n    assert restored['tags'] == {'a', 'b'}\n\n    with tempfile.TemporaryDirectory() as tmp:\n        table = Path(tmp) / 't.csv'\n        write_csv(table, [['名字', '备注'], ['甲', '含,逗号'], ['乙', '普通']])\n        rows = read_csv(table)\n        assert rows[0] == ['名字', '备注']\n        assert rows[1][1] == '含,逗号'\n        assert len(rows) == 3\n\n    assert safe_loads(pickle.dumps({'a': {1, 2}})) == {'a': {1, 2}}\n\n    blob = pickle.dumps(Path('/tmp/evil'))\n    try:\n        safe_loads(blob)\n    except pickle.UnpicklingError:\n        pass\n    else:\n        raise AssertionError('白名单应拦住 pathlib 的具体类')\n\n    try:\n        to_json({'x': object()})\n    except TypeError:\n        pass\n    else:\n        raise AssertionError('未知类型应被拒绝')\n\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "to_json 与 from_json 是否把日期与集合完整往返，且没有留下 __type__ 残留键",
          "含逗号的字段是否被 csv 正确加引号并原样读回",
          "白名单还原器是否拦住了 pathlib 的具体类，同时放行了字典与集合",
          "对无法序列化的未知类型，to_json 是否明确抛 TypeError"
        ],
        "hints": [
          "json 的 default 在遇到不认识的类型时被调用，返回的对象会继续被编码",
          "csv 必须用 newline 为空串的方式打开文件，否则 Windows 上会多出空行",
          "自己实现的还原器只要覆盖 find_class 就能做成白名单"
        ]
      }
    ]
  },
  "05-02-04": {
    "concept": {
      "oneLine": "文件是字节流，处理时只推进一个窗口，内存占用就不随文件变大",
      "points": [
        "文本文件对象本身可迭代，逐行循环每次只推进一行，不会预读整个文件",
        "read(n) 只取 n 个字符或字节，read() 不带参数才把剩余内容全部读进内存",
        "分块读适合没有换行的大文件，块大小要与缓冲和磁盘特性匹配才有吞吐",
        "迭代、read、tell 共用同一个读指针，混用会静默丢数据或直接报错",
        "处理链要整条流式：逐块读、逐块算、只聚合结果，中间不要生成全量列表"
      ],
      "terms": [
        {
          "name": "流式处理",
          "def": "边读边算，任意时刻内存里只有一个数据窗口，与总数据量无关"
        },
        {
          "name": "分块读取",
          "def": "反复按固定大小读取片段，直到拿到空值表示已经读完"
        },
        {
          "name": "背压",
          "def": "消费端处理不过来时让生产端暂停推进，防止缓冲无限堆积"
        },
        {
          "name": "惰性迭代",
          "def": "内容在请求下一个元素时才产生，构造迭代器本身不消耗数据内存"
        }
      ]
    },
    "principle": {
      "body": "打开一个文本文件，得到的对象由文件描述符、缓冲层和文本层组成。逐行迭代走的是迭代协议：每次取下一项先问缓冲层要数据，缓冲层从内核读一块，文本层在块内找换行符，切出完整的一行交出去。所以迭代的内存占用取决于最长的一行加上缓冲块，而不是文件总长度。这是行迭代能处理超大文件的机制原因。\n\nread(n) 是另一种推进方式。文本模式下 n 是字符数，内部要保证 n 个字符完整解码，因此可能多读几个字节；二进制模式下 n 就是字节数，边界清晰。read() 不带参数意味着读到文件末尾，缓冲层会不断扩容并累积全部剩余数据，这一步把内存占用直接绑到文件大小上。判断标准很直接：只要代码里出现了没有参数的 read，它就不可能流式。\n\n设计动因是把每次读多少交给缓冲层，避免调用方每读几字节就进一次内核。代价是缓冲占一份内存，并且行切分要求行边界可识别。这就带出一条硬边界：没有换行的巨型单行文件会让行迭代退化成读满整个文件才能返回一行，此时必须改成按块读，自己处理块边界上的半个记录。\n\n指针共享是另一个失效点。文件对象内部只有一个位置，迭代器为了切行会预读，tell 因此失去可靠含义；解释器在迭代之后调用 tell 会直接抛 OSError，把位置不可信这件事变成显式错误，而不是返回一个错的值。同理，在逐行循环里再调 read 会让两个消费者抢同一个指针，读到的是被跳过之后的内容。\n\n可验证结论：对一个远超内存的文件做计数，逐行迭代能跑完且峰值内存恒定；同一文件一次全读会直接耗尽内存；迭代一行后调 tell 抛 OSError。",
      "source": null,
      "pitfalls": [
        "用不带参数的 read 读整个大文件再切分，峰值内存是文件大小加上全部行字符串的开销",
        "在逐行循环体里又调 read，两个消费者共享指针，数据被静默跳过却看不出错",
        "日志压成单行 JSON 后仍用行迭代，一行就是整个文件，耗尽内存时还以为是泄漏",
        "把逐块产出的生成器存进变量想复用，第二次遍历时什么也拿不到"
      ]
    },
    "objective": [
      {
        "id": "05-02-04-o1",
        "q": "对一个大文本文件执行逐行循环，内存占用由什么决定？",
        "options": [
          "文件总大小，因为迭代前会先把内容全部载入",
          "最长的一行加缓冲块，与文件总字节数无关",
          "行数，因为要先建立行索引才能迭代",
          "只有在二进制模式下才与文件大小无关"
        ],
        "answer": 1,
        "explain": "A 把迭代当成一次性读入，实际是惰性推进；C 描述的是随机访问需要的索引，行迭代不会建索引；D 把模式差异说成了必要条件，文本与二进制都支持惰性读取。B 才对。",
        "tag": "concept"
      },
      {
        "id": "05-02-04-o2",
        "q": "文件对象底下的缓冲层在整个读取链路里起什么作用？",
        "options": [
          "把数据加密后暂存，避免明文落在磁盘上",
          "让每次迭代都触发一次系统调用，保证读到最新内容",
          "把多次小块请求合并成较大的系统调用，减少内核往返，代价是多占一份内存",
          "为文本模式提供随机访问能力，使 seek 可以落在任意字节"
        ],
        "answer": 2,
        "explain": "A 与安全无关，缓冲不改变落盘内容；B 说反了，缓冲的目的正是减少系统调用次数；D 把文本模式的定位限制说没了，缓冲并不能让它支持任意字节 seek。C 才对。",
        "tag": "principle"
      },
      {
        "id": "05-02-04-o3",
        "q": "下面代码先迭代一行再用 tell 取位置，会有什么结果？\nwith open(path) as f:\n    next(f)\n    f.tell()",
        "options": [
          "正常返回当前字节偏移，迭代不影响位置",
          "返回 0，因为缓冲还没有刷到磁盘",
          "返回已读的行号，不是字节偏移",
          "抛 OSError，迭代后位置追踪已被禁用"
        ],
        "answer": 3,
        "explain": "A 假设迭代不预读，实际它会让位置失去可靠含义；B 把刷新缓冲与取位置混为一谈；C 编了一个行号语义，tell 从不返回行号。D 才对：解释器用异常把这条边界显式化。",
        "tag": "pitfall"
      },
      {
        "id": "05-02-04-o4",
        "q": "文件内容为十个小写字母 a 加换行、再加二十个字母 b 加换行，下面代码打印什么？\nwith open(path, 'rb') as f:\n    first = f.read(3)\n    rest = f.read()\nprint(first, len(rest))",
        "options": [
          "b'aaa' 27",
          "b'a' 29",
          "b'aaa' 29",
          "b'aaa' 30"
        ],
        "answer": 2,
        "explain": "A 在剩余长度上算多了，第一次已经消耗三个字节；B 把读取长度当成了字符数，二进制模式按字节算；D 忘了 read(3) 已经推进指针。C 才对：总长 32 字节，剩余 29。",
        "tag": "practice"
      },
      {
        "id": "05-02-04-o5",
        "q": "机器只有 4GB 内存，要统计一个 8GB 访问日志里每个状态码出现的次数，哪种做法可行？",
        "options": [
          "逐行迭代，用字典累加计数，内存只与状态码种类数有关",
          "先一次全读进来，切分成行之后再遍历统计",
          "用 json 模块把整份日志一次性载入内存",
          "用 pickle 反序列化成一棵对象树再遍历"
        ],
        "answer": 0,
        "explain": "B 与 C 都会把 8GB 内容放进内存，直接超过可用量；D 更糟，反序列化后的对象树通常比原始字节还大；只有 A 让内存与日志体积解耦。A 才对。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "05-02-04-s1",
        "task": "实现 iter_chunks(path, size) 分块读取与 count_status(path) 逐行统计状态码，要求内存占用与文件大小无关；用断言验证分块拼接结果等于原文，统计结果与一次性读取一致。",
        "scaffold": "from pathlib import Path\n\n\ndef iter_chunks(path, size=1 \u003c\u003c 20):\n    # 按 size 字节反复读取，逐块产出 bytes\n    pass\n\n\ndef count_status(path):\n    # 返回 {状态码: 次数}\n    pass\n\n\ndef main():\n    print(sum(len(c) for c in iter_chunks('access.log')))\n\n\nif __name__ == '__main__':\n    main()",
        "solution": "import tempfile\nfrom collections import Counter\nfrom pathlib import Path\n\nCHUNK = 1 \u003c\u003c 16\n\n\ndef iter_chunks(path, size=CHUNK):\n    \"\"\"按固定字节数分块产出，任意时刻只持有一块。\"\"\"\n    with open(path, 'rb') as f:\n        while True:\n            chunk = f.read(size)\n            if not chunk:\n                return\n            yield chunk\n\n\ndef count_status(path):\n    \"\"\"逐行解析每行的首个字段，只累加计数。\"\"\"\n    counter = Counter()\n    with open(path, 'r', encoding='utf-8') as f:\n        for line in f:\n            parts = line.split()\n            if parts:\n                counter[parts[0]] += 1\n    return counter\n\n\ndef main():\n    with tempfile.TemporaryDirectory() as tmp:\n        log = Path(tmp) / 'access.log'\n        lines = ['200 /index', '404 /missing', '200 /about', '500 /boom', '200 /x']\n        with open(log, 'w', encoding='utf-8') as f:\n            for line in lines:\n                print(line, file=f)\n\n        raw = log.read_bytes()\n        assert b''.join(iter_chunks(log, size=7)) == raw\n        assert b''.join(iter_chunks(log, size=len(raw))) == raw\n        assert list(iter_chunks(log, size=1)) == [raw[i:i + 1] for i in range(len(raw))]\n\n        counts = count_status(log)\n        assert counts['200'] == 3\n        assert counts['404'] == 1\n        assert counts['500'] == 1\n        assert sum(counts.values()) == len(lines)\n\n        biggest = max(len(c) for c in iter_chunks(log, size=7))\n        assert biggest \u003c= 7, '分块读取不应超过块大小'\n        print('ok', dict(counts))\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否说清逐行迭代的峰值内存由最长行加缓冲决定，与文件总量无关",
          "iter_chunks 是否在读到空块时正常结束，且每块不超过给定大小",
          "分块拼接的结果是否与原文件逐字节相同",
          "count_status 是否逐行累加而不保留全部行"
        ],
        "hints": [
          "分块读用循环加 read(size)，拿到空块就是结束信号",
          "统计类任务只需要一个计数器，不需要把行存起来",
          "验证块大小可以直接对每块长度取最大值再比较"
        ]
      }
    ]
  },
  "05-02-05": {
    "concept": {
      "oneLine": "先写同目录临时文件、落盘后再改名，读者永远看不到写了一半的内容",
      "points": [
        "改名在同一文件系统内只改目录项指向，是原子操作，这是替换语义的基础",
        "临时文件必须建在目标目录里，跨文件系统改名会失败或退化成复制",
        "write 只进页缓存，要抗掉电还得同步文件，改名后再同步所在目录",
        "替换接口覆盖已存在目标是原子的，早期改名接口在部分平台会拒绝覆盖",
        "并发写同一目标时结果完整但只保留最后一次，原子性不解决丢失更新"
      ],
      "terms": [
        {
          "name": "原子替换",
          "def": "目标路径要么是旧内容要么是新内容，不存在中间状态的一种替换方式"
        },
        {
          "name": "fsync",
          "def": "把文件数据与元数据从页缓存刷到持久介质，调用返回才算真正落盘"
        },
        {
          "name": "目录项",
          "def": "文件系统里名字到数据节点的映射，改名操作改的就是这条映射"
        },
        {
          "name": "独占创建",
          "def": "带独占标志的创建调用，目标已存在就失败，可用来抢占初始化权"
        }
      ]
    },
    "principle": {
      "body": "普通写入的路径是：打开拿到文件描述符，写调用把字节交给内核页缓存后立刻返回，真正落盘由内核择机完成。这意味着写了一半这个状态在磁盘上真实存在，任何在此时读文件的进程都会拿到残缺内容。原子替换换了一条路：先把新内容完整写进另一个名字，然后调用改名把目录项指向新文件。目录项切换是元数据操作，文件系统保证它要么发生要么不发生，于是读方看到的路径永远指向一份完整文件。\n\n要让这条路径成立，临时文件必须和目标在同一挂载点。改名不能跨文件系统搬数据节点，跨设备会直接报错；不少上层库捕获这个错误后退化成先读旧内容再写新内容，于是原子性悄悄消失。把临时文件建在目标目录里就能避开这个问题，同时也继承了目标的目录权限和配额。\n\n顺序还有细节。写完之后内容只在页缓存，此时改名，断电后可能出现名字是新的、内容是旧的或空的。要抗掉电，必须写、刷新、同步文件、改名、再同步目录。代价是每次写都要等一次磁盘同步，吞吐下降一个数量级，所以默认不做，只在配置、证书、账本这类不能出错的场景才加。\n\n边界有三条。Windows 上目标文件被别的进程打开时，替换会抛 PermissionError；临时文件句柄没关闭时同样失败，需要先关闭再替换。多个进程同时写同一目标时，各自写各自的临时文件，最终生效的是最后完成替换的那个，结果完整但更新会丢。网络文件系统上改名的原子性依赖服务端实现，不能假设与本地一致。\n\n可验证结论：同目录临时文件替换后，目标的数据节点编号与替换前不同；而用覆盖模式直接写时该编号不变。这条差异正好对应换了一份文件与改了一份文件。",
      "source": null,
      "pitfalls": [
        "把临时文件建在系统临时目录，目标在别的分区，改名失败后被静默降级成复制",
        "写完不同步就改名，断电后目标是空文件，日志里只看到启动失败没有别的线索",
        "Windows 上临时文件句柄没关就去替换，直接抛 PermissionError，排查方向还容易跑偏",
        "以为原子替换能解决并发写冲突，实际上两个写者只是互相覆盖，后到的赢"
      ]
    },
    "objective": [
      {
        "id": "05-02-05-o1",
        "q": "原子替换这个语义具体保证了什么？",
        "options": [
          "保证内容不丢，掉电之后也不会损坏",
          "保证读方看到的要么是旧内容要么是新内容，不会看到中间态",
          "保证写入比直接覆写更快",
          "保证多个写者能安全并发写同一目标"
        ],
        "answer": 1,
        "explain": "A 把持久性混了进来，抗掉电还要额外同步；C 说反了，多一次改名通常更慢；D 混淆了原子性与互斥，两个写者仍会互相覆盖。B 才对：这条保证只针对可见性。",
        "tag": "concept"
      },
      {
        "id": "05-02-05-o2",
        "q": "为什么写临时文件时必须把它放在目标文件所在目录？",
        "options": [
          "因为改名只在同一文件系统内原子，跨设备会失败或退化成复制",
          "因为只有同目录才能继承目标文件的权限位",
          "因为系统会定期清理其它目录里的临时文件",
          "因为替换接口要求两个路径的字符串前缀相同"
        ],
        "answer": 0,
        "explain": "B 把权限继承当成必要条件，权限可以在创建时显式指定；C 描述的是临时目录清理策略，与原子性无关；D 说错了判断依据，要求是同一文件系统而不是字符串前缀。A 才对。",
        "tag": "principle"
      },
      {
        "id": "05-02-05-o3",
        "q": "写完临时文件就直接改名替换，中间没有做持久化同步，会有什么风险？",
        "options": [
          "没有风险，改名本身已经保证内容持久",
          "会立刻抛异常，替换之前必须先同步",
          "进程崩溃或掉电时可能改名已生效而数据还在缓存，目标是空文件",
          "只会丢失文件的权限位，内容不受影响"
        ],
        "answer": 2,
        "explain": "A 把改名的原子性当成了持久性，两者是不同层次的保证；B 描述了一个不存在的强制检查；D 混淆了元数据与数据内容的风险。C 才对：名字换了但数据没落盘，读到的就是空文件。",
        "tag": "pitfall"
      },
      {
        "id": "05-02-05-o4",
        "q": "下面代码在 POSIX 上打印什么？\nimport os\ntarget.write_text('old', encoding='utf-8')\nbefore = target.stat().st_ino\ntmp.write_text('new', encoding='utf-8')\nos.replace(tmp, target)\nprint(target.read_text(encoding='utf-8'), tmp.exists(), target.stat().st_ino == before)",
        "options": [
          "new True True",
          "old False False",
          "new False False",
          "new False True"
        ],
        "answer": 2,
        "explain": "A 以为临时文件还在，改名后旧名字已经不存在；B 以为替换没生效，读到的应是新内容；D 忽略了数据节点变化，替换换的是整份文件。C 才对：内容是 new，临时名消失，节点编号变成临时文件的。",
        "tag": "practice"
      },
      {
        "id": "05-02-05-o5",
        "q": "一个配置文件会被多个进程持续读取，另一个进程定期更新它，要求读方绝不解析到半截 JSON。应该怎么更新？",
        "options": [
          "用覆盖模式直接打开目标写入，写完就返回",
          "先把旧文件改名备份，再新建同名文件写入",
          "用追加模式不断追加新版本，读方自己取最后一段",
          "写同目录临时文件，同步后用替换接口换掉目标"
        ],
        "answer": 3,
        "explain": "A 覆写期间文件处于半截状态，读方必然撞上；B 的备份与新建之间有窗口期，目标甚至不存在；C 让文件无限增长，读方还得自己解析边界。D 才对：替换是原子的，读方要么旧版要么新版。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "05-02-05-s1",
        "task": "实现 atomic_write_text(path, text) 与 atomic_write_json(path, data)：要求同目录临时文件、写入后同步、再用替换接口换掉目标，异常路径清理临时文件；用断言验证内容完整、无临时文件残留、连续覆盖后读到最新值。",
        "scaffold": "import json\nimport os\nimport tempfile\nfrom pathlib import Path\n\n\ndef atomic_write_text(path, text):\n    # 同目录临时文件 + 同步 + 原子替换\n    pass\n\n\ndef main():\n    atomic_write_text('config.txt', 'v1')\n\n\nif __name__ == '__main__':\n    main()",
        "solution": "import json\nimport os\nimport tempfile\nfrom pathlib import Path\n\n\ndef _fsync_dir(directory):\n    \"\"\"让目录项变更落盘；Windows 不支持对目录同步，直接跳过。\"\"\"\n    if not hasattr(os, 'O_DIRECTORY'):\n        return\n    fd = os.open(directory, os.O_RDONLY | os.O_DIRECTORY)\n    try:\n        os.fsync(fd)\n    finally:\n        os.close(fd)\n\n\ndef atomic_write_text(path, text, encoding='utf-8'):\n    \"\"\"同目录临时文件落盘后原子替换，读者不会看到半截内容。\"\"\"\n    target = Path(path)\n    target.parent.mkdir(parents=True, exist_ok=True)\n    fd, tmp_name = tempfile.mkstemp(\n        dir=target.parent, prefix=target.name + '.', suffix='.tmp'\n    )\n    tmp_path = Path(tmp_name)\n    try:\n        with os.fdopen(fd, 'w', encoding=encoding, newline='') as f:\n            f.write(text)\n            f.flush()\n            os.fsync(f.fileno())\n        os.replace(tmp_path, target)\n    except BaseException:\n        tmp_path.unlink(missing_ok=True)\n        raise\n    _fsync_dir(target.parent)\n    return target\n\n\ndef atomic_write_json(path, data):\n    text = json.dumps(data, ensure_ascii=False, indent=2, sort_keys=True)\n    return atomic_write_text(path, text)\n\n\ndef main():\n    with tempfile.TemporaryDirectory() as tmp:\n        target = Path(tmp) / 'config.json'\n\n        atomic_write_text(target, 'v1')\n        assert target.read_text(encoding='utf-8') == 'v1'\n\n        before = target.stat().st_ino\n        atomic_write_text(target, 'v2')\n        assert target.read_text(encoding='utf-8') == 'v2'\n        if os.name == 'posix':\n            assert target.stat().st_ino != before, '替换应换掉数据节点'\n\n        leftovers = [p.name for p in Path(tmp).iterdir() if p.name != 'config.json']\n        assert leftovers == [], leftovers\n\n        atomic_write_json(target, {'版本': 2, '启用': True})\n        assert json.loads(target.read_text(encoding='utf-8')) == {'版本': 2, '启用': True}\n\n        nested = Path(tmp) / 'sub' / 'deep' / 'a.txt'\n        atomic_write_text(nested, 'ok')\n        assert nested.read_text(encoding='utf-8') == 'ok'\n        print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "临时文件是否建在目标目录内，而不是系统临时目录",
          "写入后是否先刷新再同步文件，改名后是否尝试同步目录",
          "异常路径上临时文件是否被删除，不留临时文件残骸",
          "在 POSIX 上能否用数据节点编号的变化证明发生的是替换而非原地覆写"
        ],
        "hints": [
          "创建临时文件时把目录参数指向目标目录，就能保证同一文件系统",
          "拿到文件描述符后包成文本流，写完先刷新再同步",
          "判断是否替换，可以在替换前后各取一次数据节点编号"
        ]
      }
    ]
  },
  "05-02-06": {
    "concept": {
      "oneLine": "BOM 是文件开头的一段零宽标记，检测只能给候选，编码该由来源方声明",
      "points": [
        "UTF-8 的 BOM 是三个固定字节，解码后变成一个零宽字符，肉眼不可见但占字符位",
        "utf-8-sig 是带 BOM 处理的变体：读时剥掉开头标记，写时补上，其余与 UTF-8 相同",
        "UTF-16 的 BOM 同时声明字节序，缺了它就得在大小端之间猜",
        "检测库按字节分布给概率，纯 ASCII 内容在多个编码下都合法，结果无法唯一",
        "errors 参数决定解不开时是报错还是替换，替换会永久丢掉原始字节信息"
      ],
      "terms": [
        {
          "name": "BOM",
          "def": "文件开头的字节顺序标记，UTF-8 下是固定三字节，本身不携带字符内容"
        },
        {
          "name": "utf-8-sig",
          "def": "编码名，写入时补标记、读取时剥离标记的 UTF-8 变体"
        },
        {
          "name": "编码嗅探",
          "def": "按字节频率与合法序列比例推断编码的启发式方法，输出是候选而非结论"
        },
        {
          "name": "替换字符",
          "def": "解码失败时填入的占位字符，用替换策略时静默产生，原字节无法还原"
        }
      ]
    },
    "principle": {
      "body": "编码不是文件的自描述属性。文件里只有字节，同一串字节在不同编码下可以解出完全不同的字符，而且往往都解得出：GBK 的双字节区间与 UTF-8 的多字节结构有重叠，Latin-1 更是把每个字节都映射成一个字符，永远不会失败。解码失败反而是好消息，静默解错才是灾难。\n\nBOM 是少数能提供确定信息的东西。UTF-8 本身是单字节序编码，理论上不需要字节序标记，但一些工具会在开头写入固定三字节，用来提示这是 UTF-8。用 utf-8 解码时这三个字节变成一个零宽字符，它占据字符串的第一个位置，于是读表头再按逗号切分，得到的第一段前面多了一个不可见字符，与预期的列名比较必然不等。utf-8-sig 把这件事包了进去：解码时若开头是这三个字节就跳过，编码时补上，其余行为与 utf-8 一致。\n\nUTF-16 的 BOM 承担真实职责。同样的字符在 UTF-16 里按小端或大端排列，字节序列完全不同，开头的标记就是端序声明。不带 BOM 的 UTF-16 只能靠外部约定。\n\n检测库做的是统计推断：统计字节二元组的频率、合法多字节序列的比例，与已知编码的分布比对，给出候选和置信度。它对长文本效果尚可，对纯 ASCII 内容基本无能为力，因为那些字节在所有兼容编码下都合法，不携带区分信息。\n\n可验证结论：把两个汉字按带标记方式编码，总长度是九；用 utf-8 解出来字符数是三，用 utf-8-sig 解出来是二；把带标记的字符串直接交给 json 解析会抛 JSONDecodeError 并提示改用 utf-8-sig。",
      "source": null,
      "pitfalls": [
        "用 utf-8 读带 BOM 的 CSV，第一列表头带上不可见字符，按键取值全部落空",
        "把 utf-8-sig 读出的文本再按带标记方式写回，文件头出现两个标记",
        "拿检测库的输出当结论，GBK 与 UTF-8 都能解的短文本被误判，中文变乱码",
        "用忽略错误的策略掩盖解码失败，字符被静默丢弃，统计结果偏小却查不出原因"
      ]
    },
    "objective": [
      {
        "id": "05-02-06-o1",
        "q": "utf-8-sig 与 utf-8 的关系是什么？",
        "options": [
          "utf-8-sig 是带标记处理的 UTF-8，读时剥离开头标记，写时补上",
          "utf-8-sig 是另一种多字节编码，与 UTF-8 的字节不兼容",
          "两者完全等价，utf-8-sig 只是 utf-8 的别名",
          "utf-8-sig 只能用于 Windows 换行风格的文件"
        ],
        "answer": 0,
        "explain": "B 把变体说成了另一种编码，字符内容的编码方式完全相同；C 忽略了标记处理这层差异，读带标记文件时结果不同；D 编了一条与换行相关的限制。A 才对。",
        "tag": "concept"
      },
      {
        "id": "05-02-06-o2",
        "q": "为什么纯 ASCII 内容的文件无法靠检测确定编码？",
        "options": [
          "因为检测库只处理含有非 ASCII 字节的文件",
          "因为 ASCII 范围的字节在 UTF-8、GBK、Latin-1 下都是合法序列",
          "因为缺少标记时解释器拒绝解码",
          "因为 ASCII 必须先转成 UTF-16 才能被检测"
        ],
        "answer": 1,
        "explain": "A 把工具能力当成了限制原因，检测库照样会处理纯 ASCII；C 描述了解码器的行为，实际没有标记也能解码；D 编了一条转换前提。B 才对：多种编码在 ASCII 区间重叠，字节本身不携带区分信息。",
        "tag": "principle"
      },
      {
        "id": "05-02-06-o3",
        "q": "把带 UTF-8 标记的字节直接解码成字符串再交给 json 解析，会发生什么？",
        "options": [
          "正常解析，json 会自动跳过标记",
          "解析成功，但键名前面多一个不可见字符",
          "抛 JSONDecodeError，提示 Unexpected UTF-8 BOM",
          "抛 UnicodeDecodeError，必须先用 GBK 解码"
        ],
        "answer": 2,
        "explain": "A 与 B 都假设 json 容忍标记，规范明确不允许；D 混淆了编码错误与格式错误，字节本身是合法 UTF-8。C 才对：那个零宽字符留在字符串里，解析器在第一处非空白位置就失败。",
        "tag": "pitfall"
      },
      {
        "id": "05-02-06-o4",
        "q": "下面代码打印什么？\nraw = '中文'.encode('utf-8-sig')\nprint(len(raw), len(raw.decode('utf-8')), raw.decode('utf-8-sig') == '中文')",
        "options": [
          "9 2 True",
          "6 2 True",
          "9 3 False",
          "9 3 True"
        ],
        "answer": 3,
        "explain": "A 把标记当成不占字符，实际它解码后占一个字符位；B 漏算了标记的三个字节，总长应为九；C 以为剥掉标记后内容对不上，utf-8-sig 正是为此存在。D 才对。",
        "tag": "practice"
      },
      {
        "id": "05-02-06-o5",
        "q": "收到一批来源不明的 CSV，有的带 UTF-8 标记，有的是 GBK，入库时既要尽量读对又不能静默损坏。应该怎么做？",
        "options": [
          "一律用 utf-8 读，报错的文件直接跳过",
          "先用带标记的 utf-8 读，失败再试 gbk，都失败就显式报错并记录来源",
          "一律用 latin-1 读，保证任何字节都能解出来",
          "用 utf-8 配忽略错误的策略，保证每个文件都能读完"
        ],
        "answer": 1,
        "explain": "A 会让 GBK 文件整体丢失，且跳过时没有记录；C 永远不报错但把中文解成乱码，比失败更危险；D 静默删掉无法解码的字节，数据损坏不可逆。B 才对：带标记的先剥标记，再按候选顺序试。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "05-02-06-s1",
        "task": "实现 sniff_text(raw) 与 read_table(path)：前者按标记优先、再按候选编码尝试，返回文本与实际命中的编码名；后者用它读 CSV 并保证首个表头干净；用断言验证带标记、GBK、无法解码三种情况。",
        "scaffold": "def sniff_text(raw):\n    # 返回 (text, encoding)\n    pass\n\n\ndef main():\n    print(sniff_text('中文'.encode('utf-8-sig')))\n\n\nif __name__ == '__main__':\n    main()",
        "solution": "import csv\nimport json\nimport tempfile\nfrom pathlib import Path\n\nBOM_TABLE = (\n    (bytes.fromhex('efbbbf'), 'utf-8-sig'),\n    (bytes.fromhex('fffe'), 'utf-16'),\n    (bytes.fromhex('feff'), 'utf-16'),\n)\n\nCANDIDATES = ('utf-8', 'gbk')\n\n\ndef sniff_text(raw):\n    \"\"\"按标记优先、再按候选顺序解码，返回文本与实际命中的编码名。\"\"\"\n    for bom, encoding in BOM_TABLE:\n        if raw.startswith(bom):\n            return raw.decode(encoding), encoding\n    for encoding in CANDIDATES:\n        try:\n            return raw.decode(encoding), encoding\n        except UnicodeDecodeError:\n            continue\n    raise ValueError('无法确定编码，请让数据来源方声明')\n\n\ndef read_table(path):\n    raw = Path(path).read_bytes()\n    text, encoding = sniff_text(raw)\n    return list(csv.reader(text.splitlines())), encoding\n\n\ndef main():\n    text, encoding = sniff_text('中文,1'.encode('utf-8-sig'))\n    assert encoding == 'utf-8-sig'\n    assert text == '中文,1'\n    assert text.split(',')[0] == '中文'\n\n    text, encoding = sniff_text('中文,1'.encode('gbk'))\n    assert encoding == 'gbk'\n    assert text.split(',')[0] == '中文'\n\n    try:\n        sniff_text(bytes.fromhex('ff'))\n    except ValueError:\n        pass\n    else:\n        raise AssertionError('无法解码时应显式报错')\n\n    with tempfile.TemporaryDirectory() as tmp:\n        table = Path(tmp) / 'a.csv'\n        with open(table, 'w', encoding='utf-8-sig', newline='') as f:\n            csv.writer(f).writerows([['编号', '名称'], ['1', '甲']])\n        rows, encoding = read_table(table)\n        assert encoding == 'utf-8-sig'\n        assert rows[0] == ['编号', '名称']\n        assert rows[1] == ['1', '甲']\n\n    try:\n        json.loads(chr(0xFEFF) + '{}')\n    except json.JSONDecodeError:\n        pass\n    else:\n        raise AssertionError('JSON 不应容忍标记')\n\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "sniff_text 是否先按标记判断，再回落到候选编码链",
          "无法解码时是否抛 ValueError 而不是静默返回空串",
          "read_table 读带标记的文件后，首列表头是否不含零宽字符",
          "能否说清 json 为什么拒绝开头的标记"
        ],
        "hints": [
          "字节串开头是不是标记，用 startswith 对比固定字节序列即可",
          "候选编码用循环逐个尝试，捕获解码错误后继续下一个",
          "验证表头干净，可以检查首字符的码位是否等于预期"
        ]
      }
    ]
  },
  "05-03-01": {
    "concept": {
      "oneLine": "解释器层面的一把全局互斥锁，字节码只能串行，等待时才交出去",
      "points": [
        "GIL 是 CPython 解释器持有的一把全局互斥锁，同一进程内任一时刻只有一个线程在执行字节码，线程要跑先得拿到它",
        "线程在阻塞式系统调用、time.sleep 以及切换间隔到期时释放 GIL，排队的线程才可能接手",
        "多线程的收益来自重叠等待时间，不来自并行计算，这一点与机器有几个核无关",
        "把纯计算循环拆给多个线程，总耗时等于各自工作时间之和，再叠加创建与切换的开销",
        "threading 适合几十个线程管理阻塞调用，上万级并发连接应交给协程而不是继续加线程"
      ],
      "terms": [
        {
          "name": "GIL",
          "def": "解释器级别的全局互斥锁，保证字节码同一时刻只在一个线程里执行"
        },
        {
          "name": "切换间隔",
          "def": "解释器周期性检查是否该换线程的时间片，可由 sys.getswitchinterval 读出"
        },
        {
          "name": "阻塞释放",
          "def": "线程执行会阻塞的系统接口时主动让出 GIL，其他线程才能开始跑"
        },
        {
          "name": "竞态",
          "def": "多个线程交错读写同一变量，结果取决于调度顺序而非代码书写顺序"
        }
      ]
    },
    "principle": {
      "body": "CPython 在解释器这一层维护一把全局互斥锁。线程要执行字节码，必须先持有它；拿到后一直跑到某个释放点才交出去。释放点有三类：调用会阻塞的系统接口（读写文件、收发网络包、time.sleep），解释器按切换间隔到期主动让路，C 扩展代码显式放锁。sys.getswitchinterval() 默认读出 0.005 秒，意味着纯计算循环每 5 毫秒被检查一次，别的线程才有机会接管。\n\n因此多线程的真实收益来自重叠等待。一个请求若有九成时间在等网络回包，线程等待时已经把锁交了出去，别的线程正好接着干活，十个这样的任务并行等待，墙钟时间接近单个任务的耗时。这条路径与核数无关，单核机器上同样成立。\n\n反过来，纯 CPU 计算没有等待可重叠。线程之间轮流拿锁、轮流跑一小段，总时间等于各自工作时间之和，再额外付出创建线程、上下文切换、反复抢锁的成本，所以多线程版本常常比单线程慢一到三成。这是机制决定的，不是实现缺陷。\n\n设计动因是简化运行时。有了这把锁，引用计数增减、对象头修改、垃圾回收标记都不必逐处加细粒度锁，单线程程序因此省掉大量原子操作开销。代价是放弃了多核并行。绕开它有两条路：换多进程，各自持有一把锁；或者使用会主动放锁的 C 扩展，数值计算库里的向量运算属于这一类，计算实际在锁外完成。\n\n可验证的结论：把一个纯计算函数分别用单线程跑四次、四个线程各跑一次，多线程耗时不会低于单线程的四分之一，通常更高；把同一段逻辑换成 time.sleep(0.2)，四个线程的总耗时接近 0.2 秒而不是 0.8 秒。两组对比直接标出了收益来源。",
      "source": null,
      "pitfalls": [
        "用多线程加速纯计算循环，结果比单线程更慢，还额外引入线程安全的排查成本",
        "以为 GIL 能代替业务锁，x += 1 在多线程下仍会丢更新，读到旧值再写回会覆盖别人的修改",
        "在持锁期间发网络请求，其他线程全部排队等这把锁，吞吐塌到与串行相同",
        "把线程当轻量资源一次开几千个，线程栈与切换开销把等待带来的收益抵消干净"
      ]
    },
    "objective": [
      {
        "id": "05-03-01-o1",
        "q": "关于 CPython 的 GIL，下列描述准确的是哪一项？",
        "options": [
          "它是解释器级别的互斥锁，同一进程内任一时刻只有一个线程在执行字节码",
          "它是操作系统提供的线程调度器，决定哪个线程先获得 CPU 时间片",
          "它是每个线程各持一把的锁，因此多个线程可以同时执行字节码",
          "它是垃圾回收专用锁，只在回收对象时阻止其他线程运行"
        ],
        "answer": 0,
        "explain": "B 把它当成了操作系统的调度器，线程调度由系统负责，GIL 是解释器自己的锁；C 说每线程各一把，正好说反，全局只有一把，所以字节码无法并行；D 缩小了作用范围，GIL 保护的是整个字节码执行而不止回收阶段。A 描述了它的真实粒度。",
        "tag": "concept"
      },
      {
        "id": "05-03-01-o2",
        "q": "一个线程正在执行纯计算循环，另一个线程为什么还能在一段时间后开始运行？",
        "options": [
          "操作系统按固定时间片强制抢占，与解释器内部状态无关",
          "解释器按切换间隔到期主动让出 GIL，等待的线程随即接管",
          "计算线程每执行一条指令就把 GIL 交出去，由其他线程轮流拿",
          "新线程启动时解释器会暂停旧线程，直到旧线程主动结束"
        ],
        "answer": 1,
        "explain": "A 把原因全推给操作系统抢占，纯计算循环的让路其实由解释器的切换间隔触发；C 夸大了释放粒度，不是每条指令一次，否则解释器开销无法承受；D 编造了启动即暂停的规则，新线程只能排队等锁。B 对应 sys.getswitchinterval 的检查点。",
        "tag": "principle"
      },
      {
        "id": "05-03-01-o3",
        "q": "把一个 CPU 密集函数分别放在单线程循环与四个线程里跑，多线程版本反而更慢，根本原因是什么？",
        "options": [
          "线程数量超过核数，操作系统把多余线程挂起导致空转",
          "多线程版每次调用都新建解释器，启动成本被均摊到总耗时里",
          "字节码只能串行执行，没有等待可重叠，还多了抢锁与切换成本",
          "四个线程共享同一份函数代码，取指冲突让流水线频繁停顿"
        ],
        "answer": 2,
        "explain": "A 把原因归到核数，单核机器上同样出现这个现象；B 编造了每次调用新建解释器的行为，线程共享同一个解释器；D 说的取指冲突在字节码层面不存在，执行本身就是串行的。C 才是机制层面的解释：收益只来自重叠等待。",
        "tag": "pitfall"
      },
      {
        "id": "05-03-01-o4",
        "q": "下面代码执行后打印什么？\nimport threading\n\ncounter = 0\nlock = threading.Lock()\n\ndef bump():\n    global counter\n    with lock:\n        counter += 1\n\nthreads = [threading.Thread(target=bump) for _ in range(20)]\nfor t in threads:\n    t.start()\nfor t in threads:\n    t.join()\nprint(counter)",
        "options": [
          "输出不确定，加锁也无法保证结果",
          "输出 1，锁让最后一次赋值覆盖前面的结果",
          "抛出 RuntimeError，多线程不能修改全局变量",
          "输出 20，锁把读改写串起来不被打断"
        ],
        "answer": 3,
        "explain": "A 把无锁才不确定的情况套到了加锁版本上；B 误解了锁的作用，锁保护的是每次完整的读改写而不是只留最后一次；C 编造了限制，函数内用 global 声明后可以修改模块级变量。D 对应当前代码：20 次自增全部生效。",
        "tag": "practice"
      },
      {
        "id": "05-03-01-o5",
        "q": "要并发拉取 500 个 HTTP 接口、每个响应几十 KB，现有代码用的是同步阻塞的请求库，选哪种方案最合适？",
        "options": [
          "用几十个线程配线程池，每个线程处理一个请求并等待响应",
          "用进程池，按 CPU 核数开满进程，让每个进程发一个请求",
          "用单线程加轮询，按顺序发完一个再发下一个，避免竞争",
          "开 500 个线程一一对应，把并发度拉满以压缩总耗时"
        ],
        "answer": 0,
        "explain": "B 把等待型任务交给进程，序列化与进程开销换不来任何并行计算收益；C 放弃重叠等待，总耗时等于各请求之和；D 把并发度等同于线程数，几百个线程的栈与切换成本会吃掉收益。A 用适量线程重叠等待，是这类负载的直接解。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "05-03-01-s1",
        "task": "写一个对比实验：把同一个纯计算函数与同一个等待型函数分别用串行和多线程各跑一遍，打印两组耗时，并断言等待型任务获得了重叠收益、纯计算任务没有获得接近线性的加速。",
        "scaffold": "import sys\nimport threading\nimport time\nfrom typing import Callable\n\n\ndef cpu_worker(rounds: int) -> int:\n    # 累加平方和，制造纯计算负载\n    pass\n\n\ndef wait_worker(seconds: float) -> None:\n    # 用 time.sleep 模拟阻塞等待\n    pass\n\n\ndef run_serial(times: int, call: Callable[[], None]) -> float:\n    pass\n\n\ndef run_threads(times: int, call: Callable[[], None]) -> float:\n    pass\n\n\ndef main() -> None:\n    pass\n\n\nif __name__ == '__main__':\n    main()",
        "solution": "import sys\nimport threading\nimport time\nfrom typing import Callable\n\n\ndef cpu_worker(rounds: int) -> int:\n    '''纯计算负载：累加平方和，不涉及任何等待。'''\n    total = 0\n    for index in range(rounds):\n        total += index * index\n    return total\n\n\ndef wait_worker(seconds: float) -> None:\n    '''等待型负载：sleep 期间线程会交出 GIL。'''\n    time.sleep(seconds)\n\n\ndef run_serial(times: int, call: Callable[[], None]) -> float:\n    start = time.perf_counter()\n    for _ in range(times):\n        call()\n    return time.perf_counter() - start\n\n\ndef run_threads(times: int, call: Callable[[], None]) -> float:\n    threads = [threading.Thread(target=call) for _ in range(times)]\n    start = time.perf_counter()\n    for thread in threads:\n        thread.start()\n    for thread in threads:\n        thread.join()\n    return time.perf_counter() - start\n\n\ndef main() -> None:\n    print('switch interval:', sys.getswitchinterval())\n\n    rounds = 1_000_000\n    serial_cpu = run_serial(4, lambda: cpu_worker(rounds))\n    thread_cpu = run_threads(4, lambda: cpu_worker(rounds))\n    print(f'cpu serial={serial_cpu:.3f}s threads={thread_cpu:.3f}s')\n    # 计算密集没有等待可重叠，多线程拿不到接近线性的加速\n    assert thread_cpu > serial_cpu * 0.6, (serial_cpu, thread_cpu)\n\n    wait_seconds = 0.2\n    serial_wait = run_serial(4, lambda: wait_worker(wait_seconds))\n    thread_wait = run_threads(4, lambda: wait_worker(wait_seconds))\n    print(f'wait serial={serial_wait:.3f}s threads={thread_wait:.3f}s')\n    # 等待期间释放 GIL，四个等待几乎完全重叠\n    assert thread_wait \u003c serial_wait * 0.6, (serial_wait, thread_wait)\n\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否说明 cpu 组断言的是「没有大幅加速」而不是「必然更慢」，从而不被机器噪声误判",
          "wait 组是否用了相同线程数与相同等待时长，两组之间只有负载类型不同",
          "是否打印了 sys.getswitchinterval()，把让路机制与实测耗时对应起来",
          "程序结束时是否所有线程都已 join，没有残留线程继续占用解释器",
          "能否解释为什么 cpu 组即使在线程版略快时也不该拆成更多线程"
        ],
        "hints": [
          "先把两组耗时打印出来再写断言，别凭直觉定阈值",
          "让路只发生在阻塞调用与切换间隔到期时，想想哪些调用属于前一类",
          "线程函数的 target 不带参数，用 lambda 把 rounds 与 seconds 固定住"
        ]
      }
    ]
  },
  "05-03-02": {
    "concept": {
      "oneLine": "另起解释器进程，各持一把 GIL 与各自堆内存，代价是启动与序列化",
      "points": [
        "每个子进程有独立内存空间与独立 GIL，因此计算可以真正并行到多个核上",
        "参数与返回值都要经 pickle 穿过进程边界，不可序列化的对象会在传参阶段直接失败",
        "Windows 与 macOS 默认用 spawn 启动，子进程会重新导入主模块，必须写 main 保护",
        "进程创建比线程昂贵，单个任务粒度过小时调度与传输成本会盖过并行收益",
        "进程之间不共享变量，要让多个进程协作得用队列、管道或显式的共享内存结构"
      ],
      "terms": [
        {
          "name": "spawn",
          "def": "启动一个干净的解释器并重新导入主模块的方式，Windows 上的默认选择"
        },
        {
          "name": "序列化边界",
          "def": "跨进程传参必须先转成字节流，任务函数与参数返回值都要满足可序列化"
        },
        {
          "name": "进程池",
          "def": "预先拉起固定数量的工作进程并复用，把创建进程的成本摊到多个任务上"
        },
        {
          "name": "共享内存结构",
          "def": "进程之间可直接读写的同一块内存区域，修改顺序要另外用锁保证"
        }
      ]
    },
    "principle": {
      "body": "多进程绕开 GIL 的方式很直接：不再共享解释器。父进程用系统调用拉起新的解释器实例，每个实例自带一把 GIL，各自在独立的内存空间里跑，于是四个进程可以真的在四个核上同时计算。这是它相对线程的唯一根本优势，其余都是代价。\n\n代价有两块。第一块是启动与调度：新建进程要重新初始化解释器状态，比创建线程慢一到两个数量级；进程池因此要复用，把创建成本摊到多个任务上。第二块是边界传输：进程之间没有共享内存，参数要序列化成字节流经管道送到对面，结果再序列化回来。传输代价与数据体积成正比，传一个大数组时，序列化时间有可能超过计算时间，收益直接归零。\n\n启动方式决定了代码形态。Linux 上默认 fork，子进程复制父进程的内存镜像，主模块不会重新执行；Windows 上默认 spawn，子进程是干净的解释器，需要重新导入主模块，导入时会再次执行模块顶层语句。如果模块顶层直接调用了创建进程池的代码，子进程在导入时又会创建进程池，如此递归下去，直到解释器拒绝并抛出错误。if __name__ == '__main__' 保护就是把顶层入口挡在导入路径之外，让重新导入只定义函数而不启动工作。\n\n状态不共享是另一条硬边界。子进程里对全局变量的自增只改自己那份副本，父进程读到的仍是原值；要让多个进程协作，得用队列传消息、用管道建通道，或者显式声明共享内存结构并配锁。反过来的陷阱也存在：同一个工作进程被复用来处理多个任务时，它自己的模块级状态会在任务之间累积，看起来像跨任务共享，实际只是没有换进程。\n\n可验证的结论：让一个纯计算函数分别在串行、线程池、进程池里各跑一遍，线程池耗时与串行接近甚至更高，进程池在任务足够大时明显更快；把同样工作量拆成上千个微秒级小片再交给进程池，总耗时反而远大于串行，多出来的部分就是启动与序列化。",
      "source": null,
      "pitfalls": [
        "Windows 上在模块顶层直接创建进程池，子进程导入时再次创建，启动无限递归直到报错",
        "把打开的文件句柄或数据库连接当参数传给子进程，序列化阶段就失败，任务一个都没跑起来",
        "用进程池处理大量微秒级小任务，进程启动与结果传输开销把并行收益全部吃掉",
        "把子进程里的全局自增当成跨进程共享，父进程读到的仍是原值；同一工作进程复用处理多个任务时它自己的状态又会累积，两个方向都容易误判"
      ]
    },
    "objective": [
      {
        "id": "05-03-02-o1",
        "q": "多进程与多线程在 CPython 里最根本的差别是什么？",
        "options": [
          "进程各持一把 GIL 与独立内存，线程共享同一把 GIL 与同一份堆",
          "进程只能做计算，线程只能做等待，按任务类型分工不同",
          "进程之间自动共享变量，线程之间必须用队列传递数据",
          "进程受操作系统调度，线程由解释器自己的调度器接管"
        ],
        "answer": 0,
        "explain": "B 编造了能力划界，两种模型都能承载任意负载；C 把共享关系说反了，进程之间才不共享而线程默认共享；D 说错了调度归属，线程同样由操作系统调度，解释器只负责放锁。A 点出 GIL 与内存这两处根本差别。",
        "tag": "concept"
      },
      {
        "id": "05-03-02-o2",
        "q": "Windows 上使用进程池时，为什么必须把入口写在 if __name__ == '__main__' 之下？",
        "options": [
          "这个判断能让子进程直接继承父进程已经创建好的进程池对象",
          "子进程用 spawn 启动会重新导入主模块，保护能挡住顶层启动代码",
          "不加判断会被操作系统判定为危险调用，直接拒绝创建新进程",
          "这个判断只影响日志输出顺序，对是否递归启动没有实质作用"
        ],
        "answer": 1,
        "explain": "A 说反了，子进程拿不到父进程的对象，池对象本身也不可序列化；C 编造了系统层面的拦截，报错来自子进程重复启动而非权限；D 否认了保护的实际作用，去掉后确实会递归启动。B 对应 spawn 的重新导入行为。",
        "tag": "principle"
      },
      {
        "id": "05-03-02-o3",
        "q": "下面这种写法在 Windows 上运行时会出现什么问题？\nfrom multiprocessing import Pool\n\ndef work(x):\n    return x * 2\n\npool = Pool(4)\nprint(pool.map(work, [1, 2, 3]))",
        "options": [
          "Pool 在 Windows 上不支持 map，只能逐个调用 apply",
          "子进程缺少主模块路径，work 函数会抛出 NameError",
          "子进程导入主模块时再次执行模块顶层，进程被反复创建",
          "返回结果的顺序与输入不一致，因为进程完成时间不同"
        ],
        "answer": 2,
        "explain": "A 说错了能力，map 在 Windows 上同样可用；B 混淆了导入路径问题，真正的故障是重复启动；D 恰好相反，map 保证结果顺序与输入一致。C 描述了 spawn 下缺少入口保护的真实后果：顶层创建进程池的语句被重复执行。",
        "tag": "pitfall"
      },
      {
        "id": "05-03-02-o4",
        "q": "下面代码在 Windows 上运行后打印什么？\nimport multiprocessing as mp\n\ndef total(values):\n    return sum(values)\n\nif __name__ == '__main__':\n    ctx = mp.get_context('spawn')\n    with ctx.Pool(2) as pool:\n        print(pool.map(total, [[1, 2], [3, 4]]))",
        "options": [
          "[10]，默认把所有输入合并成一个任务",
          "抛出 TypeError，列表不能跨进程传递",
          "[3, 7]，但顺序会随子进程完成时间被打乱",
          "[3, 7]，两个子列表各自求和且顺序与输入一致"
        ],
        "answer": 3,
        "explain": "A 把 map 当成了 reduce，map 对每个元素各调用一次函数；B 编造了限制，列表可以序列化后传给子进程；C 担心顺序被打乱，其实 map 按输入位置收集结果。D 的数值与机制描述都对得上 pool.map 的逐项分派。",
        "tag": "practice"
      },
      {
        "id": "05-03-02-o5",
        "q": "一批图像要做高斯模糊后写盘，单张处理耗时 200 毫秒且几乎全是计算，选哪种执行方式最合适？",
        "options": [
          "进程池，进程数接近核数，让每张图的计算真正并行",
          "线程池，线程数开到核数的四倍，用超订掩盖计算延迟",
          "协程加 await，把每张图的计算切成小段轮流推进",
          "单线程顺序处理，避免任何并发带来的额外开销"
        ],
        "answer": 0,
        "explain": "B 用超订掩盖计算，字节码仍被同一把 GIL 串起来，多出的线程只增加切换成本；C 把协作式调度当成并行，计算不会因为 await 而加速；D 放弃了多核，200 毫秒的纯计算本可摊到多个核上。A 把计算交给独立进程，是这里唯一能拿到真并行的选择。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "05-03-02-s1",
        "task": "用进程池做并行计算：把一批整数分块交给子进程求平方和，再在主进程汇总；同时验证子进程对模块级变量的修改不会回流到父进程，并打印父子进程号确认执行单元确实不同。",
        "scaffold": "import multiprocessing as mp\nfrom concurrent.futures import ProcessPoolExecutor\nfrom typing import List, Tuple\n\nTOTAL = 0\n\n\ndef block_stats(payload: Tuple[int, ...]) -> Tuple[int, int, int]:\n    # 返回 (子进程号, 块长度, 块内平方和)\n    pass\n\n\ndef bump(rounds: int) -> int:\n    # 在子进程里累加模块级 TOTAL，返回累加后的值\n    pass\n\n\ndef main() -> None:\n    pass\n\n\nif __name__ == '__main__':\n    main()",
        "solution": "import multiprocessing as mp\nimport os\nfrom concurrent.futures import ProcessPoolExecutor\nfrom typing import List, Tuple\n\nTOTAL = 0\n\n\ndef block_stats(payload: Tuple[int, ...]) -> Tuple[int, int, int]:\n    '''返回 (子进程号, 块长度, 块内平方和)。'''\n    return (os.getpid(), len(payload), sum(value * value for value in payload))\n\n\ndef bump(rounds: int) -> Tuple[int, int]:\n    '''在子进程里累加模块级 TOTAL，返回 (进程号, 累加后的值)。'''\n    global TOTAL\n    for _ in range(rounds):\n        TOTAL += 1\n    return (os.getpid(), TOTAL)\n\n\ndef split_blocks(values: List[int], size: int) -> List[Tuple[int, ...]]:\n    return [tuple(values[start:start + size]) for start in range(0, len(values), size)]\n\n\ndef main() -> None:\n    ctx = mp.get_context('spawn')\n    values = list(range(1, 101))\n    blocks = split_blocks(values, 25)\n\n    with ProcessPoolExecutor(max_workers=2, mp_context=ctx) as pool:\n        stats = list(pool.map(block_stats, blocks))\n\n    pids = {pid for pid, _, _ in stats}\n    covered = sum(length for _, length, _ in stats)\n    squares = sum(part for _, _, part in stats)\n    assert covered == len(values)\n    assert squares == sum(value * value for value in values)\n    assert pids and os.getpid() not in pids, '子进程号必须与父进程不同'\n\n    with ProcessPoolExecutor(max_workers=2, mp_context=ctx) as pool:\n        bumped = list(pool.map(bump, [1000, 1000]))\n\n    reuse_pids = [pid for pid, _ in bumped]\n    values = [value for _, value in bumped]\n    assert all(value >= 1000 for value in values), bumped\n    assert max(values) \u003c= 2000, bumped\n    assert TOTAL == 0, '子进程的修改不应回流到父进程'\n\n    print(f'blocks={len(blocks)} pids={sorted(pids)}')\n    print(f'reuse pids={reuse_pids} values={values} parent_total={TOTAL} parent={os.getpid()}')\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否说明 pids 集合里为什么不会出现父进程号，并据此证明计算真的发生在另一个解释器里",
          "能否解释 bumped 的两个值可能都是 1000、也可能出现 1000 与 2000，取决于两个块是否落进同一个工作进程",
          "TOTAL 在父进程里是否仍为 0，说明进程之间没有共享模块级变量",
          "分块大小是否与总数对齐，covered 与 squares 能否覆盖全部输入且不重不漏",
          "能否解释为什么这里不用 fork 而是显式指定 spawn 上下文"
        ],
        "hints": [
          "先让每个任务返回自己的进程号，观察它与父进程号的差别",
          "把累加结果设计成每个子进程内部的独立计数，再看父进程读到什么",
          "分块用切片完成，最后对齐块长度之和与输入总长度"
        ]
      }
    ]
  },
  "05-03-03": {
    "concept": {
      "oneLine": "单线程里的调度中心，在 await 处把控制权交回，换别的协程推进",
      "points": [
        "事件循环维护就绪回调与定时器，每轮取可推进的任务跑一小段，遇到 await 就放回队列",
        "调用 async 函数只造出协程对象，要交给事件循环包装成 Task 才会真正执行",
        "await 的语义是我去等了、你先跑别人，而不是新开一个线程去并行计算",
        "协程里一旦调用阻塞函数，整个循环连同其他所有任务一起停住，直到它返回",
        "并发度由挂起数量决定，几万个连接用协程仍只占一个线程与很小的内存"
      ],
      "terms": [
        {
          "name": "事件循环",
          "def": "单线程里的调度中心，持有就绪队列与定时器，按轮次推进协程"
        },
        {
          "name": "协程",
          "def": "能在 await 处挂起并恢复的函数，由 async def 定义"
        },
        {
          "name": "Task",
          "def": "被事件循环接管的协程包装，记录状态并支持取消与结果获取"
        },
        {
          "name": "挂起点",
          "def": "await 所在的位置，协程在此让出控制权，被唤醒后从该点继续"
        }
      ]
    },
    "principle": {
      "body": "事件循环是一个单线程调度器，内部维持三样东西：可立即推进的回调队列、按到期时间排好的定时器、一批处于等待状态的协程。每一轮它从就绪队列取回调执行，执行到 await 时，被等待的对象如果还没好，就把当前协程的恢复动作登记到对应等待源上，控制权立刻交回循环，循环转去推进下一个就绪任务。所有协程共用同一个线程，任何时刻只有一处在跑。\n\n这一点决定了 asyncio 的能力边界。它能并发的是等待，不是计算。一个请求大部分时间在等网络回包，挂起期间线程可以去推进别的协程，于是上万个连接看起来同时在推进，实际占用仍是一个线程。但如果某段代码在等的时候不让出，例如调用同步的 HTTP 库、读一个大文件、跑一段纯计算，循环就转不动，其余所有协程一起停顿，表现为整体响应时间被最慢的那次阻塞拖住。这不是调度不公平，而是根本没有第二个线程可切。\n\n设计动因是单位并发的成本。线程有独立的栈与内核对象，几千个就很吃力；协程只是一个保存了状态的函数调用帧，几万个仍可承受，切换在用户态完成，不需要陷入内核。代价是传染性：调用链上任何一环用了阻塞接口，整条链都要改写成异步版本，否则收益被这一处抵消。\n\n调度粒度是可控的。await 之间没有隐式切换点，一段连续计算会一直占着循环直到它返回，所以长计算要主动用 await asyncio.sleep(0) 让出，或者丢进线程池执行。这一点与线程的时间片抢占相反：协程是协作式的，不让就没人能抢。\n\n可验证的结论：三个各等待 0.05 秒的协程用 gather 并发跑，总耗时接近 0.05 秒；改成逐个 await，总耗时接近 0.15 秒。把其中一个换成 time.sleep(0.05)，并发版的总耗时会退化成 0.15 秒左右，因为阻塞期间循环无法推进其他协程。",
      "source": null,
      "pitfalls": [
        "在协程里调用 time.sleep 或同步请求库，整个事件循环停住，其他任务一起卡死",
        "调用 async 函数却没 await 也没 create_task，协程对象被直接丢弃，逻辑从未执行",
        "以为 create_task 会立刻把协程跑完，实际上它只是排进调度，不 await 就拿不到结果",
        "在已经运行的事件循环里再调用 asyncio.run，直接抛错，必须改用 await 或 create_task"
      ]
    },
    "objective": [
      {
        "id": "05-03-03-o1",
        "q": "关于协程对象、Task 与事件循环三者的关系，下列描述准确的是哪一项？",
        "options": [
          "协程对象本身不会执行，交给事件循环包装成 Task 后才会被推进",
          "调用 async 函数会立刻执行到第一个 await，然后停下来等外部唤醒",
          "Task 是协程的父类，任何 Task 都能直接当成协程被 await 等待",
          "事件循环会在后台线程运行，因此协程与主线程代码可以真正并行"
        ],
        "answer": 0,
        "explain": "B 把生成器与协程搞混，async 函数调用只造出协程对象，一行都不执行；C 说反了包装关系，Task 包装协程而不是被协程继承；D 编造了后台线程，事件循环默认就在调用它的那个线程里跑。A 描述了从对象到执行的必经一步。",
        "tag": "concept"
      },
      {
        "id": "05-03-03-o2",
        "q": "协程执行到 await asyncio.sleep(1) 时，事件循环在那一秒里做了什么？",
        "options": [
          "空转等待，一直占用线程直到 sleep 到期才继续",
          "把恢复动作登记到定时器，转去推进其他就绪的协程",
          "新建一个线程去执行 sleep，主循环照常在原线程继续",
          "把整个进程挂起，等操作系统在到期后唤醒这个进程"
        ],
        "answer": 1,
        "explain": "A 把协作式调度当成了忙等，循环不会空转；C 编造了后台线程，计时靠定时器而非新建线程；D 混淆了进程级挂起，循环还要推进别的任务。B 对应定时器登记与就绪队列的轮转，这是挂起能变成并发的关键。",
        "tag": "principle"
      },
      {
        "id": "05-03-03-o3",
        "q": "在协程里直接调用 time.sleep(0.5) 并发起十个这样的任务，最可能的后果是什么？",
        "options": [
          "十个任务各自睡 0.5 秒，总耗时仍接近 0.5 秒",
          "解释器检测到阻塞调用，自动切到另一个线程继续推进",
          "循环被这 0.5 秒占住，其他任务全部停住，总耗时约 5 秒",
          "抛出 RuntimeError，协程中禁止出现同步阻塞调用"
        ],
        "answer": 2,
        "explain": "A 把阻塞当成可重叠的等待，两者差别正在这里；B 编造了自动切换，asyncio 不会替你换线程；D 说错了后果，解释器不禁止，只是性能塌陷。C 描述了循环被独占后的真实结果：十个 0.5 秒串成 5 秒。",
        "tag": "pitfall"
      },
      {
        "id": "05-03-03-o4",
        "q": "下面代码运行后打印什么？\nimport asyncio\n\nasync def job(name, delay):\n    await asyncio.sleep(delay)\n    return name\n\nasync def main():\n    results = await asyncio.gather(\n        job('a', 0.03), job('b', 0.01), job('c', 0.02)\n    )\n    print(results)\n\nasyncio.run(main())",
        "options": [
          "['b', 'c', 'a']，按实际完成先后排列",
          "抛出异常，gather 要求所有任务耗时相同",
          "输出空列表，任务需要先 create_task 才能被收集",
          "['a', 'b', 'c']，结果顺序与传入顺序一致"
        ],
        "answer": 3,
        "explain": "A 把 gather 当成按完成时间排序，实际按传入位置收集；B 编造了耗时相同的限制，耗时不同正是并发要解决的情形；C 说错了用法，gather 会自动把协程包装成任务。D 才是 gather 的语义：并发推进、按序收集。",
        "tag": "practice"
      },
      {
        "id": "05-03-03-o5",
        "q": "一个服务要维持两万个长连接，每个连接大部分时间在等消息，选择哪种实现最合适？",
        "options": [
          "单线程事件循环配协程，每个连接对应一个挂起的协程",
          "每个连接开一个线程，靠操作系统调度两万个线程",
          "每个连接开一个进程，用多核摊平两万份等待",
          "单线程逐个处理连接，用超时轮询找出有消息的那些"
        ],
        "answer": 0,
        "explain": "B 让两万线程各自持有栈与内核对象，内存与切换开销无法承受；C 把等待型负载交给进程，开销比线程更大且没有并行收益；D 的轮询要么延迟高要么空转耗 CPU。A 用一个线程承载两万个挂起状态，正是协程的适用面。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "05-03-03-s1",
        "task": "写三个各等待 50 毫秒的协程，分别用逐个 await 与 gather 并发两种方式执行并打印总耗时，再演示创建一个协程对象却不交给事件循环时不会有任何输出。",
        "scaffold": "import asyncio\nimport time\nfrom typing import List\n\n\nasync def fetch(name: str, delay: float) -> str:\n    # 用 asyncio.sleep 模拟等待，之后返回名字\n    pass\n\n\nasync def run_serial() -> List[str]:\n    pass\n\n\nasync def run_concurrent() -> List[str]:\n    pass\n\n\nasync def main() -> None:\n    pass\n\n\nif __name__ == '__main__':\n    asyncio.run(main())",
        "solution": "import asyncio\nimport time\nfrom typing import List\n\n\nasync def fetch(name: str, delay: float) -> str:\n    '''等待 delay 秒后返回名字，sleep 期间会交出控制权。'''\n    await asyncio.sleep(delay)\n    return name\n\n\nasync def run_serial() -> List[str]:\n    results = []\n    for name in ('a', 'b', 'c'):\n        results.append(await fetch(name, 0.05))\n    return results\n\n\nasync def run_concurrent() -> List[str]:\n    tasks = [asyncio.create_task(fetch(name, 0.05)) for name in ('a', 'b', 'c')]\n    return await asyncio.gather(*tasks)\n\n\nasync def main() -> None:\n    start = time.perf_counter()\n    serial_result = await run_serial()\n    serial_cost = time.perf_counter() - start\n\n    start = time.perf_counter()\n    concurrent_result = await run_concurrent()\n    concurrent_cost = time.perf_counter() - start\n\n    print(f'serial={serial_cost:.3f}s concurrent={concurrent_cost:.3f}s')\n    assert serial_result == concurrent_result == ['a', 'b', 'c']\n    assert concurrent_cost \u003c serial_cost * 0.6, (serial_cost, concurrent_cost)\n\n    idle = fetch('idle', 0.05)\n    assert asyncio.iscoroutine(idle), '未调度的协程只是一个对象'\n    idle.close()\n\n    print('ok')\n\n\nif __name__ == '__main__':\n    asyncio.run(main())",
        "checks": [
          "能否说明并发版总耗时接近 0.05 秒而不是 0.15 秒的原因，且不把它归功于多线程",
          "run_serial 与 run_concurrent 的等待时长是否一致，两组只有调度方式不同",
          "能否解释 idle 这个协程对象为什么一行代码都没有执行，以及为什么要 close 它",
          "gather 收集的结果是否按传入顺序排列，而不是按完成先后",
          "是否只调用了一次 asyncio.run，没有在已运行的循环里嵌套启动"
        ],
        "hints": [
          "先在同一个协程里用 for 循环逐个 await，观察 wall clock 时间",
          "把三个 fetch 包装成 Task 再交给 gather，注意 create_task 需要正在运行的循环",
          "协程对象不 await 就不会推进，这一点可以用打印语句验证"
        ]
      }
    ]
  },
  "05-03-04": {
    "concept": {
      "oneLine": "先判断瓶颈在等待还是在计算，再按开销与共享量挑执行器",
      "points": [
        "判断的起点只有一个问题：单位任务里执行单元是在等外部返回，还是在连续占用 CPU",
        "等待型负载用线程或协程，计算型负载用进程，这条分界由 GIL 的串行语义划定",
        "池大小不是越大越好，计算型贴近核数，等待型要按外部资源的实际配额来定",
        "任务粒度太小时，调度与序列化开销会超过并行收益，合并小任务比继续加线程有效",
        "并发不等于更快，只有存在可重叠的等待或可并行的计算时它才带来净收益"
      ],
      "terms": [
        {
          "name": "并发",
          "def": "多个任务在重叠的时间段内推进，任一时刻未必同时在跑"
        },
        {
          "name": "并行",
          "def": "多个任务在同一时刻真的同时执行，要求有多核与独立执行单元"
        },
        {
          "name": "池大小",
          "def": "执行器同时保持的工作单元数量，它决定实际能达到的并发上限"
        },
        {
          "name": "任务粒度",
          "def": "单个任务的工作量与调度开销之比，太小则开销占主导"
        }
      ]
    },
    "principle": {
      "body": "选型靠三个可测量的量：单位任务的等待比例、单个任务的工作量、跨执行单元要传多少数据。三者决定收益，也决定开销。\n\n第一个量决定能不能靠重叠拿到好处。任务里若大半时间在等外部返回，执行线程在等待期间是空闲的，多个这种任务重叠起来就能压缩总时间，此时用线程或协程都行。若任务连续占用 CPU，同一进程内的字节码只能串行，只有另起进程才能分到多个核。这条分界由 GIL 划定，与语言偏好无关。\n\n第二个量决定开销是否被摊平。线程创建、协程切换、进程启动与序列化，单项都在微秒到毫秒量级；任务本身若只有几十微秒，工作还没开始就已经在付调度成本。表现是并发版比串行版更慢，且并发度越高越慢。对策是把小任务合并成大块再交给执行单元，而不是继续加线程。\n\n第三个量决定用线程还是进程。线程共享堆，传参只是传引用，代价接近零；进程之间必须序列化，传输成本与数据体积成正比。一个任务要搬运几十兆字节的中间结果时，序列化的时间可能超过计算本身，此时即使 CPU 密集也未必值得换进程。\n\n池大小按瓶颈定。计算型任务把池开成核数的一到两倍，再多只增加切换；等待型任务的并发上限由外部资源决定，例如目标服务的连接数配额与本地文件描述符上限，不是核数。协程的并发上限则是内存，每个挂起状态只占很小的帧。\n\n可验证的结论：把同一批任务在串行、线程池、进程池三种方式下各跑一次并记录耗时，若任务是纯计算，进程池最快而线程池不优于串行；若任务是等待，线程池与协程接近而进程池最慢；把任务粒度缩小十倍后，三种并发方式的相对优势都会缩小，甚至反转为串行最快。",
      "source": null,
      "pitfalls": [
        "把并发当加速开关，任务本身只有几十微秒就开线程池，结果是并发版比串行更慢",
        "计算密集任务继续加线程数，线程互相抢同一把 GIL，耗时随线程数一起上升",
        "忘记外部资源的连接数上限，池开到几百但服务端只允许二十个连接，多出来的全在排队",
        "跨进程传递大块数据做微小计算，序列化时间超过计算本身，总耗时反而增加"
      ]
    },
    "objective": [
      {
        "id": "05-03-04-o1",
        "q": "并发与并行这两个词在工程语境里的差别是什么？",
        "options": [
          "并发指多个任务在重叠时段内推进，并行要求它们在同一时刻真的同时执行",
          "并发是多线程的专有说法，并行是多进程的专有说法，按实现方式区分",
          "并发指任务数量多，并行指单个任务被切成多段同时跑，关注对象不同",
          "两者完全等价，只是不同文档的用词习惯不同，可以互换使用"
        ],
        "answer": 0,
        "explain": "B 把概念绑到具体实现上，协程也是并发但既非线程也非进程；C 编造了按任务切分的区别，并行描述的是执行时刻的重叠；D 否认了差别，单核上可以并发但无法并行。A 区分了重叠推进与同时执行。",
        "tag": "concept"
      },
      {
        "id": "05-03-04-o2",
        "q": "为什么协程能够维持的并发数量远高于线程？",
        "options": [
          "协程会被自动分配到多个核上，所以单个协程的负担更小",
          "挂起的协程只保留一个函数帧与少量状态，切换在用户态完成",
          "协程复用了操作系统的线程池，把调度工作交给内核处理",
          "协程不会真正等待，遇到等待时会直接跳到结果已经就绪的分支"
        ],
        "answer": 1,
        "explain": "A 编造了自动分核，协程默认跑在单线程里；C 说反了方向，协程调度在用户态完成，正是为了避开内核对象开销；D 描述了不存在的跳转，挂起后要等唤醒。B 点出帧级状态与用户态切换这两个成本来源。",
        "tag": "principle"
      },
      {
        "id": "05-03-04-o3",
        "q": "把十万个耗时几十微秒的小任务丢给线程池，总耗时往往超过串行执行，原因是什么？",
        "options": [
          "线程池会拒绝过多任务，多余的被丢弃后需要重新提交",
          "线程数量太多导致内存耗尽，系统开始使用交换分区",
          "每个任务的调度与结果收集开销超过了任务本身的工作量",
          "GIL 在高并发下会锁死解释器，直到线程数降到核数以下"
        ],
        "answer": 2,
        "explain": "A 编造了丢弃行为，线程池会排队而不是丢任务；B 夸大了后果，几十微秒的任务不会耗尽内存；D 说错了 GIL 的行为，它是轮流持有而不是锁死。C 指出开销与工作量倒挂，这是小任务并发的典型失效。",
        "tag": "pitfall"
      },
      {
        "id": "05-03-04-o4",
        "q": "下面代码在四核机器上运行，最可能打印出什么？\nfrom concurrent.futures import ThreadPoolExecutor\nimport time\n\ndef burn(n):\n    total = 0\n    for i in range(n):\n        total += i * i\n    return total\n\nstart = time.perf_counter()\nwith ThreadPoolExecutor(max_workers=4) as pool:\n    list(pool.map(burn, [2000000] * 4))\nprint(round(time.perf_counter() - start, 2))",
        "options": [
          "接近串行耗时的四分之一，因为四个任务分到了四个核",
          "接近零，因为 ThreadPoolExecutor 会把相同参数的任务合并",
          "抛出异常，map 不接受重复的输入元素",
          "接近串行耗时甚至更长，四个任务共用同一把 GIL"
        ],
        "answer": 3,
        "explain": "A 把线程当成了并行执行单元，字节码仍被同一把锁串起来；B 编造了任务合并，重复参数会各自执行一次；C 说错了 map 的约束，重复元素完全合法。D 符合 GIL 下的实际表现：四个线程轮流跑，还多了切换成本。",
        "tag": "practice"
      },
      {
        "id": "05-03-04-o5",
        "q": "一个任务既要做少量 CPU 计算，又要等待多个远程接口返回，整体等待占九成时间，选哪种方案最合适？",
        "options": [
          "用异步客户端配协程，把等待挂起，计算部分直接在协程里完成",
          "用进程池并行，把每次远程调用都放进独立进程，彻底避开 GIL",
          "用线程池并把池开成核数的八倍，让操作系统负责调度",
          "先串行跑通，再把整个流程复制多份并发执行以减少总时间"
        ],
        "answer": 0,
        "explain": "B 把九成的等待交给进程，启动与序列化成本换不到对应的并行收益；C 的超订只是加大切换，等待本身没被压缩；D 没有解决单条链路的等待问题，只是把重复劳动并行化。A 用协程挂起等待，计算留在原协程里，代价最小。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "05-03-04-s1",
        "task": "写一个选型辅助函数：按等待比例、单任务耗时与数据传输量返回推荐的执行方式；再用实测对比纯计算与等待型任务在串行、线程池、进程池三种方式下的耗时，验证推荐是否与实际表现一致。",
        "scaffold": "import multiprocessing as mp\nimport time\nfrom concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor\n\n\ndef recommend(wait_ratio: float, task_ms: float, payload_kb: int) -> str:\n    # 返回 'serial' / 'thread' / 'process' 之一\n    pass\n\n\ndef wait_task(_: int) -> None:\n    pass\n\n\ndef burn_task(rounds: int) -> int:\n    pass\n\n\ndef main() -> None:\n    pass\n\n\nif __name__ == '__main__':\n    main()",
        "solution": "import multiprocessing as mp\nimport time\nfrom concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor\n\n\ndef recommend(wait_ratio: float, task_ms: float, payload_kb: int) -> str:\n    '''按等待比例、单任务耗时与传输量给出建议。'''\n    if task_ms \u003c 1:\n        return 'serial'\n    if wait_ratio >= 0.5:\n        return 'thread'\n    if payload_kb > 1024:\n        return 'thread'\n    return 'process'\n\n\ndef wait_task(_: int) -> None:\n    time.sleep(0.05)\n\n\ndef burn_task(rounds: int) -> int:\n    total = 0\n    for index in range(rounds):\n        total += index * index\n    return total\n\n\ndef main() -> None:\n    assert recommend(0.9, 50, 10) == 'thread'\n    assert recommend(0.1, 50, 10) == 'process'\n    assert recommend(0.0, 0.01, 1) == 'serial'\n    assert recommend(0.0, 50, 5000) == 'thread'\n\n    ctx = mp.get_context('spawn')\n    rounds = 200_000\n\n    start = time.perf_counter()\n    for _ in range(4):\n        burn_task(rounds)\n    serial_cost = time.perf_counter() - start\n\n    start = time.perf_counter()\n    with ThreadPoolExecutor(max_workers=4) as pool:\n        list(pool.map(burn_task, [rounds] * 4))\n    thread_cost = time.perf_counter() - start\n\n    start = time.perf_counter()\n    with ProcessPoolExecutor(max_workers=4, mp_context=ctx) as pool:\n        list(pool.map(burn_task, [rounds] * 4))\n    process_cost = time.perf_counter() - start\n\n    print(f'cpu serial={serial_cost:.3f}s thread={thread_cost:.3f}s process={process_cost:.3f}s')\n\n    start = time.perf_counter()\n    for index in range(4):\n        wait_task(index)\n    serial_wait = time.perf_counter() - start\n\n    start = time.perf_counter()\n    with ThreadPoolExecutor(max_workers=4) as pool:\n        list(pool.map(wait_task, range(4)))\n    thread_wait = time.perf_counter() - start\n\n    print(f'wait serial={serial_wait:.3f}s thread={thread_wait:.3f}s')\n    assert thread_wait \u003c serial_wait * 0.6, (serial_wait, thread_wait)\n\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "recommend 的分支是否覆盖了小任务、等待型、大传输、纯计算四种输入，且每条都有断言",
          "线程池与进程池是否用同一批输入与相同并发度，两组之间只有执行器不同",
          "能否解释 cpu 组里进程池耗时远超串行，是单个块计算量太小、spawn 启动成本占主导所致",
          "wait 组的耗时是否接近单个任务的 0.05 秒，而不是四倍的 0.2 秒",
          "是否用 spawn 上下文创建进程池，使代码在 Windows 与 Linux 上行为一致"
        ],
        "hints": [
          "先把等待比例与传输量两条判据写进条件分支，再补小任务的兜底",
          "比较耗时要在同一台机器同一次运行里做，跨机器对照没有意义",
          "进程池传递的函数必须能在子进程里被导入，所以要放在模块顶层"
        ]
      }
    ]
  },
  "05-03-05": {
    "concept": {
      "oneLine": "几把解决不同等待形态的锁：互斥、重入、广播、条件与计数",
      "points": [
        "Lock 提供互斥，让一段读改写不被其他线程插进来，代价是它不可重入",
        "RLock 记录持有者与进入次数，同一线程可以重复获取，适合函数之间层层调用",
        "Event 是一个可置位的标志，置位后所有等待者一起放行，适合启动信号这类一次性通知",
        "Condition 把锁与谓词绑在一起，wait 先放锁再挂起，被唤醒后要重新抢锁才返回",
        "Semaphore 用计数限制同时进入的线程数，适合限制连接数或并发请求规模"
      ],
      "terms": [
        {
          "name": "互斥",
          "def": "同一时刻只允许一个线程进入临界区的约束"
        },
        {
          "name": "重入",
          "def": "同一线程在已持有锁的情况下再次获取同一把锁而不阻塞的能力"
        },
        {
          "name": "条件变量",
          "def": "把锁与谓词绑在一起的等待设施，wait 会释放锁并挂起，被唤醒后重获锁返回"
        },
        {
          "name": "临界区",
          "def": "被锁保护的代码段，其中对共享状态的修改不会被其他线程插入"
        }
      ]
    },
    "principle": {
      "body": "线程共享同一份堆，任何一条读改写都不是原子操作。counter += 1 在字节码层面拆成三步：读出当前值、加一、写回。GIL 只保证单条字节码不被别的线程插断，三步之间仍可被切换，两个线程可能都读到 5，各自算出 6，最终只留下一次自增。锁的作用就是把这三步圈成一个不可分割的整体。\n\nLock 是最小的一把：内部只有一个标志与等待队列，acquire 抢不到就把当前线程挂到队列尾部，release 从队列取一个唤醒。它不记录谁持有，所以同一线程第二次 acquire 会因为等自己而永久阻塞，这就是自锁。RLock 额外保存了持有者标识与重入计数，同一线程再次进入只是把计数加一，release 递减到零才真正放锁，适合被多个函数层层调用、每层都要加锁的场景。\n\nEvent 换了等待形态。它不保护数据，只广播状态：set 把标志置位并唤醒所有等待者，wait 在标志未置位时挂起。标志一旦置位，后续 wait 会立即返回，因此要重复使用必须先 clear 复位。\n\nCondition 把锁与谓词组合起来。wait 的内部顺序是先释放底层锁、再挂到条件队列，被 notify 唤醒后重新抢锁才返回。这个先放后抢的顺序是必需的：如果持着锁等待，生产者永远拿不到锁去改变条件，双方互等。notify 只唤醒队列中的一个，notify_all 唤醒全部；唤醒只表示条件可能变了，是否真的满足仍要放在 while 循环里重新判断。\n\n失效边界很明确：锁只对同一进程内的线程有效，进程之间要另用共享内存锁；持锁期间做网络或磁盘 IO，会让所有等这把锁的线程陪等，吞掉并发的全部收益；两把锁以相反顺序获取会形成环路死锁，唯一稳定的做法是全程序统一加锁顺序。\n\n可验证的结论：多线程对同一计数器各加五万次，不加锁的结果不大于二十万且逐次可能不同，加锁的结果恰好等于二十万；同一线程对 Lock 连续两次带超时 acquire，第二次返回 False，换成 RLock 则两次都成功。",
      "source": null,
      "pitfalls": [
        "持锁期间做网络请求或等用户输入，其他线程全部排队，吞吐塌到与串行相同",
        "两处代码以相反顺序获取两把锁，各自等对方的锁，两个线程永久停住",
        "用 Lock 在嵌套调用的两层里各加一次锁，同一线程自锁，进程看起来卡死",
        "条件判断只做一次而不是放在 while 里，被唤醒后条件已被别人改回，读到脏数据"
      ]
    },
    "objective": [
      {
        "id": "05-03-05-o1",
        "q": "Lock 与 RLock 的关键差别体现在哪种场景？",
        "options": [
          "同一线程在已持有锁的情况下再次获取，RLock 允许，Lock 会阻塞自己",
          "多个线程同时获取时，RLock 排队而 Lock 随机选一个线程放行",
          "RLock 只能保护整数，Lock 可以保护任意对象，作用范围不同",
          "Lock 支持超时参数，RLock 不支持，因此 RLock 只能阻塞等待"
        ],
        "answer": 0,
        "explain": "B 编造了随机放行，两者的等待队列都按顺序唤醒；C 说错了保护对象，锁保护的是代码段而非指定类型；D 与事实相反，两者都接受 timeout 参数。A 点出重入计数与持有者记录带来的差别。",
        "tag": "concept"
      },
      {
        "id": "05-03-05-o2",
        "q": "Condition.wait 在挂起前一定要先释放底层锁，否则会出什么问题？",
        "options": [
          "不释放也能工作，只是唤醒后要重新排队，吞吐略有下降",
          "生产者拿不到锁去修改条件，双方互等，程序整体停住",
          "解释器会检测到持锁等待并自动释放，只是抛一条警告",
          "条件判断会读到过期快照，导致后续读到脏数据但能继续跑"
        ],
        "answer": 1,
        "explain": "A 低估了后果，持锁等待会直接互等而不是变慢；C 编造了自动释放，解释器不做这种补救；D 描述的是漏用 while 的后果，与是否释放锁无关。B 说明先放锁再挂起是避免互等的必需顺序。",
        "tag": "principle"
      },
      {
        "id": "05-03-05-o3",
        "q": "下面这段代码为什么会让吞吐量塌陷？\nlock = threading.Lock()\n\ndef handle(url):\n    with lock:\n        response = requests.get(url, timeout=5)\n        return response.json()",
        "options": [
          "with 语句在函数返回时才释放锁，导致锁被长期占用",
          "requests 库内部自己也加了锁，两层锁互相等待",
          "持锁期间发出网络请求，其他线程全部排队等这把锁",
          "Lock 不支持在 with 中使用，必须手工 acquire 与 release"
        ],
        "answer": 2,
        "explain": "A 说错了释放时机，with 在离开代码块时就释放，问题在于块内包含了整段网络等待；B 编造了库内部的锁，requests 不会与这把锁交互；D 与事实相反，Lock 支持上下文管理协议。C 指出临界区被 IO 撑大是塌陷的直接原因。",
        "tag": "pitfall"
      },
      {
        "id": "05-03-05-o4",
        "q": "四个线程各自对同一个全局计数器执行十万次自增，不加任何锁，最终结果最有可能是？",
        "options": [
          "恰好四十万，GIL 保证每条自增是原子操作",
          "恰好四十万，但每次运行的耗时明显更长",
          "小于四十万且固定为一个确定值，可以预测",
          "小于四十万且每次运行的具体数值不同"
        ],
        "answer": 3,
        "explain": "A 把 GIL 的作用扩大到了复合操作，它只保护单条字节码；B 的数值判断错了，丢更新才是问题所在；C 说可以预测不成立，丢多少取决于线程交错，无法复现。D 符合读改写被插断后的实际表现。",
        "tag": "practice"
      },
      {
        "id": "05-03-05-o5",
        "q": "一个线程要等若干工作线程全部完成初始化后才开始派发任务，用哪个原语最直接？",
        "options": [
          "Event，工作线程各自置位，主线程在 wait 上阻塞到被唤醒",
          "Lock，主线程抢到锁就说明工作线程已完成初始化",
          "Semaphore，把计数设成线程数，主线程逐个 acquire",
          "Condition，主线程在 while 循环里反复 notify 检查标志"
        ],
        "answer": 0,
        "explain": "B 混淆了互斥与完成通知，能否抢到锁与初始化是否完成没有关系；C 把信号量当计数器用，方向反了，应该由工作线程 release；D 说反了角色，notify 由改变条件的一方调用，主线程只该 wait。A 用一次置位广播，语义最贴合。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "05-03-05-s1",
        "task": "写代码验证三件事：无锁自增会丢更新、Lock 不可重入而 RLock 可重入、Event 能一次性唤醒多个等待线程。每项都要给出可复现的断言，并打印无锁与加锁两组结果做对照。",
        "scaffold": "import threading\nfrom typing import List\n\nUNSAFE = 0\nSAFE = 0\nLOCK = threading.Lock()\nRLOCK = threading.RLock()\nDONE: List[str] = []\n\n\ndef bump_unsafe(rounds: int) -> None:\n    pass\n\n\ndef bump_safe(rounds: int) -> None:\n    pass\n\n\ndef main() -> None:\n    pass\n\n\nif __name__ == '__main__':\n    main()",
        "solution": "import threading\nfrom typing import Callable, List\n\nUNSAFE = 0\nSAFE = 0\nLOCK = threading.Lock()\nRLOCK = threading.RLock()\nDONE: List[str] = []\n\n\ndef bump_unsafe(rounds: int) -> None:\n    global UNSAFE\n    for _ in range(rounds):\n        UNSAFE += 1\n\n\ndef bump_safe(rounds: int) -> None:\n    global SAFE\n    for _ in range(rounds):\n        with LOCK:\n            SAFE += 1\n\n\ndef run(worker: Callable[[int], None], count: int, rounds: int) -> None:\n    threads = [threading.Thread(target=worker, args=(rounds,)) for _ in range(count)]\n    for thread in threads:\n        thread.start()\n    for thread in threads:\n        thread.join()\n\n\ndef main() -> None:\n    count, rounds = 4, 50_000\n\n    run(bump_unsafe, count, rounds)\n    run(bump_safe, count, rounds)\n\n    expected = count * rounds\n    print(f'unsafe={UNSAFE} safe={SAFE} expected={expected}')\n    assert SAFE == expected, '加锁后不应丢更新'\n    assert UNSAFE \u003c= expected, '无锁只可能少不可能多'\n\n    assert LOCK.acquire(timeout=0.05) is True\n    assert LOCK.acquire(timeout=0.05) is False, 'Lock 不可重入'\n    LOCK.release()\n\n    assert RLOCK.acquire(timeout=0.05) is True\n    assert RLOCK.acquire(timeout=0.05) is True, 'RLock 允许重入'\n    RLOCK.release()\n    RLOCK.release()\n\n    gate = threading.Event()\n\n    def waiter(name: str) -> None:\n        gate.wait()\n        DONE.append(name)\n\n    waiters = [threading.Thread(target=waiter, args=(f'w{index}',)) for index in range(3)]\n    for thread in waiters:\n        thread.start()\n    assert DONE == [], '未置位前不应有线程通过'\n    gate.set()\n    for thread in waiters:\n        thread.join()\n    assert sorted(DONE) == ['w0', 'w1', 'w2']\n\n    print('ok')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "SAFE 是否恰好等于二十万，说明锁把读改写圈成了整体",
          "能否解释 UNSAFE 为什么只可能不大于二十万，而不是必然小于",
          "同一线程对 Lock 第二次 acquire 是否返回 False，对 RLock 是否两次都成功",
          "Event 置位前 DONE 为空、置位后三个名字齐全，是否证明了广播语义",
          "自增次数与线程数是否足够大，否则调度可能恰好没有落在读改写之间"
        ],
        "hints": [
          "先跑无锁版本，把线程数与次数调大再观察差值是否出现",
          "重入测试用带超时的 acquire，不要用会永久阻塞的形式",
          "Event 的语义是置位一次全部放行，置位后立即检查等待线程的结果"
        ]
      }
    ]
  },
  "05-03-06": {
    "concept": {
      "oneLine": "取消不是强杀线程，而是往挂起点送一个异常，让协程自己收尾",
      "points": [
        "Task.cancel 只是发出请求，真正的生效点在下一个挂起点，协程在那里收到 CancelledError",
        "CancelledError 自 3.8 起直接继承 BaseException，except Exception 捕不到它，这是刻意的层级选择",
        "吞掉 CancelledError 后任务会按正常完成收尾，取消标记不会置位，调用方以为取消成功",
        "asyncio.wait_for 到期会取消内部任务并等它收尾，3.11 起另有 asyncio.timeout 上下文写法",
        "清理逻辑必须放在 finally，只有无条件路径才能保证在取消时也执行"
      ],
      "terms": [
        {
          "name": "取消请求",
          "def": "调用 cancel 标记任务应停止，真正生效要等到下一次挂起点"
        },
        {
          "name": "CancelledError",
          "def": "投递到挂起点的异常，自 3.8 起直接继承 BaseException"
        },
        {
          "name": "shield",
          "def": "让内层任务不受外层取消影响的包装，用于必须跑完的关键步骤"
        },
        {
          "name": "超时",
          "def": "把取消与计时绑在一起，到期就发出取消请求并让调用方拿到 TimeoutError"
        }
      ]
    },
    "principle": {
      "body": "任务取消不是强杀。线程无法在任意指令处被安全终止，协程更不能：强行中断会留下半开的文件与没释放的连接。asyncio 的做法是投递一个异常，让协程在明确的挂起点收到它，按自己的清理逻辑退出。\n\n具体过程是：调用 task.cancel() 时，如果任务正挂在某个 await 上，就取消那个等待对象，CancelledError 从挂起点被抛出；如果任务正在执行、还没走到挂起点，就在内部记一个待办标记，等它下一次 await 时立刻抛出。这意味着取消是延后生效的，从 cancel 到真正结束之间有一段可长可短的时间，取决于协程多久走到下一个挂起点。\n\nCancelledError 的继承关系是这件事的核心。自 3.8 起它直接继承 BaseException，不再是 Exception 的子类。原因很实际：except Exception 是兜底写法的默认选择，如果取消能被它顺手捕获，任何一处宽泛的异常处理都会把取消请求吞掉，任务表面结束，实际永远停不下来。挪到 BaseException 之下，宽泛捕获就碰不到它，只有 finally 这种无条件路径能覆盖它。\n\n所以正确写法只有两种：不碰它，让它继续向上冒到事件循环；或者捕获后做必须的收尾，然后原样 raise，不能改成返回。若写成 except CancelledError 之后直接 pass 或 return，Task 会以正常完成收尾，cancelled() 返回 False，调用方以为取消成功，其实那个任务做完了全部工作。\n\n超时是取消的一层封装。wait_for 启动计时器，到期就取消内部任务，等它收尾结束后抛出 TimeoutError；被取消任务里的 finally 一定会跑，所以清理逻辑放在那里是可靠的。3.11 起提供 asyncio.timeout 上下文管理器，语义相同，形态更贴近普通的 try 块。\n\n可验证的结论：cancel 之后 await 该任务会收到 CancelledError，task.cancelled() 为 True，finally 里的语句被执行；把协程里的取消分支改成忽略并返回，同样的操作会让 cancelled() 变成 False 且任务返回正常值；wait_for 设 0.05 秒超时去等一个 5 秒的协程，会在约 0.05 秒后抛 TimeoutError 并执行该协程的 finally。",
      "source": null,
      "pitfalls": [
        "在 except Exception 里做清理并顺便 return，取消被吞掉，任务再也停不下来",
        "捕获 CancelledError 后不重新抛出，外层以为已取消，实际任务跑完了全程",
        "清理逻辑写在 except 分支而不是 finally，取消路径直接跳过它，句柄一直开着",
        "取消之后继续 await 同一个任务并期望拿到返回值，实际只会再收到一次取消"
      ]
    },
    "objective": [
      {
        "id": "05-03-06-o1",
        "q": "调用 Task.cancel() 之后，任务内部到底发生了什么？",
        "options": [
          "在下一个挂起点抛出 CancelledError，任务按自己的清理逻辑走到结束",
          "立刻终止任务的执行，跳过所有 except 与 finally 分支",
          "把任务标记为暂停，之后可以再调用 resume 从中断处继续",
          "给任务注册一个回调，等它自然结束之后再执行取消动作"
        ],
        "answer": 0,
        "explain": "B 描述的是强杀，取消不会跳过 finally；C 编造了暂停与恢复，取消是不可逆的终止请求；D 把顺序说反了，回调是结束后的通知，取消本身是主动投递。A 对应挂起点投递异常这一机制。",
        "tag": "concept"
      },
      {
        "id": "05-03-06-o2",
        "q": "CancelledError 自 Python 3.8 起继承 BaseException，这个改动解决了什么问题？",
        "options": [
          "让取消异常可以被 except Exception 统一捕获，简化错误处理",
          "让宽泛的 except Exception 捕不到它，避免取消请求被顺手吞掉",
          "让它能携带更多上下文信息，便于把取消原因传给上层调用",
          "让它与 StopIteration 同源，从而能被 for 循环自然识别并退出"
        ],
        "answer": 1,
        "explain": "A 与改动目的相反，正是要让它逃出 Exception 分支；C 编造了携带上下文的动机，继承位置与携带信息无关；D 说错了同源关系，StopIteration 是另一支。B 点出宽泛捕获会吞掉取消这个真实动因。",
        "tag": "principle"
      },
      {
        "id": "05-03-06-o3",
        "q": "下面这段收尾代码的问题在哪里？\nasync def job():\n    try:\n        await asyncio.sleep(10)\n    except asyncio.CancelledError:\n        resource.close()\n        return 'done'",
        "options": [
          "close 不能在协程中调用，必须放进 run_in_executor 里执行",
          "except 分支应该改成 except Exception 才能捕获取消异常",
          "捕获后直接 return，取消被吞掉，任务会被当作正常完成",
          "sleep 超过一秒就会被判定为最长等待时间，触发别的异常"
        ],
        "answer": 2,
        "explain": "A 编造了调用限制，同步 close 在协程里可以直接调用；B 方向错了，改成 Exception 恰好捕不到取消；D 虚构了等待上限，sleep 时长没有内置限制。C 指出吞掉取消后 cancelled() 会返回 False。",
        "tag": "pitfall"
      },
      {
        "id": "05-03-06-o4",
        "q": "下面代码运行后打印什么？\nimport asyncio\n\nasync def job():\n    try:\n        await asyncio.sleep(5)\n    except asyncio.CancelledError:\n        return 'survived'\n\nasync def main():\n    task = asyncio.create_task(job())\n    await asyncio.sleep(0.01)\n    task.cancel()\n    result = await task\n    print(task.cancelled(), result)\n\nasyncio.run(main())",
        "options": [
          "True None，因为取消后任务不会返回任何值",
          "True 'survived'，取消标记与返回值可以同时存在",
          "抛出 CancelledError，await 一个被取消的任务一定重新抛出",
          "False 'survived'，取消被吞掉后任务按正常完成处理"
        ],
        "answer": 3,
        "explain": "A 的标记方向对但值错，任务确实返回了字符串；B 混淆了两者，取消被吞掉后标志位不会再置位；C 描述的是不吞异常时的行为，这里异常已被捕获。D 同时给出正确的标志位与返回值。",
        "tag": "practice"
      },
      {
        "id": "05-03-06-o5",
        "q": "一个协程要在一个外部接口上取数据，接口偶尔长时间不返回，同时必须保证句柄在超时时被关闭，怎么组织最稳？",
        "options": [
          "用 wait_for 包住取数协程并设超时，在协程的 finally 里关闭句柄",
          "在协程内部用 while 轮询接口状态，超过预定次数就 break 退出",
          "在调用方用 try 包住 await，捕获任意异常后统一关闭句柄",
          "把取数放进独立线程，主协程等 join 不返回就放弃这个线程"
        ],
        "answer": 0,
        "explain": "B 的轮询改变了调用方式，接口不自带状态查询时无法实现；C 依赖异常一定被抛出，超时若表现为阻塞不收尾，句柄仍然开着；D 放弃线程不会关闭句柄，线程还留在后台。A 用 wait_for 施加超时，finally 保证收尾不依赖异常路径。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "05-03-06-s1",
        "task": "实现可取消的协程与一次超时调用：验证 cancel 后任务标记为已取消且 finally 执行、吞掉 CancelledError 会让取消失效、wait_for 超时后内部协程的 finally 仍被调用。",
        "scaffold": "import asyncio\nfrom typing import List\n\n\nasync def worker(name: str, delay: float, log: List[str]) -> str:\n    pass\n\n\nasync def swallow(log: List[str]) -> str:\n    pass\n\n\nasync def main() -> None:\n    pass\n\n\nif __name__ == '__main__':\n    asyncio.run(main())",
        "solution": "import asyncio\nfrom typing import List\n\n\nasync def worker(name: str, delay: float, log: List[str]) -> str:\n    '''正常收尾的协程：被取消时 finally 一定执行。'''\n    log.append(f'{name}:start')\n    try:\n        await asyncio.sleep(delay)\n        log.append(f'{name}:done')\n        return name\n    finally:\n        log.append(f'{name}:cleanup')\n\n\nasync def swallow(log: List[str]) -> str:\n    '''吞掉取消的协程：取消请求失效，任务按正常完成返回。'''\n    try:\n        await asyncio.sleep(5)\n    except asyncio.CancelledError:\n        log.append('swallow:caught')\n        return 'survived'\n    return 'finished'\n\n\nasync def main() -> None:\n    log: List[str] = []\n\n    task = asyncio.create_task(worker('w', 5, log))\n    await asyncio.sleep(0.01)\n    task.cancel()\n    try:\n        await task\n    except asyncio.CancelledError:\n        log.append('parent:saw-cancel')\n\n    assert task.cancelled() is True\n    assert 'w:cleanup' in log\n    assert 'w:done' not in log\n\n    bad = asyncio.create_task(swallow(log))\n    await asyncio.sleep(0.01)\n    bad.cancel()\n    result = await bad\n    assert result == 'survived'\n    assert bad.cancelled() is False, '吞掉取消后任务按正常完成收尾'\n    assert 'swallow:caught' in log\n\n    slow = worker('slow', 5, log)\n    try:\n        await asyncio.wait_for(slow, timeout=0.05)\n    except asyncio.TimeoutError:\n        log.append('parent:timeout')\n    assert 'parent:timeout' in log\n    assert 'slow:cleanup' in log\n\n    print('ok')\n\n\nif __name__ == '__main__':\n    asyncio.run(main())",
        "checks": [
          "第一个任务的 cancelled() 是否为 True，且 finally 里的标记恰好出现一次",
          "w:done 是否不在日志里，证明取消发生在 sleep 完成之前",
          "吞掉取消的那个任务是否返回 survived 且 cancelled() 为 False",
          "wait_for 是否在 0.05 秒量级返回 TimeoutError，而不是等满五秒",
          "被超时取消的协程是否仍然执行了 finally 里的清理标记"
        ],
        "hints": [
          "先确认 cancel 只有在挂起点才生效，所以调用前要确保任务已经进入 sleep",
          "要观察取消是否被吞掉，比较 cancelled() 标志位比看返回值更可靠",
          "超时后内部任务会被取消，它的 finally 仍会跑，把标记打进日志再断言"
        ]
      }
    ]
  },
  "05-04-01": {
    "concept": {
      "oneLine": "TCP 只保证字节有序到达，HTTP 自己用头部与长度字段划出报文边界",
      "points": [
        "socket 的 send 与 recv 操作的是字节缓冲区，一次 recv 可能只拿到半个报文，也可能一次拿到两个报文",
        "HTTP/1.1 用空行分隔头部与主体，主体长度靠 Content-Length 或分块编码逐块声明",
        "标准库的 http.client 只做一次请求响应，urllib.request 在它之上叠加重定向与处理器链",
        "套接字默认没有超时，阻塞读写可能永久等待，必须显式调用 settimeout 设上限"
      ],
      "terms": [
        {
          "name": "字节流",
          "def": "没有消息边界的双向字节通道，一次读到的长度取决于到达时机与缓冲区"
        },
        {
          "name": "短读",
          "def": "一次 recv 返回的字节数少于期望值，必须循环累积才能凑齐一个报文"
        },
        {
          "name": "分块编码",
          "def": "用十六进制块长度逐段声明主体，以长度为零的块表示主体结束"
        },
        {
          "name": "keep-alive",
          "def": "响应结束后不关闭连接，让它继续承载后续请求的约定"
        }
      ]
    },
    "principle": {
      "body": "socket 是内核套接字缓冲区的句柄。send 把用户态字节拷进发送缓冲区就返回，返回值是本次被接受的长度，不保证对端已收到；recv(n) 从接收缓冲区取走最多 n 个字节，返回空 bytes 表示对端已发 FIN。这两条不对称的规则决定了 TCP 之上没有消息边界：发送方连着两次 send 的 100 字节与 200 字节，接收方可能一次 recv 到 300 字节，也可能分三次各取到 50、120、130 字节。边界只能由应用层协议自己定义。\n\nHTTP/1.1 的边界规则分两段。状态行与头部按行组织，以单个空行结束，这一段长度不固定，只能逐字节搜索分隔符；主体长度有两种声明方式，Content-Length 给出精确字节数，Transfer-Encoding: chunked 则每块先写十六进制长度再写数据，最后用长度为 0 的块收尾。两者同时出现时分块编码优先，因为中间代理可能改写长度。两者都没有且连接还要复用时，只能以连接关闭作为结束，这条路径直接堵死复用。\n\n设计动因在分层：TCP 只承诺有序、可靠、不重复，把切分消息的责任留给应用，换来任何协议都能自定义帧格式，代价是每个协议自带解析器，而且解析器必须能处理任意切分点。这解释了为什么解析器必须是增量的：收到 200 字节时头部可能还没结束，收到 4000 字节时可能两个响应连在一起。\n\n失效边界有三处。按 Content-Length 读却拿到分块编码，块长度行会被当成正文混入；对没有主体的响应（HEAD、204、304）仍按长度读取，会吞掉下一个响应；依赖连接关闭判断结束，既无法复用，也无法区分截断与正常结束。\n\n可验证结论：把同一个响应拆成两段先后 send，用 recv(16) 逐段读取并交给增量解析器，结果与一次读完完全一致；把 recv 的缓冲区设得比报文更长，一次调用就能拿到两个响应，说明读操作与报文不是一一对应。",
      "source": null,
      "pitfalls": [
        "把一次 recv 的返回值当成完整响应交给 json 解析，头部与主体分两次到达时主体是空的，报错位置离真正原因很远",
        "没给套接字设超时，对端半开连接后 recv 一直阻塞，工作线程被逐个占满，表现为整个服务无响应",
        "对 HEAD 或 304 响应仍按 Content-Length 读取主体，把下一个响应当成主体吞掉，后续解析全部错位"
      ]
    },
    "objective": [
      {
        "id": "05-04-01-o1",
        "q": "关于 TCP 套接字与 HTTP 报文的关系，下列说法正确的是？",
        "options": [
          "TCP 只保证字节有序到达，报文边界由 HTTP 用头部与长度字段自行划出",
          "TCP 每调用一次 send 就对应接收端一次 recv，消息边界天然保留",
          "HTTP 的报文边界由 TCP 序号字段标记，解析时无需读取头部",
          "套接字以字符串为单位读写，编码转换在传输层完成"
        ],
        "answer": 0,
        "explain": "B 把 TCP 当成保留消息边界的消息队列，实际流式传输会合并或切分多次 send；C 把序号当成协议分隔符，序号只用于排序与重传；D 混淆了文本层与传输层，套接字只搬运字节。A 才对：边界是应用层协议定义的。",
        "tag": "concept"
      },
      {
        "id": "05-04-01-o2",
        "q": "客户端读取响应时，为什么必须循环累积字节而不能只调用一次 recv？",
        "options": [
          "因为 recv 每次最多返回一个字节，逐字节读取是协议要求",
          "因为内核只返回当前已到达的数据量，报文可能被拆成多段到达",
          "因为 recv 会丢弃第一次调用的结果，第二次才返回有效数据",
          "因为 TCP 会重传，只有最后一次收到的数据才可信"
        ],
        "answer": 1,
        "explain": "A 把 recv 的返回上限说成一个字节，实际可以返回缓冲区里任意多字节；C 编造了丢弃首次结果的规则，每次 recv 都返回新数据；D 误解了重传，重传由 TCP 内部完成且对应用透明。B 才对：返回长度取决于数据到达情况。",
        "tag": "principle"
      },
      {
        "id": "05-04-01-o3",
        "q": "客户端只调用一次 recv(65536) 就把返回值当成完整响应交给 json 解析，最可能的结果是什么？",
        "options": [
          "一定成功，因为 65536 足够容纳任何单个 HTTP 响应",
          "一定抛 ConnectionResetError，因为报文没发完就开始读取",
          "可能只拿到状态行与头部，主体为空，解析时报语法错误",
          "recv 会自动阻塞到报文结束，所以返回值总是完整的"
        ],
        "answer": 2,
        "explain": "A 把缓冲区大小当成协议边界，响应体大小不受 65536 约束；B 编造了读取过早导致复位的因果，未读完不会触发复位；D 误解了阻塞语义，阻塞只等到有数据可读，不等报文结束。C 才对：头部与主体分两次到达时首次 recv 只能拿到前者。",
        "tag": "pitfall"
      },
      {
        "id": "05-04-01-o4",
        "q": "执行 s = socket.socket()、s.settimeout(0.2)、print(s.gettimeout()) 之后，屏幕上打印出的值是什么？",
        "options": [
          "None，因为创建套接字时没有设置超时",
          "0，整数形式的超时秒数",
          "'0.2'，字符串形式的超时值",
          "0.2，浮点秒数"
        ],
        "answer": 3,
        "explain": "A 是刚创建、从未调用 settimeout 时的返回值；B 把返回类型当成 int，实际保留浮点；C 把返回当成字符串，gettimeout 返回的是数值。D 才对：设置 0.2 秒后读回同一个浮点值。",
        "tag": "practice"
      },
      {
        "id": "05-04-01-o5",
        "q": "只需向内部服务发一次 GET 并解析返回的 JSON，不涉及重定向与代理，最合适的做法是？",
        "options": [
          "用 http.client 建一次连接，显式设置超时，读完响应后关闭",
          "用 socket 手工拼接请求行与头部，自己实现分块解码",
          "用 urllib.request.urlopen，直接依赖它的默认超时与重定向策略",
          "用 subprocess 调用 curl，把标准输出读回再解析"
        ],
        "answer": 0,
        "explain": "B 把协议解析全部揽到自己身上，分块与边界处理极易出错；C 依赖默认超时，标准库的默认等待不等于你的等待预算；D 引入外部进程，错误码与异常语义都变得间接。A 才对：一次请求用 http.client 抽象最少且能精确控制超时。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "05-04-01-s1",
        "task": "实现一个增量解析器，把任意切分的字节流还原成完整 HTTP 响应，同时支持 Content-Length 与分块编码，并用 socket 分片发送验证结果一致",
        "scaffold": "import socket\n\n\nclass ResponseSplitter:\n    def __init__(self):\n        self._buf = bytearray()\n\n    def feed(self, data):\n        # 追加进缓冲区，尽可能多地返回已经完整的 (head, body)\n        raise NotImplementedError\n\n    def _take_one(self):\n        # 找一个完整响应；不够就返回 None，且不得丢弃已缓冲的字节\n        raise NotImplementedError\n\n\ndef main():\n    raw = b'HTTP/1.1 200 OK\\r\\nContent-Length: 5\\r\\n\\r\\nhello'\n    splitter = ResponseSplitter()\n    print(splitter.feed(raw))\n\n\nif __name__ == '__main__':\n    main()\n",
        "solution": "'''把 TCP 字节流切成完整 HTTP 响应，支持 Content-Length 与 chunked 两种边界。'''\n\nimport socket\n\n\nclass ResponseSplitter:\n    '''增量喂入字节，吐出已经完整的 (head, body)。'''\n\n    def __init__(self):\n        self._buf = bytearray()\n\n    def feed(self, data):\n        self._buf.extend(data)\n        frames = []\n        while True:\n            frame = self._take_one()\n            if frame is None:\n                return frames\n            frames.append(frame)\n\n    def _take_one(self):\n        head_end = self._buf.find(b'\\r\\n\\r\\n')\n        if head_end \u003c 0:\n            return None\n        head = bytes(self._buf[:head_end])\n        body_start = head_end + 4\n        headers = {}\n        for line in head.split(b'\\r\\n')[1:]:\n            name, _, value = line.partition(b':')\n            headers[name.strip().lower()] = value.strip()\n        encoding = headers.get(b'transfer-encoding', b'').lower()\n        if encoding.endswith(b'chunked'):\n            body, consumed = self._read_chunked(body_start)\n            if body is None:\n                return None\n        else:\n            consumed = body_start + int(headers.get(b'content-length', b'0'))\n            if len(self._buf) \u003c consumed:\n                return None\n            body = bytes(self._buf[body_start:consumed])\n        del self._buf[:consumed]\n        return head, body\n\n    def _read_chunked(self, pos):\n        parts = []\n        while True:\n            line_end = self._buf.find(b'\\r\\n', pos)\n            if line_end \u003c 0:\n                return None, pos\n            size = int(bytes(self._buf[pos:line_end]).split(b';')[0] or b'0', 16)\n            pos = line_end + 2\n            if size == 0:\n                if self._buf[pos:pos + 2] != b'\\r\\n':\n                    return None, pos\n                return b''.join(parts), pos + 2\n            if len(self._buf) \u003c pos + size + 2:\n                return None, pos\n            parts.append(bytes(self._buf[pos:pos + size]))\n            pos += size + 2\n\n\nRESPONSES = (\n    b'HTTP/1.1 200 OK\\r\\nContent-Length: 5\\r\\n\\r\\nhello'\n    b'HTTP/1.1 200 OK\\r\\nTransfer-Encoding: chunked\\r\\n\\r\\n'\n    b'3\\r\\nabc\\r\\n2\\r\\nde\\r\\n0\\r\\n\\r\\n'\n)\n\n\ndef split_by_size(raw, size):\n    splitter = ResponseSplitter()\n    frames = []\n    for start in range(0, len(raw), size):\n        frames.extend(splitter.feed(raw[start:start + size]))\n    return frames\n\n\ndef main():\n    whole = split_by_size(RESPONSES, len(RESPONSES))\n    print('完整读取:', [body for _, body in whole])\n    for size in (1, 2, 3, 5, 7, 11):\n        assert split_by_size(RESPONSES, size) == whole, size\n\n    left, right = socket.socketpair()\n    left.settimeout(2.0)\n    right.sendall(RESPONSES[:14])\n    right.sendall(RESPONSES[14:])\n    right.close()\n    splitter = ResponseSplitter()\n    over_wire = []\n    while True:\n        chunk = left.recv(16)\n        if not chunk:\n            break\n        over_wire.extend(splitter.feed(chunk))\n    left.close()\n    print('套接字分片读取:', [body for _, body in over_wire])\n    assert over_wire == whole\n    print('OK')\n\n\nif __name__ == '__main__':\n    main()\n",
        "checks": [
          "能否在字节被切成 1 字节一片时解析出与一次性喂入完全相同的结果",
          "能否正确处理分块编码，包括长度为 0 的结束块",
          "能否在数据不足时保留已缓冲字节并返回空列表，而不是抛异常",
          "能否用 socket 分片发送证明解析结果与整段发送一致"
        ],
        "hints": [
          "先找连续两个换行定出头部结束位置，再按头部字段决定主体要读多少字节",
          "分块编码要循环：读一行十六进制长度，再按长度取数据，直到长度为零",
          "缓冲区用 bytearray，只有确认整段报文完整后才删除已消费的前缀"
        ]
      }
    ]
  },
  "05-04-02": {
    "concept": {
      "oneLine": "超时把无界等待切成有界失败，退避决定失败之后隔多久再试一次",
      "points": [
        "连接超时管握手阶段，读超时管连接建立后两次收到数据之间的最长空闲",
        "只有幂等请求才适合自动重试，写请求重发可能在下游留下多份副作用",
        "指数退避把重试间隔逐次拉长，随机抖动把同时失败的一批客户端打散",
        "重试要同时设次数上限与总时长预算，少一个都会让最坏耗时失控"
      ],
      "terms": [
        {
          "name": "连接超时",
          "def": "从发起连接到三次握手完成所允许的最长等待时间"
        },
        {
          "name": "读超时",
          "def": "连接建立后，两次收到数据之间允许的最长空闲时间"
        },
        {
          "name": "指数退避",
          "def": "第 n 次重试等待 base 乘以 factor 的 n 次方秒，让间隔随失败次数增长"
        },
        {
          "name": "抖动",
          "def": "在退避窗口内取随机值，把同时重试的客户端摊开到不同时刻"
        }
      ]
    },
    "principle": {
      "body": "超时不是协议字段，而是本地等待策略。阻塞套接字上的 connect 会把线程挂起，直到收到握手确认或内核判定失败；内核默认的重传策略会把这段等待拉到几十秒，调用方完全没有感知。settimeout 让这些阻塞调用改走带截止时间的等待，超时后抛出 socket.timeout，而它在现代 CPython 里就是 TimeoutError，属于 OSError 分支，所以捕获 OSError 也能接住它。连接超时与读超时对应两个不同阶段的等待，前者发生在握手，后者发生在连接建立之后；把两者合成一个值，会在握手慢时提前吃掉读阶段的时间预算。\n\n重试的动因是暂时性故障：链路抖动、后端滚动重启、连接被中间设备回收，这些失败在几百毫秒后往往自愈。代价是重试把一次调用放大成多次请求，放大倍数等于尝试次数。若下游已经过载，立刻重试等于往拥塞的队列里继续塞任务，形成正反馈，这就是重试风暴：一次局部超时被放大成整片超时。\n\n指数退避把等待序列写成 base、base 乘 factor、base 乘 factor 的平方，上限由 cap 截断，作用是让重试总量随时间衰减。只有退避还不够：所有客户端在同一时刻失败，就会在同一时刻按同一节奏重试，尖峰被完整保留。抖动在窗口内取随机值，把这一批请求摊平，full jitter 是直接取零到窗口之间的均匀随机数。\n\n失效边界有四处。第一，非幂等操作重试不安全，超时只说明没等到响应，服务端可能已经执行成功。第二，次数上限与总预算缺一不可，四次尝试乘三秒超时就已经十二秒。第三，多层重试会相乘，客户端与服务端各自重试三次等于九次。第四，退避只压制重试频率，不修复根因。\n\n可验证结论：给一个固定前两次失败、第三次成功的函数套上重试，记录每次尝试的时刻，间隔应落在逐次放大的窗口内且总和不超过预算；把预算调到小于下一轮窗口，函数应在抛出新异常前就中止，而不是把尝试次数跑满。",
      "source": null,
      "pitfalls": [
        "只设一个总超时，握手把时间吃光，读阶段一开始就已经超时，表现为莫名其妙的连接中断",
        "对下单这类非幂等写请求自动重试，超时后原请求其实已落库，最终产生重复订单",
        "重试次数固定、间隔为零，下游刚恢复就被瞬间打满，故障时间被自己拉长",
        "只在客户端设了次数上限却没算总时长，最坏耗时等于次数乘单次超时，越过上游的调用约束"
      ]
    },
    "objective": [
      {
        "id": "05-04-02-o1",
        "q": "关于连接超时与读超时的区别，下列说法正确的是？",
        "options": [
          "两者是同一次等待的两个名字，设置其中一个就能覆盖另一阶段",
          "连接超时覆盖握手阶段，读超时覆盖连接建立后等待数据的阶段",
          "连接超时只对 UDP 生效，读超时只对 TCP 生效",
          "读超时由服务端设置，连接超时由客户端设置"
        ],
        "answer": 1,
        "explain": "A 把两个阶段合并，握手慢与数据慢是完全不同的故障；C 把协议族与阶段错配，两个超时都与传输层协议无关；D 混淆了设置主体，两侧都可以各自设置本地等待上限。B 才对：一个管握手，一个管传输空闲。",
        "tag": "concept"
      },
      {
        "id": "05-04-02-o2",
        "q": "在退避间隔上叠加随机抖动，主要解决什么问题？",
        "options": [
          "缩短单次等待时间，让重试更快完成",
          "保证重试一定成功，因为随机量覆盖了所有失败模式",
          "打散大量客户端在同一时刻集中重试形成的尖峰",
          "把重试变成幂等操作，从而允许重发写请求"
        ],
        "answer": 2,
        "explain": "A 方向相反，抖动是加在窗口内的正值而不是压缩间隔；B 夸大了作用，抖动不改变下游是否恢复；D 混淆了两件事，幂等由业务与幂等键决定。C 才对：同时失败的客户端会被摊到不同时间点。",
        "tag": "principle"
      },
      {
        "id": "05-04-02-o3",
        "q": "一个下单接口在超时后自动重试三次，最严重的后果是什么？",
        "options": [
          "重试会让请求变成只读，下游拒绝写入",
          "重试一定失败，因为原请求已被服务端丢弃",
          "重试会把超时时间累加，导致客户端内存泄漏",
          "下游可能收到多次写请求，产生重复订单等副作用"
        ],
        "answer": 3,
        "explain": "A 与 B 都把超时的语义猜反了，超时不代表服务端没处理，原请求可能已经落库；C 把时间累加说成内存问题，两者没有因果。D 才对：非幂等写操作重发会真实产生多份副作用。",
        "tag": "pitfall"
      },
      {
        "id": "05-04-02-o4",
        "q": "执行 print(issubclass(socket.timeout, OSError)) 之后，屏幕上打印出的值是什么？",
        "options": [
          "True",
          "False",
          "抛出 TypeError",
          "随操作系统不同而变化"
        ],
        "answer": 0,
        "explain": "B 认为两者没有继承关系，实际 socket.timeout 就是 TimeoutError，属于 OSError 家族；C 把类对象当成非法参数，issubclass 正好接受两个类；D 高估了平台差异，异常层次由解释器定义。A 才对：捕获 OSError 同样能接住超时。",
        "tag": "practice"
      },
      {
        "id": "05-04-02-o5",
        "q": "调用第三方支付接口，单次超时 3 秒，最多尝试 4 次，要求总耗时不超过 10 秒，该怎么组织？",
        "options": [
          "固定间隔 1 秒重试 4 次，总耗时由单次超时自然限制",
          "不设总预算，只要单次超时够短就一定能按时返回",
          "把 4 次尝试并发发出，取最先返回的结果",
          "用指数退避加抖动，每次尝试后检查剩余预算，超预算即放弃"
        ],
        "answer": 3,
        "explain": "A 的最坏耗时接近 3 秒乘 4 再加间隔，直接越过 10 秒；B 忽略了最坏情况是叠加而不是单次；C 把重试改成了并发重复下单，副作用翻倍。D 才对：退避压低重试压力，预算检查给出硬上限。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "05-04-02-s1",
        "task": "实现带指数退避、随机抖动与总预算的重试函数：只对指定异常重试，次数与总时长双重上限，并用可注入时钟验证退避序列不越过各自窗口",
        "scaffold": "class BudgetExceeded(Exception):\n    pass\n\n\ndef call_with_retry(fn, *, attempts=4, budget=1.0, base=0.05,\n                    factor=2.0, cap=0.4, retry_on=(TimeoutError,),\n                    sleep=None, clock=None, rng=None):\n    # 返回 (第几次成功, 返回值)；次数耗尽时抛出最后一个异常\n    raise NotImplementedError\n\n\ndef main():\n    state = {'left': 2}\n\n    def flaky():\n        if state['left'] > 0:\n            state['left'] -= 1\n            raise TimeoutError('boom')\n        return 'ok'\n\n    print(call_with_retry(flaky, sleep=lambda seconds: None))\n\n\nif __name__ == '__main__':\n    main()\n",
        "solution": "'''指数退避 + full jitter + 总预算的重试封装。'''\n\nimport random\n\n\nclass BudgetExceeded(Exception):\n    '''剩余预算不足以再等一轮退避。'''\n\n\nclass Clock:\n    '''可注入的时钟，让退避间隔与预算计算可复现。'''\n\n    def __init__(self):\n        self.now = 0.0\n\n    def __call__(self):\n        return self.now\n\n    def sleep(self, seconds):\n        self.now += seconds\n\n\ndef call_with_retry(fn, *, attempts=4, budget=1.0, base=0.05, factor=2.0,\n                    cap=0.4, retry_on=(TimeoutError,),\n                    sleep=None, clock=None, rng=None):\n    clock = clock or Clock()\n    sleep = sleep or clock.sleep\n    rng = rng if rng is not None else random.Random(20250401)\n    started = clock()\n    last_error = None\n    for attempt in range(1, attempts + 1):\n        try:\n            return attempt, fn()\n        except retry_on as exc:\n            last_error = exc\n        if attempt == attempts:\n            break\n        window = min(cap, base * factor ** (attempt - 1))\n        delay = rng.uniform(0.0, window)\n        remaining = budget - (clock() - started)\n        if remaining \u003c= delay:\n            raise BudgetExceeded(\n                f'第 {attempt} 次失败后剩余预算 {remaining:.3f}s，'\n                f'不足一轮退避 {delay:.3f}s'\n            ) from last_error\n        sleep(delay)\n    raise last_error\n\n\ndef build_flaky(fail_times, message='握手超时'):\n    state = {'left': fail_times}\n\n    def inner():\n        if state['left'] > 0:\n            state['left'] -= 1\n            raise TimeoutError(message)\n        return 'ok'\n\n    return inner\n\n\ndef main():\n    clock = Clock()\n    attempts, value = call_with_retry(\n        build_flaky(2), attempts=4, budget=1.0, base=0.02,\n        clock=clock, rng=random.Random(7),\n    )\n    print(f'第 {attempts} 次调用成功，返回值 {value}，累计等待 {clock.now:.4f}s')\n    assert attempts == 3\n\n    def always_timeout():\n        raise TimeoutError('读超时')\n\n    tight = Clock()\n    try:\n        call_with_retry(always_timeout, attempts=6, budget=0.05, base=0.03,\n                        clock=tight, rng=random.Random(7))\n    except BudgetExceeded as exc:\n        print('预算截断:', exc)\n        assert tight.now \u003c= 0.05\n    else:\n        raise AssertionError('预算耗尽时必须中止，不能把尝试次数跑满')\n\n    gaps = []\n    slow = Clock()\n\n    def record(seconds):\n        gaps.append(round(seconds, 4))\n        slow.now += seconds\n\n    try:\n        call_with_retry(build_flaky(99), attempts=4, budget=10.0, base=0.1,\n                        cap=0.5, clock=slow, sleep=record, rng=random.Random(3))\n    except TimeoutError:\n        pass\n    windows = [0.1, 0.2, 0.4]\n    print('退避序列:', gaps, '窗口上限:', windows)\n    assert len(gaps) == 3\n    assert all(g \u003c= w for g, w in zip(gaps, windows))\n    print('OK')\n\n\nif __name__ == '__main__':\n    main()\n",
        "checks": [
          "能否让前两次超时的函数在第三次成功，并返回尝试序号",
          "能否在剩余预算小于下一轮退避窗口时立即中止，而不是跑满次数",
          "能否让每次等待值都落在自己的窗口上限之内",
          "能否只对 retry_on 里列出的异常重试，其它异常直接向上抛"
        ],
        "hints": [
          "先算窗口：取 cap 与 base 乘 factor 的 n 次方中较小者，再在零到窗口之间取随机数",
          "用注入的 clock 计算已经花掉的时间，剩余预算不足一轮就抛预算异常",
          "把 sleep 与 clock 都做成参数，测试时换成假实现才能断言时间序列"
        ]
      }
    ]
  },
  "05-04-03": {
    "concept": {
      "oneLine": "连接池把一次次昂贵的握手摊成多次请求，池的上限同时就是并发上限",
      "points": [
        "新建 HTTPS 连接要付 TCP 握手加 TLS 协商的往返，成本往往超过请求本身的处理时间",
        "keep-alive 让一条连接顺序承载多个请求，前提是每个响应都能被明确切分",
        "池把借出与归还配成租约，上限固定时超出容量的请求只能排队等待",
        "空闲连接可能已被对端或中间设备关闭，借出前需要空闲超时淘汰或探活"
      ],
      "terms": [
        {
          "name": "连接复用",
          "def": "在同一条 TCP 连接上依次发送多个请求，省掉重复的握手与协商"
        },
        {
          "name": "连接池",
          "def": "维护一组空闲连接并按租约借出归还的容器，容量即并发上限"
        },
        {
          "name": "空闲超时",
          "def": "连接闲置超过阈值就关闭淘汰，避免借出一条已被对端关闭的连接"
        },
        {
          "name": "队头阻塞",
          "def": "同一连接上后一个请求必须等前一个响应完成才能发出"
        }
      ]
    },
    "principle": {
      "body": "建立一条 HTTPS 连接的成本分两段：TCP 三次握手一个往返，TLS 1.2 的握手还需要两个往返，TLS 1.3 可以压到一个，会话复用时更少。如果请求本身的处理只有几十毫秒，建链成本会占到总延迟的一半以上。复用的收益就是把这段固定成本摊到后续请求上，同时减少本地临时端口占用：每个连接占一个端口，短时间大量新建会让端口停留在回收等待状态，端口池被吃干之后新的连接直接失败。\n\n池的实现是空闲列表加一个计数信号量。acquire 先尝试拿信号量，拿到后从空闲列表取出一条连接，取不到就新建；release 把连接连同归还时刻放回列表并释放信号量。上限 maxsize 决定了同时在途的连接数，因此它同时是客户端的并发闸门：请求数超过上限时，多出来的调用阻塞在 acquire 上排队，而不是继续向服务端加压。\n\n代价是状态管理。连接是有生命周期的外部资源，可能在池里闲置时被服务端按 keep-alive 超时关掉，也可能被 NAT 或负载均衡静默回收，本端完全收不到通知。所以池必须配两件事：空闲超时淘汰，超过阈值不再借出而是关闭重建；借出后的失效重试，第一次写入就失败时换一条连接再试一次。少了这两件，池会稳定地把死连接分发给调用方。\n\n失效边界：HTTP/1.1 一条连接同一时刻只有一个在途请求，池上限就是并发上限，请求会排队；HTTP/2 的多路复用打破这条限制，一条连接可以并行多个流，但流数量受服务端设置里的上限约束。另有一条硬约束：借出的连接必须在异常路径上也归还，否则信号量只减不加，池很快耗尽。\n\n可验证结论：用本地服务端统计 accept 次数，池上限设 4、发 20 个请求，accept 次数应接近 4 而不是 20；把空闲超时设得比服务端 keep-alive 短，借出时淘汰的连接数应大于零，而不是把死连接交给调用方。",
      "source": null,
      "pitfalls": [
        "每次请求都新建 Session 或连接，握手成本与端口占用都按请求数翻倍，压测时先崩在端口上",
        "异常路径没把连接还回池里，信号量只减不加，几次失败之后所有请求永久阻塞在 acquire",
        "把池上限当成纯性能旋钮无限调大，超过下游承载能力后只是把排队转移到服务端",
        "空闲连接放太久不淘汰，服务端已经关闭，借出后第一次写入才拿到空响应"
      ]
    },
    "objective": [
      {
        "id": "05-04-03-o1",
        "q": "把 HTTP/1.1 客户端的连接池上限从 8 调到 64，最直接的影响是什么？",
        "options": [
          "单条连接上可以并行发送 64 个请求",
          "请求延迟按比例下降为原来的八分之一",
          "同时在途连接数上限提高，下游压力与端口占用同步上升",
          "连接复用不再需要 keep-alive 头部协商"
        ],
        "answer": 2,
        "explain": "A 把池并发误当成连接内并发，HTTP/1.1 一条连接同一时刻只有一个在途请求；B 假设延迟只由并发决定，实际还受下游处理能力限制；D 混淆了协商字段与池配置，keep-alive 仍由头部决定。C 才对：上限是并发闸门，调高就把压力推给下游。",
        "tag": "concept"
      },
      {
        "id": "05-04-03-o2",
        "q": "为什么 HTTP 客户端要复用连接而不是每个请求新建一条？",
        "options": [
          "复用能跳过 TLS 证书校验，减少验证次数",
          "握手与协商的往返次数远多于请求本身，复用能摊薄这部分固定开销",
          "复用让请求自动变成幂等，重试因此变得安全",
          "复用能突破服务端设置的并发连接上限"
        ],
        "answer": 1,
        "explain": "A 把安全校验当成可省的步骤，复用并不跳过验证；C 混淆了连接复用与幂等语义，重发写请求仍可能重复；D 方向相反，复用是在减少连接数而不是绕过限制。B 才对：省掉的是 TCP 与 TLS 的建链成本。",
        "tag": "principle"
      },
      {
        "id": "05-04-03-o3",
        "q": "池里的连接已空闲 90 秒，而服务端 keep-alive 只保留 60 秒，此时借出这条连接会怎样？",
        "options": [
          "服务端可能已经关闭它，首次读写拿不到数据或直接收到连接复位",
          "池会自动重建连接，借出方完全察觉不到",
          "连接仍然有效，keep-alive 时长只影响服务端内存占用",
          "请求会一直排队，直到服务端重新接受连接为止"
        ],
        "answer": 0,
        "explain": "B 假设池必然探活，没有空闲超时与探活配置时它无从知道对端已关闭；C 把服务端超时当成只影响内存，实际它会让连接被关闭；D 说成排队，实际拿到的是死连接的失败。A 才对：空闲超过对端阈值就会踩到半死连接。",
        "tag": "pitfall"
      },
      {
        "id": "05-04-03-o4",
        "q": "对一个 LifoQueue 实例依次 put('c1')、put('c2')，随后 print(q.get(), q.get()) 输出什么？",
        "options": [
          "c1 c2",
          "(c2, c1)",
          "抛出 Empty 异常",
          "c2 c1"
        ],
        "answer": 3,
        "explain": "A 把 LifoQueue 当成先进先出队列，后进先出才是它的语义；B 说成元组形式，print 会把两个参数按空格连接；C 高估了消耗，两次 get 正好取完两个元素。D 才对：栈式池先取最后放入的连接。",
        "tag": "practice"
      },
      {
        "id": "05-04-03-o5",
        "q": "一个服务每秒处理 2000 个短请求，全部指向同一台内网服务，客户端该选什么连接策略？",
        "options": [
          "每个请求新建连接，用线程数把并发撑起来",
          "共享连接池并设合理上限与空闲超时，让请求复用少量长连接",
          "把池上限设成 2000，保证每个请求都独占一条连接",
          "关闭 keep-alive，避免连接状态带来的不确定性"
        ],
        "answer": 1,
        "explain": "A 让每个请求都付一次握手成本，延迟与端口同时吃紧；C 把上限调到请求速率量级，等于放弃复用并压垮下游；D 与复用目标相反，关闭后无法摊薄建链开销。B 才对：少量长连接配合理上限最省资源。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "05-04-03-s1",
        "task": "实现一个有容量上限与空闲超时的连接池，统计新建、复用、淘汰次数，并用多线程任务证明峰值在途数不超过上限",
        "scaffold": "import threading\n\n\nclass FakeConnection:\n    def __init__(self):\n        self.closed = False\n\n    def close(self):\n        self.closed = True\n\n\nclass ConnectionPool:\n    def __init__(self, maxsize=4, idle_timeout=30.0):\n        self._slots = threading.Semaphore(maxsize)\n        self._idle = []\n        self.created = 0\n        self.reused = 0\n        self.discarded = 0\n\n    def acquire(self, timeout=5.0):\n        # 优先复用未超时的空闲连接，否则新建\n        raise NotImplementedError\n\n    def release(self, conn):\n        # 归还连接并把槽位还回信号量\n        raise NotImplementedError\n\n\ndef main():\n    pool = ConnectionPool()\n    print(pool.acquire())\n\n\nif __name__ == '__main__':\n    main()\n",
        "solution": "'''有上限、带空闲超时的连接池，用计数验证复用与并发闸门。'''\n\nimport threading\nimport time\nfrom concurrent.futures import ThreadPoolExecutor\n\n\nclass FakeConnection:\n    '''替身连接，只记录编号与状态，避免依赖真实网络。'''\n\n    _counter = 0\n    _lock = threading.Lock()\n\n    def __init__(self):\n        with FakeConnection._lock:\n            FakeConnection._counter += 1\n            self.cid = FakeConnection._counter\n        self.closed = False\n\n    def close(self):\n        self.closed = True\n\n\nclass FakeClock:\n    def __init__(self):\n        self.now = 0.0\n\n    def __call__(self):\n        return self.now\n\n\nclass ConnectionPool:\n    def __init__(self, maxsize=4, idle_timeout=30.0,\n                 factory=FakeConnection, clock=time.monotonic):\n        self._maxsize = maxsize\n        self._idle_timeout = idle_timeout\n        self._factory = factory\n        self._clock = clock\n        self._lock = threading.Lock()\n        self._idle = []\n        self._slots = threading.Semaphore(maxsize)\n        self.created = 0\n        self.reused = 0\n        self.discarded = 0\n        self.in_use = 0\n        self.peak_in_use = 0\n\n    def acquire(self, timeout=5.0):\n        if not self._slots.acquire(timeout=timeout):\n            raise TimeoutError('连接池已耗尽，等待超时')\n        with self._lock:\n            conn = None\n            while self._idle:\n                candidate, returned_at = self._idle.pop()\n                if self._clock() - returned_at \u003c= self._idle_timeout:\n                    conn = candidate\n                    break\n                candidate.close()\n                self.discarded += 1\n            if conn is None:\n                conn = self._factory()\n                self.created += 1\n            else:\n                self.reused += 1\n            self.in_use += 1\n            self.peak_in_use = max(self.peak_in_use, self.in_use)\n        return conn\n\n    def release(self, conn):\n        with self._lock:\n            self.in_use -= 1\n            if conn.closed:\n                self.discarded += 1\n            else:\n                self._idle.append((conn, self._clock()))\n        self._slots.release()\n\n    def close_all(self):\n        with self._lock:\n            for conn, _ in self._idle:\n                conn.close()\n            self._idle.clear()\n\n\ndef main():\n    pool = ConnectionPool(maxsize=4)\n\n    def job(_):\n        conn = pool.acquire()\n        try:\n            time.sleep(0.01)\n            return conn.cid\n        finally:\n            pool.release(conn)\n\n    with ThreadPoolExecutor(max_workers=20) as executor:\n        used = list(executor.map(job, range(20)))\n    print(f'20 个任务复用 {len(set(used))} 条连接，新建 {pool.created} 条，'\n          f'重复借用 {pool.reused} 次，峰值在途 {pool.peak_in_use}')\n    assert pool.created \u003c= 4\n    assert pool.peak_in_use \u003c= 4\n\n    clock = FakeClock()\n    pool2 = ConnectionPool(maxsize=2, idle_timeout=1.0, clock=clock)\n    first = pool2.acquire()\n    pool2.release(first)\n    clock.now += 5.0\n    second = pool2.acquire()\n    print(f'空闲 5 秒后借到新连接: {second.cid != first.cid}，'\n          f'丢弃 {pool2.discarded} 条')\n    assert second is not first and first.closed\n    pool2.release(second)\n    pool2.close_all()\n    pool.close_all()\n    print('OK')\n\n\nif __name__ == '__main__':\n    main()\n",
        "checks": [
          "能否让 20 个任务只用到不超过上限条数的连接，峰值在途数不超过 maxsize",
          "能否在空闲时间超过阈值后丢弃旧连接并新建，丢弃计数大于零",
          "能否保证 release 在异常路径上也被调用，信号量不会泄漏",
          "能否在池被占满时按超时返回明确错误，而不是无限等待"
        ],
        "hints": [
          "信号量负责并发闸门，空闲列表负责复用，两者职责分开",
          "取空闲连接时比较归还时刻与当前时间，超过阈值就 close 并计一次淘汰",
          "借出与归还都要在锁内改计数，否则统计值会在并发下失真"
        ]
      }
    ]
  },
  "05-04-04": {
    "concept": {
      "oneLine": "struct 用格式串把值映射成定长字节，字节序必须由你在格式串里写死",
      "points": [
        "首字符 \u003c > ! = 决定字节序与是否对齐，不写时按本机序，跨机器就不可靠",
        "类型码决定字段宽度，B H I Q 分别占 1 2 4 8 字节，大小写区分有无符号",
        "struct 不解码字符串也不处理变长字段，长度前缀要自己写进协议里",
        "unpack 要求缓冲区长度正好等于算出的总长，从流里解包必须先按长度切"
      ],
      "terms": [
        {
          "name": "格式串",
          "def": "由字节序字符与类型码组成的模板，决定字段顺序、宽度与解释方式"
        },
        {
          "name": "网络字节序",
          "def": "大端序，最高有效字节在前，用感叹号或大于号显式指定"
        },
        {
          "name": "紧凑模式",
          "def": "以尖括号、大于号、感叹号开头时 struct 不插入对齐填充的打包方式"
        },
        {
          "name": "长度前缀",
          "def": "在变长数据前写入其字节数，接收方据此切出边界"
        }
      ]
    },
    "principle": {
      "body": "pack 的执行顺序是确定的：先按格式串算出总长度，再逐字段把 Python 值写进一块连续缓冲，整型按类型码截取宽度，浮点按 IEEE754 写入，字节串按固定宽度拷贝。类型码决定宽度，B 是一个字节、H 是两个、I 是四个、Q 是八个，小写版本表示有符号。写超范围的值不会被截断，而是在打包阶段抛出 struct.error，这个检查发生在编码侧，比解包出来发现数值错位要早得多。\n\n首字符决定字节序和对齐，这是最容易忽略的一格。@ 是本机序加原生对齐，也是不写首字符时的默认值；= 用本机序但强制标准宽度、不加填充；\u003c 是小端，> 是大端，感叹号是网络序也就是大端。设计动因是二进制协议要求字节布局绝对确定，而 C 结构体的对齐规则依 ABI 而变，同一个声明在不同平台上长度可能不同；紧凑模式去掉填充，让协议头在两端长度一致。代价是紧凑模式不替你处理边界，任何变长字段都要自己加长度前缀。\n\n失效边界集中在三处。第一，格式串漏写字节序，本机自测通过，换到大端或不同架构的机器上多字节字段全部错位。第二，解包要求输入长度恰好等于算出的总长，从流里解包却直接传入剩余缓冲区，多一个字节就整段失败，所以必须先按长度切出定长片段再解包。第三，s 字段是定长字节串，超长会被静默截断而不是报错，变长文本必须自己编码并加前缀。\n\n可验证结论：用小于号打包整数 1 得到 01 00 00 00，用大于号打包同一个 1 得到 00 00 00 01，长度相同内容相反；calcsize 在紧凑模式下对 BIB 算出 6，在原生模式下算出 9，多出的三字节就是对齐填充；用感叹号打包五十亿会直接抛 struct.error，而不是悄悄截断。",
      "source": null,
      "pitfalls": [
        "格式串漏写字节序符号，本机自测一切正常，换到异构机器上字段整体错位，排查时先怀疑数据源",
        "用四字节无符号类型打包超出范围的数值，pack 直接抛错，而不是自动升级为八字节",
        "从流里解包前不按算出的总长切出定长片段，缓冲区多几个字节就整段解包失败",
        "把变长文本塞进固定宽度的 s 字段，超长部分被静默截断，接收方拿到半截字符串"
      ]
    },
    "objective": [
      {
        "id": "05-04-04-o1",
        "q": "关于 struct 格式串开头的 \u003c 与 >，下列说法正确的是？",
        "options": [
          "两者只影响字段宽度，不影响字节排列顺序",
          "两者字段宽度相同，只决定多字节字段的字节排列顺序",
          "两者都会插入内存对齐填充，结果比不加符号时更长",
          "两者可以省略，struct 会按目标机器的字节序自动选择"
        ],
        "answer": 1,
        "explain": "A 把宽度与顺序对调，宽度由类型码决定；C 把对齐规则安到这两个符号上，它们恰好是不加填充的紧凑模式；D 忽略了默认的本机序在跨机器时不可靠。B 才对：宽度一致，差别只在字节排列顺序。",
        "tag": "concept"
      },
      {
        "id": "05-04-04-o2",
        "q": "为什么跨机器传输的二进制协议要在格式串里显式写感叹号或大于号？",
        "options": [
          "因为小端机器无法表示大端数值",
          "因为显式字节序能让 struct 自动处理变长字段",
          "因为不写字节序时 struct 会拒绝打包多字节字段",
          "因为不同 CPU 的字节序不同，不写死会让同一串字节被解释成不同数值"
        ],
        "answer": 3,
        "explain": "A 把表示能力与排列顺序混为一谈，任何机器都能算出同一数值的不同排列；B 给 struct 加了它没有的能力，变长字段始终要自己加长度前缀；C 编造了拒绝打包的规则，默认走本机序照常打包。D 才对：字节序是约定，不是能力。",
        "tag": "principle"
      },
      {
        "id": "05-04-04-o3",
        "q": "用格式串 \u003cI 打包值 5000000000，会发生什么？",
        "options": [
          "自动升级为八字节，打包成功",
          "截断到低 32 位，打包成功但数值失真",
          "抛出 struct.error，因为该值超出无符号四字节的表示范围",
          "打包成功，但解包时会得到负数"
        ],
        "answer": 2,
        "explain": "A 把 struct 当成会自动选宽的编码器，宽度完全由类型码决定；B 与 D 都假设发生静默截断，实际它在打包阶段就检查范围并报错。C 才对：该值超过 2 的 32 次方减一，必须换成八字节类型码。",
        "tag": "pitfall"
      },
      {
        "id": "05-04-04-o4",
        "q": "执行 import struct 后 print(struct.calcsize('\u003cBIB'))，屏幕上打印出什么？",
        "options": [
          "输出 6",
          "输出 9",
          "输出 12",
          "输出 4"
        ],
        "answer": 0,
        "explain": "B 是按原生对齐算出的长度，第一个字符之后补了三个字节，属于默认的 @ 模式；C 与 D 都没有对应任何字段组合，三个字段合计一加四加一。A 才对：紧凑模式不补填充，长度就是 6。",
        "tag": "practice"
      },
      {
        "id": "05-04-04-o5",
        "q": "给自定义 TCP 协议设计消息头，含版本、类型、负载长度与时间戳，哪种做法最合适？",
        "options": [
          "用三个整型的原生模式打包，让两端各按本机字节序处理",
          "用紧凑大端格式串打包，并按算出的头长与长度前缀切流",
          "用 json 序列化消息头，省去格式串的维护",
          "用 pickle 打包消息头，字段增减时不必改代码"
        ],
        "answer": 1,
        "explain": "A 让两端各按本机字节序解释，异构部署时数值全错；C 把定长头换成变长文本，解析器要重新找边界；D 把可执行格式塞进协议头，既不可跨语言也不安全。B 才对：紧凑大端加长度校验是二进制头的通行做法。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "05-04-04-s1",
        "task": "定义含 magic、版本、类型、负载长度与时间戳的定长头，实现打包与增量解帧，并验证按 5 字节切片喂入时解出的帧与整段喂入一致",
        "scaffold": "import struct\n\nMAGIC = b'PYT1'\nHEADER = struct.Struct('!4sBBHI')\n\n\ndef pack_frame(msg_type, timestamp, payload=b''):\n    # 头部加负载，负载长度写进头里\n    raise NotImplementedError\n\n\nclass FrameDecoder:\n    def __init__(self):\n        self._buf = bytearray()\n\n    def feed(self, data):\n        # 凑够一个头就解，负载不够就只返回已经完整的帧\n        raise NotImplementedError\n\n\ndef main():\n    wire = pack_frame(1, 1700000000, b'hello')\n    print(FrameDecoder().feed(wire))\n\n\nif __name__ == '__main__':\n    main()\n",
        "solution": "'''自定义二进制帧：显式大端格式串、长度前缀、增量解帧。'''\n\nimport struct\n\nMAGIC = b'PYT1'\nHEADER = struct.Struct('!4sBBHI')  # magic, version, type, payload 长度, 时间戳\n\n\ndef pack_frame(msg_type, timestamp, payload=b''):\n    return HEADER.pack(MAGIC, 1, msg_type, len(payload), timestamp) + payload\n\n\nclass FrameDecoder:\n    '''按头长与长度前缀把字节流切成完整帧。'''\n\n    def __init__(self):\n        self._buf = bytearray()\n\n    def feed(self, data):\n        self._buf.extend(data)\n        frames = []\n        while len(self._buf) >= HEADER.size:\n            magic, version, msg_type, length, timestamp = HEADER.unpack_from(\n                self._buf, 0\n            )\n            if magic != MAGIC:\n                raise ValueError(f'magic 不匹配: {magic!r}')\n            total = HEADER.size + length\n            if len(self._buf) \u003c total:\n                break\n            payload = bytes(self._buf[HEADER.size:total])\n            del self._buf[:total]\n            frames.append((version, msg_type, timestamp, payload))\n        return frames\n\n\ndef main():\n    wire = b''.join([\n        pack_frame(1, 1_700_000_000, b'hello'),\n        pack_frame(2, 1_700_000_001, b''),\n        pack_frame(3, 1_700_000_002, b'\\x00\\xff'),\n    ])\n    print('头长', HEADER.size, '总字节', len(wire))\n\n    decoder = FrameDecoder()\n    out = []\n    for start in range(0, len(wire), 5):\n        out.extend(decoder.feed(wire[start:start + 5]))\n    print('解出帧:', out)\n    assert len(out) == 3\n    assert out[0][3] == b'hello' and out[1][3] == b''\n\n    print('小端打包', struct.pack('\u003cI', 1), '大端打包', struct.pack('>I', 1))\n    assert struct.pack('\u003cI', 1) != struct.pack('>I', 1)\n    assert struct.calcsize('\u003cBIB') == 6 and struct.calcsize('@BIB') == 9\n\n    try:\n        struct.pack('!I', 5_000_000_000)\n    except struct.error as exc:\n        print('越界报错:', exc)\n    else:\n        raise AssertionError('超出四字节范围必须报错')\n\n    try:\n        FrameDecoder().feed(b'XXXX' + bytes(8))\n    except ValueError as exc:\n        print('协议头校验:', exc)\n    else:\n        raise AssertionError('magic 不对必须拒绝')\n\n    print('OK')\n\n\nif __name__ == '__main__':\n    main()\n",
        "checks": [
          "能否在按 5 字节切片喂入时解出与整段喂入完全相同的帧列表",
          "能否在 magic 不匹配时抛出异常而不是继续解析",
          "能否在负载长度超出剩余字节时保留缓冲区、不产生半截帧",
          "能否解释小端与大端打包同一个整数为何长度相同内容相反"
        ],
        "hints": [
          "先用 calcsize 得到头长，再用 unpack_from 从缓冲区起点读头，长度够才继续",
          "总长度等于头长加负载长度，不够就跳出循环，不要删除缓冲区",
          "负载用 bytes 切片取出，注意字节串字段是定长拷贝，不负责编码"
        ]
      }
    ]
  },
  "05-04-05": {
    "concept": {
      "oneLine": "序列化格式在可读、体积与安全三条轴上各有取舍，没有一种三样全占",
      "points": [
        "json 只认对象、数组、字符串、数字、布尔与 null，二进制与时间要自己编码",
        "pickle 存的是重建对象的指令序列，反序列化会按流里的指示导入模块并调用",
        "msgpack 与 protobuf 更紧凑，代价是协议定义、schema 演进与跨语言一致性",
        "选型先问数据来源是否可信，再问是否需要人读、跨语言、字段可持续增加"
      ],
      "terms": [
        {
          "name": "序列化",
          "def": "把内存中的对象转成可存储或可传输的字节序列的过程"
        },
        {
          "name": "反序列化",
          "def": "把字节序列还原成对象，必要时会执行构造逻辑"
        },
        {
          "name": "schema 演进",
          "def": "字段增删改之后新旧版本仍能互相解析的兼容能力"
        },
        {
          "name": "pickle 操作码",
          "def": "pickle 流里描述如何重建对象的指令，反序列化时被逐条执行"
        }
      ]
    },
    "principle": {
      "body": "json 的编码是一次对象树遍历：dict 变对象、list 变数组、字符串变带引号的文本、整数与浮点变数字、三个单例变对应字面量，遇到别的类型就调用 default 钩子，钩子也不认就抛 TypeError。解码走递归下降，键一律变成字符串，数字按字面形态解析成整数或浮点。这套映射刻意只覆盖最小公分母，所以能跨语言，代价是类型信息丢失：bytes 装不下、datetime 装不下、set 装不下，浮点的无穷与 NaN 默认写成 Infinity 与 NaN，严格的解析器读不了。\n\npickle 走的是完全不同的路线。它的字节流是一串操作码，反序列化时被按顺序求值：有的操作码指定要导入的模块与属性名，有的用前面的参数去调用它，有的往对象上补状态。也就是说，pickle 流能表达“导入这个模块、取这个可调用对象、用这些参数调用它”，而执行这些操作就是反序列化的定义本身。这不是实现缺陷，而是设计目标决定的：pickle 要能原样还原任意对象图，包括类实例、共享引用与循环引用，就必须能引用类并调用构造函数。结论很硬：pickle 只能用于自己产生、自己消费的数据。\n\n紧凑二进制格式（msgpack、protobuf 这类）用类型标记或字段编号替代重复的键名，体积能压到 json 的几分之一，代价是需要提前定义结构，且字段编号一旦发布就不能随意改。schema 演进靠“未知字段可跳过”这条规则实现前后兼容。\n\n失效边界：json 遇到不可序列化类型显式报错；pickle 跨 Python 大版本不保证兼容，也读不了别的语言；紧凑格式在没有 schema 时无法自描述。安全边界只有一条且不可绕过：不可信输入只走 json 这类纯数据格式，绝不进 pickle。\n\n可验证结论：用 pickle 打包一份数据，字节流里能看到模块名与可调用对象名，说明它是指令而不是数据；json.dumps 一个含 bytes 的字典直接抛 TypeError；把同一结构分别用两种格式打包，pickle 往往更短，但只有 json 能被别的语言读。",
      "source": null,
      "pitfalls": [
        "把 pickle 用在网络入口或上传文件上，攻击者构造的操作码能在反序列化阶段执行任意调用",
        "json.dumps 碰到 bytes 或 datetime 报错，就用 str() 兜底，类型信息在往返中彻底丢失",
        "用 pickle 当跨版本或跨语言的存储格式，升级解释器之后旧数据读不出来",
        "跨语言时依赖 json 对象的键顺序做业务判断，不同实现的输出顺序并不一致"
      ]
    },
    "objective": [
      {
        "id": "05-04-05-o1",
        "q": "关于 pickle 与 json 的本质差别，下列说法正确的是？",
        "options": [
          "pickle 是二进制、json 是文本，差别仅此而已",
          "json 能保存任意 Python 对象，pickle 只能保存基础类型",
          "pickle 保存的是重建对象的指令，json 保存的是与语言无关的数据表示",
          "两者都能跨语言使用，区别只在压缩率"
        ],
        "answer": 2,
        "explain": "A 只说对表层，二进制与文本之差解释不了安全性与兼容性；B 把能力对调，json 恰好只认基础类型；D 高估了 pickle 的互通性，它的字节与 Python 实现绑定。C 才对：一个是指令流，一个是数据表示。",
        "tag": "concept"
      },
      {
        "id": "05-04-05-o2",
        "q": "为什么说反序列化不可信的 pickle 数据等同于让对方在你的机器上执行代码？",
        "options": [
          "因为 pickle 流里的操作码会导入模块并调用可调用对象来重建对象",
          "因为 pickle 会把整段字节当作 Python 源码交给 exec 执行",
          "因为 pickle 复用 json 解析器，而解析器存在缓冲区溢出",
          "因为 pickle 在反序列化时会自动下载缺失的依赖包"
        ],
        "answer": 0,
        "explain": "B 把操作码流当成源码文本，pickle 求值的是操作码而不是 exec 原文；C 把两种格式的解析路径混在一起；D 编造了联网下载行为。A 才对：指定导入目标与调用参数的操作码足以完成任意调用。",
        "tag": "principle"
      },
      {
        "id": "05-04-05-o3",
        "q": "把 json.dumps 直接用在含 bytes 字段的字典上，会发生什么？",
        "options": [
          "bytes 被自动转成十六进制字符串",
          "bytes 被自动 base64 编码后写出",
          "输出空字符串，但不报错",
          "抛出 TypeError，提示该类型不可 JSON 序列化"
        ],
        "answer": 3,
        "explain": "A 与 B 都假设 json 内置了二进制编码策略，实际它没有默认的 bytes 表示；C 说成静默降级，json 对未知类型是显式报错。D 才对：编码方式必须由调用方在 default 钩子里决定。",
        "tag": "pitfall"
      },
      {
        "id": "05-04-05-o4",
        "q": "执行 print(json.dumps({'b': 1, 'a': 2}, sort_keys=True)) 之后，屏幕上打印出什么？",
        "options": [
          "{'b': 1, 'a': 2}",
          "{\"a\": 2, \"b\": 1}",
          "{\"b\": 1, \"a\": 2}",
          "报错，键必须保持插入顺序"
        ],
        "answer": 1,
        "explain": "A 是 Python 字面量写法，双引号才是 JSON 的字符串表示；C 忽略了 sort_keys 会把键按字典序重排；D 编造了与插入顺序有关的限制。B 才对：排序之后先 a 后 b。",
        "tag": "practice"
      },
      {
        "id": "05-04-05-o5",
        "q": "移动端上报埋点事件，字段会持续增加，需要跨语言解析且带宽敏感，选哪种格式？",
        "options": [
          "带 schema 的紧凑二进制格式，用字段编号保证向后兼容",
          "pickle，因为它能原样保留 Python 对象结构",
          "repr 出来的字典文本，方便人工排查",
          "csv，一行一个事件，体积最小"
        ],
        "answer": 0,
        "explain": "B 把服务端语言绑进协议，移动端根本无法解析；C 用 Python 字面量做交换格式，其他语言要另写解析器；D 无法表达嵌套字段，加字段就得改列结构。A 才对：编号化的 schema 让新旧版本能跳过未知字段。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "05-04-05-s1",
        "task": "实现带类型标记的 json 编解码：让 bytes 与 datetime 能往返，并在入口拒绝 pickle 流，同时打印两种格式的体积对比",
        "scaffold": "import json\nfrom datetime import datetime\n\n\ndef encode(events):\n    # 用 default 钩子把 bytes 与 datetime 转成可 json 化的标记对象\n    raise NotImplementedError\n\n\ndef decode(blob):\n    # 只接受 json 文本；pickle 协议流的首字节是 0x80，必须拒绝\n    raise NotImplementedError\n\n\ndef main():\n    events = [{'id': 1, 'raw': b'\\x00\\x01', 'at': datetime(2025, 4, 1)}]\n    payload = encode(events)\n    print(payload, decode(payload))\n\n\nif __name__ == '__main__':\n    main()\n",
        "solution": "'''json 编解码带类型标记；对比 pickle 体积并拦截 pickle 入口。'''\n\nimport base64\nimport json\nimport pickle\nfrom datetime import datetime, timezone\n\nPICKLE_MAGIC = b'\\x80'\n\n\ndef _default(obj):\n    if isinstance(obj, (bytes, bytearray)):\n        return {'$b64': base64.b64encode(bytes(obj)).decode('ascii')}\n    if isinstance(obj, datetime):\n        return {'$dt': obj.astimezone(timezone.utc).isoformat()}\n    raise TypeError(f'不支持的类型: {type(obj).__name__}')\n\n\ndef _hook(mapping):\n    if set(mapping) == {'$b64'}:\n        return base64.b64decode(mapping['$b64'])\n    if set(mapping) == {'$dt'}:\n        return datetime.fromisoformat(mapping['$dt'])\n    return mapping\n\n\ndef encode(events):\n    return json.dumps(events, default=_default, ensure_ascii=False,\n                      separators=(',', ':')).encode('utf-8')\n\n\ndef decode(blob):\n    data = bytes(blob)\n    if data[:1] == PICKLE_MAGIC:\n        raise ValueError('拒绝 pickle 流：反序列化会执行流中指定的调用')\n    return json.loads(data, object_hook=_hook)\n\n\ndef main():\n    events = [\n        {'id': 1, 'path': '/a', 'raw': b'\\x00\\x01',\n         'at': datetime(2025, 4, 1, tzinfo=timezone.utc)},\n        {'id': 2, 'path': '/b', 'raw': b'\\xff',\n         'at': datetime(2025, 4, 2, tzinfo=timezone.utc)},\n    ]\n    payload = encode(events)\n    print('json 体积', len(payload), '字节，内容', payload.decode('utf-8'))\n    back = decode(payload)\n    assert back == events, back\n    print('类型还原:', back[0]['raw'], back[0]['at'].isoformat())\n\n    pickled = pickle.dumps(events, protocol=pickle.HIGHEST_PROTOCOL)\n    print('pickle 体积', len(pickled), '字节，首字节', pickled[:1])\n    try:\n        decode(pickled)\n    except ValueError as exc:\n        print('入口拦截:', exc)\n    else:\n        raise AssertionError('pickle 流必须被拒绝')\n\n    try:\n        json.dumps({'raw': b'\\x00'})\n    except TypeError as exc:\n        print('原生 json 直接拒绝 bytes:', exc)\n    else:\n        raise AssertionError('bytes 不可直接 json 序列化')\n\n    print('OK')\n\n\nif __name__ == '__main__':\n    main()\n",
        "checks": [
          "能否让 bytes 与 datetime 经过 encode 再 decode 之后与原始对象相等",
          "能否在传入 pickle 流时抛出 ValueError，而不是尝试解析",
          "能否在遇到未知类型时抛出 TypeError，而不是静默写一个占位字符串",
          "能否打印出两种格式的字节数并说明体积与可读性的取舍"
        ],
        "hints": [
          "default 钩子返回一个小字典当标记，object_hook 里按标记还原成原来的类型",
          "datetime 用 isoformat 写出、用 fromisoformat 读回，注意带时区才不丢信息",
          "pickle 的协议 2 及以上以 0x80 开头，入口先看首字节就能挡住最常见的误用"
        ]
      }
    ]
  },
  "05-04-06": {
    "concept": {
      "oneLine": "边收边处理让峰值内存只跟块大小有关，背压把生产者的速度压回消费能力",
      "points": [
        "分块读取把峰值内存压到单块大小，与响应体总量脱钩",
        "背压是下游给上游的减速信号，靠有界队列与暂停读取一路传回发送方",
        "TCP 的接收窗口本身就是一层流控，但它只保护内核缓冲区，不保护应用层队列",
        "流式处理一旦交付了部分结果就不能整体重试，重复副作用要用幂等键兜住"
      ],
      "terms": [
        {
          "name": "背压",
          "def": "下游处理不过来时向上游传递的减速信号，避免中间层无限堆积数据"
        },
        {
          "name": "有界队列",
          "def": "容量固定的缓冲区，写满后写入方必须等待或失败"
        },
        {
          "name": "分块读取",
          "def": "按固定字节数或协议块边界逐段读取，处理完立即释放"
        },
        {
          "name": "峰值内存",
          "def": "处理过程中某一时刻所有存活缓冲区加起来的字节数"
        }
      ]
    },
    "principle": {
      "body": "分块读取省内存的原因不在读得少，而在同时存活的字节少。整段读取会把响应体一次性搬进一个 bytes 对象，峰值等于响应体大小；分块读取每次只把内核缓冲区的数据搬到一块固定大小的缓冲区，处理完就丢弃，存活字节数等于块大小加上处理过程中的临时对象。峰值因此与响应体总量脱钩，很大的下载也能在几十 MB 的进程里完成。\n\n但只有分块还不够。真正的风险在读取与处理之间的耦合方式：读得快、处理得慢时，数据会被塞进某个中间结构，如果这个结构没有上限，它就是一个随时间线性增长的缓冲区，内存问题只是从 bytes 对象转移到了队列里。\n\n背压就是把中间结构设成有界，并在写满时让读取暂停。暂停会一路传导：不调用 recv，内核接收缓冲区就会被填满，TCP 接收窗口随之收窄并通告给对端，发送方按窗口停止发送，于是应用层的处理速度最终决定了对端的发送速度。这条链路是背压能生效的全部机制。\n\n设计动因在于分工：TCP 的流控只覆盖内核缓冲区，默认几万到几百万字节，它对上层解析器有多慢一无所知；一旦应用把数据搬进自己的无界容器，TCP 的节流能力就被绕过。所以中间层必须自己设界，界的容量决定最多能容忍多少处理滞后。\n\n失效边界有四处。第一，把数据交给无界队列或线程池，等于放弃背压信号。第二，流式响应不可整体重试，已经交付的部分无法回滚，重复执行会产生重复副作用。第三，对端或中间代理不读你的数据时，本地发送缓冲区会一直满，问题只在超时后暴露。第四，异步代码里把阻塞读放进事件循环，背压逻辑还在但整个循环被卡死。\n\n可验证结论：对同一份两兆字节的数据，一次性累积全部块与用容量为二的有界队列处理，用 tracemalloc 测峰值，后者不到前者的三分之一，且队列长度从不超过二；生产者被阻塞的次数大于零，就是背压确实生效的证据。",
      "source": null,
      "pitfalls": [
        "拿到响应直接调用 read 或取整块内容属性，大响应瞬间把进程内存打满",
        "流式读取外面还套整体重试，失败后重复处理已写入的部分，产生重复数据",
        "把分块数据丢进无界队列交给消费者，读得比处理快时内存仍然线性增长",
        "在流式响应上调用需要完整正文的解析方法，中途必然抛解析错误"
      ]
    },
    "objective": [
      {
        "id": "05-04-06-o1",
        "q": "流式读取响应时，峰值内存主要由什么决定？",
        "options": [
          "响应体的总大小，因为数据最终都要进内存",
          "连接池的大小，与块大小无关",
          "操作系统的接收缓冲区上限，应用层无法干预",
          "单块大小与中间队列容量，与响应体总量没有直接关系"
        ],
        "answer": 3,
        "explain": "A 把总量当成峰值，流式的前提正是总量不进内存；B 把池容量与缓冲混为一谈，池管连接数不管字节数；C 高估了内核缓冲的作用，应用层能决定自己持有多少。D 才对：峰值由同时存活的缓冲区决定。",
        "tag": "concept"
      },
      {
        "id": "05-04-06-o2",
        "q": "应用层用有界队列做了背压，它最终靠什么让发送方降速？",
        "options": [
          "队列满时直接关闭连接，发送方随即停止",
          "队列满会让 TCP 校验和出错，发送方只能重传",
          "队列满时读取方暂停读取，内核接收窗口收窄，发送方随之降速",
          "队列满会触发操作系统回收内存，与网络发送速度无关"
        ],
        "answer": 2,
        "explain": "A 把背压当成断链，实际是先停顿而不是关闭；B 把流控说成校验失败，校验和与窗口是两套机制；D 把问题推给内存管理，降速来自窗口收缩。C 才对：不读就收不满，窗口自然变小。",
        "tag": "principle"
      },
      {
        "id": "05-04-06-o3",
        "q": "对大响应做流式读取并逐块写数据库，中途网络中断后直接整体重试，主要风险是什么？",
        "options": [
          "已写入的部分会被重复写入，产生重复数据",
          "重试会让连接池自动扩容，内存翻倍",
          "重试会改变响应体的分块边界，导致解析失败",
          "流式读取不支持重试，代码会直接抛 TypeError"
        ],
        "answer": 0,
        "explain": "B 把池容量与重试混为一谈，池不会因为重试扩容；C 把分块边界当成能被重试改写的东西，边界由服务端决定；D 编造了类型错误，重试是应用层逻辑。A 才对：流式处理没有回滚，重试要靠幂等键或断点续传。",
        "tag": "pitfall"
      },
      {
        "id": "05-04-06-o4",
        "q": "执行 body = b'0123456789' 后打印 [body[i:i+4] for i in range(0, len(body), 4)]，输出什么？",
        "options": [
          "两个长度为 5 的片段",
          "三个 bytes 对象，长度依次为 4、4、2",
          "抛出 ValueError，因为最后一段不足 4 字节",
          "三段等长内容，最后一段用空格补齐"
        ],
        "answer": 1,
        "explain": "A 把块数按总长除以块长的一半来算，range 的步长决定的是三段；C 把切片当严格定长读取，越界切片只会变短不会报错；D 虚构了补齐行为，bytes 切片不填充。B 才对：末段按剩余长度 2 截断。",
        "tag": "practice"
      },
      {
        "id": "05-04-06-o5",
        "q": "要从对象存储下载一个 2GB 文件并算校验和，不允许落盘，哪种做法最合适？",
        "options": [
          "按固定大小分块读取，边读边喂给 hash 对象，读完丢弃该块",
          "一次性读取全部内容后交给 hash 计算，逻辑最简单",
          "先写入临时文件再流式读回来计算，规避内存压力",
          "把响应交给线程池并发分片读取计算"
        ],
        "answer": 0,
        "explain": "B 与需求直接冲突，2GB 全额进内存会失败；C 绕了一圈还引入了落盘，与不落盘的要求相反；D 把流式响应当成可随机访问，无法任意定位。A 才对：hash 支持增量更新，内存只需一块的大小。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "05-04-06-s1",
        "task": "实现分块生产加有界队列的管道，用 tracemalloc 对比一次性累积的峰值内存，并统计背压触发次数",
        "scaffold": "import tracemalloc\nfrom collections import deque\n\nCHUNK = 100_000\nTOTAL = 2_000_000\n\n\ndef stream(total=TOTAL, chunk=CHUNK):\n    # 逐块产出 bytes，每块大小不超过 chunk\n    raise NotImplementedError\n\n\nclass BoundedQueue:\n    def __init__(self, capacity):\n        self.capacity = capacity\n        self._items = deque()\n        self.blocked = 0\n\n    def put(self, item):\n        # 满了返回 False 并累加 blocked，否则入队返回 True\n        raise NotImplementedError\n\n    def get(self):\n        return self._items.popleft() if self._items else None\n\n\ndef main():\n    print(len(stream()))\n\n\nif __name__ == '__main__':\n    main()\n",
        "solution": "'''有界队列加分块读取，用 tracemalloc 验证峰值内存与响应体大小脱钩。'''\n\nimport tracemalloc\nfrom collections import deque\n\nCHUNK = 100_000\nTOTAL = 2_000_000\n\n\ndef stream(total=TOTAL, chunk=CHUNK):\n    sent = 0\n    while sent \u003c total:\n        size = min(chunk, total - sent)\n        yield b'x' * size\n        sent += size\n\n\nclass BoundedQueue:\n    def __init__(self, capacity):\n        self.capacity = capacity\n        self._items = deque()\n        self.blocked = 0\n\n    def put(self, item):\n        if len(self._items) >= self.capacity:\n            self.blocked += 1\n            return False\n        self._items.append(item)\n        return True\n\n    def get(self):\n        if not self._items:\n            return None\n        return self._items.popleft()\n\n    def __len__(self):\n        return len(self._items)\n\n\ndef drain(queue, times):\n    got = 0\n    for _ in range(times):\n        item = queue.get()\n        if item is None:\n            break\n        got += len(item)\n    return got\n\n\ndef run_bounded(capacity=2, chunk=CHUNK, total=TOTAL):\n    queue = BoundedQueue(capacity)\n    consumed = 0\n    peak_queued = 0\n    for piece in stream(total, chunk):\n        while not queue.put(piece):\n            consumed += drain(queue, 2)\n        peak_queued = max(peak_queued, len(queue))\n    while len(queue):\n        consumed += drain(queue, 1)\n    return queue, consumed, peak_queued\n\n\ndef measure_bounded(capacity=2, chunk=CHUNK, total=TOTAL):\n    tracemalloc.start()\n    queue, consumed, peak_queued = run_bounded(capacity, chunk, total)\n    peak = tracemalloc.get_traced_memory()[1]\n    tracemalloc.stop()\n    return peak, consumed, queue.blocked, peak_queued\n\n\ndef measure_unbounded(chunk=CHUNK, total=TOTAL):\n    tracemalloc.start()\n    kept = [piece for piece in stream(total, chunk)]\n    peak = tracemalloc.get_traced_memory()[1]\n    tracemalloc.stop()\n    return peak, len(kept)\n\n\ndef main():\n    peak_all, blocks = measure_unbounded()\n    peak_env, consumed, blocked, peak_queued = measure_bounded()\n    print(f'一次性累积峰值 {peak_all / 1024:.0f} KiB，共 {blocks} 块')\n    print(f'有界管道峰值 {peak_env / 1024:.0f} KiB，处理 {consumed} 字节，'\n          f'背压触发 {blocked} 次，队列峰值 {peak_queued} 块')\n    assert consumed == TOTAL\n    assert peak_queued \u003c= 2\n    assert blocked > 0\n    assert peak_env \u003c peak_all // 3\n    print('OK')\n\n\nif __name__ == '__main__':\n    main()\n",
        "checks": [
          "能否让有界管道的峰值内存不到一次性累积的三分之一",
          "能否让队列长度始终不超过容量，并统计到大于零的阻塞次数",
          "能否保证处理字节总数等于生产总量，一块都不丢",
          "能否说清背压生效的证据是生产者被阻塞而不是消费者变快"
        ],
        "hints": [
          "先测量一次性把所有块放进列表的 tracemalloc 峰值，作为对照基准",
          "put 失败时先消费几块再重试，消费量要能被统计到",
          "峰值取 get_traced_memory 返回的第二个值，测量前后各调用一次统计接口"
        ]
      }
    ]
  },
  "06-01-01": {
    "concept": {
      "oneLine": "把可发布的包沉到 src/ 下，让导入只能走安装路径，而不是碰巧命中当前目录。",
      "points": [
        "src 布局把包放在 src/ 子目录，仓库根不再有同名包目录，裸跑解释器时无法从当前目录直接导入。",
        "它换来的是导入路径与真实安装一致：测试跑的是已安装那份代码，包装遗漏、缺失子包、数据文件缺失会当场暴露。",
        "代价是开发多了「先安装」这一步，未安装时任何 import 都会失败，需要配合可编辑安装或隔离环境。",
        "配套要求是测试目录也要挪到 src 之外，否则测试框架把仓库根插进搜索路径，问题被重新掩盖。"
      ],
      "terms": [
        {
          "name": "src 布局",
          "def": "把可导入的包代码放在 src/ 一级目录下，使仓库根不含包目录的目录组织约定。"
        },
        {
          "name": "安装产物",
          "def": "构建后端产出、被安装器解压进 site-packages 的 wheel 内容，与仓库源码是两份拷贝。"
        },
        {
          "name": "rootdir 插入",
          "def": "测试收集器把自己认定的根目录放进模块搜索路径的行为，会让本地目录抢先被导入。"
        }
      ]
    },
    "principle": {
      "body": "导入按 sys.path 顺序逐项查找，命中即停。启动脚本时第一项是脚本所在目录，用 -c 或 -m 时是当前工作目录，之后才是标准库与 site-packages。这条顺序意味着：只要仓库根有名为 mypkg 的目录，在仓库根执行的 import 就会命中它，根本走不到 site-packages。\n\n包放在仓库根时，测试绿得毫无意义：它证明的是当前目录可导入，而用户拿到 wheel 后考验的是安装后可导入。差别在打包配置漏子包、数据文件未声明、相对导入越界时才显形，此时问题已经进了发布产物。src 布局把可导入代码下沉一层，仓库根不再有包目录，import 只能经安装路径解析，开发态与安装态因此共用同一条链路。\n\n这是有意的成本交换。可导入性不再免费：未安装时 import 直接失败，必须先安装一次。换来的是测试对象被固定为安装产物，而不是工作目录的副产品。\n\n边界在于它不修正所有遮蔽：包名与标准库重名时标准库仍会先命中；测试若把仓库根插回搜索路径，保护立刻归零。测试框架在找不到已安装包时会把根目录或测试目录插入搜索路径，所以 tests/ 必须在 src/ 之外，conftest.py 也不该手动改路径。\n\n验证方式有三条：在仓库根执行 python -c 'import mypkg; print(mypkg.__file__)'，未安装应报 ImportError，安装后路径应指向 src/ 内；换一个目录用 python -I 再跑同一句，结果不同就说明此前命中的是当前目录；构建 wheel 后解包，确认包目录全部进了产物。",
      "source": null,
      "pitfalls": [
        "包目录直接放仓库根，测试因当前目录命中而全绿，打包后用户导入失败，根因是配置里漏了要发布的子包。",
        "在测试的入口文件里把仓库根插回搜索路径找回「顺手」的导入，等于把 src 布局的保护完全拆掉。",
        "只改了目录结构却没改构建配置里的包发现规则，本地源码被导入、安装产物缺模块，两边行为永久不一致。"
      ]
    },
    "objective": [
      {
        "id": "06-01-01-o1",
        "q": "src 布局主要想消除的是哪一类风险？",
        "options": [
          "包内相对导入在较新的 Python 版本上会失效",
          "开发期从仓库根导入命中的是源码目录，而非安装后的产物",
          "wheel 文件的体积因为目录层级增加而膨胀",
          "多个子包之间互相导入时出现循环导入"
        ],
        "answer": 1,
        "explain": "A 把版本兼容问题错挂到布局上；C 的因果不成立，多一层目录不影响产物内容；D 是模块依赖结构问题，靠拆依赖解决而不是挪目录。B 对：布局的唯一目的就是切断当前目录顺手可见这条捷径。",
        "tag": "concept"
      },
      {
        "id": "06-01-01-o2",
        "q": "在仓库根执行 python -c 'import mypkg' 时，解释器最先检查的是哪个位置？",
        "options": [
          "site-packages 里已安装的同名发行版",
          "标准库目录中的同名模块",
          "sys.path[0]，用 -c 启动时通常是空串即当前工作目录",
          "PYTHONPATH 环境变量列出的目录"
        ],
        "answer": 2,
        "explain": "A 排在搜索顺序后面；B 的标准库路径确实先于 site-packages，但仍晚于 sys.path[0]；D 是搜索路径的组成部分，位置由环境变量注入而非第一项。C 对：导入按 sys.path 顺序命中即停，-c 模式下第一项是当前目录。",
        "tag": "principle"
      },
      {
        "id": "06-01-01-o3",
        "q": "仓库采用 src 布局，但有人用 python src/mypkg/cli.py 启动命令行，最可能的结果是什么？",
        "options": [
          "正常启动，因为 cli.py 会自己把 src 加进搜索路径",
          "正常启动，只要 src/mypkg 里有 __init__.py 就够",
          "报 SyntaxError，因为该文件不在包内被导入",
          "报 ImportError，因为搜索路径首项变成 src/mypkg，包名不可见"
        ],
        "answer": 3,
        "explain": "A 高估了脚本的自觉性，只有写死路径操作才会出现该行为；B 的 __init__.py 只标记包，不改变搜索路径；C 把导入错误误报成语法错误。D 对：脚本模式下搜索路径首项是脚本目录，仓库根与 src 都不在其中。",
        "tag": "pitfall"
      },
      {
        "id": "06-01-01-o4",
        "q": "已用可编辑方式装好 src 布局的 mypkg，执行 python -c 'import mypkg; print(mypkg.__file__)'，输出最可能是？",
        "options": [
          "指向 src/mypkg/__init__.py 的绝对路径",
          "指向 site-packages/mypkg/__init__.py 的绝对路径",
          "指向仓库根下 mypkg/__init__.py 的绝对路径",
          "抛出 ImportError，因为可编辑安装不复制源码"
        ],
        "answer": 0,
        "explain": "B 是非可编辑安装的结果，源码被复制进 site-packages；C 在 src 布局下该目录并不存在；D 把不复制源码误解成不可导入。A 对：可编辑安装把源码目录接入了导入路径。",
        "tag": "practice"
      },
      {
        "id": "06-01-01-o5",
        "q": "要发布一个会被别人安装的库，仓库里同时还有脚本、notebook 和测试，目录怎么安排最稳？",
        "options": [
          "全部文件放仓库根，靠忽略规则排除不该发布的目录",
          "可导入代码放 src/，测试与 notebook 留在外层，构建配置声明包发现规则",
          "可导入代码放仓库根，测试塞进包目录内部一起发布",
          "包放 src/，把测试也放进 src/ 里方便同目录导入"
        ],
        "answer": 1,
        "explain": "A 依赖忽略规则兜底，打包时仍可能把噪声目录带进产物；C 会把测试随包发布，用户环境多出无用依赖；D 让测试重新获得同目录导入的便利，遮蔽问题回归。B 对：源码与辅助资产分离，包发现规则决定产物边界。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "06-01-01-s1",
        "task": "为一个名为 greeter 的小库搭出 src 布局骨架，并写一个自检脚本，输出每个文件的相对路径与字节数，证明包代码确实落在 src/ 之下而不是仓库根。",
        "scaffold": "from pathlib import Path\n\nROOT = Path.cwd() / 'demo-project'\n\n\ndef build_layout() -> list[Path]:\n    # 在这里补完：创建 pyproject.toml、src/greeter/__init__.py、tests/test_smoke.py\n    raise NotImplementedError\n\n\ndef report(paths: list[Path]) -> None:\n    # 在这里补完：打印相对路径与字节数\n    raise NotImplementedError\n\n\nif __name__ == '__main__':\n    report(build_layout())\n",
        "solution": "from pathlib import Path\n\nROOT = Path.cwd() / 'demo-project'\n\nPYPROJECT = '''[build-system]\nrequires = [\"setuptools>=68\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"greeter\"\nversion = \"0.1.0\"\nrequires-python = \">=3.9\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n'''\n\nINIT_PY = '''\"\"\"greeter: 最小可发布示例。\"\"\"\n\n__version__ = \"0.1.0\"\n\n\ndef greet(name: str) -> str:\n    return f\"hello, {name}\"\n'''\n\nSMOKE = '''from greeter import greet\n\n\ndef test_greet() -> None:\n    assert greet(\"world\") == \"hello, world\"\n'''\n\n\ndef build_layout() -> list[Path]:\n    files = {\n        ROOT / 'pyproject.toml': PYPROJECT,\n        ROOT / 'src' / 'greeter' / '__init__.py': INIT_PY,\n        ROOT / 'tests' / 'test_smoke.py': SMOKE,\n    }\n    for path, text in files.items():\n        path.parent.mkdir(parents=True, exist_ok=True)\n        path.write_text(text, encoding='utf-8')\n    return sorted(files)\n\n\ndef report(paths: list[Path]) -> None:\n    for path in paths:\n        rel = path.relative_to(ROOT)\n        print(f'{rel}  exists={path.is_file()}  bytes={path.stat().st_size}')\n    pkg_dir = ROOT / 'src' / 'greeter'\n    print('包目录在 src 下:', pkg_dir.is_dir())\n    print('仓库根无同名目录:', not (ROOT / 'greeter').exists())\n\n\nif __name__ == '__main__':\n    report(build_layout())\n",
        "checks": [
          "能否说清未安装时导入 greeter 应当失败，原因是源码目录不在搜索路径里",
          "构建配置是否用 where 指向 src 来声明包发现位置，而不是把包放在仓库根",
          "tests/ 是否位于 src 之外，避免测试通过同目录导入再次遮蔽",
          "自检报告是否给出相对路径与字节数，能证明文件真的落盘"
        ],
        "hints": [
          "先想清楚目标是把当前目录从导入路径里摘出去，而不是把包挪得更好看。",
          "构建配置里声明包在哪，比反复调整目录名更关键。"
        ]
      }
    ]
  },
  "06-01-02": {
    "concept": {
      "oneLine": "把构建元数据与各工具配置收进一个 toml，让构建与检查都有唯一入口。",
      "points": [
        "[build-system] 声明构建需要哪些包、由哪个后端执行，安装器靠它新建隔离环境再调用后端。",
        "[project] 是标准化元数据表，name、version、dependencies、scripts 都在这里，后端据此生成发行版元数据。",
        "[tool.工具名] 是各工具自留地，pytest 只读固定子表，ruff 与类型检查器各读自己的表，写错名字等于没写。",
        "统一入口的收益是改一处全生效，风险是一处语法错误会同时打断构建、测试与检查三类流程。"
      ],
      "terms": [
        {
          "name": "构建后端",
          "def": "实现标准构建钩子、真正把源码目录变成 wheel 与 sdist 的库。"
        },
        {
          "name": "元数据表",
          "def": "[project] 下标准化字段的集合，构建后端据其写出发行版元数据。"
        },
        {
          "name": "工具子表",
          "def": "配置文件中 [tool.名称] 下的配置段，由对应工具自行解析，其他工具不读。"
        }
      ]
    },
    "principle": {
      "body": "安装器不自己打包。它按构建协议读取 [build-system]，在隔离环境里装上 requires 列出的构建依赖，再导入 build-backend 指定的模块，调用其钩子产出 wheel。前端只准备环境，干活的是后端；requires 少写一个包，构建就会在隔离环境里失败。\n\n[project] 是标准化的元数据表，不是构建脚本。后端读出 name、version、dependencies、requires-python 与 scripts，转写成 wheel 内元数据文件里的字段。由此得到一条可验证的因果链：改 dependencies 后只有重新构建并安装才会反映到环境，改源码文件不会。\n\n第三块是工具配置，[tool.工具名] 由各工具自定义结构，构建后端完全不读。这解释了配了不生效：名字对不上就没人读。测试框架的固定子表是 [tool.pytest.ini_options]，写成 [tool.pytest] 会被静默忽略。静默是这里最危险的性质——没有报错，只有行为跟没配一样。\n\n设计动因是把声明与执行拆开。旧结构里构建脚本是可执行代码，装包等于运行任意逻辑；元数据与各工具配置散在多个 ini，同一批事实要在多处重复。纯数据描述它，配置出错时不会连累元数据推导。\n\n失效边界：不读这份配置的旧工具仍需各自的旧文件；同时对 [project] 与旧式 ini 的元数据段写同一字段时，后端按固定优先级取其一，另一处静默失效；用 dynamic 声明的字段不能再写死，否则构建报错。验证方式是构建 wheel 后解包看元数据文件里最终生效的依赖与版本。",
      "source": null,
      "pitfalls": [
        "把测试框架配置写在 [tool.pytest] 而不是它专用的固定子表，配置被静默忽略，团队以为规则已生效。",
        "[project] 与旧式 ini 的元数据段同时声明依赖，两者不一致时只有一处生效，改错地方的人查不到差异来源。",
        "在构建依赖列表里漏写后端本身，隔离构建时直接失败，报错指向后端缺失而不是配置写错。"
      ]
    },
    "objective": [
      {
        "id": "06-01-02-o1",
        "q": "配置文件里的 [build-system] 与 [project] 各自负责什么？",
        "options": [
          "[build-system] 写运行期依赖，[project] 写构建期依赖",
          "两者互为备份，任一存在即可完成构建，内容可以不同步",
          "[build-system] 声明构建依赖与后端，[project] 声明发行版元数据",
          "[build-system] 只对 sdist 生效，[project] 只对 wheel 生效"
        ],
        "answer": 2,
        "explain": "A 把构建期与运行期的分工写反了；B 高估了容错，缺构建声明时安装器会退回旧式行为而非读元数据表；D 把两种产物格式的元数据来源割裂，实际由同一套字段生成。C 对：一个管怎么打包，一个管打包出什么。",
        "tag": "concept"
      },
      {
        "id": "06-01-02-o2",
        "q": "安装器从源码目录构建 wheel 时，默认的隔离构建做了什么？",
        "options": [
          "直接在本机环境执行构建脚本，复用已装的构建依赖",
          "先构建 sdist，再从 sdist 构建 wheel，两次都读本机环境",
          "跳过构建后端，直接按 [project] 字段拼出 wheel 文件",
          "新建隔离环境装上构建依赖，再调用后端的构建钩子"
        ],
        "answer": 3,
        "explain": "A 描述的是关闭隔离后的旧行为；B 把两种产物的构建顺序当成默认流程；C 越过了后端，实际 wheel 布局与元数据都由后端生成。D 对：前端只负责准备环境与调用钩子。",
        "tag": "principle"
      },
      {
        "id": "06-01-02-o3",
        "q": "有人把 testpaths 写在 [tool.pytest] 下，运行后测试仍收集了全部目录，原因是什么？",
        "options": [
          "测试框架只读它专用的固定子表，[tool.pytest] 无人解析",
          "该配置文件不被支持，测试框架只认独立的 ini 文件",
          "testpaths 字段在配置文件中被改名成了 test_paths",
          "配置被读到了但被命令行参数覆盖，与子表名无关"
        ],
        "answer": 0,
        "explain": "B 不成立，测试框架支持该配置文件但要求特定子表；C 编造了字段名，实际字段就是 testpaths；D 在没有命令行覆盖的前提下才可排除，本例未给该条件。A 对：子表名不匹配时配置被静默丢弃。",
        "tag": "pitfall"
      },
      {
        "id": "06-01-02-o4",
        "q": "给定元数据：name 为 demo，version 为 1.2.0，dependencies 为 httpx 的版本约束，另有一个可选的 dev 组只含 pytest，构建后 wheel 元数据里有什么？",
        "options": [
          "只有 httpx 一条依赖，可选组在安装时由安装器现场推断",
          "httpx 的依赖条目，以及带 dev 标记的 pytest 条目",
          "两条依赖都不带标记，dev 组被当成必装依赖写进去",
          "元数据为空，依赖只在运行期扫描已装包得出"
        ],
        "answer": 1,
        "explain": "A 与 D 都否认可选依赖会进入元数据，实际它以带标记的条目形式写入；C 漏掉了标记，那样 dev 组会变成必装。B 对：可选组会被展开成带 extra 标记的依赖条目。",
        "tag": "practice"
      },
      {
        "id": "06-01-02-o5",
        "q": "新项目要统一格式化、静态检查与测试配置，同时保留可构建的包，最省事的做法是？",
        "options": [
          "每类工具各建一个 ini 文件，主配置只留构建声明",
          "把工具参数写进 Makefile 命令，配置文件全部省略",
          "构建元数据进 [project]，各工具配置进各自的 [tool.*] 子表",
          "所有工具配置塞进 [build-system]，构建时统一传递"
        ],
        "answer": 2,
        "explain": "A 回到多文件散装状态，改一处漏一处；B 把配置变成命令行，编辑器与流水线无法共用；D 混淆了构建依赖与工具配置，后端不读工具子表。C 对：一份文件三个职责分区清楚。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "06-01-02-s1",
        "task": "为一个名为 metrics 的包写配置文件，声明构建后端、运行期依赖与一个 dev 可选组，并写校验脚本检查三段结构是否齐全、可选组有没有混进运行期依赖。",
        "scaffold": "from pathlib import Path\n\nROOT = Path.cwd() / 'config-demo'\n\ndef write_pyproject() -> Path:\n    # 在这里补完：写出含构建段、元数据段、可选依赖段的配置文件\n    raise NotImplementedError\n\n\ndef check(path: Path) -> None:\n    # 在这里补完：断言三个段落存在，且可选组不在运行期依赖里\n    raise NotImplementedError\n\n\nif __name__ == '__main__':\n    check(write_pyproject())\n",
        "solution": "from pathlib import Path\n\nROOT = Path.cwd() / 'config-demo'\n\nTEXT = '''[build-system]\nrequires = [\"setuptools>=68\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"metrics\"\nversion = \"0.2.0\"\nrequires-python = \">=3.9\"\ndependencies = [\"httpx>=0.27\"]\n\n[project.optional-dependencies]\ndev = [\"pytest>=8\", \"ruff>=0.5\"]\n\n[tool.pytest.ini_options]\ntestpaths = [\"tests\"]\n\n[tool.ruff]\nline-length = 100\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n'''\n\nSECTIONS = ('build-system', 'project', 'project.optional-dependencies', 'tool.pytest.ini_options')\n\n\ndef write_pyproject() -> Path:\n    ROOT.mkdir(parents=True, exist_ok=True)\n    path = ROOT / 'pyproject.toml'\n    path.write_text(TEXT, encoding='utf-8')\n    return path\n\n\ndef parsed_sections(text: str) -> set[str]:\n    found = set()\n    for raw in text.splitlines():\n        line = raw.strip()\n        if line.startswith('[') and line.endswith(']'):\n            found.add(line[1:-1])\n    return found\n\n\ndef value_of(text: str, section: str, key: str) -> str:\n    current = ''\n    for raw in text.splitlines():\n        line = raw.strip()\n        if line.startswith('[') and line.endswith(']'):\n            current = line[1:-1]\n            continue\n        if current == section and line.startswith(key + ' '):\n            return line.partition('=')[2].strip()\n    return ''\n\n\ndef check(path: Path) -> None:\n    text = path.read_text(encoding='utf-8')\n    sections = parsed_sections(text)\n    missing = [s for s in SECTIONS if s not in sections]\n    assert not missing, f'缺少段落: {missing}'\n\n    runtime = value_of(text, 'project', 'dependencies')\n    dev = value_of(text, 'project.optional-dependencies', 'dev')\n    assert 'pytest' not in runtime, 'dev 组内容混进了运行期依赖'\n    assert 'pytest' in dev, 'dev 组未声明测试依赖'\n    assert 'where' in text, '包发现位置未声明'\n    print('段落齐全:', sorted(sections))\n    print('运行期依赖:', runtime)\n    print('dev 组:', dev)\n\n\nif __name__ == '__main__':\n    check(write_pyproject())\n",
        "checks": [
          "构建依赖是否写在 [build-system] 的 requires 里，而不是塞进运行期依赖",
          "dev 组是否放在可选依赖段，没有混进运行期依赖",
          "校验脚本是否同时检查段落存在性与字段值，而不是只打印文件内容",
          "包目录是否在 src 之下并由包发现规则声明"
        ],
        "hints": [
          "先把三个职责分开：怎么构建、元数据是什么、工具怎么配。",
          "可选组的键名会成为安装命令方括号里的词，命名要短且语义清楚。"
        ]
      }
    ]
  },
  "06-01-03": {
    "concept": {
      "oneLine": "约束说明能接受哪些版本，锁文件固定这次实际装了哪些，职责不能互换。",
      "points": [
        "版本号按标准分段比较，发布段、预发布段、后发布段依次决定先后，字符串比较会得出错误结论。",
        "兼容释放约束只放开最后一段，跨 minor 就出界，很多人误以为它同时防住了大版本。",
        "解析器把所有约束求交后选最高可行版本，冲突时直接报错，不会悄悄降级到某个旧版本。",
        "锁文件记录完整依赖图与哈希，能复现一次装好的环境；约束文件只表达意图，无法复现。"
      ],
      "terms": [
        {
          "name": "约束集合",
          "def": "一组版本条件的集合，多个条件同时成立才算满足。"
        },
        {
          "name": "兼容释放约束",
          "def": "以波浪号等号开头的写法，锁住除最后一段外的所有段，只在最后一段放宽。"
        },
        {
          "name": "锁文件",
          "def": "记录直接与传递依赖的确切版本与哈希的文件，用于复现同一环境。"
        }
      ]
    },
    "principle": {
      "body": "版本比较不是字符串比较。标准把版本拆成发布段、预发布段、后发布段与开发段逐段比较，所以 1.10 大于 1.9，1.2.3rc1 小于 1.2.3，1.2.3.post1 大于 1.2.3。按文本比较会把 1.10 判成小于 1.9，这类错误在排序与筛选里会静默发生。\n\n解析器把根需求与每个候选携带的依赖约束全部收集起来求交集，在可行域里挑最高版本；交集为空就报解析失败并打印冲突链。它不会找个能凑合的旧版本装上，这是有意的：静默降级会让为什么线上与本地不同变成不可追查的问题。\n\n运算符差别最容易踩。前缀等号匹配允许 1.4.9 而拒绝 1.5.0；兼容释放约束要求至少两段，作用是 patch 可升、minor 必须停在原处；写只带下界不带上界的约束，等于宣布未来所有版本都兼容，上游一次破坏性发布会直接打挂安装，而报错点往往在别人的导入语句上，看不出与版本约束有关。\n\n约束与锁是两种产物。约束进版本控制、给人读，描述愿意接受的范围；锁记录一次解析的完整结果，含传递依赖的确切版本与哈希，描述这次装了什么。库应只发布约束，因为它无法预知使用方的其他依赖；应用应提交锁文件，因为运行环境需要复现。把整份冻结清单当锁文件是常见错位：它把环境里所有包都钉成精确等号，不含哈希也不区分直接依赖，换一台机器解析出的图可能不同。\n\n边界：预发布默认被排除，除非约束里显式写了预发布；平台标记不同的依赖会解析出不同结果，单平台生成的锁文件不保证跨平台复现；哈希校验只保证装到的字节没变，不保证版本选对。验证方式是对同一份约束做两次全新解析并比较结果，或检查锁文件里是否出现约束中从未写过的传递依赖。",
      "source": null,
      "pitfalls": [
        "依赖只写下界不设上限，上游发布不兼容大版本后安装直接失败，报错位置在别人的模块导入处。",
        "把整份环境冻结清单当锁文件提交，环境里无关的包也被钉死，换机器时解析结果并不一致。",
        "手改锁文件里的版本号绕过冲突，装出来的组合从未被解析器验证过，运行期才暴露问题。"
      ]
    },
    "objective": [
      {
        "id": "06-01-03-o1",
        "q": "依赖声明文件与锁文件的分工，下面哪种说法准确？",
        "options": [
          "声明写可接受范围供人读，锁文件写本次解析结果供机器复现",
          "两者内容应当完全一致，否则说明有一方写错了",
          "锁文件只对开发环境有效，发布后由使用方重新解析",
          "声明文件由工具生成，锁文件由人工维护"
        ],
        "answer": 0,
        "explain": "B 把两种产物当成同一份数据的两种写法；C 否认了锁文件在部署时的复现作用；D 把生成方向说反了，锁文件才是工具产出。A 对：一个是意图，一个是事实，两者本来就不该相同。",
        "tag": "concept"
      },
      {
        "id": "06-01-03-o2",
        "q": "约束写成兼容释放形式且带三段版本号时，允许安装的范围是什么？",
        "options": [
          "下界为该版本，上界到下一个大版本，minor 段可以升",
          "下界为该版本，且 minor 段固定，只允许补丁段上升",
          "只允许该版本一个精确匹配，其余全部拒绝",
          "下界为该版本，不设任何上界，任意未来版本都算满足"
        ],
        "answer": 1,
        "explain": "A 是两段写法的效果，放开 minor 需要只写两段；C 把兼容释放误当成精确匹配；D 忽略了它自带的上界。B 对：三段写法只放开最后一段，minor 被锁住。",
        "tag": "principle"
      },
      {
        "id": "06-01-03-o3",
        "q": "某库依赖只写了下界，上游发布移除旧接口的新大版本后，安装与运行分别会怎样？",
        "options": [
          "安装阶段报解析失败，因为约束与新版不兼容",
          "安装被自动锁定到旧大版本，因为解析器会回避大版本",
          "安装与运行都正常，只是运行时会收到弃用警告",
          "安装成功装上新版，运行到调用旧接口时抛 AttributeError"
        ],
        "answer": 3,
        "explain": "A 误判了约束语义，只写下界时新版并不冲突；B 描述的是解析器的猜测行为，实际不会回避；C 假设了兼容层存在。D 对：无上界约束让破坏性版本成为合法候选，故障推迟到运行期。",
        "tag": "pitfall"
      },
      {
        "id": "06-01-03-o4",
        "q": "约束为下界加小版本上界且未开启预发布，候选有 1.4.1、1.4.2、1.9.0rc1、1.9.0、2.0.0，最终装哪个？",
        "options": [
          "1.4.2，因为解析目标是取满足约束的最低版本",
          "1.9.0rc1，因为它是小于上界的最高版本",
          "1.9.0，因为它满足约束且是最高正式版本",
          "2.0.0，因为上界会被自动放宽以取最新版本"
        ],
        "answer": 2,
        "explain": "A 把解析目标当成最低版本，实际取最高可行；B 忽略了预发布默认被排除；D 假设上界会自动放宽，实际会被判为不满足。C 对：在可行域里取最高的正式版本。",
        "tag": "practice"
      },
      {
        "id": "06-01-03-o5",
        "q": "一个要发布到公共索引的库，与一个要部署到服务器的应用，锁定策略应当如何区分？",
        "options": [
          "两者都应提交锁文件，保证任何人装出的环境完全一致",
          "两者都不该提交锁文件，让解析器自由取最新版本",
          "库提交锁文件，应用只写宽范围约束以便灵活升级",
          "库只发布范围约束，应用提交锁文件并校验哈希"
        ],
        "answer": 3,
        "explain": "A 让库的锁文件与使用方的其他依赖直接冲突；B 放弃复现，线上版本随时间漂移；C 把两者对调，库锁死会让下游无解。D 对：谁承担运行环境，谁负责锁定。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "06-01-03-s1",
        "task": "写一个约束求值器：支持下界、上界、精确、不等与兼容释放五种写法，判断给定版本是否满足，并报告该约束是否缺少上界。",
        "scaffold": "import re\n\nVERSION_RE = re.compile(r'^(\\d+(?:\\.\\d+)*)(?:(a|b|rc)(\\d+))?$')\n\n\ndef parse(version: str):\n    # 在这里补完：拆出发布段元组与预发布等级\n    raise NotImplementedError\n\n\ndef satisfies(version: str, spec: str) -> bool:\n    # 在这里补完：按运算符分别比较\n    raise NotImplementedError\n\n\ndef has_upper_bound(spec: str) -> bool:\n    # 在这里补完：判断是否写了上界\n    raise NotImplementedError\n",
        "solution": "import re\n\nVERSION_RE = re.compile(r'^(\\d+(?:\\.\\d+)*)(?:(a|b|rc)(\\d+))?$')\nPRE_RANK = {'a': 0, 'b': 1, 'rc': 2}\nRELEASE_RANK = 3\n\n\ndef parse(version: str) -> tuple[tuple[int, ...], int, int]:\n    match = VERSION_RE.match(version.strip())\n    if not match:\n        raise ValueError(f'无法解析的版本号: {version}')\n    release = tuple(int(part) for part in match.group(1).split('.'))\n    if match.group(2) is None:\n        return release, RELEASE_RANK, 0\n    return release, PRE_RANK[match.group(2)], int(match.group(3))\n\n\ndef pad(release: tuple[int, ...], size: int) -> tuple[int, ...]:\n    return release + (0,) * (size - len(release))\n\n\ndef compare(left: str, right: str) -> int:\n    lr, lrank, lnum = parse(left)\n    rr, rrank, rnum = parse(right)\n    size = max(len(lr), len(rr))\n    key_l = (pad(lr, size), lrank, lnum)\n    key_r = (pad(rr, size), rrank, rnum)\n    if key_l \u003c key_r:\n        return -1\n    if key_l > key_r:\n        return 1\n    return 0\n\n\ndef compatible_upper(release: tuple[int, ...]) -> tuple[int, ...]:\n    if len(release) \u003c 2:\n        raise ValueError('兼容释放约束至少需要两段版本号')\n    head = release[:-1]\n    return head[:-1] + (head[-1] + 1,)\n\n\ndef satisfies(version: str, spec: str) -> bool:\n    parts = [part.strip() for part in spec.split(',') if part.strip()]\n    if not parts:\n        raise ValueError(f'空的约束: {spec}')\n    return all(satisfies_one(version, part) for part in parts)\n\n\ndef satisfies_one(version: str, spec: str) -> bool:\n    spec = spec.strip()\n    for operator in ('~=', '>=', '\u003c=', '==', '!=', '>', '\u003c'):\n        if spec.startswith(operator):\n            bound = spec[len(operator):].strip()\n            break\n    else:\n        raise ValueError(f'无法识别的约束: {spec}')\n\n    if operator == '~=':\n        release = parse(bound)[0]\n        upper = compatible_upper(release)\n        return compare(version, bound) >= 0 and compare(version, '.'.join(map(str, upper))) \u003c 0\n    if operator == '>=':\n        return compare(version, bound) >= 0\n    if operator == '\u003c=':\n        return compare(version, bound) \u003c= 0\n    if operator == '==':\n        return compare(version, bound) == 0\n    if operator == '!=':\n        return compare(version, bound) != 0\n    if operator == '>':\n        return compare(version, bound) > 0\n    return compare(version, bound) \u003c 0\n\n\ndef has_upper_bound(spec: str) -> bool:\n    parts = [part.strip() for part in spec.split(',') if part.strip()]\n    return any(part.startswith(('\u003c', '==', '~=')) for part in parts)\n\n\nif __name__ == '__main__':\n    cases = [\n        ('1.9.0', '>=1.4.2,\u003c2', True),\n        ('2.0.0', '>=1.4.2,\u003c2', False),\n        ('1.4.9', '~=1.4.2', True),\n        ('1.5.0', '~=1.4.2', False),\n        ('1.9.0rc1', '>=1.4.2', True),\n        ('1.4.1', '>=1.4.2', False),\n    ]\n    for version, spec, expected in cases:\n        got = satisfies(version, spec)\n        print(f'{spec:12s} {version:10s} -> {got} (期望 {expected})')\n        assert got is expected, f'{spec} 对 {version} 判断错误'\n    print('缺少上界:', [s for s, _ in [('>=1.2', None), ('~=1.4.2', None)] if not has_upper_bound(s)])\n",
        "checks": [
          "能否说清下界与上界各自的作用，以及只写下界为什么会把破坏性版本放进来",
          "兼容释放约束是否按三段与两段分别处理，而不是一律放开 minor",
          "比较函数是否对齐了不同长度的发布段，避免 1.10 被判成小于 1.9",
          "是否报告了缺少上界的约束，而不是只判断单次是否满足"
        ],
        "hints": [
          "先决定比较的键：发布段补零对齐后再比较，后缀单独比。",
          "兼容释放的上界由去掉最后一段再进一位得来，注意只保留到倒数第二段。"
        ]
      }
    ]
  },
  "06-01-04": {
    "concept": {
      "oneLine": "可编辑安装把源码目录接进导入路径，入口点在安装时生成一个可直接调用的命令。",
      "points": [
        "普通安装把 wheel 解压进 site-packages，源码是副本；可编辑安装让解释器继续从源码目录读代码。",
        "可编辑安装仍产出 wheel，只是内容变成接线装置，常见做法是写一个指向源码目录的路径配置文件。",
        "入口点把模块里的函数映射成安装后可执行命令，命令名与包名解耦，用户不必知道模块调用写法。",
        "可编辑安装只让源码生效，改了依赖列表或脚本声明仍要重新安装才会进入元数据。"
      ],
      "terms": [
        {
          "name": "可编辑安装",
          "def": "让源码目录直接参与导入、无需每次重建 wheel 的安装方式。"
        },
        {
          "name": "路径配置文件",
          "def": "放在 site-packages 里的文本文件，解释器初始化时把其中列出的路径加入搜索路径。"
        },
        {
          "name": "入口点",
          "def": "把命令名映射到模块内函数的元数据声明，安装后生成可执行包装脚本。"
        }
      ]
    },
    "principle": {
      "body": "这件事要拆成两条独立链路看：导入路径怎么来的，命令怎么来的。\n\n普通安装走标准构建流程，后端把源码打成 wheel，安装器解压进 site-packages，源码成了副本，改仓库文件不影响已装内容。可编辑安装走另一套钩子，后端产出的 wheel 里不是代码副本而是接线装置：常见做法是写入一个前缀特殊的路径配置文件，解释器启动、初始化 site-packages 时读取这些文件，把其中每行的路径追加到搜索路径，import 于是解析到源码目录。更严格的模式则装一个只暴露已声明包的导入钩子，行为更接近真实安装。\n\n入口点是另一条链路。元数据里的脚本表每项是命令名对模块内函数的映射。构建时写进 wheel 元数据，安装时安装器在虚拟环境的可执行目录生成一个很薄的包装脚本：导入模块、取出函数、调用它、把返回值交给退出函数。命令名因此能与包名完全不同，用户不必记模块运行写法，也不必猜脚本路径。\n\n两条链路的耦合点是元数据只在安装时写一次。可编辑安装让源码实时生效，但路径配置文件是安装当时的快照，包装脚本也是当时生成的。新增命令名、改依赖、改包包含规则都不会自动反映，必须重新安装。这就是那个高频现象：函数改完马上生效，新加的命令却找不到。\n\n边界：路径配置把整个源码目录塞进搜索路径，目录里本不该暴露的辅助脚本也变成可导入模块；当前工作目录若排在其前，本地同名目录仍可能抢先。虚拟环境被移动后，包装脚本里记录的解释器路径失效。验证：用导入对象的文件属性判断读的是源码还是副本；用安装器的文件清单看记录的是路径配置还是真实模块目录；读发行版元数据里的入口点，确认声明已落进去。",
      "source": null,
      "pitfalls": [
        "在脚本表里新增命令后没重装，可执行目录里找不到该命令，反复检查代码却看不出问题。",
        "可编辑安装期间新增了依赖，以为会自动装上，实际元数据未更新，运行时导入报错。",
        "把源码目录整体接进搜索路径后，目录里的临时脚本也变成可导入模块，与真实安装行为出现偏差。"
      ]
    },
    "objective": [
      {
        "id": "06-01-04-o1",
        "q": "可编辑安装与普通安装的根本差别在哪里？",
        "options": [
          "可编辑安装跳过了构建步骤，不产生任何 wheel 文件",
          "可编辑安装让导入指向源码目录，普通安装导入的是复制到 site-packages 的副本",
          "可编辑安装只对开发期依赖生效，运行期依赖仍走副本",
          "可编辑安装把源码编译成字节码缓存，因此启动更快"
        ],
        "answer": 1,
        "explain": "A 忽略了可编辑安装同样产出 wheel 这一事实；C 编造了依赖类型之间的区分；D 把字节码缓存当本质差别，普通安装同样会生成缓存。B 对：差别在导入最终指向哪份代码。",
        "tag": "concept"
      },
      {
        "id": "06-01-04-o2",
        "q": "兼容式可编辑安装靠什么机制让导入找到源码？",
        "options": [
          "把源码文件硬链接进 site-packages，形成透明副本",
          "在 site-packages 里为每个模块文件放一个符号链接",
          "修改配置文件，让构建时把源码目录写进包数据",
          "写一个路径配置文件，解释器初始化时把源码目录加入搜索路径"
        ],
        "answer": 3,
        "explain": "A 与 B 都不是该模式的做法，硬链接与符号链接在跨盘与环境迁移时也不成立；C 改的是构建输入，不会影响导入路径。D 对：路径配置在解释器启动阶段被解析。",
        "tag": "principle"
      },
      {
        "id": "06-01-04-o3",
        "q": "项目用可编辑安装开发，你在脚本表里加了一个新命令，重开终端后提示命令不存在，最可能的原因？",
        "options": [
          "包装脚本只在安装时生成，需要重新执行一次可编辑安装",
          "命令名与包名不同，必须同名才会生成包装器",
          "终端没有重新加载环境变量，重启系统即可解决",
          "新命令需要手动加执行权限才会出现在可执行目录"
        ],
        "answer": 0,
        "explain": "B 与事实相反，入口点的意义正是解耦命令名与包名；C 把元数据问题误判为环境变量问题；D 针对已有脚本的权限，不是命令缺失。A 对：元数据与包装器都在安装时落盘。",
        "tag": "pitfall"
      },
      {
        "id": "06-01-04-o4",
        "q": "可编辑安装完成后执行一句打印模块文件属性的命令，输出指向仓库内的源码文件，这说明什么？",
        "options": [
          "安装失败，正常情况下应指向 site-packages 内的副本",
          "源码被复制进了 site-packages，只是打印的路径有误",
          "可编辑安装生效，导入直接解析到源码目录",
          "解释器命中了当前工作目录的同名模块，与安装无关"
        ],
        "answer": 2,
        "explain": "A 用普通安装的预期来判断可编辑安装；B 与文件属性的含义矛盾，副本会显示 site-packages 路径；D 只在工作目录恰好含同名目录时成立，而这正是要避免的巧合。C 对。",
        "tag": "practice"
      },
      {
        "id": "06-01-04-o5",
        "q": "团队要在容器镜像里部署服务，同时希望本地开发时改代码立刻生效，怎么安排最合适？",
        "options": [
          "开发环境用可编辑安装，镜像构建时用普通安装并锁定版本",
          "两处都用可编辑安装，镜像运行时挂载源码目录即可",
          "两处都用普通安装，开发时每次改完重新构建 wheel",
          "开发用普通安装，镜像里用可编辑安装以减小体积"
        ],
        "answer": 0,
        "explain": "B 让镜像依赖外部挂载，产物不自包含；C 把开发期变得低效，没有利用可编辑安装；D 把两种方式的适用场景对调。A 对：开发要迭代速度，部署要可复现的固定产物。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "06-01-04-s1",
        "task": "为一个 src 布局的包补上命令行入口声明，并写脚本读取该声明、按文件路径导入目标函数、调用它并核对返回码，验证声明与实现是否对得上。",
        "scaffold": "from pathlib import Path\n\nROOT = Path.cwd() / 'entrypoint-demo'\n\n\ndef write_layout() -> Path:\n    # 在这里补完：写出配置文件、src 下的包与命令行模块\n    raise NotImplementedError\n\n\ndef read_scripts(path: Path) -> dict[str, str]:\n    # 在这里补完：从脚本表段取出命令名到目标的映射\n    raise NotImplementedError\n\n\nif __name__ == '__main__':\n    write_layout()\n",
        "solution": "import importlib.util\nimport sys\nfrom pathlib import Path\n\nROOT = Path.cwd() / 'entrypoint-demo'\n\nPYPROJECT = '''[build-system]\nrequires = [\"setuptools>=68\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"wordcount-cli\"\nversion = \"0.1.0\"\nrequires-python = \">=3.9\"\n\n[project.scripts]\nwc-demo = \"wordcount.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n'''\n\nCLI_PY = '''from __future__ import annotations\n\nimport sys\n\n\ndef main(argv: list[str] | None = None) -> int:\n    args = sys.argv[1:] if argv is None else argv\n    text = \" \".join(args)\n    print(len(text.split()))\n    return 0\n'''\n\nINIT_PY = '__version__ = \"0.1.0\"\\n'\n\n\ndef write_layout() -> Path:\n    files = {\n        ROOT / 'pyproject.toml': PYPROJECT,\n        ROOT / 'src' / 'wordcount' / '__init__.py': INIT_PY,\n        ROOT / 'src' / 'wordcount' / 'cli.py': CLI_PY,\n    }\n    for path, text in files.items():\n        path.parent.mkdir(parents=True, exist_ok=True)\n        path.write_text(text, encoding='utf-8')\n    return ROOT\n\n\ndef read_scripts(path: Path) -> dict[str, str]:\n    section = ''\n    scripts: dict[str, str] = {}\n    for raw in path.read_text(encoding='utf-8').splitlines():\n        line = raw.strip()\n        if line.startswith('[') and line.endswith(']'):\n            section = line[1:-1]\n            continue\n        if section == 'project.scripts' and '=' in line:\n            name, _, target = line.partition('=')\n            scripts[name.strip()] = target.strip().strip('\"')\n    return scripts\n\n\ndef load_callable(target: str):\n    module_name, _, func_name = target.partition(':')\n    path = ROOT / 'src' / Path(*module_name.split('.')).with_suffix('.py')\n    spec = importlib.util.spec_from_file_location(module_name, path)\n    if spec is None or spec.loader is None:\n        raise ImportError(f'无法按路径加载 {path}')\n    module = importlib.util.module_from_spec(spec)\n    sys.modules[module_name] = module\n    spec.loader.exec_module(module)\n    return getattr(module, func_name)\n\n\nif __name__ == '__main__':\n    write_layout()\n    scripts = read_scripts(ROOT / 'pyproject.toml')\n    print('声明入口点:', scripts)\n    assert scripts, '脚本表为空'\n    for command, target in scripts.items():\n        func = load_callable(target)\n        code = func(['hello', 'entry', 'point'])\n        print(f'{command} -> {target} 字数已打印，返回码 {code}')\n        assert code == 0, '入口函数返回码非零'\n",
        "checks": [
          "能否说清可编辑安装改变的是导入路径，而入口点包装器只在安装时生成",
          "脚本表是否写成命令名等于模块冒号函数的映射形式",
          "验证脚本是否真的调用到函数并检查返回码，而不是只打印配置文本",
          "包文件是否在 src 下并由包发现规则声明，避免被其他目录顺手导入"
        ],
        "hints": [
          "入口点本身只是字符串映射，真正的调用发生在生成的包装脚本里。",
          "没有执行安装动作时，可以按文件路径导入模块来模拟包装脚本取函数这一步。"
        ]
      }
    ]
  },
  "06-01-05": {
    "concept": {
      "oneLine": "把可选能力写成 extras，谁需要谁勾选，运行时依赖只留主路径真正必需的部分。",
      "points": [
        "可选依赖表里的每个键是一个组，装包时用方括号勾选，未勾选的组不进入解析也不被安装。",
        "这些组在元数据里表现为带标记的依赖条目，安装器据此决定是否把它并入根需求集合。",
        "运行时依赖越少，镜像越小、构建失败面越窄、被传递依赖拖入的风险越低。",
        "平台相关差异用环境标记表达，而不是造一个只在该平台生效的组。"
      ],
      "terms": [
        {
          "name": "可选依赖组",
          "def": "一组按需安装的依赖，安装时以包名加方括号的形式勾选。"
        },
        {
          "name": "环境标记",
          "def": "依赖项后面附加的条件表达式，按解释器版本或平台决定是否适用。"
        },
        {
          "name": "传递依赖",
          "def": "不由你直接声明、而是被你的依赖带进来的包。"
        }
      ]
    },
    "principle": {
      "body": "依赖分层的收益与代价不对称：作者多加一行依赖，成本由所有使用者承担，而使用者可能只需要其中一小块能力。可选依赖表提供了按需分配的手段。\n\n机制分三步。声明阶段，可选依赖表下每个键是一个组名，值是依赖列表。元数据阶段，后端写出两类信息：一组列出所有组名，另一组把每条可选依赖变成带条件标记的依赖条目，标记内容是组名等于某个值。解析阶段，安装器处理带组名的请求时把该组依赖并入根需求一起求交，未勾选的组根本不进入集合，既不解析也不安装；多个组并列时是并集，可以叠加。\n\n价值在部署侧最明显：运行时只留必需的包，镜像体积、漏洞命中数、构建时长一起下降；某个重依赖在目标平台没有可用轮子时，也只有勾选了对应组的安装失败，基础安装仍可用。这条隔离性本身就是分层的主要理由。\n\n代价有三条。组只表达装或不装，不表达版本差异化约束，同一依赖在不同组给出不同范围会导致解析冲突；组名会被规范化处理，团队写法不统一时容易出现勾了却不生效；最常被忽视的是判断标准——某依赖该不该进运行时，看的是主导入路径是否需要它，而不是这个功能重不重要。测试框架、文档生成器、类型检查器都只在开发期使用，放进运行期依赖会让每个使用者为永远不会跑起来的流程付出安装成本与冲突风险。\n\n平台差异应交给环境标记，因为它是同一能力在不同平台上的实现选择，不是可选项。验证：安装后读该发行版的依赖元数据，应看到带条件标记的条目；分别对不带组名与带组名做一次试运行安装，对比将要安装的集合；未勾选时导入该可选模块应得到模块缺失错误，而不是静默降级。",
      "source": null,
      "pitfalls": [
        "把测试框架与文档生成器写进运行期依赖，所有使用者都要为一套开发期工具承担安装成本与冲突风险。",
        "多个组对同一依赖给出不同版本范围，解析器求交失败，安装报错却指向与功能无关的位置。",
        "用可选组表达平台差异，在错误平台上勾选后装到不可用的实现，环境标记才是该语义的正确工具。"
      ]
    },
    "objective": [
      {
        "id": "06-01-05-o1",
        "q": "运行期依赖表与可选依赖表的本质区别是什么？",
        "options": [
          "前者只能写版本约束，后者可以写任意字符串",
          "前者由安装器处理，后者由构建后端在打包时安装",
          "前者是所有安装都带的必需依赖，后者是被勾选才进入解析的依赖组",
          "前者用于库，后者用于应用，二者不可同时出现在一个项目里"
        ],
        "answer": 2,
        "explain": "A 编造了语法差异，两者都写标准依赖表达式；B 混淆了构建期与安装期，可选依赖同样在安装时处理；D 给项目类型划了不存在的界线。C 对：区别在于是否需要被勾选。",
        "tag": "concept"
      },
      {
        "id": "06-01-05-o2",
        "q": "执行带组名的安装请求时，安装器对该组的处理方式是什么？",
        "options": [
          "把该组依赖并入根需求，与包本身一起交给解析器求交",
          "先装包本身，装完再单独解析该组，两组约束互不影响",
          "忽略组名，把元数据里所有可选依赖都装上",
          "只读取该组的版本约束，实际安装由包内的运行期代码触发"
        ],
        "answer": 0,
        "explain": "B 把一次解析拆成两次，实际是同一次求解；C 会让多余依赖被装上，与未勾选时的行为矛盾；D 把安装时机挪到运行期，元数据不会在运行时驱动安装。A 对：一次求交覆盖全部生效约束。",
        "tag": "principle"
      },
      {
        "id": "06-01-05-o3",
        "q": "某库把测试框架写进了运行期依赖，最直接的后果是什么？",
        "options": [
          "测试框架会被装进环境，但不会影响其他依赖的解析",
          "每个使用者都被迫安装测试框架，并可能与自身依赖产生版本冲突",
          "构建 wheel 时测试框架会被打进产物，导致体积变大",
          "测试框架只在该库被直接安装时生效，作为传递依赖时被跳过"
        ],
        "answer": 1,
        "explain": "A 低估了影响，多一个包就多一份约束与冲突面；C 混淆了元数据依赖与产物内容，依赖不会被打进 wheel；D 编造了安装方式差异，传递依赖同样会触发。B 对。",
        "tag": "pitfall"
      },
      {
        "id": "06-01-05-o4",
        "q": "读出的依赖元数据里有两条：一条是 httpx 的约束，另一条是带 dev 条件标记的 pytest；在未勾选 dev 的环境里导入 pytest 会怎样？",
        "options": [
          "正常导入，因为元数据里已经记录了 pytest",
          "导入成功但功能受限，pytest 以延迟加载方式存在",
          "元数据读取本身就失败，因为条件标记语法不被支持",
          "抛模块缺失错误，因为该条目未被解析安装"
        ],
        "answer": 3,
        "explain": "A 把元数据里有当成环境里有，两者是不同层；B 编造了延迟加载行为；C 与事实相反，带标记的条目可被正常读出。D 对：标记为假的条目不会进入安装集合。",
        "tag": "practice"
      },
      {
        "id": "06-01-05-o5",
        "q": "一个服务同时支持两种数据库驱动，应当如何组织依赖？",
        "options": [
          "两个驱动都写进运行期依赖，运行时再决定用哪个",
          "把驱动放进两个可选组，部署时按数据库类型勾选对应的一个",
          "造一个名为 platform 的可选组，在其内部按操作系统分支给出不同驱动",
          "两个驱动都不声明，让运维在容器里手动安装"
        ],
        "answer": 1,
        "explain": "A 让每个部署都装两套驱动，冲突与体积都翻倍；C 用可选组承担平台分支，环境标记才是该语义；D 让依赖脱离清单，环境不可复现。B 对：能力选择交给部署方勾选。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "06-01-05-s1",
        "task": "为支持多后端的包设计可选依赖分组，并写脚本从配置里反推出包名，检查是否有开发期工具混进了运行期依赖。",
        "scaffold": "from pathlib import Path\n\nROOT = Path.cwd() / 'extras-demo'\nDEV_ONLY = {'pytest', 'mypy', 'ruff', 'coverage'}\n\n\ndef parse_section(text: str, name: str) -> dict[str, list[str]]:\n    # 在这里补完：取出指定段落里的键与依赖列表\n    raise NotImplementedError\n\n\ndef dep_name(spec: str) -> str:\n    # 在这里补完：从依赖表达式里取出包名，去掉版本与附加标签\n    raise NotImplementedError\n\n\nif __name__ == '__main__':\n    print(ROOT)\n",
        "solution": "from pathlib import Path\n\nROOT = Path.cwd() / 'extras-demo'\nDEV_ONLY = {'pytest', 'mypy', 'ruff', 'coverage'}\n\nPYPROJECT = '''[project]\nname = \"report-kit\"\nversion = \"0.1.0\"\nrequires-python = \">=3.9\"\ndependencies = [\"httpx>=0.27\"]\n\n[project.optional-dependencies]\npdf = [\"reportlab>=4.0\"]\npostgres = [\"psycopg[binary]>=3.1\"]\ndev = [\"pytest>=8\", \"mypy>=1.10\"]\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n'''\n\n\ndef parse_section(text: str, name: str) -> dict[str, list[str]]:\n    current = ''\n    result: dict[str, list[str]] = {}\n    for raw in text.splitlines():\n        line = raw.strip()\n        if line.startswith('[') and line.endswith(']'):\n            current = line[1:-1]\n            continue\n        if current != name or '=' not in line:\n            continue\n        key, _, value = line.partition('=')\n        items = [part.strip().strip('\"').strip(\"'\") for part in value.strip('[] ').split(',')]\n        result[key.strip()] = [item for item in items if item]\n    return result\n\n\ndef dep_name(spec: str) -> str:\n    cut = len(spec)\n    for sep in '\u003c>=!~[; ':\n        pos = spec.find(sep)\n        if pos != -1:\n            cut = min(cut, pos)\n    return spec[:cut].strip().lower()\n\n\ndef main() -> int:\n    ROOT.mkdir(parents=True, exist_ok=True)\n    path = ROOT / 'pyproject.toml'\n    path.write_text(PYPROJECT.strip() + '\\n', encoding='utf-8')\n    text = path.read_text(encoding='utf-8')\n\n    runtime = parse_section(text, 'project').get('dependencies', [])\n    extras = parse_section(text, 'project.optional-dependencies')\n    names = {group: [dep_name(d) for d in deps] for group, deps in extras.items()}\n    leaked = sorted(dep_name(d) for d in runtime if dep_name(d) in DEV_ONLY)\n\n    print('运行期依赖:', [dep_name(d) for d in runtime])\n    print('可选组:', names)\n    print('开发期工具泄漏:', leaked or '无')\n\n    assert not leaked, f'开发期工具不应进入运行期依赖: {leaked}'\n    assert 'pdf' in extras and 'postgres' in extras, '缺少预期的可选组'\n    assert 'pytest' in names.get('dev', []), 'dev 组未包含测试依赖'\n    return 0\n\n\nif __name__ == '__main__':\n    raise SystemExit(main())\n",
        "checks": [
          "运行期依赖里是否只剩主导入路径真正需要的包",
          "每个可选能力是否各自成组，组名能直接说明用途",
          "校验脚本是否从依赖表达式反推出包名并检查泄漏，而不是硬编码期望结果",
          "能否说明平台差异为什么应当用环境标记而不是新建可选组"
        ],
        "hints": [
          "先问一句：不装这个包，程序的主流程还能不能跑起来。",
          "可选组名会成为安装命令方括号里的词，越短越不容易写错。"
        ]
      }
    ]
  },
  "06-01-06": {
    "concept": {
      "oneLine": "多个索引之间是候选并集而非优先级链，装到哪个包由版本比较决定。",
      "points": [
        "主索引与附加索引共同贡献候选，安装器把候选合起来按版本挑选，配置顺序不构成优先级。",
        "配置来源有层级：命令行高于环境变量，环境变量高于配置文件，查询工具能看到最终生效值。",
        "同名包在不同索引版本不同时，胜出的是版本更高者，这正是依赖混淆攻击的入口。",
        "把候选收敛到单一可信源并配合哈希校验，才能让装的是哪个字节变成可验证事实。"
      ],
      "terms": [
        {
          "name": "简单索引协议",
          "def": "索引通过约定路径与格式列出某个包全部可下载文件的约定，安装器据此收集候选。"
        },
        {
          "name": "依赖混淆",
          "def": "利用同名包在公共源发布更高版本，诱导配置了多源的安装器装到攻击者版本。"
        },
        {
          "name": "哈希锁定",
          "def": "在依赖清单里固定每个文件的内容哈希，安装时逐项比对。"
        }
      ]
    },
    "principle": {
      "body": "安装流程分收集与求解两段。收集阶段针对每个包名向所有已配置索引请求该包的页面，页面列出文件名与链接；求解阶段把候选按版本、平台标签与二进制偏好排序，取满足约束的最高版本再下载。两段分开是理解一切现象的前提。\n\n关键点：主索引与附加索引贡献的是同一个候选池，配置顺序不构成优先级，安装器不会先查主源、找到就停。把它当主备关系是误解的来源。一个包最终来自哪个索引，取决于哪个索引提供了更高的可行版本，而版本比较是全局的、与来源无关。\n\n于是依赖混淆成立：内部索引里某个内部包是 1.2.0，公共索引上有人抢注同名包并发布 9.9.9，配置了附加索引的机器就会装上公共那份。攻击者不需要攻破内部索引，只要赢下版本号比较。这与包是否知名无关，只与命名空间是否重叠有关。\n\n配置本身有多层来源：命令行最高，其次是带固定前缀的环境变量，最后是配置文件按虚拟环境内、用户级、系统级逐级读取。流水线里常见事故是命令行覆盖与配置文件叠加，两者都生效但方向不同。查询工具会打印实际读取了哪些文件与每个键的最终值，这是排查第一步而不是猜。\n\n收敛风险有三种取舍。单源：只配一个内部索引，由它代理上游并缓存，版本比较只发生在一个池里。禁索引加本地链接：把可安装文件限定在本地目录或文件服务器，攻击面变成谁能写那个目录。双源加哈希锁定：清单里写死每个文件的哈希，候选被替换时下载失败，代价是每次升级都要同步更新哈希。验证：查询工具看生效值与来源文件；下载日志看实际请求的主机与最终链接。",
      "source": null,
      "pitfalls": [
        "把附加索引当成主备关系，以为主源命中就不会再查备源，实际候选被合并后按版本取胜。",
        "只配镜像而不限制索引数量，同名包在公共源有更高版本时被静默装走，事后无从察觉。",
        "把索引凭证直接写进仓库里的配置文件或地址，凭证随代码一起扩散。"
      ]
    },
    "objective": [
      {
        "id": "06-01-06-o1",
        "q": "主索引与附加索引同时配置时，两者的关系是什么？",
        "options": [
          "主备关系，主源命中后不再查询备源",
          "覆盖关系，后者完全替换前者的候选列表",
          "互斥关系，同时配置会导致安装直接失败",
          "并集关系，两处候选合并后按版本统一挑选"
        ],
        "answer": 3,
        "explain": "A 是流传最广的误解，安装器不做短路；B 与行为相反，附加索引是追加而非替换；C 编造了互斥限制，两者可以共存。D 对：候选池合并，胜负由版本决定。",
        "tag": "concept"
      },
      {
        "id": "06-01-06-o2",
        "q": "安装器从多个索引收集到同一包的候选后，按什么规则决定装哪一个？",
        "options": [
          "按配置文件中索引出现的先后，先出现的优先",
          "按版本与平台标签排序，取满足约束的最高可行版本",
          "按文件体积，优先选体积最小的可下载文件",
          "按上传时间，优先选最早发布的稳定版本"
        ],
        "answer": 1,
        "explain": "A 与并集语义矛盾，顺序不参与排序；C 编造了体积偏好；D 与解析目标相反，默认取最高版本而非最早。B 对：候选被统一排序，来源不进入比较。",
        "tag": "principle"
      },
      {
        "id": "06-01-06-o3",
        "q": "内部包在内部索引是 1.2.0，公共索引上有人抢注同名包并发布 9.0.0，机器又把公共源配成附加索引，安装会怎样？",
        "options": [
          "装 1.2.0，因为内部源写在主索引位置具有优先权",
          "安装失败，同名包在多源出现会触发冲突保护",
          "装 9.0.0，因为候选合并后公共源版本更高",
          "随机选择，取决于安装器当次的请求顺序"
        ],
        "answer": 2,
        "explain": "A 把配置位置当优先级，候选并不按来源排序；B 编造了不存在的保护机制；D 把确定性行为说成随机，解析结果可复现。C 对：版本比较决定胜负，这正是混淆攻击成立的原因。",
        "tag": "pitfall"
      },
      {
        "id": "06-01-06-o4",
        "q": "查询配置时看到系统级文件里有主索引地址，环境变量里也有同名键，最终生效的是哪个？",
        "options": [
          "环境变量那份，环境变量层级高于配置文件",
          "配置文件那份，系统级配置的层级最高",
          "两者拼接成一个索引列表同时生效",
          "报错退出，因为同一个键不能出现在两个来源"
        ],
        "answer": 0,
        "explain": "B 把层级顺序弄反，系统级配置文件属于较低层级；C 混淆了单个键的覆盖与列表型键的追加；D 与事实不符，重叠的键会被覆盖而非报错。A 对：命令行为首，环境变量次之，配置文件最低。",
        "tag": "practice"
      },
      {
        "id": "06-01-06-o5",
        "q": "企业内部要保证只会装到内部制品库的包，同时仍能使用公共包，最稳的配置方式是什么？",
        "options": [
          "主索引指公共源，附加索引指内部源，靠内部版本号更高取胜",
          "同时配置多个公共镜像，按延迟从低到高排列",
          "只配一个内部索引并由它代理上游，或禁用索引改用受控链接",
          "不限制索引，改为在构建后人工核对已装包的来源"
        ],
        "answer": 2,
        "explain": "A 让公共源成为候选池的一部分，正是抢注攻击的目标形态；B 增加候选池数量，风险更高；D 把校验推到事后，此时恶意包已进入环境。C 对：把候选池收敛到一个可信来源。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "06-01-06-s1",
        "task": "写脚本读取环境变量与配置文件里的索引设置，合并出最终生效的索引列表，并在索引数量大于一时给出候选池被合并的风险提示。",
        "scaffold": "import configparser\nimport os\nimport sys\nfrom pathlib import Path\n\n\ndef read_config() -> dict[str, str]:\n    # 在这里补完：按平台定位配置文件并读取 global 段\n    raise NotImplementedError\n\n\ndef split_indexes(value: str) -> list[str]:\n    # 在这里补完：把可能含空白的多地址拆成列表\n    raise NotImplementedError\n\n\ndef main() -> int:\n    # 在这里补完：环境变量覆盖配置文件，输出索引与风险状态\n    return 0\n\n\nif __name__ == '__main__':\n    raise SystemExit(main())\n",
        "solution": "import configparser\nimport os\nimport sys\nfrom pathlib import Path\n\nENV_KEYS = {'PIP_INDEX_URL': 'index_url', 'PIP_EXTRA_INDEX_URL': 'extra_index_url'}\n\n\ndef config_candidates() -> list[Path]:\n    home = Path.home()\n    if sys.platform.startswith('win'):\n        appdata = Path(os.environ.get('APPDATA', home / 'AppData' / 'Roaming'))\n        return [appdata / 'pip' / 'pip.ini']\n    return [home / '.config' / 'pip' / 'pip.conf', Path('/etc/pip.conf')]\n\n\ndef read_config() -> dict[str, str]:\n    merged: dict[str, str] = {}\n    parser = configparser.ConfigParser()\n    for path in config_candidates():\n        if not path.is_file():\n            continue\n        parser.read(path, encoding='utf-8')\n        if parser.has_section('global'):\n            for key, value in parser.items('global'):\n                merged.setdefault(key.replace('-', '_'), value)\n    return merged\n\n\ndef split_indexes(value: str) -> list[str]:\n    return [item for item in value.replace('\\n', ' ').split() if item]\n\n\ndef main() -> int:\n    from_config = read_config()\n    from_env = {ENV_KEYS[key]: value for key, value in os.environ.items() if key in ENV_KEYS}\n    effective = {**from_config, **from_env}\n\n    primary = split_indexes(effective.get('index_url', 'https://pypi.org/simple'))\n    extras = split_indexes(effective.get('extra_index_url', ''))\n    total = primary + extras\n\n    print('生效来源:', '环境变量' if from_env else '配置文件或默认值')\n    print('主索引:', primary)\n    print('附加索引:', extras)\n    print('候选池大小:', len(total))\n    if len(total) > 1:\n        print('风险: 候选池由多个索引合并，同名包按版本取胜，需哈希锁定或收敛为单源')\n    else:\n        print('状态: 单一候选池，来源可控')\n    return 0\n\n\nif __name__ == '__main__':\n    raise SystemExit(main())\n",
        "checks": [
          "是否区分了主索引与附加索引，并说明二者是候选并集",
          "是否同时读取环境变量与配置文件，并体现前者覆盖后者",
          "多索引时是否给出可执行的风险提示，而不是只打印配置",
          "在没有配置文件的环境里脚本是否仍能正常输出"
        ],
        "hints": [
          "先确定生效值从哪来，再讨论风险；层级搞错时结论会反。",
          "索引数量大于一时，风险描述要点明版本比较决定胜负这一点。"
        ]
      }
    ]
  },
  "06-02-01": {
    "concept": {
      "oneLine": "用裸 assert 表达期望，失败时由 pytest 还原出参与比较的每个值",
      "points": [
        "测试文件与测试函数按命名约定被收集，函数名以 test_ 开头，文件名以 test_ 开头或 _test 结尾",
        "断言直接写 assert 表达式，不需要记 assertEqual 一类的专用方法名，也不需要继承基类",
        "断言重写只对 pytest 自己导入的模块生效，业务模块里的 assert 不会展开中间值",
        "pytest.raises 断言异常类型，pytest.approx 比较浮点，两者补上了裸 assert 表达不了的期望",
        "一条测试锁一个可观测行为，断言指向返回值、抛出的异常或副作用，而不是「函数没抛异常」"
      ],
      "terms": [
        {
          "name": "assert 重写",
          "def": "pytest 导入测试模块时改写 assert 的语法树，把子表达式结果存进临时变量，失败时打印出来"
        },
        {
          "name": "收集（collection）",
          "def": "pytest 按命名约定扫描指定路径，把文件里的测试函数展开成待执行用例列表的过程"
        },
        {
          "name": "pytest.raises",
          "def": "上下文管理器，要求块内抛出指定异常类型，否则该条测试判失败"
        },
        {
          "name": "可观测行为",
          "def": "调用方能看到的结果，包括返回值、抛出的异常以及对入参或外部状态的改动"
        }
      ]
    },
    "principle": {
      "body": "机制：pytest 收集用例时并不直接执行源码。它先用自带的导入钩子接管测试模块的 import，把源码读进来做语法树解析，把每个 assert 改写成等价代码：先把断言里每个子表达式的结果存到临时变量，再判断整体真假，失败时把临时变量交给断言解释器拼报告。所以失败输出里能看到 assert got == 7 下面还有 where 6 = got，6 是重写时截下来的。\n\n设计动因：unittest 需要为每种比较准备专用方法，assertEqual、assertIn 各管一摊，方法名要记、消息模板固定。裸 assert 写起来最省，但原生 assert 抛出的 AssertionError 只带表达式文本，运行时值全丢。重写让「写得最省」与「信息最全」同时成立，代价是收集期多一次解析，并且只对 pytest 导入的模块生效。\n\n约束与失效：三个地方会退化。python -O 或 PYTHONOPTIMIZE 下 assert 被编译器整段删除，测试变成空操作，全绿而一行没验，这是最危险的失效；断言写在被 import 的业务代码里，那部分不走重写，失败只剩裸 AssertionError；--assert=plain 关闭重写。另外 pytest.raises 只断异常类型，不查消息。\n\n可验证结论：测试里写 x = 1 后 assert x == 2，看输出有没有 where 展开；把同样断言搬进被 import 的 helper，输出退化成裸 AssertionError；加 --assert=plain 再跑，展开消失。三个对照做完，就能确定失败信息来自重写。",
      "source": null,
      "pitfalls": [
        "测试函数里只调用被测函数、不写断言，pytest 判为通过，用例数上涨但一行行为都没校验",
        "用 python -O 或 PYTHONOPTIMIZE 跑测试，裸 assert 被编译器删除，全绿是假象",
        "把断言写在被 import 的业务模块里，指望失败时看到值展开，实际只有一行 AssertionError",
        "写 assert result 或 assert True 代替与期望值的比较，失败后无法判断差在哪一侧"
      ]
    },
    "objective": [
      {
        "id": "06-02-01-o1",
        "q": "pytest 的裸 assert 与 unittest 的 assertEqual 相比，本质差别在哪",
        "options": [
          "pytest 要求改用 pytest.assertEqual，语义与 unittest 保持一致",
          "前者靠改写 assert 语句捕获中间值，后者靠专用方法显式传入期望与实际",
          "pytest 限制一条测试只能写一句断言，unittest 允许多句",
          "两者失败时都只打印异常栈，没有额外信息"
        ],
        "answer": 1,
        "explain": "A 把并不存在的 pytest.assertEqual 当成事实；C 编造了断言条数限制；D 忽略了重写带来的中间值展开。B 才对：pytest 在导入期改写 assert，unittest 依赖 assertEqual 这类方法把期望与实际一起传进去。",
        "tag": "concept"
      },
      {
        "id": "06-02-01-o2",
        "q": "pytest 能在失败信息里打印 where 6 = got 这类展开，靠的是哪一步",
        "options": [
          "运行时用 sys.settrace 逐行记录局部变量",
          "捕获 AssertionError 后用 inspect 重新执行参与比较的表达式",
          "导入测试模块时把 assert 节点改写成先保存中间值再判断",
          "CPython 在 -X dev 模式下自动附加的断言详情"
        ],
        "answer": 2,
        "explain": "A 描述的是调试器手段，pytest 默认不开 trace；B 会二次执行带副作用的表达式，遇到函数调用就行不通；D 把解释器开发模式的警告当成断言展开。C 对应导入期的语法树改写，是真实机制。",
        "tag": "principle"
      },
      {
        "id": "06-02-01-o3",
        "q": "下面哪段测试最可能跑绿却什么都没校验",
        "options": [
          "def test_a(): assert add(1, 2) == 3",
          "def test_b(): add(1, 2)",
          "def test_c(): assert is_ok(add(1, 2))",
          "def test_d(): assert add(1, 2) == 3, '加法结果错'"
        ],
        "answer": 1,
        "explain": "B 只调用不断言，任何返回值都能通过；A 与 D 都把结果和期望值绑在同一句断言里，D 还带了失败提示；C 至少断了布尔结果，虽然偏弱但不是空测试。所以只有 B 完全不校验。",
        "tag": "pitfall"
      },
      {
        "id": "06-02-01-o4",
        "q": "用 pytest 运行下面的测试文件，输出会是什么样\n\ndef test_sum():\n    got = sum([1, 2, 3])\n    assert got == 7",
        "options": [
          "失败，信息中含 assert 6 == 7 以及 where 6 = got",
          "通过，因为 assert 在测试函数内部不生效",
          "收集阶段报 SyntaxError，测试函数不允许有局部变量",
          "失败，但只打印 AssertionError，没有任何值展开"
        ],
        "answer": 0,
        "explain": "B 误解了函数内 assert 的语义；C 把「测试函数返回非 None 会被警告」误当成语法错误；D 忽略了 assert 重写。A 才对：6 与 7 都被截下来，失败信息里能直接看到 got 的值。",
        "tag": "practice"
      },
      {
        "id": "06-02-01-o5",
        "q": "一个函数正常时返回计算结果，非法输入时抛 ValueError，要同时锁住两种行为，最合适的写法是",
        "options": [
          "两个测试都用手工 try/except 加字符串比较异常消息",
          "只写正常返回值的断言，异常路径等覆盖率报告提示",
          "塞进一条测试，用 assert 判断捕获到的异常对象类型",
          "正常返回值用 assert，异常用 pytest.raises(ValueError) 单独断言"
        ],
        "answer": 3,
        "explain": "A 把异常类型降级成消息文本匹配，文案一改就误报；B 放弃异常路径，覆盖率只报这行没执行、不报行为错；C 在异常没发生时拿不到对象，一条测试混了两个失败原因。D 分工清楚，失败时一眼看出是哪类期望不成立。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "06-02-01-s1",
        "task": "为把分数字符串转成等级的函数补六条测试：覆盖 60、89、90 三个边界，再覆盖零分与非数字、越界两类非法输入；用裸 assert 与 pytest.raises 表达期望，运行 pytest 时每条失败都能看到具体值。",
        "scaffold": "# grades.py\n\ndef grade(score_text):\n    ...\n\n\n# test_grades.py\n# 在这里补测试：边界、正常值、异常路径各写几条，用 assert 与 pytest.raises\n",
        "solution": "'''把分数字符串转成等级，并用 pytest 逐条锁住边界与异常路径。'''\n\n\ndef grade(score_text):\n    try:\n        score = int(str(score_text).strip())\n    except ValueError as exc:\n        raise ValueError('非数字分数: {0!r}'.format(score_text)) from exc\n    if not 0 \u003c= score \u003c= 100:\n        raise ValueError('分数越界: {0}'.format(score))\n    if score >= 90:\n        return 'A'\n    if score >= 60:\n        return 'B'\n    return 'C'\n\n\ndef test_boundary_lowest_pass():\n    assert grade('60') == 'B'\n\n\ndef test_boundary_highest_below_a():\n    assert grade('89') == 'B'\n\n\ndef test_boundary_a():\n    assert grade('90') == 'A'\n\n\ndef test_zero_is_valid():\n    assert grade('0') == 'C'\n\n\ndef test_rejects_non_numeric():\n    import pytest\n    with pytest.raises(ValueError):\n        grade('abc')\n\n\ndef test_rejects_out_of_range():\n    import pytest\n    with pytest.raises(ValueError):\n        grade('101')\n\n\nif __name__ == '__main__':\n    test_boundary_lowest_pass()\n    test_boundary_highest_below_a()\n    test_boundary_a()\n    test_zero_is_valid()\n    test_rejects_non_numeric()\n    test_rejects_out_of_range()\n    print('all checks passed')",
        "checks": [
          "能否解释为什么 89 与 90 各写一条测试，而不是只测 90",
          "能否说出 pytest.raises 块里没有抛异常时，这条测试为什么会失败",
          "能否指出把 grade 挪进被 import 的业务模块后，失败信息会少掉哪一部分",
          "能否故意改错一个期望值，在输出里找到 where 子句并读出实际值"
        ],
        "hints": [
          "先写函数，边界取 59/60 与 89/90 两组，非法输入取非数字与 101",
          "异常用 pytest.raises(ValueError) 包住调用，不要在 except 里写 assert",
          "把某个期望值故意改错一次，观察失败输出里有没有中间值展开"
        ]
      }
    ]
  },
  "06-02-02": {
    "concept": {
      "oneLine": "用函数名声明依赖，由作用域决定这份准备做几次、给谁复用",
      "points": [
        "用 pytest.fixture 装饰一个函数，测试把它写成同名形参就是在声明依赖，pytest 负责调用并注入返回值",
        "作用域有 function、class、module、package、session 五档，决定实例创建几次与何时终结",
        "同一作用域内实例被缓存复用，yield 之后的代码在离开该作用域时执行，充当收尾",
        "fixture 可以互相依赖，依赖图决定建立与销毁的顺序；内层同名定义会覆盖外层定义",
        "复用粒度与隔离强度成反比，session 最省时间也最容易把状态带进下一条用例"
      ],
      "terms": [
        {
          "name": "fixture",
          "def": "由 pytest 管理的准备函数，测试按形参名请求，返回值或 yield 出的值被注入用例"
        },
        {
          "name": "作用域（scope）",
          "def": "function、class、module、package、session 五档，控制实例的创建次数与销毁时机"
        },
        {
          "name": "conftest.py",
          "def": "放在目录里的插件文件，其中的 fixture 对该目录及子目录可见，不需要显式 import"
        },
        {
          "name": "ScopeMismatch",
          "def": "短作用域的 fixture 与长作用域无法组合时抛出的错误，说明生命周期装不下对方"
        }
      ]
    },
    "principle": {
      "body": "机制：pytest 先收集用例，再逐条解析签名。它读形参名，逐个到 fixture 表里查定义，表由内建、插件、conftest.py 与测试模块按层级合并，内层覆盖外层。查到后把该 fixture 的形参也当依赖递归展开，得到有向无环图，按拓扑序建立实例。缓存键由作用域与定义点组成，所以同一作用域内同名 fixture 只算一次。作用域结束时按逆序销毁，yield 风格 fixture 在这一步被第二次 next，跑收尾段。\n\n设计动因：unittest 的 setUp 与 tearDown 绑在类上，粒度只有方法级与类级两档。fixture 把「准备什么」与「复用多久」拆成两个正交维度，还允许声明依赖，顺序由依赖图推出。代价是隐性：签名里看不出成本，session 级 fixture 建了连接池，全部用例挂在它上面，它出问题时失败面是整个会话。\n\n约束与失效：作用域不能反向依赖，function 级依赖 session 级可以，反过来触发 ScopeMismatch，因为短命实例活不过长命的。同名覆盖也会失效：模块里重定义 conftest 的 fixture，依赖它的其他 fixture 跟着换实现，看起来「只改了一个」。最危险的是长作用域 fixture 里放可变状态，同一份列表被所有用例共享，前一条改了，后一条读到脏数据，失败与否取决于执行顺序，单独跑反而通过。\n\n可验证结论：fixture 里打印 id(返回对象)，function 作用域每条用例一个新 id，module 作用域同模块内 id 相同；把 session fixture 的空列表在前一条用例里追加，后一条能读到，固定顺序必现。",
      "source": null,
      "pitfalls": [
        "session 级 fixture 返回可变列表或字典，用例原地修改后污染后续用例，顺序一变就失败",
        "在 function 级 fixture 里反向依赖更短生命周期的东西，触发 ScopeMismatch 才发现作用域有方向",
        "把断言写在 yield 之后，断言失败被算成收尾错误，真实失败信息被后置错误挤掉",
        "在模块里重定义同名 fixture 覆盖 conftest 版本，依赖它的其他 fixture 悄悄换了实现"
      ]
    },
    "objective": [
      {
        "id": "06-02-02-o1",
        "q": "关于 fixture 与 unittest 的 setUp，下面哪种说法成立",
        "options": [
          "fixture 只能写在 conftest.py 里，setUp 只能写在测试类里",
          "fixture 可按名被任意测试请求并跨模块复用，setUp 只对所在类的用例生效",
          "fixture 每条用例前必执行一次，setUp 才能按类复用",
          "两者都只能返回 None，准备数据必须写进模块级全局"
        ],
        "answer": 1,
        "explain": "A 把定义位置说死了，fixture 也能写在测试模块里；C 恰好把复用粒度说反；D 编造了返回值限制。B 对：fixture 靠形参名请求，可以跨模块共享，setUp 的作用范围绑在类上。",
        "tag": "concept"
      },
      {
        "id": "06-02-02-o2",
        "q": "一条用例同时请求 fixture a 和 b，而 b 依赖 a，pytest 建立与销毁这两个实例的顺序是",
        "options": [
          "按形参书写顺序建立，按同样顺序销毁",
          "先建立 b 再建立 a，销毁时先 a 后 b",
          "先建立 a 再建立 b，销毁时先 b 后 a",
          "按 fixture 名的字母序建立，销毁顺序不做保证"
        ],
        "answer": 2,
        "explain": "A 只看签名顺序，忽略了依赖图；B 把建立与销毁都弄反了；D 把字母序当成规则，pytest 从不这样排序。C 对：依赖先建，销毁按后进先出，这样 a 不会在 b 还需要它时先消失。",
        "tag": "principle"
      },
      {
        "id": "06-02-02-o3",
        "q": "session 级 fixture 返回一个空列表，用例 A 往里追加元素，用例 B 断言它为空。单独跑 B 通过，整套跑 B 失败，根因是",
        "options": [
          "session fixture 的实例在整个会话内共享，A 的修改留在同一个列表对象上",
          "用例 B 的断言写错了，应该断言长度大于零",
          "pytest 对 fixture 返回值做了深拷贝，B 拿到的是 A 改过的副本",
          "执行顺序被随机化，B 一定排在 A 前面"
        ],
        "answer": 0,
        "explain": "B 把症状当成原因，断言本身没错；C 说反了，pytest 不做拷贝，正因为不拷贝才会串味；D 与「单独跑通过、整套跑失败」的现象矛盾。A 对：共享同一个可变对象才是根因。",
        "tag": "pitfall"
      },
      {
        "id": "06-02-02-o4",
        "q": "同一模块内依次执行下面两条用例，日志列表的最终内容与 test_two 的结果是\n\nimport pytest\n\nlog = []\n\n@pytest.fixture(scope='module')\ndef box():\n    log.append('setup')\n    yield []\n    log.append('teardown')\n\ndef test_one(box):\n    box.append(1)\n\ndef test_two(box):\n    assert box == []",
        "options": [
          "log 为 setup、teardown、setup、teardown，test_two 通过",
          "log 为 setup，test_two 失败",
          "log 为 setup、teardown，test_two 通过",
          "log 为 setup，test_two 通过，因为 box 被重新创建"
        ],
        "answer": 1,
        "explain": "A 是 function 作用域才会出现的四次日志；C 的 teardown 要等模块结束才发生，此刻还没写；D 自相矛盾，重新创建会再写一次 setup。B 对：module 作用域复用同一个实例，而且不会重置内容。",
        "tag": "boundary"
      },
      {
        "id": "06-02-02-o5",
        "q": "一个建连耗时较长的数据库连接被多条只读用例共用，而每条用例还会各自插入数据，最合适的做法是",
        "options": [
          "session 级 fixture 返回连接，所有用例共用同一事务，插入互相可见",
          "module 级 fixture 返回连接，靠固定测试顺序避开插入冲突",
          "模块顶层建连接放进全局变量，fixture 直接返回它",
          "每条用例自建连接、用完关闭，牺牲时间换隔离"
        ],
        "answer": 3,
        "explain": "A 让写入互相可见，用例之间会串数据；B 依赖执行顺序，顺序一变就冲突；C 把连接放到 import 期，收集阶段就连库，失败面更大。D 用时间换确定性，是这个场景该付的代价。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "06-02-02-s1",
        "task": "用 module 级 fixture 提供共享配置、function 级 fixture 提供每条用例独立的累加器，并用一个创建日志证明：配置只建一次，累加器每条用例各建一次且互不继承。",
        "scaffold": "import pytest\n\nCREATED = []\n\n\n@pytest.fixture(scope='module')\ndef config():\n    ...\n\n\n@pytest.fixture()\ndef box(config):\n    ...\n\n\n# 在这里补三条用例：起始为零、累加生效、互不共享\n",
        "solution": "'''演示 fixture 的作用域粒度：module 复用、function 隔离。'''\nimport pytest\n\nCREATED = []\n\n\n@pytest.fixture(scope='module')\ndef config():\n    CREATED.append('config')\n    return {'step': 3}\n\n\n@pytest.fixture()\ndef box(config):\n    CREATED.append('box')\n    data = {'value': 0, 'step': config['step']}\n    yield data\n    data.clear()\n\n\ndef test_box_starts_empty(box):\n    assert box['value'] == 0\n\n\ndef test_box_accumulates(box):\n    box['value'] += box['step']\n    assert box['value'] == 3\n\n\ndef test_box_is_not_shared(box):\n    assert box['value'] == 0\n\n\ndef test_config_created_once_so_far():\n    assert CREATED.count('config') == 1\n\n\nif __name__ == '__main__':\n    print('run with: pytest -q --setup-show')",
        "checks": [
          "能否说出 config 只在第一条用例时创建一次，而不是每条用例都建",
          "能否解释 test_box_is_not_shared 为什么与执行顺序无关",
          "能否用 --setup-show 看出 module 级 SETUP 与 TEARDOWN 跨了几条用例",
          "能否把 box 改成 session 作用域后，指出哪条用例会开始失败以及为什么"
        ],
        "hints": [
          "先写 config，再让 box 把 config 写成形参，依赖关系就建立起来了",
          "用 yield 交出数据，yield 之后写清理，这就是收尾的位置",
          "观察 CREATED 列表长度的变化，比读文档更快看出复用次数"
        ]
      }
    ]
  },
  "06-02-03": {
    "concept": {
      "oneLine": "把输入表展开成多条独立用例，并用替身顶掉跨进程的那层依赖",
      "points": [
        "pytest.mark.parametrize 把形参与取值列表映射成多条用例，每条独立执行与独立报告",
        "多个 parametrize 叠加做笛卡尔积，ids 决定报告里每条用例的显示名",
        "mock 用可控替身替换外部依赖，让网络、时钟、文件系统不进入测试进程",
        "替换点必须选在被测代码与外部世界的边界上，替换内部核心计算等于删掉要验证的逻辑",
        "patch 改的是名字被查找的位置，路径写错不会报错，只会静默走真实依赖"
      ],
      "terms": [
        {
          "name": "parametrize",
          "def": "pytest 标记，把一组取值按形参名展开成多条同源用例，每条独立报告"
        },
        {
          "name": "ids",
          "def": "参数化用例的显示名，默认由参数值拼出，可用字符串列表或函数自定义"
        },
        {
          "name": "patch",
          "def": "unittest.mock 提供的替换工具，按属性路径临时改写绑定并在退出时还原"
        },
        {
          "name": "MagicMock",
          "def": "任意属性访问与调用都会自动生成子替身的对象，未设定时返回真值"
        }
      ]
    },
    "principle": {
      "body": "机制：parametrize 是收集期行为。装饰器把形参名与取值列表记到函数标记上，收集器读这些标记，为每个组合生成一个用例节点。同一个函数因此对应多个 item，执行时按形参名注入。函数是模板，item 才是执行与报告单位，一条失败不影响同模板的其余 item。\n\nmock 的机制是绑定替换加调用记录。patch 接一个属性路径字符串，把它解析成模块对象加属性名，保存原值后把属性指向替身；作用域结束时把原值写回。替身是 MagicMock，对任意属性访问都即时生成子 mock，所以 resp.json() 这类链式调用不会抛 AttributeError，也永远不会真的走网络。patch 的判断发生在查找时：执行 from svc import fetch 之后，svc 模块里的 fetch 与当前模块里的 fetch 是两个独立绑定，patch 哪一个决定被测代码看到哪一个。\n\n设计动因：真实依赖带来不确定性，网络抖动、第三方配额、时区、随机数，把这些挡在测试外，失败才会指向本层代码。替身还能制造真实依赖难以构造的分支，比如超时、500、空响应。代价是替身的行为契约由人维护：替身永远返回你写的那个值，被替换者的接口改了，测试照样通过。\n\n约束与失效：patch 路径写错静默不生效，测试仍在真连外部服务，本地能过而 CI 挂；把被测函数自身 patch 掉，断言的是替身，被测代码零执行；MagicMock 默认真值，让 if resp.ok 一类判断永远放行，方法名拼错也不报错；参数化取值表里放可变对象并在用例里原地修改，后续 item 读到被改脏的同一个对象。\n\n可验证结论：给同一函数加三组参数，用 pytest --collect-only -q 能看到三个 item 名；把 patch 目标改成不存在的路径，不报错但耗时从毫秒级涨到网络级；给 MagicMock 拼错方法名，测试仍通过，这就是替身过宽的直接证据。",
      "source": null,
      "pitfalls": [
        "patch 路径写成定义处而不是被测模块里查找的名字，测试静默真连外部，本地绿 CI 红",
        "把被测函数整体替换成替身，断言的是自己写的返回值，真实逻辑一行没执行",
        "MagicMock 对任意属性与调用都返回真值，方法名拼错也不报错，替身契约形同虚设",
        "参数化取值表里放可变对象并原地修改，后面的用例读到被改脏的同一个对象"
      ]
    },
    "objective": [
      {
        "id": "06-02-03-o1",
        "q": "参数化与在测试里写 for 循环遍历输入相比，本质差别是",
        "options": [
          "参数化更慢，因为它为每组参数重复导入被测模块",
          "参数化在收集期展开成独立 item，逐条报告；for 循环是一条用例，首个失败就中断",
          "for 循环能给每组输入独立的 fixture，参数化做不到",
          "两者在报告里完全等价，只是写法风格不同"
        ],
        "answer": 1,
        "explain": "A 把导入次数当成主要成本，实际收集期只导入一次；C 说反了，参数化才让每条 item 走完整的 fixture 生命周期；D 忽略失败粒度差异。B 对：item 化才是参数化的核心价值。",
        "tag": "concept"
      },
      {
        "id": "06-02-03-o2",
        "q": "调用 patch('app.service.fetch') 时，被替换的实际对象是",
        "options": [
          "定义 fetch 的那个模块里的函数对象，替换后对全局生效",
          "磁盘上的源码文件，patch 会临时改写它",
          "app.service 模块命名空间里名为 fetch 的属性绑定",
          "所有曾经导入过该函数的模块里的同名引用"
        ],
        "answer": 2,
        "explain": "A 把定义处与查找处混在一起；B 把运行时绑定替换说成改文件；D 夸大了范围，patch 只动一个名字。C 对：它改的是指定模块对象上的属性，退出时再写回原值。",
        "tag": "principle"
      },
      {
        "id": "06-02-03-o3",
        "q": "某测试先 patch 掉被测模块里的核心计算函数，再断言它被调用过并返回预期值，这个测试的问题在于",
        "options": [
          "patch 只能用于网络请求，普通函数不该被替换",
          "断言被调用过会让测试变慢，应该删掉这条断言",
          "只要最终断言值正确，patch 哪个函数都无所谓",
          "断言的是替身返回值，真实计算一行没跑，测试沦为自证"
        ],
        "answer": 3,
        "explain": "A 编造了 patch 的适用范围；B 把调用断言当成性能负担；C 恰好是本末倒置的思路。D 对：替换被测逻辑之后，测试只能证明替身按你的剧本返回。",
        "tag": "pitfall"
      },
      {
        "id": "06-02-03-o4",
        "q": "直接在脚本里运行下面的代码，这条测试的结果与含义是\n\nfrom unittest.mock import patch\n\ndef fetch_price():\n    return 100\n\ndef total():\n    return fetch_price() * 2\n\ndef test_total():\n    with patch(__name__ + '.fetch_price', return_value=5):\n        assert total() == 10",
        "options": [
          "通过，total 里的 fetch_price 被换成 5，而乘以 2 的真实逻辑仍然执行",
          "失败，因为同一模块内的名字无法被 patch 替换",
          "通过，并且证明了 fetch_price 返回 100 时 total 是 200",
          "抛 AttributeError，模块顶层的名字不能作为 patch 目标"
        ],
        "answer": 0,
        "explain": "B 误解查找语义，同模块的全局名正是 patch 的常见目标；C 把替身值当成真实值，100 对应 200 是另一条断言；D 编造了限制。A 对：替换叶子依赖，本层的乘法仍被验证。",
        "tag": "practice"
      },
      {
        "id": "06-02-03-o5",
        "q": "一个函数调用外部 HTTP 接口并按状态码分支，为它写测试时最合适的做法是",
        "options": [
          "真连沙箱接口，靠网络返回覆盖各个状态码",
          "patch 掉被测函数本身，直接返回期望结果再断言相等",
          "替换 HTTP 客户端这一层，构造 200、404、超时三种响应，逐条断言分支结果",
          "只测 200 分支，其余分支留到线上由监控发现"
        ],
        "answer": 2,
        "explain": "A 把网络不确定性带进测试；B 删掉了被测逻辑，只剩自证；D 放弃分支覆盖，线上才发现 404 处理写错。C 对：替换点落在 IO 边界，分支判断仍由真实代码执行。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "06-02-03-s1",
        "task": "为按状态码解析价格的函数写参数化测试：用 200、404、500 三种响应覆盖正常、未找到、异常三条分支，用替身替换 HTTP 客户端，并加一条断言证明测试期间没有创建 socket。",
        "scaffold": "from unittest.mock import MagicMock\n\n\ndef fetch_price(client, sku):\n    ...\n\n\n# 用 parametrize 展开 200 与 404 两组输入，再单独写异常分支与无网络断言\n",
        "solution": "'''参数化加替身：不连网络地覆盖三条状态码分支。'''\nimport socket\nfrom unittest.mock import MagicMock, patch\n\nimport pytest\n\n\nclass FakeResponse:\n    def __init__(self, status, payload=None):\n        self.status = status\n        self._payload = payload\n\n    def json(self):\n        return self._payload\n\n\ndef fetch_price(client, sku):\n    resp = client.get('/price/' + sku)\n    if resp.status == 404:\n        return None\n    if resp.status != 200:\n        raise RuntimeError('unexpected status {0}'.format(resp.status))\n    return resp.json()['price']\n\n\n@pytest.mark.parametrize('status, payload, expected', [\n    (200, {'price': 42}, 42),\n    (404, None, None),\n])\ndef test_returns_price_or_none(status, payload, expected):\n    client = MagicMock()\n    client.get.return_value = FakeResponse(status, payload)\n    assert fetch_price(client, 'sku-1') == expected\n\n\ndef test_raises_on_server_error():\n    client = MagicMock()\n    client.get.return_value = FakeResponse(500)\n    with pytest.raises(RuntimeError):\n        fetch_price(client, 'sku-1')\n\n\ndef test_never_opens_a_socket():\n    boom = AssertionError('测试里不该真的建 socket')\n    client = MagicMock()\n    client.get.return_value = FakeResponse(200, {'price': 7})\n    with patch.object(socket, 'socket', side_effect=boom):\n        assert fetch_price(client, 'sku-1') == 7",
        "checks": [
          "能否说明为什么替换点在 client 这一层，而不是 fetch_price 本身",
          "能否让 404 与 500 两条分支各失败一次，确认失败信息指向分支而非网络",
          "能否解释无网络断言里的 patch 究竟锁住了什么行为",
          "能否新增一个超时分支，并让它走到同一套异常断言上"
        ],
        "hints": [
          "先把 fetch_price 写成只依赖形参 client 的纯函数",
          "替身只需要 get 返回值里有 status 与 json() 两个成员",
          "把 socket.socket 替换成抛错的替身，任何真实网络尝试都会当场失败"
        ]
      }
    ]
  },
  "06-02-04": {
    "concept": {
      "oneLine": "覆盖率只回答哪一行被执行过，不回答那一行的行为对不对",
      "points": [
        "行覆盖统计哪些可执行语句被执行过，分支覆盖额外要求每个判断的成立与不成立都走到",
        "覆盖率高不代表断言有效，执行过一行与验证过一行是两件不同的事",
        "边界测试取输入域端点及其邻域：空、单元素、上限、上限加一",
        "异常路径与提前返回的分支最容易漏，因为它们不产生普通返回值",
        "覆盖率门禁卡在新增代码上才有约束力，卡全仓会逼出为数字写的空测试"
      ],
      "terms": [
        {
          "name": "行覆盖",
          "def": "统计测试执行过的语句占全部可执行语句的比例，只反映执行广度"
        },
        {
          "name": "分支覆盖",
          "def": "在行覆盖基础上要求每个判断的真假两条边都被走过，按跳转边统计"
        },
        {
          "name": "边界值",
          "def": "输入域端点与端点邻域的取值，例如零、上限、上限加一"
        },
        {
          "name": "变异测试",
          "def": "人为改坏源码再看测试能否发现，用来衡量断言强度而非执行广度"
        }
      ]
    },
    "principle": {
      "body": "机制：覆盖率工具靠解释器提供的执行跟踪记录行号。CPython 通过 sys.settrace 或较新的 sys.monitoring 暴露行事件，工具在执行到某行时打点，测试结束后把这些点与源码解析出的可执行语句集合求交，得到比例。分支覆盖要求更多：它必须记录跳转方向，为每个判断维护「真边走过」「假边走过」两个标记，最后按边而不是按行统计。这就是同一套测试在 --branch 下读数会掉的原因，掉的那部分正是被短路求值或提前 return 吞掉的边。\n\n设计动因：覆盖率是廉价的结构代理指标。它不需要知道需求，就能指出这段代码从没被任何测试触碰，对发现死代码与被遗忘的 except 分支极有效。但它的语义边界很清楚：它测执行，不测正确性，所以是必要不充分条件。用行覆盖做门禁是为了成本低、噪声小；用分支覆盖是为了堵住 if 的 else 从没跑过这种最常见的漏测。\n\n约束与失效：一行被执行不等于结果被断言，fn(x) 单独一行就能拿到该行覆盖，但没有任何期望值；assert True 能把数字抬得很高而保护为零。行覆盖对多分支表达式与短路求值偏乐观，a and b 只走一次就算覆盖了这行，b 为假的边从未验证。except 块只有真抛异常才进入，正常路径测得再全也覆盖不到。还有一个常被忽略的点：工具只统计被导入的模块，命令行入口与配置模块如果从未被加载，根本不在分母里，读数因此虚高。\n\n可验证结论：写一个判断后分两条 return 的函数，只测成立那一侧时行覆盖是三分之二、分支覆盖是二分之一，补上不成立那一侧的用例后两者都到满。把断言全删成裸调用，覆盖率数字不变，说明数字与保护强度脱钩。拿报告里标红的行去反查为什么没跑，比盯总百分比有用得多。",
      "source": null,
      "pitfalls": [
        "只测正常路径把行覆盖刷得很高，except 与提前 return 的分支一次没跑",
        "测试体里只调用不断言，覆盖率涨了，回归时一条缺陷都拦不住",
        "覆盖率只统计被导入的模块，命令行入口与配置从未加载，分母里根本不包含它们",
        "用 a and b 这类短路表达式，一次执行就判该行已覆盖，b 为假的边永远没验"
      ]
    },
    "objective": [
      {
        "id": "06-02-04-o1",
        "q": "行覆盖率达到 100% 能推出下面哪个结论",
        "options": [
          "每个函数都被调用过，并且返回值都被断言检查过",
          "每条可执行语句都被执行过，但不保证任何断言检查了结果",
          "每个分支的两种走向都走过，异常路径也覆盖了",
          "所有边界取值都测过，输入域没有遗漏"
        ],
        "answer": 1,
        "explain": "A 把「执行」偷换成「断言」，这是最典型的误读；C 描述的是分支覆盖，强于行覆盖；D 是边界测试的结论，覆盖率给不出。B 对：它只说语句执行过，不说结果被验过。",
        "tag": "concept"
      },
      {
        "id": "06-02-04-o2",
        "q": "分支覆盖比行覆盖多记录了什么信息",
        "options": [
          "多记录了每个函数的调用次数与耗时",
          "多记录了每条断言的真假结果",
          "多记录了判断跳转的方向，要求真假两侧都被走到",
          "多记录了每行执行时的局部变量值"
        ],
        "answer": 2,
        "explain": "A 是性能剖析的指标；B 把断言结果混进覆盖统计，工具并不采集这类数据；D 需要调试器级别的信息。C 对：分支覆盖按跳转边统计，这正是它比行覆盖严格的原因。",
        "tag": "principle"
      },
      {
        "id": "06-02-04-o3",
        "q": "为了让覆盖率过门禁，有人在测试里补了一句 assert True，后果是",
        "options": [
          "覆盖率会下降，因为工具会剔除常量断言",
          "断言为常量会被 pytest 判为收集错误",
          "只影响测试耗时，对覆盖率数字没有作用",
          "覆盖率数字上升，回归保护没有任何增加"
        ],
        "answer": 3,
        "explain": "A 反了，工具不会因为断言是常量就扣分；B 编造了收集规则；C 低估了危害，它确实能把数字抬上去。D 对：数字反映执行广度，与断言强度无关。",
        "tag": "pitfall"
      },
      {
        "id": "06-02-04-o4",
        "q": "只跑一条 assert grade(90) == 'pass'，下面这个函数的行覆盖与分支覆盖分别是\n\ndef grade(score):\n    if score >= 60:\n        return 'pass'\n    return 'fail'",
        "options": [
          "行覆盖三分之二，分支覆盖二分之一",
          "行覆盖三分之三，分支覆盖二分之一",
          "行覆盖三分之二，分支覆盖二分之二",
          "行覆盖三分之一，分支覆盖二分之一"
        ],
        "answer": 0,
        "explain": "B 把没执行的 return 'fail' 当成已覆盖；C 忽略了 if 为假那条边没走；D 漏算 if 行本身也被执行了。A 对：两条语句执行、一条边走过。",
        "tag": "boundary"
      },
      {
        "id": "06-02-04-o5",
        "q": "团队要求新代码的异常处理不能漏测，成本可控的做法是",
        "options": [
          "把全仓行覆盖率门禁提到九十五以上，用总数倒逼",
          "只测正常路径，异常路径交给代码评审把关",
          "对新代码启用分支覆盖，为每条 except 造异常输入，门禁只卡改动部分",
          "先用 assert True 把未覆盖行填上，数字做上去再慢慢补"
        ],
        "answer": 2,
        "explain": "A 会把压力转成刷数字，历史代码也被牵连；B 放弃自动化回归，评审看不住执行路径；D 是自欺，数字与保护脱钩。C 把门禁收窄到改动，并针对异常分支造输入。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "06-02-04-s1",
        "task": "为一个按重量分档计运费的函数补测试：用边界值表覆盖零与负数的拒绝、恰好一公斤、恰好五公斤、超过五公斤四类情况，跑完后确认每个判断的两条边都被走过。",
        "scaffold": "def shipping_fee(weight_kg):\n    ...\n\n\n# 先列出函数里所有比较运算符，再为每个取「恰好成立」与「恰好不成立」两个值\n",
        "solution": "'''边界值驱动：把每个判断的两条边都走到。'''\n\nimport pytest\n\n\ndef shipping_fee(weight_kg):\n    if weight_kg \u003c= 0:\n        raise ValueError('重量必须为正')\n    if weight_kg \u003c= 1:\n        return 5\n    if weight_kg \u003c= 5:\n        return 10\n    return 10 + (weight_kg - 5) * 2\n\n\n@pytest.mark.parametrize('weight, fee', [\n    (0.5, 5),\n    (1, 5),\n    (1.5, 10),\n    (5, 10),\n    (6, 12),\n])\ndef test_fee_by_weight(weight, fee):\n    assert shipping_fee(weight) == fee\n\n\ndef test_rejects_zero():\n    with pytest.raises(ValueError):\n        shipping_fee(0)\n\n\ndef test_rejects_negative():\n    with pytest.raises(ValueError):\n        shipping_fee(-1)",
        "checks": [
          "能否指出哪条用例专门覆盖 weight_kg \u003c= 1 的假边",
          "能否说明为什么 1 与 1.5 都要测，而不是只测 1",
          "能否用带分支统计的覆盖率报告确认每个判断的两条边都绿",
          "能否解释 0 与 -1 为什么要分开测，虽然它们走同一个 raise"
        ],
        "hints": [
          "先列出函数里所有比较运算符，每个都取恰好成立与恰好不成立两个值",
          "边界值优先取等号两侧的点，一公斤配一点五、五公斤配六公斤",
          "跑覆盖率时打开分支统计，标红的边就是漏测点"
        ]
      }
    ]
  },
  "06-02-05": {
    "concept": {
      "oneLine": "按跨不跨 IO 把测试分层，替身只放在跨出去的那道缝上",
      "points": [
        "单元测试不跨进程与网络，只验证本模块输入到输出的映射，失败定位最快",
        "集成测试至少让一个真实依赖参与，验证协议、SQL、序列化这些接缝",
        "端到端从外部入口驱动完整链路，只断言用户可见结果，数量最少也最贵",
        "替换点选在进程边界：客户端对象、仓库接口、时钟函数，不选业务函数内部",
        "层级形状失衡会推高定位成本，端到端过多则失败只给一个状态码，单元过少则接缝无人守"
      ],
      "terms": [
        {
          "name": "单元测试",
          "def": "不跨越 IO 与进程边界，只验证单个模块内部逻辑的测试"
        },
        {
          "name": "集成测试",
          "def": "至少一侧使用真实依赖，用来验证两层之间契约的测试"
        },
        {
          "name": "端到端",
          "def": "从外部入口驱动完整链路，只观察最终可见结果的测试"
        },
        {
          "name": "接缝（seam）",
          "def": "不改业务代码就能替换依赖的位置，通常是注入的接口或客户端对象"
        }
      ]
    },
    "principle": {
      "body": "机制：分层的依据是边界而不是代码量。一次请求从业务函数走到数据库，中间要经过参数绑定、SQL 生成、连接与事务、网络协议、结果映射，每一段都可能出错，错的种类还各不相同。单元测试把边界之后的部分换成替身，只观察本层的映射关系；集成测试保留至少一个真实边界，让真实实现参与；端到端把全部边界打开，从入口一路到库。替换点只有落在边界上，替身才不会改变本层要验的东西，这是分层能成立的技术前提。\n\n设计动因：越靠下的测试越快、越确定、失败信息越精确；越靠上的测试越接近真实用户路径，但一次失败可能来自任何一层。金字塔形状是用定位成本换覆盖广度的折中：大量单元测试锁住大部分逻辑分支，少量集成测试守住接缝契约，极少量端到端兜住整体联通。\n\n约束与失效：全部用替身的套件里，被替换的那层永远按你的假设工作，真实依赖的字段改名、状态码变化、事务隔离差异一律漏过；全部端到端的套件里，一条用例要跑十几秒，失败只给一个 500，定位成本吃掉收益。另一个失效点是替换位置：patch 业务函数的私有方法，重构一改测试集体报错，测试从保护变成阻力。集成测试不清理数据也会自我失效，第二次运行撞唯一约束，被误判成代码缺陷。\n\n可验证结论：把仓库替身换成内存 sqlite，同一批用例如果失败，说明单元测试假设的契约与真实实现不一致，这段差异本该由集成测试兜住。给用例打上单元与集成两类标记，统计各层数量与耗时，就能判断形状是否倒置：端到端占多数而单元很少，形状已经反了。",
      "source": null,
      "pitfalls": [
        "所有依赖都替身化，连仓库的返回结构都是自己写的，真实表结构一变测试全绿",
        "在业务函数内部替换私有方法，重构改名后测试集体报错，测试成了改动的阻力",
        "端到端测试承担本该单元覆盖的分支，套件跑十几分钟，失败只报一个 500",
        "集成测试不清理数据，第二次运行撞唯一约束，被误判成代码有缺陷"
      ]
    },
    "objective": [
      {
        "id": "06-02-05-o1",
        "q": "单元测试与集成测试的划分依据是",
        "options": [
          "测试文件所在的目录，放在 tests/unit 下就是单元测试",
          "是否跨越 IO 或进程边界、是否让真实依赖参与",
          "用例的条数，少于十条的算单元测试",
          "是否使用 assert，用 assert 的是单元测试"
        ],
        "answer": 1,
        "explain": "A 把目录约定当成判定标准，挪个文件就改性质；C 与 D 分别把规模、写法当成依据。B 对：分层的物理依据是边界，边界决定替身放在哪里、真实依赖参与多少。",
        "tag": "concept"
      },
      {
        "id": "06-02-05-o2",
        "q": "单元测试把仓库层换成替身，这个做法成立的前提是",
        "options": [
          "替身的返回值必须与真实依赖的契约一致，否则本层假设无人校验",
          "替身必须实现真实依赖的全部方法，否则导入阶段会失败",
          "替身必须比真实依赖快十倍，否则单元测试失去意义",
          "替身必须记录所有调用参数，否则无法写出任何断言"
        ],
        "answer": 0,
        "explain": "B 夸大要求，用到的方法存在即可；C 用速度当成立条件，方向错了；D 记录参数只是手段，不是前提。A 对：替身与真实契约的偏差只能靠集成测试兜住。",
        "tag": "principle"
      },
      {
        "id": "06-02-05-o3",
        "q": "团队把仓库层全部替身化，单元测试全绿，上线后 SQL 报字段不存在，漏在哪一层",
        "options": [
          "单元层，因为替身返回的数据写错了",
          "端到端层，因为没有跑真实用户路径",
          "集成层，因为真实 SQL 与表结构的契约从未被任何测试执行",
          "都不漏，这属于数据库配置问题"
        ],
        "answer": 2,
        "explain": "A 把责任推给替身数据，但字段不存在是表结构问题；B 端到端能发现，但成本最高的手段不等于「被漏掉的那一层」；D 把契约缺陷说成配置。C 对：没人让真实 SQL 跑过一次。",
        "tag": "pitfall"
      },
      {
        "id": "06-02-05-o4",
        "q": "下面这条断言说明了什么\n\nclass Repo:\n    def get(self, uid):\n        raise NotImplementedError\n\ndef load_name(repo, uid):\n    row = repo.get(uid)\n    return row['name'].strip()\n\nclass FakeRepo:\n    def get(self, uid):\n        return {'name': '  ada  '}\n\nassert load_name(FakeRepo(), 1) == 'ada'",
        "options": [
          "验证了 Repo.get 的 SQL 拼接是否正确",
          "因为 Repo 会抛 NotImplementedError，断言必然失败",
          "必须实例化 Repo 才能算出结果，这段代码无法运行",
          "验证了取值与去空白的逻辑，真实 Repo 的实现仍未被验证"
        ],
        "answer": 3,
        "explain": "A 把替身测试当成实现测试，SQL 一行没跑；B 与 C 都误解了这段代码，FakeRepo 已给出返回值且断言成立。D 对：单元层只锁本层映射，Repo 的真实行为留给集成层。",
        "tag": "practice"
      },
      {
        "id": "06-02-05-o5",
        "q": "新功能要写测试，时间预算有限，最合理的分配是",
        "options": [
          "全部写成端到端，最接近真实，失败一定对应真实影响",
          "全部写成单元测试并替换掉所有外部调用，跑得最快",
          "主要逻辑用单元测试锁分支，接缝处少量集成，关键路径一条端到端",
          "只写集成测试，因为单元测试的替身不可靠"
        ],
        "answer": 2,
        "explain": "A 会让定位成本失控，一条失败对应整条链路；B 把接缝完全交给假设，真实契约无人验证；D 把替身的缺点当成放弃单元层的理由。C 按边界分配，兼顾速度与真实度。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "06-02-05-s1",
        "task": "把写死 sqlite 的取名逻辑改成可注入仓库接口，分别写单元测试（替身）与集成测试（真实内存库），用同一组断言证明两层锁住的内容不同。",
        "scaffold": "class SqliteUserRepo:\n    ...\n\n\ndef display_name(repo, uid):\n    ...\n\n\n# 单元层用替身，集成层用 sqlite3 内存库，各写两条用例\n",
        "solution": "'''分层演示：同一业务函数，单元层用替身，集成层用真实库。'''\nimport sqlite3\n\nimport pytest\n\n\nclass SqliteUserRepo:\n    def __init__(self, conn):\n        self._conn = conn\n\n    def name_of(self, uid):\n        row = self._conn.execute(\n            'SELECT name FROM users WHERE id = ?', (uid,)\n        ).fetchone()\n        return None if row is None else row[0]\n\n\nclass FakeRepo:\n    def __init__(self, data):\n        self._data = data\n\n    def name_of(self, uid):\n        return self._data.get(uid)\n\n\ndef display_name(repo, uid):\n    name = repo.name_of(uid)\n    if name is None:\n        return '\u003cunknown>'\n    return name.strip().title()\n\n\ndef test_unit_unknown_user():\n    assert display_name(FakeRepo({}), 1) == '\u003cunknown>'\n\n\ndef test_unit_normalises_name():\n    assert display_name(FakeRepo({1: '  ada lovelace '}), 1) == 'Ada Lovelace'\n\n\n@pytest.fixture()\ndef conn():\n    connection = sqlite3.connect(':memory:')\n    connection.execute('CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT)')\n    connection.execute('INSERT INTO users VALUES (?, ?)', (1, '  grace hopper '))\n    yield connection\n    connection.close()\n\n\ndef test_integration_reads_real_sql(conn):\n    assert display_name(SqliteUserRepo(conn), 1) == 'Grace Hopper'\n\n\ndef test_integration_missing_row(conn):\n    assert display_name(SqliteUserRepo(conn), 99) == '\u003cunknown>'",
        "checks": [
          "能否说明单元测试为什么不需要真实数据库也能锁住 display_name",
          "能否指出把表名改错时，哪一层测试会红、哪一层仍然绿",
          "能否解释连接 fixture 为什么用 function 作用域而不是 session",
          "能否让仓库抛异常，验证错误从下层向上传播的路径"
        ],
        "hints": [
          "先让 display_name 只依赖仓库接口，不在里面 import sqlite3",
          "集成层用内存库建表并插入一行，不需要任何外部服务",
          "同一组断言跑两遍：一遍对替身，一遍对真实仓库"
        ]
      }
    ]
  },
  "06-02-06": {
    "concept": {
      "oneLine": "把时钟与线程调度变成可控输入，结果才不依赖机器快慢",
      "points": [
        "读真实时钟、靠真实调度的测试不确定，同一份代码在快慢机器上结果不同",
        "时间相关逻辑要注入时钟或冻结时间，让读时间是测试可以推进的输入",
        "线程顺序用事件、屏障、锁显式编排，不用 sleep 赌对方先跑完",
        "异步代码要等到确定状态：任务完成、队列取到哨兵，而不是睡一会再断言",
        "并发用例必须可重复，固定调度与超时上限，否则偶发红会被当噪声忽略"
      ],
      "terms": [
        {
          "name": "时间冻结",
          "def": "用替身替换时钟，让时间读取返回固定值并可由测试推进"
        },
        {
          "name": "竞态",
          "def": "结果取决于多个执行流的相对时序，时序一变结果就变"
        },
        {
          "name": "事件编排",
          "def": "用事件或屏障显式决定线程推进顺序，取代按时间估摸的等待"
        },
        {
          "name": "确定性测试",
          "def": "相同输入与相同调度下必得相同结果，与机器负载无关"
        }
      ]
    },
    "principle": {
      "body": "机制：绝大多数不稳定的并发测试，根因是把调度和时钟当成了常量。sleep(0.1) 的真实语义是让当前线程至少挂起这么久，它不包含任何「等对方完成」的保证；机器负载高、垃圾回收停顿、CI 上 CPU 被抢占，都会让这段时间不够。事件的 wait 语义不同：条件满足就立刻返回，超时才失败，与机器快慢无关。时钟同理，代码直接读系统时间，要测一小时过期就只能真等或改系统时钟；把时钟抽成形参后，测试传入假时钟，用推进秒数代替等待。\n\n设计动因：测试的价值全在「红了就是代码错了」这个信号。不确定性一进来，信噪比就崩，团队开始重跑、把 sleep 调长、加自动重试，最后连真实缺陷也一起忽略。所以并发测试的第一目标不是覆盖更多交错，而是先做到确定，再在确定的基础上加可重复的扰动，比如固定随机种子、有限交错枚举、显式屏障。\n\n约束与失效：sleep 越加越长只是把概率问题推后，套件变慢且在高负载下仍然红；全局替换时钟会影响同进程里的日志时间戳、超时判断、缓存清理，必须在测试作用域内还原；把线程数开大来压出竞态，失败变得不可复现，调试成本高于收益；异步代码里用阻塞式 sleep 代替协程等待，整个事件循环被卡住，测试表现为超时而不是断言失败；join 不带超时，一旦代码出错就永久挂住流水线。\n\n可验证结论：把同一套用例在 CPU 满载时再跑一遍，用固定等待编排的会开始偶发失败，用事件编排的仍全绿，这就是确定性是否成立的判定方法。给缓存注入假时钟并推进一小时，过期逻辑应当立即触发，而整条用例耗时仍在毫秒级，可以用耗时断言直接验证。",
      "source": null,
      "pitfalls": [
        "用固定 sleep 等后台线程写完，流水线负载一高就偶发失败，被当成噪声重跑掉",
        "异步测试里用阻塞 sleep 代替协程等待，事件循环被卡住，测试卡死而不是失败",
        "全局替换时间却忘记还原，后续用例的超时判断与缓存过期全部错乱",
        "为压出竞态把线程数开到几十，失败无法复现，修缺陷变成猜"
      ]
    },
    "objective": [
      {
        "id": "06-02-06-o1",
        "q": "一条并发测试所说的「稳定」究竟指什么",
        "options": [
          "相同输入与相同调度下结果一致，与机器负载无关",
          "连续跑十次都通过，说明没有并发缺陷",
          "加上足够长的等待后不再失败",
          "把失败用例标记为跳过，套件保持全绿"
        ],
        "answer": 0,
        "explain": "B 用有限次重复当证明，跑十次通过只是概率；C 把掩盖当修复，负载一高仍会红；D 是删掉信号，不是稳定。A 对：稳定指结果可重复，与快慢无关。",
        "tag": "concept"
      },
      {
        "id": "06-02-06-o2",
        "q": "为什么 sleep(0.1) 不能保证另一个线程已经跑完",
        "options": [
          "sleep 的精度只到毫秒，误差累积会超过一百毫秒",
          "sleep 只让当前线程至少挂起这么久，不含任何等待条件成立的语义",
          "全局解释器锁会让所有线程在 sleep 期间停止执行",
          "sleep 只能用在主线程，子线程里调用无效"
        ],
        "answer": 1,
        "explain": "A 把精度当成主要问题，真正的问题是语义；C 误解了解释器锁，sleep 期间会释放它；D 编造了线程限制。B 对：sleep 是让当前线程别被调度，不是等别人完成。",
        "tag": "principle"
      },
      {
        "id": "06-02-06-o3",
        "q": "测试里用固定等待等异步任务完成后断言结果，流水线上偶发失败，最合理的修法是",
        "options": [
          "把等待时间改成五秒，留足余量",
          "在失败时自动重试三次，绕过偶发",
          "去等一个可观测的完成信号，比如事件、任务完成或队列哨兵，再断言",
          "把这条用例从流水线中排除，只在本地跑"
        ],
        "answer": 2,
        "explain": "A 只是把概率推后，套件变慢且高负载下仍失败；B 把不确定性藏起来，真缺陷也一起吞掉；D 等于删掉这个覆盖点。C 换成条件等待，与机器速度解耦。",
        "tag": "pitfall"
      },
      {
        "id": "06-02-06-o4",
        "q": "下面这段代码的行为是\n\nimport threading\n\ndone = threading.Event()\nresult = []\n\ndef worker():\n    result.append(1)\n    done.set()\n\nt = threading.Thread(target=worker)\nt.start()\ndone.wait(timeout=5)\nassert result == [1]",
        "options": [
          "没有任何同步保障，断言可能读到空列表",
          "依赖机器速度，慢机器上必然失败",
          "断言前可能死锁，因为等待不释放内部锁",
          "等待返回时事件已被置位，追加已经发生，断言确定成立"
        ],
        "answer": 3,
        "explain": "A 忽略了事件的同步作用；B 把确定性说成运气；C 误解事件内部实现，等待时锁是释放的。D 对：置位发生在追加之后，等待返回即意味着两件事都已完成。",
        "tag": "practice"
      },
      {
        "id": "06-02-06-o5",
        "q": "要验证「缓存写入后三十分钟过期」，最合适的做法是",
        "options": [
          "真的等三十分钟再断言，最贴近真实",
          "把过期时间临时改成一秒，测完再改回来",
          "注入可控时钟，测试里把当前时间推进三十一分钟再断言",
          "不测这条逻辑，交给线上监控发现"
        ],
        "answer": 2,
        "explain": "A 让单条用例耗时半小时，套件无法接受；B 改代码常量会让测试与被测逻辑耦合，还容易漏改回来；D 放弃自动化验证。C 把时间变成输入，秒级完成且确定。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "06-02-06-s1",
        "task": "给一个带过期时间的缓存写测试：注入可控时钟，验证写入后二十九分钟仍命中、三十一分钟已失效，并确认过期时条目被清掉，全程不调用 sleep；再加一条用事件编排两个线程顺序的确定性测试。",
        "scaffold": "class FakeClock:\n    ...\n\n\nclass TtlCache:\n    def __init__(self, ttl, clock):\n        ...\n\n\n# 用推进时间代替等待，用事件代替 sleep 编排线程\n",
        "solution": "'''时间与调度都变成输入：不睡一秒也能测过期。'''\nimport threading\n\n\nclass FakeClock:\n    def __init__(self, start=0.0):\n        self.now = start\n\n    def __call__(self):\n        return self.now\n\n    def advance(self, seconds):\n        self.now += seconds\n\n\nclass TtlCache:\n    def __init__(self, ttl, clock):\n        self._ttl = ttl\n        self._clock = clock\n        self._data = {}\n\n    def set(self, key, value):\n        self._data[key] = (value, self._clock() + self._ttl)\n\n    def get(self, key):\n        item = self._data.get(key)\n        if item is None:\n            return None\n        value, expire_at = item\n        if self._clock() >= expire_at:\n            del self._data[key]\n            return None\n        return value\n\n\ndef test_hit_before_ttl():\n    clock = FakeClock()\n    cache = TtlCache(ttl=30 * 60, clock=clock)\n    cache.set('k', 'v')\n    clock.advance(29 * 60)\n    assert cache.get('k') == 'v'\n\n\ndef test_miss_after_ttl():\n    clock = FakeClock()\n    cache = TtlCache(ttl=30 * 60, clock=clock)\n    cache.set('k', 'v')\n    clock.advance(31 * 60)\n    assert cache.get('k') is None\n\n\ndef test_expired_entry_is_removed():\n    clock = FakeClock()\n    cache = TtlCache(ttl=1, clock=clock)\n    cache.set('k', 'v')\n    clock.advance(2)\n    assert cache.get('k') is None\n    assert 'k' not in cache._data\n\n\ndef test_thread_order_fixed_by_event():\n    order = []\n    gate = threading.Event()\n\n    def worker():\n        gate.wait(timeout=5)\n        order.append('worker')\n\n    thread = threading.Thread(target=worker)\n    thread.start()\n    order.append('main')\n    gate.set()\n    thread.join(timeout=5)\n    assert order == ['main', 'worker']\n\n\nif __name__ == '__main__':\n    test_hit_before_ttl()\n    test_miss_after_ttl()\n    test_expired_entry_is_removed()\n    test_thread_order_fixed_by_event()\n    print('ok')",
        "checks": [
          "能否解释为什么二十九分钟与三十一分钟都要测，而不是只测失效那一侧",
          "能否说明假时钟用可调用对象实现的意图，以及它为何能直接塞进缓存",
          "能否指出线程顺序测试为什么与机器快慢无关",
          "能否把事件换成固定等待，复现偶发失败并说明差别"
        ],
        "hints": [
          "把时钟写成可调用对象，缓存里只保存它，不直接读系统时间",
          "推进时间用 advance，断言前先算好边界：二十九分钟命中、三十一分钟失效",
          "线程测试里让主线程先追加再置位事件，顺序就由代码决定"
        ]
      }
    ]
  },
  "06-03-01": {
    "concept": {
      "oneLine": "用同一个工具同时完成静态检查与代码排版，规则集中在一处。",
      "points": [
        "ruff check 负责静态检查，报告未使用导入、未定义名、导入排序、复杂度、可疑写法；ruff format 只负责排版，调整缩进、引号、折行。",
        "它同时替代了 flake8 的检查、isort 的导入排序、black 的格式化，迁移时对齐 line-length 与 quote-style 这两个参数，输出差异就能压到最小。",
        "规则按组管理，用 select 与 ignore 加规则前缀批量开关；新规则先在小范围试跑，避免一次引入数百条告警把流水线变成常红。",
        "check 的自动修复分安全与非安全两档，默认只做不改语义的修复；格式化与修复是两条独立通路，要分别纳入门禁。",
        "格式化存量代码必须与业务改动分开提交，或者把那次纯排版提交登记进 blame 忽略列表，否则代码考古会失去参照。"
      ],
      "terms": [
        {
          "name": "ruff check",
          "def": "静态检查子命令，按启用的规则组报告问题，加 --fix 可自动改写部分问题。"
        },
        {
          "name": "ruff format",
          "def": "格式化子命令，只改动空白与引号等排版元素，不改变程序语义。"
        },
        {
          "name": "select 与 ignore",
          "def": "配置项，用规则组前缀批量启用或关闭一批规则，取代逐个列出错误码。"
        },
        {
          "name": "noqa 注释",
          "def": "写在行尾或文件顶部的抑制标记，让指定规则在那一处不再报告。"
        }
      ]
    },
    "principle": {
      "body": "机制：ruff 把源文件解析成抽象语法树，然后让所有启用的规则在同一棵树上依次取节点判断，规则本身在编译期固化进二进制，不在运行时动态加载插件。因此一次解析、多规则复用，耗时随文件规模线性增长，而不是随规则数量成倍增长。format 走的是保留全部空白与注释的具体语法树，所以它重排缩进、引号、折行之后仍能把注释放回原位，不会像正则替换那样吃掉注释或误伤字符串内部。\n\n设计动因：flake8、isort、black 三件套各自解析一遍源码、各自读一份配置，还会在边界上互相覆盖——isort 决定多行导入怎么折行，black 按自己的规则再排一遍，两者来回打架，只能靠配置项反复妥协。合并成一个工具后，冲突退化成同一条流水线内部的先后次序：先跑 check --fix，再跑 format，只要两者的 line-length 一致，format 的产物就不会再触发格式类告警。\n\n约束与失效：format 的代价是 diff。对全仓库一次性格式化，git blame 会整体指向那次提交，后续业务改动的评审被上万行空白差异稀释，代码考古彻底失效。另一个边界是规则集并不等价：项目若依赖某个冷门 flake8 插件提供的自定义检查，迁移到 ruff 后这块检查会静默消失，流水线变绿只是因为它不再检查，而不是代码变好了。规则组前缀写错同样会失效，select 里写了不存在的组不会报错，只是什么都没启用。\n\n可验证结论：同一仓库分别跑 ruff check --statistics 与 flake8 --statistics，能逐条对比错误码的数量差异；把 line-length 从 88 改成 100 再跑 ruff format，可观察到折行位置改变而语义不变；用 ruff format --diff 先看改动规模，再决定是否把排版单独作为一次提交；对同一份代码连跑两次 format，第二次输出为空，说明格式化是幂等的。",
      "source": null,
      "pitfalls": [
        "一次性对全仓库跑 format 并把改动混进业务提交，真正的逻辑变更被上万行空白差异淹没，评审只能草率放行。",
        "check --fix 与 format 的执行顺序颠倒，修复后又被格式化改回原样，来回拉锯却没有一条稳定的流水线。",
        "迁移时只对上 line-length 没对上 target-version，新版语法被当成错误或被降级重写，代码悄悄变了行为。",
        "在 select 里写了并不存在的规则组前缀，工具不报错也不检查，团队误以为门禁已生效。"
      ]
    },
    "objective": [
      {
        "id": "06-03-01-o1",
        "q": "关于 ruff check 与 ruff format 的分工，哪一项描述是准确的？",
        "options": [
          "check 会重写代码结构，format 只报告问题并不修改文件",
          "check 报告并可按规则修复问题，format 只重排空白、引号与折行",
          "两者完全等价，只是命令名不同，跑哪一个都得到相同结果",
          "format 会删除未使用导入，check 只负责统一缩进风格"
        ],
        "answer": 1,
        "explain": "A 把职责说反了，只改排版的一方恰恰是 format。C 把两条通路当成同一条，实际 check 消费抽象语法树判规则、format 消费具体语法树重排版，输出目标不同。D 描述的是 check 的未使用导入规则，format 从不删除代码。B 正确：一个判问题并能修，一个只动排版。",
        "tag": "concept"
      },
      {
        "id": "06-03-01-o2",
        "q": "ruff 在一次运行里能同时报出多条不同规则的问题，关键原因是什么？",
        "options": [
          "文件只解析一次，多条规则在同一棵语法树上依次取节点判断",
          "每条规则单独拉起一个子进程扫描文件，最后合并各自的结果",
          "把源码编译成字节码后复用解释器的执行结果来判断问题",
          "规则结果预先写进本地缓存文件，命中缓存就不再读源码"
        ],
        "answer": 0,
        "explain": "B 把并行当成主因，真正的瓶颈是重复解析而非 CPU 并行度。C 混淆了静态检查与运行字节码，这类工具根本不执行代码。D 把增量缓存当成机制本身，缓存只省掉重复工作，第一次仍要完整解析。A 正确：单次解析、多规则共享同一棵树，才让耗时随文件规模线性增长。",
        "tag": "principle"
      },
      {
        "id": "06-03-01-o3",
        "q": "团队第一次接入 ruff，直接对 src 全量跑 format，并把改动和三个业务修复一起提交，最可能的后果是什么？",
        "options": [
          "格式化会破坏代码语义，线上随即出现逻辑错误",
          "运行 format 时被拒绝，因为必须先让 check 全部通过",
          "上万行排版差异与真实逻辑改动混在一起，评审和 blame 双双失效",
          "下次运行 format 会再次改写同一位置，持续产生新的差异"
        ],
        "answer": 2,
        "explain": "A 高估了格式化，它只动空白与引号，不改变语义。B 把两条通路绑在一起，format 不依赖 check 是否通过。D 方向相反：格式化是幂等的，第二次跑不会产生新差异。C 才是真实代价，评审精力被无意义的排版差异吃掉。",
        "tag": "pitfall"
      },
      {
        "id": "06-03-01-o4",
        "q": "配置文件里写了 line-length = 88 与 select = ['E', 'F', 'I']，对一个仅有 import os 且 os 从未使用的模块执行 ruff check --fix，结果是什么？",
        "options": [
          "报语法错误，因为 select 里没有包含 W 规则组",
          "文件被整体重新排版，import os 仍然保留在原位",
          "命令直接失败，提示必须先运行 ruff format",
          "删除 import os 这一行，其余代码保持不动"
        ],
        "answer": 3,
        "explain": "A 把规则组当成语法开关，缺少某组只是不报该组问题。B 描述的是 format 的行为，check --fix 不做排版。C 混淆了子命令的依赖关系，check 可以独立运行。D 正确：未使用导入属于 F 组，在 select 范围内，--fix 会把它删掉。",
        "tag": "practice"
      },
      {
        "id": "06-03-01-o5",
        "q": "一个六万行、三年历史的老仓库要在两周内引入格式化门禁，最稳妥的推进方式是？",
        "options": [
          "立刻全量格式化并开启流水线强制校验，一次性把所有差异解决掉",
          "先只对新增与改动文件启用 format 校验，存量排版另开一次纯排版提交并登记 blame 忽略",
          "放弃 format 只保留 check，避免产生任何排版差异",
          "把 line-length 调到 200，让绝大多数文件无需改动"
        ],
        "answer": 1,
        "explain": "A 会把两周的评审预算全花在空白差异上，业务改动无人细看。C 把排版问题留给人工，长期漂移更大。D 用放宽参数掩盖问题，差异变小而不是变少。B 正确：把存量整治与增量守门拆开，进度与评审质量才能同时保住。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "06-03-01-s1",
        "task": "写一个脚本，解析 ruff check --output-format json 的输出，按规则码聚合排序并统计热点文件；无参数时用内置样本运行，便于先验证脚本自身。",
        "scaffold": "# 汇总 ruff 的 json 输出，按规则码聚合\nfrom __future__ import annotations\n\nimport json\nfrom collections import Counter\nfrom pathlib import Path\n\n\ndef summarize(diagnostics, top_n=5):\n    # 在这里补全：按 item['code'] 计数并取前 top_n\n    return []\n\n\ndef main(argv):\n    diagnostics = json.loads(Path(argv[1]).read_text(encoding='utf-8'))\n    for code, count in summarize(diagnostics):\n        print(code, count)\n    return 0\n",
        "solution": "# 汇总 ruff check --output-format json 的结果，按规则码排序输出。\nfrom __future__ import annotations\n\nimport json\nimport sys\nfrom collections import Counter\nfrom pathlib import Path\n\nTOP_N = 5\n\nSAMPLE = [\n    {'code': 'F401', 'filename': 'src/a.py'},\n    {'code': 'F401', 'filename': 'src/b.py'},\n    {'code': 'I001', 'filename': 'src/b.py'},\n    {'code': 'E501', 'filename': 'src/c.py'},\n    {'code': 'F401', 'filename': 'src/c.py'},\n    {'code': 'B006', 'filename': 'src/d.py'},\n]\n\n\ndef load(path):\n    if path is None:\n        return SAMPLE\n    return json.loads(Path(path).read_text(encoding='utf-8'))\n\n\ndef summarize(diagnostics, top_n=TOP_N):\n    counts = Counter(item['code'] for item in diagnostics)\n    return counts.most_common(top_n)\n\n\ndef hot_files(diagnostics, top_n=3):\n    counts = Counter(item['filename'] for item in diagnostics)\n    return counts.most_common(top_n)\n\n\ndef main(argv):\n    path = argv[1] if len(argv) > 1 else None\n    diagnostics = load(path)\n    print('总问题数:', len(diagnostics))\n    for code, count in summarize(diagnostics):\n        print(f'{code:6s} {count}')\n    pairs = [f'{name}({n})' for name, n in hot_files(diagnostics)]\n    print('热点文件:', ', '.join(pairs))\n    if path is None:\n        return 0\n    return 1 if diagnostics else 0\n\n\nif __name__ == '__main__':\n    sys.exit(main(sys.argv))\n",
        "checks": [
          "能否在无参数时跑出内置样本的统计结果，确认聚合与排序逻辑正确",
          "能否输出总问题数与按次数降序的规则码列表，而不是按字典插入顺序",
          "能否给出问题最集中的三个文件，用于判断改动范围",
          "传入真实 json 文件且存在问题时，脚本是否以退出码 1 结束以便门禁拦截"
        ],
        "hints": [
          "先确认输入结构：ruff 的 json 输出是数组，每个元素有 code 与 filename 字段。",
          "聚合用 collections.Counter，取前几名用 most_common，不要手写排序循环。",
          "退出码才是门禁的信号，打印报告不等于拦住了问题。"
        ]
      }
    ]
  },
  "06-03-02": {
    "concept": {
      "oneLine": "用注解做静态推断，在不执行代码的前提下找出类型不一致。",
      "points": [
        "mypy 读取注解与函数体，沿控制流推断每个名字的类型，检查参数、返回值、属性赋值是否互相兼容。",
        "检查发生在运行之前，能覆盖测试没走到的分支；但它只判断类型关系是否自洽，不判断业务逻辑是否正确。",
        "与运行时校验的区别：CPython 里注解只是求值后存进 __annotations__ 的对象，调用时不会被比对，静态工具才是那道闸门。",
        "严格度可按模块渐进开关，用 disallow_untyped_defs、warn_return_any 等选项逐步收紧，存量代码才有落地的机会。",
        "接入流水线要看退出码：只有退出码非零才会让构建失败，因此含混的忽略配置会让检查看似运行实则无约束。"
      ],
      "terms": [
        {
          "name": "渐进类型",
          "def": "允许一部分代码有注解、一部分没有，未注解处按 Any 处理而不报错。"
        },
        {
          "name": "Any 传染",
          "def": "Any 参与运算的结果仍是 Any，检查在这条链路上失去全部约束力。"
        },
        {
          "name": "类型存根",
          "def": "只写签名不写实现的声明文件，用来给没有注解的第三方库补类型信息。"
        },
        {
          "name": "严格模式",
          "def": "一次性启用未注解函数必填、返回 Any 告警等一整组严格选项的开关。"
        }
      ]
    },
    "principle": {
      "body": "机制：mypy 把每个模块解析成带注解的语法树，为每个名字建立类型环境，然后沿控制流做抽象解释——赋值把右侧推断出的类型绑到左侧，调用展开被调函数的签名做参数匹配，分支在汇合点求类型并集。它不执行代码，所以运行时走哪条分支不影响结论，两条都会被查。推断结果写进符号表供其它模块通过导入读取，导入一个没有注解的模块，拿到的就是 Any。\n\n设计动因：CPython 不在调用时比对注解，因为逐次校验会拖慢热路径，还会破坏鸭子类型允许的灵活性；把校验挪到开发期由工具完成，运行期就零成本。代价是工具必须容忍部分代码没有注解，于是有了渐进类型：未注解的参数隐式为 Any，不报错。这个取舍解释了一个现象——类型检查的强度取决于注解覆盖率，而不是工具本身。\n\n约束与失效：Any 会传染，一个函数返回 Any，调用方拿到的所有派生值都不再受检查，整条链路静默失效，而报告里一条错误都没有。严格模式在存量仓库上必然一次性爆出大量错误，团队在压力下往往批量加忽略注释，等于把闸门拆掉后保留外形。另一个边界是声明与值分离：把字符串传给名义上为字符串的参数当然不报，类型对而值错的情况它管不了。第三方库缺注解时配忽略缺失导入，会让该库相关代码的检查强度降一档。\n\n可验证结论：给函数标注返回整数却在末尾没有返回值，mypy 立刻报缺少返回语句；把参数注解从具体类型改成 Any，同样的错误码消失，可实测 Any 的抑制作用；用 reveal_type 能看到推断出的类型，据此定位 Any 是从哪一层引入的；把忽略缺失导入临时关掉，能看出哪些第三方库正在削弱检查。",
      "source": null,
      "pitfalls": [
        "一上来全仓开严格模式，历史代码一次报出上千条错误，团队为过流水线批量加忽略注释，检查从此形同虚设。",
        "用忽略缺失导入把第三方库一律放过，该库返回的 Any 会把下游所有检查悄悄溶解掉。",
        "在容器取值、列表推导处留下隐式 Any，工具不报错，缺陷要到运行期才暴露成属性错误。",
        "配置分散在多个文件而流水线只读其中一个，本地与流水线结论长期不一致，团队开始怀疑检查本身。"
      ]
    },
    "objective": [
      {
        "id": "06-03-02-o1",
        "q": "Python 的函数注解在 CPython 运行时实际会被用来做什么？",
        "options": [
          "每次调用时比对实参类型，不匹配就抛出类型错误",
          "作为表达式求值后存入函数的注解字典，运行期不做任何类型校验",
          "编译成字节码层面的类型守卫，由解释器强制执行",
          "只在函数定义时校验一次，之后的调用不再检查"
        ],
        "answer": 1,
        "explain": "A 与 C 都把注解当成运行时的强制约束，实际调用时解释器不会比对类型。D 把校验时机挪到定义处，同样不存在这套机制。B 正确：注解表达式在定义时求值并存进注解字典，真正的类型比对要靠静态工具完成。",
        "tag": "concept"
      },
      {
        "id": "06-03-02-o2",
        "q": "静态检查工具判断一个条件分支里的类型冲突时，依据是什么？",
        "options": [
          "只分析运行时真正走过的那条分支，另一条被跳过",
          "读取测试覆盖率数据，据此决定要检查哪些代码行",
          "沿控制流做抽象解释，两条分支都推断后在汇合点求类型并集",
          "把代码实际运行一遍，捕获运行期抛出的类型错误再报告"
        ],
        "answer": 2,
        "explain": "A 把静态分析当成了动态执行跟踪。B 混淆了覆盖率与类型检查的输入来源，工具并不读覆盖率数据。D 描述的是跑测试而不是静态检查。C 正确：不执行代码，两条分支都会推断，汇合处取并集后再判兼容性。",
        "tag": "principle"
      },
      {
        "id": "06-03-02-o3",
        "q": "给所有第三方库都配上忽略缺失导入的开关，主要风险是什么？",
        "options": [
          "这些库返回的值被当成 Any，下游相关代码的类型检查静默失效",
          "工具会拒绝启动，直接以非零退出码结束本次检查",
          "这些库里的函数调用会被逐条当作语法错误报告出来",
          "首次检查耗时显著上升，因为要下载缺失的类型存根包"
        ],
        "answer": 0,
        "explain": "B 把宽松配置当成硬错误，它存在的目的恰恰是避免报错。C 混淆了缺失导入与语法错误，两者不在同一层。D 描述的是安装存根包的动作，与这个开关无关。A 才是代价：Any 传染让下游检查失去约束，而报告里一条错误都不会出现。",
        "tag": "pitfall"
      },
      {
        "id": "06-03-02-o4",
        "q": "下面这个函数在静态检查下会得到什么结论？\n\ndef total(xs: list[int]) -> int:\n    if xs:\n        return sum(xs)",
        "options": [
          "报 sum 未定义，因为内置函数没有被导入",
          "检查通过，末尾隐式返回空值被视为与整数返回类型兼容",
          "报列表类型与整数返回类型不兼容",
          "报缺少返回语句，因为条件为假时没有返回值"
        ],
        "answer": 3,
        "explain": "A 把内置函数当成未定义名，求和函数属于内置命名空间。B 反了：声明返回整数却在末尾隐式返回空值，恰恰会被判为缺返回。C 混淆了入参类型与返回类型。D 正确：分支未覆盖全部路径时报缺少返回语句，这是路径敏感分析最直接的证据。",
        "tag": "practice"
      },
      {
        "id": "06-03-02-o5",
        "q": "一个五万行的老项目要在三个月内把静态类型检查纳入流水线，最可行的推进方式是？",
        "options": [
          "立刻全仓开严格模式，集中冲刺一次性修完所有报错",
          "只在开发者本机安装工具，不进流水线，避免阻塞合并",
          "按模块分批接入并逐步收紧严格度，流水线先只对已接入模块强制",
          "把所有参数注解改成 Any 先把报错消掉，之后再慢慢补"
        ],
        "answer": 2,
        "explain": "A 就是报错上千条后劝退的典型路径，团队会用忽略注释批量压掉。B 只留本地检查，绕过一次就再没人跑。D 用 Any 抹平，等于把闸门拆掉只保留外形。C 正确：把接入范围当成可增长的量，先让流水线有约束力，再提高严格度。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "06-03-02-s1",
        "task": "实现一个 validate_call 装饰器：用签名绑定与注解解析，在调用前校验基础类型（含 int、str、list[int]、字典与可选类型），不符时抛出带参数名的类型错误。",
        "scaffold": "from typing import Any, Callable, get_type_hints\n\n\ndef validate_call(func: Callable[..., Any]) -> Callable[..., Any]:\n    hints = get_type_hints(func)\n    # 在这里补全：用签名绑定实参，逐个比对注解\n\n    def wrapper(*args: Any, **kwargs: Any) -> Any:\n        return func(*args, **kwargs)\n\n    return wrapper\n",
        "solution": "# 用签名绑定 + 注解解析做运行期入参校验。\nfrom __future__ import annotations\n\nimport functools\nimport inspect\nfrom typing import Any, Callable, Union, get_args, get_origin, get_type_hints\n\n\ndef matches(value: Any, expected: Any) -> bool:\n    if expected is Any:\n        return True\n    origin = get_origin(expected)\n    if origin is Union:\n        return any(matches(value, arg) for arg in get_args(expected))\n    if origin is list:\n        args = get_args(expected) or (Any,)\n        return isinstance(value, list) and all(matches(v, args[0]) for v in value)\n    if origin is dict:\n        args = get_args(expected) or (Any, Any)\n        return isinstance(value, dict) and all(\n            matches(k, args[0]) and matches(v, args[1]) for k, v in value.items()\n        )\n    if isinstance(expected, type):\n        return isinstance(value, expected)\n    return True\n\n\ndef validate_call(func: Callable[..., Any]) -> Callable[..., Any]:\n    hints = get_type_hints(func)\n    signature = inspect.signature(func)\n\n    @functools.wraps(func)\n    def wrapper(*args: Any, **kwargs: Any) -> Any:\n        bound = signature.bind(*args, **kwargs)\n        for name, value in bound.arguments.items():\n            expected = hints.get(name)\n            if expected is None:\n                continue\n            if not matches(value, expected):\n                raise TypeError(\n                    f'{name} 期望 {expected}，实际传入 {type(value).__name__}'\n                )\n        return func(*args, **kwargs)\n\n    return wrapper\n\n\n@validate_call\ndef scale(xs: list[int], factor: Union[int, None] = None) -> list[int]:\n    step = 1 if factor is None else factor\n    return [x * step for x in xs]\n\n\nif __name__ == '__main__':\n    print(scale([1, 2, 3], 2))\n    print(scale([1, 2, 3]))\n    try:\n        scale(['a', 'b'])\n    except TypeError as exc:\n        print('拦截:', exc)\n",
        "checks": [
          "能否在传入字符串列表给整数列表参数时抛出类型错误并指出参数名",
          "能否在可选参数未传入时不误报，因为签名绑定结果里根本没有这个键",
          "能否对同时包含具体值与空值的可选类型放行整数，而不是一律拒绝",
          "是否用 functools.wraps 保住原函数的名字与文档字符串"
        ],
        "hints": [
          "注解在运行时只是对象，若用了延迟注解求值，需要先解析成真实类型再比较。",
          "签名绑定只返回实际传入的参数，这让可选参数没传的情形天然被跳过。",
          "拆开泛型要看两个函数：一个取容器种类，一个取内部类型参数。"
        ]
      }
    ]
  },
  "06-03-03": {
    "concept": {
      "oneLine": "用带级别的日志通道替代标准输出直写，输出可分级、可路由、可关闭。",
      "points": [
        "print 只写标准输出，没有级别、时间戳与来源；logging 把级别、时间、模块名、进程号交给格式化器统一决定。",
        "日志是树形结构，logger 按点号分层，子记录默认向上冒泡，父层的处理器决定最终去哪。",
        "是否输出要过两道关：logger 自身的有效级别，以及处理器的级别，两者都放行才会写出去。",
        "库代码只取 logger 记录事件，不添加处理器，把去向交给应用入口配置，否则会抢占宿主的日志设置。",
        "关掉日志不等于零成本，参数拼接与对象表示在调用前就会发生，热点路径要用级别判断或惰性格式化。"
      ],
      "terms": [
        {
          "name": "logger 层级",
          "def": "用点号分隔的名字构成的父子树，根 logger 在最上层，子记录默认向上传递。"
        },
        {
          "name": "有效级别",
          "def": "自身未设置级别时沿父链向上取到的那个级别，决定记录是否被构造后放行。"
        },
        {
          "name": "处理器",
          "def": "决定记录写到哪里的组件，自带级别做第二道过滤，再由格式化器生成文本。"
        },
        {
          "name": "冒泡",
          "def": "子 logger 处理完记录后继续交给父 logger 的处理器，可关闭以切断传播。"
        }
      ]
    },
    "principle": {
      "body": "机制：日志模块启动时建立一棵以根为顶点的树，取名为 a.b 的 logger 会按需创建节点并把父指针接到 a，最终连到根。一次 info 调用先构造记录对象，把消息、级别、时间、模块、行号、线程塞进去；随后做第一道判断——若记录级别低于该 logger 的有效级别，立刻返回，连消息格式化都不做。通过后沿父链逐层走，每到一层就把它交给该层挂的全部处理器；处理器自己做第二道级别过滤，再调格式化器生成文本写出。冒泡开关为假时传播停在当前层。\n\n设计动因：print 把产生信息与决定去哪绑死在一起，库想在不改代码的前提下把日志接到文件或采集端就没有办法。日志模块把这两件事拆开：产生方只声明级别和内容，消费方在应用入口配置处理器、格式化器与级别。于是同一个库在命令行工具里打到标准错误，在服务里打成结构化记录进采集管道，库的源码一行不变。\n\n约束与失效：两道关都要过，只调处理器级别而 logger 有效级别仍是警告时，信息级记录在第一道就被丢掉，表现为配置了却不输出。重复添加处理器会让每条日志打印多遍，因为一次调用会遍历该层的所有处理器。全局配置函数只在根 logger 没有任何处理器时生效，进程里被别的库抢先调用过，你的配置就静默失效。多进程写同一个文件时，各进程各持句柄，写入会交错甚至互相覆盖。\n\n可验证结论：读取某个 logger 的有效级别能直接看到继承结果；对同一 logger 连续添加两次处理器，同一条日志会出现两遍；把冒泡设为假后父层处理器不再收到记录；在信息级被过滤时对消息参数做带副作用的拼接，能观察到副作用根本没有执行，这证明过滤发生在格式化之前。",
      "source": null,
      "pitfalls": [
        "在库模块里调用全局配置函数，宿主应用的日志设置被这套参数固定住，整条链路的格式再也改不动。",
        "每次初始化都添加处理器却不判重，处理器越挂越多，同一条日志打印两遍甚至更多遍。",
        "只调处理器的级别就以为能放开调试输出，logger 有效级别卡在警告，记录在第一道过滤就被丢掉。",
        "在热点循环里用字符串拼接日志参数，级别没开也照样付出格式化与对象表示的开销。"
      ]
    },
    "objective": [
      {
        "id": "06-03-03-o1",
        "q": "日志模块里 logger 与处理器之间的分工，哪一项描述正确？",
        "options": [
          "每个 logger 必须自带处理器，否则调用记录时会直接报错",
          "处理器只负责把记录格式化成文本，不参与级别过滤",
          "logger 决定记录是否产生并放行，处理器决定记录去哪并做二次过滤",
          "一个 logger 只能挂一个处理器，挂第二个会覆盖第一个"
        ],
        "answer": 2,
        "explain": "A 错：没有处理器时记录会冒泡给父层，根通常有兜底处理器。B 把处理器简化成纯格式化器，它自身也有级别。D 与事实相反，同一 logger 可挂多个处理器，每条记录会依次经过它们。C 正确：两道职责分开，第一道在 logger，第二道在处理器。",
        "tag": "concept"
      },
      {
        "id": "06-03-03-o2",
        "q": "当 logger 的有效级别是警告时，调用信息级记录方法最先发生的是什么？",
        "options": [
          "在级别比较处直接返回，消息参数不会被拼接或格式化",
          "消息先被拼成完整字符串，再交给处理器判断是否丢弃",
          "抛出异常，提示调用级别与当前配置不匹配",
          "记录被写入根的文件处理器，同时打印一条警告提示"
        ],
        "answer": 0,
        "explain": "B 把顺序弄反了，级别比较在格式化之前，代价正是靠这个顺序省下来的。C 把级别过滤当成了错误。D 描述的是级别足够时的路径，而不是被过滤的情形。A 正确：先比级别再决定是否继续，这是惰性格式化的全部意义。",
        "tag": "principle"
      },
      {
        "id": "06-03-03-o3",
        "q": "某服务的日志里每条业务记录都出现两遍，最可能的原因是什么？",
        "options": [
          "日志级别被设成了调试级，重复输出属于该级别的正常行为",
          "文件处理器与流处理器的格式化串配置不一致",
          "多个进程同时写同一个日志文件，各自写了一遍",
          "初始化代码被调用两次，同一 logger 上挂了两个处理器"
        ],
        "answer": 3,
        "explain": "A 把级别当成重复来源，级别只影响是否输出，不产生副本。B 只让格式不同，一条记录仍只出现一次。C 会让内容交错或覆盖，而不是整齐的两条。D 正确：一次调用遍历该层全部处理器，处理器重复挂载就会重复输出。",
        "tag": "pitfall"
      },
      {
        "id": "06-03-03-o4",
        "q": "下面这段配置在最后一行会发生什么？\n\nlogger = logging.getLogger('svc')\nlogger.setLevel(logging.INFO)\nlogger.propagate = False\nhandler = logging.StreamHandler()\nhandler.setFormatter(logging.Formatter('%(message)s|%(order_id)s'))\nlogger.addHandler(handler)\nlogger.info('paid')",
        "options": [
          "输出 paid|None，缺失字段被自动补成空值",
          "输出 paid|，缺失字段在格式化时渲染成空字符串",
          "格式化阶段取不到该字段，输出被打断并在标准错误打印日志错误提示",
          "把键错误抛回调用方，这一行中断整个程序"
        ],
        "answer": 2,
        "explain": "A 和 B 都假设缺失字段会被补位，实际格式化器只做字典取值，取不到就抛键错误。D 高估了传播范围：日志模块会捕获处理器内部的异常并按错误提示输出，不会让业务代码中断。C 正确：绑定字段缺失时输出被打断，错误只落在标准错误上。",
        "tag": "practice"
      },
      {
        "id": "06-03-03-o5",
        "q": "要给一个被多个应用复用的内部库加日志，最合适的做法是什么？",
        "options": [
          "在库的模块顶层调用全局配置函数，一次性设好格式与级别",
          "用 print 输出到标准输出，让调用方自己重定向到文件",
          "用名字取本模块的 logger 只记录事件，不添加任何处理器",
          "在库里创建独立的文件处理器，写到固定路径的日志文件"
        ],
        "answer": 2,
        "explain": "A 会抢占宿主配置，多个库都调时只有第一个生效。B 回到打印的老路，级别和来源全部丢失。D 把落盘位置写死在库里，部署环境一变就写不进去。C 正确：库只声明产生了什么级别的什么事件，去向交给应用入口配置。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "06-03-03-s1",
        "task": "实现一个幂等的日志初始化函数：连续调用多次只挂一个处理器，记录不再冒泡到根，并把输出写进可断言的内存流。",
        "scaffold": "import io\nimport logging\n\n\ndef setup_logging(level=logging.INFO, stream=None):\n    logger = logging.getLogger('app')\n    # 在这里补全：判重、设置级别、切断冒泡、挂处理器\n    return logger\n",
        "solution": "# 幂等的日志初始化：重复调用不会重复挂处理器。\nfrom __future__ import annotations\n\nimport io\nimport logging\n\nMARK = '_app_handler'\n\n\ndef setup_logging(level=logging.INFO, stream=None):\n    logger = logging.getLogger('app')\n    logger.setLevel(level)\n    logger.propagate = False\n    for handler in logger.handlers:\n        if getattr(handler, MARK, False):\n            handler.setLevel(level)\n            return logger\n    handler = logging.StreamHandler(stream if stream is not None else io.StringIO())\n    setattr(handler, MARK, True)\n    handler.setLevel(level)\n    handler.setFormatter(logging.Formatter('%(levelname)s %(name)s %(message)s'))\n    logger.addHandler(handler)\n    return logger\n\n\nif __name__ == '__main__':\n    buffer = io.StringIO()\n    first = setup_logging(logging.DEBUG, buffer)\n    second = setup_logging(logging.DEBUG, buffer)\n    first.debug('order=42')\n    second.info('order=%s', 43)\n    print('同一 logger:', first is second)\n    print('处理器数量:', len(first.handlers))\n    print('输出行数:', len(buffer.getvalue().splitlines()))\n    print(buffer.getvalue().strip())\n",
        "checks": [
          "能否连续调用两次初始化后，处理器数量仍然只有一个",
          "能否让同一条记录只出现一次，而不是因为冒泡或重复挂载打印两遍",
          "是否设置了切断冒泡，避免记录继续传给根上别人的处理器",
          "格式化串里是否保留了级别与 logger 名，让输出能定位来源"
        ],
        "hints": [
          "判重不要靠比较处理器类型，在实例上留一个自定义标记更可靠。",
          "记录会沿父链冒泡，幂等之外还得切断到根的传播路径。",
          "内存流可以直接当处理器的输出目标，便于在脚本里断言内容。"
        ]
      }
    ]
  },
  "06-03-04": {
    "concept": {
      "oneLine": "把检查分成提交前与合并前两个关口，不合格的代码进不来。",
      "points": [
        "提交前钩子是本地的一层拦截，在 git 提交动作发生时执行脚本，退出码非零就中止提交。",
        "本地检查可以被跳过参数绕过，且各人环境不同，所以唯一不可绕过的是合并前的流水线。",
        "分工原则按耗时与可绕过性划：本地跑秒级、能自动修的检查，流水线跑全量的测试、类型检查与构建。",
        "钩子的作用范围是这次改动涉及的文件，流水线通常是整个仓库，两者报错集合天然不一致。",
        "门禁要有统一标准，若本地与流水线经常给出相反结论，开发者会习惯性认为它在误报。"
      ],
      "terms": [
        {
          "name": "git 钩子",
          "def": "放在版本库内部钩子目录、在特定 git 事件触发的脚本，默认不随仓库分发。"
        },
        {
          "name": "钩子管理器",
          "def": "把钩子配置写进仓库文件、安装时写转发脚本的框架，负责读取配置并并行执行。"
        },
        {
          "name": "跳过参数",
          "def": "提交命令上的开关，直接跳过本地全部钩子，是本地门禁的唯一缺口。"
        },
        {
          "name": "必需检查",
          "def": "分支保护里规定必须通过的任务，未通过不允许合并，构成不可绕过的裁决点。"
        }
      ]
    },
    "principle": {
      "body": "机制：git 在提交流程的固定节点查找版本库钩子目录下的提交前脚本，存在就执行，退出码非零则中止提交。那个目录不在版本控制里，所以原始形态的钩子无法随仓库分发；钩子管理器把配置放进仓库，安装时写一个转发脚本进钩子目录，由它按配置逐条拉起检查，并把这次暂存的文件路径作为参数传入。因此本地检查的作用域是这次改动涉及的文件。流水线上则是干净检出后按配置的全量命令跑，作用域是整个仓库。\n\n设计动因：把全部检查压到流水线，一次小错要等推送、排队、失败、再推一整轮；把全部检查压到本地则不可信，因为可绕过且环境不一致。拆成两段各取所长：本地只做确定性强、能自动修的事，让开发者在几秒内拿到结果；流水线做需要完整环境与全量数据的事，充当不可绕过的最终裁决。这个分工的依据是可绕过性与耗时，不是检查项的重要程度。\n\n约束与失效：跳过参数直接跳过本地全部钩子，只要有人用过一次而流水线没有对应检查，规则从那以后就只剩文档效力。钩子只检查暂存内容，工作区里没被加入暂存的修改看不到，于是出现本地通过、提交内容不过的错位。钩子并行执行时若两条检查改同一个文件会互相覆盖。本地与流水线用不同版本的检查工具，同一份代码会得出相反结论。\n\n可验证结论：用跳过参数提交一个格式错误文件，若流水线仍然拦截，说明门禁有效；对比全量模式与默认模式的输出差异，能看到两种作用域的差别；故意留一个未加入暂存的改动再提交，可稳定复现钩子看不到它的现象；把工具版本在两个环境里对齐后再跑，相反结论会消失。",
      "source": null,
      "pitfalls": [
        "只配了本地钩子没有流水线对应检查，一次跳过之后格式开始漂移，几个月后没人敢跑全量格式化。",
        "把完整测试套件挂在提交钩子上，每次提交等几分钟，开发者很快改用跳过参数或直接关掉钩子。",
        "本地与流水线的检查工具版本不固定，升级后同一份代码两边结论相反，团队开始怀疑门禁本身。",
        "把工作区改动当成已提交内容，误判提交会通过，实际推送上去的仍是旧版本。"
      ]
    },
    "objective": [
      {
        "id": "06-03-04-o1",
        "q": "提交前钩子与合并前流水线在质量门禁里的分工，哪一项最准确？",
        "options": [
          "本地做快速、可自动修的检查，流水线做不可绕过、需要全量与完整环境的检查",
          "两者作用完全等价，配一套就够，配两套属于重复投入",
          "流水线负责格式检查，本地钩子负责测试，因为测试太慢不适合放本地",
          "本地钩子是强制约束，流水线只是给人看的报告，不阻塞合并"
        ],
        "answer": 0,
        "explain": "B 忽略了两者可绕过性的根本差异，本地钩子能被跳过参数绕开。C 把慢的放本地、快的放远端，恰好与反馈成本相反。D 把流水线降级成参考信息，而它可以成为必须通过的检查。A 正确：可绕过性与耗时决定了两段如何分工。",
        "tag": "concept"
      },
      {
        "id": "06-03-04-o2",
        "q": "为什么钩子配置要写进仓库文件，而不是直接手写版本库内部的钩子脚本？",
        "options": [
          "因为 git 不允许修改版本库内部钩子目录里的文件",
          "因为手写的钩子脚本没有执行权限，操作系统会拒绝运行",
          "因为只有放在仓库里的文件才能读到环境变量",
          "因为版本库内部目录不进版本控制，写在那里的脚本无法随仓库分发"
        ],
        "answer": 3,
        "explain": "A 与事实相反，那个目录本来就可以写。B 把权限问题当成主因，脚本只要能执行就有效。C 与环境变量无关，两处都能读到。D 正确：内部目录不随克隆传递，配置必须进仓库才能被所有人的安装步骤读到，再由框架写转发脚本进去。",
        "tag": "principle"
      },
      {
        "id": "06-03-04-o3",
        "q": "团队只在本地配了提交前钩子，没有在流水线里跑同样的检查，半年后最可能出现的现象是什么？",
        "options": [
          "代码风格自动统一，因为每个人提交前都会执行钩子",
          "有人用跳过参数绕过之后无人纠正，格式与检查标准逐渐漂移",
          "git 会自动在服务端补跑钩子，因此问题不会出现",
          "提交速度明显变慢，但代码质量不受任何影响"
        ],
        "answer": 1,
        "explain": "A 假设所有人都守规矩，而本地钩子恰恰是可绕过的。C 错：钩子只在本机提交时执行，服务端不会补跑。D 只看到耗时代价，忽略了缺少唯一裁决点带来的漂移。B 才是真实后果：没有不可绕过的闸门，规则会随个人习惯衰减。",
        "tag": "pitfall"
      },
      {
        "id": "06-03-04-o4",
        "q": "已经暂存了一个格式化好的文件，随后又改了它并引入未使用导入，但没有再次加入暂存，此时执行提交会怎样？\n\ngit add src/a.py\ngit commit -m 'x'",
        "options": [
          "提交被拒绝，因为工作区里存在未使用导入",
          "提交被拒绝，因为检查会扫描整个仓库的全部文件",
          "提交成功，钩子看到的是暂存区里那份已格式化的内容",
          "提交成功，且 git 会把工作区里的改动一并带上"
        ],
        "answer": 2,
        "explain": "A 把工作区当成检查范围，钩子拿到的是暂存内容快照。B 混淆了本地钩子与流水线全量检查的作用域。D 与暂存语义相反，提交只包含已暂存的内容。C 正确：传入钩子的是暂存文件，未被加入暂存的改动不在其中。",
        "tag": "practice"
      },
      {
        "id": "06-03-04-o5",
        "q": "一个新项目要建立质量门禁，本地与流水线各自该放什么？",
        "options": [
          "本地放格式化与能自动修的检查，流水线放全量检查、类型检查、测试与构建",
          "本地放全部检查与测试，流水线只负责把产物部署出去",
          "本地什么都不放，全部推到流水线，保持开发机干净",
          "本地放类型检查，流水线放格式检查，因为格式问题在远端更容易看清"
        ],
        "answer": 0,
        "explain": "B 让本地承担全量测试，提交等待时间过长，钩子必然被绕过。C 把反馈环拉长到推送之后，一次小错要等一整轮。D 把两者对调，格式是秒级可自动修的事，正适合放本地。A 正确：按耗时与可绕过性分配，两段各自发挥优势。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "06-03-04-s1",
        "task": "实现一个可作为提交前钩子使用的检查脚本：接收暂存文件路径，逐行检查行尾空白、文件末尾缺换行、行宽超限，输出可定位的报错并以退出码表示结果。",
        "scaffold": "import sys\nfrom pathlib import Path\n\nMAX_WIDTH = 100\n\n\ndef check_file(path):\n    # 在这里补全：读取文本，检查末尾换行、行尾空白、行宽\n    return []\n\n\ndef main(argv):\n    problems = []\n    for raw in argv[1:]:\n        problems.extend(check_file(Path(raw)))\n    for item in problems:\n        print(item)\n    return 0\n\n\nif __name__ == '__main__':\n    sys.exit(main(sys.argv))\n",
        "solution": "# 提交前钩子：检查行尾空白、末尾换行、行宽。\nfrom __future__ import annotations\n\nimport sys\nimport tempfile\nfrom pathlib import Path\n\nMAX_WIDTH = 100\n\n\ndef check_file(path):\n    problems = []\n    try:\n        text = path.read_text(encoding='utf-8')\n    except (OSError, UnicodeDecodeError) as exc:\n        return [f'{path}: 无法读取（{exc.__class__.__name__}）']\n    if text and not text.endswith('\\n'):\n        problems.append(f'{path}: 文件末尾缺少换行符')\n    for row, line in enumerate(text.splitlines(), start=1):\n        if line != line.rstrip():\n            problems.append(f'{path}:{row}: 行尾存在空白')\n        if len(line) > MAX_WIDTH:\n            problems.append(f'{path}:{row}: 行宽 {len(line)} 超过 {MAX_WIDTH}')\n    return problems\n\n\ndef main(argv):\n    targets = [Path(raw) for raw in argv[1:]]\n    if not targets:\n        return demo()\n    problems = []\n    for target in targets:\n        if target.is_file():\n            problems.extend(check_file(target))\n    for item in problems:\n        print(item)\n    return 1 if problems else 0\n\n\ndef demo():\n    with tempfile.TemporaryDirectory() as tmp:\n        good = Path(tmp, 'good.py')\n        good.write_text('value = 1\\n', encoding='utf-8')\n        bad = Path(tmp, 'bad.py')\n        bad.write_text('value = 2  \\n' + 'name = ' + repr('x' * MAX_WIDTH) + '\\n',\n                       encoding='utf-8')\n        for target in (good, bad):\n            for item in check_file(target):\n                print(item)\n    return 0\n\n\nif __name__ == '__main__':\n    sys.exit(main(sys.argv))\n",
        "checks": [
          "能否对行尾空白给出行号，让开发者直接定位到具体位置",
          "能否识别文件末尾缺少换行，且对空文件不产生误报",
          "能否在无参数时跑出内部样例，先验证脚本自身逻辑",
          "存在违规时是否以非零退出码结束，真正让提交被中止"
        ],
        "hints": [
          "钩子的输入是暂存文件路径列表，不是整个仓库，先按参数逐个处理。",
          "判空要放在末尾换行判断之前，空文件本来就没有换行符。",
          "打印报错只是给人看的，退出码才是 git 判断是否中止提交的依据。"
        ]
      }
    ]
  },
  "06-03-05": {
    "concept": {
      "oneLine": "把日志写成字段固定的可解析记录，让机器能按字段过滤与聚合。",
      "points": [
        "结构化日志的输出是可解析的记录，通常每行一个 JSON，字段包含时间、级别、logger 名、事件名与业务字段。",
        "与字符串拼接的关键差别在消费方式：拼接把信息埋进句子只能全文搜索，结构化把订单号变成独立字段可精确过滤。",
        "上下文用适配器或过滤器注入，不必在每个调用点重复写，注入的键在记录构造阶段就进入记录的属性字典。",
        "跨调用串联靠追踪标识：入口生成、随请求传递、每条日志都带上，才能把同一请求的分散记录串起来。",
        "字段名必须稳定且可约定，采集端按字段建索引，频繁改名等于让历史数据与新数据无法同维度聚合。"
      ],
      "terms": [
        {
          "name": "结构化日志",
          "def": "输出为可解析记录而非自由文本的日志形式，字段固定便于索引与聚合。"
        },
        {
          "name": "适配器",
          "def": "包一层 logger，在消息处理阶段把固定上下文并进额外字段，供格式化器取用。"
        },
        {
          "name": "追踪标识",
          "def": "一次请求链路的唯一编号，贯穿该请求产生的全部日志，用于串联与回溯。"
        },
        {
          "name": "额外字段",
          "def": "调用时通过额外参数传入的键值，会被合并进记录对象的属性字典。"
        }
      ]
    },
    "principle": {
      "body": "机制：一次日志调用最终构造一个记录对象，它的属性字典里已经有名字、级别、行号、创建时间等基础键。格式化器的职责只是把这份字典按模板渲染——文本格式化器取消息拼句子，JSON 格式化器挑选键序列化成一行。调用时传入的额外字段会在构造阶段被合并进记录字典，于是订单号成了独立属性而不是消息里的子串。适配器在消息处理阶段把固定上下文并进额外字段，调用方就不必在每个记录调用里重复写追踪标识。\n\n设计动因：自由文本的消费方式是全文检索，代价随日志量线性上升，且同一信息在不同模块里措辞各异，无法稳定聚合。结构化日志把给人读的句子和给机器查的字段分开：句子可以随时改，字段保持稳定。这条设计还隐含一个约束——字段名要当成接口来管，因为采集端通常按字段建索引，改名的代价是历史数据与新数据彻底割裂。\n\n约束与失效：JSON 序列化只认能编码的类型，把日期时间、定点数、自定义对象直接塞进额外字段，会让序列化失败或退化成正文字符串，之后想按时间排序就只能靠字符串比较。额外字段的键不能与记录对象的保留属性同名，同名会在合并阶段抛出键错误，这条日志直接丢失。追踪标识只在进程内传递，跨线程或跨进程的异步任务会断掉上下文，必须显式携带。字段语义漂移比字段缺失更麻烦：同名键在两条链路里表示不同含义，聚合结果会给出错误的结论。\n\n可验证结论：给一条日志加额外字段后，用 JSON 解析输出并直接按键取值，能证明字段确实独立存在；把追踪标识从额外字段里去掉，解析结果就少了这个键，说明它来自字段而非文本；用适配器注入后，调用点不写追踪标识也能出现在输出里；把日期时间对象塞进字段，能观察到序列化报错，这验证了编码边界。",
      "source": null,
      "pitfalls": [
        "把上下文拼进消息文本，采集端无法按订单号精确过滤，只能全文检索且措辞一变就断。",
        "额外字段里用了记录对象的保留属性名，触发键错误让这条日志彻底消失，业务侧毫无感知。",
        "把日期时间或自定义对象直接放进字段，序列化失败，日志处理器报错而主流程继续跑。",
        "异步任务派发后沿用父任务的追踪标识却没有显式传递，子任务日志与请求彻底断开。"
      ]
    },
    "objective": [
      {
        "id": "06-03-05-o1",
        "q": "结构化日志与打印式字符串日志的根本差别在哪？",
        "options": [
          "结构化日志不会输出到标准输出，只能写入文件",
          "结构化日志把信息放进可解析的固定字段，字符串日志把信息埋进自由文本",
          "结构化日志支持的级别比字符串日志更多，因此描述更细致",
          "结构化日志只在开发环境使用，生产环境仍用字符串日志"
        ],
        "answer": 1,
        "explain": "A 把输出位置当成区别，结构化日志同样可以打到标准输出。C 混淆了级别数量与可查询性，级别并不因格式而变。D 与常见实践相反。B 正确：关键差异在消费方式，字段可被索引和聚合，自由文本只能全文检索。",
        "tag": "concept"
      },
      {
        "id": "06-03-05-o2",
        "q": "用日志适配器注入追踪标识，这个上下文是在哪一步进入记录的？",
        "options": [
          "在格式化器渲染时由模板自动补上缺失的字段",
          "在处理器写出之前由处理器追加到输出行末尾",
          "由采集端根据日志的时间顺序推断后拼接",
          "在构造记录时通过额外字段合并进记录对象的属性字典"
        ],
        "answer": 3,
        "explain": "A 把格式化器当成数据源，它只负责渲染已有字段。B 让处理器承担了内容生产，职责越界。C 把采集端当成推断者，它只解析收到的字段。D 正确：额外字段在记录构造阶段并入属性字典，格式化器才有东西可取。",
        "tag": "principle"
      },
      {
        "id": "06-03-05-o3",
        "q": "调用记录方法时把额外字段里的键写成记录对象已有的保留属性名，最可能的后果是什么？",
        "options": [
          "该条日志因键冲突报错而丢失，主流程继续执行",
          "日志正常输出，冲突字段被自动重命名后保留",
          "冲突字段被静默忽略，其它字段照常输出",
          "日志输出两遍，一遍带该字段一遍不带"
        ],
        "answer": 0,
        "explain": "B 假设存在自动改名机制，实际不会发生。C 把冲突当成静默忽略，而合并阶段会直接抛键错误。D 与处理器数量无关，重复输出另有原因。A 正确：保留属性名不可占用，冲突会让这条记录在构造时就被丢弃。",
        "tag": "pitfall"
      },
      {
        "id": "06-03-05-o4",
        "q": "下面的格式化串在最后一行会怎样？\n\nlogger = logging.getLogger('svc')\nlogger.setLevel(logging.INFO)\nlogger.propagate = False\nhandler = logging.StreamHandler()\nhandler.setFormatter(logging.Formatter('%(message)s|%(order_id)s'))\nlogger.addHandler(handler)\nlogger.info('paid')",
        "options": [
          "输出 paid|None，缺失字段被补成空值",
          "输出 paid|，缺失字段渲染为空字符串",
          "格式化阶段取不到该字段，输出被打断并在标准错误打印日志错误提示",
          "键错误抛回调用方，这一行中断整个程序"
        ],
        "answer": 2,
        "explain": "A 和 B 都假设缺失字段会被补位，格式化器只做字典取值。D 高估了传播范围，日志模块会捕获处理器内部异常按错误提示输出，不让业务中断。C 正确：字段缺失导致输出被打断，错误只落在标准错误流。",
        "tag": "practice"
      },
      {
        "id": "06-03-05-o5",
        "q": "线上服务需要按租户统计错误率，并能对单笔订单做追溯，日志方案怎么选？",
        "options": [
          "每条日志用字符串拼接带上租户与订单号，方便人直接阅读",
          "只保留异常栈，业务字段用统一前缀写进标准错误",
          "把字段写进日志文件名，按租户切分文件后逐个统计",
          "单行 JSON 输出，固定事件名、追踪标识、租户与订单字段，由采集端按字段聚合"
        ],
        "answer": 3,
        "explain": "A 把字段埋进文本，统计只能全文检索且措辞一变就断。B 只留下栈，缺少可聚合的业务维度。C 用文件切分代替字段，租户变多后文件数爆炸且跨租户查询做不了。D 正确：字段稳定才能建索引，聚合与单笔追溯落在同一份数据上。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "06-03-05-s1",
        "task": "实现一个 JSON 格式化器与上下文适配器：每条日志输出为可解析的一行 JSON，自动带上追踪标识，并允许调用点补充业务字段。",
        "scaffold": "import json\nimport logging\n\n\nclass JsonFormatter(logging.Formatter):\n    def format(self, record):\n        # 在这里补全：组装基础字段并合并上下文\n        return ''\n\n\nclass ContextAdapter(logging.LoggerAdapter):\n    def process(self, msg, kwargs):\n        # 在这里补全：把固定上下文并进记录的上下文字段\n        return msg, kwargs\n",
        "solution": "# JSON 日志 + 上下文适配器，追踪标识自动贯穿。\nfrom __future__ import annotations\n\nimport io\nimport json\nimport logging\n\n\nclass JsonFormatter(logging.Formatter):\n    def format(self, record):\n        payload = {\n            'level': record.levelname,\n            'logger': record.name,\n            'event': record.getMessage(),\n        }\n        payload.update(getattr(record, 'ctx', {}))\n        return json.dumps(payload, ensure_ascii=False, sort_keys=True)\n\n\nclass ContextAdapter(logging.LoggerAdapter):\n    def process(self, msg, kwargs):\n        merged = dict(self.extra or {})\n        incoming = kwargs.get('extra') or {}\n        merged.update(incoming.get('ctx', {}))\n        kwargs['extra'] = {'ctx': merged}\n        return msg, kwargs\n\n\ndef build_logger(stream, trace_id):\n    logger = logging.getLogger('order')\n    logger.setLevel(logging.INFO)\n    logger.propagate = False\n    logger.handlers.clear()\n    handler = logging.StreamHandler(stream)\n    handler.setFormatter(JsonFormatter())\n    logger.addHandler(handler)\n    return ContextAdapter(logger, {'trace_id': trace_id})\n\n\nif __name__ == '__main__':\n    buffer = io.StringIO()\n    log = build_logger(buffer, 't-9f2c')\n    log.info('order_paid', extra={'ctx': {'order_id': 42}})\n    log.info('order_shipped', extra={'ctx': {'order_id': 42}})\n    for line in buffer.getvalue().splitlines():\n        data = json.loads(line)\n        print(data['event'], data['trace_id'], data['order_id'])\n",
        "checks": [
          "能否让每行输出都能被 json 直接解析，而不是拼接出来的伪 JSON",
          "能否让两条日志都自动带上同一个追踪标识，调用点不必重复书写",
          "能否让调用点补充的业务字段与固定上下文合并而不是互相覆盖",
          "格式化失败时能否立刻暴露，而不是把异常吞掉写成半行文本"
        ],
        "hints": [
          "上下文别直接铺在记录的顶层属性上，放进一个专用字典能避开保留键冲突。",
          "适配器的消息处理阶段是合并调用点字段与固定上下文的唯一位置。",
          "排序键能让同一事件每次输出字节一致，便于比对与测试。"
        ]
      }
    ]
  },
  "06-03-06": {
    "concept": {
      "oneLine": "用可量化的目标与失败额度，把可靠性决策变成算术题。",
      "points": [
        "指标是可测量的服务质量数值，目标是给它定的下限，对外承诺与赔付条款是另一层，三者不能互相替代。",
        "错误预算等于一减去目标值，是统计窗口内允许的失败总量，可按请求数折算也可按时长折算。",
        "预算的真正用途是决策：余额充足时加快发布，耗尽时冻结功能变更、把精力转向可靠性。",
        "分位数比均值有意义，平均延迟会把长尾用户的超时抹平，目标应落在用户可感知的分位上。",
        "告警应基于预算消耗速度分级，而不是基于瞬时阈值，否则告警量与用户受影响程度脱钩。"
      ],
      "terms": [
        {
          "name": "服务质量指标",
          "def": "用可观测数据算出的服务表现数值，例如成功请求占比或指定分位延迟。"
        },
        {
          "name": "服务目标",
          "def": "给指标设定的下限与统计窗口，例如三十天内成功率不低于千分之九百九十九。"
        },
        {
          "name": "错误预算",
          "def": "目标值之外允许的失败额度，由窗口总请求数乘以允许失败比例得到。"
        },
        {
          "name": "燃烧率",
          "def": "预算被消耗的速度，一倍表示恰好在窗口末尾耗尽，倍数越高越紧急。"
        }
      ]
    },
    "principle": {
      "body": "机制：先在用户可感知的位置定义指标，例如请求返回非服务端错误的比例，用统计窗口聚合出数值；目标就是这个数值的下限。把窗口内总请求数乘以允许失败比例，得到预算的绝对额度——三十天一百万请求、目标千分之九百九十九，额度就是一千次失败，或折算成约四十三分钟完全不可用。系统持续上报失败计数，余额等于额度减去已消耗。燃烧率描述消耗速度：一倍表示刚好在窗口末尾耗尽，十四点四倍意味着两天内烧完一个月的额度，这才是该立刻叫人的信号。\n\n设计动因：瞬时阈值告警在低流量时被一次失败触发，在高流量时又要等很久才跨过阈值，与用户实际受了多大影响脱钩。改用预算做统一货币后，要不要发版变成查余额，要不要半夜起来变成看燃烧率，决策不再依赖个人的承受阈值。代价是必须先有可信的指标管道，指标定义错了，预算就是错的，而且错得很隐蔽。\n\n约束与失效：指标定义错位会让预算失去意义——只统计应用层的成功响应而漏掉网关错误与超时，成功率虚高，预算永远花不完，等于没有约束。窗口太短会被噪声主导，太长则反应迟钝。多个服务共享一个目标时，单点故障会被平均掉。把目标定成百分之百，预算为零，任何一次失败都构成违约，规则很快被无视。预算只回答还能错多少，不回答错在哪，因此它替代不了根因分析。\n\n可验证结论：给定窗口与目标，可用总请求数乘允许失败比例算出额度，与按可用时长折算的结果互相印证；把燃烧率阈值设为十四点四倍、观测窗口一小时，可算出该告警对应的可容忍失败次数；用同一份日志分别按三十天与七天窗口计算余额，差异能直接说明窗口选择对决策的影响。",
      "source": null,
      "pitfalls": [
        "指标只统计应用返回码、不看网关错误与超时，成功率虚高，预算永远花不完，约束形同虚设。",
        "把目标定成百分之百，预算为零，任何一次失败都触发冻结，团队最终选择整体忽略规则。",
        "用平均延迟当指标，长尾用户的超时被均值掩盖，数字好看而体验很差。",
        "预算耗尽后没有任何约定动作，数字只是被展示，发版节奏照旧。"
      ]
    },
    "objective": [
      {
        "id": "06-03-06-o1",
        "q": "指标、目标与错误预算三者的关系，哪一项描述正确？",
        "options": [
          "目标是对外的赔付条款，对外承诺的服务等级是内部目标值",
          "错误预算是独立于目标之外的另一套指标，与目标值无关",
          "指标是可测量的数值，目标是给它定的下限，错误预算由一减目标得到",
          "三者在实践中可以互换使用，只是叫法不同而已"
        ],
        "answer": 2,
        "explain": "A 把内部目标与对外承诺对调，赔付条款属于对外承诺那一层。B 切断了预算与目标之间的算术关系。D 抹掉了三者的层次差别。C 正确：指标、目标、由目标推出的允许失败额度，是一条自上而下的链。",
        "tag": "concept"
      },
      {
        "id": "06-03-06-o2",
        "q": "统计窗口三十天、目标千分之九百九十九、期间共二十万次请求，错误预算是多少次失败？",
        "options": [
          "一千次失败",
          "两百次失败",
          "两万次失败",
          "无法计算，因为预算只能按时间折算"
        ],
        "answer": 1,
        "explain": "A 把千分之一当成百分之一来算，放大了十倍。C 多算了两个数量级。D 忽略了预算既能按请求数也能按时长折算。B 正确：二十万乘以千分之一等于两百次失败。",
        "tag": "principle"
      },
      {
        "id": "06-03-06-o3",
        "q": "把服务目标定成百分之百，团队最可能遭遇什么？",
        "options": [
          "系统可靠性显著提升，因为目标定得更严格",
          "预算充足，可以放心加快发布节奏",
          "告警会自动减少，因为阈值边界更明确了",
          "错误预算为零，任何失败都算违规，规则很快被整体无视"
        ],
        "answer": 3,
        "explain": "A 把目标数值当成结果，百分之百在真实系统里无法达成。B 与事实相反，预算恰好为零。C 把更严的阈值当成更少的告警，实际会更频繁触发。D 正确：零预算让每次失败都构成违约，规则失去可执行性后被放弃。",
        "tag": "pitfall"
      },
      {
        "id": "06-03-06-o4",
        "q": "下面这段计算会输出什么？\n\nTOTAL = 250_000\nSLO = 0.999\nFAILED = 180\nbudget = TOTAL * (1 - SLO)\nprint(int(budget), FAILED \u003c= budget, round(FAILED / budget, 1))",
        "options": [
          "250 True 0.7",
          "250 False 0.7",
          "2500 True 0.1",
          "25 True 7.2"
        ],
        "answer": 0,
        "explain": "B 把余额判断算反，一百八十低于二百五十属于未耗尽。C 把千分之一当成百分之一，额度放大十倍。D 少算一个数量级且把比值算反。A 正确：额度二百五十、已用一百八十、消耗比例约零点七二，保留一位小数即零点七。",
        "tag": "practice"
      },
      {
        "id": "06-03-06-o5",
        "q": "团队每天收到几十条错误率告警，已经麻木，重新设计告警策略应优先做什么？",
        "options": [
          "把阈值从百分之五降到百分之一，让告警更早触发",
          "改用错误预算的燃烧率与多窗口分级：快速燃烧立即通知，慢速燃烧进工单",
          "把所有告警合并成一条每日汇总，减少打扰次数",
          "关掉业务层告警，只保留主机处理器与内存告警"
        ],
        "answer": 1,
        "explain": "A 只会让告警更多，脱敏来得更快。C 把紧急问题推迟到次日，故障窗口被拉长。D 用资源指标替代用户体验指标，用户已受影响时处理器可能完全正常。B 正确：按预算消耗速度分级，才让该不该现在叫人这件事有客观依据。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "06-03-06-s1",
        "task": "实现一个错误预算评估函数：给定窗口总请求、目标值、观测期请求数与失败数，算出预算额度、按观测比例折算后的燃烧率，并输出分级动作。",
        "scaffold": "def evaluate(observed_requests, failed, window_requests, slo):\n    allowance = window_requests * (1 - slo)\n    # 在这里补全：按观测请求占比折算额度，算燃烧率，定分级动作\n    return {}\n",
        "solution": "# 错误预算评估：额度、燃烧率与分级动作。\nfrom __future__ import annotations\n\nimport json\n\nPAGE_RATE = 14.4\nTICKET_RATE = 6.0\n\n\ndef evaluate(observed_requests, failed, window_requests, slo):\n    if window_requests \u003c= 0:\n        raise ValueError('窗口请求数必须为正')\n    allowance = window_requests * (1 - slo)\n    fraction = observed_requests / window_requests\n    expected = allowance * fraction\n    if expected \u003c= 0:\n        burn = float('inf') if failed > 0 else 0.0\n    else:\n        burn = failed / expected\n    if burn >= PAGE_RATE:\n        action = 'page'\n    elif burn >= TICKET_RATE:\n        action = 'ticket'\n    else:\n        action = 'observe'\n    return {\n        'allowance': round(allowance, 2),\n        'burn_rate': round(burn, 2),\n        'remaining': round(allowance - failed, 2),\n        'action': action,\n    }\n\n\nif __name__ == '__main__':\n    window = 1_000_000\n    for failed in (20, 150):\n        result = evaluate(10_000, failed, window, 0.999)\n        print(json.dumps(result, ensure_ascii=False, sort_keys=True))\n",
        "checks": [
          "能否算出三十天千分之九百九十九、一百万请求时额度为一千次失败",
          "能否先按观测请求占比折算额度再算燃烧率，而不是拿观测失败数直接除以整窗额度",
          "能否按燃烧率阈值区分立即通知、建单与仅观察三档",
          "额度为零时是否显式处理除零，而不是静默返回零或抛出未捕获的异常"
        ],
        "hints": [
          "先把预算额度算成绝对次数，后面所有判断都基于这个数。",
          "观测窗口通常远短于统计窗口，失败数要和按比例折算后的额度比。",
          "燃烧率是观测失败数除以观测期应耗额度，不是除以整窗额度。"
        ]
      }
    ]
  },
  "06-04-01": {
    "concept": {
      "oneLine": "函数体第一条字符串语句，编译期挂到 __doc__ 上，供工具抽取成站点",
      "points": [
        "docstring 是表达式语句而不是注释：注释在词法阶段被丢弃，docstring 留在 __doc__ 里可被反射读取。",
        "结构化风格只有三种主流：Google 的 Args: 段、NumPy 的 Parameters 段、Sphinx 的 :param: 字段，混用会让抽取器只认一半。",
        "工具分两派：autodoc 导入模块后读运行时 __doc__，mkdocstrings 走 Griffe 静态解析源码，前者会执行模块顶层代码。",
        "docstring 不参与签名校验，参数改名而文档不改不会报错，只能靠额外校验脚本或审查拦住。",
        "装饰器不写 functools.wraps，会把 __doc__ 换成包装函数的，help() 与文档站同时失真。"
      ],
      "terms": [
        {
          "name": "__doc__",
          "def": "模块、类或函数对象上保存文档文本的属性，没有文档时为 None"
        },
        {
          "name": "PEP 257",
          "def": "规定 docstring 书写惯例的文档，含首行摘要与空行分隔等约定"
        },
        {
          "name": "autodoc",
          "def": "Sphinx 扩展，导入目标模块并读取对象文档来生成页面"
        },
        {
          "name": "Griffe",
          "def": "静态解析 Python 源码、不执行被分析代码的文档收集器"
        }
      ]
    },
    "principle": {
      "body": "docstring 的识别发生在编译期。函数体第一条语句若是字符串字面量，编译器把它记为文档常量，函数对象创建时 __doc__ 直接指向它，读取没有运行时开销；若第一条语句是赋值，后面再出现字符串，__doc__ 就是 None，既不报错也不告警。inspect.getdoc 在此之上做清洗：去掉公共缩进与首尾空行，而 __doc__ 保留原文缩进，两者在缩进不齐时给出不同文本。\n\n文档工具要解决“文档从哪来”。autodoc 导入目标模块，能拿到装饰器包装后的真实对象，代价是构建文档等于执行一遍代码，缺依赖或连数据库就失败；mkdocstrings 用 Griffe 直接解析语法树，不导入模块，代价是看不到运行时生成的对象。docstring 本身不参与校验：参数改名而 :param 留着不会报错；解析器按缩进切段，Args 段里多一层缩进，整段会被并进上一条说明。\n\n可验证的判断有三个：比较 f.__doc__ 与 inspect.getdoc(f)，缩进不齐时文本不同；给函数套一个不带 wraps 的装饰器，help(f) 立刻显示包装函数的文档；把 Args 段的参数名与 inspect.signature 的参数名做集合差，能机械找出不同步的参数。",
      "source": null,
      "pitfalls": [
        "只改签名不改 docstring 的参数表，生成站点看不出错，使用者按旧参数名传参会立刻 TypeError。",
        "装饰器忘写 functools.wraps，__doc__ 变成包装函数的文档，help() 与文档站同时显示错误内容。",
        "在 docstring 里写“见上文”或省略 Args 段，静态抽取器拿不到参数说明，页面只剩一行摘要。",
        "把 docstring 放在函数体中间而不是第一条语句，__doc__ 为 None，所有抽取工具都当它不存在。"
      ]
    },
    "objective": [
      {
        "id": "06-04-01-o1",
        "q": "关于 docstring 与 # 注释的区别，下列说法正确的是？",
        "options": [
          "docstring 是函数体第一条字符串语句，会被保存在 __doc__ 上供反射读取",
          "docstring 只是更长的注释，解释器同样在词法分析阶段把它丢弃",
          "注释能被 help() 读取，docstring 只在源码里可读",
          "只有模块级允许写 docstring，函数与类只能写注释"
        ],
        "answer": 0,
        "explain": "B 错在把 docstring 当注释，字符串字面量语句会留在 __doc__ 里；C 正好颠倒，help() 读的正是 docstring；D 与语言事实相反，函数、类和模块都支持。A 点出了“第一条字符串语句”与“反射可读”两个关键。",
        "tag": "concept"
      },
      {
        "id": "06-04-01-o2",
        "q": "一个函数体第一条语句是 x = 1，第二行才是字符串字面量，该函数的 __doc__ 是什么？",
        "options": [
          "那个字符串，因为解释器会扫描整个函数体寻找文档",
          "None，因为 docstring 只认函数体的第一条语句",
          "空字符串，解释器把非首行的文档降级为空串",
          "抛出 SyntaxError，文档必须写在最前面"
        ],
        "answer": 1,
        "explain": "A 把“扫描整个函数体”当成规则，实际只看第一条语句；C 编造了降级为空串的行为，未命中文档时属性就是 None；D 也不成立，语言层面不会因此报语法错。B 与编译期识别规则一致。",
        "tag": "principle"
      },
      {
        "id": "06-04-01-o3",
        "q": "给函数套了一个未使用 functools.wraps 的装饰器后，help(原函数名) 显示的内容会怎样？",
        "options": [
          "仍然显示原函数文档，__doc__ 不会被装饰器影响",
          "显示两份文档拼接的结果，原函数与包装函数各一段",
          "显示包装函数的文档；包装函数没有文档时显示为空",
          "直接报 AttributeError，包装函数没有 __doc__"
        ],
        "answer": 2,
        "explain": "A 忽略了名字已被重新绑定到包装函数；B 不存在拼接机制，属性只有一个值；D 错在任何函数对象都有 __doc__，只是可能为 None。C 描述的正是缺少 wraps 时的实际表现。",
        "tag": "pitfall"
      },
      {
        "id": "06-04-01-o4",
        "q": "执行下面这段代码，print 的输出是什么？\ndef add(a, b):\n    \"\"\"返回两数之和。\"\"\"\n    return a + b\n\n\ndef mul(a, b):\n    a * b\n\n\nprint(add.__doc__, mul.__doc__)",
        "options": [
          "返回两数之和。 与 0，因为 mul 最后一行是表达式语句",
          "两个都是 None，因为函数体里没有文档语句",
          "两个都是 返回两数之和。，同模块函数共享文档",
          "返回两数之和。 None，因为 add 有文档而 mul 没有"
        ],
        "answer": 3,
        "explain": "A 把表达式语句的值当成 __doc__，函数不会因此获得文档；B 反了，add 的首行字符串就是 docstring；C 编造了同模块共享文档的行为。D 与“首条字符串语句才成为文档、否则为 None”一致。",
        "tag": "practice"
      },
      {
        "id": "06-04-01-o5",
        "q": "一个库的导入会连接数据库，团队要在 CI 里生成 API 文档，最该选哪种方案？",
        "options": [
          "用 autodoc 直接导入模块，构建时顺带验证数据库连接可用",
          "手写一份 markdown 文档随代码提交，不接任何抽取工具",
          "用 Griffe 这类静态解析器收集 docstring，避免构建期执行模块代码",
          "只在 README 里贴函数签名，文档量小时不必生成站点"
        ],
        "answer": 2,
        "explain": "A 把文档构建和数据库可用性绑在一起，CI 无库时直接失败；B 与 D 都放弃抽取，签名一改就失真，回到手工同步；C 用静态解析绕开导入副作用，正是这类项目该选的路线。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "06-04-01-s1",
        "task": "写一个自检脚本：用 inspect 遍历当前模块的公开函数，解析 Google 风格 docstring 的 Args 段，输出“签名有、文档没写”与“文档写了、签名没有”两类参数问题。",
        "scaffold": "import inspect\n\n\ndef parse_google_args(doc):\n    '''返回 docstring 中 Args 段声明的参数名列表。'''\n    # 在这里补全：按缩进识别 Args 段，遇到缩进回退就停止\n    return []\n\n\ndef check_module(module):\n    # 在这里遍历公开函数，用 inspect.signature 比对参数名\n    return {}\n\n\nif __name__ == '__main__':\n    print(check_module(__import__(__name__)))\n",
        "solution": "import inspect\n\n\ndef parse_google_args(doc):\n    '''返回 Google 风格 docstring 中 Args 段声明的参数名。\n\n    Args:\n        doc: 待解析的文档文本，允许为 None。\n    '''\n    if not doc:\n        return []\n    names = []\n    in_args = False\n    base_indent = 0\n    for line in doc.splitlines():\n        stripped = line.strip()\n        if stripped in ('Args:', 'Arguments:', 'Parameters:'):\n            in_args = True\n            base_indent = len(line) - len(line.lstrip())\n            continue\n        if not in_args:\n            continue\n        if not stripped:\n            continue\n        indent = len(line) - len(line.lstrip())\n        if indent \u003c= base_indent:\n            break\n        name = stripped.split(':', 1)[0].strip()\n        if name and ' ' not in name:\n            names.append(name)\n    return names\n\n\ndef check_function(func):\n    '''比对单个函数的签名与文档参数。\n\n    Args:\n        func: 待检查的函数对象。\n    '''\n    params = [p.name for p in inspect.signature(func).parameters.values()\n              if p.name not in ('self', 'cls')]\n    documented = parse_google_args(func.__doc__)\n    return {\n        'missing': [p for p in params if p not in documented],\n        'extra': [p for p in documented if p not in params],\n    }\n\n\ndef check_module(module):\n    '''检查模块内所有公开函数的文档完整性。\n\n    Args:\n        module: 待检查的模块对象。\n    '''\n    report = {}\n    for name, obj in vars(module).items():\n        if name.startswith('_') or not inspect.isfunction(obj):\n            continue\n        if obj.__module__ != module.__name__:\n            continue\n        problem = check_function(obj)\n        if problem['missing'] or problem['extra']:\n            report[name] = problem\n    return report\n\n\ndef render(text, width=10):\n    '''把文本补齐到固定宽度。\n\n    Args:\n        text: 待补齐的文本。\n        width: 目标宽度，按字符数计算。\n\n    Returns:\n        补足空格后的新字符串。\n    '''\n    return text.ljust(width)\n\n\ndef broken(text, width):\n    '''故意漏写一个参数的示例。\n\n    Args:\n        text: 待处理的文本。\n    '''\n    return text[:width]\n\n\nif __name__ == '__main__':\n    print(check_module(__import__(__name__)))\n",
        "checks": [
          "能否在遇到 Args: 之外的段名（如 Returns:）时停止收集",
          "能否正确报告“签名有、文档无”的参数",
          "能否正确报告“文档有、签名无”的参数",
          "能否跳过以下划线开头的私有函数"
        ],
        "hints": [
          "先用 strip 判断段名，再用原始行的缩进量确定 Args 段的层级",
          "inspect.signature 的 parameters 里 self 与 cls 不属于文档参数，先过滤",
          "用集合差两头都算一遍，missing 与 extra 是两次比较"
        ]
      }
    ]
  },
  "06-04-02": {
    "concept": {
      "oneLine": "用结构化协议、字面量、定键字典与参数规格，把“能跑”收紧成“只能这样用”",
      "points": [
        "Protocol 描述行为形状，类不必继承它就算子类型，这和 ABC 的名义继承是两条路。",
        "Literal 把类型收窄到具体取值，TypedDict 声明字典的键名与值类型，两者都只在静态检查阶段生效。",
        "ParamSpec 捕获被装饰函数的完整参数列表，让装饰器包装后的签名与原函数保持一致。",
        "任何注解默认都不产生运行时校验；cast 是写给检查器的断言，Any 会让错误穿过检查。",
        "TypedDict 在运行时仍是普通 dict，多余键与缺失键都不会被拦下，只有检查器会报。"
      ],
      "terms": [
        {
          "name": "Protocol",
          "def": "按方法与属性集合定义的结构化类型，实现者无需显式继承"
        },
        {
          "name": "TypedDict",
          "def": "声明字典键名与值类型的类型构造，运行时仍是普通字典"
        },
        {
          "name": "ParamSpec",
          "def": "把可调用对象的参数列表整体捕获为变量的类型变量"
        },
        {
          "name": "runtime_checkable",
          "def": "允许对 Protocol 做 isinstance 的装饰器，只检查成员是否存在"
        }
      ]
    },
    "principle": {
      "body": "注解在 def 执行时求值，结果写进 __annotations__；打开 from __future__ import annotations 后注解变成字符串，直到 get_type_hints 才求值。检查器读这套元数据做子类型判定，不生成任何运行时代码，所以注解是给工具看的声明，不是运行时契约。\n\nProtocol 按成员表判定：对象上有协议声明的每个属性或方法就算符合。默认不变，可写属性的类型收窄不通过，只读属性才能协变。runtime_checkable 把检查搬到运行时，isinstance 退化为按属性名做 hasattr，参数个数不匹配的实现照样通过；issubclass 还要求协议只含方法，带数据成员直接 TypeError。\n\nTypedDict 在运行时就是 dict，多余键与缺键都不报错；total=False 让全部键可选，Required 与 NotRequired 可逐键覆盖。它的价值是让下标访问拿到具体类型，而不是退化成 Any。Literal 把值纳入类型，配合 assert_never 能让漏掉分支变成静态错误。\n\n失效边界集中在两处：dict[str, Any] 一旦出现，取值后所有操作都合法，错误推迟到运行时；cast 是恒等函数，写错类型等于把告警消掉却没修问题。可验证：get_type_hints 能解析字符串注解；未加 runtime_checkable 的 Protocol 上 isinstance 抛 TypeError；get_args(Literal['r']) 返回 ('r',)。",
      "source": null,
      "pitfalls": [
        "用 dict[str, Any] 接配置，取值后全部退化为 Any，键名拼错要到线上 KeyError 才暴露。",
        "给 Protocol 加 runtime_checkable 后以为 isinstance 会校验签名，参数个数不对的实现照样通过。",
        "在 cast() 里写错类型，运行时不报错，等于用一行代码消掉告警却没修问题。",
        "用 Optional[int] 表示“可以不传的参数”，它的实际含义是“值可能是 None”，不传仍需默认值。"
      ]
    },
    "objective": [
      {
        "id": "06-04-02-o1",
        "q": "注解 Optional[int] 的准确含义是什么？",
        "options": [
          "参数可以不传，调用时省略即可",
          "值只能是 None，传整数会被拒绝",
          "等价于 int，Optional 只是可读性修饰",
          "值要么是 int，要么是 None"
        ],
        "answer": 3,
        "explain": "A 把“可省略”与“可为 None”混为一谈，省略与否由默认值决定；B 把可选误解成只允许 None；C 忽略了 None 这个成员。D 与 int | None 的定义完全一致。",
        "tag": "concept"
      },
      {
        "id": "06-04-02-o2",
        "q": "一个标了 @runtime_checkable 的 Protocol 只声明方法 fetch(self, url: str) -> str，某个类的 fetch 只接受一个参数，isinstance(obj, P) 的结果是什么？",
        "options": [
          "False，因为方法签名与协议不一致",
          "True，运行时只检查同名成员是否存在",
          "抛 TypeError，签名不一致时无法判断",
          "取决于该类是否显式继承了该 Protocol"
        ],
        "answer": 1,
        "explain": "A 把静态检查的规则搬到运行时；C 的 TypeError 只在未加 runtime_checkable 时出现；D 混淆了名义子类型与结构化检查。B 说明运行时只做成员存在性判断。",
        "tag": "principle"
      },
      {
        "id": "06-04-02-o3",
        "q": "value = cast(int, payload) 中 payload 实际是字符串，这段代码运行时会怎样？",
        "options": [
          "立即抛 TypeError，cast 会校验类型",
          "把 payload 转换成 int，等价于调用 int(payload)",
          "原样返回字符串，运行期没有任何检查",
          "返回 None，因为类型不匹配时 cast 放弃转换"
        ],
        "answer": 2,
        "explain": "A 把静态断言当成运行时校验；B 把 cast 当成转换函数，它不做解析；D 编造了返回 None 的分支。C 是 cast 的真实行为：恒等返回，只影响检查器。",
        "tag": "pitfall"
      },
      {
        "id": "06-04-02-o4",
        "q": "执行下面代码，输出是什么？\nfrom typing import TypedDict\n\n\nclass Point(TypedDict):\n    x: int\n    y: int\n\n\np = Point(x=1, y=2, z=3)\nprint(p['z'])",
        "options": [
          "打印 3，构造时不校验多余键",
          "抛 TypeError，多余键不被允许",
          "抛 KeyError，多余键会被丢弃",
          "打印 None，未知键返回 None"
        ],
        "answer": 0,
        "explain": "B 把静态检查的规则当成运行时校验；C 假设构造时会过滤键，实际不会；D 编造了未知键返回 None 的行为。A 正确：TypedDict 在运行时就是字典，多余键原样保留。",
        "tag": "practice"
      },
      {
        "id": "06-04-02-o5",
        "q": "函数接收一个固定的配置字典，键名与值类型都明确，团队已用 mypy 做 CI 检查，最合适的注解方式是什么？",
        "options": [
          "只写 dict 不加参数，保持最大兼容性",
          "写 dict[str, Any]，让调用方自由传值",
          "自定义一个继承 dict 的类，在构造时校验键",
          "用 TypedDict 声明键与值类型，下标访问得到具体类型"
        ],
        "answer": 3,
        "explain": "A 丢掉全部键信息，等于放弃检查；B 用 Any 抹平，拼错键不会被发现；C 引入运行时开销，还要改调用方的构造方式。D 在静态阶段就能发现缺键与类型错误，接上已有 mypy 流程。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "06-04-02-s1",
        "task": "用 Protocol、TypedDict、Literal 定义一套配置读取接口，并写一段可运行代码证明 runtime_checkable 的 isinstance 只检查成员存在、不检查参数签名。",
        "scaffold": "from typing import Literal, Protocol, TypedDict, runtime_checkable\n\n\nclass RetryConfig(TypedDict, total=False):\n    retries: int\n    backoff: Literal['fixed', 'exponential']\n\n\n@runtime_checkable\nclass Fetcher(Protocol):\n    def fetch(self, url: str, retries: int) -> str:\n        # 在这里补全协议方法体\n        raise NotImplementedError\n\n\n# 在这里补两个实现类：一个签名正确，一个参数个数不对\n\n\nif __name__ == '__main__':\n    pass\n",
        "solution": "from typing import Literal, Protocol, TypedDict, runtime_checkable\n\n\nclass RetryConfig(TypedDict, total=False):\n    retries: int\n    backoff: Literal['fixed', 'exponential']\n\n\n@runtime_checkable\nclass Fetcher(Protocol):\n    def fetch(self, url: str, retries: int) -> str:\n        ...\n\n\nclass GoodFetcher:\n    def fetch(self, url: str, retries: int) -> str:\n        return f'{url}#{retries}'\n\n\nclass WrongArity:\n    def fetch(self, url):\n        return url\n\n\ndef describe(config: RetryConfig) -> str:\n    retries = config.get('retries', 0)\n    backoff = config.get('backoff', 'fixed')\n    return f'{retries}/{backoff}'\n\n\ndef main() -> None:\n    print(describe({'retries': 2, 'backoff': 'exponential'}))\n    print(isinstance(GoodFetcher(), Fetcher))\n    print(isinstance(WrongArity(), Fetcher))\n\n\nif __name__ == '__main__':\n    main()\n",
        "checks": [
          "能否说出 TypedDict 的 total=False 让 retries 与 backoff 都变成可选键",
          "能否让脚本打印出 True、True，并解释第二个 True 来自只查成员存在",
          "能否说明把 runtime_checkable 去掉后 isinstance 会抛 TypeError",
          "能否指出 WrongArity 只有静态检查器才会报参数不匹配"
        ],
        "hints": [
          "先写一个参数个数正确的类，确认 isinstance 为 True 建立基线",
          "再写一个 fetch 只收一个参数的类，观察 isinstance 仍然为 True",
          "把参数名写错（比如 ur1）而不是个数写错，结论同样成立，说明检查粒度只看属性名"
        ]
      }
    ]
  },
  "06-04-03": {
    "concept": {
      "oneLine": "把 >>> 开头的文档示例编译成用例执行，输出对不上就立刻失败",
      "points": [
        "doctest 解析 docstring 里的交互记录：>>> 行是代码，紧随其后的行是期望的 repr 输出。",
        "判定依据是文本比较而不是对象相等，所以顺序不稳的容器与带地址的默认 repr 天然会失败。",
        "异常示例要写 Traceback 头，栈帧可用三个点省略，比较落在最后的异常类型与消息上。",
        "示例会真的执行，任何网络、时间、随机与文件依赖都会让结果随环境变化。",
        "只有被收集器扫到的 docstring 才会执行，没接 pytest 的 --doctest-modules 就等于没测。"
      ],
      "terms": [
        {
          "name": "DocTest",
          "def": "doctest 把一段 docstring 解析成的可执行用例集合，带自己的 globs"
        },
        {
          "name": "output checker",
          "def": "比较期望输出与实际输出的组件，ELLIPSIS 等标志改变其规则"
        },
        {
          "name": "testmod",
          "def": "收集模块内 docstring 示例并执行的入口，返回失败与尝试计数"
        },
        {
          "name": "doctest 标志",
          "def": "控制比较方式的开关，如 NORMALIZE_WHITESPACE 折叠空白"
        }
      ]
    },
    "principle": {
      "body": "doctest 用 DocTestParser 按提示符切分：>>> 与 ... 行是源码，其后直到空行或下一个提示符是期望输出。源码被 compile(..., 'single', ...) 编译，在给定的 globs 里 exec；single 模式经 sys.displayhook 打印表达式结果的 repr，doctest 临时替换这个钩子收集文本，再与期望逐字比较。比较对象是打印出来的字符串，不是值本身。\n\n设计动因是示例属于文档里唯一能被机器验证的部分。把它纳入测试，文档正确就从约定变成断言：行为一变，示例立刻红。代价是示例必须输出稳定：集合迭代顺序随进程变，默认 repr 带内存地址，读当前时间的示例每次都不同，这些都不是缺陷却会永久失败。\n\n比较规则是硬边界：默认精确到字符，多一个空格就失败；ELLIPSIS 让三个点匹配任意中间文本；异常示例只比较 Traceback 头之后到异常行，IGNORE_EXCEPTION_DETAIL 进一步只比类型。globs 也有边界：testmod 用模块 __dict__ 的浅拷贝，示例能用模块级名字，看不到函数内的局部变量。\n\n可验证：testmod 返回 TestResults，改错一个字符 failed 立刻从 0 变 1；python -m doctest 加 -v 会打印实际与期望输出的差额；把示例写在普通字符串变量里而不放进 docstring，testmod 完全不收集它。",
      "source": null,
      "pitfalls": [
        "示例里直接打印 set 或 dict 的迭代结果，哈希随机化让顺序每次不同，测试间歇性变红。",
        "示例返回自定义对象却不写 __repr__，输出带内存地址，换台机器就失败。",
        "示例依赖当前时间或网络，CI 无网时整批失败，最后被人为加跳过标记。",
        "只写示例不接收集入口，未开 --doctest-modules 时示例从未执行，过期也无人发现。"
      ]
    },
    "objective": [
      {
        "id": "06-04-03-o1",
        "q": "doctest 判定一个示例通过，依据是什么？",
        "options": [
          "示例里表达式的值与期望值是同一个对象",
          "实际打印出的文本与期望文本按规则比较一致",
          "示例代码能编译通过，不抛异常即算通过",
          "覆盖率统计显示该行被执行过"
        ],
        "answer": 1,
        "explain": "A 把文本比较说成对象身份比较，doctest 拿不到期望值对象；C 漏掉了输出比对这一半；D 是覆盖率工具的指标。B 点明比较发生在输出文本这一层。",
        "tag": "concept"
      },
      {
        "id": "06-04-03-o2",
        "q": "在 docstring 里写一个会抛 ValueError 的示例，正确写法是什么？",
        "options": [
          "只写调用语句，不写任何输出",
          "写 ValueError 四个字即可，不必写 Traceback 头",
          "写 Traceback (most recent call last): 与 ValueError: 两段，栈帧可用三个点省略",
          "用 try/except 包住调用并打印 caught"
        ],
        "answer": 2,
        "explain": "A 会被当成期望输出为空而失败，异常文本仍要匹配；B 缺少 Traceback 头，解析器不认为是异常示例；D 改变了要演示的行为，示例失去意义。C 才是 doctest 认可的异常示例格式。",
        "tag": "principle"
      },
      {
        "id": "06-04-03-o3",
        "q": "docstring 示例写成 >>> {3, 1, 2} 并期望 {1, 2, 3}，为什么在 CI 上会间歇失败？",
        "options": [
          "集合迭代顺序受哈希随机化影响，打印结果不保证升序",
          "集合不能被 print，示例必然抛 TypeError",
          "doctest 不支持集合字面量，解析阶段就报错",
          "期望值必须用 list 包裹，集合不能直接比较"
        ],
        "answer": 0,
        "explain": "B 错在集合完全可以打印；C 错在解析器只认提示符，不关心表达式类型；D 编造了 list 包裹的要求。A 指出根因：跨进程哈希种子不同导致顺序变化。",
        "tag": "pitfall"
      },
      {
        "id": "06-04-03-o4",
        "q": "用 doctest.testmod() 跑下面函数，返回值的 failed 与 attempted 分别是多少？\ndef add(a, b):\n    \"\"\"\n    >>> add(1, 2)\n    3\n    >>> add(2, 2)\n    5\n    \"\"\"\n    return a + b",
        "options": [
          "failed=2，attempted=2，两行示例都不匹配",
          "failed=0，attempted=2，两条示例都通过",
          "failed=1，attempted=1，只有第一条被收集",
          "failed=1，attempted=2，第二条期望值写错"
        ],
        "answer": 3,
        "explain": "A 忽略了第一条本来就正确；B 没看出 add(2, 2) 实际是 4；C 错在两条示例都会被收集。D 与运行结果一致：第二条期望 5 而实际输出 4。",
        "tag": "practice"
      },
      {
        "id": "06-04-03-o5",
        "q": "一个库既有纯函数也有访问网络的客户端，团队想让文档示例参与测试，最合理的做法是什么？",
        "options": [
          "所有公开 API 都写 doctest，包括网络客户端，统一在 CI 跑",
          "只给纯函数写 doctest，客户端用 mock 的单元测试覆盖，示例保持可离线执行",
          "完全不写 doctest，全部改成 pytest，文档里不放示例",
          "给网络客户端写 doctest，在示例里 sleep 等待真实响应"
        ],
        "answer": 1,
        "explain": "A 与 D 都把示例绑到外部服务，CI 无网或响应慢就红，最后只能被跳过；C 放弃了文档示例可执行的收益。B 把示例限制在确定性输入上，符合 doctest 的边界。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "06-04-03-s1",
        "task": "写一个带 doctest 示例的函数，用 doctest.testmod() 验证全部通过，再用 DocTestRunner 单独跑一个故意写错的示例，证明 failed 计数会变成 1。",
        "scaffold": "import doctest\n\n\ndef normalize_name(raw):\n    '''把名字压成小写并用连字符连接。\n\n    >>> normalize_name('  Ada Lovelace ')\n    'ada-lovelace'\n    '''\n    # 在这里补全实现\n    return raw\n\n\nif __name__ == '__main__':\n    print(doctest.testmod())\n",
        "solution": "import doctest\n\n\ndef normalize_name(raw):\n    '''把名字压成小写并用连字符连接。\n\n    >>> normalize_name('  Ada Lovelace ')\n    'ada-lovelace'\n    >>> normalize_name('Grace   Hopper')\n    'grace-hopper'\n    '''\n    return '-'.join(raw.split()).lower()\n\n\nBAD_DOC = '''\n>>> normalize_name('Ada Lovelace')\n'Ada Lovelace'\n'''\n\n\ndef main():\n    result = doctest.testmod()\n    print('module:', result)\n    if result.failed:\n        raise SystemExit('docstring 示例有失败')\n\n    parser = doctest.DocTestParser()\n    test = parser.get_doctest(BAD_DOC, {'normalize_name': normalize_name},\n                              'bad_example', None, 0)\n    runner = doctest.DocTestRunner(verbose=False)\n    runner.run(test)\n    summary = runner.summarize(verbose=False)\n    print('bad:', summary)\n    if summary.failed != 1:\n        raise SystemExit('错误示例应当失败一次')\n\n\nif __name__ == '__main__':\n    main()\n",
        "checks": [
          "能否让 testmod 的 failed 为 0、attempted 为 2",
          "能否让单独构造的错误示例产生 failed=1",
          "能否解释 BAD_DOC 是普通字符串变量、不会被 testmod 收集",
          "能否在不改实现的前提下让错误示例变为通过"
        ],
        "hints": [
          "先在 docstring 里写两条正确示例，确认 testmod 的 attempted 是 2",
          "错误示例用 DocTestParser 包成 DocTest，再交给 DocTestRunner",
          "注意 DocTestRunner 默认会把失败详情打到标准输出，这是预期行为"
        ]
      }
    ]
  },
  "06-04-04": {
    "concept": {
      "oneLine": "把变更类型写进提交首行，让版本号与变更日志由机器推导而非手抄",
      "points": [
        "首行格式是 type(scope): subject，type 限定语义：feat 新功能、fix 修复、docs、refactor、test、chore。",
        "破坏性变更用感叹号或 BREAKING CHANGE: footer 标记，它是唯一能触发主版本号跳变的信号。",
        "变更日志工具读的是提交消息而不是 diff，无法解析的提交会被静默跳过。",
        "squash merge 时主干只留一条消息，规范要校验在 PR 标题上才有意义。",
        "版本号与日志是同一次推导的两个产物，靠同一份提交元数据生成才可能一致。"
      ],
      "terms": [
        {
          "name": "Conventional Commits",
          "def": "规定提交消息首行结构的一套约定，目的是让工具能解析"
        },
        {
          "name": "SemVer",
          "def": "主次修订三段版本号，语义分别是破坏、兼容新增、兼容修复"
        },
        {
          "name": "breaking change",
          "def": "不兼容变更标记，用感叹号或 footer 声明，触发主版本跳变"
        },
        {
          "name": "squash merge",
          "def": "把分支多个提交压成一条再合入，历史里只保留一条消息"
        }
      ]
    },
    "principle": {
      "body": "提交消息由 subject、body、footer 组成，subject 与 body 之间必须空行，否则 git log --pretty=%s 取到的首行会把后续内容算进去。约定式提交把 subject 定义为 type(scope): description，解析器用一条正则取出 type、scope、感叹号与描述；footer 里的 BREAKING CHANGE 与感叹号等价。生成器对标签区间内的提交逐条匹配，按 type 分节，按 breaking 决定版本跳变。\n\n版本号与日志是对一组变更的摘要，人手写必然滞后。把类型、范围、是否破坏编码进提交这个不可变单位，摘要就能在发布时机械重算。替代方案是发布前翻 diff 回忆，或维护手工日志，两者都会在赶版本时被跳过，而且没人能证明漏没漏。\n\n解析器只认识匹配得上的首行。GitHub 默认的 Merge pull request 与 fix、update 这类裸消息都匹配失败，多数工具选择跳过而不是报错，于是日志缺条目、版本号按剩下的提交算，CI 仍然是绿的——缺失是静默的。另一个边界是 0.y.z：主版本为 0 时接口不稳定，工具常把 breaking 只升次版本，按 1.x 的直觉读会误判兼容性。\n\n可验证：造三条提交 feat: add export、fix: guard empty、update stuff，用同一正则跑 git log，只有前两条能解析出 type；把 feat 改成 feat! 后，推导结果从次版本跳变变为主版本跳变。",
      "source": null,
      "pitfalls": [
        "提交只写 fix 或 update，解析器丢弃后日志缺条目，而发布流程不会报错。",
        "用 squash 合并却只校验分支上的提交，最终落到主干的标题不符合规范。",
        "破坏性变更只在正文里描述，忘了感叹号与 BREAKING CHANGE:，版本号只升了补丁位。",
        "rebase 改写已推送的历史，旧标签指向的提交消失，日志与发布记录对不上。"
      ]
    },
    "objective": [
      {
        "id": "06-04-04-o1",
        "q": "按约定式提交，feat 与 fix 分别对应语义化版本的哪种变化？",
        "options": [
          "feat 升修订号，fix 升次版本号",
          "两者都只升修订号，版本由发布者临时决定",
          "feat 升次版本号，fix 升修订号",
          "feat 与 fix 都升主版本号，其余类型升修订号"
        ],
        "answer": 2,
        "explain": "A 把两者对调；B 否定了约定到版本的映射，自动生成就无从谈起；D 夸大了普通新功能的影响。C 与“兼容新增升次版本、兼容修复升修订”一致。",
        "tag": "concept"
      },
      {
        "id": "06-04-04-o2",
        "q": "变更日志生成器能自动把提交分节，根本原因是什么？",
        "options": [
          "提交首行携带了类型与范围，工具按这些字段分组",
          "工具会分析 diff，按改动文件路径推断功能模块",
          "工具读取 PR 里的评论，从讨论中提取摘要",
          "工具对比两次发布的测试覆盖率差异"
        ],
        "answer": 0,
        "explain": "B 描述的是另一种昂贵且不可靠的推断，主流工具不做；C 与 D 都编造了数据来源。A 说明信息在提交时就被编码，发布时只需聚合。",
        "tag": "principle"
      },
      {
        "id": "06-04-04-o3",
        "q": "主干上有一条 Merge pull request #7 from fix/login，发布脚本跑完后最可能的结果是什么？",
        "options": [
          "该提交被当成 fix 类型，并入 Bug Fixes 一节",
          "脚本报错退出，发布会因此中断",
          "该提交被归入 Other，单独列在末尾",
          "该提交被跳过，日志里没有它，发布照常完成"
        ],
        "answer": 3,
        "explain": "A 高估了正则的宽松度，首行没有 type 加冒号的结构；B 与多数工具的默认行为相反，它们选择忽略；C 编造了兜底分节。D 描述的正是静默缺失这一真实风险。",
        "tag": "pitfall"
      },
      {
        "id": "06-04-04-o4",
        "q": "执行下面代码，printed 输出是什么？\nimport re\n\nPATTERN = re.compile(r'^(?P\u003ctype>[a-z]+)(?:\\((?P\u003cscope>[^)]*)\\))?(?P\u003cbreaking>!)?: (?P\u003cdesc>.+)$')\nmessages = ['feat(api): add export', 'fix: guard empty', 'update stuff']\nparsed = [m.group('type') for m in map(PATTERN.match, messages) if m]\nprint(parsed)",
        "options": [
          "['feat', 'fix', 'update']",
          "['feat', 'fix']",
          "['feat', 'fix', 'update stuff']",
          "抛 AttributeError，因为 match 返回 None"
        ],
        "answer": 1,
        "explain": "A 以为裸消息也能匹配，update stuff 没有冒号加空格的结构；C 把描述当成类型，正则要求冒号分隔；D 忽略了 if m 的过滤。B 与三条消息的匹配结果一致。",
        "tag": "practice"
      },
      {
        "id": "06-04-04-o5",
        "q": "团队用 squash merge，主干上每个功能只留一条提交，规范校验应该放在哪里？",
        "options": [
          "校验 PR 标题，因为它会成为 squash 后的提交首行",
          "校验分支上的每条提交，主干消息不影响日志",
          "不做校验，发布时由维护者手工整理日志",
          "校验提交正文的 footer，首行可以自由书写"
        ],
        "answer": 0,
        "explain": "B 把力气花在会被丢弃的中间提交上；C 回到手工同步，正是规范要消除的滞后；D 忽略了工具按首行分节。A 对准了最终进入历史的那个字段。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "06-04-04-s1",
        "task": "写一个纯函数 next_version(current, messages)：解析约定式提交、按语义化版本规则算出下一个版本、按类型分组输出 markdown 片段，并对破坏性、新功能、仅修复三种情况写断言。",
        "scaffold": "import re\n\nPATTERN = re.compile(\n    r'^(?P\u003ctype>[a-z]+)(?:\\((?P\u003cscope>[^)]*)\\))?(?P\u003cbreaking>!)?: (?P\u003cdesc>.+)$'\n)\n\n\ndef parse(message):\n    # 在这里返回 (type, scope, breaking, desc)，解析失败返回 None\n    return None\n\n\ndef bump(current, commits):\n    # 在这里实现语义化版本的三段跳变规则\n    return current\n\n\nif __name__ == '__main__':\n    pass\n",
        "solution": "import re\nfrom dataclasses import dataclass\n\nPATTERN = re.compile(\n    r'^(?P\u003ctype>[a-z]+)(?:\\((?P\u003cscope>[^)]*)\\))?(?P\u003cbreaking>!)?: (?P\u003cdesc>.+)$'\n)\nSECTIONS = {\n    'feat': 'Features',\n    'fix': 'Bug Fixes',\n    'perf': 'Performance',\n    'docs': 'Documentation',\n    'refactor': 'Refactoring',\n}\n\n\n@dataclass(frozen=True)\nclass Commit:\n    type: str\n    scope: str\n    breaking: bool\n    desc: str\n\n\ndef parse(message):\n    first = message.strip().splitlines()[0]\n    match = PATTERN.match(first)\n    if not match:\n        return None\n    breaking = bool(match.group('breaking'))\n    if 'breaking change:' in message.lower():\n        breaking = True\n    return Commit(match.group('type'), match.group('scope') or '', breaking,\n                  match.group('desc'))\n\n\ndef bump(current, commits):\n    major, minor, patch = (int(p) for p in current.split('.'))\n    if any(c.breaking for c in commits):\n        if major == 0:\n            return f'0.{minor + 1}.0'\n        return f'{major + 1}.0.0'\n    if any(c.type == 'feat' for c in commits):\n        return f'{major}.{minor + 1}.0'\n    return f'{major}.{minor}.{patch + 1}'\n\n\ndef render(commits):\n    grouped = {}\n    for commit in commits:\n        grouped.setdefault(SECTIONS.get(commit.type, 'Other'), []).append(commit)\n    lines = []\n    for title in sorted(grouped):\n        lines.append(f'### {title}')\n        for commit in grouped[title]:\n            mark = '!' if commit.breaking else ''\n            scope = f'({commit.scope})' if commit.scope else ''\n            prefix = f'{scope}{mark}'\n            lines.append(f'- {prefix} {commit.desc}' if prefix else f'- {commit.desc}')\n        lines.append('')\n    return '\\n'.join(lines).strip()\n\n\ndef main():\n    raw = [\n        'feat(export): add csv export',\n        'fix: guard empty page',\n        'chore: bump tooling',\n        'update stuff',\n        'refactor(core)!: drop legacy api\\n\\nBREAKING CHANGE: remove v1 endpoints',\n    ]\n    commits = [c for c in map(parse, raw) if c]\n    assert len(commits) == 4, commits\n    assert bump('1.4.2', commits) == '2.0.0'\n    feats = [c for c in commits if c.type == 'feat']\n    fixes = [c for c in commits if c.type == 'fix']\n    assert bump('0.9.1', feats) == '0.10.0'\n    assert bump('1.4.2', fixes) == '1.4.3'\n    print(bump('1.4.2', commits))\n    print(render(commits))\n\n\nif __name__ == '__main__':\n    main()\n",
        "checks": [
          "能否让无法解析的提交被过滤掉，commits 长度为 4",
          "能否让含感叹号或 BREAKING CHANGE: 的提交触发主版本跳变",
          "能否让 0.x 版本下的破坏性变更只升次版本",
          "能否按类型分组输出，且 scope 与感叹号出现在条目里"
        ],
        "hints": [
          "先只取消息的第一行做正则匹配，正文可能含有冒号干扰解析",
          "breaking 有两个来源：首行感叹号与正文里的 BREAKING CHANGE，先判断后再算版本",
          "0.x 的分支要单独处理，否则 0.9.1 会被算成 1.0.0"
        ]
      }
    ]
  },
  "06-04-05": {
    "concept": {
      "oneLine": "为每个解释器版本建独立环境各跑一遍，让只在某个版本坏掉的问题提前暴露",
      "points": [
        "tox 按环境名绑定解释器（py39、py310、py311），每个环境新建虚拟环境并只装声明的依赖。",
        "nox 用 Python 写会话配置，能按条件生成组合，代价是配置本身也是需要维护的代码。",
        "矩阵只覆盖声明过的组合；依赖不锁版本时，同一份配置在不同时间会装出不同结果。",
        "本地矩阵与 CI 矩阵是两份清单，不同步就会出现“CI 绿、本地某版本红”。",
        "低版本上用了高版本语法会在导入阶段就崩，此时测试一条都没跑，要区分收集失败与断言失败。"
      ],
      "terms": [
        {
          "name": "env 因子",
          "def": "tox 从环境名里解析出的 py311、django42 等标记，用来决定解释器与依赖"
        },
        {
          "name": "noxfile",
          "def": "用 Python 函数与装饰器声明测试会话的配置文件，可写条件逻辑"
        },
        {
          "name": "skip_missing_interpreters",
          "def": "控制本机缺少某版本解释器时是跳过还是判定失败的开关"
        },
        {
          "name": "收集失败",
          "def": "测试尚未执行就在导入或解析阶段报错，测试计数为零"
        }
      ]
    },
    "principle": {
      "body": "tox 解析配置得到环境列表，逐个检查解释器，创建独立虚拟环境，安装依赖与项目，再按 commands 执行。环境名里的 py311 因子参与解释器判定，django42 这类因子配合依赖的条件语法，只在该组合下装指定版本。nox 执行 noxfile.py，用装饰器声明会话，同一个函数按参数列表展开成多个会话，因此能用条件与循环决定矩阵形状。\n\n开发环境会掩盖三个事实：装过的包比声明的多、解释器只有一个版本、上次产物还在。tox 的核心不是跑测试，而是在干净、可复制、指定解释器的环境里跑测试；它不复用你的虚拟环境，忘了写进依赖会立刻变成 ImportError。requires-python 是对外承诺，只有真在该版本跑过才算数。\n\n覆盖范围等于写下的组合数乘以依赖的实际解析结果。deps 不锁版本，同一矩阵在不同时间会装出不同结果。失败位置也是边界：低版本上用 match 或 int | None，导入阶段就抛错，测试一条没跑，failed 可能仍是 0，只看 failed 会把红误读成无事。缺解释器时 skip_missing_interpreters 默认跳过，矩阵静默缩水。\n\n可验证：tox -e py311 -- --collect-only 只验证可导入与可收集，不执行断言；把顶层 import tomllib 放进声明 >=3.9 的项目，3.9 环境报 ModuleNotFoundError，测试计数为零。",
      "source": null,
      "pitfalls": [
        "只在本地那一个解释器上跑过就发布，requires-python 里的低版本承诺从未被验证。",
        "矩阵里写了 py39，代码却用了 3.10 才有的语法，收集阶段就崩，测试一条没跑。",
        "依赖不锁版本，同一份 tox 配置在不同月份装出不同依赖，红绿不可复现。",
        "缺解释器时被静默跳过，以为覆盖了全部版本，实际矩阵只剩一半。"
      ]
    },
    "objective": [
      {
        "id": "06-04-05-o1",
        "q": "tox 与 pytest 在测试流程里的分工，正确描述是哪个？",
        "options": [
          "tox 负责断言与夹具，pytest 负责创建虚拟环境",
          "tox 负责建环境、装依赖、执行命令，pytest 是被执行对象",
          "两者功能重叠，装一个就不需要另一个",
          "tox 只做代码风格检查，pytest 才跑测试"
        ],
        "answer": 1,
        "explain": "A 把职责完全颠倒；C 忽略了两者层次不同，tox 可以跑 pytest 也可以跑别的命令；D 编造了 tox 的用途。B 说清了环境管理与测试框架的层次关系。",
        "tag": "concept"
      },
      {
        "id": "06-04-05-o2",
        "q": "tox 每个环境都新建虚拟环境而不复用开发环境，主要收益是什么？",
        "options": [
          "让测试跑得更快，省去导入第三方包的时间",
          "避免污染全局 site-packages，仅此一项",
          "暴露“依赖没声明、恰好本地装过”的隐式依赖",
          "让 pytest 能并行执行用例"
        ],
        "answer": 2,
        "explain": "A 方向相反，新建环境更慢；B 只说了一半，隔离全局只是附带收益；D 是 pytest-xdist 的职责。C 指出干净环境能逼出漏声明的依赖。",
        "tag": "principle"
      },
      {
        "id": "06-04-05-o3",
        "q": "requires-python 写 >=3.9 的项目在模块顶层写了 import tomllib，在 py39 环境跑 tox 会发生什么？",
        "options": [
          "导入阶段抛 ModuleNotFoundError，测试一条都没执行",
          "断言失败一条，其余用例正常执行",
          "自动降级到 3.11 解释器继续跑",
          "语法错误导致 tox 配置解析失败"
        ],
        "answer": 0,
        "explain": "B 以为能跑到断言，导入失败时模块根本没加载；C 编造了解释器降级，tox 不会替换版本；D 混淆了配置错误与代码错误。A 与收集阶段就失败的事实一致。",
        "tag": "pitfall"
      },
      {
        "id": "06-04-05-o4",
        "q": "def f(x: int | None) -> None: ... 这段代码在 Python 3.9 上直接导入会怎样？",
        "options": [
          "正常导入，注解不参与运行时求值",
          "正常导入，但调用 f 时才抛 TypeError",
          "导入时抛 SyntaxError，管道符不是合法语法",
          "导入时抛 TypeError，因为 3.9 的类型不支持 | 运算"
        ],
        "answer": 3,
        "explain": "A 忽略了默认的注解求值行为；B 把错误推迟到调用，实际发生在定义时；C 混淆了语法与运算，管道符本身是合法运算符。D 与联合类型在 3.10 才引入的事实一致。",
        "tag": "practice"
      },
      {
        "id": "06-04-05-o5",
        "q": "项目要跑 4 个 Python 版本乘 2 个依赖版本的组合，且某个组合需要额外装一个兼容包，选哪个更合适？",
        "options": [
          "手写 shell 脚本循环调用 pytest，最灵活",
          "用 nox，按 Python 代码生成组合并在特定会话里追加依赖",
          "用 tox 的默认环境列表，把所有依赖一次装齐",
          "只跑最新版本，其余版本等用户反馈"
        ],
        "answer": 1,
        "explain": "A 要自己处理环境创建与清理，最容易漂移；C 把所有依赖一次装齐会让组合失去意义；D 放弃了对低版本的承诺。B 的条件逻辑正好匹配“某组合需要额外包”的需求。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "06-04-05-s1",
        "task": "写一个矩阵规划器：输入 Python 版本列表、依赖版本列表与 requires-python 约束，输出每个环境的名字、命令与被跳过的原因；用断言验证越界版本与缺失解释器都被标出。",
        "scaffold": "from itertools import product\n\n\ndef parse_min(spec):\n    # 在这里把 '>=3.10' 解析成 (3, 10)\n    return (3, 0)\n\n\ndef build_matrix(python_versions, dep_versions, requires_python, available):\n    # 在这里生成环境列表，每项含 env / py / dep / skip 或 command\n    return []\n\n\nif __name__ == '__main__':\n    pass\n",
        "solution": "from itertools import product\n\n\ndef parse_min(spec):\n    text = spec.strip()\n    if not text.startswith('>='):\n        raise ValueError(f'只支持 >= 形式的约束: {spec}')\n    return tuple(int(part) for part in text[2:].split('.'))\n\n\ndef build_matrix(python_versions, dep_versions, requires_python, available):\n    floor = parse_min(requires_python)\n    envs = []\n    for py, dep in product(python_versions, dep_versions):\n        version = tuple(int(p) for p in py.split('.'))\n        name = 'py{}-dep{}'.format(py.replace('.', ''), dep.replace('.', ''))\n        entry = {'env': name, 'py': py, 'dep': dep}\n        if version \u003c floor:\n            entry['skip'] = 'below requires-python'\n        elif py not in available:\n            entry['skip'] = 'interpreter not installed'\n        else:\n            entry['skip'] = None\n            entry['command'] = f'dep=={dep} pytest -q'\n        envs.append(entry)\n    return envs\n\n\ndef main():\n    envs = build_matrix(['3.9', '3.10', '3.11'], ['2.0', '2.1'],\n                        '>=3.10', {'3.10', '3.11'})\n    assert len(envs) == 6, len(envs)\n    skipped = [e for e in envs if e['skip']]\n    assert len(skipped) == 2, skipped\n    assert all(e['skip'] == 'below requires-python' for e in skipped)\n    for env in envs:\n        state = env['skip'] or env['command']\n        print(env['env'], '->', state)\n\n\nif __name__ == '__main__':\n    main()\n",
        "checks": [
          "能否把 3.9 的两个组合标成低于 requires-python",
          "能否把本机缺失的解释器标成未安装而不是直接失败",
          "能否为可执行组合生成含依赖版本与 pytest 的命令",
          "能否说明为什么矩阵要先过滤再执行，而不是全部跑一遍"
        ],
        "hints": [
          "版本比较先把字符串切成整数元组，字符串比较会把 3.10 判成小于 3.9",
          "先判 requires-python 再判解释器是否可用，两个原因不能混成一个",
          "用 product 展开组合，环境名里去掉点号便于阅读"
        ]
      }
    ]
  },
  "06-04-06": {
    "concept": {
      "oneLine": "把审查拆成正确性、边界、可读性三层清单，格式判断交给工具",
      "points": [
        "审查顺序固定：先问什么输入会让它错，再看结构与命名，格式问题交给格式化工具。",
        "清单项必须是可回答的问题，例如空输入与 None 会走到哪个分支，而不是“注意健壮性”。",
        "机器能判的缩进、导入顺序、行长、未使用变量，不该占用人的注意力。",
        "审查结论要落在可执行动作上：改代码、补测试，或明确说不改并给出理由。",
        "单次改动越大，能展开的分支越少，所以拆小 PR 是清单生效的前提。"
      ],
      "terms": [
        {
          "name": "分层审查",
          "def": "按正确性、边界、可读性、风格逐层过，前层不过不谈后层"
        },
        {
          "name": "PR 模板",
          "def": "把清单固化成提交前必答项，避免依赖审查者的记忆"
        },
        {
          "name": "静态检查",
          "def": "在运行前判定格式与常见缺陷的工具，结果确定并可自动化"
        },
        {
          "name": "审查粒度",
          "def": "单次改动的大小，直接影响单位行缺陷的发现率"
        }
      ]
    },
    "principle": {
      "body": "审查是在有限注意力下做缺陷检测。人的工作记忆能同时处理的变量很少，面对一段改动时，“这段逻辑在边界上是否成立”与“缩进是否四个空格”竞争同一份注意力，而后者有确定的机器答案、前者没有。把风格剥离出去，等于把可判定问题交给可判定工具，人只处理需要理解意图的部分。清单要分层的机制原因也在这里：层的顺序对应注意力从语义到形式的收敛方向，先看错的后果，再看形式。\n\n没有清单时，审查容易退化成两种模式：逐行挑格式，看起来认真，实际缺陷收益接近零；或整体扫一眼给通过，信息量为零。两者都不是审查者偷懒，而是缺少可执行的默认动作。清单把“该看什么”变成不需要现场决策的流程，也让“没发现问题”成为可被追问的结论——如果清单里有“并发共享状态是否加锁”这一项，回答“没有共享状态”本身就是有价值的审查信息。\n\n清单会退化。项写得抽象（保证代码质量）就没人能用；项太多（三十条）会被整体跳过；只覆盖风格项，审查就变成风格指南复读。另一个边界是改动规模：一次几百行，审查者只能做浅层扫描，边界分支根本不会被展开，缺陷发现率随规模下降，所以清单必须配“拆小改动”这条流程约束，否则清单自身失效。还有意图缺失：描述里不写为什么，审查者无法判断正确性，只能评风格，这正是很多审查流于形式的根因。\n\n可验证的判断不需要主观争论。把一次审查的评论按四层分类计数，若风格类占多数，说明工具链缺 ruff 或没有提交前钩子；若边界类为零，说明失败路径没人看过。另一个可复现实验：对同一份代码先跑 ruff 再人工审查，人工评论里的格式类条目应显著减少——如果没减少，说明清单没有真正把格式项移出人的职责。",
      "source": null,
      "pitfalls": [
        "审查只讨论命名与空行，真正的边界漏洞（空列表、None、并发写）无人过问。",
        "清单写成“注意健壮性”这类抽象条目，审查者无法执行，等于没有清单。",
        "一次改动几百行，审查者只能扫标题，边界分支根本没被展开。",
        "用一句通过代替结论，没说明看过哪几层，问题被流程绿灯掩盖。"
      ]
    },
    "objective": [
      {
        "id": "06-04-06-o1",
        "q": "一次代码审查里，最该优先确认的是哪一类问题？",
        "options": [
          "逻辑在边界输入下是否仍然正确",
          "变量命名是否符合团队偏好",
          "空行数量与导入排序是否整齐",
          "每一行是否都配有注释"
        ],
        "answer": 0,
        "explain": "B 与 C 属于可交给格式化工具与 linter 的项，占用人的注意力收益最低；D 属于过度要求，注释应解释原因而非逐行覆盖。A 是机器无法替代的判断。",
        "tag": "concept"
      },
      {
        "id": "06-04-06-o2",
        "q": "把格式问题交给 ruff 这类工具而不是人工审查，核心理由是什么？",
        "options": [
          "工具能理解业务意图，判断比人更准",
          "人工审查格式更容易发现潜在缺陷",
          "格式是确定性规则，工具判定稳定且不消耗人的注意力",
          "工具能替代全部审查，人只需看 CI 是否绿"
        ],
        "answer": 2,
        "explain": "A 夸大了工具能力，工具不理解意图；B 与事实相反，逐行看格式几乎不产生缺陷收益；D 把工具能判定的部分当成全部。C 说清了确定性问题该由确定性手段处理。",
        "tag": "principle"
      },
      {
        "id": "06-04-06-o3",
        "q": "审查者只回复一句通过就批准了改动，最大的问题是什么？",
        "options": [
          "没有礼貌性地指出优点，影响作者积极性",
          "违反流程，通过不是合法状态",
          "会让 CI 变慢，因为缺少评论记录",
          "没有留下看过哪几层的证据，缺陷可能被流程绿灯掩盖"
        ],
        "answer": 3,
        "explain": "A 与缺陷检测无关；B 编造了状态合法性；C 把评论与构建时间错误关联。D 指出无信息的批准等于没有审查，这是清单要解决的失效模式。",
        "tag": "pitfall"
      },
      {
        "id": "06-04-06-o4",
        "q": "审查下面这段代码时，最该提出的问题是哪个？\ndef append_item(item, bucket=[]):\n    bucket.append(item)\n    return bucket",
        "options": [
          "缺少类型注解，应补上 list",
          "默认参数是可变列表，多次调用会共享同一个列表",
          "函数名应改成 add_item，动词更准确",
          "应加一行 docstring 说明返回值"
        ],
        "answer": 1,
        "explain": "A 与 D 是改进项，不是缺陷；C 属于命名偏好，不影响行为。B 指出的是会产生错误结果的机制问题：默认值在定义时求值一次，并被所有调用共享。",
        "tag": "practice"
      },
      {
        "id": "06-04-06-o5",
        "q": "团队审查耗时且经常漏掉逻辑问题，最该先做哪件事？",
        "options": [
          "要求所有改动必须两位资深工程师逐行看过",
          "把审查清单增加到三十条，覆盖所有规范",
          "接入 ruff 与提交前钩子挡掉格式问题，同时限制单次改动规模",
          "取消审查，全部依赖 CI 的测试通过率"
        ],
        "answer": 2,
        "explain": "A 增加人力但没改变注意力被格式消耗的结构；B 会让清单被整体跳过；D 放弃了测试覆盖不到的设计与边界判断。C 同时处理注意力被占用与改动过大两个根因。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "06-04-06-s1",
        "task": "用 ast 写一个审查辅助脚本，扫描给定源码，输出四类问题：可变默认参数、裸 except、函数过长、缺 docstring，并按严重级别排序。",
        "scaffold": "import ast\n\nMAX_LINES = 20\n\n\ndef check_source(source, max_lines=MAX_LINES):\n    tree = ast.parse(source)\n    findings = []\n    # 在这里遍历节点，填充 findings\n    return findings\n\n\nif __name__ == '__main__':\n    print(check_source('def f(x, acc=[]):\\n    return x\\n'))\n",
        "solution": "import ast\n\nMAX_LINES = 20\n\n\ndef check_source(source, max_lines=MAX_LINES):\n    tree = ast.parse(source)\n    findings = []\n\n    for node in ast.walk(tree):\n        if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)):\n            for default in node.args.defaults:\n                if isinstance(default, (ast.List, ast.Dict, ast.Set)):\n                    findings.append({\n                        'line': node.lineno,\n                        'level': 'high',\n                        'kind': 'mutable-default',\n                        'detail': f'{node.name} 的默认值是可变容器',\n                    })\n            span = (node.end_lineno or node.lineno) - node.lineno + 1\n            if span > max_lines:\n                findings.append({\n                    'line': node.lineno,\n                    'level': 'medium',\n                    'kind': 'long-function',\n                    'detail': f'{node.name} 有 {span} 行，超过 {max_lines}',\n                })\n            if ast.get_docstring(node) is None and not node.name.startswith('_'):\n                findings.append({\n                    'line': node.lineno,\n                    'level': 'low',\n                    'kind': 'missing-docstring',\n                    'detail': f'{node.name} 没有 docstring',\n                })\n        if isinstance(node, ast.ExceptHandler) and node.type is None:\n            findings.append({\n                'line': node.lineno,\n                'level': 'high',\n                'kind': 'bare-except',\n                'detail': '裸 except 会吞掉所有异常',\n            })\n\n    order = {'high': 0, 'medium': 1, 'low': 2}\n    return sorted(findings, key=lambda f: (order[f['level']], f['line']))\n\n\nSAMPLE = '''\ndef collect(items, bucket=[]):\n    bucket.extend(items)\n    return bucket\n\n\ndef risky(path):\n    try:\n        open(path)\n    except:\n        pass\n    return None\n'''\n\n\nif __name__ == '__main__':\n    result = check_source(SAMPLE)\n    for item in result:\n        print(item['level'], item['line'], item['kind'], item['detail'])\n    kinds = {item['kind'] for item in result}\n    assert 'mutable-default' in kinds\n    assert 'bare-except' in kinds\n",
        "checks": [
          "能否识别列表、字典、集合字面量作为默认参数的情况",
          "能否把裸 except（没有异常类型）与 except Exception 区分开",
          "能否用 end_lineno 计算函数行数并标出超长函数",
          "能否按 high、medium、low 的等级排序输出"
        ],
        "hints": [
          "ast.walk 会遍历全部节点，函数与 except 各用一个分支处理",
          "可变默认值只看 FunctionDef.args.defaults，关键字默认值在 kw_defaults 里",
          "排序用 (等级权重, 行号) 元组做 key，输出顺序才稳定"
        ]
      }
    ]
  }
});
