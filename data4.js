/* 自动生成，请勿手改。真源：parts/*.json（由 scratch/merge-parts.mjs 合成）
   契约：tree{stages→topics→leaves} + content{<leafId>:{concept,principle,objective,subjective}} */
window.LANGTREE_STAGES = window.LANGTREE_STAGES || [];
window.LANGTREE_CONTENT = window.LANGTREE_CONTENT || {};

LANGTREE_STAGES.push({
  "id": "07",
  "title": "数据、Web 与服务",
  "sub": "数据库 · Web 框架 · 缓存与任务",
  "topics": [
    {
      "id": "07-01",
      "title": "数据库",
      "leaves": [
        {
          "id": "07-01-01",
          "t": "sqlite3 与事务",
          "n": "零依赖本地库，注意连接、提交与并发写",
          "l": 1,
          "k": "忘了 commit，数据看起来写了实际没落盘"
        },
        {
          "id": "07-01-02",
          "t": "SQLAlchemy 2.0 Session",
          "n": "Session 是工作单元，负责身份映射与刷新",
          "l": 2,
          "k": "Session 当全局单例用，线程间共享直接崩"
        },
        {
          "id": "07-01-03",
          "t": "连接池与 N+1 查询",
          "n": "池大小决定并发上限，N+1 让查询次数爆炸",
          "l": 2,
          "k": "循环里逐条查关联表，一条列表页打出上千次 SQL"
        },
        {
          "id": "07-01-04",
          "t": "迁移与 Alembic",
          "n": "把表结构变更写成可重放脚本，纳入版本控制",
          "l": 2,
          "k": "直接改模型不改迁移，线上表结构与代码不一致"
        },
        {
          "id": "07-01-05",
          "t": "事务隔离与并发写",
          "n": "隔离级别决定可见性与锁等待方式",
          "l": 3,
          "k": "长事务持锁不放，连接池被拖干",
          "isNew": true
        },
        {
          "id": "07-01-06",
          "t": "索引与执行计划",
          "n": "复合索引遵循最左前缀，EXPLAIN 才知道到底走没走",
          "l": 2,
          "k": "给低基数列建索引，优化器直接不用",
          "isNew": true
        }
      ]
    },
    {
      "id": "07-02",
      "title": "Web 服务",
      "leaves": [
        {
          "id": "07-02-01",
          "t": "FastAPI 与 Pydantic 校验",
          "n": "类型注解直接生成请求校验与接口文档",
          "l": 1,
          "k": "Pydantic v1 与 v2 语法混用，校验行为不一致"
        },
        {
          "id": "07-02-02",
          "t": "依赖注入与中间件",
          "n": "Depends 组合可复用依赖，中间件处理横切逻辑",
          "l": 2,
          "k": "在依赖里做重活，每个请求都付一次成本"
        },
        {
          "id": "07-02-03",
          "t": "异常处理与状态码",
          "n": "统一异常处理器把内部错误映射成稳定的响应结构",
          "l": 2,
          "k": "把内部异常栈直接返回给客户端，泄漏实现细节"
        },
        {
          "id": "07-02-04",
          "t": "认证与限流",
          "n": "令牌校验放中间件，限流按主体维度而不是 IP",
          "l": 3,
          "k": "限流只按 IP，NAT 后的用户互相拖累"
        },
        {
          "id": "07-02-05",
          "t": "请求生命周期与后台任务",
          "n": "响应发出后请求上下文已销毁，后台任务不能再用它",
          "l": 3,
          "k": "在 BackgroundTasks 里复用请求的 db session",
          "isNew": true
        },
        {
          "id": "07-02-06",
          "t": "分页、过滤与排序设计",
          "n": "游标分页稳定，偏移分页在深页会退化",
          "l": 2,
          "k": "深分页用大 offset，等于全表扫描",
          "isNew": true
        }
      ]
    },
    {
      "id": "07-03",
      "title": "缓存、任务与可观测",
      "leaves": [
        {
          "id": "07-03-01",
          "t": "Redis 缓存模式",
          "n": "旁路缓存、过期打散、防穿透",
          "l": 2,
          "k": "缓存与数据库双写无序，读到长期旧值"
        },
        {
          "id": "07-03-02",
          "t": "异步任务队列",
          "n": "把长耗时任务移出请求路径，靠队列解耦",
          "l": 2,
          "k": "任务里操作请求上下文对象，worker 里必崩"
        },
        {
          "id": "07-03-03",
          "t": "幂等与重试",
          "n": "重试必须幂等，幂等键放服务端",
          "l": 3,
          "k": "无脑重试非幂等操作，重复扣款"
        },
        {
          "id": "07-03-04",
          "t": "日志、指标与追踪",
          "n": "结构化日志 + 关键指标 + trace id 贯穿",
          "l": 2,
          "k": "日志没有请求 ID，多实例下无法拼出一条链路"
        },
        {
          "id": "07-03-05",
          "t": "缓存一致性与失效",
          "n": "先写库再删缓存，删除失败要有补偿路径",
          "l": 3,
          "k": "更新库与更新缓存不是原子操作，读到旧值",
          "isNew": true
        },
        {
          "id": "07-03-06",
          "t": "分布式锁与租约",
          "n": "SET NX PX 加随机值，释放前比对持有者",
          "l": 3,
          "k": "锁过期后旧持有者继续写，互斥失效",
          "isNew": true
        }
      ]
    },
    {
      "id": "07-04",
      "title": "数据处理与科学计算",
      "leaves": [
        {
          "id": "07-04-01",
          "t": "DataFrame 的心智模型",
          "n": "带标签的列式二维表，运算按索引对齐而不是按位置",
          "l": 2,
          "k": "用 for 循环逐行处理 DataFrame，慢几个数量级",
          "isNew": true
        },
        {
          "id": "07-04-02",
          "t": "groupby 与聚合",
          "n": "拆分-应用-合并三段式，聚合函数决定输出形状",
          "l": 2,
          "k": "groupby 后链式赋值不落回原表",
          "isNew": true
        },
        {
          "id": "07-04-03",
          "t": "缺失值与类型提升",
          "n": "NaN 是浮点值，会让整列升为 float，Nullable 类型要显式声明",
          "l": 3,
          "k": "用 == 判断 NaN，永远为假",
          "isNew": true
        },
        {
          "id": "07-04-04",
          "t": "文件格式与读写性能",
          "n": "Parquet 列存带压缩适合分析，CSV 通用但解析慢",
          "l": 2,
          "k": "几百 MB 的 CSV 全量读入内存",
          "isNew": true
        },
        {
          "id": "07-04-05",
          "t": "时间序列与重采样",
          "n": "时间索引 + 频率决定重采样与窗口计算的含义",
          "l": 3,
          "k": "丢掉时区后做跨时区对齐",
          "isNew": true
        },
        {
          "id": "07-04-06",
          "t": "分块与并行计算",
          "n": "chunksize、Polars、Dask 是三种不同量级的解法",
          "l": 3,
          "k": "单机内存硬扛超出容量的数据",
          "isNew": true
        }
      ]
    }
  ]
});

LANGTREE_STAGES.push({
  "id": "08",
  "title": "性能、架构与发布",
  "sub": "profile · 扩展 · 插件机制 · 打包与运维",
  "topics": [
    {
      "id": "08-01",
      "title": "性能",
      "leaves": [
        {
          "id": "08-01-01",
          "t": "先测量再优化",
          "n": "timeit 测微基准，cProfile 找热点，别凭直觉",
          "l": 1,
          "k": "先改代码再测，改完发现瓶颈在数据库"
        },
        {
          "id": "08-01-02",
          "t": "向量化与 NumPy",
          "n": "把循环下沉到 C 层，按数组整体运算",
          "l": 2,
          "k": "在 NumPy 数组上写 Python for 循环，比列表还慢"
        },
        {
          "id": "08-01-03",
          "t": "C 扩展、Cython 与 Rust",
          "n": "热点路径用编译语言重写，接口保持 Pythonic",
          "l": 3,
          "k": "为 5% 的耗时引入整套编译工具链"
        },
        {
          "id": "08-01-04",
          "t": "内存与垃圾回收",
          "n": "引用计数为主，循环垃圾靠分代收集",
          "l": 3,
          "k": "对象实现 __del__ 形成环，回收不掉"
        },
        {
          "id": "08-01-05",
          "t": "数据结构选型与复杂度",
          "n": "按操作频率选结构，别让 O(n) 藏在循环里",
          "l": 2,
          "k": "循环里用 in list 做成员判断",
          "isNew": true
        },
        {
          "id": "08-01-06",
          "t": "内存剖析与对象开销",
          "n": "getsizeof 不含被引用对象，tracemalloc 才看得到真实分配",
          "l": 3,
          "k": "用 getsizeof 估算整个列表的真实内存",
          "isNew": true
        }
      ]
    },
    {
      "id": "08-02",
      "title": "架构与扩展",
      "leaves": [
        {
          "id": "08-02-01",
          "t": "entry_points 插件机制",
          "n": "用安装元数据做发现，不改宿主代码即可扩展",
          "l": 3,
          "k": "自己扫目录导入模块，安全与顺序都不可控"
        },
        {
          "id": "08-02-02",
          "t": "依赖注入与分层",
          "n": "把「创建依赖」与「使用依赖」分开，便于替换与测试",
          "l": 2,
          "k": "在业务函数里直接 new 客户端，测试无法替换"
        },
        {
          "id": "08-02-03",
          "t": "常用设计模式",
          "n": "策略、适配器、模板方法在 Python 里常以函数与协议表达",
          "l": 2,
          "k": "照搬 Java 的类层次，写出十几个只有一个方法的类"
        },
        {
          "id": "08-02-04",
          "t": "何时不该抽象",
          "n": "只有一处实现、且没有第二次变化预期时，抽象是负债",
          "l": 3,
          "k": "为「将来可能换实现」提前造接口，结果从没换过"
        },
        {
          "id": "08-02-05",
          "t": "接口边界与契约测试",
          "n": "跨进程边界必须有契约测试兜住序列化与字段变更",
          "l": 3,
          "k": "只做单元测试，字段改名到集成才炸",
          "isNew": true
        },
        {
          "id": "08-02-06",
          "t": "技术债与重构节奏",
          "n": "借债要有偿还计划，重构要能单独回滚",
          "l": 2,
          "k": "重构和新功能混在同一个 PR 里",
          "isNew": true
        }
      ]
    },
    {
      "id": "08-03",
      "title": "发布与运维",
      "leaves": [
        {
          "id": "08-03-01",
          "t": "构建 wheel 与发布",
          "n": "sdist 与 wheel 各司其职，发布前在干净环境验证",
          "l": 2,
          "k": "本地装得上就发布，用户装完缺文件"
        },
        {
          "id": "08-03-02",
          "t": "语义化版本与变更日志",
          "n": "主版本破坏兼容，次版本加功能，补丁修缺陷",
          "l": 1,
          "k": "功能更新发成补丁号，下游自动升级踩雷"
        },
        {
          "id": "08-03-03",
          "t": "容器镜像与分层",
          "n": "依赖层在前、代码层在后，多阶段构建瘦身",
          "l": 2,
          "k": "把 venv 与源码拷进同一层，改一行代码重建全部"
        },
        {
          "id": "08-03-04",
          "t": "灰度、监控与回滚",
          "n": "小流量验证，指标异常自动回滚",
          "l": 3,
          "k": "没有回滚预案就上线，出事只能硬改"
        },
        {
          "id": "08-03-05",
          "t": "配置管理与环境分离",
          "n": "配置从环境注入，代码里不写环境分支",
          "l": 2,
          "k": "把密钥写进镜像，一泄全泄",
          "isNew": true
        },
        {
          "id": "08-03-06",
          "t": "容量规划与压测",
          "n": "压测找吞吐拐点，按拐点留余量而不是按平均值",
          "l": 3,
          "k": "只看平均延迟，P99 早就爆了",
          "isNew": true
        }
      ]
    },
    {
      "id": "08-04",
      "title": "安全与可靠性",
      "leaves": [
        {
          "id": "08-04-01",
          "t": "输入校验与注入防范",
          "n": "白名单校验输入，SQL 一律参数化，绝不拼字符串",
          "l": 2,
          "k": "把用户输入直接拼进 SQL 或 shell 命令",
          "isNew": true
        },
        {
          "id": "08-04-02",
          "t": "密钥与配置安全",
          "n": "密钥从环境或密钥服务注入，最小权限，永不进日志",
          "l": 2,
          "k": "密钥进了仓库、镜像或日志",
          "isNew": true
        },
        {
          "id": "08-04-03",
          "t": "依赖供应链安全",
          "n": "锁版本、扫漏洞、校验来源，缺一不可",
          "l": 3,
          "k": "随手装最新版，上游被投毒一并中招",
          "isNew": true
        },
        {
          "id": "08-04-04",
          "t": "熔断、降级与隔离",
          "n": "下游故障时快速失败，避免线程池被拖死",
          "l": 3,
          "k": "没有超时的级联阻塞拖垮整个服务",
          "isNew": true
        },
        {
          "id": "08-04-05",
          "t": "备份、恢复与演练",
          "n": "没演练过恢复的备份等于没有备份",
          "l": 2,
          "k": "备份天天跑，从没验过能不能还原",
          "isNew": true
        },
        {
          "id": "08-04-06",
          "t": "资源限制与超时治理",
          "n": "CPU、内存、文件描述符、并发数都要有上限",
          "l": 2,
          "k": "无上限的并发与无界队列",
          "isNew": true
        }
      ]
    }
  ]
});

Object.assign(LANGTREE_CONTENT, {
  "07-01-01": {
    "concept": {
      "oneLine": "把整库放进单个文件、由进程内 C 库直接读写的关系型存储引擎",
      "points": [
        "SQLite 是嵌入式库而不是服务进程，程序通过函数调用直接读写数据库文件，没有网络往返也没有账号体系。",
        "Python 的 sqlite3 连接默认处于隐式事务模式，增删改语句前自动开事务，必须显式提交才真正落盘。",
        "写事务在整个数据库文件上加排他锁，同一时刻只允许一个写者，其余写者只能等待 busy timeout 然后报错。",
        "它适合单机、读多写少、数据量在 GB 以内的场景；多机共享文件或高并发写要换成客户端-服务器型数据库。"
      ],
      "terms": [
        {
          "name": "隐式事务（isolation_level）",
          "def": "Python 3.12 之前的默认行为：执行增删改前自动 BEGIN，需要手动 commit 才生效。"
        },
        {
          "name": "WAL 模式",
          "def": "预写日志模式，写者追加日志而读者读旧快照，读写可以并发而不互相阻塞。"
        },
        {
          "name": "busy timeout",
          "def": "遇到锁时最多等待的毫秒数，超时便抛 database is locked 而不是无限排队。"
        },
        {
          "name": "参数化占位符",
          "def": "用问号或命名参数传值，由驱动负责转义绑定，避免字符串拼接带来的注入风险。"
        }
      ]
    },
    "principle": {
      "body": "SQLite 不是数据库服务，而是链接进宿主进程的 C 库：sqlite3.connect 只打开文件句柄并初始化页缓存，每条 SQL 都由进程内的 B 树模块直接读写该文件，不经过 socket 与账号认证，因此单语句延迟极低，也没有跨进程连接复用这一层。事务边界由 Python 3.12 前的 isolation_level 默认值控制：驱动在第一条 INSERT、UPDATE、DELETE 前自动发送 BEGIN，SELECT 不开事务。execute 成功只代表语句进入当前事务，数据还在页缓存与回滚日志里，只有 commit 才落盘，close 而未 commit 会回滚。3.12 起可用 autocommit 属性让调用方完全显式地 begin 与 commit，而部分版本的 DDL 仍会隐式提交，稳妥写法是用 with conn: 包住整段写操作。\n\n并发模型是第二个关键。回滚日志模式下写事务在整库文件上取排他锁，写期间读者被阻塞；WAL 模式把改动追加到旁路日志，读者读自己的快照，读写可并发，但写者依旧只有一个。因此写吞吐上限就是单写者串行，第二个写者要等到 busy timeout 耗尽后抛 database is locked。\n\n设计动因是换取零部署：没有服务进程就没有端口、账号与运维窗口，拷走一个文件即完整备份，代价是把并发控制与权限校验让给应用层。边界因此明确：多进程或多机高并发写、需要行级锁与多写者、库文件放在网络文件系统上使文件锁不可靠，这些条件下继续用 SQLite 只会得到锁超时或文件损坏，应换客户端-服务器型数据库。\n\n三条可验证判断：另开连接时 A 未提交的 INSERT 对 B 不可见；A 不 commit 直接 close 后重连，插入的行不存在；把 journal_mode 切到 WAL 后重跑，B 的读不再被 A 的写阻塞。",
      "source": null,
      "pitfalls": [
        "只调用 execute 不调用 commit，进程退出时隐式回滚，控制台看着成功的数据一行都没留下。",
        "为省事给 connect 传 check_same_thread=False 后多线程共用一个连接，游标互相踩踏，出现难以复现的 ProgrammingError。",
        "把库文件放在共享目录里让多台机器同时写，网络文件系统的锁语义不完整，最终得到损坏的数据库文件。"
      ]
    },
    "objective": [
      {
        "id": "07-01-01-o1",
        "q": "与客户端-服务器型数据库相比，sqlite3 最本质的结构差别是什么？",
        "options": [
          "它以库的形式运行在应用进程内，直接读写数据库文件，没有独立服务进程",
          "它把数据全部存放在内存里，进程退出即丢失，因此只适合做临时缓存",
          "它通过本地回环端口的网络协议通信，只是把服务装在了同一台机器上",
          "它只支持单表查询，不支持 JOIN 与事务，属于键值存储的一种变体"
        ],
        "answer": 0,
        "explain": "A 正确指出库嵌入进程、无独立服务这一结构差异。B 说数据只在内存是错的，数据落在单个文件里且持久；C 把本地部署与嵌入式混淆，SQLite 根本不开端口；D 是事实错误，JOIN 与事务都支持。",
        "tag": "concept"
      },
      {
        "id": "07-01-01-o2",
        "q": "连接 A 执行 INSERT 后不提交，连接 B 在同一张表上 SELECT 读不到新行，直接机制是什么？",
        "options": [
          "SELECT 命中自己的页缓存快照，B 读到的是它连接建立时的旧缓存副本",
          "改动还在 A 的未提交事务里，未 commit 前对其他连接不可见，关连接还会回滚",
          "INSERT 先写进预写日志，需要后台线程异步合并，合并完成前谁也读不到",
          "B 的连接缺少读权限，SQLite 在跨连接读取时默认拒绝返回未提交的数据"
        ],
        "answer": 1,
        "explain": "B 指出的正是事务可见性：未提交改动不对外可见。A 把隔离归因成页缓存巧合，与真实机制不符；C 描述的异步合并并不存在；D 编造了权限概念，SQLite 库内没有账号体系。",
        "tag": "principle"
      },
      {
        "id": "07-01-01-o3",
        "q": "下面写法的问题在哪里：conn.execute(\"INSERT INTO t VALUES (1)\") 之后直接 conn.close()？",
        "options": [
          "execute 不接受字面量 SQL，必须先 prepare，否则语句不会被解析执行",
          "close 是幂等操作，重复关闭会抛异常，真正的问题是缺少 try 包裹",
          "没有 commit，close 会回滚当前事务，插入的行不会落盘，看似成功实则丢失",
          "INSERT 之后必须调用 cursor.fetchall() 才会执行，否则语句被丢弃"
        ],
        "answer": 2,
        "explain": "C 命中要点：隐式事务未提交，close 触发回滚。A 与 D 都误判了执行时机，语句其实已进入当前事务；B 把问题指向 close 的幂等性，与数据丢失无关。",
        "tag": "pitfall"
      },
      {
        "id": "07-01-01-o4",
        "q": "执行这段代码后打印的结果是什么？\nconn.execute(\"CREATE TABLE t(x)\")\nconn.execute(\"INSERT INTO t VALUES (1)\")\nconn.commit()\nconn.execute(\"INSERT INTO t VALUES (2)\")\nconn.close()\nprint(sqlite3.connect(path).execute(\"SELECT count(*) FROM t\").fetchone()[0])",
        "options": [
          "3，两条 INSERT 都执行过，建表语句本身也算一行记录",
          "2，commit 会把之后的改动一并提交，两条插入都会留下",
          "抛出异常，因为 close 之后不能再连接同一个数据库文件",
          "1，第二条 INSERT 未提交，close 时回滚，只剩已提交的那一行"
        ],
        "answer": 3,
        "explain": "D 正确：只有 commit 之前的那一行存活。A 把建表当成数据行，还忽略了回滚；B 误以为 commit 会覆盖之后的语句，它只覆盖当时的事务；C 编造了文件锁定，close 后可以重连。",
        "tag": "practice"
      },
      {
        "id": "07-01-01-o5",
        "q": "采集服务由 8 个进程同时往同一份数据高频写入，单机部署，日均 40 万行，当前频繁报 database is locked。最合适的处置是？",
        "options": [
          "把 busy timeout 调到 60 秒，让写者排队等待，其余不动",
          "换成客户端-服务器型数据库，由服务进程统一管理多写者与行级锁",
          "把 journal_mode 改成 WAL，写并发能力就已经足够",
          "给写入字段加索引，提高插入速度，从而缩短持锁时间"
        ],
        "answer": 1,
        "explain": "B 从并发模型上解决：多写者需要数据库层面的行锁与服务进程。A 只是延长等待，8 个写者串行排队会让延迟累积到不可用；C 的 WAL 仍只允许一个写者，读写并发不等于写写并发；D 会让插入更慢，方向相反。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "07-01-01-s1",
        "task": "用 sqlite3 实现带事务的批量导入函数：先建表，再在单个事务里插入若干行，故意在中途抛出约束异常，验证整批回滚；随后用正常批次验证全部落盘，并打印两种情形下的最终行数。",
        "scaffold": "import sqlite3\n\nDB = \"demo.db\"\n\n\ndef import_rows(db_path, rows):\n    \"\"\"在单个事务内批量写入，任何一行失败则整批回滚。\"\"\"\n    conn = sqlite3.connect(db_path)\n    try:\n        conn.execute(\n            \"CREATE TABLE IF NOT EXISTS item(\"\n            \"id INTEGER PRIMARY KEY, name TEXT NOT NULL)\"\n        )\n        # 在这里完成批量插入，并保证原子性\n        pass\n    finally:\n        conn.close()\n\n\ndef count_rows(db_path):\n    conn = sqlite3.connect(db_path)\n    try:\n        return conn.execute(\"SELECT count(*) FROM item\").fetchone()[0]\n    finally:\n        conn.close()\n\n\nif __name__ == \"__main__\":\n    print(count_rows(DB))",
        "solution": "import sqlite3\n\nDB = \"demo.db\"\n\n\ndef import_rows(db_path, rows):\n    \"\"\"在单个事务内批量写入，任何一行失败则整批回滚。\"\"\"\n    conn = sqlite3.connect(db_path)\n    try:\n        conn.execute(\n            \"CREATE TABLE IF NOT EXISTS item(\"\n            \"id INTEGER PRIMARY KEY, name TEXT NOT NULL)\"\n        )\n        with conn:\n            conn.executemany(\"INSERT INTO item(name) VALUES (?)\", rows)\n        return len(rows)\n    finally:\n        conn.close()\n\n\ndef count_rows(db_path):\n    conn = sqlite3.connect(db_path)\n    try:\n        return conn.execute(\"SELECT count(*) FROM item\").fetchone()[0]\n    finally:\n        conn.close()\n\n\nif __name__ == \"__main__\":\n    good = [(\"alpha\",), (\"beta\",), (\"gamma\",)]\n    import_rows(DB, good)\n    print(\"正常批次后行数:\", count_rows(DB))\n\n    bad = [(\"delta\",), (\"epsilon\",), (None,)]\n    try:\n        import_rows(DB, bad)\n    except sqlite3.IntegrityError as exc:\n        print(\"捕获异常:\", exc)\n    print(\"失败批次后行数:\", count_rows(DB))",
        "checks": [
          "能否说明 with conn: 在异常路径上执行的是回滚而不是提交",
          "失败批次之后行数是否仍然是 3，说明整批没有被部分写入",
          "是否用问号占位符传值，而不是把值拼进 SQL 字符串",
          "finally 里是否关闭连接，异常路径也不会泄漏句柄"
        ],
        "hints": [
          "先想清楚「整批要么全成要么全不成」对应哪种语句包裹方式",
          "把插入放进 try 块里观察异常类型，非空约束被违反会抛 IntegrityError",
          "用两次计数对照：一次在成功批次后，一次在失败批次后"
        ]
      }
    ]
  },
  "07-01-02": {
    "concept": {
      "oneLine": "跟踪对象改动、在需要时按依赖顺序统一发出 SQL 的一次性工作单元",
      "points": [
        "Session 是工作单元加身份映射：add 只登记对象，flush 才把积压的增删改按依赖顺序发送到数据库。",
        "同一 Session 内同一主键只对应一个 Python 对象，两次按主键取值命中身份映射，不会重复发 SELECT。",
        "commit 等于 flush 加事务提交；默认 expire_on_commit 为真，提交后对象属性失效，下次访问会重新查询。",
        "Session 不是线程安全的，正确粒度是每请求一个，而不是整个进程共享一个全局单例。"
      ],
      "terms": [
        {
          "name": "工作单元（Unit of Work）",
          "def": "把一次业务操作里的所有对象改动攒起来，在 flush 时统一按依赖排序写回。"
        },
        {
          "name": "身份映射（Identity Map）",
          "def": "Session 内部以主键为键的对象字典，保证同一行在内存里只有一个实体。"
        },
        {
          "name": "flush 与 commit",
          "def": "flush 只发 SQL 不提交事务，commit 先 flush 再提交，二者不是同义词。"
        },
        {
          "name": "expire_on_commit",
          "def": "提交后把实例属性标记为过期，下次访问触发重新加载，该开关默认开启。"
        }
      ]
    },
    "principle": {
      "body": "Session 不是数据库连接的包装，而是一次工作单元。session.add(obj) 只把对象放进待处理集合并在对象上挂一个状态标记，此刻一条 SQL 都不会发出；等到 flush 被触发——显式调用、执行查询前的自动 flush、或 commit 内部的 flush——Session 才遍历所有待处理对象，按外键依赖做拓扑排序，把 INSERT、UPDATE、DELETE 组成批次发出去。因此业务代码只改对象，SQL 的时机与顺序由 Session 决定。\n\n身份映射是第二个机制。Session 用主键索引已经加载的实体，按主键取两次只有第一次发 SELECT，第二次直接返回同一个对象，两次结果用 is 判断为真。这让「改了两处引用」不会互相覆盖，但也意味着 Session 里读到的是自己缓存的状态：别处用原生 SQL 改了行，Session 不知道。commit 后默认 expire_on_commit 为真，所有实例属性被标记过期，下一次属性访问才重新 SELECT，这既保证读到新值，也是「提交后再遍历列表触发 N 次查询」的来源。\n\n设计动因是把状态跟踪和 SQL 发送解耦：领域代码只表达「这个字段要变成什么」，批量化与顺序交给工作单元，减少往返并自动处理父子表插入顺序。代价是隐式性——SQL 何时发出不可见，一次属性访问可能触发一次往返。Session 也不是线程安全的，因为它持有可变的对象状态与事务上下文；正确粒度是每请求创建一个，由工厂生成，而不是全进程共享一个单例。\n\n失效边界有三类：跨线程或跨协程共享同一个 Session，会得到交叉事务与难以复现的状态错乱；Session 生命周期过长，身份映射无界增长且数据陈旧；在 Session 之外用原生 SQL 改数据，缓存与库脱节。可验证的判断：开启回显后 add 一条记录看不到 INSERT，flush 后才出现；同一主键 get 两次只产生一条 SELECT；把 expire_on_commit 设为 False，commit 后访问属性不再发查询。",
      "source": null,
      "pitfalls": [
        "把 Session 做成模块级全局对象，多线程请求共用，事务互相吞并，出错时只能看到一串状态不一致。",
        "以为 commit 之后对象还能直接读旧字段，没注意属性已被标记过期，在循环里逐个访问打出成百次 SELECT。",
        "在 Session 之外用原生 SQL 改了同一行，Session 缓存仍是旧值，提交时把别人的修改覆盖掉。"
      ]
    },
    "objective": [
      {
        "id": "07-01-02-o1",
        "q": "Session 与 Connection 的职责差别，哪一项描述最准确？",
        "options": [
          "Session 是 Connection 的别名，二者都只负责发送原始 SQL 并返回结果集",
          "Connection 负责跟踪实体状态，Session 只负责打开和关闭数据库连接",
          "Session 跟踪实体改动并按工作单元统一发送 SQL，Connection 是它借用的物理通道",
          "Session 只能在异步场景使用，同步场景必须直接用 Connection 执行 SQL"
        ],
        "answer": 2,
        "explain": "C 区分了工作单元与物理通道两层。A 把二者当同义词，忽略了实体状态跟踪；B 把职责对调了，跟踪实体的是 Session；D 编造了同步异步的强制划分，同步场景同样用 Session。",
        "tag": "concept"
      },
      {
        "id": "07-01-02-o2",
        "q": "调用 session.add(obj) 之后，为什么在回显日志里看不到对应的 INSERT？",
        "options": [
          "add 只登记对象状态，SQL 要等到 flush 时按依赖顺序统一发出",
          "add 把对象写进本地文件缓存，需要额外调用同步方法才会写入数据库",
          "INSERT 被延迟到 Session 被垃圾回收时执行，这是连接释放的副作用",
          "add 只对已持久化对象生效，新对象必须先 commit 才能进入待处理集合"
        ],
        "answer": 0,
        "explain": "A 说明工作单元的核心：登记与发送分离。B 编造了本地文件缓存这一层；C 把延迟执行归因于垃圾回收，实际由 flush 触发；D 说反了，新对象正是 add 的主要对象。",
        "tag": "principle"
      },
      {
        "id": "07-01-02-o3",
        "q": "下面的用法错在哪里：在模块顶层写 session_factory 后立刻调用一次，各线程直接导入这个实例来用。",
        "options": [
          "工厂返回的是类，直接调用会抛 TypeError，必须先把它实例化成对象",
          "这个实例不是线程安全的，跨线程共享会让事务互相干扰并出现状态错乱",
          "模块级对象无法被 import，Python 会拒绝导入可变的全局实例",
          "绑定必须在每次使用前重新指定，否则连接池会被这个对象独占"
        ],
        "answer": 1,
        "explain": "B 点中要害：Session 持有可变状态与事务上下文，不能跨线程共享。A 说错，工厂返回可调用对象，调用它是正常用法；C 与 D 都是编造的限制，模块级实例可被导入，绑定也不需要每次重设。",
        "tag": "pitfall"
      },
      {
        "id": "07-01-02-o4",
        "q": "执行下面这段代码，两次取值用 is 判断的结果是什么？\nwith Session(engine) as s:\n    u1 = s.get(User, 1)\n    u2 = s.get(User, 1)\n    print(u1 is u2)",
        "options": [
          "False，两次 get 各发一条 SELECT，得到两个互相独立的实体对象",
          "True，但两条 SELECT 都发了，只是返回时被合并成同一个对象",
          "False，第二次 get 直接返回 None，因为该主键已被第一次占用",
          "True，第二次命中身份映射，没有再发出任何 SELECT"
        ],
        "answer": 3,
        "explain": "D 正确：身份映射按主键缓存实体，第二次直接返回同一对象且不打 SQL。A 与 B 都以为会再发一次查询，B 甚至自相矛盾地承认是同一对象；C 编造了主键占用导致返回 None 的行为。",
        "tag": "practice"
      },
      {
        "id": "07-01-02-o5",
        "q": "一个 Web 服务要为每个请求提供数据库访问，请求内可能多次查询与写入。Session 的生命周期应该怎么安排？",
        "options": [
          "每请求创建一个 Session，请求结束时关闭，事务边界与请求边界对齐",
          "全进程共享一个 Session，减少创建开销，靠加锁保证并发安全",
          "每个查询函数内部各自新建 Session，用完即关，避免任何状态残留",
          "应用启动时创建一个 Session 并设为全局单例，请求之间复用连接上下文"
        ],
        "answer": 0,
        "explain": "A 让事务边界与请求边界一致，是标准做法。B 与 D 都是全局共享，Session 非线程安全且会让事务互相污染；C 让同一请求内的多次操作落在不同事务里，无法保证原子性，也丢掉了身份映射的收益。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "07-01-02-s1",
        "task": "用 SQLAlchemy 2.0 写一个可运行例子：定义模型，用 Session 插入一行，演示 add 之后未 flush 时查询拿不到、flush 后能拿到，并验证两次按主键取值指向同一对象。",
        "scaffold": "from sqlalchemy import String, create_engine, select\nfrom sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column\n\n\nclass Base(DeclarativeBase):\n    pass\n\n\nclass User(Base):\n    __tablename__ = \"user_account\"\n    id: Mapped[int] = mapped_column(primary_key=True)\n    name: Mapped[str] = mapped_column(String(30))\n\n\ndef main():\n    engine = create_engine(\"sqlite+pysqlite:///:memory:\")\n    Base.metadata.create_all(engine)\n    with Session(engine) as session:\n        # 在这里完成：新增对象、观察 flush 前后差异、验证身份映射\n        pass\n\n\nif __name__ == \"__main__\":\n    main()",
        "solution": "from sqlalchemy import String, create_engine, select\nfrom sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column\n\n\nclass Base(DeclarativeBase):\n    pass\n\n\nclass User(Base):\n    __tablename__ = \"user_account\"\n    id: Mapped[int] = mapped_column(primary_key=True)\n    name: Mapped[str] = mapped_column(String(30))\n\n\ndef main():\n    engine = create_engine(\"sqlite+pysqlite:///:memory:\")\n    Base.metadata.create_all(engine)\n\n    # autoflush 默认开启，查询前会自动 flush；关掉才能看清 flush 的边界\n    with Session(engine, autoflush=False) as session:\n        user = User(name=\"ada\")\n        session.add(user)\n\n        before = session.execute(select(User)).scalars().all()\n        print(\"flush 前查询条数:\", len(before))\n\n        session.flush()\n        after = session.execute(select(User)).scalars().all()\n        print(\"flush 后查询条数:\", len(after))\n\n        first = session.get(User, user.id)\n        second = session.get(User, user.id)\n        print(\"身份映射同一对象:\", first is second)\n\n        session.commit()\n        print(\"提交后主键:\", user.id)\n\n\nif __name__ == \"__main__\":\n    main()",
        "checks": [
          "能否解释 flush 与 commit 的区别，并说明演示里为什么要关掉 autoflush",
          "flush 前查询条数为 0、flush 后为 1，两组输出能否稳定复现",
          "同一主键两次取值是否返回同一对象，用 is 判断为 True",
          "commit 后访问主键属性是否在会话内完成，而不是等到会话关闭后报脱离错误"
        ],
        "hints": [
          "先确认 add 与 flush 各自改变了什么状态，再决定把查询插在哪里",
          "如果 flush 前查询就已经返回一条，检查 autoflush 是否还在生效",
          "对象的使用要留在 with 块内，避免会话关闭后属性过期导致访问异常"
        ]
      }
    ]
  },
  "07-01-03": {
    "concept": {
      "oneLine": "池限制同时占用的连接数，N+1 让一次列表渲染退化成成百次往返",
      "points": [
        "连接池复用已建立的物理连接，池大小加溢出额度就是同一时刻能持有连接的请求上限。",
        "连接在事务结束才归还，长事务等于长期占坑，请求一多就排到等待超时然后抛错。",
        "N+1 指先查一次主表、再对每行各查一次关联表，语句数随行数线性增长。",
        "批量预加载把 N+1 压成固定条数，按关系方向与子集合规模在两条路线里选。"
      ],
      "terms": [
        {
          "name": "池大小与溢出额度",
          "def": "常驻连接数与允许临时超出的数量，两者之和是并发持连的上限。"
        },
        {
          "name": "取连接超时",
          "def": "池中无空闲连接时最多等待的秒数，超时抛错而不是无限挂起。"
        },
        {
          "name": "取前探测",
          "def": "取出连接前先做一次轻量往返，把已被服务端断开的死连接剔除。"
        },
        {
          "name": "N+1 查询",
          "def": "一次列表查询加每行一次关联查询，总语句数等于行数加一。"
        }
      ]
    },
    "principle": {
      "body": "连接池的本质是一组可复用的物理连接。取用时从空闲队列拿一个，事务结束时归还；池中常驻若干个，允许临时超出若干，两者之和就是同一时刻能持有连接的请求数上限。取不到时空闲队列阻塞等待，超过等待阈值抛超时异常。因此池大小限制的是并发持连数，不是每秒查询数：一个持有连接三十秒的慢请求，其占坑成本等于几百个毫秒级请求。\n\n连接只在事务边界归还，这是最容易被忽略的一点。会话在提交或回滚之后才把连接放回池里，所以一个开着事务去做网络调用的函数会把连接一直攥在手里；并发一上来，所有请求都卡在取连接上，表现为整站超时而不是数据库报错。另一类失效是死连接：服务端或中间网络设备掐掉空闲连接后，池里留着一批不可用句柄，取出即失败，需要取前探测或在回收周期里主动淘汰旧连接。\n\nN+1 来自懒加载。先执行一条主查询拿到 N 行，随后访问每行的关联属性各触发一条查询，总数变成 N+1。它在几十行数据时几乎无感，在列表页放大到上千行时就把往返延迟累加成秒级。修复手段是显式预加载：批量 IN 查询把关联行一次取回，语句数固定为二；JOIN 预加载一次取回，语句数固定为一，但一对多时会把主表行按子行数复制，传输量放大。选哪个取决于关系方向与子集合规模。\n\n可验证的判断：把池上限设为 1、并发开两个事务，第二个会等到超时后报错；把列表查询从逐行访问关联属性改成批量预加载，语句计数从行数加一降到固定两条，且不再随行数增长。",
      "source": null,
      "pitfalls": [
        "循环里逐条访问关联属性，一条列表页打出上千次 SQL，把毫秒级查询堆成秒级响应。",
        "在事务里做外部调用，连接被占住几十秒，并发稍高就把连接池耗尽，表现为全站排队。",
        "只调大池上限来救超时，数据库侧的连接上限先被打满，问题从应用层转移到数据库。"
      ]
    },
    "objective": [
      {
        "id": "07-01-03-o1",
        "q": "连接池的容量上限限制的到底是什么？",
        "options": [
          "每秒可以执行的 SQL 条数上限，超出部分会被排队丢弃",
          "单个请求内部可以打开的游标数量，用于控制结果集占用内存",
          "数据库实例允许创建的最大表数量，与并发访问没有关系",
          "同一时刻能持有连接的请求数量，连接在事务结束才归还"
        ],
        "answer": 3,
        "explain": "D 说清了池的经济学：限制的是持连并发，不是吞吐。A 把并发数当成每秒查询上限，二者不是一回事；B 混淆了游标与连接两个层次；C 与池毫无关系。",
        "tag": "concept"
      },
      {
        "id": "07-01-03-o2",
        "q": "为什么一个在事务中执行慢速外部调用的函数，会拖垮整个服务的数据库访问？",
        "options": [
          "外部调用会抢占 CPU，使数据库连接无法被调度执行",
          "事务未结束时连接不归还，池中可用连接被逐个占满，其余请求卡在取连接上",
          "外部调用会清空池中所有连接的空闲标记，池必须整体重建",
          "慢调用触发了数据库的锁升级，使所有查询排队等待"
        ],
        "answer": 1,
        "explain": "B 命中归还时机这一机制：占着连接不还，池被慢慢抽干。A 把连接占用归因为 CPU 争用；C 编造了标记被清空的行为；D 混淆了应用层连接池与数据库锁。",
        "tag": "principle"
      },
      {
        "id": "07-01-03-o3",
        "q": "某列表接口在数据量变大后明显变慢，写法是先查出订单列表、再在循环里访问 order.user.name，根因是什么？",
        "options": [
          "每行访问关联属性各触发一次查询，语句数随行数线性增长",
          "字符串格式化开销随行数增长，应改用更快的拼接方式",
          "列表推导式比 for 循环慢，应该改成映射函数调用",
          "连接池容量不足，应先把池上限调到行数以上"
        ],
        "answer": 0,
        "explain": "A 指出 N+1：一次主查询加每行一次关联查询。B 把开销错归到格式化；C 是无依据的性能判断，循环写法不是瓶颈；D 即使把池调大也改变不了语句数，方向错误。",
        "tag": "pitfall"
      },
      {
        "id": "07-01-03-o4",
        "q": "orders 共 20 条，执行下面这段代码后总 SQL 条数是多少？\norders = session.execute(select(Order)).scalars().all()\nfor o in orders:\n    print(o.user.name)",
        "options": [
          "1 条，ORM 会把关联表自动拼进同一条查询",
          "20 条，主查询与关联查询合并计算",
          "21 条，一条主查询加每行一条关联查询",
          "40 条，每行要分别查用户与订单明细"
        ],
        "answer": 2,
        "explain": "C 是 N+1 的标准计数：一条主查询加二十条关联查询。A 假设了并不存在的自动 JOIN，懒加载不会自动拼接；B 漏掉了主查询本身；D 多算了一份明细查询，题目只访问了 user 这一个关联属性。",
        "tag": "practice"
      },
      {
        "id": "07-01-03-o5",
        "q": "订单列表页要展示每单的客户名，一页 50 条，客户与订单是多对一关系。预加载方式选哪个更合适？",
        "options": [
          "用 JOIN 预加载把客户表一次连进来，多对一时不会放大主表行数",
          "用批量 IN 预加载一定更快，因为它总是只发两条查询",
          "两种都不需要，关闭懒加载即可让属性访问不再发 SQL",
          "给客户外键列建索引，这样就不用做任何预加载了"
        ],
        "answer": 0,
        "explain": "A 正确：多对一时 JOIN 不产生行膨胀，一次查询即可。B 的说法过于绝对，批量预加载是两条查询，在子集合很大时更省传输但并非总是更快；C 关闭懒加载会让访问属性直接报错而不是变快；D 索引降低单次查询成本，改变不了语句数量。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "07-01-03-s1",
        "task": "用 sqlite3 手动制造并度量 N+1：建两张表并插入三十条主记录与关联记录，先用循环逐条查询统计语句数，再用一条 JOIN 批量取回并按主记录聚合，对比两种实现的语句数与耗时。",
        "scaffold": "import sqlite3\nimport time\n\n\ndef build(conn):\n    conn.executescript(\n        \"\"\"\n        CREATE TABLE author(id INTEGER PRIMARY KEY, name TEXT NOT NULL);\n        CREATE TABLE book(id INTEGER PRIMARY KEY, author_id INTEGER NOT NULL, title TEXT NOT NULL);\n        \"\"\"\n    )\n\n\ndef n_plus_one(conn):\n    \"\"\"返回 (语句数, 按作者聚合的结果)。\"\"\"\n    ...\n\n\ndef single_query(conn):\n    \"\"\"返回 (语句数, 按作者聚合的结果)。\"\"\"\n    ...\n\n\nif __name__ == \"__main__\":\n    conn = sqlite3.connect(\":memory:\")\n    build(conn)\n    print(n_plus_one(conn)[0], single_query(conn)[0])",
        "solution": "import sqlite3\nimport time\n\n\ndef build(conn):\n    conn.executescript(\n        \"\"\"\n        CREATE TABLE author(id INTEGER PRIMARY KEY, name TEXT NOT NULL);\n        CREATE TABLE book(id INTEGER PRIMARY KEY, author_id INTEGER NOT NULL, title TEXT NOT NULL);\n        \"\"\"\n    )\n    conn.executemany(\n        \"INSERT INTO author(name) VALUES (?)\", [(f\"a{i}\",) for i in range(30)]\n    )\n    conn.executemany(\n        \"INSERT INTO book(author_id, title) VALUES (?, ?)\",\n        [(i % 30 + 1, f\"b{i}\") for i in range(90)],\n    )\n    conn.commit()\n\n\ndef n_plus_one(conn):\n    counter = 0\n    authors = conn.execute(\"SELECT id, name FROM author ORDER BY id\").fetchall()\n    counter += 1\n    grouped = []\n    for author_id, name in authors:\n        titles = conn.execute(\n            \"SELECT title FROM book WHERE author_id = ? ORDER BY id\", (author_id,)\n        ).fetchall()\n        counter += 1\n        grouped.append((name, [t for (t,) in titles]))\n    return counter, grouped\n\n\ndef single_query(conn):\n    counter = 1\n    flat = conn.execute(\n        \"SELECT a.name, b.title FROM author AS a \"\n        \"JOIN book AS b ON b.author_id = a.id ORDER BY a.id, b.id\"\n    ).fetchall()\n    merged = {}\n    for name, title in flat:\n        merged.setdefault(name, []).append(title)\n    return counter, list(merged.items())\n\n\nif __name__ == \"__main__\":\n    conn = sqlite3.connect(\":memory:\")\n    build(conn)\n\n    start = time.perf_counter()\n    count_a, rows_a = n_plus_one(conn)\n    spent_a = time.perf_counter() - start\n\n    start = time.perf_counter()\n    count_b, rows_b = single_query(conn)\n    spent_b = time.perf_counter() - start\n\n    print(\"逐条查询语句数:\", count_a, \"结果条数:\", len(rows_a))\n    print(\"JOIN 查询语句数:\", count_b, \"结果条数:\", len(rows_b))\n    print(\"两种结果一致:\", rows_a == rows_b)\n    print(f\"逐条耗时 {spent_a:.4f}s，JOIN 耗时 {spent_b:.4f}s\")\n    conn.close()",
        "checks": [
          "能否说出 N+1 场景下语句数等于主表行数加一，并在输出里对上这个数",
          "两次实现的返回结构是否一致，都按作者聚合成三十条",
          "是否记录并对比了耗时，说明语句数是根因而耗时是结果",
          "能否指出这条 JOIN 在子行很多时会产生行膨胀，可以改用批量 IN 查询"
        ],
        "hints": [
          "先只数执行次数，别看耗时，语句数才是根因",
          "JOIN 会把一对多展平，记得按作者聚合后再和逐条版本对比",
          "把关联行数从九十调到九百再跑一次，看两种实现的语句数各自怎么变"
        ]
      }
    ]
  },
  "07-01-04": {
    "concept": {
      "oneLine": "把表结构变更写成有先后关系、可反复执行的脚本，与代码同版本发布",
      "points": [
        "迁移脚本用自身标识与父标识串成链，数据库里一张版本表记录当前走到哪一步。",
        "自动生成只对比模型与库的表层差异，列改名、数据回填、默认值切换都要人工补写。",
        "已上线的迁移不能再改写，否则不同环境的版本号相同而实际结构不同，产生结构漂移。",
        "破坏性变更拆成加列、双写回填、删列三步，保证滚动发布期间新旧代码都能跑。"
      ],
      "terms": [
        {
          "name": "版本标识与父标识",
          "def": "迁移脚本的自身标识与它所依赖的上一个脚本标识，二者构成有向无环的执行链。"
        },
        {
          "name": "版本表",
          "def": "数据库里记录当前所处迁移节点的单行表，是判断是否已升级的唯一依据。"
        },
        {
          "name": "自动生成",
          "def": "比较模型元数据与数据库实际结构产出差异脚本，必须人工复核后才能提交。"
        },
        {
          "name": "结构漂移",
          "def": "同一版本号对应的实际表结构在不同环境不一致，代码行为随之分叉。"
        }
      ]
    },
    "principle": {
      "body": "迁移系统的核心是一张记录版本的元数据表。每个迁移脚本带自身标识与父标识，所有脚本因此组成一张有向无环图；数据库里那张单行表存着当前所处的节点。升级时工具从当前节点出发沿图向前逐条执行，降级时反向执行。理解这一点就能推出两个结论：脚本一旦被某个环境执行过就不能再改写，因为版本标识已经落库；多个分支并行开发时各自新增节点，合并时需要一个同时指向两个父节点的汇聚节点。\n\n自动生成只是差异比较，不是设计。它把模型的元数据与数据库里实际存在的结构做对比，产出建表、加列、改类型、建索引这类语句；但列改名会退化成「删旧列加新列」，数据随之丢失；数据回填、约束的迁移期校验、默认值的切换它都不处理。因此自动生成的脚本必须逐行复核，把不可逆或破坏性的部分改写成分步操作。把生成结果当成可信输出直接提交，是结构漂移最常见的来源。\n\n破坏性变更要拆成跨版本的三步：先加新列并允许为空，让旧代码继续跑；再在新旧代码里双写并回填历史数据；确认无旧读者后才删除旧列。这样任意时刻的新旧进程都能在同一份结构上工作，滚动发布与回滚都不会炸。执行顺序同样重要：迁移必须在应用启动之前完成，而不是由应用进程启动时顺手建表，否则多个实例并发建表会互相冲突，也会让结构版本与代码版本错位。\n\n可验证的判断：升级到最新版本后，版本表里只有一行且等于最新的节点标识；对同一个库连续执行两次升级，第二次不产生任何结构变更；在模型上加一列但不生成迁移，自动生成的差异会把它报出来，说明模型与库确实不一致。失效边界集中在不可逆操作：删列、收窄类型、合并表在降级时无法还原数据，只能靠前滚修复，这类迁移必须先在副本上演练。",
      "source": null,
      "pitfalls": [
        "只改模型不生成迁移，本地库因为自动建表看着正常，线上表结构缺列，一发布就报未知列。",
        "改写已经执行过的迁移脚本，各环境版本号相同而结构不同，排查时看到的现象互相矛盾。",
        "把删列与加列写在同一个迁移里，降级脚本无法还原被删数据，回滚等于永久丢数据。"
      ]
    },
    "objective": [
      {
        "id": "07-01-04-o1",
        "q": "迁移脚本里的自身标识与父标识共同决定了什么？",
        "options": [
          "脚本的文件名与创建时间，用于排序和展示历史",
          "脚本之间的父子关系，从而确定升级与降级的执行顺序",
          "数据库连接串与目标方言，决定脚本在哪台库上执行",
          "模型类的导入路径，用于自动生成时定位元数据"
        ],
        "answer": 1,
        "explain": "B 说明了二者构成的有向无环链，执行顺序由它决定。A 把标识当成文件名与时间戳，那只是展示信息；C 的连接信息在配置里而不在标识里；D 混淆了元数据来源与版本标识。",
        "tag": "concept"
      },
      {
        "id": "07-01-04-o2",
        "q": "为什么已经执行过的迁移脚本不应再被修改？",
        "options": [
          "工具会对脚本内容做哈希校验，变化后拒绝启动",
          "脚本被缓存进数据库的存储过程，改动不会生效",
          "修改会让脚本的字符编码变化，导致解析失败",
          "版本标识已落库，改动让同一标识对应不同结构，环境之间产生漂移"
        ],
        "answer": 3,
        "explain": "D 是根因：版本标识是契约，内容改了契约就失效。A 编造了哈希校验；B 说迁移被存成存储过程不符合事实；C 把结构问题错归到编码层面。",
        "tag": "principle"
      },
      {
        "id": "07-01-04-o3",
        "q": "自动生成发现模型里某列改了名字，直接把生成结果提交会有什么后果？",
        "options": [
          "脚本会使用改名语法，数据完好无损地迁移到新列名下",
          "生成会失败并提示手工处理，因此不可能被提交出去",
          "会退化成删旧列加新列，旧列里的数据随之丢失",
          "只会更新列注释，实际结构与列名都不发生变化"
        ],
        "answer": 2,
        "explain": "C 点出差异比较的局限：改名被识别为一删一加。A 高估了自动生成的能力，改名语义它无法推断；B 与实际相反，生成会成功但内容危险；D 把结构变更说成注释变更，方向完全错。",
        "tag": "pitfall"
      },
      {
        "id": "07-01-04-o4",
        "q": "两个迁移文件：0001 自身标识为 a、父标识为空；0002 自身标识为 b、父标识为 a。当前库的版本表记录的是 a。执行升级到 b 会发生什么？",
        "options": [
          "只执行 0002，因为它还没被应用，0001 被跳过",
          "从 0001 开始重新执行全部脚本，保证顺序完整",
          "报错退出，因为版本表里还没有 b 的记录",
          "先降级到空库，再连续升级两次才能到达 b"
        ],
        "answer": 0,
        "explain": "A 符合增量升级语义：当前节点是 a，只需前进一步到 b。B 会重复执行已应用的脚本；C 把正常状态当错误，b 的记录正是执行后才写入；D 描述了多余且危险的销毁重建流程。",
        "tag": "practice"
      },
      {
        "id": "07-01-04-o5",
        "q": "要给一张线上千万行表删除一个已废弃的列，同时不能停机。最稳的做法是？",
        "options": [
          "在同一个迁移里删除旧列并立刻发布新代码，一次完成最省事",
          "先发布删列代码，等观察一段时间后再执行迁移删列",
          "先让代码停止读写该列，确认无引用后单独用一个可回滚窗口执行删列",
          "直接改模型删字段，让自动生成在下次部署时顺带处理"
        ],
        "answer": 2,
        "explain": "C 保证了代码与结构解耦：先停用再删列，且留可回滚窗口。A 让删列与代码同刻发生，旧实例还在跑就会报未知列；B 顺序反了，代码先删字段而列还在，也失去回退余地；D 把结构变更交给不确定的时机，最容易造成漂移。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "07-01-04-s1",
        "task": "手写一个最小迁移器：用 sqlite3 建立版本表，定义两个按顺序执行的迁移函数，实现「只执行未应用的迁移」，并验证同一份代码连跑两次不会重复执行。",
        "scaffold": "import sqlite3\n\n\ndef m0001_create_author(conn):\n    conn.execute(\"CREATE TABLE author(id INTEGER PRIMARY KEY, name TEXT NOT NULL)\")\n\n\ndef m0002_add_email(conn):\n    conn.execute(\"ALTER TABLE author ADD COLUMN email TEXT\")\n\n\nMIGRATIONS = [\n    (\"0001\", m0001_create_author),\n    (\"0002\", m0002_add_email),\n]\n\n\ndef apply_all(conn):\n    \"\"\"只执行未应用的迁移，返回本次真正执行了哪些版本。\"\"\"\n    ...\n\n\nif __name__ == \"__main__\":\n    conn = sqlite3.connect(\":memory:\")\n    print(apply_all(conn))",
        "solution": "import sqlite3\nfrom datetime import datetime, timezone\n\n\ndef m0001_create_author(conn):\n    conn.execute(\"CREATE TABLE author(id INTEGER PRIMARY KEY, name TEXT NOT NULL)\")\n\n\ndef m0002_add_email(conn):\n    conn.execute(\"ALTER TABLE author ADD COLUMN email TEXT\")\n\n\nMIGRATIONS = [\n    (\"0001\", m0001_create_author),\n    (\"0002\", m0002_add_email),\n]\n\n\ndef ensure_version_table(conn):\n    conn.execute(\n        \"CREATE TABLE IF NOT EXISTS schema_version(\"\n        \"version TEXT PRIMARY KEY, applied_at TEXT NOT NULL)\"\n    )\n\n\ndef applied_versions(conn):\n    rows = conn.execute(\"SELECT version FROM schema_version\").fetchall()\n    return {value for (value,) in rows}\n\n\ndef apply_all(conn):\n    ensure_version_table(conn)\n    done = applied_versions(conn)\n    ran = []\n    for version, step in MIGRATIONS:\n        if version in done:\n            continue\n        with conn:\n            step(conn)\n            conn.execute(\n                \"INSERT INTO schema_version(version, applied_at) VALUES (?, ?)\",\n                (version, datetime.now(timezone.utc).isoformat(timespec=\"seconds\")),\n            )\n        ran.append(version)\n    return ran\n\n\nif __name__ == \"__main__\":\n    conn = sqlite3.connect(\":memory:\")\n    print(\"第一次执行:\", apply_all(conn))\n    print(\"第二次执行:\", apply_all(conn))\n    columns = [row[1] for row in conn.execute(\"PRAGMA table_info(author)\")]\n    print(\"author 列:\", columns)\n    print(\"版本表:\", [row[0] for row in conn.execute(\"SELECT version FROM schema_version\")])\n    conn.close()",
        "checks": [
          "能否说明版本表为什么是判断「是否已应用」的唯一依据",
          "第二次执行返回空列表，说明迁移确实是幂等的",
          "author 表的列里出现了 email，说明第二个迁移确实生效",
          "每个迁移与它的版本记录是否在同一个事务里提交，避免半应用状态"
        ],
        "hints": [
          "先把「已应用的集合」算出来，再和迁移清单做差集",
          "版本记录的插入要和结构变更放在同一个事务里，否则崩在中途会留下没记账的改动",
          "用同一份代码跑两次，观察返回的已执行列表是否为空"
        ]
      }
    ]
  },
  "07-01-05": {
    "concept": {
      "oneLine": "用可见性与加锁规则在并发事务之间做取舍，级别越高异常越少吞吐越低",
      "points": [
        "隔离级别是对三种读异常的取舍：脏读、不可重复读、幻读各被更高级别逐层排除。",
        "多数数据库默认用多版本并发控制，读不阻塞写、写不阻塞读，写者之间才真正冲突。",
        "写冲突有两种应对：悲观地用行锁把对方挡住，乐观地用版本号或条件更新检查受影响行数。",
        "长事务持有行锁不释放，会让后来者排队，最终把应用侧连接池抽干。"
      ],
      "terms": [
        {
          "name": "脏读",
          "def": "读到了另一个事务尚未提交、随后可能被回滚的数据。"
        },
        {
          "name": "不可重复读",
          "def": "同一事务内两次读同一行得到不同值，因为中间有别人提交了修改。"
        },
        {
          "name": "幻读",
          "def": "同一范围两次查询的行数不同，因为中间有别人插入或删除了满足条件的行。"
        },
        {
          "name": "写偏斜",
          "def": "两个事务各读一部分数据后分别写入，合并结果违反业务约束，快照隔离下仍会发生。"
        }
      ]
    },
    "principle": {
      "body": "隔离级别不是抽象概念，而是一张异常对照表。读未提交允许脏读；读已提交保证只能读到别人已提交的数据，但同一事务内两次读同一行可能不同，也就是不可重复读；可重复读让事务内看到一致的快照，却仍可能在按范围查询时读到新插入的行，即幻读；可串行化要求并发执行的结果等价于某个串行顺序，把三类异常全部排除。每上一级都要付出更多锁或更多冲突检测，吞吐随之下降，所以级别选择本质是「业务能容忍哪种异常」的取舍。\n\n实现这些级别的常见手段是多版本并发控制：写入不覆盖旧行，而是生成新版本并保留旧版本，读者按自己的快照挑版本读，因此读不阻塞写、写不阻塞读。代价是清理旧版本的负担，以及快照读带来的新问题——两个事务各自读到一致的旧快照，各自判断条件成立后分别写入，合并结果违反约束，这类写偏斜在快照隔离下依然存在，只有可串行化级别用危险结构检测或范围锁来拦截。\n\n写者之间的冲突靠锁或检测解决。悲观策略用行锁把对方挡住，显式写法是查询时加更新锁，让第二个事务阻塞到第一个提交；乐观策略在行上带版本号，更新时把版本号写进条件，靠受影响行数是否为 1 判断有没有被别人抢先。前者适合冲突频繁、重试代价高的场景，后者适合冲突稀少、读多写少的场景。死锁是两个事务交叉持锁，数据库会检测并杀掉其中一个，被杀的请求必须能重试，否则异常直接冒到用户面前。\n\n长事务是最常见的生产事故源：它持有行锁不释放，后来者排队，排队占住应用侧连接池的连接，池被抽干后所有请求一起超时，现象是整站不可用而数据库本身并没有报错。可验证的判断：两个连接开事务，A 更新某行不提交，B 执行带更新锁的查询会一直阻塞到 A 提交或超时；把级别从读已提交提到可串行化，同一并发脚本的冲突重试次数明显上升，说明检测确实变严。",
      "source": null,
      "pitfalls": [
        "把整个请求包在一个事务里，中间还做外部调用，行锁被长期持有，并发一高就把连接池抽干。",
        "以为提高隔离级别就能解决所有竞态，忽略了检查后写入这类业务竞态仍需要唯一约束兜底。",
        "捕获到死锁或序列化失败后不做重试，直接把内部错误抛给调用方，用户看到随机失败。"
      ]
    },
    "objective": [
      {
        "id": "07-01-05-o1",
        "q": "不可重复读与幻读的差别，下面哪一项描述正确？",
        "options": [
          "前者是同一行被改导致两次读值不同，后者是同一范围的行数因插入删除而变化",
          "前者发生在读未提交级别，后者只可能发生在可串行化级别",
          "两者是同一个现象的不同叫法，都指读到了别人未提交的数据",
          "前者只影响范围查询，后者只影响按主键的单行查询"
        ],
        "answer": 0,
        "explain": "A 准确区分了两者的作用对象：单行取值与范围行数。B 把级别对应关系说反，不可重复读在读已提交就已排除；C 把二者与脏读混为一谈；D 恰好把作用范围对调了。",
        "tag": "concept"
      },
      {
        "id": "07-01-05-o2",
        "q": "多版本并发控制为什么能做到读不阻塞写、写不阻塞读？",
        "options": [
          "因为读操作会被自动提升为只读事务，不参与任何锁竞争",
          "因为所有读写都在内存副本上完成，磁盘只负责异步追加",
          "因为写入生成新版本并保留旧版本，读者按自己的快照选择版本读取",
          "因为数据库把并发请求排队成单线程执行，从根本上消除了冲突"
        ],
        "answer": 2,
        "explain": "C 是这套机制的核心：版本链加快照可见性判断。A 编造了只读提升这一机制；B 把内存副本当成原因，持久化与可见性是两件事；D 描述的是串行执行，与并发读写的目标相反。",
        "tag": "principle"
      },
      {
        "id": "07-01-05-o3",
        "q": "某服务把查询与外部网络调用都包在同一个事务里，压测时全站超时但数据库自身指标正常，最可能的原因是什么？",
        "options": [
          "外部调用占用了数据库的临时表空间，导致查询排队",
          "事务提交被外部调用阻塞，数据库侧出现了大量回滚",
          "隔离级别过高，导致每次读都要等待全表锁释放",
          "事务长时间不结束，行锁与连接都被占住，连接池被抽干"
        ],
        "answer": 3,
        "explain": "D 把现象串起来：长事务持锁又持连接，池枯竭后应用侧全面排队。A 与临时表空间无关；B 说反了因果，是应用在等外部调用而不是提交被阻塞；C 高估了读的开销，多数实现下读并不取全表锁。",
        "tag": "pitfall"
      },
      {
        "id": "07-01-05-o4",
        "q": "两个事务按下面顺序执行，B 的更新语句会怎样？\n-- A\nBEGIN; UPDATE account SET bal = bal - 10 WHERE id = 1;\n-- B 此时执行\nBEGIN; UPDATE account SET bal = bal + 10 WHERE id = 1;",
        "options": [
          "B 立即成功，多版本机制让两个更新各写自己的版本，互不影响",
          "B 阻塞等待 A 提交或回滚，超时则报锁等待失败",
          "B 立即失败并抛死锁错误，因为两个事务写了同一行",
          "B 读到 A 未提交的余额并在其上累加，产生脏写"
        ],
        "answer": 1,
        "explain": "B 符合行锁语义：同一行的写者必须排队。A 把快照读的性质套到写上，写写之间是冲突的；C 混淆了锁等待与死锁，单方向等待不构成死锁；D 描述的脏写在支持行锁的实现里不会发生。",
        "tag": "practice"
      },
      {
        "id": "07-01-05-o5",
        "q": "一个库存扣减接口，冲突概率低但绝不允许超卖，读多写少。并发控制方案怎么选更合适？",
        "options": [
          "用带版本号的条件更新，检查受影响行数，失败则重试",
          "对所有读加排他锁，保证任何时刻只有一个人看到库存",
          "把隔离级别直接拉到可串行化，其余代码一律不动",
          "先查询库存判断充足再更新，用应用层判断代替数据库约束"
        ],
        "answer": 0,
        "explain": "A 用乐观锁把冲突显式化，冲突少时不付锁等待成本。B 让读也串行化，吞吐塌陷；C 可串行化确实能防异常，但所有事务都要付检测与重试成本，属于过度；D 正是检查后写入的竞态，两个请求可能同时判断充足。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "07-01-05-s1",
        "task": "实现乐观锁扣减：给余额表加版本号列，用带版本号条件的更新语句扣减，两个线程同时扣减同一行，统计成功次数与尝试次数，并验证扣减总额与最终余额守恒。",
        "scaffold": "import sqlite3\nimport threading\n\nDB = \"ledger.db\"\n\n\ndef setup(path):\n    \"\"\"建表并写入初始余额。\"\"\"\n    ...\n\n\ndef debit(path, amount, retries=50):\n    \"\"\"用版本号条件更新扣减，返回 (是否成功, 尝试次数)。\"\"\"\n    ...\n\n\nif __name__ == \"__main__\":\n    setup(DB)\n    print(debit(DB, 10))",
        "solution": "import sqlite3\nimport threading\n\nDB = \"ledger.db\"\n\n\ndef setup(path):\n    conn = sqlite3.connect(path)\n    try:\n        conn.executescript(\n            \"\"\"\n            DROP TABLE IF EXISTS account;\n            CREATE TABLE account(\n                id INTEGER PRIMARY KEY,\n                balance INTEGER NOT NULL,\n                version INTEGER NOT NULL DEFAULT 0\n            );\n            INSERT INTO account(id, balance, version) VALUES (1, 100, 0);\n            \"\"\"\n        )\n    finally:\n        conn.close()\n\n\ndef debit(path, amount, retries=50):\n    for attempt in range(1, retries + 1):\n        conn = sqlite3.connect(path, timeout=5.0)\n        try:\n            with conn:\n                cursor = conn.execute(\n                    \"UPDATE account SET balance = balance - ?, version = version + 1 \"\n                    \"WHERE id = 1 AND balance >= ? AND version = \"\n                    \"(SELECT version FROM account WHERE id = 1)\",\n                    (amount, amount),\n                )\n                if cursor.rowcount == 1:\n                    return True, attempt\n        finally:\n            conn.close()\n    return False, retries\n\n\ndef main():\n    setup(DB)\n    results = []\n\n    def worker():\n        results.append(debit(DB, 10))\n\n    threads = [threading.Thread(target=worker) for _ in range(2)]\n    for thread in threads:\n        thread.start()\n    for thread in threads:\n        thread.join()\n\n    conn = sqlite3.connect(DB)\n    try:\n        balance, version = conn.execute(\n            \"SELECT balance, version FROM account WHERE id = 1\"\n        ).fetchone()\n    finally:\n        conn.close()\n\n    succeeded = sum(1 for ok, _ in results if ok)\n    print(\"两次结果:\", results)\n    print(\"最终余额:\", balance, \"版本:\", version)\n    print(\"守恒:\", balance + 10 * succeeded == 100)\n\n\nif __name__ == \"__main__\":\n    main()",
        "checks": [
          "两次扣减是否都成功，且最终余额等于初始值减去扣减总额",
          "版本号是否随每次成功扣减递增，证明条件更新确实生效",
          "能否说明版本号条件为什么能防止先查后改的竞态",
          "失败重试路径是否会重新读取最新版本，而不是原地重试同一份数据"
        ],
        "hints": [
          "把版本号写进更新条件，用受影响行数判断有没有抢到",
          "两条更新竞争同一行时，后到的会因为版本号不匹配而受影响行数为零",
          "重试必须重新走一次查询，否则拿的还是旧版本号"
        ]
      }
    ]
  },
  "07-01-06": {
    "concept": {
      "oneLine": "用额外的有序结构换查找速度，代价是写入变慢，是否生效只能看执行计划",
      "points": [
        "树形索引把列值排成有序结构，等值、范围与排序都能借它跳过整表扫描。",
        "复合索引按列顺序构成字典序，查询条件必须从最左列开始连续匹配才有效。",
        "低基数列的索引区分度差，优化器估算后宁可全表扫描，索引就白建了。",
        "是否走索引只能读执行计划，凭感觉判断经常与实际情况相反。"
      ],
      "terms": [
        {
          "name": "树形索引",
          "def": "多路平衡树，叶子节点存键且相互链接，支持等值与范围定位。"
        },
        {
          "name": "最左前缀",
          "def": "复合索引按定义列序排序，条件必须从第一列起连续匹配才能定位。"
        },
        {
          "name": "覆盖索引",
          "def": "查询所需列全在索引里，无需回表取行，只读索引即可完成。"
        },
        {
          "name": "选择性",
          "def": "不同值的个数与总行数之比，越高越能把候选行缩到很小。"
        }
      ]
    },
    "principle": {
      "body": "索引是一棵按列值排序的多路平衡树。非叶节点只存分隔键与子页指针，叶子节点存键与行定位信息并相互串成链表，因此等值查找逐层下行，通常三四次页读取就命中；范围查询先在树上定位起点，再沿叶子链表顺序扫描；排序若与索引列序一致，还能省掉额外排序。代价写在写入路径上：每次插入、更新、删除都要在每一棵相关索引里维护位置，索引越多写放大越严重，空间占用也随之上升。\n\n复合索引的排序键是定义时的列序拼成的字典序，这直接推出最左前缀规则：条件从第一列开始连续匹配时才能靠索引定位，跳过第一列就没有可用的排序前缀，只能退化成扫描。条件里出现第一列与第三列时，索引只能用来筛第一列，第三列仍需回表后过滤。另一条推论是覆盖索引：当查询要的列全部包含在索引中，就不必回表取行，只读索引页即可完成，这类查询的代价通常比回表小一个量级。\n\n是否使用索引由优化器的代价估算决定，而估算依赖统计信息。低基数列——取值只有几种的性别、状态位——用索引筛完仍剩大量行，优化器算出全表扫描更便宜，于是索引闲置。统计信息过期会让估算偏差，计划随之翻转。还有一批写法会让索引直接失效：在列上套函数、把列参与运算、字符串列与数字比较引发隐式类型转换、以通配符开头的模糊匹配、以及复合索引跳过最左列。这些条件下索引存在但用不上。\n\n唯一可靠的判断方式是读执行计划：它给出访问方式、估算行数与是否回表，真正执行还能拿到实际行数与耗时。可验证的对照实验：同一张表先不加索引跑一次计划，看到全表扫描；加上索引后再跑，访问方式变成索引查找；把条件改成跳过复合索引的第一列，访问方式又退回扫描。这三步能把最左前缀从口诀变成看得见的行为。",
      "source": null,
      "pitfalls": [
        "给只有两三种取值的状态列建索引，优化器估算后仍走全表扫描，索引只增加写入成本。",
        "按两列建了复合索引却只用第二列查询，前缀缺失用不上，性能与没建索引一样。",
        "在列上套函数或做隐式类型转换，索引无法定位，计划退化成逐行计算。"
      ]
    },
    "objective": [
      {
        "id": "07-01-06-o1",
        "q": "复合索引的最左前缀规则，本质原因是什么？",
        "options": [
          "数据库只把索引的第一列加载进内存，其余列存在磁盘上",
          "索引对非首列会自动加密，导致其无法参与比较",
          "索引按定义列序排列成字典序，只有从首列起连续匹配才有可定位的排序前缀",
          "优化器出于安全考虑，默认拒绝使用非首列作为过滤条件"
        ],
        "answer": 2,
        "explain": "C 用排序结构解释规则来源。A 编造了分级加载；B 说加密与技术无关；D 把技术限制说成人为策略，实际是排序前缀不存在而不是被禁止使用。",
        "tag": "concept"
      },
      {
        "id": "07-01-06-o2",
        "q": "为什么给低基数列建索引往往不生效？",
        "options": [
          "筛完仍剩大量行，优化器估算回表与扫描成本后选择全表扫描",
          "低基数列无法建立树形索引，只能建哈希结构，因而不支持范围查询",
          "索引对取值重复的列会自动失效，需要定期重建才能恢复",
          "这类列的索引会在写入时被跳过，长期处于空状态"
        ],
        "answer": 0,
        "explain": "A 落在代价估算上：选择性差导致索引收益不足。B 把结构选择说死，树形索引同样能索引重复值；C 编造了自动失效；D 说索引不维护重复值，与实现相反。",
        "tag": "principle"
      },
      {
        "id": "07-01-06-o3",
        "q": "已有复合索引 (city, created_at)，下面哪种查询用不上它的排序前缀？",
        "options": [
          "按 city 与 created_at 一起过滤，两列都出现在条件里",
          "只按 created_at 过滤，条件里没有 city",
          "按 city 过滤，并对 created_at 做范围筛选",
          "按 city 等值过滤，同时按 created_at 排序"
        ],
        "answer": 1,
        "explain": "B 缺少最左列，排序前缀断裂，索引无法定位。A 与 C 都包含首列且连续，可以使用；D 同样含首列，还能顺带省掉排序，属于索引最擅长的场景。",
        "tag": "pitfall"
      },
      {
        "id": "07-01-06-o4",
        "q": "created_at 上有索引，查询写成 SELECT * FROM t WHERE date(created_at) = '2026-01-01'，执行计划最可能是什么？",
        "options": [
          "索引查找，因为 created_at 上有索引且条件只涉及该列",
          "索引仅扫描，因为函数会把索引转换成只读结构",
          "位图索引扫描，函数条件会自动切换到另一种索引类型",
          "全表扫描，因为列被函数包裹后索引无法直接定位"
        ],
        "answer": 3,
        "explain": "D 命中索引失效的典型写法：函数作用在列上，索引里存的是原始值。A 高估了优化器，条件虽只涉及该列但已被变换；B 与 C 都编造了并不存在的自动切换机制。",
        "tag": "practice"
      },
      {
        "id": "07-01-06-o5",
        "q": "一张写入极频繁的日志表，每天插入数百万行，查询主要按 trace_id 精确取单条记录。索引应该怎么加？",
        "options": [
          "给每个可能被过滤的列都建单列索引，最大化查询覆盖",
          "只给 trace_id 建一个索引，其余列不建，控制写入放大",
          "不建任何索引，靠定期导出到分析库之后再查询",
          "建一个包含全部列的复合索引，让所有查询都变成覆盖索引"
        ],
        "answer": 1,
        "explain": "B 在读写之间取平衡：高频写入下索引越少越好，只保留必需的那一个。A 每多一个索引就多一份写放大；C 放弃了在线查询能力，与需求不符；D 让索引体积接近整表，写入维护成本最高。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "07-01-06-s1",
        "task": "用 sqlite3 做索引对照实验：建表插入两千行，分别在无索引、有复合索引、跳过最左列三种情况下执行同一查询，打印执行计划，比较访问方式的变化。",
        "scaffold": "import sqlite3\n\nDDL = \"\"\"\nCREATE TABLE event(\n    id INTEGER PRIMARY KEY,\n    city TEXT NOT NULL,\n    created_at TEXT NOT NULL,\n    payload TEXT NOT NULL\n);\n\"\"\"\n\n\ndef plan(conn, sql, params=()):\n    \"\"\"返回执行计划里的访问方式描述。\"\"\"\n    ...\n\n\nif __name__ == \"__main__\":\n    conn = sqlite3.connect(\":memory:\")\n    conn.executescript(DDL)\n    # 插入数据、建索引、对比三次计划\n    ...",
        "solution": "import sqlite3\n\nDDL = \"\"\"\nCREATE TABLE event(\n    id INTEGER PRIMARY KEY,\n    city TEXT NOT NULL,\n    created_at TEXT NOT NULL,\n    payload TEXT NOT NULL\n);\n\"\"\"\n\nROWS = [\n    (f\"city{i % 2}\", f\"2026-01-{i % 28 + 1:02d}\", f\"p{i}\")\n    for i in range(2000)\n]\n\n\ndef plan(conn, sql, params=()):\n    rows = conn.execute(\"EXPLAIN QUERY PLAN \" + sql, params).fetchall()\n    return \" | \".join(str(row[-1]) for row in rows)\n\n\ndef main():\n    conn = sqlite3.connect(\":memory:\")\n    conn.executescript(DDL)\n    conn.executemany(\n        \"INSERT INTO event(city, created_at, payload) VALUES (?, ?, ?)\", ROWS\n    )\n    conn.commit()\n\n    sql_city = \"SELECT payload FROM event WHERE city = ? AND created_at = ?\"\n    args = (\"city0\", \"2026-01-05\")\n\n    print(\"无索引:\", plan(conn, sql_city, args))\n\n    conn.execute(\"CREATE INDEX idx_city_created ON event(city, created_at)\")\n    conn.commit()\n    print(\"有索引:\", plan(conn, sql_city, args))\n\n    sql_skip = \"SELECT payload FROM event WHERE created_at = ?\"\n    print(\"跳过最左列:\", plan(conn, sql_skip, (\"2026-01-05\",)))\n\n    conn.close()\n\n\nif __name__ == \"__main__\":\n    main()",
        "checks": [
          "三种情况下计划是否分别呈现扫描、索引查找、又退回扫描",
          "能否指出计划里出现的索引名，确认走的是刚建的那个索引",
          "跳过最左列的查询是否确实用不上复合索引",
          "是否用同一份数据做对照，只改变索引与查询条件"
        ],
        "hints": [
          "先看计划里的动词：扫描与查找是两类完全不同的访问方式",
          "复合索引的列序要和查询条件的出现顺序对上才有前缀可用",
          "在 SQL 前加执行计划关键字就能拿到计划，不必真的取回数据"
        ]
      }
    ]
  },
  "07-02-01": {
    "concept": {
      "oneLine": "签名里的类型注解被编译成校验器，请求进入边界时先过模型再进业务代码",
      "points": [
        "参数从哪来由注解与默认值决定：路径参数、查询参数、请求体、依赖注入四类各有识别规则，认错来源会收到 422 而不是预期数据。",
        "Field 携带长度、范围、正则等约束，约束由 pydantic-core 在校验流程里执行，失败时收集成错误列表而不是遇到第一个就中断。",
        "模型默认是宽松模式：能无损转换的字符串会被转成数字，要拒绝这种转换必须显式开 strict 或改用 Strict 系列类型。",
        "同一份注解同时产出 OpenAPI schema 与 /docs，文档与校验不会各自漂移，但文档只表达结构，表达不了业务语义。",
        "响应模型是另一道边界：出参用 response_model 声明后，多余字段会被裁掉，避免把内部字段顺手带给调用方。"
      ],
      "terms": [
        {
          "name": "Pydantic 模型",
          "def": "用类型注解声明字段、并用运行期校验器实例化对象的数据类"
        },
        {
          "name": "宽松模式",
          "def": "允许在损失可控时把字符串等输入先转成目标类型再校验的默认行为"
        },
        {
          "name": "422",
          "def": "参数或请求体不满足模型契约时返回的状态码，detail 里带字段定位路径"
        },
        {
          "name": "OpenAPI schema",
          "def": "由注解生成的接口契约描述，供文档页渲染与客户端代码生成"
        }
      ]
    },
    "principle": {
      "body": "路由注册期，框架读取处理函数的签名，逐个参数判断来源，把注解交给模型工厂生成字段定义，最终编译成 pydantic-core 的校验器；这一步在启动前完成，只做一次。请求进来时路径、查询串与请求体先被解析成字典，再交给校验器：校验与类型转换在同一遍里完成，成功得到对象注入函数，失败把错误列表交给 422 处理器。遍历字段的是编译好的校验器，不是每次重建模型，单字段成本远低于手写一串 if 判断。\n\n设计动因是让类型声明、运行期校验、接口文档共用一份真相。替代方案是手写 schema 校验或另接一层序列化，代价是代码与文档两份定义必然漂移。用注解的代价是校验只发生在边界：函数内部再改对象不会被复查。\n\n失效边界集中在三个默认值上。模型默认忽略未知字段，客户端把下划线字段写成驼峰时字段静默丢失并回落到默认值，接口仍返回 200，只有把 extra 设为 forbid 才能拦住。宽松模式会把字符串 123 转成整数 123，在类型即语义的字段上等于把脏数据洗成合法数据，要拒绝必须按入口分别开严格模式，因为表单与查询串天然是字符串。约束与校验器的顺序也容易踩：pattern 在 after 型校验器之前执行，想先归一化大小写只能用 before 型。\n\n可验证结论：查询参数加下界约束后传 0，返回 422 且 detail 首项的 loc 是 query 与字段名，错误类型是超出下界；把字符串 5 传给整型参数返回 200 且函数里拿到 int；把旧版配置键留在新版本项目里，模型能定义成功，只发一条键已改名的警告，但构造时抛输入类型错误，报错文案指向输入不是字典。",
      "source": null,
      "pitfalls": [
        "把 v1 的 class Config 与 orm_mode 留在 v2 项目里：警告被日志淹没，线上从 ORM 实例构造时抛 model_type 错误，报错文案还会把排查方向引到输入类型上。",
        "模型默认忽略未知字段，客户端把字段名写错时该字段静默丢失并回落到默认值，接口返回 200 却写入了错误数据，只能靠 extra=forbid 拦住。",
        "以为注解会在函数体内复查：入参通过校验后若被原地改成别的类型，后续逻辑拿到的对象不再受任何约束，注解也不会报错。",
        "把长度约束只写进 Field 却忘了在文档里说明，客户端按 schema 生成代码时拿到的是结构而不是业务规则，超限后才在 422 里发现。"
      ]
    },
    "objective": [
      {
        "id": "07-02-01-o1",
        "q": "FastAPI 里「类型注解即校验」真正发生的位置在哪一步？",
        "options": [
          "调用处理函数时逐个参数做 isinstance 检查，检查代码由框架生成在函数体内",
          "注册路由时把签名编译成 Pydantic 模型，请求进入边界时由模型校验并注入",
          "由 mypy 在启动前做静态检查，未通过类型检查的应用无法启动",
          "只用于生成 OpenAPI 文档，运行期校验由开发者手写在函数体里"
        ],
        "answer": 1,
        "explain": "A 把校验放进了函数体，框架不会在业务代码里插 isinstance 分支；C 混淆静态检查与运行时校验，mypy 不参与请求处理；D 说反了，文档只是校验模型的副产品。B 描述的才是注册期编译模型、请求期校验注入这条链。",
        "tag": "concept"
      },
      {
        "id": "07-02-01-o2",
        "q": "同一个字段上既写 Field(pattern=...) 又写 mode=after 的 field_validator，小写输入会怎样？",
        "options": [
          "先跑校验器，小写被转成大写后再通过 pattern 校验",
          "两者执行顺序由字段在类中的书写位置决定，无法预测",
          "pattern 会把校验器的返回值再校验一次，结果取决于字段缓存",
          "Field 约束先执行，小写未通过 pattern 直接报错，归一化必须改成 mode=before"
        ],
        "answer": 3,
        "explain": "A 把顺序说反了，after 型校验器拿到的已经是通过约束的值；B 编造了按书写位置决定顺序的规则；C 把校验说成带缓存的二次处理。D 正确：约束在字段校验流程里先跑，想在 pattern 之前改值只能用 before 型。",
        "tag": "principle"
      },
      {
        "id": "07-02-01-o3",
        "q": "项目从 Pydantic v1 升级到 v2 后，模型里仍留着 class Config 与 orm_mode = True，从 ORM 实例构造模型时会发生什么？",
        "options": [
          "模型能定义成功，只收到键已改名的警告，但该配置不再生效，构造时抛 model_type 错误",
          "类定义阶段直接抛 TypeError，服务无法启动",
          "v2 完整兼容 v1 的配置键，行为与升级之前一致",
          "只会让 OpenAPI 文档缺少示例，运行期取值不受影响"
        ],
        "answer": 0,
        "explain": "B 高估了严格性，v2 对旧式 Config 走兼容路径，定义期不会失败；C 与事实相反，orm_mode 已改名为 from_attributes；D 把影响缩小到文档层面。A 才是实情：警告容易被忽略，运行期才炸，且报错文案指向输入类型。",
        "tag": "pitfall"
      },
      {
        "id": "07-02-01-o4",
        "q": "路由写成 def q(n: int = Query(gt=0)) 并返回 n，请求 /q?n=0 会得到什么？",
        "options": [
          "200，n 回退成默认值继续执行",
          "500，因为函数内部随后出现除零",
          "422，detail 首项的 loc 是 query 与 n，错误类型是 greater_than",
          "400，响应体是纯文本的 bad request"
        ],
        "answer": 2,
        "explain": "A 以为越界会回退默认值，模型不会兜底；B 把校验失败当成运行时异常；D 混淆了 400 与校验失败的状态码。C 正确：约束挂在查询参数模型上，失败进 422，detail 精确定位到来源段与字段名。",
        "tag": "practice"
      },
      {
        "id": "07-02-01-o5",
        "q": "同一个用户模型既要接收注册请求、又要作为响应返回，而响应里必须不含 password 字段，最稳的做法是？",
        "options": [
          "响应时直接返回完整模型，由前端忽略 password 字段",
          "拆成 UserIn 与 UserOut 两个模型，出参用 response_model 声明为 UserOut",
          "在路由函数里手动 del 掉字典里的 password 键",
          "每次序列化时临时传 exclude 参数排除 password"
        ],
        "answer": 1,
        "explain": "A 把安全责任推给客户端，字段仍在响应体里；C 依赖每个调用点都记得删，漏一处就泄漏；D 要在所有返回路径重复传参，同样会漏。B 让出参结构由模型固定，漏字段在类型层面就暴露。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "07-02-01-s1",
        "task": "实现订单接口：订单模型用 Field 约束数量与单价，用 before 型校验器归一化 sku，查询接口用 Query 限制 limit 范围，并用 TestClient 断言 422 的 loc 定位与宽松模式下的类型转换。",
        "scaffold": "\"\"\"订单接口骨架：补全校验与查询参数约束。\"\"\"\n\nfrom fastapi import FastAPI, Query\nfrom fastapi.testclient import TestClient\nfrom pydantic import BaseModel, ConfigDict, Field, field_validator\n\napp = FastAPI()\n\n\nclass OrderItem(BaseModel):\n    # 在这里补全：sku 的长度与 pattern、quantity 的范围、unit_price 的下界\n    ...\n\n\nclass OrderIn(BaseModel):\n    # 在这里补全：customer_id 的下界、items 的最小长度、禁止未知字段\n    ...\n\n\n@app.post(\"/orders\", status_code=201)\ndef create_order(order: OrderIn) -> dict:\n    # 在这里补全：返回 customer_id、total、lines\n    ...\n\n\n@app.get(\"/orders/search\")\ndef search(keyword: str, limit: int):\n    # 在这里补全：keyword 的长度约束、limit 的取值范围与类型注解\n    ...\n\n\ndef main() -> None:\n    client = TestClient(app)\n    # 在这里补全：合法请求、数量越界、多余字段、空列表、limit 边界各一条断言\n\n\nif __name__ == \"__main__\":\n    main()\n",
        "solution": "\"\"\"FastAPI + Pydantic v2：用注解同时生成校验与文档。\n\n运行: python sol_01.py\n\"\"\"\n\nfrom fastapi import FastAPI, Query\nfrom fastapi.testclient import TestClient\nfrom pydantic import BaseModel, ConfigDict, Field, field_validator\n\n\nclass OrderItem(BaseModel):\n    \"\"\"单行订单：约束写成 Field，跨字段逻辑写成 validator。\"\"\"\n\n    model_config = ConfigDict(extra=\"forbid\", str_strip_whitespace=True)\n\n    sku: str = Field(min_length=3, max_length=32, pattern=r\"^[A-Z0-9-]+$\")\n    quantity: int = Field(ge=1, le=999)\n    unit_price: float = Field(gt=0)\n\n    @field_validator(\"sku\", mode=\"before\")\n    @classmethod\n    def normalize_sku(cls, value: object) -> object:\n        # mode=\"before\" 才能在 pattern 校验之前把大小写归一。\n        if isinstance(value, str):\n            return value.strip().upper()\n        return value\n\n\nclass OrderIn(BaseModel):\n    model_config = ConfigDict(extra=\"forbid\")\n\n    customer_id: int = Field(gt=0)\n    items: list[OrderItem] = Field(min_length=1)\n\n    @property\n    def total(self) -> float:\n        return round(sum(i.quantity * i.unit_price for i in self.items), 2)\n\n\napp = FastAPI(title=\"orders\")\n\n\n@app.post(\"/orders\", status_code=201)\ndef create_order(order: OrderIn) -> dict[str, object]:\n    return {\n        \"customer_id\": order.customer_id,\n        \"total\": order.total,\n        \"lines\": len(order.items),\n    }\n\n\n@app.get(\"/orders/search\")\ndef search(\n    keyword: str = Query(min_length=2, max_length=20),\n    limit: int = Query(default=20, ge=1, le=100),\n) -> dict[str, object]:\n    return {\"keyword\": keyword, \"limit\": limit, \"limit_type\": type(limit).__name__}\n\n\ndef main() -> None:\n    client = TestClient(app)\n\n    ok = client.post(\n        \"/orders\",\n        json={\"customer_id\": 7, \"items\": [{\"sku\": \"abc-1\", \"quantity\": \"2\", \"unit_price\": 9.5}]},\n    )\n    assert ok.status_code == 201, ok.text\n    assert ok.json() == {\"customer_id\": 7, \"total\": 19.0, \"lines\": 1}, ok.json()\n    assert isinstance(ok.json()[\"total\"], float)\n\n    bad_qty = client.post(\n        \"/orders\",\n        json={\"customer_id\": 7, \"items\": [{\"sku\": \"AB-1\", \"quantity\": 0, \"unit_price\": 1}]},\n    )\n    assert bad_qty.status_code == 422, bad_qty.text\n    loc = bad_qty.json()[\"detail\"][0][\"loc\"]\n    assert loc == [\"body\", \"items\", 0, \"quantity\"], loc\n\n    extra = client.post(\n        \"/orders\",\n        json={\"customer_id\": 7, \"extra\": 1, \"items\": [{\"sku\": \"AB-1\", \"quantity\": 1, \"unit_price\": 1}]},\n    )\n    assert extra.status_code == 422, extra.text\n    assert extra.json()[\"detail\"][0][\"type\"] == \"extra_forbidden\"\n\n    empty = client.post(\"/orders\", json={\"customer_id\": 7, \"items\": []})\n    assert empty.status_code == 422, empty.text\n\n    found = client.get(\"/orders/search\", params={\"keyword\": \"ab\", \"limit\": \"30\"})\n    assert found.status_code == 200, found.text\n    assert found.json()[\"limit\"] == 30\n    assert found.json()[\"limit_type\"] == \"int\"  # 字符串按宽松模式转成了 int\n\n    too_small = client.get(\"/orders/search\", params={\"keyword\": \"ab\", \"limit\": 0})\n    assert too_small.status_code == 422, too_small.text\n    assert too_small.json()[\"detail\"][0][\"type\"] == \"greater_than_equal\"\n\n    too_long = client.get(\"/orders/search\", params={\"keyword\": \"a\" * 21})\n    assert too_long.status_code == 422, too_long.text\n\n    openapi = client.get(\"/openapi.json\").json()\n    schema = openapi[\"components\"][\"schemas\"][\"OrderItem\"]\n    assert schema[\"required\"] == [\"sku\", \"quantity\", \"unit_price\"], schema[\"required\"]\n    assert schema[\"properties\"][\"quantity\"][\"maximum\"] == 999\n\n    print(\"sol_01 ok: 校验、类型转换、422 结构、OpenAPI 同源\")\n\n\nif __name__ == \"__main__\":\n    main()\n",
        "checks": [
          "能否让 sku 用大写输入与小写输入都得到同一份归一化结果，并说明为什么必须用 before 型校验器",
          "能否让 quantity 传 0 时返回 422，且能从 detail 里读出 items 第 0 项 quantity 的定位路径",
          "能否让多余的顶层字段触发 extra_forbidden 而不是被静默丢弃",
          "能否证明 limit 传字符串 30 时被转成 int，以及传 0 时返回 422",
          "能否从 openapi.json 里读出同一个模型的 required 列表与上界约束"
        ],
        "hints": [
          "先只写模型并用 model_validate 单独验证约束，确认错误类型再挂到路由上。",
          "注意 pattern 与校验器的执行顺序：想把小写转大写，必须让校验器跑在约束之前。",
          "断言 422 时不要只判断状态码，把 detail 首项的 loc 与 type 一起断言，才能定位到具体字段。"
        ]
      }
    ]
  },
  "07-02-02": {
    "concept": {
      "oneLine": "Depends 把可复用逻辑编成声明式依赖图，中间件在更外层包住整个请求",
      "points": [
        "依赖是声明式的：处理函数只写「我需要什么」，框架在调用前按拓扑序求解并注入，顺序与嵌套层级由签名决定。",
        "同一请求内同一个依赖定义只求值一次，结果进入请求级缓存；不同请求之间不共享，所以依赖里不要放跨请求状态。",
        "yield 依赖把准备与清理写在同一个函数里，清理排在响应发出之后执行，适合管连接、事务与临时目录。",
        "中间件包在路由外层，能改请求与响应头、能统计耗时，但拿不到依赖解析后的对象，也享受不到参数校验。",
        "分层边界决定错误语义：路由层抛出的 HTTPException 有统一处理器接，中间件里抛的走不到那一层。"
      ],
      "terms": [
        {
          "name": "依赖图",
          "def": "由 Depends 嵌套关系构成的树，求解顺序就是它的拓扑序"
        },
        {
          "name": "请求级缓存",
          "def": "以依赖定义与安全作用域为键、只活在单次请求里的结果缓存"
        },
        {
          "name": "横切关注点",
          "def": "日志、耗时、追踪这类与业务无关但每个请求都要经过的逻辑"
        },
        {
          "name": "yield 依赖",
          "def": "用生成器写的依赖，yield 之前做准备、之后做清理"
        }
      ]
    },
    "principle": {
      "body": "注册期把每个依赖声明编译成依赖节点，记录子依赖与是否参与缓存；请求期从叶子往上按拓扑序调用，结果写进请求作用域的缓存字典，键是依赖的可调用对象与安全作用域。因此两个互不相干的依赖声明同一个子依赖时，它只跑一次，实测计数为 1，两个依赖还拿到同一份返回对象。这层缓存只在单次请求内有效，第二个请求会重新求值，计数变 2。\n\nyield 依赖走异步上下文栈：yield 之前的代码在处理函数之前执行，之后的代码注册成退出回调，在响应发出后按与进入相反的顺序执行。清理晚于响应，意味着连接与事务的持有时间被拉长到整个响应周期。\n\n中间件是 ASGI 层的一层包装：请求先穿中间件再进路由，响应反向穿出。它能覆盖未匹配路由，实测访问不存在的路径时中间件仍然执行并写入响应头；但入参只有原始请求对象，拿不到依赖注入产出的用户对象，也不能用注解做参数校验。反过来，在中间件里抛 HTTPException 不会被异常处理器接住，那一层挂在路由层，实测结果是 500。\n\n设计动因是把可复用与可横切拆成两层：依赖解决需要哪些前置数据，中间件解决每个请求都要过的管道。代价是两层各有一套错误语义，混用会得到与预期不符的状态码。\n\n失效边界：依赖里做远程调用等于每请求付一次成本，请求级缓存只保证不重复，不保证便宜；会话做成模块级单例会跨请求共享，并在多线程下互相踩事务。",
      "source": null,
      "pitfalls": [
        "把数据库会话做成模块级全局对象当单例，每个请求共用同一条连接，并发下互相踩事务，报错还指向连接已被关闭。",
        "在依赖里读配置中心或做远程鉴权，一次请求被多层依赖引用时只省掉重复调用，单次成本仍在，并发一高就把下游打满。",
        "以为中间件能拿到 Depends 解析出的用户对象，于是在中间件里重新解析一遍令牌，两份逻辑逐渐不一致。",
        "把 HTTPException 抛在中间件里，期待拿到 401，实际被最外层兜成 500，前端按 401 跳登录的分支永远不触发。"
      ]
    },
    "objective": [
      {
        "id": "07-02-02-o1",
        "q": "Depends 与 @app.middleware(\"http\") 在 FastAPI 里的分工，哪种描述准确？",
        "options": [
          "两者等价，中间件只是 Depends 的语法糖，选哪个都行",
          "Depends 只能用于认证，中间件只能用于记录日志",
          "Depends 参与签名声明、可嵌套并共享请求级结果；中间件包在 ASGI 外层，拿不到解析后的参数",
          "中间件里也能声明 Pydantic 参数并用 Depends，校验规则与路由一致"
        ],
        "answer": 2,
        "explain": "A 把两层当成一件事，作用范围与能力完全不同；B 用使用场景代替机制，两者都不受这种限制；D 说反了，中间件只拿到原始 Request，没有参数模型。C 才是分界：一层在路由内，一层在路由外。",
        "tag": "concept"
      },
      {
        "id": "07-02-02-o2",
        "q": "两个互不相干的依赖函数都写了 Depends(get_settings)，一次请求内 get_settings 会被调用几次？",
        "options": [
          "一次，结果按依赖定义缓存到本次请求里，两个依赖拿到同一对象",
          "两次，每个 Depends 都独立求值，彼此不知情",
          "零次，框架会在启动时预加载所有依赖结果",
          "取决于处理函数是同步还是异步，异步路径会调用两次"
        ],
        "answer": 0,
        "explain": "B 忽略了请求级缓存这一层；C 把请求期行为说成启动期，依赖可能读请求头，不可能预加载；D 编造了与协程相关的差异。A 正确：缓存键就是依赖定义，同一请求内命中即复用。",
        "tag": "principle"
      },
      {
        "id": "07-02-02-o3",
        "q": "在 HTTP 中间件里 raise HTTPException(status_code=401)，客户端最终收到什么？",
        "options": [
          "401，响应体与在路由里抛出的完全一致",
          "401，但 detail 被替换成框架默认文案",
          "422，因为异常被当成参数校验失败",
          "500，中间件位于异常处理层之外，异常冒到最外层由服务器兜底"
        ],
        "answer": 3,
        "explain": "A 假设中间件与路由共享同一套异常映射，实际并不共享；B 状态码说对了但机制错；C 把任意异常都归成校验失败。D 描述的是实测结果：HTTPException 的处理器挂在路由层，中间件抛出的异常走不到那里。",
        "tag": "pitfall"
      },
      {
        "id": "07-02-02-o4",
        "q": "依赖用 yield 在 finally 里打点、处理函数里给 BackgroundTasks 加了任务，一次请求内的打点顺序是？",
        "options": [
          "依赖进入、处理函数、依赖清理、后台任务",
          "依赖进入、依赖清理、处理函数、后台任务",
          "依赖进入、处理函数、后台任务、依赖清理",
          "依赖进入、处理函数、依赖清理，后台任务不会执行"
        ],
        "answer": 2,
        "explain": "A 把清理排在后台任务之前，与实测相反；B 让清理跑在处理函数之前，资源当场失效；D 直接否认后台任务会执行。C 才对：响应发出后先跑后台任务，退出回调最后执行。",
        "tag": "practice"
      },
      {
        "id": "07-02-02-o5",
        "q": "要统计每请求耗时并透传 request-id，同时要在业务里拿到解析后的当前用户，怎么分层最合理？",
        "options": [
          "全部放进一个中间件，在中间件里手动解析令牌再塞进请求状态",
          "耗时与 request-id 放中间件，用户解析放依赖，依赖只做认证不做重活",
          "全部放进依赖，用 ContextVar 把耗时结果传给中间件",
          "在每个路由函数体里各写一遍，保证各路由行为一致"
        ],
        "answer": 1,
        "explain": "A 让中间件承担鉴权，等于把两套解析逻辑并列维护；C 方向错了，中间件在依赖之外，读不到依赖阶段的产物；D 靠复制粘贴保证一致，新增路由就会漏。B 按管道与前置数据切开，各自只做擅长的事。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "07-02-02-s1",
        "task": "实现一组可复用的依赖：配置依赖被分页依赖与用户依赖共同引用，用中间件注入 request-id 并覆盖未匹配路由，最后用 TestClient 断言子依赖在一次请求里只求值一次、跨请求会重新求值。",
        "scaffold": "\"\"\"依赖与中间件骨架。\"\"\"\n\nfrom uuid import uuid4\n\nfrom fastapi import Depends, FastAPI, Request\nfrom fastapi.testclient import TestClient\n\napp = FastAPI()\ncalls = {\"settings\": 0}\n\n\ndef get_settings() -> dict:\n    # 在这里补全：计数自增，返回一份每请求唯一的标记\n    ...\n\n\ndef get_pagination(settings: dict = Depends(get_settings)) -> dict:\n    # 在这里补全：从配置里取每页条数，并带上标记\n    ...\n\n\ndef get_current_user(settings: dict = Depends(get_settings)) -> dict:\n    # 在这里补全：同样依赖 get_settings，返回用户名与标记\n    ...\n\n\n@app.middleware(\"http\")\nasync def tag_request(request: Request, call_next):\n    # 在这里补全：读取或生成 request-id，回写到响应头\n    ...\n\n\n@app.get(\"/feed\")\ndef feed(page: dict = Depends(get_pagination), user: dict = Depends(get_current_user)) -> dict:\n    # 在这里补全：返回每页条数、两个依赖是否拿到同一份配置、用户名\n    ...\n\n\ndef main() -> None:\n    client = TestClient(app)\n    # 在这里补全：断言子依赖每请求只求值一次、第二个请求重新求值、404 也带 request-id\n\n\nif __name__ == \"__main__\":\n    main()\n",
        "solution": "\"\"\"Depends 组合、同请求内子依赖缓存、中间件做横切。\n\n运行: python sol_02.py\n\"\"\"\n\nfrom uuid import uuid4\n\nfrom fastapi import Depends, FastAPI, Request\nfrom fastapi.testclient import TestClient\n\napp = FastAPI()\n\ncalls = {\"settings\": 0}\n\n\ndef get_settings() -> dict[str, object]:\n    \"\"\"模拟读配置：成本不低，同一请求内应该只跑一次。\"\"\"\n    calls[\"settings\"] += 1\n    return {\"page_size\": 20, \"request_marker\": uuid4().hex}\n\n\ndef get_pagination(settings: dict = Depends(get_settings)) -> dict[str, object]:\n    return {\"page_size\": settings[\"page_size\"], \"marker\": settings[\"request_marker\"]}\n\n\ndef get_current_user(settings: dict = Depends(get_settings)) -> dict[str, object]:\n    return {\"name\": \"demo\", \"marker\": settings[\"request_marker\"]}\n\n\n@app.middleware(\"http\")\nasync def tag_request(request: Request, call_next):\n    request_id = request.headers.get(\"x-request-id\") or uuid4().hex[:12]\n    response = await call_next(request)\n    response.headers[\"x-request-id\"] = request_id\n    return response\n\n\n@app.get(\"/feed\")\ndef feed(\n    page: dict = Depends(get_pagination),\n    user: dict = Depends(get_current_user),\n) -> dict[str, object]:\n    return {\n        \"page_size\": page[\"page_size\"],\n        \"same_settings_object\": page[\"marker\"] == user[\"marker\"],\n        \"user\": user[\"name\"],\n    }\n\n\ndef main() -> None:\n    client = TestClient(app)\n\n    first = client.get(\"/feed\")\n    assert first.status_code == 200, first.text\n    body = first.json()\n    assert body[\"same_settings_object\"] is True, body\n    assert body[\"page_size\"] == 20\n    assert calls[\"settings\"] == 1, f\"子依赖应每请求求值一次，实得 {calls['settings']}\"\n\n    second = client.get(\"/feed\", headers={\"x-request-id\": \"fixed-1\"})\n    assert calls[\"settings\"] == 2, \"第二个请求应重新求值，不能跨请求缓存\"\n    assert second.headers[\"x-request-id\"] == \"fixed-1\"\n\n    missing = client.get(\"/no-such-route\")\n    assert missing.status_code == 404\n    assert missing.headers.get(\"x-request-id\"), \"中间件必须对未匹配路由也生效\"\n\n    generated = client.get(\"/feed\")\n    assert generated.headers[\"x-request-id\"] != \"fixed-1\"\n\n    print(\"sol_02 ok: 同请求缓存一次、跨请求不复用、中间件覆盖 404\")\n\n\nif __name__ == \"__main__\":\n    main()\n",
        "checks": [
          "能否让两个互不相干的依赖共享同一个子依赖，并用调用计数证明它每请求只跑一次",
          "能否证明第二个请求会重新求值，说明缓存不跨请求",
          "能否让中间件对不存在的路径也写入响应头，证明它包在路由外层",
          "能否让请求显式传入的 request-id 被原样回写，而不是被新生成的值覆盖"
        ],
        "hints": [
          "先把 get_settings 写成带计数的函数，用计数而不是日志来断言，结果才可重复。",
          "标记字段取一个每请求唯一的值（例如随机串），用它判断两个依赖拿到的是不是同一份结果。",
          "中间件里要用传入的 request-id，没有才生成，这一步决定「透传」是否真的成立。"
        ]
      }
    ]
  },
  "07-02-03": {
    "concept": {
      "oneLine": "把内部异常收敛成一套可编程的响应契约，状态码只表达调用方能采取的行动",
      "points": [
        "状态码是给调用方分支用的：401 缺凭证、403 有凭证但无权、404 资源不存在、409 状态冲突、422 结构不合法、429 限流，混用会让客户端无法自动处理。",
        "统一封套的价值在于结构稳定：客户端只写一套解析逻辑，新增错误码不必改客户端，只改分支表。",
        "异常处理器按类型分派，越具体的类型优先；注册 Exception 兜底会接管所有未分类异常，必须同时记日志。",
        "响应体不能带内部细节：栈、SQL、连接串、文件路径都会成为攻击面，trace_id 是唯一该外泄的关联线索。"
      ],
      "terms": [
        {
          "name": "异常处理器",
          "def": "把某类异常映射成 Response 的注册函数，按异常类型匹配"
        },
        {
          "name": "错误封套",
          "def": "所有错误响应共用的字段结构，常见为 code、message、detail、trace_id"
        },
        {
          "name": "trace_id",
          "def": "贯穿日志与响应的关联标识，用于把客户端投诉对回服务端记录"
        },
        {
          "name": "422",
          "def": "请求结构或语义不满足契约时返回的状态码，正文里带字段定位"
        }
      ]
    },
    "principle": {
      "body": "框架里的异常分三条路走。第一条是 HTTPException 及其子类：在路由、依赖、处理函数里抛出，被挂载的处理器接住，默认输出 detail 与指定状态码。第二条是请求校验错误：参数在进入函数之前就失败，走独立处理器，默认 422 并把每个字段的错误塞进 detail 数组。第三条是其余异常：它们冒到最外层的服务器错误中间件，返回 500 并只写一句通用文案，栈只进日志。\n\n分层决定几个事实。中间件里抛 HTTPException 不会变成 401：处理器挂在路由层，中间件在它外面，实测结果是 500。注册针对 Exception 的处理器能接管第三条路，但必须自己记日志。处理器必须返回 Response：返回普通字典或忘记设状态码，客户端会收到 200 并把失败当成功。\n\n设计动因是客户端要能编程处理。调用方不读文案，只读状态码与业务码做分支；文案改了不影响调用方，状态码改了就是破坏性变更。所以状态码按调用方该做什么分配：凭证缺失是 401，凭证有效但无权是 403，资源不存在是 404，版本冲突是 409，结构不合法是 422，依赖暂时不可用是 503。\n\n失效边界：把 detail 设成异常的字符串形式，一旦异常来自数据库驱动，连接串与语句就会跟着进响应；处理器内部再抛异常，连接会得不到响应，比 500 更难排查。\n\n可验证结论：注册基类与两个子类后，404、409、401、422、500 五个响应的字段集合完全一致；把异常消息写成含连接串的文本，500 响应体里既搜不到该串也搜不到栈字样。",
      "source": null,
      "pitfalls": [
        "把内部异常消息直接塞进 detail 返回，驱动报错会连带泄漏连接串与表名，等于把架构图送给攻击者。",
        "注册 Exception 兜底却不加日志，线上只剩一句内部错误，trace_id 也没写进日志，问题无法回溯。",
        "只在路由函数里 try/except 包住业务代码，依赖阶段与参数校验阶段的失败不走这条路，错误结构出现两套。",
        "处理器里忘记返回 Response 或忘记设状态码，客户端收到 200 并把失败当成功，前端按成功路径继续用空数据。"
      ]
    },
    "objective": [
      {
        "id": "07-02-03-o1",
        "q": "关于 401 与 403 的分工，哪种说法符合 HTTP 语义？",
        "options": [
          "401 是缺少或无效凭证，通常要带 WWW-Authenticate；403 是凭证有效但权限不足",
          "401 表示密码错误，403 表示账号被禁用，两者靠业务自定义",
          "两者可以互换，客户端都会弹登录框，按团队习惯选即可",
          "401 属于服务端错误，403 属于客户端错误"
        ],
        "answer": 0,
        "explain": "B 把状态码降级成业务约定，抹掉了标准语义；C 说可互换，会让客户端对「该重新登录还是该申请权限」判断错；D 分类错误，两个都属于 4xx。A 描述的是标准分工与附带响应头。",
        "tag": "concept"
      },
      {
        "id": "07-02-03-o2",
        "q": "未捕获异常默认返回 500 且响应体不含栈，这个行为的原因是什么？",
        "options": [
          "Python 不允许把异常栈序列化成文本",
          "异常在最外层服务器错误中间件被兜住，生产语义要求不向客户端泄漏实现细节",
          "框架会把未捕获异常统一转成 422 校验错误",
          "因为响应已经发出，此时无法再写入内容"
        ],
        "answer": 1,
        "explain": "A 与事实相反，栈可以格式化；C 混淆了校验失败与运行时异常；D 只在流式响应场景成立，普通异常发生时响应还没发出。B 才是机制：兜底在中间件层，栈写日志不写响应体。",
        "tag": "principle"
      },
      {
        "id": "07-02-03-o3",
        "q": "下面哪一处写法最容易把数据库连接串泄漏给客户端？",
        "options": [
          "错误封套里 message 用固定文案，detail 只放字段定位",
          "把 detail 设成异常的字符串形式，而异常来自数据库驱动",
          "用统一处理器为校验错误只返回字段定位与错误类型",
          "记日志时开启 exc_info，把完整栈写进日志"
        ],
        "answer": 1,
        "explain": "A 用固定文案，响应里没有变量内容；C 把校验错误裁剪到定位信息；D 的栈只进日志不进响应。B 会把驱动抛出的原始消息直接回传，其中常带主机、库名与账号，正是泄漏路径。",
        "tag": "pitfall"
      },
      {
        "id": "07-02-03-o4",
        "q": "注册了针对请求校验错误的处理器并返回自定义封套之后，参数校验失败的响应变成什么？",
        "options": [
          "仍然是默认的 detail 数组，校验错误不经过自定义处理器",
          "变成 500，因为处理器签名与框架期望不符",
          "变成自定义封套且状态码仍是 422，默认结构被覆盖",
          "变成 200，处理器返回的字典被当成正常结果"
        ],
        "answer": 2,
        "explain": "A 否认了处理器注册的优先级；B 把签名问题当成必然，签名正确就不会失败；D 忽略了响应对象构造时显式指定的 422。C 正确：返回响应对象并指定状态码后，默认 422 结构被替换。",
        "tag": "practice"
      },
      {
        "id": "07-02-03-o5",
        "q": "下单接口调用支付网关超时、订单无法完成，返回什么最合适？",
        "options": [
          "一律 500，让客户端自己重试，反正服务端确实出错了",
          "一律 400，因为这次请求没有成功完成",
          "仍返回 200 并在正文里写支付失败，避免客户端报错",
          "返回 502 或 503，按依赖不可用表达，502 表示上游给了坏响应、503 表示暂时不可用并可带重试建议"
        ],
        "answer": 3,
        "explain": "A 抹掉了「是谁出错」的信息，客户端会无脑重试并把压力回灌；B 把服务端问题归因给请求；C 用 200 掩盖失败，客户端无法自动分支。D 既表达依赖故障，又给出可重试的语义。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "07-02-03-s1",
        "task": "实现一套统一错误封套：定义可带状态码与业务码的异常基类及两个子类，为业务异常、参数校验失败、未捕获异常各注册一个处理器，并用 TestClient 断言五种错误响应的字段集合完全一致、500 不泄漏内部连接串。",
        "scaffold": "\"\"\"异常封套骨架。\"\"\"\n\nfrom uuid import uuid4\n\nfrom fastapi import FastAPI, Request\nfrom fastapi.exceptions import RequestValidationError\nfrom fastapi.responses import JSONResponse\nfrom fastapi.testclient import TestClient\n\n\nclass AppError(Exception):\n    status_code = 500\n    code = \"INTERNAL\"\n\n    def __init__(self, message: str, *, detail: object = None) -> None:\n        super().__init__(message)\n        self.message = message\n        self.detail = detail\n\n\nclass NotFound(AppError):\n    # 在这里补全：补上 status_code 与 code\n    ...\n\n\nclass Conflict(AppError):\n    # 在这里补全：补上 status_code 与 code\n    ...\n\n\napp = FastAPI()\n\n\ndef envelope(code: str, message: str, status_code: int, detail: object = None) -> JSONResponse:\n    # 在这里补全：四个固定字段，trace_id 每次新生成\n    ...\n\n\n@app.exception_handler(AppError)\nasync def handle_app_error(request: Request, exc: AppError) -> JSONResponse:\n    ...\n\n\n@app.exception_handler(RequestValidationError)\nasync def handle_validation_error(request: Request, exc: RequestValidationError) -> JSONResponse:\n    ...\n\n\n@app.exception_handler(Exception)\nasync def handle_unexpected(request: Request, exc: Exception) -> JSONResponse:\n    ...\n\n\n@app.get(\"/items/{item_id}\")\ndef get_item(item_id: int) -> dict:\n    ...\n\n\n@app.get(\"/crash\")\ndef crash() -> dict:\n    ...\n\n\ndef main() -> None:\n    client = TestClient(app, raise_server_exceptions=False)\n    # 在这里补全：断言几个错误响应的字段集合一致，且 500 不含内部连接串\n\n\nif __name__ == \"__main__\":\n    main()\n",
        "solution": "\"\"\"统一异常映射：内部异常收敛成稳定响应结构，状态码表达语义。\n\n运行: python sol_03.py\n\"\"\"\n\nfrom uuid import uuid4\n\nfrom fastapi import FastAPI, Request\nfrom fastapi.exceptions import RequestValidationError\nfrom fastapi.responses import JSONResponse\nfrom fastapi.testclient import TestClient\n\n\nclass AppError(Exception):\n    status_code = 500\n    code = \"INTERNAL\"\n\n    def __init__(self, message: str, *, detail: object = None) -> None:\n        super().__init__(message)\n        self.message = message\n        self.detail = detail\n\n\nclass NotFound(AppError):\n    status_code = 404\n    code = \"NOT_FOUND\"\n\n\nclass Conflict(AppError):\n    status_code = 409\n    code = \"CONFLICT\"\n\n\nclass Unauthorized(AppError):\n    status_code = 401\n    code = \"UNAUTHORIZED\"\n\n\napp = FastAPI()\n\n\ndef envelope(code: str, message: str, status_code: int, detail: object = None) -> JSONResponse:\n    return JSONResponse(\n        status_code=status_code,\n        content={\n            \"code\": code,\n            \"message\": message,\n            \"detail\": detail,\n            \"trace_id\": uuid4().hex[:12],\n        },\n    )\n\n\n@app.exception_handler(AppError)\nasync def handle_app_error(request: Request, exc: AppError) -> JSONResponse:\n    return envelope(exc.code, exc.message, exc.status_code, exc.detail)\n\n\n@app.exception_handler(RequestValidationError)\nasync def handle_validation_error(\n    request: Request, exc: RequestValidationError\n) -> JSONResponse:\n    first = exc.errors()[0]\n    detail = {\"loc\": first[\"loc\"], \"type\": first[\"type\"]}\n    return envelope(\"INVALID_PARAM\", \"请求参数不合法\", 422, detail)\n\n\n@app.exception_handler(Exception)\nasync def handle_unexpected(request: Request, exc: Exception) -> JSONResponse:\n    # 不把栈和内部信息写进响应，只留 trace_id 供日志关联。\n    return envelope(\"INTERNAL\", \"服务器内部错误\", 500)\n\n\n@app.get(\"/items/{item_id}\")\ndef get_item(item_id: int) -> dict[str, object]:\n    if item_id == 0:\n        raise NotFound(f\"item {item_id} 不存在\")\n    if item_id \u003c 0:\n        raise Conflict(\"item 已被占用\")\n    return {\"item_id\": item_id}\n\n\n@app.get(\"/whoami\")\ndef whoami(token: str = \"\") -> dict[str, str]:\n    if not token:\n        raise Unauthorized(\"缺少凭证\")\n    return {\"token\": token}\n\n\n@app.get(\"/crash\")\ndef crash() -> dict[str, str]:\n    raise ValueError(\"dsn=postgres://user:pw@internal-db:5432/prod\")\n\n\ndef main() -> None:\n    client = TestClient(app, raise_server_exceptions=False)\n\n    ok = client.get(\"/items/3\")\n    assert ok.status_code == 200 and ok.json() == {\"item_id\": 3}\n\n    nf = client.get(\"/items/0\")\n    assert nf.status_code == 404, nf.text\n    assert nf.json()[\"code\"] == \"NOT_FOUND\", nf.json()\n    assert nf.json()[\"trace_id\"]\n\n    cf = client.get(\"/items/-1\")\n    assert cf.status_code == 409 and cf.json()[\"code\"] == \"CONFLICT\"\n\n    ua = client.get(\"/whoami\")\n    assert ua.status_code == 401 and ua.json()[\"code\"] == \"UNAUTHORIZED\"\n\n    bad = client.get(\"/items/abc\")\n    assert bad.status_code == 422, bad.text\n    assert bad.json()[\"code\"] == \"INVALID_PARAM\"\n    assert bad.json()[\"detail\"][\"loc\"] == [\"path\", \"item_id\"]\n\n    crash = client.get(\"/crash\")\n    assert crash.status_code == 500, crash.text\n    assert crash.json()[\"code\"] == \"INTERNAL\"\n    assert \"postgres\" not in crash.text, \"内部连接串不能泄漏到响应\"\n    assert \"Traceback\" not in crash.text\n\n    shapes = {tuple(sorted(r.keys())) for r in\n              (nf.json(), cf.json(), ua.json(), bad.json(), crash.json())}\n    assert len(shapes) == 1, f\"五个错误响应结构必须一致，实得 {shapes}\"\n\n    print(\"sol_03 ok: 404/409/401/422/500 同一封套，且不泄漏内部栈\")\n\n\nif __name__ == \"__main__\":\n    main()\n",
        "checks": [
          "能否让 404、409、401、422、500 五种错误响应的顶层字段集合完全相同",
          "能否让参数校验失败也走自定义封套，同时保留字段定位信息",
          "能否证明未捕获异常的响应体里既没有栈字样也没有内部连接串",
          "能否说明为什么每个错误响应都要带 trace_id，以及它应该和日志里的哪个字段一致"
        ],
        "hints": [
          "先写一个统一的构造函数，让所有响应都从同一处生成，字段集合自然一致。",
          "校验错误的定位信息在异常对象里，取第一条即可，不要把整份输入回传。",
          "验证泄漏时用一段带主机与库名的假连接串，断言响应文本里搜不到它。"
        ]
      }
    ]
  },
  "07-02-04": {
    "concept": {
      "oneLine": "先认证出主体，再按主体计数；令牌校验与限流都挂在依赖链上而不是裸中间件",
      "points": [
        "认证回答「你是谁」，授权回答「你能做什么」，限流回答「你能来多快」，三件事的主体必须同一个，否则计数对象会漂移。",
        "限流键要选稳定且不可伪造的维度：用户 id、租户 id、接口密钥；IP 只在未登录流量上做兜底，因为地址转换会让大量用户共享一个出口。",
        "令牌校验必须同时覆盖签名、有效期与受众，只验签名等于接受任何同密钥签出的过期令牌。",
        "分布式部署下限流计数必须放共享存储，进程内计数在多副本时会把限额放大成副本数倍。",
        "限流响应要带重试建议与剩余额度，否则客户端只能盲目重试，把限流变成自激振荡。"
      ],
      "terms": [
        {
          "name": "主体",
          "def": "认证后得到的身份标识，是授权的输入也是限流计数的键"
        },
        {
          "name": "令牌桶",
          "def": "按固定速率补充令牌、用桶容量限制瞬时突发的限流算法"
        },
        {
          "name": "固定窗口",
          "def": "按时间片计数、窗口到期清零的限流算法，边界处允许双倍突发"
        },
        {
          "name": "地址转换",
          "def": "把多个内网客户端映射到同一个对外地址，使它们看起来来源相同"
        }
      ]
    },
    "principle": {
      "body": "认证与限流在请求链上的顺序不是风格问题，而是因果问题。认证的产物是主体标识，限流的键必须来自这个标识；放在认证之前，只能按地址这类未经认证的维度计数，于是同一出口后的整片用户共用一个桶，一个人跑批就把别人的额度吃光。放到认证之后，才能做到同一主体的第 N 次请求被拒、另一个主体不受影响，实测里两个主体对端地址相同，甲被拒时乙仍然通过。\n\n令牌校验要覆盖三件事：签名、时间窗、受众。只验签名会接受任何同密钥签出的过期令牌，不验受众会接受为别的服务签发的令牌。签名比较要用常量时间比较，逐字节比较会把密钥相关信息通过耗时差异泄出去。\n\n限流算法的取舍集中在突发上。固定窗口实现最简单，计数加过期即可，但相邻窗口各自重置，边界前后各放行上限次，十秒内实际可放两倍上限，实测上限为 3 时第 9 秒与第 11 秒各发 3 次全部通过。令牌桶用容量加补充速率描述瞬时突发与长期平均，容量 3、每秒补 0.5 个时同一瞬间连发 5 次只有 3 次通过，等 2 秒才恢复一次。\n\n失效边界：进程内字典计数在单副本下正确，多副本时每副本各算一份，实际限额被放大到副本数倍；反向代理之后对端地址字段是代理地址，所有用户算同一主体；无脑相信转发头又等于让调用方自己报身份，必须只信任已知代理写入的值。\n\n可验证结论：无认证头或签名被改的令牌都返回 401 且带认证挑战头；容量 3 的桶第 4 次返回 429 且重试建议不小于 1 秒；换一个主体立刻恢复通过。",
      "source": null,
      "pitfalls": [
        "只按 IP 限流，办公网一个出口地址，一个人压测就把同网段所有人的额度清零，投诉时还查不出是谁。",
        "在单机内存里做计数就上线多副本，限额被复制成多份，风控形同虚设，压测数字与预期对不上。",
        "令牌只验签名不验有效期，签出去的令牌永久可用，用户改密码也无法吊销，只能等密钥轮换。",
        "限流命中后返回 429 却不带重试建议，客户端立刻重试，把限流变成自激的流量放大器。"
      ]
    },
    "objective": [
      {
        "id": "07-02-04-o1",
        "q": "为什么限流通常挂在认证之后的依赖链上，而不是放在最外层中间件？",
        "options": [
          "因为中间件性能差，放进依赖链执行更快",
          "因为限流必须最先挡住洪水，越早越好，与认证顺序无关",
          "因为限流的键需要主体标识，而主体由认证产出；认证之前只能按 IP 计数，会牵连同一出口的所有用户",
          "因为中间件无法读取请求头，取不到令牌"
        ],
        "answer": 2,
        "explain": "A 把原因归到性能，实际差的是可用的键；B 说顺序无关，恰好是最常见的误判；D 与事实相反，中间件能读原始头。C 点明因果：先有主体，才可能按主体分桶。",
        "tag": "concept"
      },
      {
        "id": "07-02-04-o2",
        "q": "固定窗口把窗口设为 10 秒、上限设为 3，为什么在第 9 秒与第 11 秒各发 3 次可以全部通过？",
        "options": [
          "因为计数器精度只到秒，浮点运算会丢精度",
          "因为共享存储不保证原子性，计数被并发覆盖",
          "因为系统时钟会回拨，窗口被重置",
          "因为第 9 秒属于上一个窗口、第 11 秒属于下一个窗口，两个窗口各自独立重置，边界两侧各放行 3 次"
        ],
        "answer": 3,
        "explain": "A 把算法缺陷说成精度问题；B 归因于存储，单机实现同样如此；C 把正常行为说成时钟异常。D 描述的是窗口切分的结构性后果：任意 10 秒区间内可能放入两倍上限的请求。",
        "tag": "principle"
      },
      {
        "id": "07-02-04-o3",
        "q": "服务部署在反向代理之后，代码用请求对象里的对端地址作为限流键，会发生什么？",
        "options": [
          "取到的是代理地址，所有用户被算成同一主体，一个人能把全部额度耗尽",
          "取到的是真实客户端地址，无需任何处理",
          "取到空值，限流逻辑直接抛异常",
          "取到的是代理地址，只影响日志，对限流没有影响"
        ],
        "answer": 0,
        "explain": "B 忽略了代理会改写对端地址；C 以为字段会为空，实际总有值；D 说只影响日志，与事实相反。A 才是后果：键退化成常量，按主体限流退化成全局限流。",
        "tag": "pitfall"
      },
      {
        "id": "07-02-04-o4",
        "q": "令牌桶容量 3、补充速率每秒 0.5 个，同一瞬间连发 4 次请求，结果是？",
        "options": [
          "4 次全部通过，因为桶里还有余量",
          "前 3 次通过，第 4 次被拒，重试建议约 2 秒",
          "第 1 次就被拒，因为初始桶是空的",
          "4 次每隔 2 秒各通过一次，匀速放行"
        ],
        "answer": 1,
        "explain": "A 忽略容量上限就是突发的硬边界；C 以为初始为空，实际初始是满桶；D 把令牌桶当成匀速漏桶。B 与算法一致：容量决定瞬时上限，缺 1 个令牌按每秒 0.5 个需 2 秒补回。",
        "tag": "practice"
      },
      {
        "id": "07-02-04-o5",
        "q": "服务要多副本部署，且必须按用户维度限流，计数该放哪里？",
        "options": [
          "每个进程内存里各存一份，最简单也不引入外部依赖",
          "写进业务数据库，每次请求更新一行并加行锁",
          "放在共享的原子计数器里，例如用 Redis 的自增加过期或脚本，保证所有副本看到同一份计数",
          "写到本地文件并加文件锁，跨进程也能互斥"
        ],
        "answer": 2,
        "explain": "A 在多副本下把限额放大成副本数倍；B 每请求写库并加锁，限流本身会成为瓶颈与故障点；D 的文件锁只在同一台机器有效，跨主机失效。C 用共享原子计数换来跨副本一致。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "07-02-04-s1",
        "task": "实现签名令牌认证与按主体限流：用 hmac 签发与校验令牌，把限流放在认证之后的依赖链上，用令牌桶按主体计数，并断言同一出口地址下两个主体互不牵连。",
        "scaffold": "\"\"\"认证与限流骨架。\"\"\"\n\nimport base64\nimport hashlib\nimport hmac\nimport time\nfrom dataclasses import dataclass, field\n\nfrom fastapi import Depends, FastAPI\nfrom fastapi.responses import JSONResponse\nfrom fastapi.security import HTTPAuthorizationCredentials, HTTPBearer\nfrom fastapi.testclient import TestClient\n\nSECRET = b\"local-demo-secret\"\n\n\ndef issue_token(subject: str) -> str:\n    # 在这里补全：把主体与签名拼起来做 base64，签名用 hmac 加 SECRET\n    ...\n\n\ndef verify_token(token: str) -> str | None:\n    # 在这里补全：解 base64、拆出主体与签名、用常量时间比较验签，失败返回 None\n    ...\n\n\n@dataclass\nclass SubjectRateLimiter:\n    capacity: float = 3.0\n    refill_per_second: float = 0.5\n    buckets: dict = field(default_factory=dict)\n\n    def consume(self, key: str, now: float | None = None) -> tuple[bool, float]:\n        # 在这里补全：按经过时间补令牌、判断是否放行、算需要等待的秒数\n        ...\n\n\nlimiter = SubjectRateLimiter()\nbearer = HTTPBearer(auto_error=False)\n\n\ndef get_principal(credentials: HTTPAuthorizationCredentials | None = Depends(bearer)):\n    # 在这里补全：缺头与坏签名都按未认证处理，成功返回主体\n    ...\n\n\ndef enforce_rate_limit(principal=Depends(get_principal)):\n    # 在这里补全：按主体消费配额，超限时抛出带等待时间的异常\n    ...\n\n\n@app.get(\"/reports\")\ndef reports(principal=Depends(enforce_rate_limit)) -> dict:\n    ...\n\n\ndef main() -> None:\n    client = TestClient(app)\n    # 在这里补全：断言无凭证 401、坏签名 401、3 次通过后第 4 次 429、另一主体仍 200\n\n\nif __name__ == \"__main__\":\n    main()\n",
        "solution": "\"\"\"认证放依赖链、限流按主体维度：先认出是谁，再按谁计数。\n\n运行: python sol_04.py\n\"\"\"\n\nimport base64\nimport hashlib\nimport hmac\nimport time\nfrom dataclasses import dataclass, field\n\nfrom fastapi import Depends, FastAPI, Request\nfrom fastapi.responses import JSONResponse\nfrom fastapi.security import HTTPAuthorizationCredentials, HTTPBearer\nfrom fastapi.testclient import TestClient\n\nSECRET = b\"local-demo-secret\"\n\n\ndef issue_token(subject: str) -> str:\n    body = subject.encode()\n    sig = hmac.new(SECRET, body, hashlib.sha256).hexdigest()[:16]\n    return base64.urlsafe_b64encode(body + b\":\" + sig.encode()).decode()\n\n\ndef verify_token(token: str) -> str | None:\n    try:\n        raw = base64.urlsafe_b64decode(token.encode())\n        subject, sig = raw.rsplit(b\":\", 1)\n    except (ValueError, base64.binascii.Error):\n        return None\n    expected = hmac.new(SECRET, subject, hashlib.sha256).hexdigest()[:16]\n    if not hmac.compare_digest(sig.decode(), expected):\n        return None\n    return subject.decode()\n\n\n@dataclass\nclass Bucket:\n    tokens: float\n    updated: float\n\n\n@dataclass\nclass SubjectRateLimiter:\n    \"\"\"令牌桶按主体计数；IP 只是认证缺失时的兜底键。\"\"\"\n\n    capacity: float = 3.0\n    refill_per_second: float = 0.5\n    buckets: dict[str, Bucket] = field(default_factory=dict)\n\n    def consume(self, key: str, now: float | None = None) -> tuple[bool, float]:\n        now = time.monotonic() if now is None else now\n        bucket = self.buckets.get(key) or Bucket(self.capacity, now)\n        elapsed = max(0.0, now - bucket.updated)\n        bucket.tokens = min(self.capacity, bucket.tokens + elapsed * self.refill_per_second)\n        bucket.updated = now\n        if bucket.tokens >= 1.0:\n            bucket.tokens -= 1.0\n            self.buckets[key] = bucket\n            return True, 0.0\n        self.buckets[key] = bucket\n        wait = (1.0 - bucket.tokens) / self.refill_per_second\n        return False, round(wait, 3)\n\n\nlimiter = SubjectRateLimiter()\nbearer = HTTPBearer(auto_error=False)\n\n\n@dataclass\nclass Principal:\n    subject: str\n\n\nclass Unauthenticated(Exception):\n    pass\n\n\nclass RateLimited(Exception):\n    def __init__(self, retry_after: float) -> None:\n        self.retry_after = retry_after\n\n\napp = FastAPI()\n\n\n@app.exception_handler(Unauthenticated)\nasync def on_unauthenticated(request: Request, exc: Unauthenticated) -> JSONResponse:\n    return JSONResponse(\n        status_code=401,\n        content={\"code\": \"UNAUTHORIZED\", \"message\": \"凭证无效或缺失\"},\n        headers={\"WWW-Authenticate\": \"Bearer\"},\n    )\n\n\n@app.exception_handler(RateLimited)\nasync def on_rate_limited(request: Request, exc: RateLimited) -> JSONResponse:\n    return JSONResponse(\n        status_code=429,\n        content={\"code\": \"RATE_LIMITED\", \"message\": \"请求过于频繁\"},\n        headers={\"Retry-After\": str(int(exc.retry_after) + 1)},\n    )\n\n\ndef get_principal(\n    credentials: HTTPAuthorizationCredentials | None = Depends(bearer),\n) -> Principal:\n    if credentials is None or credentials.scheme.lower() != \"bearer\":\n        raise Unauthenticated(\"缺少 Bearer 令牌\")\n    subject = verify_token(credentials.credentials)\n    if subject is None:\n        raise Unauthenticated(\"令牌签名不匹配\")\n    return Principal(subject=subject)\n\n\ndef enforce_rate_limit(principal: Principal = Depends(get_principal)) -> Principal:\n    allowed, retry_after = limiter.consume(principal.subject)\n    if not allowed:\n        raise RateLimited(retry_after)\n    return principal\n\n\n@app.get(\"/reports\")\ndef reports(principal: Principal = Depends(enforce_rate_limit)) -> dict[str, str]:\n    return {\"subject\": principal.subject}\n\n\ndef main() -> None:\n    client = TestClient(app)\n    alice = issue_token(\"alice\")\n    bob = issue_token(\"bob\")\n\n    assert client.get(\"/reports\").status_code == 401\n    assert client.get(\"/reports\", headers={\"Authorization\": \"Bearer forged:xx\"}).status_code == 401\n\n    for _ in range(3):\n        ok = client.get(\"/reports\", headers={\"Authorization\": f\"Bearer {alice}\"})\n        assert ok.status_code == 200, ok.text\n        assert ok.json() == {\"subject\": \"alice\"}\n\n    blocked = client.get(\"/reports\", headers={\"Authorization\": f\"Bearer {alice}\"})\n    assert blocked.status_code == 429, blocked.text\n    assert int(blocked.headers[\"Retry-After\"]) >= 1\n\n    # 同一台机器（TestClient 的对端地址相同）上的另一个主体不受影响。\n    other = client.get(\"/reports\", headers={\"Authorization\": f\"Bearer {bob}\"})\n    assert other.status_code == 200, other.text\n    assert other.json()[\"subject\"] == \"bob\"\n\n    fresh = SubjectRateLimiter()\n    assert fresh.consume(\"k\", now=100.0) == (True, 0.0)\n    assert fresh.consume(\"k\", now=100.0)[0] is True\n    assert fresh.consume(\"k\", now=100.0)[0] is True\n    assert fresh.consume(\"k\", now=100.0)[0] is False\n    assert fresh.consume(\"k\", now=100.0 + 1.0 / 0.5 * 1.0)[0] is True\n    assert fresh.consume(\"other\", now=100.0)[0] is True\n\n    print(\"sol_04 ok: 401/429 语义、按主体分桶、NAT 下互不牵连\")\n\n\nif __name__ == \"__main__\":\n    main()\n",
        "checks": [
          "能否让缺失认证头与被篡改的令牌都返回 401，并带上认证挑战头",
          "能否让容量为 3 的桶在第 4 次请求时返回 429，且重试建议不小于 1 秒",
          "能否证明另一个主体在甲被拒时依然返回 200，说明计数键是主体而非地址",
          "能否把限流器的时间参数改成可注入的，让测试不依赖真实等待"
        ],
        "hints": [
          "先写签发与校验两个纯函数并单独测通，再挂到依赖里，排查范围会小很多。",
          "限流器把「当前时间」做成参数，测试里传固定值，就不需要 sleep。",
          "断言互不牵连时，两个令牌来自同一台客户端即可，重点是换主体后计数要清零。"
        ]
      }
    ]
  },
  "07-02-05": {
    "concept": {
      "oneLine": "响应发出之后后台任务才跑，依赖清理排在最后，请求级资源不能跨这条线",
      "points": [
        "顺序固定：处理函数返回、响应发出、后台任务执行、yield 依赖的清理。后台任务运行期间请求级资源还活着，但响应已无法更改。",
        "后台任务的失败不回流：响应已经发给客户端，异常只进服务端日志，调用方看到的是成功。",
        "BackgroundTasks 在同进程内执行，不持久化、不重试、进程退出即丢，只适合可重建的收尾工作。",
        "请求级会话的生死由依赖清理决定，跨出这条链的延迟执行（自己起协程、丢线程池、定时器）会拿到已关闭的资源。",
        "要保证不丢就必须用持久化队列，把任务写进可恢复存储再交给独立的工作进程消费。"
      ],
      "terms": [
        {
          "name": "请求作用域",
          "def": "一次请求从进入到依赖清理之间的资源生命周期"
        },
        {
          "name": "BackgroundTasks",
          "def": "随响应一起登记、在响应发送后于同进程执行的任务集合"
        },
        {
          "name": "退出回调",
          "def": "yield 依赖里 yield 之后的代码，在响应发出后被反向执行"
        },
        {
          "name": "持久化队列",
          "def": "把任务写入可恢复存储、由独立工作进程消费并支持重试的机制"
        }
      ]
    },
    "principle": {
      "body": "把一次请求拆成四段：求解依赖、处理函数、发送响应、执行退出回调。后台任务在处理函数里登记，真正执行点在响应发送之后、退出回调之前。实测打点顺序是响应就绪、后台完成、会话关闭；把后台任务里的等待设为 50 毫秒，依赖清理的时间戳被推后了同样的量级，说明这段时间里连接与事务都还没释放。\n\n这条顺序解释两个常见误判。一是响应已发出不等于请求已结束：请求作用域还没结束，后台任务仍占着请求级资源，慢任务把连接池的占用时间拉长到处理时间加后台时间。二是后台任务失败用户看不到：响应已经写完，任务抛异常时客户端拿到的仍是 200 与完整响应体，异常只进日志。\n\n设计动因是别让客户端等非关键路径。代价是这条路径没有可靠性保证：任务活在进程内存里，重启、滚动发布、容器被杀都会丢；没有重试、没有去重、也没有可见的失败队列；CPU 密集任务会直接占住事件循环所在进程，拖慢同进程的其他请求。\n\n失效边界在资源生死由谁管。请求级会话由依赖的 finally 关闭，这个关闭发生在后台任务之后，所以任务里用它看似能跑；但只要把执行再往外推一层，在任务里再起协程、丢进线程池，或者任务本身慢到跨过清理点，就会拿到已关闭的连接。正确做法是让任务自己开会话，或者只传纯数据。\n\n可验证结论：打点顺序为响应就绪、后台完成、会话关闭；后台任务抛异常时响应仍是 200；任务自己新建的会话与请求会话是两个不同对象。",
      "source": null,
      "pitfalls": [
        "把请求的数据库会话直接传给后台任务，短任务碰巧能跑，一旦任务变慢或内部再起协程就撞上已关闭的连接。",
        "用后台任务承担必须成功的动作（扣款、发券、发邮件），进程重启就永久丢失，且没有任何补偿入口。",
        "后台任务里做 CPU 密集计算，占住事件循环所在进程，同进程的其他请求延迟一起上升。",
        "以为响应发出就等于请求结束，把耗时统计停在响应处，后台任务的失败与耗时完全不在监控里。"
      ]
    },
    "objective": [
      {
        "id": "07-02-05-o1",
        "q": "BackgroundTasks 与持久化任务队列最本质的差别在哪？",
        "options": [
          "前者只能在异步处理函数里使用，后者不限同步或异步",
          "前者在同进程、响应发出后执行，不持久化也不重试；后者写入可恢复存储、由独立工作进程消费并可重试",
          "前者能跨机器分发任务，后者只能单机运行",
          "前者一定比后者快，所以应当优先选前者"
        ],
        "answer": 1,
        "explain": "A 编造了使用限制，同步处理函数同样能登记任务；C 把分发能力说反了，进程内任务无法跨机器；D 用速度替代可靠性判断。B 指出真正的分界：任务是否离开进程、是否可恢复。",
        "tag": "concept"
      },
      {
        "id": "07-02-05-o2",
        "q": "一次请求里，处理函数返回、响应发出、后台任务、yield 依赖的清理，四者的先后是？",
        "options": [
          "处理函数、依赖清理、响应发出、后台任务",
          "依赖清理、处理函数、后台任务、响应发出",
          "响应发出、依赖清理、后台任务",
          "处理函数返回、响应发出、后台任务、依赖清理"
        ],
        "answer": 3,
        "explain": "A 让资源在处理函数之后立刻释放，后台任务就拿不到它；B 把清理放到最前，逻辑上不可能；C 把清理排在后台任务之前，与实测相反。D 才是这条链的真实顺序。",
        "tag": "principle"
      },
      {
        "id": "07-02-05-o3",
        "q": "后台任务里抛出未被捕获的异常，调用方会看到什么？",
        "options": [
          "500，响应体里带异常类型与消息",
          "422，因为异常被当成参数校验失败",
          "已经发出的响应不变，通常是 200，异常只进服务端日志",
          "连接被重置，客户端收到空响应"
        ],
        "answer": 2,
        "explain": "A 假设还能改写响应，但响应已经写完；B 把任意异常都归成校验失败；D 描述的是连接层故障，不是任务异常。C 才对：失败只发生在服务端，客户端无从得知。",
        "tag": "pitfall"
      },
      {
        "id": "07-02-05-o4",
        "q": "后台任务先等待 0.05 秒再写库，依赖在 finally 里记录 session.close，处理函数记录 response.ready，日志里三者的顺序是？",
        "options": [
          "response.ready → background.done → session.close",
          "response.ready → session.close → background.done",
          "background.done → response.ready → session.close",
          "session.close → response.ready → background.done"
        ],
        "answer": 0,
        "explain": "B 让清理抢在后台任务之前，等于假设响应一发出就释放资源；C 把后台任务排到响应之前，那就不叫后台；D 把清理放到最前。A 与实测一致，等待的时间也计入资源占用。",
        "tag": "practice"
      },
      {
        "id": "07-02-05-o5",
        "q": "响应之后要做三件事：给用户发确认邮件、生成缩略图、记录审计日志。哪套安排最稳？",
        "options": [
          "三件事都交给后台任务，响应最快",
          "三件事都在处理函数里同步做完再返回，保证不丢",
          "三件事都用发射后不管的协程，最省事",
          "必须不丢的邮件与审计进持久化队列，缩略图这类可重建的交给后台任务，且都不复用请求会话"
        ],
        "answer": 3,
        "explain": "A 让必须成功的动作承担进程重启即丢的风险；B 把非关键路径塞回响应时间；C 连失败都无人知晓，进程退出任务一起消失。D 按「能否重建、能否丢失」分派，并断开与请求会话的绑定。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "07-02-05-s1",
        "task": "演示请求生命周期：用依赖管理一个可关闭的会话，在处理函数里登记后台任务，记录各阶段时间点并断言顺序是处理函数、后台任务、依赖清理，同时让后台任务使用自己新建的会话。",
        "scaffold": "\"\"\"请求生命周期骨架。\"\"\"\n\nimport time\nfrom dataclasses import dataclass, field\n\nfrom fastapi import BackgroundTasks, Depends, FastAPI\nfrom fastapi.testclient import TestClient\n\ntimeline: list = []\n\n\ndef mark(name: str) -> None:\n    timeline.append((name, time.monotonic()))\n\n\n@dataclass\nclass Session:\n    store: list = field(default_factory=list)\n    closed: bool = False\n\n    def add(self, row: str) -> None:\n        # 在这里补全：已关闭时抛错，否则写入\n        ...\n\n    def close(self) -> None:\n        # 在这里补全：标记关闭并打点\n        ...\n\n\nclass SessionFactory:\n    def __init__(self) -> None:\n        self.sessions: list = []\n\n    def __call__(self) -> Session:\n        session = Session()\n        self.sessions.append(session)\n        return session\n\n\nfactory = SessionFactory()\n\n\ndef get_request_session():\n    session = Session()\n    try:\n        yield session\n    finally:\n        # 在这里补全：关闭请求会话并打点\n        ...\n\n\napp = FastAPI()\n\n\ndef persist(rows: list) -> None:\n    # 在这里补全：用自己的会话写入，不要复用请求会话\n    ...\n\n\n@app.post(\"/events\")\ndef create_event(\n    payload: dict,\n    background_tasks: BackgroundTasks,\n    request_session: Session = Depends(get_request_session),\n) -> dict:\n    # 在这里补全：写入请求会话、登记后台任务、打点并返回统计\n    ...\n\n\ndef main() -> None:\n    client = TestClient(app)\n    # 在这里补全：断言顺序是 处理函数 → 后台任务 → 依赖清理\n\n\nif __name__ == \"__main__\":\n    main()\n",
        "solution": "\"\"\"请求生命周期：响应先发出，后台任务再跑，依赖清理排在最后。\n\n运行: python sol_05.py\n\"\"\"\n\nimport time\nfrom dataclasses import dataclass, field\n\nfrom fastapi import BackgroundTasks, Depends, FastAPI\nfrom fastapi.testclient import TestClient\n\ntimeline: list[tuple[str, float]] = []\n\n\ndef mark(name: str) -> None:\n    timeline.append((name, time.monotonic()))\n\n\n@dataclass\nclass Session:\n    \"\"\"模拟一次数据库会话：close 之后不可再用。\"\"\"\n\n    store: list[str] = field(default_factory=list)\n    closed: bool = False\n\n    def add(self, row: str) -> None:\n        if self.closed:\n            raise RuntimeError(\"session 已关闭\")\n        self.store.append(row)\n\n    def close(self) -> None:\n        self.closed = True\n        mark(\"session.close\")\n\n\nclass SessionFactory:\n    \"\"\"后台任务要用自己的会话，而不是请求那一个。\"\"\"\n\n    def __init__(self) -> None:\n        self.sessions: list[Session] = []\n\n    def __call__(self) -> Session:\n        session = Session()\n        self.sessions.append(session)\n        return session\n\n\nfactory = SessionFactory()\n\n\ndef get_request_session():\n    session = Session()\n    try:\n        yield session\n    finally:\n        session.close()\n\n\napp = FastAPI()\n\n\ndef persist(rows: list[str]) -> None:\n    time.sleep(0.05)  # 模拟写库耗时，期间请求上下文仍然挂着\n    session = factory()\n    for row in rows:\n        session.add(row)\n    mark(\"background.done\")\n\n\n@app.post(\"/events\")\ndef create_event(\n    payload: dict,\n    background_tasks: BackgroundTasks,\n    request_session: Session = Depends(get_request_session),\n) -> dict[str, object]:\n    row = str(payload[\"name\"])\n    request_session.add(row)\n    background_tasks.add_task(persist, [row])\n    mark(\"response.ready\")\n    return {\"accepted\": row, \"rows_in_request\": len(request_session.store)}\n\n\ndef main() -> None:\n    client = TestClient(app)\n    response = client.post(\"/events\", json={\"name\": \"signup\"})\n    assert response.status_code == 200, response.text\n    assert response.json() == {\"accepted\": \"signup\", \"rows_in_request\": 1}, response.json()\n\n    names = [name for name, _ in timeline]\n    assert names == [\"response.ready\", \"background.done\", \"session.close\"], names\n\n    background_done = dict(timeline)[\"background.done\"]\n    ready = dict(timeline)[\"response.ready\"]\n    assert background_done - ready >= 0.04, \"后台任务确实占住了一个请求周期\"\n    assert dict(timeline)[\"session.close\"] > background_done, \"清理排在后台任务之后\"\n\n    assert len(factory.sessions) == 1\n    assert factory.sessions[0].store == [\"signup\"], \"后台任务用自己的会话写入\"\n\n    # 后台任务写坏东西也改不了已经发出的响应。\n    bad = TestClient(app)\n    response = bad.post(\"/events\", json={\"name\": \"x\" * 1000})\n    assert response.status_code == 200\n\n    print(\"sol_05 ok: 顺序 = 响应 → 后台任务 → 依赖清理；后台用自己的会话\")\n\n\nif __name__ == \"__main__\":\n    main()\n",
        "checks": [
          "能否用打点证明顺序是处理函数、后台任务、依赖清理，而不是清理抢在任务之前",
          "能否证明后台任务执行期间请求会话尚未关闭，从而说明资源占用被延长",
          "能否让后台任务使用自己新建的会话，并验证它与请求会话是两个不同对象",
          "能否说明为什么必须成功的动作不能放在这条路径上"
        ],
        "hints": [
          "用单调时钟记录时间点，比较先后而不是依赖打印顺序。",
          "会话对象加一个关闭标记，写入时检查它，就能把「已关闭」这类错误显式暴露出来。",
          "后台任务里用会话工厂新建一个会话，观察它和请求会话不是同一个对象。"
        ]
      }
    ]
  },
  "07-02-06": {
    "concept": {
      "oneLine": "偏移量要数据库丢掉前 N 行，游标把上次位置编进请求直接定位索引",
      "points": [
        "偏移分页的成本随深度增长：数据库必须产生并丢弃前 offset 行，深页等价于一次大范围扫描后丢掉结果。",
        "游标分页把上一页最后一行的排序键编码进请求，下一页用范围条件从索引定位，成本与页深无关。",
        "游标必须带唯一 tiebreaker（通常是主键），排序键重复时只靠它会跳过或重复同值行。",
        "排序字段与过滤字段都要走白名单映射，参数化查询只能绑定值，绑不了列名与排序方向。",
        "两种分页各有适用面：需要跳到任意页并显示总数时用偏移，需要深度滚动与稳定顺序时用游标。"
      ],
      "terms": [
        {
          "name": "偏移分页",
          "def": "用 LIMIT 与 OFFSET 取第 N 页，取之前要先数过前面所有行"
        },
        {
          "name": "游标分页",
          "def": "用排序键加主键的严格大于条件定位下一页起点的取数方式"
        },
        {
          "name": "tiebreaker",
          "def": "排序键不唯一时补上的唯一列，保证顺序是全序、翻页不重不漏"
        },
        {
          "name": "覆盖索引",
          "def": "查询需要的列都在索引里，扫描时不必回到主表取行"
        }
      ]
    },
    "principle": {
      "body": "偏移分页的代价写在执行计划里。按复合索引排序取前 20 行、偏移 4000 行时，计划显示为扫描：数据库沿索引顺序走，数到第 4000 行才开始取，前面 4000 行全部被丢弃，成本与偏移量成正比，被丢弃的行仍然消耗输入输出与处理器时间。换成游标写法，用排序键与主键的行值比较加严格大于条件，计划变成索引查找，直接从定位点读 20 行，与页深无关。\n\n偏移分页还有一致性问题。翻页期间只要有新行插到已展示区之前，窗口就整体后移，第二页首行会重复第一页已展示过的行。实测按分数与主键排序取前三行，插入一条分数更小的行后再取偏移 3，首行正是上一页的末行。游标以最后一行作锚点，新行排在锚点之后会被正常纳入，之前则不会出现，因此不重不漏。\n\n游标要正确必须补唯一键。排序键非唯一时，只写排序键大于锚点会漏掉与锚点同值但尚未展示的行；只用排序键做锚点，同值区间的行要么被跳过要么被反复取到。所以游标要携带排序键与主键两元组，索引也必须是这两列的复合索引，否则查找会退化成扫描。\n\n代价与边界：游标只能顺序前后翻，不支持跳到任意页，也算不出总页数；换排序字段就要重新签发游标；游标是客户端可见状态，要防篡改。偏移分页在需要跳到指定深页与显示总数的后台场景仍更合适。另一条边界是注入：参数化只能绑定值，列名与升降序是语句结构，必须经白名单映射。\n\n可验证结论：同一张表上深偏移的计划含扫描、游标的计划含查找；游标遍历全表的序列与一次性全量查询完全一致且无重复；非法排序字段被白名单拒绝。",
      "source": null,
      "pitfalls": [
        "用很大的偏移量翻深页，看着只返回 20 行，实际数据库扫过并丢弃前面几万行，接口尾延迟随页深线性上升。",
        "游标只带排序键不带主键，排序键大量重复时翻页开始跳行，用户发现列表里少了条目却查不出原因。",
        "把排序字段直接拼进语句字符串，参数化只保护了值，排序子句里的列名成为注入入口。",
        "把总数与游标分页一起做，每次翻页都多一次全表计数，省下的深页成本又被计数吃回去。"
      ]
    },
    "objective": [
      {
        "id": "07-02-06-o1",
        "q": "游标分页与偏移分页最本质的差别是什么？",
        "options": [
          "偏移分页要求数据库先产生并丢弃前 offset 行，游标把上次的位置编进请求、直接从索引定位",
          "游标分页会把全部结果缓存在服务端，所以更快",
          "偏移分页更快，因为可以同时算出总数",
          "两者只在请求参数名上不同，服务端实现一致"
        ],
        "answer": 0,
        "explain": "B 把游标说成服务端缓存，实际状态在客户端携带的游标里；C 混淆了「能算总数」与「更快」，深页时偏移更慢；D 抹掉了成本模型的差异。A 指出成本来源：是否要走过被丢弃的行。",
        "tag": "concept"
      },
      {
        "id": "07-02-06-o2",
        "q": "游标分页为什么必须携带唯一 tiebreaker（通常是主键）？",
        "options": [
          "为了让地址更短，便于分享与缓存",
          "因为 SQL 不允许只按一列排序",
          "因为每张表的查询都必须把主键投影出来",
          "排序键不唯一时同值行顺序不稳定，只靠它会跳过或重复这些行"
        ],
        "answer": 3,
        "explain": "A 与目的无关，多带字段只会让地址更长；B 与事实相反，单列排序完全合法；C 是语法误解，投影里并不需要主键。D 说明游标需要全序：排序键相等时必须有第二个键把顺序钉死。",
        "tag": "principle"
      },
      {
        "id": "07-02-06-o3",
        "q": "接口用字符串拼接的方式把排序字段与方向放进排序子句，只把方向限制成升序或降序，风险在哪？",
        "options": [
          "没有风险，因为方向已经限死，注入路径被堵住",
          "排序字段仍可注入，例如塞入分号加删表语句，排序字段必须走白名单映射而不是拼接",
          "数据库会自动转义排序子句后面的内容，无需处理",
          "参数化查询能覆盖排序子句里的列名，只要改成占位符即可"
        ],
        "answer": 1,
        "explain": "A 只堵了一半，字段名仍是拼进语句的结构片段；C 高估了数据库的自动转义，标识符位置不做参数化；D 是常见误解，占位符只能绑定值，绑不了列名。B 给出正确做法。",
        "tag": "pitfall"
      },
      {
        "id": "07-02-06-o4",
        "q": "按分数与主键排序取偏移 0 的前三行，然后插入一行分数更小的记录，再取偏移 3 的前三行，第二次结果的首行是什么？",
        "options": [
          "与插入前完全一致，插入不影响已有分页",
          "就是刚插入的那一行",
          "是插入前第一页的末行，出现跨页重复",
          "查询会抛主键冲突异常"
        ],
        "answer": 2,
        "explain": "A 忽略了偏移窗口会整体后移；B 混淆了「排在最前」与「出现在第二页」，插入行落在第一页；D 插入本身合法不会冲突。C 描述的是窗口位移造成的重复。",
        "tag": "practice"
      },
      {
        "id": "07-02-06-o5",
        "q": "后台管理表格要能跳到第 500 页并显示总数，前台信息流是无限滚动，两处分别用什么分页？",
        "options": [
          "都用游标，实现统一，前台后台共用一套参数",
          "后台用偏移分页以满足跳页与总数，前台用游标分页以稳定深翻，各自接受对方的代价",
          "都用偏移分页，简单可靠，深页慢一点可以接受",
          "都用游标，并把全量数据缓存到内存里以便跳页"
        ],
        "answer": 1,
        "explain": "A 让后台失去跳页能力，游标无法直接定位第 N 页；C 把前台的深翻成本留成隐患，越刷越慢；D 用缓存绕开问题，内存随数据量线性增长。B 按「是否需要随机定位」分工。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "07-02-06-s1",
        "task": "在同一张表上实现偏移分页与游标分页：游标携带分数与主键并用行值比较定位，遍历全表要与全量查询完全一致，再对比两种写法的执行计划与插入后的一致性表现。",
        "scaffold": "\"\"\"分页骨架：实现偏移分页与游标分页并对比。\"\"\"\n\nimport base64\nimport json\nimport sqlite3\nfrom dataclasses import dataclass\n\nMAX_LIMIT = 100\nSORTABLE = {\"score\": \"score\", \"created_at\": \"created_at\"}\n\n\ndef resolve_sort(field: str) -> str:\n    # 在这里补全：白名单映射，非法字段抛 ValueError\n    ...\n\n\ndef clamp_limit(limit: int, default: int = 20) -> int:\n    # 在这里补全：非正数回落默认值，超上限按上限截断\n    ...\n\n\n@dataclass(frozen=True)\nclass Cursor:\n    score: int\n    item_id: int\n\n    def encode(self) -> str:\n        # 在这里补全：把两元组编码成 URL 安全的字符串\n        ...\n\n\ndef decode_cursor(token: str) -> Cursor:\n    ...\n\n\ndef build_db(rows: int = 5000) -> sqlite3.Connection:\n    ...\n\n\ndef page_offset(conn: sqlite3.Connection, offset: int, limit: int) -> list:\n    ...\n\n\ndef page_keyset(conn: sqlite3.Connection, cursor, limit: int) -> tuple:\n    # 在这里补全：用行值比较定位起点，返回本页行与下一页游标\n    ...\n\n\ndef explain(conn: sqlite3.Connection, sql: str, params: tuple) -> list:\n    ...\n\n\ndef main() -> None:\n    conn = build_db()\n    # 在这里补全：断言游标遍历无重无漏、偏移分页在插入后重复、计划分别含 SCAN 与 SEARCH\n\n\nif __name__ == \"__main__\":\n    main()\n",
        "solution": "\"\"\"两种分页：偏移量会随深度退化，游标只做一次索引定位。\n\n运行: python sol_06.py\n\"\"\"\n\nimport base64\nimport json\nimport sqlite3\nfrom dataclasses import dataclass\n\nMAX_LIMIT = 100\nSORTABLE = {\"score\": \"score\", \"created_at\": \"created_at\"}\n\n\ndef resolve_sort(field: str) -> str:\n    \"\"\"排序字段只认白名单，绝不把请求里的字符串拼进 SQL。\"\"\"\n    try:\n        return SORTABLE[field]\n    except KeyError as exc:\n        raise ValueError(f\"不支持的排序字段: {field}\") from exc\n\n\ndef clamp_limit(limit: int, default: int = 20) -> int:\n    if limit \u003c= 0:\n        return default\n    return min(limit, MAX_LIMIT)\n\n\n@dataclass(frozen=True)\nclass Cursor:\n    score: int\n    item_id: int\n\n    def encode(self) -> str:\n        raw = json.dumps([self.score, self.item_id], separators=(\",\", \":\")).encode()\n        return base64.urlsafe_b64encode(raw).decode().rstrip(\"=\")\n\n\ndef decode_cursor(token: str) -> Cursor:\n    padded = token + \"=\" * (-len(token) % 4)\n    score, item_id = json.loads(base64.urlsafe_b64decode(padded.encode()))\n    return Cursor(score=int(score), item_id=int(item_id))\n\n\ndef build_db(rows: int = 5000) -> sqlite3.Connection:\n    conn = sqlite3.connect(\":memory:\")\n    conn.execute(\"CREATE TABLE items (id INTEGER PRIMARY KEY, score INTEGER, created_at TEXT)\")\n    conn.executemany(\n        \"INSERT INTO items (id, score, created_at) VALUES (?, ?, ?)\",\n        [(i, i % 10, f\"2026-05-{i:05d}\") for i in range(1, rows + 1)],\n    )\n    conn.execute(\"CREATE INDEX idx_score_id ON items (score, id)\")\n    return conn\n\n\ndef page_offset(conn: sqlite3.Connection, offset: int, limit: int) -> list[tuple[int, int]]:\n    sql = \"SELECT id, score FROM items ORDER BY score, id LIMIT ? OFFSET ?\"\n    return conn.execute(sql, (clamp_limit(limit), offset)).fetchall()\n\n\ndef page_keyset(\n    conn: sqlite3.Connection, cursor: Cursor | None, limit: int\n) -> tuple[list[tuple[int, int]], str | None]:\n    size = clamp_limit(limit)\n    if cursor is None:\n        sql = \"SELECT id, score FROM items ORDER BY score, id LIMIT ?\"\n        rows = conn.execute(sql, (size,)).fetchall()\n    else:\n        # 行值比较需要 SQLite 3.15 以上，好处是可以直接走复合索引的定位。\n        sql = (\n            \"SELECT id, score FROM items \"\n            \"WHERE (score, id) > (?, ?) \"\n            \"ORDER BY score, id LIMIT ?\"\n        )\n        rows = conn.execute(sql, (cursor.score, cursor.item_id, size)).fetchall()\n    if not rows:\n        return rows, None\n    last_id, last_score = rows[-1]\n    return rows, Cursor(score=last_score, item_id=last_id).encode()\n\n\ndef explain(conn: sqlite3.Connection, sql: str, params: tuple) -> list[str]:\n    return [row[-1] for row in conn.execute(\"EXPLAIN QUERY PLAN \" + sql, params)]\n\n\ndef main() -> None:\n    conn = build_db()\n    print(\"sqlite\", sqlite3.sqlite_version)\n\n    # 1) 游标翻完全表：与单次全量顺序完全一致，不重不漏。\n    walked: list[int] = []\n    cursor: Cursor | None = None\n    while True:\n        rows, token = page_keyset(conn, cursor, 300)\n        if not rows:\n            break\n        walked.extend(item_id for item_id, _ in rows)\n        cursor = decode_cursor(token) if token else None\n        if cursor is None:\n            break\n    expected = [r[0] for r in conn.execute(\"SELECT id FROM items ORDER BY score, id\")]\n    assert walked == expected, \"游标分页必须无重复无遗漏\"\n    assert len(set(walked)) == len(walked) == 5000\n\n    # 2) 偏移分页在插队插入后会重复吐出一条已展示过的行。\n    first_page = page_offset(conn, 0, 3)\n    conn.execute(\n        \"INSERT INTO items (id, score, created_at) VALUES (?, ?, ?)\",\n        (9001, -1, \"2026-04-00001\"),\n    )\n    second_page = page_offset(conn, 3, 3)\n    assert first_page[0][0] != 9001\n    assert second_page[0][0] == first_page[-1][0], (\n        f\"偏移分页受插入影响，第二页首行 {second_page[0][0]} 应是第一页末行 \"\n        f\"{first_page[-1][0]} 的重复\"\n    )\n\n    # 3) 执行计划：偏移量是扫描丢弃，游标是索引定位。\n    offset_plan = explain(\n        conn,\n        \"SELECT id, score FROM items ORDER BY score, id LIMIT 20 OFFSET 4000\",\n        (),\n    )\n    keyset_plan = explain(\n        conn,\n        \"SELECT id, score FROM items WHERE (score, id) > (?, ?) \"\n        \"ORDER BY score, id LIMIT 20\",\n        (5, 100),\n    )\n    assert any(\"SCAN\" in step for step in offset_plan), offset_plan\n    assert any(\"SEARCH\" in step for step in keyset_plan), keyset_plan\n\n    # 4) 深页耗时差：偏移量要走过被丢弃的行，游标直接从定位点开始。\n    def cost(sql: str, params: tuple, rounds: int = 200) -> float:\n        start = __import__(\"time\").perf_counter()\n        for _ in range(rounds):\n            conn.execute(sql, params).fetchall()\n        return __import__(\"time\").perf_counter() - start\n\n    deep_offset = cost(\n        \"SELECT id, score FROM items ORDER BY score, id LIMIT 20 OFFSET 4500\", ()\n    )\n    deep_keyset = cost(\n        \"SELECT id, score FROM items WHERE (score, id) > (?, ?) \"\n        \"ORDER BY score, id LIMIT 20\",\n        (5, 4500),\n    )\n    assert deep_keyset \u003c deep_offset, (deep_keyset, deep_offset)\n\n    # 5) 过滤与排序都要收敛到白名单。\n    assert resolve_sort(\"score\") == \"score\"\n    for bad in (\"id; DROP TABLE items\", \"password\", \"score desc\"):\n        try:\n            resolve_sort(bad)\n        except ValueError:\n            pass\n        else:\n            raise AssertionError(f\"非法排序字段应被拒绝: {bad}\")\n    assert clamp_limit(0) == 20 and clamp_limit(10_000) == MAX_LIMIT\n\n    filtered = conn.execute(\n        \"SELECT id, score FROM items WHERE score >= ? ORDER BY score, id LIMIT ?\",\n        (8, clamp_limit(5)),\n    ).fetchall()\n    assert all(score >= 8 for _, score in filtered) and len(filtered) == 5\n\n    print(\"sol_06 ok: 游标稳定、偏移位移、计划 SCAN/SEARCH、白名单生效\")\n\n\nif __name__ == \"__main__\":\n    main()\n",
        "checks": [
          "能否用游标遍历全表，并证明结果与一次性全量查询的序列完全一致、无重复无遗漏",
          "能否构造一次插入，让偏移分页的第二页首行等于第一页末行，从而看到跨页重复",
          "能否用执行计划区分两种写法，一个显示扫描、一个显示索引查找",
          "能否让非法的排序字段被白名单拒绝，并说明参数化为什么挡不住列名注入"
        ],
        "hints": [
          "先把游标编码与解码写成一对纯函数，单独测通再接到查询里。",
          "复合索引的列顺序要与排序键一致，否则计划里看不到索引查找。",
          "验证一致性时不要只看条数，把整条序列与全量查询逐项比较。"
        ]
      }
    ]
  },
  "07-03-01": {
    "concept": {
      "oneLine": "把数据库查询结果放进内存副本，读先问缓存、未命中再回源，命中就省掉一次查询",
      "points": [
        "旁路缓存由业务代码控制读写顺序：读时缓存未命中就回源并回填，写时先落库再让缓存失效，缓存组件本身不感知数据库。",
        "过期时间必须打散：同批写入的键若在同一秒集体失效，回源流量会在那一刻全部压到数据库，这就是缓存雪崩的成因。",
        "空结果也要缓存但 TTL 要短，否则同一个不存在的 ID 会被反复穿透到数据库，缓存穿透与缓存雪崩的区别正在这里。",
        "重建热点键时要加互斥或改成逻辑过期，避免大量并发同时回源同一个值，这是缓存击穿的两种主流解法。"
      ],
      "terms": [
        {
          "name": "旁路缓存",
          "def": "业务代码自己读写数据库与缓存，缓存不参与数据加载，最常用，也最需要自己保证写入顺序。"
        },
        {
          "name": "缓存穿透",
          "def": "查询的键在缓存和数据库里都不存在，每次请求都穿过缓存直接打到数据库。"
        },
        {
          "name": "缓存雪崩",
          "def": "大量键在同一时间段集中过期，回源流量瞬间叠加并压垮数据库。"
        },
        {
          "name": "缓存击穿",
          "def": "单个热点键过期的那一瞬间，大量并发同时回源重建同一个值。"
        }
      ]
    },
    "principle": {
      "body": "旁路缓存的执行路径只有两条。读路径先查缓存，命中直接返回；未命中则查数据库，把结果回填缓存并设置 TTL，再返回。写路径先把新值写入数据库，然后删除对应缓存键，而不是把新值写进缓存。缓存层不订阅数据库变更，也不主动加载数据，所有顺序由业务代码决定，这正是它与读穿、写穿的分界：后两者把加载与回写下沉到缓存组件，一致性由组件负责，代价是组件必须知道数据源与序列化格式。\n\n为什么写路径选删除而不是更新？删除是幂等操作，重复执行结果相同；更新不是。两个并发写如果按「A 更新缓存、B 更新缓存」的顺序落地，而数据库的落地顺序是 B 之后 A，缓存就会长期保存 A 的旧值。删除把「缓存里应该是什么」的判断推迟到下一次读，读侧回源拿到的是当时的数据库值，天然收敛。代价是删除后第一次读必然未命中，命中率下降一次。\n\n失效边界有三处。第一，穿透：键在数据库里也不存在，缓存永远无法回填，每次请求都必须回源；解法是缓存空值并给短 TTL，或在入口用布隆过滤器挡掉必然不存在的键。第二，雪崩：同批键的 TTL 相同，过期时刻一致，回源流量在秒级内叠加；解法是给 TTL 加随机抖动，把过期时刻摊平到一个区间。第三，击穿：单个热点键过期，成千并发同时回源同一个值；解法是重建时加互斥，只放一个请求回源，其余短暂等待，或者改成逻辑过期，值里带过期时间，过期后由后台任务异步刷新，读侧先返回旧值。\n\n可验证结论：把 TTL 固定为 60 秒并批量写入 1000 个键，观察过期时刻的数据库 QPS 会呈现单峰；改成 60 秒加 0 到 30 秒随机抖动后，同一窗口的回源请求被摊到 30 秒内，峰值降到三十分之一以下。对单个热点键做并发压测，不加互斥时回源次数等于并发数，加互斥后等于 1。这两个数字足以判断抖动与互斥是否真正生效。",
      "source": null,
      "pitfalls": [
        "把 TTL 统一设成同一个值后批量预热，过期时刻撞在一起，数据库会在那一秒被回源流量打满。",
        "写路径用覆盖写把新值塞回缓存而不是删除，两个并发写按不同顺序落地，缓存会长期停在旧值。",
        "给空结果也设长 TTL，数据后来真的创建了，用户仍然看到不存在，直到缓存自然过期才恢复。"
      ]
    },
    "objective": [
      {
        "id": "07-03-01-o1",
        "q": "旁路缓存与读穿缓存在职责划分上的核心差别是什么？",
        "options": [
          "旁路由业务代码决定回源与回填，读穿把加载逻辑下沉给缓存组件",
          "旁路只能存字符串，读穿可以存任意数据结构",
          "旁路不需要设置过期时间，读穿必须设置过期时间",
          "旁路只支持读操作，读穿同时支持读写"
        ],
        "answer": 0,
        "explain": "B 把可存储的数据类型当成了模式差异，两种模式都能缓存序列化后的任意值；C 说反了，旁路恰恰最依赖 TTL 兜底，读穿也不是强制过期；D 不成立，旁路同样有完整的写路径。A 点出了真正的分工：谁负责回源、谁负责回填。",
        "tag": "concept"
      },
      {
        "id": "07-03-01-o2",
        "q": "给缓存键的过期时间加随机抖动，为什么能缓解雪崩？",
        "options": [
          "抖动让每个键的哈希值不同，减少哈希冲突",
          "抖动把同批键的过期时刻摊开，回源流量不再集中在一瞬间",
          "抖动让缓存占用内存更少，从而降低回源压力",
          "抖动提高了命中率，避免键被提前淘汰"
        ],
        "answer": 1,
        "explain": "A 把过期时间与键的哈希分布混为一谈，抖动不改变键本身；C 与内存占用无关，抖动不减少条目数量；D 方向相反，抖动会让命中率略微下降，收益在于削峰而不是提升命中。B 才是机制：把同时到期的键分散到一个时间区间。",
        "tag": "principle"
      },
      {
        "id": "07-03-01-o3",
        "q": "某服务把一万个商品键的 TTL 统一设成 3600 秒并同时预热，一小时后会出现什么现象，最合理的处置是什么？",
        "options": [
          "缓存全部命中，无需任何处置",
          "内存占用瞬间翻倍，处置是缩小 TTL",
          "键在同一秒集体过期，回源流量叠加打满数据库，处置是给 TTL 加随机抖动",
          "键永不过期，处置是手动清理缓存"
        ],
        "answer": 2,
        "explain": "A 忽略了集体过期这个既定事实；B 把过期当成内存增长，实际是回源压力问题；D 与 TTL 语义相反，设了 TTL 就必然过期。C 描述了真实后果，正确处置是把过期时刻摊到一个时间区间里。",
        "tag": "pitfall"
      },
      {
        "id": "07-03-01-o4",
        "q": "下面这段 TTL 缓存代码执行后输出什么？\nclass TTLStore:\n    def __init__(self):\n        self.data = {}\n        self.hits = 0\n\n    def put(self, key, value, now, ttl=10):\n        self.data[key] = (value, now + ttl)\n\n    def get(self, key, now):\n        if key not in self.data:\n            return None\n        value, expire_at = self.data[key]\n        if expire_at > now:\n            self.hits += 1\n            return value\n        return None\n\ns = TTLStore()\ns.put('a', 'v1', now=0, ttl=10)\nprint(s.get('a', 9), s.get('a', 10), s.hits)",
        "options": [
          "v1 v1 2",
          "None None 0",
          "v1 None 2",
          "v1 None 1"
        ],
        "answer": 3,
        "explain": "A 漏掉了边界判断，expire_at 等于 now 时已经过期；B 忘了 now 为 9 时键还没到期；C 把命中计数算成两次，第二次没有命中不会增加 hits。D 正确：now 为 9 时 10 大于 9 命中一次，now 为 10 时条件不成立返回 None。",
        "tag": "practice"
      },
      {
        "id": "07-03-01-o5",
        "q": "商品详情页的热点键重新加载需要 800 毫秒，并发 2000 QPS，业务要求重建期间仍能返回旧数据。最该选哪种方案？",
        "options": [
          "逻辑过期加异步重建：值里存过期时间，过期后只让一个后台任务刷新，读侧先返回旧值",
          "把 TTL 调到 24 小时，让键几乎不过期",
          "关闭缓存，让所有请求直接查数据库",
          "给每个请求加 800 毫秒等待，等重建完成再返回"
        ],
        "answer": 0,
        "explain": "B 只是推迟问题，到期时仍会集中回源，且旧值会躺一整天；C 把 2000 QPS 全交给数据库，直接打穿；D 让每个请求都阻塞，延迟叠加到不可用。A 符合要求：读侧不阻塞、重建只由后台一个任务承担，代价是短暂返回旧值。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "07-03-01-s1",
        "task": "实现一个本地缓存：支持 TTL、带抖动的过期时间、空值缓存与同键互斥重建，并用断言验证穿透与击穿两个场景都被挡住。",
        "scaffold": "import random\nimport threading\n\n\nclass LocalCache:\n    '''带 TTL 抖动、空值缓存与互斥重建的本地缓存。'''\n\n    def __init__(self, ttl=60.0, jitter=10.0, empty_ttl=5.0, seed=0):\n        self.ttl = ttl\n        self.jitter = jitter\n        self.empty_ttl = empty_ttl\n        self._rng = random.Random(seed)\n        self._data = {}\n        self._locks = {}\n        self._guard = threading.Lock()\n        self.loads = 0\n        self.hits = 0\n\n    def _lock_for(self, key):\n        with self._guard:\n            return self._locks.setdefault(key, threading.Lock())\n\n    def _expire_at(self, now, ttl):\n        # 在这里补全：TTL 加随机抖动\n        ...\n\n    def get_or_load(self, key, loader, now):\n        # 在这里补全：命中返回；未命中时加锁回源，空值用更短的 TTL\n        ...",
        "solution": "import random\nimport threading\n\n\nclass LocalCache:\n    '''带 TTL 抖动、空值缓存与互斥重建的本地缓存。'''\n\n    def __init__(self, ttl=60.0, jitter=10.0, empty_ttl=5.0, seed=0):\n        self.ttl = ttl\n        self.jitter = jitter\n        self.empty_ttl = empty_ttl\n        self._rng = random.Random(seed)\n        self._data = {}\n        self._locks = {}\n        self._guard = threading.Lock()\n        self.loads = 0\n        self.hits = 0\n\n    def _lock_for(self, key):\n        with self._guard:\n            return self._locks.setdefault(key, threading.Lock())\n\n    def _expire_at(self, now, ttl):\n        return now + ttl + self._rng.uniform(0, self.jitter)\n\n    def get_or_load(self, key, loader, now):\n        entry = self._data.get(key)\n        if entry is not None and entry[1] > now:\n            self.hits += 1\n            return entry[0]\n        with self._lock_for(key):\n            entry = self._data.get(key)\n            if entry is not None and entry[1] > now:\n                self.hits += 1\n                return entry[0]\n            value = loader(key)\n            self.loads += 1\n            ttl = self.empty_ttl if value is None else self.ttl\n            self._data[key] = (value, self._expire_at(now, ttl))\n            return value\n\n    def expire_at(self, key):\n        return self._data[key][1]\n\n\nif __name__ == '__main__':\n    cache = LocalCache(ttl=60.0, jitter=10.0, empty_ttl=5.0, seed=7)\n    calls = []\n\n    def loader(key):\n        calls.append(key)\n        return None if key == 'missing' else 'v-' + key\n\n    assert cache.get_or_load('missing', loader, now=0) is None\n    assert cache.loads == 1\n    for _ in range(10):\n        assert cache.get_or_load('missing', loader, now=1) is None\n    assert cache.loads == 1, '空值应被缓存，不能反复穿透'\n\n    threads = [threading.Thread(target=cache.get_or_load, args=('hot', loader, 100))\n               for _ in range(16)]\n    for t in threads:\n        t.start()\n    for t in threads:\n        t.join()\n    assert cache.loads == 2, '热点键只允许回源一次'\n\n    cache2 = LocalCache(seed=1)\n    for s in range(5):\n        cache2.get_or_load('a%d' % s, lambda k: k, now=0)\n    expiries = [cache2.expire_at('a%d' % s) for s in range(5)]\n    assert len(set(expiries)) > 1, '同批写入的键不应同时过期'\n    print('ok', cache.loads, sorted(round(e, 2) for e in expiries))",
        "checks": [
          "能否让同一个热点键在 16 线程并发下只回源一次，loads 计数为 1",
          "能否在缓存空值后，连续 10 次请求都不再回源数据库",
          "能否让批量写入的键拿到互不相同的过期时刻",
          "能否在键过期后自动回源并覆盖旧值"
        ],
        "hints": [
          "先在无锁路径上快速命中，再在锁内做第二次检查，否则并发下仍会重复回源。",
          "空值与真实值要用不同的 TTL 分支，空值 TTL 必须比正常值短。",
          "抖动用 random.Random 的实例而不是模块级函数，给定种子后行为可复现。"
        ]
      }
    ]
  },
  "07-03-02": {
    "concept": {
      "oneLine": "请求只把消息投进队列就返回，worker 在进程外按序消费，响应时间与任务耗时彻底解绑",
      "points": [
        "投递方写入中间件后立即返回，消费方独立扩缩容，生产与消费的吞吐可以分别调节而不是绑在一起。",
        "消息在确认之前必须留在队列里，worker 崩溃后消息会被重新投递，因此消费语义通常是至少一次。",
        "任务参数必须可序列化且自带全部上下文，请求对象、数据库会话这类活引用不能跨进程传递。",
        "失败要有重试上限与死信队列，否则一条坏消息会被无限重投，把整个队列的消费能力耗光。"
      ],
      "terms": [
        {
          "name": "中间件",
          "def": "存放待处理消息的组件，负责持久化、投递、确认与重投。"
        },
        {
          "name": "至少一次投递",
          "def": "消息可能被重复投递但不允许丢失，消费端必须能承受重复执行。"
        },
        {
          "name": "死信队列",
          "def": "超过重试上限的消息被转移到旁路队列，供人工排查而不阻塞主线。"
        }
      ]
    },
    "principle": {
      "body": "异步队列把一次调用拆成三段。生产者在请求线程里把任务序列化成消息写入中间件后立即返回；中间件负责持久化与排队；消费者在自己的进程里拉取消息、执行任务、成功后确认，确认之前消息一直保留在队列中。确认的时机决定了可靠性语义：先确认再执行，worker 崩溃就永久丢消息；执行完再确认，崩溃时消息会被重新投递，于是同一条消息可能被执行两次。主流中间件默认给的是至少一次，恰好一次在跨进程场景要靠消费端幂等去模拟，而不是靠中间件承诺。\n\n这样设计的动因是切断响应时间与任务耗时的耦合。同步执行一个三分钟的导出任务，请求线程被占满，浏览器超时后用户重试，连接池被拖干；改为投递后立刻返回，队列长度就成为可观测的缓冲水位，worker 副本数可以按积压量独立扩缩。另一个动因是失败隔离：把不稳定的下游调用放进队列，重试与退避发生在消费侧，不影响主请求的成功率。\n\n失效边界集中在四处。一是上下文越界：任务参数被序列化到另一个进程，请求对象、会话、文件句柄一旦塞进消息，worker 里要么反序列化失败，要么拿着已关闭的资源报错；正确做法是只传标识，由 worker 重新建立上下文。二是重复执行：重投与重试叠加后同一任务可能跑多次，涉及写操作必须有幂等保护。三是重投风暴：一条必然失败的消息被无限重投，占满 worker，需要重试上限加死信队列。四是顺序：多 worker 并发消费时消息顺序不保证，依赖顺序的业务要用分区键把同一实体的消息路由到同一分区。\n\n可验证结论：把接口从同步执行三分钟改为投递，接口的 p95 从分钟级降到毫秒级，而队列积压量随投递速率线性上升；在任务执行中途杀掉 worker，恢复后同一条消息会被再次消费，说明确认语义确实是至少一次；给消费端加上幂等键后，重复消费的次数不变而业务副作用只发生一次。",
      "source": null,
      "pitfalls": [
        "把请求对象或数据库会话塞进任务参数，worker 里反序列化即失败，或者访问已经关闭的连接。",
        "失败消息既不设重试上限也不进死信队列，一条坏消息反复重投，把 worker 全部占满。",
        "假定队列保证恰好一次，写操作没有做幂等，重投时同一笔业务被执行两遍。"
      ]
    },
    "objective": [
      {
        "id": "07-03-02-o1",
        "q": "在 Web 服务里用请求内线程池执行后台任务，与投递到独立队列由 worker 消费，主要差别在哪？",
        "options": [
          "线程池随进程消亡且不跨机器，队列消息持久化后可由别的进程消费",
          "线程池不能传参数，队列可以传任意参数",
          "线程池是异步的，队列是同步的",
          "线程池自带重试机制，队列没有重试"
        ],
        "answer": 0,
        "explain": "B 不成立，线程池同样能传参，限制在于只能在同一个进程内传递；C 说反了，队列才是跨进程异步，投递即返回；D 也反了，确认与重投正是队列的重试基础，线程池没有这套语义。A 点出关键：生命周期与故障域是否跨进程。",
        "tag": "concept"
      },
      {
        "id": "07-03-02-o2",
        "q": "消费者为什么要在任务执行成功之后再发送确认，而不是拿到消息就先确认？",
        "options": [
          "先确认能减少网络往返，提高吞吐",
          "先确认会让消息在执行前就被删除，worker 崩溃则任务永久丢失",
          "先确认会导致消息被重复投递",
          "先确认会让中间件内存占用翻倍"
        ],
        "answer": 1,
        "explain": "A 把吞吐当成唯一目标，先确认确实少一次往返，代价是可靠性；C 情况相反，先确认恰恰不会重投，重投来自确认之前的崩溃；D 与内存占用没有因果关系。B 是核心：确认即删除，执行前删除就抹掉了消息的可靠性窗口。",
        "tag": "principle"
      },
      {
        "id": "07-03-02-o3",
        "q": "把 Web 框架的请求对象直接作为参数投递到后台任务里，worker 侧最可能出现什么后果？",
        "options": [
          "任务能正常执行，只是速度略慢",
          "请求对象会被自动转成字典，字段全部保留",
          "序列化失败，或反序列化后拿到失效对象，任务在 worker 里报错",
          "中间件会自动替换成等价的请求快照"
        ],
        "answer": 2,
        "explain": "A 低估了跨进程序列化的约束；B 不存在自动转换，请求对象含套接字与状态引用，无法被序列化成可传输结构；D 也没有这种替换机制。C 描述的是真实后果：活对象过不了序列化边界，勉强传过去也只会访问失效资源。",
        "tag": "pitfall"
      },
      {
        "id": "07-03-02-o4",
        "q": "下面这段内存队列代码执行后输出什么？\nfrom collections import deque\n\n\nclass Mini:\n    def __init__(self, fail_times=1):\n        self.q = deque()\n        self.done = []\n        self.attempts = {}\n        self.fail_times = fail_times\n\n    def put(self, x):\n        self.q.append(x)\n\n    def run(self):\n        while self.q:\n            x = self.q.popleft()\n            self.attempts[x] = self.attempts.get(x, 0) + 1\n            if x == 2 and self.attempts[x] \u003c= self.fail_times:\n                self.q.append(x)\n                continue\n            self.done.append(x)\n\n\nm = Mini(fail_times=1)\nfor i in (1, 2, 3):\n    m.put(i)\nm.run()\nprint(m.done, m.attempts[2])",
        "options": [
          "[1, 2, 3] 1",
          "[1, 3] 2",
          "[1, 3, 2] 1",
          "[1, 3, 2] 2"
        ],
        "answer": 3,
        "explain": "A 假定一次就成功，忽略了 2 号消息的首次失败；B 把失败的消息丢掉了，实际它被重新入队；C 把尝试次数记成 1，但 2 号消息确实被消费了两次。D 正确：2 号首次失败被追加到队尾，处理完 3 号再重试成功，attempts 为 2。",
        "tag": "practice"
      },
      {
        "id": "07-03-02-o5",
        "q": "一个导出任务耗时三分钟、需要可重试且不能丢，另一个是 200 毫秒的站内通知。执行方式怎么分配最合适？",
        "options": [
          "两者都进持久化队列，通知走独立的小并发队列做隔离",
          "两者都用请求内线程池，省去维护中间件的成本",
          "导出用请求内线程池，通知投递到队列",
          "两者都改成同步执行，让调用方感知耗时"
        ],
        "answer": 0,
        "explain": "B 让三分钟的任务留在进程内，重启即丢并且长期占用线程；C 把长任务与短任务的位置放反了，导出恰恰最需要持久化与跨进程重试；D 把耗时暴露给调用方，正是要消除的问题。A 两者都进队列，并用独立队列隔离，避免长任务堵住通知的时效。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "07-03-02-s1",
        "task": "实现一个至少一次语义的内存队列与 worker：执行成功才确认，失败重投、超过上限进死信队列，并用断言验证重投与死信两条路径。",
        "scaffold": "from collections import deque\n\n\nclass Message:\n    def __init__(self, msg_id, payload):\n        self.msg_id = msg_id\n        self.payload = payload\n        self.attempts = 0\n\n\nclass Broker:\n    def __init__(self, max_attempts=3):\n        self.queue = deque()\n        self.dead = []\n        self.max_attempts = max_attempts\n        self.handled = 0\n\n    def publish(self, msg_id, payload):\n        # 在这里补全：构造消息并入队\n        ...\n\n    def consume_one(self, handler):\n        # 在这里补全：取一条、执行、按结果重投或进死信\n        ...\n\n    def run(self, handler):\n        # 在这里补全：反复消费直到队列为空\n        ...",
        "solution": "from collections import deque\n\n\nclass Message:\n    def __init__(self, msg_id, payload):\n        self.msg_id = msg_id\n        self.payload = payload\n        self.attempts = 0\n\n\nclass Broker:\n    '''内存版至少一次队列：成功才出队，失败重投，超限进死信。'''\n\n    def __init__(self, max_attempts=3):\n        self.queue = deque()\n        self.dead = []\n        self.max_attempts = max_attempts\n        self.handled = 0\n\n    def publish(self, msg_id, payload):\n        self.queue.append(Message(msg_id, payload))\n\n    def consume_one(self, handler):\n        if not self.queue:\n            return False\n        msg = self.queue.popleft()\n        msg.attempts += 1\n        try:\n            ok = handler(msg)\n        except Exception:\n            ok = False\n        if ok:\n            self.handled += 1\n        elif msg.attempts >= self.max_attempts:\n            self.dead.append(msg)\n        else:\n            self.queue.append(msg)\n        return True\n\n    def run(self, handler):\n        while self.consume_one(handler):\n            pass\n\n\nif __name__ == '__main__':\n    seen = []\n\n    def handler(msg):\n        seen.append(msg.msg_id)\n        if msg.msg_id == 'bad':\n            return False\n        if msg.msg_id == 'flaky' and msg.attempts \u003c 2:\n            return False\n        return True\n\n    broker = Broker(max_attempts=3)\n    broker.publish('ok', {'n': 1})\n    broker.publish('flaky', {'n': 2})\n    broker.publish('bad', {'n': 3})\n    broker.run(handler)\n\n    assert broker.handled == 2, broker.handled\n    assert [m.msg_id for m in broker.dead] == ['bad']\n    assert broker.dead[0].attempts == 3\n    assert seen.count('flaky') == 2, seen\n    assert seen.count('bad') == 3, seen\n    assert len(broker.queue) == 0\n    print('ok', broker.handled, [m.msg_id for m in broker.dead])",
        "checks": [
          "能否让执行成功的消息只被处理一次并计入 handled",
          "能否让首次失败的消息重新入队并在下一次成功",
          "能否让持续失败的消息在达到上限后进入死信队列，而不是无限重投",
          "能否在队列为空时让 run 正常结束而不是空转"
        ],
        "hints": [
          "消息出队后不要立刻丢弃，失败了要能重新入队，所以出队与删除是两件事。",
          "重试计数记在消息自己身上，不要用外部字典，否则重投后计数会丢。",
          "中断条件有两个：成功，或者尝试次数达到上限，两者都要能终止循环。"
        ]
      }
    ]
  },
  "07-03-03": {
    "concept": {
      "oneLine": "让同一操作执行多次与执行一次得到相同结果，把重复的副作用挡在服务端而不是靠少调用",
      "points": [
        "幂等是结果约束而不是调用次数约束：重复请求可以到达服务端，但副作用只允许生效一次。",
        "幂等键由调用方生成并随请求携带，服务端用唯一约束或状态机把重复请求识别出来并返回首次结果。",
        "天然幂等的操作可以随意重试，例如覆盖写、按主键删除；累加、扣减、发送通知都不幂等。",
        "重试要配退避与上限，且只针对可重试的错误；参数错误重试一万次也不会变成成功。"
      ],
      "terms": [
        {
          "name": "幂等键",
          "def": "调用方为一次业务操作生成的唯一标识，服务端据此判断该请求是否已经处理过。"
        },
        {
          "name": "至少一次语义",
          "def": "任何重试机制默认带来的语义，操作可能成功多次，必须由服务端做幂等吸收。"
        },
        {
          "name": "状态机幂等",
          "def": "用只有某状态才能迁移到下一状态这类约束，让重复调用自然失效。"
        },
        {
          "name": "重试放大",
          "def": "没有上限的重试在下游故障时把请求量成倍放大，形成雪崩效应。"
        }
      ]
    },
    "principle": {
      "body": "幂等的定义落在结果上：同一操作被执行 N 次与执行 1 次，系统的可观测状态相同。它不是不重复调用，而是重复调用可被安全吸收。实现路径有三类。\n\n第一类是幂等键。调用方在发起请求前生成一个全局唯一值，随请求携带。服务端把幂等键与业务结果一起落库，键上有唯一约束；第一次请求插入成功并执行业务，重复请求插入时撞唯一约束，服务端转而去读已保存的结果直接返回。关键在于插入占位与业务执行要在同一个事务里，或者先占位到处理中状态、完成后再写结果，否则并发同键的两个请求会同时通过检查、同时执行，等于没做幂等。存储必须放在服务端并配有清理策略，窗口过期后同一个键再次出现就会被当成新请求。\n\n第二类是状态机幂等。把业务动作表达成只有当前状态是待支付才能迁移到已支付，重复调用时条件更新影响的行数为 0，天然只生效一次。这类做法不需要额外存储，适合有明确生命周期单据的场景。判断依据必须是条件更新的影响行数，不能先读状态再判断，那之间有并发窗口。\n\n第三类是利用操作本身的性质：覆盖写、按主键删除、把字段设成固定值都幂等；把余额减去一定数额不是，把余额设成某个值才是。凡属累加型的副作用都要改写成带条件的转移。\n\n设计动因在于网络的诚实性：请求发出后连接断开，客户端无法区分服务端没收到与服务端处理完但响应丢了，重试是唯一选择，而重试必然带来重复，幂等是把这种不确定性收口到服务端的手段，也是重试能够安全存在的前提。\n\n失效边界：幂等键只在保留窗口内有效；并发同键需要唯一约束或分布式锁兜底；存在不可逆外部副作用时，幂等表必须先写再调用；批量接口要为每条记录生成独立键，而不是整批共用一个。\n\n可验证结论：用同一个幂等键并发发起 50 次支付请求，正确实现下账户只被扣一次、50 次响应里的交易号完全相同；把唯一约束去掉后重跑，扣款次数会大于 1。这个对比能直接证明约束放在了正确的位置。",
      "source": null,
      "pitfalls": [
        "先在代码里查幂等键是否存在，再执行写入，并发同键的两个请求都能通过检查，副作用执行两次。",
        "幂等键在客户端内存里生成却不持久化，客户端换实例重试就换了个新键，去重完全失效。",
        "对参数错误这类永久失败做无上限重试，请求量随故障时间线性堆积，把下游压死。"
      ]
    },
    "objective": [
      {
        "id": "07-03-03-o1",
        "q": "下面哪一种说法准确描述了幂等这个约束？",
        "options": [
          "同一操作重复执行多次，系统最终状态与执行一次相同",
          "同一操作只允许被调用一次，第二次直接拒绝服务",
          "接口的响应时间不随调用次数变化",
          "操作可以由任意多个线程并行执行而不需要加锁"
        ],
        "answer": 0,
        "explain": "B 把幂等和禁止重复混为一谈，幂等允许请求重复到达，只要求副作用只生效一次；C 描述的是性能稳定性，与幂等无关；D 讲的是并发安全，需要锁或原子操作。A 才是定义本身：约束落在最终状态上。",
        "tag": "concept"
      },
      {
        "id": "07-03-03-o2",
        "q": "服务端用幂等键去重时，为什么必须在写入幂等键时就加唯一约束，而不能先查再写？",
        "options": [
          "唯一约束能让查询走索引，速度更快",
          "查与写之间存在并发窗口，两个同键请求会同时查到不存在并都执行",
          "唯一约束可以自动清理过期的幂等键",
          "先查再写无法保存返回值，只能保存状态"
        ],
        "answer": 1,
        "explain": "A 把唯一索引的作用缩小成性能优化，忽略了它的一致性职责；C 唯一约束不具备过期清理能力，清理要靠独立的保留策略；D 说反了，能不能保存返回值与检查方式无关。B 指出真正的缺陷：检查与写入不是原子动作，并发下两个请求都能通过。",
        "tag": "principle"
      },
      {
        "id": "07-03-03-o3",
        "q": "支付回调里写着把余额减去本次金额，重试机制打开后会出现什么后果，正确改法是什么？",
        "options": [
          "没有后果，数据库会自动去重",
          "只会让日志重复，改法是给日志加去重",
          "同一次回调被重试几次就扣几次款，改法是引入幂等键或条件状态迁移",
          "只有并发才会出问题，串行重试绝对安全，不需要改法"
        ],
        "answer": 2,
        "explain": "A 高估了数据库的能力，普通写入不会自动去重；B 只处理了日志表层，钱已经扣错；D 错误在于重试本身就是串行的重复执行，串行同样会重复扣款。C 说清了因果：累减不是幂等操作，必须靠幂等键或状态条件把重复请求吸收掉。",
        "tag": "pitfall"
      },
      {
        "id": "07-03-03-o4",
        "q": "下面这段带重试的扣款代码执行后输出什么？\ndef charge(balance, amount, attempts, ok_on):\n    for i in range(1, attempts + 1):\n        balance -= amount\n        if i == ok_on:\n            return balance\n    return balance\n\n\nprint(charge(100, 10, attempts=3, ok_on=3))",
        "options": [
          "100",
          "90",
          "80",
          "70"
        ],
        "answer": 3,
        "explain": "A 假定全部失败，实际第三次就返回了；B 是正确实现应有的结果，只扣一次，但这段代码每次循环都先扣款；C 少了最后一次扣款。D 正确：i 取 1、2、3 时各扣 10，第三次返回 70，暴露的正是重试之前没有做去重。",
        "tag": "practice"
      },
      {
        "id": "07-03-03-o5",
        "q": "第三方支付回调最多重试 5 次，且可能在 24 小时内任意时刻到达。防重复扣款最该选哪种方案？",
        "options": [
          "在客户端记录已发出的回调，收到重复就忽略",
          "服务端用回调里的交易号做唯一索引，插入冲突即视为已处理",
          "把重试次数限制为 1，避免重复",
          "每次回调前先查一次订单状态，状态未变就再次扣款"
        ],
        "answer": 1,
        "explain": "A 把去重放在不可控的一侧，回调由第三方发起，客户端不在链路上；C 无法约束对方的重试行为，次数是由上游决定的；D 的查询与扣款之间仍有并发窗口，状态检查挡不住已到达的重复。B 用上游提供的天然唯一值加唯一索引，判断与写入是同一个原子动作。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "07-03-03-s1",
        "task": "实现一个服务端幂等执行器：以幂等键加请求指纹去重，重复请求返回首次结果，同键不同载荷要报冲突，并用断言覆盖串行重放与并发两种场景。",
        "scaffold": "import threading\n\n\nclass IdempotencyConflict(Exception):\n    '''同一幂等键携带了不同的请求载荷。'''\n\n\nclass IdempotentExecutor:\n    def __init__(self):\n        self._records = {}\n        self._locks = {}\n        self._guard = threading.Lock()\n        self.executions = 0\n\n    def _lock_for(self, key):\n        with self._guard:\n            return self._locks.setdefault(key, threading.Lock())\n\n    def execute(self, key, fingerprint, action):\n        # 在这里补全：同键同指纹返回首次结果，同键异指纹抛冲突\n        ...",
        "solution": "import threading\n\n\nclass IdempotencyConflict(Exception):\n    '''同一幂等键携带了不同的请求载荷。'''\n\n\nclass IdempotentExecutor:\n    '''基于幂等键的服务端去重执行器。'''\n\n    def __init__(self):\n        self._records = {}\n        self._locks = {}\n        self._guard = threading.Lock()\n        self.executions = 0\n\n    def _lock_for(self, key):\n        with self._guard:\n            return self._locks.setdefault(key, threading.Lock())\n\n    def execute(self, key, fingerprint, action):\n        with self._lock_for(key):\n            record = self._records.get(key)\n            if record is not None:\n                if record['fingerprint'] != fingerprint:\n                    raise IdempotencyConflict(key)\n                return record['result']\n            result = action()\n            self.executions += 1\n            self._records[key] = {'fingerprint': fingerprint, 'result': result}\n            return result\n\n\nif __name__ == '__main__':\n    executor = IdempotentExecutor()\n    calls = []\n\n    def pay():\n        calls.append(1)\n        return 'txn-1'\n\n    first = executor.execute('k-1', 'fp-a', pay)\n    second = executor.execute('k-1', 'fp-a', pay)\n    assert first == second == 'txn-1'\n    assert executor.executions == 1 and len(calls) == 1\n\n    try:\n        executor.execute('k-1', 'fp-b', pay)\n    except IdempotencyConflict:\n        pass\n    else:\n        raise AssertionError('同键不同载荷必须报冲突')\n\n    threads = [threading.Thread(target=executor.execute, args=('k-2', 'fp-c', pay))\n               for _ in range(16)]\n    for t in threads:\n        t.start()\n    for t in threads:\n        t.join()\n\n    assert executor.executions == 2, executor.executions\n    assert len(calls) == 2, len(calls)\n    print('ok', executor.executions, len(calls))",
        "checks": [
          "能否让同一幂等键加同一指纹的 16 次并发请求只执行一次业务动作",
          "能否让重复请求拿到与首次完全相同的返回值",
          "能否在同一个键携带不同载荷时抛出冲突异常而不是静默返回旧结果",
          "能否让不同幂等键各自独立执行，互不影响"
        ],
        "hints": [
          "把整段判断与执行都放进同一把按 key 的锁里，检查才有意义。",
          "先检查记录再执行动作，成功之后才写记录；顺序反了会留下没有结果占位。",
          "指纹用来区分同键不同载荷，只比键不载荷会吞掉真实的参数错误。"
        ]
      }
    ]
  },
  "07-03-04": {
    "concept": {
      "oneLine": "三根支柱各管一件事：日志记单次事件、指标看聚合趋势、追踪量调用链耗时",
      "points": [
        "结构化日志把字段写成固定键值，检索与聚合靠字段而不是正则，机器可读是首要目标。",
        "指标只保留可聚合的数值，标签基数一旦失控就会把时序存储打爆，用户 ID 不能当标签。",
        "trace id 在入口生成并随调用链透传，日志与指标都带上它，才能在多实例下拼出完整链路。",
        "异步与多线程场景要用上下文变量传 trace id，模块级全局变量会被并发请求互相覆盖。"
      ],
      "terms": [
        {
          "name": "trace id",
          "def": "一次外部请求在整条调用链上的唯一标识，所有下游日志与时间片段都继承它。"
        },
        {
          "name": "标签基数",
          "def": "标签不同取值的数量，取值越多，时间序列数量与存储查询成本越高。"
        },
        {
          "name": "时间片段",
          "def": "追踪里的一个区间，记录一次调用或一次内部操作的开始、结束与耗时。"
        }
      ]
    },
    "principle": {
      "body": "三种信号解决三类问题，混用就两头不讨好。\n\n日志是事件流：每条记录一个带时间戳、确实发生过的事实，字段应当稳定且可机器解析。结构化日志的意义在于检索方式从正则匹配整行变成按字段过滤，一条带 event、order_id、amount 三个键的 JSON 行可以被直接聚合，而把订单号和金额拼进一句中文的日志只能靠人眼和模糊匹配，一旦想统计金额分布就无从下手。\n\n指标是数值聚合：计数器只增，瞬时值可升可降，直方图把观测值分桶，服务端可降采样。指标的价值在趋势与告警，成本在标签组合的空间。一个标签有 N 种取值，两个标签就是 N 乘 M 条时间序列，把用户 ID 或完整 URL 放进标签，序列数会随流量线性增长，最终打爆存储。所以标签只能是低基数维度：路由模板、状态码、上游服务名。\n\n追踪是因果关系：入口生成 trace id，每个跨进程调用记录一个时间片段，片段之间有父子关系与耗时。它回答的是这一百毫秒花在哪个服务、哪条查询上，日志与指标都回答不了。trace id 需要透传到下游，并在每一跳的日志里打出来，三者才能用同一个 ID 关联。\n\n失效边界集中在上下文传递。用模块级全局变量存 trace id，在同步单请求里看起来能用，但并发一开，请求 A 的 ID 会被请求 B 覆盖，日志里出现张冠李戴。正确做法是用 contextvars：每个线程与每个协程任务拥有自己的上下文副本，写入不影响别人。另一个边界是采样：全量追踪的成本不可接受，按比例采样又会让低频异常路径丢失，通常要按错误码强制采样、按关键路由提高采样率。\n\n可验证结论：起 100 个并发协程，每个在写入 trace id 之后让出一次控制权再打日志，用全局变量时会出现 ID 串台，同一条请求的 ID 出现在两个协程的输出里；换成上下文变量后 100 条日志全部自洽。把用户 ID 从指标标签改为日志字段后，时间序列数量从随用户数增长变为固定值。这两组对比能判断链路是否真的可拼。",
      "source": null,
      "pitfalls": [
        "把用户 ID 与完整请求 URL 塞进指标标签，时间序列数量随用户增长，存储与查询一起被拖垮。",
        "多线程下用模块级全局变量保存 trace id，并发请求互相覆盖，日志拼出来的链路是错的。",
        "只打自由文本日志，线上想按订单号检索时只能对全量日志做模糊匹配，命中率极低。"
      ]
    },
    "objective": [
      {
        "id": "07-03-04-o1",
        "q": "要回答过去一小时下单接口的百分之九十九分位延迟，最该用哪种信号？",
        "options": [
          "直方图指标，按分桶统计延迟分布",
          "应用日志，统计每行日志的时间戳差值",
          "分布式追踪的时间片段列表，逐条取最大值",
          "错误率计数器，用错误数除以总请求数"
        ],
        "answer": 0,
        "explain": "B 需要从海量日志行里重构请求边界，成本高且容易错；C 的时间片段只覆盖被采样的请求，不能代表整体分布，取最大值得到的也不是分位数；D 算的是错误率，与延迟无关。A 的分桶直接支持分位数计算，正是为这类问题设计的。",
        "tag": "concept"
      },
      {
        "id": "07-03-04-o2",
        "q": "在异步服务里保存当前请求的 trace id，为什么推荐上下文变量而不是模块级全局变量？",
        "options": [
          "全局变量的读写速度比上下文变量慢一个数量级",
          "每个协程有独立的上下文副本，全局变量会被并发请求互相覆盖",
          "上下文变量会把 trace id 自动写进日志文件",
          "全局变量不能被其他模块访问"
        ],
        "answer": 1,
        "explain": "A 讲反了性能关系，而且两者差距不是关键；C 不成立，上下文变量只负责存取，写日志要自己接入格式化器；D 也不对，全局变量恰恰到处可见。B 才是原因：协程切换时全局变量共享同一份，而上下文变量随任务隔离。",
        "tag": "principle"
      },
      {
        "id": "07-03-04-o3",
        "q": "把用户 ID 加进 HTTP 请求指标的标签里，线上最可能发生什么？",
        "options": [
          "指标更精确，存储成本基本不变",
          "只会让仪表盘变慢，不影响写入",
          "时间序列数量随用户数增长，写入与查询成本失控",
          "用户 ID 会被自动哈希成固定数量的桶"
        ],
        "answer": 2,
        "explain": "A 忽略了标签基数与序列数的乘法关系；B 低估了影响，写入侧在打点时就先爆；D 不存在这种自动桶化，标签值原样进入维度。C 是真实后果：每多一个用户就多一条时间序列，基数增长直接压垮时序存储。",
        "tag": "pitfall"
      },
      {
        "id": "07-03-04-o4",
        "q": "下面这段代码执行后 out 的内容是什么？\nimport asyncio\nimport contextvars\n\ntrace = contextvars.ContextVar('trace', default='-')\nout = []\n\n\nasync def handle(name, tid):\n    trace.set(tid)\n    await asyncio.sleep(0)\n    out.append(f'{name}:{trace.get()}')\n\n\nasync def main():\n    await asyncio.gather(handle('a', 'T1'), handle('b', 'T2'))\n\n\nasyncio.run(main())\nprint(out)",
        "options": [
          "['a:T2', 'b:T2']",
          "['a:-', 'b:-']",
          "['a:T1', 'b:T1']",
          "['a:T1', 'b:T2']"
        ],
        "answer": 3,
        "explain": "A 与 C 都假定两个协程共享同一份上下文，那正是全局变量才会出现的串台；B 忽略了写入已经生效，默认值不会被保留。D 正确：gather 为每个协程创建独立任务，各自复制上下文，写入只在自身副本内生效。",
        "tag": "practice"
      },
      {
        "id": "07-03-04-o5",
        "q": "线上要排查某个订单创建慢的问题，需要在多实例、跨服务的条件下定位耗时占比。最合适的组合是什么？",
        "options": [
          "只加详细日志，每一步都打印耗时",
          "入口生成 trace id 并透传，日志带上它，指标按路由模板记录延迟",
          "把日志级别调到调试级，全量输出请求体",
          "给每个用户单独建一套指标，按用户维度对比"
        ],
        "answer": 1,
        "explain": "A 在跨服务场景下无法把多个进程的输出拼成一条链，逐条打印也没有父子关系；C 只是把日志量放大，仍然缺链路标识，全量请求体还有泄漏风险；D 会让标签基数随用户数膨胀，运维成本失控。B 把关联、检索与聚合三件事都覆盖了。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "07-03-04-s1",
        "task": "实现一个极简可观测层：日志输出单行 JSON 并自带 trace id，按路由模板统计请求计数，并断言并发任务之间 trace id 不串台。",
        "scaffold": "import contextvars\nimport json\nimport logging\nimport uuid\nfrom collections import Counter\n\n\ntrace_id_var = contextvars.ContextVar('trace_id', default='-')\n\n\nclass JsonFormatter(logging.Formatter):\n    def format(self, record):\n        # 在这里补全：输出含 level、event、trace_id 与业务字段的单行 JSON\n        ...\n\n\ndef new_trace_id():\n    # 在这里补全：生成一个短随机 id\n    ...",
        "solution": "import asyncio\nimport contextvars\nimport io\nimport json\nimport logging\nimport uuid\nfrom collections import Counter\n\n\ntrace_id_var = contextvars.ContextVar('trace_id', default='-')\n\n\nclass JsonFormatter(logging.Formatter):\n    '''把日志记录渲染成单行 JSON，并带上当前上下文里的 trace id。'''\n\n    def format(self, record):\n        payload = {\n            'level': record.levelname,\n            'event': record.getMessage(),\n            'trace_id': trace_id_var.get(),\n        }\n        fields = getattr(record, 'fields', None)\n        if isinstance(fields, dict):\n            payload.update(fields)\n        return json.dumps(payload, ensure_ascii=False, sort_keys=True)\n\n\ndef new_trace_id():\n    return uuid.uuid4().hex[:12]\n\n\nclass Metrics:\n    '''按路由模板与状态码计数，标签只保留低基数维度。'''\n\n    def __init__(self):\n        self.counters = Counter()\n\n    def observe(self, route, status):\n        self.counters[(route, status)] += 1\n\n    def snapshot(self):\n        return {'%s:%d' % (route, status): n\n                for (route, status), n in self.counters.items()}\n\n\ndef make_logger(stream):\n    logger = logging.getLogger('demo')\n    logger.handlers.clear()\n    logger.setLevel(logging.INFO)\n    logger.propagate = False\n    handler = logging.StreamHandler(stream)\n    handler.setFormatter(JsonFormatter())\n    logger.addHandler(handler)\n    return logger\n\n\nasync def handle_requests(logger, metrics, route, count):\n    issued = []\n    for _ in range(count):\n        trace_id_var.set(new_trace_id())\n        await asyncio.sleep(0)\n        logger.info('request_done', extra={'fields': {'route': route, 'status': 200}})\n        metrics.observe(route, 200)\n        issued.append(trace_id_var.get())\n    return issued\n\n\nif __name__ == '__main__':\n    stream = io.StringIO()\n    logger = make_logger(stream)\n    metrics = Metrics()\n\n    async def main():\n        a, b = await asyncio.gather(\n            handle_requests(logger, metrics, '/orders', 10),\n            handle_requests(logger, metrics, '/items', 5),\n        )\n        return a, b\n\n    issued_a, issued_b = asyncio.run(main())\n\n    lines = [json.loads(line) for line in stream.getvalue().splitlines() if line.strip()]\n    assert len(lines) == 15, len(lines)\n    seen = [item['trace_id'] for item in lines]\n    assert '-' not in seen\n    assert len(set(seen)) == 15, '并发任务之间 trace id 不得重复'\n    assert set(seen) == set(issued_a) | set(issued_b)\n\n    snap = metrics.snapshot()\n    assert snap['/orders:200'] == 10, snap\n    assert snap['/items:200'] == 5, snap\n    print('ok', len(lines), snap)",
        "checks": [
          "能否让每行日志都是可被 json.loads 解析的单行对象",
          "能否让 15 个并发任务产出的 trace id 全部互不相同且没有一个落到默认值",
          "能否按路由模板聚合出正确的请求计数",
          "能否证明日志里的 trace id 与任务自己拿到的值一致，没有串台"
        ],
        "hints": [
          "上下文变量要在每个任务内部写入，写在 gather 外面会被所有任务共享。",
          "日志格式化器直接读上下文变量，不要给每条日志手工传参，避免漏传。",
          "断言时把日志里的集合与任务返回的集合做相等比较，比对单个字段更能发现串台。"
        ]
      }
    ]
  },
  "07-03-05": {
    "concept": {
      "oneLine": "库与缓存进不了同一个事务，只能靠写入顺序、失效补偿与过期兜底换取最终一致",
      "points": [
        "更新数据库与失效缓存不是原子动作，任何顺序都存在一个窗口让读者看到旧值。",
        "写路径先落库再删缓存：删除幂等、重复无害，并把缓存该是什么的决定推迟到读的时候。",
        "删缓存失败必须有补偿路径，例如重试队列或变更日志订阅，最后用过期时间兜住不会永久脏。",
        "读请求回填与写请求删除如果交错，旧值会被写回缓存，要用版本号或延迟双删把窗口关掉。"
      ],
      "terms": [
        {
          "name": "最终一致",
          "def": "允许短暂不一致，但在没有新写入之后，各处数据会收敛到同一个值。"
        },
        {
          "name": "延迟双删",
          "def": "写库后删一次缓存，延迟一小段时间再删一次，用来覆盖读请求回填旧值的窗口。"
        },
        {
          "name": "版本号回填",
          "def": "缓存值里带数据版本，回填时只有版本不低于现有值才允许写入。"
        },
        {
          "name": "补偿任务",
          "def": "把失败的失效操作记录下来重试的异步流程，避免缓存长期停在旧值。"
        }
      ]
    },
    "principle": {
      "body": "缓存与数据库是两个独立系统，没有跨存储的原子提交，所以写库成功且缓存已失效这个状态只能靠时序与补偿逼近，无法用一次事务保证。理解一致性就是理解每个时序下的读写交错。\n\n写路径的标准做法是先写库再删缓存。为什么是删不是更新？更新缓存要求写请求知道缓存里的完整结构，且两个并发写会按各自的顺序覆盖缓存，与库里的落地顺序可能相反；删除只表达这个键不再可信，重复删没有副作用，顺序颠倒也不产生新的错误。\n\n即便选了删除，仍有三类不一致窗口。\n\n其一，写库成功后删缓存失败。库里是新值，缓存里是旧值，读者会一直读到旧值直到过期。这就是必须有补偿路径的原因：把待删的键写进重试队列，或订阅变更日志在库提交后异步失效，最外层再用过期时间兜底。过期时间不是方案，它是最后一道防线。\n\n其二，读回填与写删除交错。读请求未命中，从库里读到旧值；此时写请求提交新值并删掉缓存；读请求拿着旧值回填。缓存从此停在旧值，而库里是新值，并且在过期之前不会自愈。这个窗口很窄但真实存在。改成先删缓存再写库更糟，因为它把窗口放大成整个写事务的时长。\n\n其三，主从延迟。写主库后立即删缓存，读请求落到从库，从库里还是旧值，读到的旧值同样会被回填。\n\n设计动因是可接受的成本与收益：强一致需要跨系统的分布式事务或全局锁，吞吐代价极高，而多数业务能容忍秒级的短暂不一致。最终一致把成本压到一次删除加一条补偿链路上。\n\n可验证结论：在本地模拟读请求先取库、写请求提交并删缓存、读请求随后回填的时序，缓存最终是旧值而库是新值；给缓存值加上版本号，回填时比较版本，旧版本的写入被拒绝，缓存保持新值。这个对比能证明版本号回填是否真正生效。",
      "source": null,
      "pitfalls": [
        "先删缓存再写库，删除与写库之间的整段事务时长都成了不一致窗口，读请求会把旧值回填回去。",
        "写库后删缓存失败只记一条日志就结束，缓存停在旧值直到过期，用户看到的价格是错的。",
        "把过期时间当成一致性方案并设成一天，任何一次失效失败都会让错误数据存活一整天。"
      ]
    },
    "objective": [
      {
        "id": "07-03-05-o1",
        "q": "旁路缓存的写路径为什么普遍选择删除缓存，而不是把新值写进缓存？",
        "options": [
          "删除是幂等且顺序无关的，更新会因并发写序不同而在缓存里留下旧值",
          "写缓存会把数据库连接占满，删除不需要连接",
          "删除的网络开销比写入小一个数量级",
          "缓存不支持对已存在的键做覆盖写"
        ],
        "answer": 0,
        "explain": "B 与连接占用无关，两种操作都要访问缓存；C 把结论建立在开销差异上，而真正的理由是正确性；D 不成立，缓存当然支持覆盖写，问题在覆盖的顺序。A 说清了因果：删除只声明失效，不引入新的顺序依赖。",
        "tag": "concept"
      },
      {
        "id": "07-03-05-o2",
        "q": "先写数据库再删缓存在并发场景下仍可能不一致，主要窗口来自哪里？",
        "options": [
          "数据库事务提交之前发生的脏读",
          "读请求读到旧值后，在写请求删除缓存之后才把旧值回填",
          "缓存键的哈希冲突导致不同键互相覆盖",
          "写请求的响应在网络上丢失"
        ],
        "answer": 1,
        "explain": "A 的脏读由隔离级别控制，与这里的时序无关；C 混淆了哈希冲突与业务覆盖，正常实现不会互踩；D 只影响调用方感知，不改变两侧数据状态。B 才是那个窄窗口：回填发生在删除之后，旧值被重新写进缓存。",
        "tag": "principle"
      },
      {
        "id": "07-03-05-o3",
        "q": "某服务把顺序改成先删缓存再写数据库，写库耗时 200 毫秒，会出现什么后果？",
        "options": [
          "完全一致，因为缓存已经被提前清空了",
          "只是首次读会变慢，没有一致性风险",
          "这 200 毫秒内的读请求都会回源并把旧值回填，缓存长期停在旧值",
          "数据库会拒绝写入，因为缓存已被删除"
        ],
        "answer": 2,
        "explain": "A 高估了清空的效果，清空之后旧值仍然能被读回来；B 忽略了回填会把旧值写回去，影响的不只是速度；D 不成立，两个系统之间没有这种联动约束。C 描述的正是被放大的窗口：整个写事务期间都可能发生旧值回填。",
        "tag": "pitfall"
      },
      {
        "id": "07-03-05-o4",
        "q": "下面这段时序代码执行后输出什么？\ncache = {}\ndb = {'k': 'v1'}\n\n\ndef write(k, v):\n    db[k] = v\n    cache.pop(k, None)\n\n\nstale = db['k']\nwrite('k', 'v2')\ncache['k'] = stale\nprint(cache['k'], db['k'])",
        "options": [
          "v2 v2",
          "v1 v1",
          "v2 v1",
          "v1 v2"
        ],
        "answer": 3,
        "explain": "A 假定回填拿到的是新值，但读请求在写之前就取到了旧值；B 把写请求当成没有生效，实际库里已经是新值；C 把两侧的顺序对调了。D 正确：缓存被旧值污染而库里是新值，正是回填晚于删除造成的不一致。",
        "tag": "practice"
      },
      {
        "id": "07-03-05-o5",
        "q": "写库成功但删缓存失败时，下面哪种处置最完整？",
        "options": [
          "忽略失败，等缓存自然过期即可",
          "把待删键投入重试队列并设上限，同时用过期时间兜底，失败次数上报指标",
          "立刻回滚数据库事务，把新值撤销",
          "改成写库时同步更新缓存，绕开删除"
        ],
        "answer": 1,
        "explain": "A 把过期当成方案，在过期之前用户一直读旧值，且失败完全不可见；C 已经提交的事务回滚不掉已生效的外部可见状态，代价也过高；D 把删除换成更新，重新引入了并发写序问题。B 才是完整处置：补偿、兜底、可观测三件都做了。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "07-03-05-s1",
        "task": "实现带版本号校验的旁路缓存：先复现读回填覆盖新值的不一致，再加版本比较修复，并断言修复前后结果确实不同。",
        "scaffold": "class VersionedCache:\n    def __init__(self):\n        self.cache = {}\n        self.db = {'k': (1, 'v1')}\n\n    def load_db(self, key):\n        return self.db[key]\n\n    def fill(self, key, version, value):\n        # 在这里补全：只有版本不低于现有版本才允许回填\n        ...\n\n    def read(self, key):\n        # 在这里补全：命中返回；未命中回源并回填\n        ...\n\n    def write(self, key, value):\n        # 在这里补全：版本自增写库，然后删除缓存\n        ...",
        "solution": "class VersionedCache:\n    '''带版本号的旁路缓存，用来关掉读回填覆盖新值的窗口。'''\n\n    def __init__(self):\n        self.cache = {}\n        self.db = {'k': (1, 'v1')}\n\n    def load_db(self, key):\n        return self.db[key]\n\n    def fill(self, key, version, value):\n        current = self.cache.get(key)\n        if current is not None and current[0] > version:\n            return False\n        self.cache[key] = (version, value)\n        return True\n\n    def read(self, key):\n        hit = self.cache.get(key)\n        if hit is not None and hit[1] is not None:\n            return hit[1]\n        version, value = self.load_db(key)\n        self.fill(key, version, value)\n        return value\n\n    def write(self, key, value):\n        version, _ = self.db[key]\n        version += 1\n        self.db[key] = (version, value)\n        # 只留版本标记不留值：既让旧版本回填被拒，也让下一次读重新回源\n        self.cache[key] = (version, None)\n        return version\n\n\ndef naive_sequence():\n    naive = {}\n    db = {'k': 'v1'}\n    stale = db['k']\n    db['k'] = 'v2'\n    naive.pop('k', None)\n    naive['k'] = stale\n    return naive['k'], db['k']\n\n\nif __name__ == '__main__':\n    naive_cached, naive_db = naive_sequence()\n    assert (naive_cached, naive_db) == ('v1', 'v2')\n\n    store = VersionedCache()\n    old_version, stale = store.load_db('k')\n    new_version = store.write('k', 'v2')\n    accepted = store.fill('k', old_version, stale)\n\n    assert accepted is False, '旧版本回填必须被拒绝'\n    assert new_version == old_version + 1\n    assert store.cache['k'] == (new_version, None)\n    assert store.read('k') == 'v2'\n    assert store.cache['k'] == (new_version, 'v2')\n\n    later_version, later_value = store.load_db('k')\n    assert store.fill('k', later_version, later_value) is True\n    print('ok', naive_cached, naive_db, store.cache['k'])",
        "checks": [
          "能否复现读回填把旧值写回缓存、而库里已是新值的时序",
          "能否让 fill 在版本更低时返回 False，并使缓存里的版本标记不被降级",
          "能否让版本相等或更高的回填正常写入",
          "能否让 write 之后版本号严格递增且缓存被清空"
        ],
        "hints": [
          "把读库与回填拆成两步，中间插入写请求，才能构造出这个窗口。",
          "比较对象是缓存里已存的版本，不是数据库里的版本。",
          "先让朴素实现跑出不一致的结果，再用断言证明带版本的版本通过了同样的时序。"
        ]
      }
    ]
  },
  "07-03-06": {
    "concept": {
      "oneLine": "用带过期时间的共享键表达限时所有权，持有者凭唯一凭证归还，超时自动作废",
      "points": [
        "加锁是一次原子的键不存在才设置，并同时带上过期时间，避免持有者崩溃后锁永久不释放。",
        "锁的值必须是每次加锁随机生成的凭证，释放时先比对凭证，否则会删掉别人的锁。",
        "比对与删除必须作为一个原子操作下发，先取再删之间锁可能已过期并被第三方重新持有。",
        "过期时间只是租约：持有者停顿超过租约就失去所有权，业务侧仍需用单调递增令牌防越权写入。"
      ],
      "terms": [
        {
          "name": "租约",
          "def": "带过期时间的所有权，到期自动释放，不依赖持有者主动归还。"
        },
        {
          "name": "防越权令牌",
          "def": "每次加锁分配的单调递增编号，下游按编号拒绝过期持有者的写入。"
        },
        {
          "name": "续期",
          "def": "在租约到期之前由持有者重新延长过期时间，续期失败应立即放弃写入。"
        },
        {
          "name": "原子条件写",
          "def": "键不存在才设置，一次调用同时完成判断与写入；键值存储里就是 SET 的 NX 与 PX 组合。"
        }
      ]
    },
    "principle": {
      "body": "分布式锁要解决跨进程的互斥，靠的是共享存储里的一次原子条件写。加锁就是键不存在才设置，同时指定过期时间这一条原子命令。分两步先判断存在性再设置，会让两个客户端同时通过判断、同时拿到锁，互斥当场失效；不设过期时间，持有者一旦崩溃锁就永久遗留，整条业务卡死。\n\n锁的值不是装饰。它必须是每次加锁时随机生成的凭证，因为释放动作是比对凭证再删除。如果所有客户端都用固定值，任何客户端都能删掉别人的锁。更隐蔽的是第二步：先读值判断、再单独发删除命令，这两次往返之间锁可能已经过期并被第三方重新持有，于是删除落在新持有者头上。所以比对与删除要作为一个原子脚本下发，让存储端在一次执行里完成。\n\n过期时间引出核心矛盾：租约长度必须在业务耗时与故障恢复速度之间取平衡。租约太短，业务还没跑完锁就到期，另一个持有者进入临界区，互斥被破坏；租约太长，持有者崩溃后要等很久别人才能拿到锁。真实系统里失效的原因不只是崩溃，还有进程被长时间暂停，例如垃圾回收、虚拟机迁移、宿主机换页。持有者并没有死，只是停止了，醒来后它认为自己还持锁并继续写共享数据，而锁早已易主。\n\n这暴露了分布式锁的边界：锁本身无法保证过期的旧持有者不再写。工程上的解法是防越权令牌：每次成功加锁拿到一个单调递增的编号，所有对下游的写请求都带上它，下游拒绝编号小于已见最大值的写入。这样即使旧持有者醒来，它的写入也会被挡在数据层。代价是下游要参与校验，不能只在获取锁的一侧做文章。\n\n可验证结论：把租约设成一秒，在临界区里停两秒，能观测到第二个客户端成功加锁，两个持有者同时在临界区；加入令牌校验后，旧持有者的写入被下游拒绝，重复写入的条数为零。这个实验能分别证明租约到期与令牌校验各自的作用，也能说明单靠加锁时长调大并不能解决问题。",
      "source": null,
      "pitfalls": [
        "分两步先查键是否存在再设置，两个客户端同时通过检查并同时拿到锁，互斥形同虚设。",
        "释放锁时先取值比对再单独删除，两次往返之间锁已过期被他人持有，删掉的是别人的锁。",
        "租约只有几秒而业务要跑几十秒，进程被暂停后锁自动释放，第二个持有者进入临界区。"
      ]
    },
    "objective": [
      {
        "id": "07-03-06-o1",
        "q": "分布式锁与进程内的线程锁最本质的差别是什么？",
        "options": [
          "互斥状态存在共享存储里，参与方是跨机器的进程，因而必须靠过期时间处理故障",
          "分布式锁一定比本地锁慢，所以只在大并发时才使用",
          "本地锁不支持超时，分布式锁支持超时",
          "分布式锁可以嵌套获取，本地锁不能"
        ],
        "answer": 0,
        "explain": "B 把性能当成定义，忽略了两者的分界在故障模型；C 不成立，本地锁也有带超时的获取方式，差异不在这里；D 也不是本质，可重入与否取决于实现而非是否分布式。A 指出真正区别：跨机器共享状态，因而无法感知持有者进程的存活。",
        "tag": "concept"
      },
      {
        "id": "07-03-06-o2",
        "q": "加锁时把值写成每次随机的凭证，并在释放前比对，主要是为了防止什么？",
        "options": [
          "防止锁的键名被其他业务误用",
          "防止锁过期后新持有者拿到锁时，被旧持有者误删",
          "防止过期时间被存储端改写",
          "防止加锁命令被网络重放"
        ],
        "answer": 1,
        "explain": "A 与键名规范有关，凭证解决不了命名冲突；C 过期时间由存储端管理，客户端凭证不参与；D 重放防护靠幂等键或时间戳，与锁凭证无关。B 才是目的：没有凭证任何客户端都能删掉当前锁，比对凭证后旧持有者只能删自己那把已失效的锁。",
        "tag": "principle"
      },
      {
        "id": "07-03-06-o3",
        "q": "释放锁写成先取值判断是否等于自己的凭证，再单独发送删除命令，风险是什么？",
        "options": [
          "没有风险，判断通过就说明锁还是自己的",
          "只会多一次网络往返，功能完全正确",
          "判断与删除之间存在窗口，锁可能过期并被他人持有，删除命令会删掉别人的锁",
          "删除命令会失败，因为键已经被修改过"
        ],
        "answer": 2,
        "explain": "A 忽略了判断与删除之间的时间差，判断成立不代表删除时仍成立；B 只看到性能代价，没看到正确性被破坏；D 也不对，键存在时删除会成功，只是删错了对象。C 描述的是真实竞态：比对与删除必须原子完成。",
        "tag": "pitfall"
      },
      {
        "id": "07-03-06-o4",
        "q": "下面这段租约锁代码执行后输出什么？\nclass Lease:\n    def __init__(self):\n        self.owner = None\n        self.expire = 0\n\n    def acquire(self, token, ttl, now):\n        if self.owner is None or now >= self.expire:\n            self.owner = token\n            self.expire = now + ttl\n            return True\n        return False\n\n    def release(self, token):\n        if self.owner == token:\n            self.owner = None\n            return True\n        return False\n\n\nlk = Lease()\nprint(lk.acquire('A', 10, 0), lk.acquire('B', 10, 5), lk.acquire('B', 10, 12), lk.release('A'))",
        "options": [
          "True False False True",
          "True True True False",
          "True False True True",
          "True False True False"
        ],
        "answer": 3,
        "explain": "A 以为 12 秒时锁还没到期，但过期时刻是 10；B 忽略了 5 秒时 A 仍持有锁，B 拿不到；C 的最后一项错在 A 已经不是持有者，释放必须返回 False。D 正确：5 秒被拒，12 秒租约已过被 B 抢到，A 的释放因凭证不匹配失败。",
        "tag": "practice"
      },
      {
        "id": "07-03-06-o5",
        "q": "临界区里可能发生长时间的垃圾回收停顿，业务要求任何情况下都不能有两个持有者同时写。最该怎么做？",
        "options": [
          "把租约时间调到 24 小时，让锁几乎不过期",
          "每次加锁分配单调递增的令牌，写请求带上令牌，由数据层拒绝更旧的令牌",
          "在持有者里起一个线程定时检查锁是否还在",
          "把锁的实现从共享存储换成本地文件锁"
        ],
        "answer": 1,
        "explain": "A 只是延长故障恢复时间，停顿超过租约仍会失效，且崩溃后业务要等一整天；C 的检查本身也会被同一个停顿挂住；D 换掉了共享介质，本地文件锁无法跨机器互斥。B 用单调令牌把判断下沉到数据层，旧持有者的写会被直接拒绝。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "07-03-06-s1",
        "task": "实现带随机凭证与续期的租约锁：加锁用原子条件设置、释放比对凭证，并模拟停顿导致租约过期，验证旧持有者的写入被单调令牌拦下。",
        "scaffold": "import uuid\n\n\nclass LeaseLock:\n    def __init__(self, ttl=30):\n        self.ttl = ttl\n        self.owner = None\n        self.expire_at = 0\n        self.fencing = 0\n\n    def acquire(self, now):\n        # 在这里补全：原子条件设置，并递增单调令牌\n        ...\n\n    def renew(self, token, now):\n        # 在这里补全：只有仍持有且未过期才能续期\n        ...\n\n    def release(self, token):\n        # 在这里补全：比对凭证再释放\n        ...",
        "solution": "import uuid\n\n\nclass LeaseLock:\n    '''单存储实现的租约锁：凭证区分持有者，单调令牌防旧持有者写入。'''\n\n    def __init__(self, ttl=30):\n        self.ttl = ttl\n        self.owner = None\n        self.expire_at = 0\n        self.fencing = 0\n\n    def acquire(self, now):\n        if self.owner is not None and now \u003c self.expire_at:\n            return None\n        self.owner = uuid.uuid4().hex\n        self.expire_at = now + self.ttl\n        self.fencing += 1\n        return self.owner\n\n    def renew(self, token, now):\n        if self.owner != token or now >= self.expire_at:\n            return False\n        self.expire_at = now + self.ttl\n        return True\n\n    def release(self, token):\n        if self.owner != token:\n            return False\n        self.owner = None\n        return True\n\n\nclass Store:\n    '''下游数据层，按单调令牌拒绝更旧的持有者写入。'''\n\n    def __init__(self):\n        self.max_fencing = 0\n        self.rows = []\n\n    def write(self, fencing, value):\n        if fencing \u003c self.max_fencing:\n            return False\n        self.max_fencing = fencing\n        self.rows.append(value)\n        return True\n\n\nif __name__ == '__main__':\n    lock = LeaseLock(ttl=10)\n    store = Store()\n\n    token_a = lock.acquire(now=0)\n    assert token_a is not None\n    fence_a = lock.fencing\n\n    assert lock.acquire(now=5) is None, '租约未到期时不得抢锁'\n    assert lock.renew(token_a, now=5) is True\n    assert lock.renew(token_a, now=20) is False, '过期后不得续期'\n\n    token_b = lock.acquire(now=16)\n    assert token_b is not None and token_b != token_a\n    fence_b = lock.fencing\n    assert fence_b == fence_a + 1\n\n    assert lock.release(token_a) is False, '旧持有者不得释放他人的锁'\n\n    assert store.write(fence_b, 'fresh') is True\n    assert store.write(fence_a, 'stale') is False, '旧令牌的写入必须被拒绝'\n    assert store.rows == ['fresh'], store.rows\n    print('ok', fence_a, fence_b, store.rows)",
        "checks": [
          "能否在租约未到期时拒绝第二个加锁请求",
          "能否让每次成功加锁都拿到互不相同的随机凭证与递增令牌",
          "能否在锁已过期易主后，让旧持有者的释放返回 False",
          "能否让数据层拒绝旧令牌的写入而接受新令牌的写入"
        ],
        "hints": [
          "判断是否过期要和当前时间比较，不要只看持有者是否为空。",
          "令牌的递增发生在成功加锁时，失败不应改动它。",
          "先让新持有者写一次，下游记住最大令牌，再让旧持有者写，才能看出拦截效果。"
        ]
      }
    ]
  },
  "07-04-01": {
    "concept": {
      "oneLine": "一张带行列标签的二维表，算术按标签对齐而不是按位置配对",
      "points": [
        "DataFrame 是一组列加行索引与列索引，取一列得到保留原索引的 Series 且基本不复制数据",
        "两个 Series 做算术先取索引并集再按标签填空，长度相同完全不代表能配对得上",
        "loc 按标签取、iloc 按位置取，混用不会报错而是静默取到别的行，排查成本极高",
        "逐行 iterrows 会把每行装箱成 Series 并做类型提升，热路径上比整列运算慢两个数量级",
        "方法链多数返回新对象，视图还是副本取决于是否触发写入，链式赋值因此常常不落回原表"
      ],
      "terms": [
        {
          "name": "Index",
          "def": "挂在行或列上的不可变标签数组，唯一性与顺序决定对齐和查找行为"
        },
        {
          "name": "索引对齐",
          "def": "二元运算按标签取并集再填值，缺失位置补 NaN 而不是报错"
        },
        {
          "name": "列块",
          "def": "内部把同 dtype 的列放在一起的连续数组，取列便宜取行昂贵的根源"
        },
        {
          "name": "向量化",
          "def": "把整列交给底层数组一次算完，Python 层不参与逐元素循环"
        }
      ]
    },
    "principle": {
      "body": "DataFrame 不是二维数组加一层标签，而是一组列的容器：每列是同一种 dtype 的数组，行索引与列索引是另外两个 Index 对象。内部把同 dtype 的列合并成连续数组块，取一列几乎不复制数据，取一行却要从每个块各抽一个元素再装箱成 Series。这是列操作便宜、行操作昂贵的物理原因。\n\n第二层是索引对齐。两个 Series 相加先取索引并集，再按标签填值，缺的位置补 NaN。长度相同不代表能配上：索引为 a、b、c 与 b、c、d 时只有 b、c 有真实结果。这条规则让不同来源的数据按业务键自动对齐，等于把 join 内建进算术；代价是每次运算都要构造索引映射，纯数值计算因此比 ndarray 慢。索引一旦有重复标签，对齐会退化成笛卡尔积，行数平方级膨胀且不报错。\n\n第三层是求值方式。向量化把整列交给底层数组一次算完；iterrows 把每行装箱成 Series 并做类型提升，整数列配字符串列的行会整体变成 object。行数上万时两种写法差几十倍到上百倍，这是数据通路差异，不是风格问题。\n\n失效边界集中在三处：混合 dtype 的列组会分裂成多个块，object 列退化成 Python 对象数组并失去向量化收益；非唯一索引让对齐结果不再与行数对应；链式索引拿到的是临时副本，赋值不落回原表。可验证的结论有三条：两列直接相加的结果索引是并集而不是原索引；把列换成不同索引后相加，结果长度等于并集大小；对十万行分别做一次逐行累加与一次整列运算，耗时差距会稳定在一个数量级以上。",
      "source": null,
      "pitfalls": [
        "用 for 配 iterrows 逐行累加一列，十几万行要跑好几秒，换成整列运算通常不到十分之一时间",
        "两个 Series 长度一样就直接相加，索引不同时结果多出一堆 NaN，还以为是数据源有空洞",
        "对 df[条件][列] 这样的链式结果赋值，改的是临时副本，原表不动，只在版本较新时给一条告警",
        "索引存在重复标签时 loc 返回的是 Series 而不是标量，后续算术按标签展开成多行"
      ]
    },
    "objective": [
      {
        "id": "07-04-01-o1",
        "q": "与二维 ndarray 相比，DataFrame 在运算语义上最关键的区别是什么？",
        "options": [
          "算术运算先按行列标签对齐再计算，不是按位置逐个配对",
          "它只能容纳数值类型，字符串与时间列必须先转成数字",
          "它把数据按行连续存放，因此按行切片一定比按列快",
          "它的形状在创建时固定，之后不能增删行也不能增删列"
        ],
        "answer": 0,
        "explain": "B 说反了，DataFrame 的常态恰恰是混合类型，字符串、时间、类别都能各占一列；C 与列方向成块存储的事实相反，取列便宜才是它的特征；D 不成立，行列都可以随时增删。A 抓住的是核心差异：结果由标签决定，而不是由书写顺序决定。",
        "tag": "concept"
      },
      {
        "id": "07-04-01-o2",
        "q": "从 DataFrame 里取一列的开销远小于取一行，机制上的原因是什么？",
        "options": [
          "取列时先把整表复制一份再挑出目标列，取行则复用缓存",
          "取行不需要构造索引，取列反而要按标签重建一套索引对象",
          "同类型列在内存里连续成块，取列只包一层视图，取行要从每块各抽一个元素",
          "取列走的是 Python 层循环，取行交给 C 层内核，所以取行更快"
        ],
        "answer": 2,
        "explain": "A 恰好相反，取列通常是零拷贝的视图而不是复制；B 把索引开销说反了，两条路径都要处理索引；D 方向颠倒，向量化的优势正来自避开 Python 层循环。C 点出的是列方向连续存储，这才是取列便宜、取行昂贵的物理原因。",
        "tag": "principle"
      },
      {
        "id": "07-04-01-o3",
        "q": "执行 df[df[\"v\"] > 0][\"v\"] = 0 之后，原表的 v 列会变成什么样？",
        "options": [
          "所有大于 0 的值被改成 0，其余数值保持不变",
          "整列被统一改成 0，因为条件表达式被完全忽略",
          "抛出异常并中止执行，提示不能对布尔索引的结果赋值",
          "原表没有任何变化，改动落在临时副本上，并伴随一条链式赋值告警"
        ],
        "answer": 3,
        "explain": "A 是最常见的误解，两级下标拿到的是副本而不是原表视图；B 也不对，条件没有被忽略，只是作用在副本上；C 高估了严格性，这条语句不中断执行。D 描述的才是真实后果，正确写法是把条件写进一次 loc：df.loc[df[\"v\"] > 0, \"v\"] = 0。",
        "tag": "pitfall"
      },
      {
        "id": "07-04-01-o4",
        "q": "下面代码输出什么？\nleft = pd.Series([1, 2, 3], index=[\"a\", \"b\", \"c\"])\nright = pd.Series([10, 20, 30], index=[\"b\", \"c\", \"d\"])\nprint((left + right).tolist())",
        "options": [
          "[11, 22, 33]",
          "[nan, 12.0, 23.0, nan]",
          "[nan, 12.0, 23.0]",
          "抛出 ValueError，因为两个序列的索引不一致"
        ],
        "answer": 1,
        "explain": "A 是按位置配对的直觉算法，pandas 不做位置配对；C 保住了数值却丢掉了标签并集，索引 a 与 d 两个位置被截断；D 高估了严格性，索引不一致不报错而是自动对齐。B 才对：并集是 a、b、c、d 四个标签，只有 b、c 两侧都有值。",
        "tag": "practice"
      },
      {
        "id": "07-04-01-o5",
        "q": "两列长度相同但索引来自不同数据源，需要按位置逐元素相加，最稳妥的写法是哪一个？",
        "options": [
          "直接写 df[\"x\"] + df[\"y\"]，pandas 会识别长度相同并自动按位置配对",
          "先对两列分别 fillna(0) 再相加，用填充消除对齐产生的空值",
          "取 .to_numpy() 相加，或先把两边索引都重置成相同的 RangeIndex",
          "给 Series 加上 ignore_index=True 参数后直接相加"
        ],
        "answer": 2,
        "explain": "A 是最危险的一种，长度相同也照样按标签取并集并产出 NaN；B 只掩盖了空值，配对规则没变，索引不重合的行仍然算错；D 不存在这个参数，Series 算术不接受 ignore_index。C 把标签语义显式去掉，位置配对的意图写在代码里，不依赖索引巧合。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "07-04-01-s1",
        "task": "写一个对比程序：先验证两个不同索引的 Series 相加会按标签取并集并补 NaN，再对同一份数据分别用 iterrows 与整列运算求和，打印两种写法的耗时并断言数值一致、向量化不慢于逐行。",
        "scaffold": "import time\nimport pandas as pd\n\n\ndef build(rows: int) -> pd.DataFrame:\n    # 构造三列：day、amount、weight\n    pass\n\n\ndef total_by_loop(frame: pd.DataFrame) -> float:\n    pass\n\n\ndef total_by_vector(frame: pd.DataFrame) -> float:\n    pass\n\n\ndef main() -> None:\n    # 先验证索引对齐，再比较两种求和写法\n    pass\n\n\nif __name__ == \"__main__\":\n    main()",
        "solution": "import time\n\nimport pandas as pd\n\n\ndef build(rows: int) -> pd.DataFrame:\n    return pd.DataFrame(\n        {\n            \"day\": range(rows),\n            \"amount\": [index % 97 for index in range(rows)],\n            \"weight\": [1 + index % 7 for index in range(rows)],\n        }\n    )\n\n\ndef total_by_loop(frame: pd.DataFrame) -> float:\n    total = 0.0\n    for _, row in frame.iterrows():\n        total += row[\"amount\"] * row[\"weight\"]\n    return total\n\n\ndef total_by_vector(frame: pd.DataFrame) -> float:\n    return float((frame[\"amount\"] * frame[\"weight\"]).sum())\n\n\ndef main() -> None:\n    left = pd.Series([1, 2, 3], index=[\"a\", \"b\", \"c\"])\n    right = pd.Series([10, 20, 30], index=[\"b\", \"c\", \"d\"])\n    merged = left + right\n    assert merged.index.tolist() == [\"a\", \"b\", \"c\", \"d\"]\n    assert int(merged.isna().sum()) == 2\n    assert merged[\"b\"] == 12 and merged[\"c\"] == 23\n\n    small = pd.DataFrame({\"v\": [10, 20, 30]}, index=[2, 1, 0])\n    assert small.loc[0, \"v\"] == 30\n    assert small.iloc[0, 0] == 10\n\n    frame = build(60_000)\n\n    start = time.perf_counter()\n    loop_total = total_by_loop(frame)\n    loop_seconds = time.perf_counter() - start\n\n    start = time.perf_counter()\n    vector_total = total_by_vector(frame)\n    vector_seconds = time.perf_counter() - start\n\n    assert abs(loop_total - vector_total) \u003c 1e-6\n    assert vector_seconds \u003c loop_seconds\n    ratio = loop_seconds / vector_seconds\n    print(f\"loop={loop_seconds:.4f}s vector={vector_seconds:.4f}s ratio={ratio:.1f}x\")\n    print(\"ok\")\n\n\nif __name__ == \"__main__\":\n    main()",
        "checks": [
          "能否说出相加结果的索引是两侧索引的并集，而不是任一侧的原索引",
          "断言里是否同时验证了数值正确与空值个数，而不是只看总和相等",
          "计时是否只包住两种求和调用本身，没有把构造数据的时间算进去",
          "能否用 loc 与 iloc 在乱序索引的表上取到不同行来解释标签与位置的区别",
          "打印出的耗时比是否支撑「逐行处理慢一个数量级以上」这个判断"
        ],
        "hints": [
          "先用小数据把索引对齐的结果打印出来，看清并集与 NaN 的位置再写断言",
          "向量化版本不要写循环，把两列相乘后一次求和即可",
          "计时前先各跑一次预热，避免首次调用的构建开销混进结果"
        ]
      }
    ]
  },
  "07-04-02": {
    "concept": {
      "oneLine": "按键把行切成若干组，逐组算出结果再按组键拼回一张新表",
      "points": [
        "拆分阶段把分组键因子化成整数码再按码收集行位置，不复制数据也不逐组扫全表",
        "agg 每组产出一个标量，结果行数等于组数；transform 产出与组等长的结果，可直接当新列",
        "apply 把每组当子表交给 Python 函数，形状自由但每组的调用开销都要实付",
        "默认 dropna 为真，键为空的行整组被丢弃，统计口径少一块而结果本身不报错",
        "多列分组会把结果索引升成 MultiIndex，取值与重置索引都要多写一层"
      ],
      "terms": [
        {
          "name": "拆分-应用-合并",
          "def": "按键分组、每组独立计算、再按组键拼回结果的三段执行结构"
        },
        {
          "name": "transform",
          "def": "要求返回与组等长结果的聚合形式，合并后行数与输入完全一致"
        },
        {
          "name": "MultiIndex",
          "def": "多列分组时由多个键拼成的层级索引，取值要先定层级再定标签"
        },
        {
          "name": "observed",
          "def": "类别型键下是否只为真实出现过的组合产出结果，默认会补全类别"
        }
      ]
    },
    "principle": {
      "body": "groupby 走拆分、应用、合并三段。拆分阶段把分组键因子化成整数码，再按码把行号分到各桶，不复制数据只记下标。应用阶段对每个桶取出列块调用聚合函数，合并阶段按组键拼成新的 Series 或 DataFrame，组键成为新索引。\n\n聚合函数决定输出形状。sum、mean、size 这类归约每组只吐一个标量，输出行数等于组数；transform 要求函数返回与组等长的结果，按原行号放回，输出行数与输入完全一致，可以直接当新列；apply 把每组当子表交给任意函数，形状自由，代价是每组一次跨语言调用。三者性能差一个量级：归约走专用内核，apply 走 Python 层。\n\n设计上的取舍藏在默认值里。dropna 默认为真，键为空的行整组被丢弃，统计口径少一块而结果不报错；sort 默认为真，组键会被排序，输出顺序稳定；对类别型键 observed 默认为假，会为所有类别组合产出结果，类别一多行数就膨胀。\n\n失效边界集中在三处：把 agg 结果直接赋给原表新列，会因为右侧结果以组键为索引、行数等于组数而按标签对齐失败，绝大多数行拿到 NaN；在 apply 里返回 DataFrame 会让结果多出一层索引，reset_index 之后列名互相覆盖；高基数键配自定义函数，几十万组各调一次，耗时直接失控。可验证的结论：groupby 后 size 的长度等于唯一键数；transform 的结果长度等于原表行数且每行等于所属组的均值；把 agg 结果赋给原表会产出一片空值，换成 transform 才落得回去。",
      "source": null,
      "pitfalls": [
        "写成 df[\"均值\"] = df.groupby(\"k\")[\"v\"].mean()，按标签对齐后大批行变 NaN，正确做法是 transform",
        "分组键里有缺失值却按默认参数统计，整组被静默丢弃，总量与上游对不上还查不出原因",
        "在 apply 里返回 DataFrame，结果多出一层索引，重置索引后列名互相覆盖",
        "对高基数键做分组再 apply 自定义函数，几十万组各调一次 Python 函数，耗时无法收敛"
      ]
    },
    "objective": [
      {
        "id": "07-04-02-o1",
        "q": "agg、transform、apply 三者在输出形状上最本质的差别是什么？",
        "options": [
          "agg 的输出行数等于输入行数，transform 的输出行数等于组数",
          "agg 每组产出一个标量、行数是组数，transform 产出与组等长的结果、行数与输入相同",
          "三者的输出形状完全一致，差别只体现在执行速度上",
          "apply 只能返回标量，因此在任何场景下都与 agg 等价"
        ],
        "answer": 1,
        "explain": "A 把两者说反了，正好是常见的记错方向；C 忽略了形状差异，速度差只是结果的一部分；D 明显不成立，apply 可以返回子表、序列或标量。B 描述的是可合并性与形状的对应关系：标量归约对应组数，逐行广播对应原行数。",
        "tag": "concept"
      },
      {
        "id": "07-04-02-o2",
        "q": "groupby 在拆分阶段实际执行的操作是哪一项？",
        "options": [
          "把每个组的数据复制成独立 DataFrame 并保存到分组对象里",
          "对分组键排序后用二分查找逐组定位每组的行起止位置",
          "先对所有列求哈希值，再按哈希值把行分摊到不同桶中",
          "把分组键因子化成整数码，再按码收集每一组对应的行位置"
        ],
        "answer": 3,
        "explain": "A 会立刻把内存放大数倍，真实实现只记行号不复制数据；B 是一条可行但并非默认的路径，分组键本身不保证有序；C 描述的是另一种分桶思路，与按键分组无关。D 对应内部的因子化加行号收集，才是真正的拆手机制。",
        "tag": "principle"
      },
      {
        "id": "07-04-02-o3",
        "q": "执行 df[\"m\"] = df.groupby(\"k\")[\"v\"].mean() 之后新列几乎全是 NaN，原因是哪一项？",
        "options": [
          "mean 默认跳过缺失值，导致部分组算不出结果",
          "groupby 默认 dropna 为真，把键为空的那几组整组丢掉了",
          "右侧结果以组键为索引、行数等于组数，赋给原表时按标签对齐，匹配不上的行填 NaN",
          "缺少 transform 包装，pandas 因此拒绝把聚合结果写回原表"
        ],
        "answer": 2,
        "explain": "A 描述的跳过空值确实存在，但只会让个别均值偏大，不会让整片行变空；B 只会丢掉键为空的那几组，解释不了大面积缺失；D 不成立，pandas 不做这种拒绝，赋值语句照常执行。C 才是机制层面的原因：两边索引没有交集，对齐后自然是空值。",
        "tag": "pitfall"
      },
      {
        "id": "07-04-02-o4",
        "q": "下面代码输出什么？\ndf = pd.DataFrame({\"k\": [\"a\", \"a\", \"b\"], \"v\": [1, 3, 10]})\nprint(df.groupby(\"k\")[\"v\"].transform(\"mean\").tolist())",
        "options": [
          "[2.0, 2.0, 10.0]",
          "[2.0, 10.0]",
          "[1.0, 3.0, 10.0]",
          "[7.0, 7.0, 7.0]"
        ],
        "answer": 0,
        "explain": "B 是 agg(\"mean\") 的输出形状，只有两组所以只有两行；C 等于什么都没聚合，原值原样返回；D 把所有行合在一起求均值，忽略了分组。A 才对：transform 把组内均值按原行号广播回去，a 组两行都是 (1+3)/2=2.0，b 组只有一行保持 10.0。",
        "tag": "practice"
      },
      {
        "id": "07-04-02-o5",
        "q": "要给原表每一行追加一列「本行所属组的销量合计」，同时保持行数不变，应选哪个写法？",
        "options": [
          "df.groupby(\"k\")[\"v\"].sum() 之后再 merge 回原表",
          "df.groupby(\"k\")[\"v\"].agg(\"sum\") 直接赋给新列",
          "df.groupby(\"k\")[\"v\"].apply(lambda s: s.sum()) 后直接赋值",
          "df[\"组合计\"] = df.groupby(\"k\")[\"v\"].transform(\"sum\")"
        ],
        "answer": 3,
        "explain": "A 能得到正确数值，但多一次 merge、多付一次索引重建成本；B 与 C 的右侧结果都以组键为索引、行数为组数，赋给原表会按标签对齐产生大片空值，不重置索引就落不回去。D 直接产出与输入等长的结果，一步到位且没有对齐风险。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "07-04-02-s1",
        "task": "构造一张含城市、商品、金额的小表，分别用 agg、transform、apply 三种方式做分组统计，打印每次结果的形状，并断言 agg 的行数等于组数、transform 的行数等于原表行数、把 agg 结果直接赋给原表会产生空值。",
        "scaffold": "import pandas as pd\n\n\ndef build() -> pd.DataFrame:\n    pass\n\n\ndef main() -> None:\n    # 打印三种聚合的形状，并验证直接赋值的对齐陷阱\n    pass\n\n\nif __name__ == \"__main__\":\n    main()",
        "solution": "import pandas as pd\n\n\ndef build() -> pd.DataFrame:\n    return pd.DataFrame(\n        {\n            \"city\": [\"bj\", \"bj\", \"sh\", \"sh\", \"sh\", \"gz\"],\n            \"goods\": [\"a\", \"b\", \"a\", \"c\", \"c\", \"a\"],\n            \"amount\": [10, 20, 30, 40, 50, 60],\n        }\n    )\n\n\ndef main() -> None:\n    frame = build()\n\n    per_city = frame.groupby(\"city\")[\"amount\"].sum()\n    assert len(per_city) == frame[\"city\"].nunique()\n    assert per_city.loc[\"sh\"] == 120\n\n    broadcast = frame.groupby(\"city\")[\"amount\"].transform(\"sum\")\n    assert len(broadcast) == len(frame)\n    assert broadcast.tolist() == [30.0, 30.0, 120.0, 120.0, 120.0, 60.0]\n\n    applied = frame.groupby(\"city\")[\"amount\"].apply(lambda values: values.max())\n    assert len(applied) == len(per_city)\n\n    multi = frame.groupby([\"city\", \"goods\"])[\"amount\"].sum()\n    assert isinstance(multi.index, pd.MultiIndex)\n    assert len(multi) == frame.groupby([\"city\", \"goods\"]).ngroups\n\n    frame[\"city_total\"] = per_city\n    assert int(frame[\"city_total\"].isna().sum()) == len(frame)\n\n    frame[\"city_total_ok\"] = frame.groupby(\"city\")[\"amount\"].transform(\"sum\")\n    assert bool(frame[\"city_total_ok\"].notna().all())\n    assert frame.loc[0, \"city_total_ok\"] == 30.0\n\n    with_missing = pd.DataFrame({\"k\": [\"a\", None, \"a\"], \"v\": [1, 2, 3]})\n    assert len(with_missing.groupby(\"k\")[\"v\"].sum()) == 1\n    assert len(with_missing.groupby(\"k\", dropna=False)[\"v\"].sum()) == 2\n\n    print(per_city.to_dict())\n    print(\"ok\")\n\n\nif __name__ == \"__main__\":\n    main()",
        "checks": [
          "能否用形状而不是数值来区分 agg 与 transform 的语义",
          "断言里是否覆盖了直接赋值产生空值这种真实误写，而不是只测正确写法",
          "是否验证了 dropna 默认值对分组结果行数的影响",
          "apply 与 agg 的结果是否都对照了组数这一基准",
          "打印输出能否让读者一眼看出两种结果的行数差异"
        ],
        "hints": [
          "先打印 groupby 结果的 index 与 len，再决定断言写什么",
          "transform 的结果可以直接与原表比较长度，这是它最本质的特征",
          "类别型键与缺失键的行为不同，用一个含 None 的小表单独验证"
        ]
      }
    ]
  },
  "07-04-03": {
    "concept": {
      "oneLine": "缺失被编码成一个不参与任何比较的浮点哨兵，整列因此被抬高类型",
      "points": [
        "NaN 来自浮点标准里的无效数值，与任何值比较都为假，自比较也返回假",
        "整数数组没有空闲位型表示缺失，含缺失的整数列只能整列转成浮点来腾出位置",
        "Nullable dtype 用独立掩码位记录缺失，取值类型保持不变，缺失标签是单例 pd.NA",
        "pd.NA 参与比较返回的仍是 pd.NA，把它放进条件判断会抛布尔值歧义错误",
        "聚合默认 skipna 跳过缺失，与 NumPy 聚合遇 NaN 直接传播的语义正好相反"
      ],
      "terms": [
        {
          "name": "NaN",
          "def": "浮点标准定义的无效数值，参与任何比较都返回假，因此不能当相等判据"
        },
        {
          "name": "类型提升",
          "def": "为容纳缺失值把整数列升级成浮点列，取值形式与精度随之改变"
        },
        {
          "name": "Nullable dtype",
          "def": "用独立掩码表示缺失、不改变原值类型的列类型，写成 Int64 这类大写名"
        },
        {
          "name": "pd.NA",
          "def": "Nullable 体系里的单例缺失标签，三值逻辑下比较结果是它本身"
        }
      ]
    },
    "principle": {
      "body": "缺失值不是空指针，而是一个浮点值 NaN，来自浮点标准里的无效数值。它同任何值（包括自己）比较都为假，所以判缺失不能写等号，只能用 isna 或 notna，其内部实现的正是自比较。\n\n这带来第二个后果：整列类型被抬高。整数数组里每一种位型都对应一个合法整数，没有空位表示缺失；要把空值塞进整数列，只能把整列转成浮点，借 NaN 这个位型占位。于是编号从 129 变成 129.0，超过 2 的 53 次方后精度也会丢，再做字符串匹配就对不上。\n\n较新的 Nullable dtype（Int64、Float64、boolean、string）换了思路：值数组保持原类型，另配布尔数组标记哪些位置缺失，缺失标签用单例 pd.NA。这解决了类型污染，但引入三值逻辑：pd.NA 参与比较返回的仍是 pd.NA 而不是假，当布尔掩码用会直接抛类型错误。\n\n还有一层默认语义的分歧。pandas 的聚合默认跳过缺失，全缺失列求和得 0；NumPy 的求和遇到 NaN 会传播成 NaN。同一个数组在两种调用下结论不同，统计口径必须在代码里写清楚。\n\n失效边界集中在三处：混用 pd.NA 与 NaN 会让比较结果既不是真也不是假；object 列里 None 与 NaN 并存，判空要一次覆盖两种；把缺失整数列当键去拼接字符串，形式变化导致匹配全部落空。可验证的结论：含 None 的整数列 dtype 变成 float64；指定 dtype 为 Int64 后取值仍是整数且缺失为 pd.NA；NaN 等于自身为假而 isna 为真；对含 pd.NA 的掩码直接取 any 会抛类型错误。",
      "source": null,
      "pitfalls": [
        "用 df[df[\"v\"] == None] 或与 NaN 比较来过滤空值，条件恒为假，一行都筛不出来",
        "让含缺失的整数编号列自动升成浮点，再拿去做字符串拼接或字典键，全部匹配不上",
        "把含 pd.NA 的列直接塞进 if 或 any，抛布尔值歧义错误，报错还指不到具体列",
        "以为求和会把缺失算成 NaN，实际被跳过，全缺失列算出 0 把平均值拉低"
      ]
    },
    "objective": [
      {
        "id": "07-04-03-o1",
        "q": "在默认的 float64 列里判断某个值是否为缺失，可靠的做法是哪一项？",
        "options": [
          "写 value == float(\"nan\") 判断，结果为真即视为缺失",
          "写 value is float(\"nan\") 判断，比较两者的对象身份",
          "用 pd.isna(value)，因为 NaN 与任何值比较都为假，等号判断恒不成立",
          "只有 value != value 可靠，is 与 isna 都属于非官方用法"
        ],
        "answer": 2,
        "explain": "A 恒为假，NaN 与自身比较也是假，这条判断永远筛不出东西；B 更不可靠，只有恰好取到同一个实例时才为真，由运算产生的 NaN 立刻失效；D 语义上半对，但它漏掉了 None 与 pd.NA 这两种缺失。C 的 isna 一次覆盖全部缺失形式，才是官方判据。",
        "tag": "concept"
      },
      {
        "id": "07-04-03-o2",
        "q": "原本全是整数的列加入一个缺失值后 dtype 变成 float64，根本原因是什么？",
        "options": [
          "整数位型没有空缺编码，只能整列转成浮点，借 NaN 这个特定位型标记缺失",
          "pandas 内部所有数值列默认都按浮点存储，整数类型只是显示别名",
          "缺失值本身是浮点类型，pandas 按整列最宽的类型统一提升",
          "浮点运算比整数运算快，pandas 主动换类型以提升计算性能"
        ],
        "answer": 0,
        "explain": "B 与事实相反，int64 是真实存在的独立存储类型，不含缺失时不会变成浮点；C 描述的只是「类型提升」这个现象，没有回答为什么非浮点不可；D 不成立，整数运算并不比浮点慢。A 指出的是表示层的限制：整数没有留给缺失的编码位。",
        "tag": "principle"
      },
      {
        "id": "07-04-03-o3",
        "q": "用 dtype=\"Int64\" 建列后执行 bool(column.any())，其中含一个 pd.NA，会出现什么后果？",
        "options": [
          "pd.NA 被当成假，条件按假处理，逻辑悄悄走错分支",
          "抛出 TypeError 并提示布尔值有歧义，因为 pd.NA 的真值无法确定",
          "pd.NA 被当成真，条件成立但结果不可靠",
          "自动调用 fillna(False)，行为与普通布尔列完全一致"
        ],
        "answer": 1,
        "explain": "A 与 C 都假设了某种固定的真值映射，而 pandas 明确拒绝在这两种解释里二选一；D 也不对，pandas 不会替你猜默认值。B 才是实际行为：三值逻辑下 NA 的真值未知，必须先 fillna 或先 isna 消歧，才能进入布尔上下文。",
        "tag": "pitfall"
      },
      {
        "id": "07-04-03-o4",
        "q": "下面代码输出什么？\ns = pd.Series([1, None, 3])\nprint(s.dtype, s.sum())",
        "options": [
          "int64 4",
          "object 4",
          "float64 nan",
          "float64 4.0"
        ],
        "answer": 3,
        "explain": "A 忽略了 None 的存在，整数列一旦含缺失就保不住 int64；B 也不对，None 在数值列里会转成 NaN 走浮点通道，列不会变成 object；C 把聚合语义记成了 NumPy 的传播规则。D 才正确：列被提升为 float64，求和默认跳过缺失，结果 1+3=4.0。",
        "tag": "practice"
      },
      {
        "id": "07-04-03-o5",
        "q": "有一列是订单编号，全是整数但允许为空，下游要按字符串匹配，最合适的列类型是哪一个？",
        "options": [
          "dtype=\"Int64\" 的 Nullable 整型，缺失保留为 pd.NA 且取值仍是整数",
          "默认推断出的 float64，缺失用 NaN 表示，匹配前再转回字符串",
          "dtype=object，混存整数与 None，让解释器自己决定比较规则",
          "dtype=\"category\"，把编号当类别枚举以节省内存"
        ],
        "answer": 0,
        "explain": "B 会让编号变成 129.0 这种形式，转字符串时多出小数点，匹配全部落空；C 把类型自由交给解释器，比较与排序都容易出意外；D 适合低基数的重复取值，订单编号基数接近行数，类别化反而更慢也更占内存。A 既保住整数语义，又能表达缺失。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "07-04-03-s1",
        "task": "写一组断言验证缺失值的三条性质：含 None 的整数列被提升为 float64；NaN 与自身比较为假而 isna 为真；Nullable 列在缺失时仍保持整数类型，并演示直接把 pd.NA 放进布尔上下文会抛错。",
        "scaffold": "import pandas as pd\n\n\ndef main() -> None:\n    # 分别验证浮点缺失、Nullable 缺失与布尔歧义\n    pass\n\n\nif __name__ == \"__main__\":\n    main()",
        "solution": "import pandas as pd\n\n\ndef main() -> None:\n    plain = pd.Series([1, None, 3])\n    assert str(plain.dtype) == \"float64\"\n    assert int(plain.isna().sum()) == 1\n    assert plain.sum() == 4.0\n\n    missing = float(\"nan\")\n    assert not (missing == missing)\n    assert pd.isna(missing)\n\n    typed = pd.Series([1, pd.NA, 3], dtype=\"Int64\")\n    assert str(typed.dtype) == \"Int64\"\n    assert int(typed.notna().sum()) == 2\n    assert int(typed.dropna().iloc[0]) == 1\n\n    flag = typed > 1\n    assert str(flag.dtype) == \"boolean\"\n    assert int(flag.isna().sum()) == 1\n    assert int(flag.fillna(False).sum()) == 1\n\n    try:\n        bool(pd.NA)\n    except TypeError as error:\n        print(\"捕获:\", error)\n    else:\n        raise AssertionError(\"pd.NA 进入布尔上下文应当抛 TypeError\")\n\n    frame = pd.DataFrame({\"code\": [101, None, 103]})\n    assert str(frame[\"code\"].dtype) == \"float64\"\n    as_text = frame[\"code\"].astype(\"Int64\").astype(\"string\")\n    assert as_text.fillna(\"\u003cNA>\").tolist() == [\"101\", \"\u003cNA>\", \"103\"]\n    assert int(frame[\"code\"].isna().sum()) == 1\n\n    print(\"ok\")\n\n\nif __name__ == \"__main__\":\n    main()",
        "checks": [
          "是否验证了 dtype 从整型变成 float64 这一可观测后果，而不是只断言数值",
          "是否用 isna 而不是等号来判断缺失，并能解释等号为什么失效",
          "Nullable 列的缺失是否显式写成 pd.NA，而不是混用 NaN",
          "布尔歧义是否用 try 捕获并核对异常类型，而不是靠肉眼确认",
          "转字符串的路径是否保住了整数语义，避免出现小数点"
        ],
        "hints": [
          "先打印 dtype 与 isna 的计数，再写断言，避免凭印象",
          "pd.NA 的真值不是假，试着直接把它放进布尔上下文看看抛什么",
          "浮点缺失转 Int64 需要显式 astype，这一步本身就是教学点"
        ]
      }
    ]
  },
  "07-04-04": {
    "concept": {
      "oneLine": "同一张表的两套落盘约定：一套通用文本，一套按列压缩的二进制",
      "points": [
        "CSV 是行式纯文本，任何工具都能读，代价是解析时逐字段做类型推断与字符转换",
        "Parquet 按列存放并为每列单独选编码与压缩，读取时能只解码真正用到的列",
        "Parquet 把 schema 写进文件，读回来类型稳定，不必靠样本行猜测",
        "频繁小批量改写更适合 CSV 或数据库，Parquet 适合一次写入、多次整体分析",
        "读大 CSV 要显式给 dtype 与 usecols，既省推断时间也避免推断错类型"
      ],
      "terms": [
        {
          "name": "列存",
          "def": "把同一列的值连续存放，使单列扫描与压缩更省 IO 与解码量"
        },
        {
          "name": "投影裁剪",
          "def": "只读取查询涉及的列，未涉及的列既不解压也不解码"
        },
        {
          "name": "类型推断",
          "def": "解析文本时依据样本行猜列类型，猜错就整列退化或需重解析"
        },
        {
          "name": "row group",
          "def": "Parquet 内部按行切出的块，每块带独立统计信息以便跳过不相关数据"
        }
      ]
    },
    "principle": {
      "body": "CSV 是行式纯文本：一行一条记录，字段用分隔符隔开，所有值都是字符。解析器要按分隔符切分、去掉引号、再把字符串转成数字或时间，最后复制进列数组。类型不是文件里写明的，而是读前若干行样本猜出来的，猜错就整列退化成对象数组。这条路径的成本主要是文本解析与类型转换，与行数、列数都成正比。\n\nParquet 是列式二进制：先把每列的值连续放好，再对每列单独选编码与压缩算法，在文件尾部写 schema 与每个数据块的统计信息。列式布局带来两点收益：只读需要的列时，其余列既不解压也不解码，IO 与解码量按列裁剪；同一列类型一致、局部性强，压缩比通常显著高于逐行文本。schema 显式存储，读回来类型稳定。\n\n代价在写入与更新。Parquet 文件写完才落元数据，追加一小批数据往往要重写整个文件；行级随机读取要把整列解出来再取一个值，比不上行存。它适合一次写入、多次整体分析的场景，不适合频繁小改。CSV 相反，追加一行就是追加一行文本，任何工具都能打开，但每次读都要重新解析。\n\n失效边界集中在类型与规模两处。CSV 里空字符串与缺失值、千分位分隔符、混合时区的时间戳都会让推断走偏；几百 MB 的 CSV 全量读入时，解析中间态与字符串驻留让内存峰值达到文件体积数倍。给读函数显式写 dtype 与 usecols，既省掉推断，也把内存压到接近列宽之和。\n\n可验证的结论：同一份数据分别写 CSV 与 Parquet，后者体积通常小到前者的三分之一以下；只读一列时 Parquet 的耗时明显低于读全表；不声明 dtype 读含空值的编号列，类型会随版本漂移，声明为 string 之后稳定。",
      "source": null,
      "pitfalls": [
        "读大 CSV 不给 dtype 与 usecols，几亿行时内存峰值数倍于文件体积，进程被系统杀掉",
        "把 Parquet 当成可随手追加的日志文件，每批都重写整表，写入量放大到不可接受",
        "用 CSV 往返存高精度浮点，文本截断后与原值不相等，比对时出现微小偏差",
        "用 CSV 存带时区的时间戳，读回后时区信息丢失，跨时区对齐全错位"
      ]
    },
    "objective": [
      {
        "id": "07-04-04-o1",
        "q": "Parquet 在分析型读取上明显快于 CSV，最根本的原因是哪一项？",
        "options": [
          "它把数字编码成更短的文本，文件小所以读得快",
          "它只支持数值列，省掉了字符串解析这一大块开销",
          "它把整表映射进内存，读取时完全不需要解析与解码",
          "它按列连续存放并显式记录 schema，可按列裁剪 IO 与解码量"
        ],
        "answer": 3,
        "explain": "A 说反了，Parquet 是二进制编码而不是更短的文本，体积优势来自编码加压缩；B 不成立，它支持字符串、时间与嵌套结构；C 与事实不符，数据仍需按需读取并解码，只是按列进行。D 才是根本机制：列存让未用到的列完全不必碰。",
        "tag": "concept"
      },
      {
        "id": "07-04-04-o2",
        "q": "只读一列时 Parquet 的耗时明显低于读全表，机制上省掉的主要是什么？",
        "options": [
          "省掉了文件打开与尾部元数据解析，这部分开销随列数线性增长",
          "省掉了其余列的读取、解压与解码，IO 与 CPU 都按列裁剪",
          "省掉了内存分配，结果直接驻留磁盘而不进入内存",
          "省掉了类型推断，因为 Parquet 会为每列预先算好运行期类型"
        ],
        "answer": 1,
        "explain": "A 高估了元数据成本，打开文件与读 schema 是固定开销；C 不成立，结果仍然要物化到内存里；D 把 schema 的作用说成了省 CPU 的主体，真正的节省在读与解码的数据量上。B 描述的是投影裁剪：列存让每列独立成段，未选中的列不解压不解码。",
        "tag": "principle"
      },
      {
        "id": "07-04-04-o3",
        "q": "对一份 3 GB 的 CSV 直接调用读取函数且不传任何参数，最可能出现什么后果？",
        "options": [
          "解析中间态与字符串驻留让内存峰值达到文件体积数倍，进程可能被系统杀掉",
          "框架会自动分块读取，内存占用与文件大小基本无关",
          "读取会失败并提示文件过大，要求显式指定分块参数",
          "所有列被推断成对象类型，内存占用反而比声明类型时更低"
        ],
        "answer": 0,
        "explain": "B 不成立，默认调用一次性返回整表，分块必须显式传 chunksize；C 也不对，框架不会因为文件大就拒绝读取，它只会把内存吃满；D 混淆了类型与内存，对象列是对象加指针，占用明显更高。A 是真实后果：解析缓冲与推断过程会叠加占用。",
        "tag": "pitfall"
      },
      {
        "id": "07-04-04-o4",
        "q": "下面代码执行后输出什么？\nframe = pd.read_csv(\"orders.csv\", usecols=[\"id\", \"amount\"], dtype={\"id\": \"string\"})\nprint(frame.columns.tolist(), frame[\"id\"].dtype)",
        "options": [
          "['id'] string，因为 usecols 只保留在 dtype 里声明过的列",
          "['id', 'amount'] object，dtype 参数只影响读取速度不影响类型",
          "['id', 'amount'] string，usecols 决定列集合，dtype 只改 id 的类型",
          "抛出 ValueError，因为 usecols 与 dtype 的键集合不一致"
        ],
        "answer": 2,
        "explain": "A 误以为 usecols 会与 dtype 的键求交集，两个参数其实各自独立生效；B 把 dtype 当成性能开关，它的作用正是把列类型固定为 string；D 也不成立，两个参数不要求键集合相同。C 才对：列集合由 usecols 决定，dtype 只覆盖声明过的那几列。",
        "tag": "practice"
      },
      {
        "id": "07-04-04-o5",
        "q": "每天要对一份两亿行的明细做只含三列的聚合分析，数据一天内会被反复查询，存储格式应选哪一个？",
        "options": [
          "CSV 加 gzip 压缩，通用性最好，任何工具都能直接打开",
          "Parquet 按天分区落盘，查询时只读需要的列",
          "pickle 序列化整张表，读回速度最快且不需要解析",
          "把明细拆成每天上万个小的 CSV 文件，按目录并行读取"
        ],
        "answer": 1,
        "explain": "A 的 gzip 只省磁盘，读的时候仍要解压并逐字段解析全部文本；C 的 pickle 绑定解释器与库版本，跨版本读不回来，其他工具也无法直接查询；D 把小文件数量推到极端，元数据与打开开销反而占主导。B 的列存加分区让反复查询只碰必要的列与必要的分区。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "07-04-04-s1",
        "task": "生成一张八万行的订单表，分别验证四件事：不声明 dtype 时编号列的类型随版本漂移；声明 usecols 与 dtype 后列集合与类型都受控；全量读 CSV 的耗时；分块读取的块行数边界（最后一块不足块大小）。",
        "scaffold": "import time\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nimport pandas as pd\n\n\ndef build(rows: int) -> pd.DataFrame:\n    pass\n\n\ndef main() -> None:\n    # 写 CSV，做读取实验，核对分块边界\n    pass\n\n\nif __name__ == \"__main__\":\n    main()",
        "solution": "import time\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nimport pandas as pd\n\n\ndef build(rows: int) -> pd.DataFrame:\n    return pd.DataFrame(\n        {\n            \"order_id\": [f\"o{index:06d}\" for index in range(rows)],\n            \"city\": [f\"c{index % 20}\" for index in range(rows)],\n            \"amount\": [float(index % 500) for index in range(rows)],\n        }\n    )\n\n\ndef main() -> None:\n    frame = build(80_000)\n\n    with TemporaryDirectory() as workdir:\n        root = Path(workdir)\n        csv_path = root / \"orders.csv\"\n        frame.to_csv(csv_path, index=False)\n\n        plain = pd.read_csv(csv_path)\n        print(\"未声明时编号列类型:\", plain[\"order_id\"].dtype)\n\n        typed = pd.read_csv(\n            csv_path,\n            usecols=[\"order_id\", \"amount\"],\n            dtype={\"order_id\": \"string\"},\n        )\n        assert list(typed.columns) == [\"order_id\", \"amount\"]\n        assert str(typed[\"order_id\"].dtype) == \"string\"\n        assert len(typed) == len(frame)\n\n        start = time.perf_counter()\n        pd.read_csv(csv_path)\n        csv_seconds = time.perf_counter() - start\n        size_mib = csv_path.stat().st_size / 1024 / 1024\n        print(f\"全量解析 {csv_seconds:.4f}s，文件 {size_mib:.1f} MiB\")\n\n        sizes = [len(chunk) for chunk in pd.read_csv(csv_path, chunksize=30_000)]\n        assert sizes == [30_000, 30_000, 20_000]\n        assert sum(sizes) == len(frame)\n\n        try:\n            import pyarrow  # noqa: F401\n        except ImportError:\n            print(\"未安装 pyarrow，跳过 Parquet 对比\")\n        else:\n            parquet_path = root / \"orders.parquet\"\n            frame.to_parquet(parquet_path, index=False)\n            start = time.perf_counter()\n            one_column = pd.read_parquet(parquet_path, columns=[\"amount\"])\n            parquet_seconds = time.perf_counter() - start\n            assert list(one_column.columns) == [\"amount\"]\n            assert len(one_column) == len(frame)\n            assert parquet_seconds \u003c csv_seconds\n            print(f\"单列读取 {parquet_seconds:.4f}s，文件 {parquet_path.stat().st_size / 1024 / 1024:.1f} MiB\")\n\n    print(\"ok\")\n\n\nif __name__ == \"__main__\":\n    main()",
        "checks": [
          "是否把列集合的断言与类型的断言分开写，分别对应 usecols 与 dtype",
          "分块结果的列表是否核对了最后一块不足块大小这一边界",
          "计时是否只包住一次读取调用，没有把写文件的时间算进去",
          "能否解释不声明 dtype 时类型为什么会随版本漂移",
          "未安装 Parquet 依赖时程序是否给出可操作提示而不是直接崩掉"
        ],
        "hints": [
          "先把文件写到临时目录，读完再看文件大小，别用固定路径",
          "分块读取返回的是迭代器，用列表推导取每块行数最直观",
          "Parquet 依赖是可选安装，用导入探测把这段实验做成可跳过的"
        ]
      }
    ]
  },
  "07-04-05": {
    "concept": {
      "oneLine": "把时间戳当坐标轴，用频率定义分箱边界，聚合才有确定的含义",
      "points": [
        "时间索引底层是一列整数时间戳，时区只是附着在索引上的显示与偏移设置",
        "localize 给不带时区的墙上时间贴标签，convert 在已有时间轴上换表示，两者不可互换",
        "重采样按频率切出左闭右开的箱，箱里没有数据也产出一行空值而不是跳过",
        "滚动窗口给整数是行数、给时间字符串是时长，数据有缺日时两者结果不同",
        "时间索引必须单调递增，乱序时滚动与部分切片直接抛错而不是给出看似合理的结果"
      ],
      "terms": [
        {
          "name": "freq",
          "def": "重采样与日期生成使用的频率规则，决定分箱宽度与边界对齐方式"
        },
        {
          "name": "localize",
          "def": "为一个不带时区的时间轴指定时区，是贴标签并重算偏移"
        },
        {
          "name": "convert",
          "def": "在同一批时刻上切换表示时区，底层时间戳不变，墙上时间平移"
        },
        {
          "name": "滚动窗口",
          "def": "以当前行为终点、向前取固定行数或固定时长的计算方式"
        }
      ]
    },
    "principle": {
      "body": "时间索引在内存里就是一列 64 位整数，单位是纳秒的时间戳，索引对象只是给这列整数配了时区与频率元数据的包装。理解这一点，时区相关的行为就都能推出来：换时区表示时，底层整数完全不变，只有显示与偏移改变；给不带时区的墙上时间贴标签时，底层整数要按该时区的偏移重新算一遍。两者不可互换，对已带时区的轴再贴标签会直接报错。\n\n重采样的机制是按频率切箱。按日重采样把所有时间戳按自然日边界分组，边界由频率规则与起点对齐方式决定，区间默认左闭右开，标签默认取左端。每组内部再执行聚合，于是结果行数等于覆盖到的箱数，而不是原数据行数；某个箱里没有数据时会产出一行空值而不是跳过，这个特性让「补齐空缺时段」成为默认行为，也让结果长度依赖时间跨度而非样本量。\n\n滚动窗口是另一套语义。给整数时窗口长度是行数，取当前行与前若干行；给时间字符串时窗口是时长，取时间上落在该跨度内的所有行。数据每天恰好一行时两者结果一致，一旦有缺日，同一个数字覆盖的实际日期范围就不同了，这是跨数据集复用参数时最容易出错的地方。滚动计算还要求索引单调递增，乱序索引会直接抛错，而不是给出一个看起来合理的数。\n\n失效边界主要在夏令时与不齐采样。切换夏令时的当天只有 23 或 25 小时，按日重采样得到的「日」并不等长；贴标签遇到跳变区间里不存在的本地时间默认报错，遇到重复时间需要显式指定取哪一个。不齐采样做按日重采样，结果里会混入空箱，直接画图会出现断点。\n\n可验证的结论：换时区前后底层时间戳逐一相等；六小时一条共四条的数据做十二小时重采样只得到两行而不是四行；把行窗口与时间窗口用在缺日数据上，靠后的位置会给出不同的均值。",
      "source": null,
      "pitfalls": [
        "对已经带时区的索引再调贴标签，抛错或把偏移叠错，整条时间线平移几个小时",
        "存储层去掉时区只留墙上时间，跨时区合并时两边差好几个小时，误判成数据缺失",
        "把行窗口当时间窗口用，数据有缺日时窗口覆盖的实际天数远大于参数给的数字",
        "重采样前不排序不去重索引，乱序数据被算进同一个箱，结果无法复现"
      ]
    },
    "objective": [
      {
        "id": "07-04-05-o1",
        "q": "给时间轴贴时区与换时区表示这两件事，下列哪一项描述准确？",
        "options": [
          "两者等价，只是新旧版本里留下来的两种写法",
          "贴标签是把不带时区的墙上时间指定为某时区，换表示是在带时区的时间轴上改显示",
          "换表示会改变底层时间戳，贴标签只改显示，方向与常见理解相反",
          "贴标签用于日期，换表示用于时间戳，区别只在于作用对象不同"
        ],
        "answer": 1,
        "explain": "A 抹掉了语义差别，两者互不替代；C 把事实说反了，改底层时间戳的是贴标签而不是换表示；D 也不对，区别在有无时区，而不在日期与时间戳。B 是准确对照：一个重算偏移，一个保持时刻不变只换显示。",
        "tag": "concept"
      },
      {
        "id": "07-04-05-o2",
        "q": "一个十三天的区间里只有十天有数据，对它按日重采样求和，结果行数是多少？",
        "options": [
          "10 行，只有存在数据的日期才产出结果",
          "13 行，缺失的日期一律按 0 填充",
          "13 行，重采样按时间跨度切箱，空箱产出空值行",
          "行数等于原数据行数，重采样不改变行数"
        ],
        "answer": 2,
        "explain": "A 描述的是按已有日期分组的行为，那是普通分组而不是重采样；B 猜对了行数却猜错了填充规则，空箱填的是空值不是 0；D 混淆了重采样与逐行变换。C 才完整：箱由时间跨度决定，十三天十三箱，没有数据的箱产出空值。",
        "tag": "principle"
      },
      {
        "id": "07-04-05-o3",
        "q": "数据每天一行但有缺日，分别用行窗口与时间窗口算七日平均，差别体现在哪里？",
        "options": [
          "两者结果相同，整数与字符串参数只是写法不同",
          "行窗口按时间取七天，时间窗口按行取七行，方向正好相反",
          "时间窗口会在缺日处自动插值，行窗口不会",
          "行窗口固定取前七行、可能跨越十几天，时间窗口只取时间上七天内的行"
        ],
        "answer": 3,
        "explain": "A 直接抹掉了差异，参数类型不同语义就不同；B 把两者说反了，整数参数数的是行数；C 也不对，滚动窗口不做插值，缺日就是不参与计算。D 才对：行窗口长度是固定行数，时间窗口长度是固定时长，缺日越多两者覆盖范围差得越远。",
        "tag": "pitfall"
      },
      {
        "id": "07-04-05-o4",
        "q": "下面代码输出什么？\nidx = pd.date_range(\"2024-01-01\", periods=4, freq=\"6h\")\ns = pd.Series([1, 2, 3, 4], index=idx)\nprint(s.resample(\"12h\").sum().tolist())",
        "options": [
          "[3, 7]",
          "[3, 3, 7, 0]",
          "[1, 2, 3, 4]",
          "[6, 14]"
        ],
        "answer": 0,
        "explain": "B 以为每个原时间戳各占一箱，那是重采样频率与原频率相同时才有的结果；C 等于没做聚合，求和被忽略；D 把每个箱的结果又翻了一倍，没有依据。A 才对：十二小时箱从零点起算，前两点落在第一箱得 3，后两点落在第二箱得 7。",
        "tag": "practice"
      },
      {
        "id": "07-04-05-o5",
        "q": "用户分布在北京、纽约、伦敦三地，都要按各自当地自然日统计订单量，最稳妥的方案是哪一个？",
        "options": [
          "存本地时间并去掉时区，在数据库里按日期字段直接分组",
          "统一存 UTC，展示时把统计结果整表加上八小时偏移",
          "统一存带时区的 UTC 时间戳，查询时先换到目标时区再按日重采样",
          "为每个地区单独建一套表，各自存当地墙上时间"
        ],
        "answer": 2,
        "explain": "A 丢掉时区后无法还原真实时刻，跨区合并必然错位；B 只在单一时区成立，三个地区偏移不同，一刀切必然算错；D 让同一份事实存三份，口径漂移且难以合并。C 先把时刻换到目标时区再切日箱，切出来的边界才是当地自然日。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "07-04-05-s1",
        "task": "写一组断言验证四件事：换时区前后底层时间戳逐一相等；给不带时区的索引贴标签会让底层时刻平移；十二小时重采样把四条六小时数据压成两行；行窗口与时间窗口在缺日数据上给出不同结果。",
        "scaffold": "import pandas as pd\n\n\ndef main() -> None:\n    # 依次验证换时区、贴时区、重采样与两种滚动窗口\n    pass\n\n\nif __name__ == \"__main__\":\n    main()",
        "solution": "import pandas as pd\n\n\ndef main() -> None:\n    index = pd.date_range(\"2024-01-01\", periods=4, freq=\"6h\")\n    series = pd.Series([1, 2, 3, 4], index=index)\n    half_day = series.resample(\"12h\").sum()\n    assert half_day.tolist() == [3, 7]\n    assert len(half_day) == 2\n\n    utc = pd.Series([1, 2, 3], index=pd.date_range(\"2024-01-01\", periods=3, freq=\"D\", tz=\"UTC\"))\n    shanghai = utc.tz_convert(\"Asia/Shanghai\")\n    assert bool((shanghai.to_numpy() == utc.to_numpy()).all())\n    assert shanghai.index[0].hour == 8\n\n    naive = pd.Series(range(3), index=pd.date_range(\"2024-01-01\", periods=3, freq=\"D\"))\n    located = naive.tz_localize(\"Asia/Shanghai\")\n    assert located.index[0].hour == 0\n    assert located.tz_convert(\"UTC\").index[0].hour == 16\n    assert located.tz_convert(\"UTC\").index[0].day == 31\n\n    gaps = pd.Series(\n        [1.0, 2.0, 3.0],\n        index=pd.to_datetime([\"2024-01-01\", \"2024-01-02\", \"2024-01-10\"]),\n    )\n    by_rows = gaps.rolling(2).mean()\n    by_time = gaps.rolling(\"2D\").mean()\n    assert int(by_rows.notna().sum()) == 2\n    assert int(by_time.notna().sum()) == 3\n    assert by_rows.iloc[2] == 2.5\n    assert by_time.iloc[2] == 3.0\n\n    print(half_day.to_dict())\n    print(\"ok\")\n\n\nif __name__ == \"__main__\":\n    main()",
        "checks": [
          "是否用底层时间戳相等来证明换时区不改变时刻，而不是只看显示字符串",
          "贴标签前后的小时数是否被显式对比，体现出偏移重算的后果",
          "重采样的断言是否同时核对了数值与行数，避免只看和",
          "两种滚动窗口是否在缺日数据上对比，而不是用等间隔数据糊过去",
          "能否解释为什么时间窗口的缺失位不是空值"
        ],
        "hints": [
          "先打印底层数组与索引的显示，再判断这两件事各自变了什么",
          "重采样的箱边界从当天零点开始，按这个规则手算一遍再写断言",
          "滚动窗口的默认最小观测数在行窗口与时间窗口下不同，先打印结果再定断言"
        ]
      }
    ]
  },
  "07-04-06": {
    "concept": {
      "oneLine": "按数据量与内存的比值选层级：分块读、换引擎、还是切分布式",
      "points": [
        "分块读取把解析变成迭代，内存只与块大小相关，适合可累加的统计量",
        "Polars 这类列存引擎靠惰性查询，把过滤与列裁剪下推到扫描阶段，单机多核跑满",
        "Dask 这类框架把表切成分区并调度任务图，能跨机器，但搬运与调度都有实打实成本",
        "需要全表排序、跨块去重、精确分位数时，流式分块给不出正确结果",
        "选型看数据量与内存的倍数关系，不是看工具新旧，两倍以内换引擎通常就够"
      ],
      "terms": [
        {
          "name": "分块迭代",
          "def": "把文件按固定行数切片逐个解析，让内存占用与文件总大小解耦"
        },
        {
          "name": "惰性查询",
          "def": "先记逻辑计划，收集时才优化并执行，从而下推过滤与列裁剪"
        },
        {
          "name": "分区",
          "def": "分布式框架把大表切成的小表，是调度与并行计算的最小单位"
        },
        {
          "name": "下推",
          "def": "把过滤与列选择提前到扫描层，减少读入与解码的数据量"
        }
      ]
    },
    "principle": {
      "body": "三种方案对应三个量级，机制完全不同。分块读取把一次性解析改造成迭代器：每次只解析固定行数，产出一张表，内存由块大小决定，与文件总大小无关。它只解决「读不进来」的问题，计算仍由使用者逐块累加，而且只有可结合的运算才能在块上合并；需要全局排序、跨块去重、精确分位数的任务，分块给出的结果不正确，这比性能更致命。\n\n换引擎换的是执行层。列式内存格式配惰性接口，先记录逻辑计划，收集时才做优化：过滤条件下推到扫描层，投影裁剪只读用到的列，两者叠加后需要解码的数据量常降到原表很小一部分。流式执行让单机可处理超过内存的数据，用户不必自己写累加逻辑。\n\n切分布式换的是计算边界。把大表切成分区，每个分区是一张普通表，用任务图调度，因此能跨机器。代价真实存在：分区数太多时调度开销超过计算；按键分组与连接要跨分区搬数据，网络与磁盘都可能成为瓶颈；接口覆盖不完整，不支持的算子只能按分区手写。\n\n选择依据是数据量与内存的比值。数据能放进内存，单机全量计算最省心；数据是内存的一到五倍且计算可流式表达，惰性加流式或分块就够；数据远超内存或必须多机，才轮到分布式框架，而此时先要解决的是分区键与数据布局，而不是并行度。\n\n失效边界：分块时把每块都 append 再拼接，内存峰值立刻回到全量水平；高基数分组在分块下要维护每组状态，状态本身就能吃满内存；惰性查询不是免 OOM 的保证，收集结果时仍然要落到内存。可验证的结论：分块处理比内存大的文件时进程常驻内存峰值不随文件变大而上升；把拼接那一步加回去，峰值立刻回升；惰性查询里只选两列再收集，耗时随所选列数下降。",
      "source": null,
      "pitfalls": [
        "逐块读出后全部追加再拼接，内存峰值与一次性读取完全一样，分块白做",
        "用分块方案做跨块去重或全局排序，得到的只是局部结果，没人会发现它漏了数据",
        "分布式框架把几分区切成上千个小块，调度开销压过计算本身，反而比单机更慢",
        "以为惰性接口一定不会耗尽内存，收集之后结果集仍要全部落进内存"
      ]
    },
    "objective": [
      {
        "id": "07-04-06-o1",
        "q": "分块读取与分布式框架解决的是同一类问题吗？下列描述最准确的是哪一项？",
        "options": [
          "两者都靠多进程并行，区别只在调度器的实现方式",
          "分块能处理任意大的数据，分布式框架只适合放得进内存的表",
          "两者都通过把数据切小来降低单次计算量，因此结果完全等价",
          "分块降低单次解析的内存但需要自己逐块累加，分布式把分区与调度都交给框架"
        ],
        "answer": 3,
        "explain": "A 不成立，分块背后没有任何并行调度，只是迭代解析；B 把适用范围说反了，分布式正是为超出内存设计的；C 只看到「切小」这个共同点，忽略了累加逻辑与调度责任归属的差别。D 才准确：一个解决读入，一个解决计算边界。",
        "tag": "concept"
      },
      {
        "id": "07-04-06-o2",
        "q": "惰性接口里先扫描文件、再过滤、再选列、最后收集，比读全表再过滤省时，靠的是哪一项优化？",
        "options": [
          "过滤条件下推到扫描层，配合列裁剪只解码真正需要的数据块",
          "惰性执行会把结果缓存到磁盘，第二次查询直接命中缓存",
          "收集之前完全不做任何计算，因此耗时被推迟而不是被消除",
          "多线程把过滤拆到各个核上，单线程版本不会有这种收益"
        ],
        "answer": 0,
        "explain": "B 混淆了缓存与下推，惰性本身不产生跨查询缓存；C 把延迟执行当成了省时的原因，耗时只是被推迟；D 只说对了并行这一半，单线程下下推仍然减少读取与解码量。A 才是主要机制：谓词与投影一起下推，行与列都被削减。",
        "tag": "principle"
      },
      {
        "id": "07-04-06-o3",
        "q": "为处理超大数据写成逐块读取后全部追加到列表、最后一次性拼接，会有什么后果？",
        "options": [
          "很省内存，因为每块在迭代后就被自动释放了",
          "结果不正确，拼接会打乱各块的原始行顺序",
          "内存峰值回到全量水平，分块只省了解析时的瞬时开销，整体仍可能撑爆内存",
          "拼接之后索引重复，必须重置索引，否则数据会丢失"
        ],
        "answer": 2,
        "explain": "A 正好相反，所有块都留在列表里，一个都释放不掉；B 也不对，拼接会保持各块的先后顺序；D 说的问题存在（索引会重复），但只影响索引整洁，不会丢数据。C 指出真正的问题：把块攒起来再拼，等于让整表常驻内存。",
        "tag": "pitfall"
      },
      {
        "id": "07-04-06-o4",
        "q": "big.csv 共 5 行数据，下面代码执行后 count 的值是多少？\nreader = pd.read_csv(\"big.csv\", chunksize=2)\ncount = sum(len(chunk) for chunk in reader)",
        "options": [
          "6，最后一块被补齐成 2 行后一起计入",
          "5，按实际行数累加，最后一块只剩 1 行",
          "3，count 统计的是块的个数而不是行数",
          "抛出 ValueError，因为最后一块不足 2 行无法解析"
        ],
        "answer": 1,
        "explain": "A 把块数乘以块大小当成了行数，重复计数；C 是块的个数（2、2、1 共三块），不是行数；D 不成立，最后一块可以不足块大小，这是分块迭代的正常结尾。B 才对：每块行数相加等于总行数 5，统计的是行而不是块。",
        "tag": "practice"
      },
      {
        "id": "07-04-06-o5",
        "q": "一台 64 GB 内存的机器要处理 40 GB 的列存文件，只做几列过滤与分组求和，最合适的做法是哪一个？",
        "options": [
          "直接用单机框架全量读入后计算，靠系统换页顶住内存压力",
          "先把数据导出成 CSV 再分块读，规避列存格式的解码开销",
          "直接搭建分布式集群，数据量这么大只能走分布式",
          "用支持惰性扫描与流式执行的列存引擎，只读需要的列并逐批聚合"
        ],
        "answer": 3,
        "explain": "A 会把内存打满并触发换页，耗时从秒级跌到分钟级；B 多做一次全量文本转换，解码与解析都更慢；C 在单机就能解决的量级上引入调度与网络成本，属于过度设计。D 与数据量匹配：列裁剪降低读取量，流式执行把峰值压在内存之下。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "07-04-06-s1",
        "task": "写一个分块聚合程序：用五行的 CSV 验证分块边界（块行数是 2、2、1），逐块累加总额并与全量结果对齐，再用「逐块分组求和后相加」的方式得到与全量分组完全一致的每城合计。",
        "scaffold": "from pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nimport pandas as pd\n\n\ndef write_csv(path: Path, rows: int) -> None:\n    pass\n\n\ndef sum_in_chunks(path: Path, chunk_size: int) -> tuple[int, int, int]:\n    pass\n\n\ndef sum_by_city(path: Path, chunk_size: int) -> pd.Series:\n    pass\n\n\ndef main() -> None:\n    # 验证块边界、总额与分组结果\n    pass\n\n\nif __name__ == \"__main__\":\n    main()",
        "solution": "from pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nimport pandas as pd\n\n\ndef write_csv(path: Path, rows: int) -> None:\n    frame = pd.DataFrame(\n        {\n            \"city\": [f\"c{index % 7}\" for index in range(rows)],\n            \"amount\": [index % 100 for index in range(rows)],\n        }\n    )\n    frame.to_csv(path, index=False)\n\n\ndef sum_in_chunks(path: Path, chunk_size: int) -> tuple[int, int, int]:\n    total = 0\n    rows = 0\n    blocks = 0\n    for chunk in pd.read_csv(path, usecols=[\"amount\"], chunksize=chunk_size):\n        blocks += 1\n        rows += len(chunk)\n        total += int(chunk[\"amount\"].sum())\n    return total, rows, blocks\n\n\ndef sum_by_city(path: Path, chunk_size: int) -> pd.Series:\n    partial = None\n    for chunk in pd.read_csv(path, chunksize=chunk_size):\n        piece = chunk.groupby(\"city\")[\"amount\"].sum()\n        partial = piece if partial is None else partial.add(piece, fill_value=0)\n    return partial.sort_index()\n\n\ndef main() -> None:\n    with TemporaryDirectory() as workdir:\n        path = Path(workdir) / \"big.csv\"\n        write_csv(path, 5)\n\n        sizes = [len(chunk) for chunk in pd.read_csv(path, chunksize=2)]\n        assert sizes == [2, 2, 1]\n        assert sum(sizes) == 5\n\n        total, rows, blocks = sum_in_chunks(path, chunk_size=2)\n        assert (rows, blocks) == (5, 3)\n        assert total == 10\n\n        full = pd.read_csv(path)\n        assert total == int(full[\"amount\"].sum())\n\n        expected = full.groupby(\"city\")[\"amount\"].sum().sort_index()\n        actual = sum_by_city(path, chunk_size=2)\n        pd.testing.assert_series_equal(actual, expected, check_dtype=False)\n        assert int(actual.sum()) == total\n\n        print(f\"rows={rows} blocks={blocks} total={total}\")\n        print(\"ok\")\n\n\nif __name__ == \"__main__\":\n    main()",
        "checks": [
          "分块结果是否同时核对了块数与总行数，而不是只看总和",
          "最后一小块不足块大小这一边界是否被显式断言",
          "逐块分组累加是否用了带填充的加法，避免首块为空导致的类型问题",
          "分块结果与全量结果是否做了等值比较，而不是只比总和",
          "能否说出哪些聚合可以在块上合并，哪些必须看全表"
        ],
        "hints": [
          "先看分块迭代产出的块列表，再决定断言写成什么形状",
          "逐块分组时每块的组集合可能不同，不能直接相加",
          "比较两个 Series 用专门的断言函数，它会指出具体差在哪一行"
        ]
      }
    ]
  },
  "08-01-01": {
    "concept": {
      "oneLine": "没有剖面数据就不动代码：先定位时间花在哪一段，再决定改哪里",
      "points": [
        "timeit 负责量定长片段的绝对耗时，靠 number 与 repeat 把总时长抬到可测区间",
        "cProfile 负责给出函数级耗时占比与调用次数，用自耗时排名锁定热点函数体",
        "剖面本身改变程序速度，绝对耗时不能做前后对比，但热点排名在同类代码间仍然可靠",
        "测量必须在接近生产的输入规模与 IO 形态下做，否则优化的是不存在的瓶颈"
      ],
      "terms": [
        {
          "name": "微基准",
          "def": "只测一小段代码的耗时，用来比较两种写法的常数因子"
        },
        {
          "name": "确定性剖析",
          "def": "给每次函数调用插桩计时，能精确到调用次数与自耗时"
        },
        {
          "name": "自耗时",
          "def": "函数体内自身执行的时间，不含它调用的子函数"
        },
        {
          "name": "阿姆达尔定律",
          "def": "整体加速比受未被优化部分占比的硬性限制"
        }
      ]
    },
    "principle": {
      "body": "timeit 的计时模型是：把待测语句编译成可重复执行的代码对象，在内层循环跑 number 次，外层用 repeat 跑多轮，最后取各轮最小值。取最小而非平均，是因为环境噪声只会让某一轮变慢，不会让某一轮凭空变快，最小值最接近真实成本的下限。计时器有分辨率，单次执行远低于分辨率时，必须靠足够大的 number 把总时长抬到可测区间。timeit 在执行期间会临时关闭垃圾回收，所以它测的是纯执行成本，与带回收停顿的真实负载存在差距。\n\ncProfile 是确定性剖析器：它给每一次函数调用与返回插桩，记录调用次数、耗时与调用者关系。自耗时排除了被调子函数的开销，回答时间烧在哪个函数体内；累计耗时回答哪个入口拖来了整条链。采样剖析器不改目标进程，按固定频率抓取调用栈，对短函数可能整段漏采，但对长跑服务更接近真实。\n\n为什么要先测：人对瓶颈的直觉命中率很低，因为解释器里的一行赋值与一次数据库往返在源码里看起来同样平常，实际差着几个数量级。阿姆达尔定律给出硬上限：若某段占总耗时三成，把它优化到零也只换来一点四倍的整体提速；想要两倍，必须动占比过半的路径。\n\n失效边界有三条。其一，开发机上没有生产的网络与数据库等待，本地剖面会把重心压在 CPU 上，改完上线毫无变化。其二，插桩改变速度，微函数被放大后排名可能失真，剖面下的绝对耗时不能当作优化前后的对比依据。其三，输入规模不具代表性时热点会换位置，小数据上最快的写法在大数据上未必最快。可验证的做法：同一段代码分别裸跑与在剖面下跑，记录耗时倍数；同一实现换三种输入规模，观察自耗时排名是否改变。",
      "source": null,
      "pitfalls": [
        "先改代码再测：改完才发现耗时在数据库往返或网络等待上，本地 CPU 优化收益接近于零",
        "只跑一次 timeit 就下结论：单轮结果会被其他进程抢占与频率调节污染，必须 repeat 后取最小值",
        "拿剖面下的绝对耗时比较两个实现：插桩开销随调用次数放大，结论只对结构相同的代码可比"
      ]
    },
    "objective": [
      {
        "id": "08-01-01-o1",
        "q": "timeit 与 cProfile 在性能排查中的分工，下面哪种说法最准确？",
        "options": [
          "timeit 量定长片段的绝对耗时，cProfile 定位函数级耗时占比",
          "cProfile 量绝对耗时，timeit 只统计函数的调用次数",
          "两者都只能给出函数级耗时占比，无法测单条表达式",
          "timeit 需要改源码插桩，cProfile 不需要任何插桩"
        ],
        "answer": 0,
        "explain": "B 把两者职责对调，cProfile 的强项是调用次数与占比，其绝对耗时会因插桩被放大；C 忽略了 timeit 可以只测一条表达式；D 说反了，需要解释器级插桩的是 cProfile，timeit 只执行给定语句。A 描述了二者的典型分工。",
        "tag": "concept"
      },
      {
        "id": "08-01-01-o2",
        "q": "timeit 用 repeat 跑多轮后通常取最小值而不是平均值，主要理由是什么？",
        "options": [
          "最小值代表 CPU 频率最高的那一轮，因此性能最好",
          "环境噪声只会让某一轮变慢，最小值最接近真实下限",
          "平均值会被垃圾回收次数除错，导致数值系统性偏大",
          "最小值能抵消解释器启动的一次性开销，避免重复计入"
        ],
        "answer": 1,
        "explain": "A 把频率波动当成真实能力，而它本身就是噪声；C 说错了对象，平均值不会因为回收次数被除错；D 混淆了摊销，启动开销在每轮都固定存在，最小值消不掉。B 才是取最小的统计理由：干扰只会让样本偏高。",
        "tag": "principle"
      },
      {
        "id": "08-01-01-o3",
        "q": "有人看到本地某个函数耗时两秒就去做微优化，上线后总耗时几乎没变，最可能的错因是什么？",
        "options": [
          "cProfile 关掉了垃圾回收，导致测量结果失真",
          "timeit 的 repeat 次数太少，样本量不足",
          "本地没有生产的网络与数据库等待，剖面重心偏了",
          "函数被即时编译后计时器读数不准"
        ],
        "answer": 2,
        "explain": "A 把回收影响当成主因，关闭回收只会让测量更干净；B 属于统计精度问题，不会造成数量级偏差；D 描述的是别家运行时的机制，CPython 不做即时编译。C 指出剖面场景不代表生产，改的是本来不占时间的一段。",
        "tag": "pitfall"
      },
      {
        "id": "08-01-01-o4",
        "q": "执行下面代码，t 与 t2 的关系最可能是什么？\nimport timeit\nt = timeit.timeit(\"sum(range(100))\", number=1000)\nt2 = timeit.timeit(\"sum(range(100))\", number=1000)",
        "options": [
          "t2 一定小于 t，因为第二次运行享受了缓存预热",
          "t 与 t2 严格相等，同样的语句与同样次数的循环",
          "t2 会抛异常，因为同一语句不能被重复执行",
          "两者接近但不相等，t2 可能略大也可能略小"
        ],
        "answer": 3,
        "explain": "A 假设第二次一定更快，而噪声可正可负；B 忽略了计时器抖动与系统调度，两次读数不会逐位相同；C 说错了机制，同一语句可以被重复执行任意次。D 符合实测：同参数下结果接近，但受调度与缓存影响存在差异。",
        "tag": "practice"
      },
      {
        "id": "08-01-01-o5",
        "q": "一个 Web 接口变慢，端到端日志显示响应时间里七成是数据库等待。下一步最合理的动作是？",
        "options": [
          "先用 timeit 把序列化函数优化到极限，压掉固定开销",
          "先按端到端时间拆解，确认等待发生在哪一层再决定改哪里",
          "直接用编译扩展重写整个请求处理链路，一次性拉满",
          "把剖面采样频率调到最高，抓取全部函数调用栈"
        ],
        "answer": 1,
        "explain": "A 只优化了占三成的部分，上限受阿姆达尔定律限制；C 用编译扩展换常数因子，对等待没有作用；D 把开销花在采样上，且采样不解决分层定位。B 先拆解端到端时间，才能把力气放在占大头的等待上。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "08-01-01-s1",
        "task": "写一个基准脚本，用 timeit 分别测字符串 += 拼接与列表追加后 join 的耗时，再用 cProfile 打印自耗时前五的函数，并输出加速比。",
        "scaffold": "import cProfile\nimport io\nimport pstats\nimport timeit\n\nN = 10000\n\n\ndef concat_plus(n):\n    text = ''\n    for i in range(n):\n        text += str(i)\n    return text\n\n\ndef concat_join(n):\n    parts = []\n    for i in range(n):\n        parts.append(str(i))\n    return ''.join(parts)\n\n# 第一步：用 timeit 各测三轮并取最小值\n# 第二步：打印耗时与加速比\n# 第三步：用 cProfile 跑 concat_plus，按自耗时排序打印五行",
        "solution": "import cProfile\nimport io\nimport pstats\nimport timeit\n\nN = 10000\nREPEAT = 3\n\n\ndef concat_plus(n):\n    text = ''\n    for i in range(n):\n        text += str(i)\n    return text\n\n\ndef concat_join(n):\n    parts = []\n    for i in range(n):\n        parts.append(str(i))\n    return ''.join(parts)\n\n\ndef bench(func):\n    timer = timeit.Timer(lambda: func(N))\n    return min(timer.repeat(repeat=REPEAT, number=1))\n\n\ndef profile_once(func):\n    profiler = cProfile.Profile()\n    profiler.enable()\n    func(N)\n    profiler.disable()\n    stream = io.StringIO()\n    pstats.Stats(profiler, stream=stream).sort_stats(\n        'tottime'\n    ).print_stats(5)\n    return stream.getvalue()\n\n\ndef main():\n    t_plus = bench(concat_plus)\n    t_join = bench(concat_join)\n    print(f'concat_plus : {t_plus:.6f}s')\n    print(f'concat_join : {t_join:.6f}s')\n    print(f'speedup     : {t_plus / t_join:.2f}x')\n    print(profile_once(concat_plus))\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否用 timeit.repeat 至少跑三轮并取最小值，而不是只跑一次",
          "能否打印两个实现的实际耗时与加速比，数值全部来自测量而非写死",
          "能否用 pstats 按自耗时排序且只打印前五行",
          "能否解释为什么剖面下的绝对耗时不能当作优化前后的对比依据"
        ],
        "hints": [
          "把待测逻辑包成无参可调用对象再交给 timeit.Timer，避免把实参写进语句字符串",
          "pstats 支持 stream 参数，把统计结果写进内存缓冲，便于和其他输出一起打印",
          "先看自耗时排第一的是哪个函数，再决定要不要为它改动实现"
        ]
      }
    ]
  },
  "08-01-02": {
    "concept": {
      "oneLine": "把逐元素循环交给编译好的缓冲循环，一次处理一整块数组",
      "points": [
        "ndarray 是同 dtype 的值放在连续缓冲里，配形状与步长描述布局，切片不复制数据",
        "通用函数在 C 层对整块缓冲迭代，省掉逐元素的装箱、类型检查与字节码分派",
        "广播让形状不同的数组按规则对齐，代价是可能隐式扩展出临时数组",
        "收益来自循环下沉与减少对象分配，不来自某个库的名字"
      ],
      "terms": [
        {
          "name": "通用函数",
          "def": "按元素作用于整个数组的编译实现，输出写入预分配缓冲"
        },
        {
          "name": "广播",
          "def": "把形状不同的数组按尾维对齐并虚拟扩展的规则"
        },
        {
          "name": "视图",
          "def": "共享同一块缓冲、只改偏移与步长的数组对象"
        },
        {
          "name": "dtype",
          "def": "数组元素的定宽类型，决定字节数与溢出行为"
        }
      ]
    },
    "principle": {
      "body": "list 装的是指向对象的指针，每个元素都是独立的堆对象；一次逐元素相加要走字节码分派、类型检查、为结果新建对象、调整引用计数。ndarray 把同 dtype 的值连续放在一块缓冲里，用形状与步长描述布局，通用函数的 C 循环直接对裸指针做加法，结果写进预分配输出缓冲，全程不产生 Python 对象。循环仍然存在，只是从解释器层搬到了编译好的 C 层。\n\n视图与副本决定内存行为。基本切片返回共享缓冲的视图，改它会影响原数组；花式索引与布尔索引返回新数组。链式表达式 a + b + c 会先生成中间数组，峰值内存可以到结果的两倍以上；用输出参数或就地运算能把中间分配压掉。\n\n为什么语言层不自己做这件事：Python 的对象模型要求每个值都带类型头与引用计数，无法在不改变语义的前提下把同构数据压成裸缓冲。生态的解法是把容器与运算一起下沉到库，代价是 dtype 变成显式契约：定宽整数溢出会静默回绕，单精度浮点只有七位十进制左右的有效数字，混用不同 dtype 会触发类型提升并产生临时副本。\n\n失效边界同样明确。在 ndarray 上写逐元素循环，每次迭代都要构造一个 numpy 标量对象，比迭代 list 更慢；数组只有几个元素时，调用与形状检查的固定开销盖过收益；带分支的逐元素逻辑无法直接表达成通用函数，要么用条件选择与掩码表达，要么退回 Python 循环。可验证的做法：同一求和任务分别用内置求和、库函数求和、Python 循环累加 ndarray 三种写法各测一批，耗时排序会稳定重现；用数组的基对象属性确认切片是否为视图。",
      "source": null,
      "pitfalls": [
        "在 ndarray 上写 Python 逐元素循环：每次迭代构造 numpy 标量，比迭代 list 更慢",
        "以为切片一定复制数据：基本切片是视图，改它会静默改到原数组",
        "用定宽小整数或单精度浮点承载累加：溢出回绕或精度丢失，结果错但不报异常",
        "把链式表达式写成一行长公式，大数组下同时存在多个中间数组，峰值内存翻倍"
      ]
    },
    "objective": [
      {
        "id": "08-01-02-o1",
        "q": "向量化真正省掉的主要开销，下面哪一项描述最准确？",
        "options": [
          "逐元素的 Python 对象创建与字节码分派",
          "数组元素之间的类型转换与精度对齐",
          "内存分配器本身的管理开销与碎片整理",
          "解释器启动时的模块导入与符号绑定成本"
        ],
        "answer": 0,
        "explain": "B 说反了，向量化要求元素同 dtype，混合类型并不会被省掉；C 把通用分配开销当成主项，C 层循环同样要分配输出缓冲；D 属于进程启动成本，与单次运算无关。A 点出逐元素装箱与字节码分派才是大头。",
        "tag": "concept"
      },
      {
        "id": "08-01-02-o2",
        "q": "对 arr 做基本切片 arr[2:6] 后修改切片结果，原数组也会变，原因是？",
        "options": [
          "切片返回深拷贝，之后靠惰性同步把改动写回原数组",
          "基本切片返回共享同一缓冲的视图，只改了偏移与步长",
          "arr 自动退化成 list 的子类，切片遵循 list 的语义",
          "写入触发了写时复制，把原数组整体替换成了新缓冲"
        ],
        "answer": 1,
        "explain": "A 与 D 都假设存在复制与回写机制，基本切片不做这件事；C 认错了类型，数组与 list 的切片语义不同。B 正确：视图只携带指针、形状与步长，写入落在同一块内存上。",
        "tag": "principle"
      },
      {
        "id": "08-01-02-o3",
        "q": "对 float64 数组写 for x in arr: total += x，实测比同规模 list 版本更慢，原因是什么？",
        "options": [
          "numpy 的迭代器不支持浮点元素，每次都触发类型转换",
          "+= 对数组元素不成立，会抛出隐式转换异常",
          "每次迭代都要构造 numpy 标量对象，开销高于取 list 元素",
          "数组元素在内存中并不连续，缓存命中率低于 list"
        ],
        "answer": 2,
        "explain": "A 与事实相反，浮点数组完全可以迭代；B 描述了一个不会发生的异常，累加对 numpy 标量合法；D 把问题归到内存布局，同 dtype 数组恰恰是连续的。C 正确：迭代数组产出 numpy 标量，构造与析构成本高于直接取指针。",
        "tag": "pitfall"
      },
      {
        "id": "08-01-02-o4",
        "q": "执行下面代码，输出是什么？\nimport numpy as np\na = np.full(3, 100, dtype=\"int8\")\nprint((a * 3)[0], (a + a)[0])",
        "options": [
          "300 200，越界时自动提升到更宽的整数类型",
          "44 200，回绕只发生在标量乘法上",
          "抛出 OverflowError，溢出会被显式拒绝",
          "44 -56，两次运算都在 int8 上按补码回绕"
        ],
        "answer": 3,
        "explain": "A 假设溢出会触发类型提升，实际 dtype 由输入决定；B 只承认一次回绕，把加法结果算成 200，忽略了它已越过 int8 上限；C 描述的行为不存在，数组溢出静默回绕。D 两个值都按八位补码回绕，符合该 dtype 的语义。",
        "tag": "practice"
      },
      {
        "id": "08-01-02-o5",
        "q": "要在四万行带时间戳的记录上按小时聚合求和，之后还要按阈值做布尔筛选，哪种做法最合适？",
        "options": [
          "用 csv 模块逐行读入，边读边累加到字典里",
          "读成字典列表，再用两层 for 循环完成分组聚合",
          "读成结构化数组或表格对象，按列做向量化聚合与掩码筛选",
          "先建 sqlite 表逐条插入，再用聚合查询取结果"
        ],
        "answer": 2,
        "explain": "A 与 B 把聚合留在解释器层，四万行仍要跑四万次 Python 循环；D 把开销换成写库与事务成本，除非需要持久化否则不划算。C 让按列运算下沉到编译层，配合布尔掩码一次完成筛选与聚合。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "08-01-02-s1",
        "task": "构造十万个 float64 元素，分别用 Python 循环、库函数、布尔掩码三种方式求和，输出各自耗时与相对加速比，并打印切片是否为视图。",
        "scaffold": "import time\nimport numpy as np\n\nN = 100000\nrng = np.random.default_rng(42)\n\n\ndef sum_with_loop(arr):\n    total = 0.0\n    for value in arr:\n        total += value\n    return total\n\n\ndef bench(func, *args, repeat=3):\n    best = None\n    for _ in range(repeat):\n        start = time.perf_counter()\n        func(*args)\n        cost = time.perf_counter() - start\n        if best is None or cost \u003c best:\n            best = cost\n    return best\n\n# 第一步：生成随机数组与布尔掩码\n# 第二步：三种写法各自计时并打印\n# 第三步：比较结果是否一致，并检查切片是否为视图",
        "solution": "import time\nimport numpy as np\n\nN = 100000\nrng = np.random.default_rng(42)\n\n\ndef sum_with_loop(arr):\n    total = 0.0\n    for value in arr:\n        total += value\n    return total\n\n\ndef bench(func, *args, repeat=3):\n    best = None\n    for _ in range(repeat):\n        start = time.perf_counter()\n        func(*args)\n        cost = time.perf_counter() - start\n        if best is None or cost \u003c best:\n            best = cost\n    return best\n\n\ndef main():\n    arr = rng.random(N)\n    mask = arr > 0.5\n\n    t_loop = bench(sum_with_loop, arr)\n    t_np = bench(np.sum, arr)\n    t_mask = bench(np.sum, arr[mask])\n\n    print(f'python loop : {t_loop:.6f}s')\n    print(f'library sum : {t_np:.6f}s')\n    print(f'masked sum  : {t_mask:.6f}s')\n    print(f'speedup     : {t_loop / t_np:.1f}x')\n\n    diff = abs(sum_with_loop(arr[mask]) - np.sum(arr[mask]))\n    print(f'max diff    : {diff:.3e}')\n    assert diff \u003c 1e-6\n\n    print('slice is view:', arr[10:20].base is not None)\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否让三种写法的结果在可接受误差内一致，并用断言固定下来",
          "能否用循环外计时并在三轮里取最小值，避免单次抖动误导结论",
          "能否说清库函数快的机制是循环下沉与免装箱，而不是数据类型更小",
          "能否用基对象属性判断切片是否共享缓冲，并解释布尔索引为何不是视图"
        ],
        "hints": [
          "先让掩码筛选出来的元素数量可见，才能判断掩码版本省了多少计算",
          "把计时范围包在函数外层，不要让打印语句挤进被测区间",
          "切片用基本索引写法才得到视图，布尔数组索引用的是副本"
        ]
      }
    ]
  },
  "08-01-03": {
    "concept": {
      "oneLine": "把已确认的热点函数换成编译实现，Python 侧只保留一层薄封装",
      "points": [
        "三条常见路线：直接写解释器 C 接口扩展、Cython 静态类型化、编译语言绑定",
        "收益来自去掉解释器分派与对象装箱，属于常数因子优化，不改变算法复杂度",
        "跨语言边界有固定成本，每次调用都要封送参数与异常，调用太碎会抵消收益",
        "产物要按平台与解释器版本构建分发，工具链与多平台发布是主要长期负担"
      ],
      "terms": [
        {
          "name": "C 接口扩展",
          "def": "直接用解释器提供的对象接口编写并编译成本地模块"
        },
        {
          "name": "静态类型化",
          "def": "给变量与函数标注编译期可确定的类型，从而生成裸机器码"
        },
        {
          "name": "稳定 ABI",
          "def": "一套跨小版本不变的二进制接口约定，让一个扩展覆盖多个解释器版本"
        },
        {
          "name": "封送",
          "def": "在两种语言之间把参数打包、拆包并转换错误表示的过程"
        }
      ]
    },
    "principle": {
      "body": "本地扩展的本质是一个动态库，导出一个初始化函数返回模块对象，函数体内用统一的对象指针收发参数。调用一次要走参数解析、把对象拆成机器标量、执行计算、把结果装箱成新对象并维护引用计数，出错时返回空指针并把异常状态交回解释器。Cython 把带类型声明的源码翻译成等价的 C 代码再交给编译器，省掉手写引用计数；编译语言绑定则通过绑定层生成同样的二进制接口，解释器侧看到的是普通函数或类。\n\n三条路线的差别在迁移成本与可控性。手写 C 接口最贴近解释器，性能上限最高，但引用计数全手管，调试成本最高。Cython 允许渐进式改造：先整体编译，再逐段加类型声明，用注解定位仍走对象路径的变量。\n\n收益的量级属于常数因子：把解释器逐字节码分派的循环换成机器码直算裸缓冲，常见区间是三到五十倍，但它不改变平方级与线性级的差距。所以正确顺序是先做算法与数据结构改进，再考虑编译扩展。按阿姆达尔定律，若某段只占总耗时百分之五，即使把它降到零，整体也只快百分之五左右，而构建与分发成本却是长期的。\n\n硬边界是边界成本与对象生命周期。每次跨语言调用都要构造参数、检查类型、转换错误表示，单次成本在百纳秒到微秒量级；若函数每次只做极少的活却要被调用百万次，封送开销会吃掉全部收益，测出来甚至比纯 Python 更慢。另一条边界在内存：编译侧必须严格遵守引用计数规则，漏减就是持续泄漏，多减就是崩溃，而这类错误不会变成可捕获的异常。可验证的做法：固定输入规模，把每次调用处理的元素数从一变到一千，测单元素成本曲线，会看到拐点；长循环调用后观察追踪内存是否单调上升，可以判断计数是否配平。",
      "source": null,
      "pitfalls": [
        "为只占总耗时一小段的热点引入整套编译工具链，多平台构建与轮子维护成本长期高于收益",
        "在编译侧漏掉引用计数递减或错误分支上的清理，长跑进程内存持续上涨直到被系统杀掉",
        "把百万次细粒度调用交给编译函数，封送开销盖过计算收益，实测比纯 Python 更慢",
        "只在开发机的那一个解释器版本上编译，发布时缺少预编译轮子，用户端安装直接失败"
      ]
    },
    "objective": [
      {
        "id": "08-01-03-o1",
        "q": "Cython 与直接用解释器 C 接口写扩展，主要区别是什么？",
        "options": [
          "Cython 把带类型的源码翻译成 C，省掉手写引用计数",
          "Cython 是纯 Python 解释器，运行时不产生本地代码",
          "Cython 生成的是字节码，因此完全不依赖 C 编译器",
          "Cython 只能在单一操作系统上使用，C 接口才跨平台"
        ],
        "answer": 0,
        "explain": "B 把 Cython 当成解释器，它实际是编译器前端；C 说错了产物，它输出 C 源码再编译成本地扩展；D 与事实相反，生成 C 正是为了跨平台复用。A 描述了真实差异：类型声明让翻译器代为生成拆装箱与计数代码。",
        "tag": "concept"
      },
      {
        "id": "08-01-03-o2",
        "q": "把热点函数改成编译扩展后变快，本质上是改善了哪一类成本？",
        "options": [
          "把平方级算法降成了线性级算法",
          "去掉逐字节码分派与对象装箱的常数因子",
          "减少了需要处理的数据量与内存读写次数",
          "把内存占用换算成了可以接受的 CPU 时间"
        ],
        "answer": 1,
        "explain": "A 混淆了常数因子与复杂度，编译扩展不改变渐近记号；C 说数据量减少，而输入规模并未变化；D 描述的是一种资源取舍策略，与加速来源无关。B 正确：同样的循环换成机器码直算裸缓冲，省的是每条指令的分派与装箱。",
        "tag": "principle"
      },
      {
        "id": "08-01-03-o3",
        "q": "有人给一个每次只处理两个浮点数的小函数写了编译扩展，实测反而更慢，原因是什么？",
        "options": [
          "编译扩展不支持浮点参数，值被隐式截断成整数",
          "编译时优化等级没开，生成的机器码退化了",
          "跨边界封送参数的固定开销超过了这点计算量",
          "扩展里永久持有全局锁，其他线程被完全饿死"
        ],
        "answer": 2,
        "explain": "A 与事实相反，浮点是最常见的封送类型；B 把问题归到编译选项，即便开满优化也改不了边界成本；D 描述的是并发影响，不解释单线程下变慢。C 指出每次调用都要打包参数并转换错误表示，工作量太小时被开销吞掉。",
        "tag": "pitfall"
      },
      {
        "id": "08-01-03-o4",
        "q": "在 Linux 上执行下面这段代码并假设动态库可正常加载，t2 与 t1 的关系最可能是？\nimport ctypes, timeit\nlib = ctypes.CDLL(\"libc.so.6\")\nlib.abs.argtypes = [ctypes.c_int]\nlib.abs.restype = ctypes.c_int\nt1 = timeit.timeit(\"abs(-5)\", number=100000)\nt2 = timeit.timeit(\"lib.abs(-5)\", number=100000, globals=globals())",
        "options": [
          "t2 明显小于 t1，因为 C 实现少了 Python 层的包装",
          "两者基本相等，因为最终调用的都是同一个 C 函数",
          "t2 一定抛出属性错误，因为绑定函数没有类型信息",
          "t2 明显大于 t1，因为每次调用都要跨语言边界封送参数"
        ],
        "answer": 3,
        "explain": "A 把 C 实现的算法优势等同于调用路径更短，忽略了封送成本；B 只看终点不看路径，内置调用不经过绑定层；C 说错了错误类型，已声明的类型信息不影响调用合法性。D 符合实测：每次调用都要打包参数并切换调用约定，开销远高于内置函数。",
        "tag": "practice"
      },
      {
        "id": "08-01-03-o5",
        "q": "一个数值管道里六成时间花在纯 Python 双层循环上，且每周要发布到三个平台，最合适的方案是？",
        "options": [
          "直接手写 C 接口扩展，逐平台编译并维护轮子矩阵",
          "先用数组库把这段循环向量化，再评估是否仍需编译扩展",
          "把整个项目改写成编译语言，Python 只留一层胶水",
          "给函数加结果缓存，用空间换时间绕开这段计算"
        ],
        "answer": 1,
        "explain": "A 跳过更便宜的向量化，直接背上多平台构建负担；C 把局部热点升级成整体重写，迁移风险过高；D 用缓存掩盖计算量，输入变化时命中率归零。B 先用最小代价换掉解释器循环，只有剩余热点仍显著时才值得上编译。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "08-01-03-s1",
        "task": "写脚本用 ctypes 调用 C 库的整块内存复制，与 Python 逐字节循环复制对比耗时，输出倍数关系并解释边界开销如何被摊薄。",
        "scaffold": "import ctypes\nimport ctypes.util\nimport time\n\nSIZE = 1 \u003c\u003c 20\n\n\ndef load_memcpy():\n    candidates = []\n    found = ctypes.util.find_library('c')\n    if found:\n        candidates.append(found)\n    candidates.extend(['libc.so.6', 'msvcrt.dll', 'msvcrt'])\n    for name in candidates:\n        try:\n            lib = ctypes.CDLL(name)\n            fn = lib.memcpy\n        except (OSError, AttributeError):\n            continue\n        fn.argtypes = [ctypes.c_void_p, ctypes.c_void_p, ctypes.c_size_t]\n        fn.restype = ctypes.c_void_p\n        return fn\n    return None\n\n# 第一步：写逐字节复制的 Python 版本\n# 第二步：写一次调用搬整块的绑定版本\n# 第三步：各测三轮取最小值并打印倍数",
        "solution": "import ctypes\nimport ctypes.util\nimport time\n\nSIZE = 1 \u003c\u003c 20\n\n\ndef load_memcpy():\n    candidates = []\n    found = ctypes.util.find_library('c')\n    if found:\n        candidates.append(found)\n    candidates.extend(['libc.so.6', 'msvcrt.dll', 'msvcrt'])\n    for name in candidates:\n        try:\n            lib = ctypes.CDLL(name)\n            fn = lib.memcpy\n        except (OSError, AttributeError):\n            continue\n        fn.argtypes = [ctypes.c_void_p, ctypes.c_void_p, ctypes.c_size_t]\n        fn.restype = ctypes.c_void_p\n        return fn\n    return None\n\n\ndef copy_with_loop(src, dst):\n    for index in range(len(src)):\n        dst[index] = src[index]\n\n\ndef copy_with_memcpy(memcpy, src):\n    buffer = ctypes.create_string_buffer(len(src))\n    view = (ctypes.c_char * len(src)).from_buffer_copy(src)\n    memcpy(buffer, view, len(src))\n    return buffer.raw\n\n\ndef bench(func, *args, repeat=3):\n    best = float(\"inf\")\n    for _ in range(repeat):\n        start = time.perf_counter()\n        func(*args)\n        best = min(best, time.perf_counter() - start)\n    return best\n\n\ndef main():\n    src = bytes(SIZE)\n    dst = bytearray(SIZE)\n    t_loop = bench(copy_with_loop, src, dst)\n    print(f'python loop : {t_loop:.4f}s')\n\n    memcpy = load_memcpy()\n    if memcpy is None:\n        print('memcpy not available')\n        return\n    t_mem = bench(copy_with_memcpy, memcpy, src)\n    print(f'one memcpy  : {t_mem:.6f}s')\n    print(f'speedup     : {t_loop / t_mem:.0f}x')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否测出一次调用的整块复制比逐字节循环快一到两个数量级",
          "能否说明快的原因：边界开销固定，一次调用搬的字节越多，摊到每字节越少",
          "能否讲清循环版本慢在每次迭代都要走一遍解释器的下标读与写",
          "能否把结论推广到编译扩展的适用条件：单次调用必须做足够多的活"
        ],
        "hints": [
          "先固定缓冲区大小，再用同样的 repeat 次数分别计时，保证两边口径一致",
          "注意逐字节复制要写入可变的字节数组，不能直接改不可变字节串",
          "把每字节成本算出来，与单次调用的固定开销对照，就能看出拐点在哪"
        ]
      }
    ]
  },
  "08-01-04": {
    "concept": {
      "oneLine": "引用计数即时释放，环形引用交给分代收集器兜底",
      "points": [
        "对象头里带引用计数，计数归零立刻释放，不需要等待一次扫描",
        "引用计数看不到环，两个对象互指时计数永远到不了零，由分代收集器负责",
        "只有可能持有引用的容器对象进入分代链表，整数与字符串这类不参与",
        "最终化与弱引用的回调时机在环里不确定，资源释放应当显式进行"
      ],
      "terms": [
        {
          "name": "引用计数",
          "def": "对象头里的整数，记录有多少处引用指向它"
        },
        {
          "name": "循环垃圾",
          "def": "彼此引用、外部已不可达、计数却不为零的一组对象"
        },
        {
          "name": "分代收集",
          "def": "按存活次数把对象分层，只频繁扫描最年轻的一层"
        },
        {
          "name": "最终化",
          "def": "对象被回收前调用其清理钩子的过程，时机不确定"
        }
      ]
    },
    "principle": {
      "body": "每个对象头部有引用计数与类型指针两个字段。把对象赋给名字、放进容器、作为参数传出，计数加一；名字重新绑定、容器删除元素、函数返回，计数减一。减到零时立刻调用该类型的释放函数，归还内存；若它还持有别的对象，那些对象的计数继续减，可能连锁释放一整棵无环引用树。这条路径的好处是确定性：离开作用域就还内存，不必等一次扫描。\n\n引用计数的结构性盲区是环。两个对象互指时，外部引用全部撤掉后两者计数仍各为一，永远到不了零。分代收集器定期从根集合出发做可达性扫描：新对象进最年轻的一代，经历过一次回收仍存活就晋升到下一代，最老的一代很少被扫。扫描时先减去容器内部的相互引用计数，把只被环持有的对象识别出来，再断开并释放。触发频率由阈值控制，年轻代最频繁、最便宜，因为绝大多数对象朝生夕死。\n\n为什么不全部改用追踪式回收：引用计数把释放成本摊到每次赋值，停顿极短，符合解释器交互式的定位；代价是计数维护本身有开销，且处理不了环。分代则利用了存活率的偏斜：全堆扫描的成本与存活对象数成正比，而只扫年轻代的成本与新增对象数成正比，长跑服务里这个差别决定了吞吐。\n\n边界值得记住。只有被标记为可追踪的容器才进分代链表，整数与字符串不进，所以对它们查询追踪状态会得到否。对象一旦实现清理钩子，环里的最终化顺序不确定；早期实现直接把这类环判成不可回收，新实现允许调用清理钩子并回收，但如果钩子让对象重新被引用，回收会失败，对象被塞进收集器的遗留列表。可验证的做法：用引用计数查询观察赋值与容器插入带来的变化；用弱引用判断对象是否真的消失；比较手动触发回收前后的返回值。",
      "source": null,
      "pitfalls": [
        "依赖清理钩子关闭文件或连接：环里的最终化时点不确定，资源可能长期不释放",
        "用普通字典做缓存持有强引用，对象永不回收，进程内存随请求数单调上涨",
        "在长生命周期列表里不断追加大对象却不清理，直到内存耗尽才被发现",
        "为了省开销直接禁用分代收集，长跑进程里的环形垃圾持续累积无人处理"
      ]
    },
    "objective": [
      {
        "id": "08-01-04-o1",
        "q": "引用计数与分代收集在 CPython 里的分工，下面哪种说法准确？",
        "options": [
          "引用计数负责无环对象的即时释放，分代收集负责找出环",
          "分代收集负责全部对象释放，引用计数只用于统计用途",
          "两者都在解释器启动时一次性完成，运行期不再介入",
          "引用计数只对容器类型生效，标量对象交给分代收集"
        ],
        "answer": 0,
        "explain": "B 把主次颠倒，绝大多数释放由引用计数完成；C 描述的是启动期行为，二者都在运行期持续工作；D 说反了，标量恰恰不参与分代追踪。A 正确：环是引用计数唯一的结构性盲区，交给周期性扫描处理。",
        "tag": "concept"
      },
      {
        "id": "08-01-04-o2",
        "q": "分代收集把对象分成多代，主要依据的假设是什么？",
        "options": [
          "对象的内存地址越高越老，按地址区间分代",
          "新对象死亡率高，只频繁扫描年轻代就能覆盖多数垃圾",
          "每一代对应一种对象类型，按类型分别回收",
          "每代保存固定数量的对象，按数量轮转淘汰"
        ],
        "answer": 1,
        "explain": "A 用地址推断年龄，与对象实际寿命无关；C 混淆了代与类型的划分维度；D 描述的是容量轮转，真实机制按经历过的回收次数晋升。B 是分代假设的核心：大部分对象朝生夕死，扫描年轻代性价比最高。",
        "tag": "principle"
      },
      {
        "id": "08-01-04-o3",
        "q": "下面哪种写法会让对象在逻辑上已经不用了却长期不被释放？",
        "options": [
          "在上下文管理器里打开文件，退出代码块后自动关闭",
          "用弱值字典做对象旁路缓存，键值都不增加引用计数",
          "全局缓存字典以对象为键长期持有强引用且从不删除",
          "函数内部创建临时列表，函数返回后不再持有引用"
        ],
        "answer": 2,
        "explain": "A 靠上下文管理器确定性释放，不会滞留；B 的弱引用不增加计数，正是为避免滞留；D 的临时列表在函数返回后计数归零。C 用强引用做全局缓存，除非显式删除键，否则对象无法回收。",
        "tag": "pitfall"
      },
      {
        "id": "08-01-04-o4",
        "q": "执行下面代码，最后一行的输出最可能是什么？\nimport gc\nclass Node:\n    pass\na = Node()\nb = Node()\na.peer = b\nb.peer = a\ndel a\ndel b\nprint(gc.collect() > 0)",
        "options": [
          "False，两个对象互相引用，计数都不为零，无法回收",
          "True，因为 del 会立刻把两个对象的引用计数减到零",
          "抛出 NameError，因为 a 与 b 已经在前面被删除",
          "True，环不可达由分代收集识别并回收，del 本身没有释放它们"
        ],
        "answer": 3,
        "explain": "A 只看了引用计数这一层，忽略回收调用会断开不可达环；B 的理由错了，删除名字后两者计数各为一并不为零；C 不会发生，最后一行不再访问这两个名字。D 同时给出结果与正确机制。",
        "tag": "boundary"
      },
      {
        "id": "08-01-04-o5",
        "q": "一个长期运行的服务内存持续上涨，怀疑有环形引用未被回收，最合理的排查顺序是？",
        "options": [
          "先禁用分代收集减少开销，观察内存是否稳定",
          "先用对象清单或分配追踪定位增长的类型，再判断是否为环引用",
          "把收集阈值调到极低，强制每次分配都触发回收",
          "先升级解释器版本，指望新版自动修掉这个问题"
        ],
        "answer": 1,
        "explain": "A 方向相反，禁用收集会让环垃圾积累得更快；C 用极高频率扫描换内存，吞吐明显下降且掩盖根因；D 把未知问题寄托于版本变化。B 先查清到底是谁在涨，再决定改引用结构还是调阈值。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "08-01-04-s1",
        "task": "构造一对互相引用的对象，用弱引用与手动触发的回收验证它们能被回收，并打印引用计数作为证据。",
        "scaffold": "import gc\nimport sys\nimport weakref\n\n\nclass Node:\n    def __init__(self, name):\n        self.name = name\n        self.peer = None\n\n\ndef build_cycle():\n    first = Node(\"first\")\n    second = Node(\"second\")\n    first.peer = second\n    second.peer = first\n    return first, second, weakref.ref(first), weakref.ref(second)\n\n# 第一步：打印成环后第一个对象的引用计数\n# 第二步：删除两个强引用后检查弱引用是否还活着\n# 第三步：手动触发回收，再检查弱引用并断言已消失",
        "solution": "import gc\nimport sys\nimport weakref\n\n\nclass Node:\n    def __init__(self, name):\n        self.name = name\n        self.peer = None\n\n\ndef build_cycle():\n    first = Node(\"first\")\n    second = Node(\"second\")\n    first.peer = second\n    second.peer = first\n    return first, second, weakref.ref(first), weakref.ref(second)\n\n\ndef main():\n    gc.collect()\n    first, second, first_ref, second_ref = build_cycle()\n    print('refcount of first  :', sys.getrefcount(first))\n\n    del first\n    del second\n    print('alive before collect:', first_ref() is not None)\n\n    collected = gc.collect()\n    print('collected objects  :', collected)\n    print('alive after collect:', first_ref() is not None)\n\n    assert first_ref() is None\n    assert second_ref() is None\n    print('cycle reclaimed')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否打印出成环后引用计数大于一的证据，说明计数无法归零",
          "能否在手动触发回收前确认对象仍然存活，回收后确认已消失",
          "能否解释为什么弱引用可以在不延长对象寿命的前提下做存活探测",
          "能否说明把清理逻辑放进对象钩子的风险，以及更稳的替代做法"
        ],
        "hints": [
          "弱引用只记录位置不增加计数，用它来观察对象是否还活着最干净",
          "引用计数查询返回的值会包含查询时临时增加的这一处引用",
          "回收函数的返回值是本次回收的对象数，不必与环的元素个数相等"
        ]
      }
    ]
  },
  "08-01-05": {
    "concept": {
      "oneLine": "按每种操作的调用频次挑容器，别让线性查找藏在循环里",
      "points": [
        "列表随机访问是常数时间，成员判断与头部插入是线性时间，二者成本差一个数量级",
        "集合与字典的平均查找是常数时间，代价是元素必须可哈希且内存占用更高",
        "复杂度只在规模足够大时主导，小集合上建表成本可能让更慢的结构反而更快",
        "要看最内层操作的总调用次数，单次操作快不等于整段代码快"
      ],
      "terms": [
        {
          "name": "摊还成本",
          "def": "把偶发的昂贵操作摊到连续多次廉价操作上得到的平均成本"
        },
        {
          "name": "负载因子",
          "def": "哈希表里已用槽位与总槽位的比值，超过阈值就扩容重排"
        },
        {
          "name": "哈希冲突",
          "def": "不同键算出同一槽位，需要探测下一位置而造成退化"
        },
        {
          "name": "常数因子",
          "def": "渐近复杂度相同的前提下，实际耗时的倍数差异"
        }
      ]
    },
    "principle": {
      "body": "列表是连续指针数组，按索引取元素直接算偏移，常数时间；尾部追加在容量足够时也是常数时间，容量不足时按比例扩容并整体复制，摊还下来仍是常数时间；而头部插入或弹出必须搬移后面所有元素，是线性时间。集合与字典是哈希表，查找先算哈希再定位槽位，平均常数时间，最坏情况下所有键落进同一条探测序列会退化成线性。负载因子超过阈值时扩容并重排，单次昂贵但摊还后仍是常数。\n\n为什么不做成一个处处都快的结构：随机访问、保持插入顺序、两端增删、快速去重这几个需求彼此冲突。连续数组换来缓存友好与索引，代价是中间插入要搬移；哈希表换来常数查找，代价是表里要留空槽导致内存放大，并失去天然顺序。语言提供多种容器，本质是把选择权交给按操作画像做决策的人。\n\n失效边界在规模与常数因子上。元素只有几个时，列表的成员判断往往快过先建集合，因为建表的哈希计算与分配还没摊开；反过来在十万次循环里对上千元素的列表做成员判断，总比较次数到亿级，换成集合能把整段从秒级压到毫秒级。第二个边界是键的成本：对长字符串反复求哈希，哈希本身可能比短列表的线性比较更贵。\n\n可验证的结论要用同一份数据测出来。对同一批值分别用列表与集合做同样次数的成员判断，记录总耗时比值；对比头部弹出与双端队列左端弹出的差异，会看到差距随规模线性扩大；向字典连续插入大量键并观察单次插入成本，会在扩容点出现尖峰。只要把探针值放在集合内外各占一半，命中与未命中的成本都能被覆盖。",
      "source": null,
      "pitfalls": [
        "在循环里用列表做成员判断，十万次乘以千元素规模，总比较次数直接到亿级",
        "用列表头部弹出实现队列，每次出队搬移整个列表，吞吐随队列长度下降",
        "为了去重先塞进列表再逐个判断是否存在，而集合一行就能完成同一件事",
        "依赖集合的迭代顺序做输出，字符串哈希带随机化，跨进程顺序会变"
      ]
    },
    "objective": [
      {
        "id": "08-01-05-o1",
        "q": "关于列表与集合的成员判断，下面哪种描述符合实际？",
        "options": [
          "列表是线性扫描，集合平均常数时间靠哈希定位",
          "两者都是常数时间，差别只在于内存占用不同",
          "集合是线性时间，因为它要先遍历所有元素完成去重",
          "列表的成员判断会被解释器优化成哈希查找"
        ],
        "answer": 0,
        "explain": "B 忽略了实现差异，列表没有任何索引结构可用于值查找；C 把去重时的遍历成本当成查询成本；D 描述的优化并不存在，列表没有哈希表。A 正确：列表逐项比较，集合先算哈希再定位槽位。",
        "tag": "concept"
      },
      {
        "id": "08-01-05-o2",
        "q": "列表尾部追加在容量不足时要整体复制，为什么仍算摊还常数时间？",
        "options": [
          "因为复制操作在编译层完成，耗时可忽略不计",
          "因为容量按比例增长，复制成本被后续多次追加摊薄",
          "因为只在列表为空时复制一次，之后容量固定不变",
          "因为追加会先插入占位符，复制推迟到读取时才发生"
        ],
        "answer": 1,
        "explain": "A 把复制当成免费操作，实际成本与元素数成正比；C 说错了触发条件，容量耗尽时都会扩容；D 描述的延迟复制并不存在，追加需要立即可用的连续空间。B 描述了按比例增长带来的几何级数摊还。",
        "tag": "principle"
      },
      {
        "id": "08-01-05-o3",
        "q": "下面这段代码在十万条数据上极慢，最该改的地方是？\nseen = []\nfor item in data:\n    if item not in seen:\n        seen.append(item)",
        "options": [
          "把 seen 换成双端队列，提升两端插入的速度",
          "把追加改成头部插入，减少尾部容量压力",
          "把 seen 换成集合，把每次线性查找降到平均常数时间",
          "给循环加上下标枚举，省掉迭代器的额外开销"
        ],
        "answer": 2,
        "explain": "A 换了结构却没改查找方式，成员判断在双端队列上仍是线性；B 把插入改到头部，每次插入反而变成线性；D 只加了下标，与查找成本无关。C 直接消除了内层线性扫描，是唯一把总工作量降下来的改法。",
        "tag": "pitfall"
      },
      {
        "id": "08-01-05-o4",
        "q": "执行下面代码，输出是什么？\nfrom collections import deque\nd = deque([1, 2, 3])\nd.appendleft(0)\nd.pop()\nprint(list(d), d[0])",
        "options": [
          "[1, 2, 3] 1，因为双端队列不支持左端插入",
          "[0, 1, 2, 3] 0，因为右端弹出不会真正删除元素",
          "[0, 1, 2] 1，因为取下标时跳过了第一个元素",
          "[0, 1, 2] 0，左端插入与右端弹出各生效一次"
        ],
        "answer": 3,
        "explain": "A 假设左端插入不存在，而双端队列正是为此设计；B 多留了被弹出的三，弹出不会把元素还回来；C 把下标算错，第一个元素就是零。D 与实测一致：左端插入、右端弹出各一次后剩三个元素。",
        "tag": "practice"
      },
      {
        "id": "08-01-05-o5",
        "q": "要维护一个滑动窗口，频繁在两端增删，并且每一步都要拿到窗口内最小值，哪种组合最合适？",
        "options": [
          "列表加排序，每次取最小值前对整个窗口重排一遍",
          "双端队列存窗口元素，另用单调队列维护最小值",
          "集合存窗口元素，取最小值时调用内置最小值函数",
          "字典按元素计数，取最小值时遍历全部键"
        ],
        "answer": 1,
        "explain": "A 每次排序的代价是线性的对数倍乘积，滑动一步就付一次；C 去掉了重复元素，无法表达窗口内的重复计数；D 要靠遍历找最小，单次仍是线性且键必须可哈希。B 用双端队列保持两端操作常数时间，单调队列让最小值查询摊还常数时间。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "08-01-05-s1",
        "task": "写一个基准脚本，对同一份数据分别用列表与集合做数千次成员判断并输出耗时比值，再对比列表头部弹出与双端队列左端弹出的成本。",
        "scaffold": "import timeit\nfrom collections import deque\n\nSIZE = 1000\nROUNDS = 5000\n\nvalues = list(range(SIZE))\nvalues_set = set(values)\nprobes = [i % (SIZE * 2) for i in range(ROUNDS)]\n\n\ndef membership_in_list():\n    hits = 0\n    for probe in probes:\n        if probe in values:\n            hits += 1\n    return hits\n\n\ndef membership_in_set():\n    hits = 0\n    for probe in probes:\n        if probe in values_set:\n            hits += 1\n    return hits\n\n# 第一步：补两个队列实现的函数，各自在函数内建数据\n# 第二步：用 timeit 各测三轮取最小值\n# 第三步：打印两组耗时与比值",
        "solution": "import timeit\nfrom collections import deque\n\nSIZE = 1000\nROUNDS = 5000\n\nvalues = list(range(SIZE))\nvalues_set = set(values)\nprobes = [i % (SIZE * 2) for i in range(ROUNDS)]\n\n\ndef membership_in_list():\n    hits = 0\n    for probe in probes:\n        if probe in values:\n            hits += 1\n    return hits\n\n\ndef membership_in_set():\n    hits = 0\n    for probe in probes:\n        if probe in values_set:\n            hits += 1\n    return hits\n\n\ndef pop_front_list(size):\n    items = list(range(size))\n    for _ in range(size):\n        items.pop(0)\n\n\ndef popleft_deque(size):\n    items = deque(range(size))\n    for _ in range(size):\n        items.popleft()\n\n\ndef bench(func, *args, repeat=3):\n    timer = timeit.Timer(lambda: func(*args))\n    return min(timer.repeat(repeat=repeat, number=1))\n\n\ndef main():\n    t_list = bench(membership_in_list)\n    t_set = bench(membership_in_set)\n    print(f'list membership : {t_list:.4f}s')\n    print(f'set  membership : {t_set:.4f}s')\n    print(f'ratio           : {t_list / t_set:.1f}x')\n\n    t_pop = bench(pop_front_list, 20000)\n    t_popleft = bench(popleft_deque, 20000)\n    print(f'list pop front  : {t_pop:.4f}s')\n    print(f'deque popleft   : {t_popleft:.4f}s')\n    print(f'ratio           : {t_pop / t_popleft:.1f}x')\n\n    assert membership_in_list() == membership_in_set()\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否测出集合版本明显快于列表版本，并说明差距来自查找方式而非数据类型",
          "能否让两个队列实现的输入在函数内部重建，避免第二次计时跑在空容器上",
          "能否用断言确认两种成员判断的命中数完全一致，排除比较口径不同",
          "能否解释小规模数据上换成集合未必更快，以及建表成本的摊薄条件"
        ],
        "hints": [
          "探针值一半在集合内一半在外，命中与未命中都会被执行到",
          "计时用的函数应当在内部创建数据，否则第二轮起容器已空，结果不可比",
          "先算清楚总比较次数，再判断换成哈希结构值不值得"
        ]
      }
    ]
  },
  "08-01-06": {
    "concept": {
      "oneLine": "浅尺寸只算对象自身，真实占用要连整张引用图一起算",
      "points": [
        "浅尺寸查询返回对象自身的字节数，列表含指针数组但不含元素对象",
        "递归求总大小要沿引用图遍历并按对象身份去重，否则共享子对象会被重复计入",
        "分配追踪记录每次分配的规模与调用栈，能给出峰值以及两份快照之间的差",
        "对象头有固定开销，容器层级越多，实际占用离净数据越远"
      ],
      "terms": [
        {
          "name": "浅尺寸",
          "def": "只统计对象自身与其直接持有的缓冲，不含被引用对象"
        },
        {
          "name": "保留尺寸",
          "def": "删掉这个对象后真正能释放的字节数，共享结构会相互抵扣"
        },
        {
          "name": "分配快照",
          "def": "按调用位置聚合的一份分配记录，可做两份之间的差异比较"
        },
        {
          "name": "对象头",
          "def": "每个对象开头的引用计数与类型指针，属于固定额外开销"
        }
      ]
    },
    "principle": {
      "body": "浅尺寸查询走的是对象自身的实现，返回它占用的字节数。对列表来说，这包含对象头与存放指针的数组，每个元素占一个指针宽度，不包含指针指向的对象。所以由同样个数的零填充的列表与由整数构造的列表，测得的值几乎相同，尽管后者多出一批整数对象；只有当值落在小整数缓存区间内时，那些整数才不需要额外分配。\n\n真实占用要沿引用图递归求和，并对同一个对象只计一次。两个容器共享同一批子对象时，逐条递归会把共享部分算两遍，这正是估算偏高的常见来源。另一个更有用的指标是保留尺寸：删掉某个对象真正能释放多少内存，它在共享结构上远小于各子对象浅尺寸之和。做容量规划时该看保留尺寸，做对象开销对比时看浅尺寸。\n\n分配追踪走的是解释器分配器的钩子，每次分配都记录规模与调用栈。它能给出当前与峰值的字节数，也能导出按文件行号聚合的分配表，再对两份快照求差，回答哪个位置涨了多少。这类信息是浅尺寸查询给不出来的，因为后者只知道单个对象多大，不知道总共有多少份、由谁分配。\n\n边界必须讲清。分配追踪看到的是解释器分配器视野内的字节，直接用内存映射建立的大块缓冲、以及外部库自己管理的内存可能不计入，必须用进程常驻内存交叉验证；追踪本身要为每次分配记录回溯，开销可观，不该在压测里长期开启。可验证的做法：对同一份数据先求各元素浅尺寸之和，再与追踪峰值对照，前者通常明显偏小；把同样数量的双精度值分别放进列表与定宽数组，跟踪峰值会稳定显示出数倍差距。",
      "source": null,
      "pitfalls": [
        "用浅尺寸查询估算整个列表的真实内存，漏掉全部元素对象，低估数倍到数十倍",
        "递归求和时不做身份去重，共享子对象被多个父对象重复计入，估算虚高",
        "把追踪峰值当成进程真实占用，忽略内存映射缓冲与外部库自管内存",
        "在压测中常驻开启分配追踪，回溯记录本身把内存与耗时一起推高"
      ]
    },
    "objective": [
      {
        "id": "08-01-06-o1",
        "q": "浅尺寸查询与分配追踪给出的数字，区别在哪里？",
        "options": [
          "前者只算对象自身，后者统计分配器记录的分配量",
          "两者完全等价，差别只在报告的单位不同",
          "前者包含全部子对象，后者只统计最顶层的对象",
          "后者只能统计编译扩展的分配，前者只管纯 Python 对象"
        ],
        "answer": 0,
        "explain": "B 把两种口径当成单位差异，实际统计范围不同；C 说反了，浅尺寸恰恰不含被引用对象；D 与事实相反，分配追踪走的是解释器分配器。A 点出了对象自身大小与分配记账之间的本质区别。",
        "tag": "concept"
      },
      {
        "id": "08-01-06-o2",
        "q": "两个元素个数相同、只是一个用零填充一个用整数构造的列表，浅尺寸几乎相同，原因是？",
        "options": [
          "整数对象比指针小，两者刚好抵消",
          "浅尺寸只算对象头与指针数组，不含元素对象",
          "整数构造的列表会自动回收元素，不占额外内存",
          "小整数缓存让两种写法共用同一批整数对象"
        ],
        "answer": 1,
        "explain": "A 假设元素大小被计入，而指针数组只存地址；C 说整数被回收，实际它们仍被列表引用；D 只解释了缓存区间内的值，超出区间的整数并未缓存。B 才是原因：两者承载的指针数量相同，元素对象不在计算范围内。",
        "tag": "principle"
      },
      {
        "id": "08-01-06-o3",
        "q": "有人对嵌套结构做递归求和，得到明显偏大的数字，最可能的原因是什么？",
        "options": [
          "递归深度不够，漏掉了深层的子对象",
          "浮点累加顺序不同，导致结果系统性偏移",
          "共享子对象被重复计数，没有按身份去重",
          "查询函数对字典返回了双倍的字节数"
        ],
        "answer": 2,
        "explain": "A 会导致偏小而不是偏大；B 描述的误差只有几分之一字节的量级，无法解释明显偏大；D 属于对实现的猜测，查询并不翻倍返回。C 符合典型症状：同一批子对象被多个父容器引用时，逐条递归会重复累加。",
        "tag": "pitfall"
      },
      {
        "id": "08-01-06-o4",
        "q": "在 64 位 CPython 上执行下面代码，三个值的关系是什么？\nimport sys\nprint(sys.getsizeof([]), sys.getsizeof([1]), sys.getsizeof([1, 2]))",
        "options": [
          "后两个各比前一个多一个指针宽度的字节",
          "三者相等，因为空列表也预留了元素槽位",
          "第一个最小，后两个相等，因为整数被缓存",
          "三个值依次翻倍，容量按几何级数扩展"
        ],
        "answer": 0,
        "explain": "B 假设空列表已预留槽位，实际空列表的指针数组长度为 0；C 混淆了整数是否缓存与列表自身大小，缓存不改变指针数组长度；D 描述的是扩容策略，不是当前的浅尺寸。A 与实测一致：每个槽位是一个指针宽度。",
        "tag": "practice"
      },
      {
        "id": "08-01-06-o5",
        "q": "一个离线脚本要处理五千万个双精度浮点值并求和，内存上限五百兆，最合适的存储方式是？",
        "options": [
          "普通浮点列表，遍历时逐个累加",
          "高精度十进制对象列表，保证结果精确",
          "分块嵌套列表，用小分块控制单块规模",
          "定宽双精度数组，按块读取后分段求和"
        ],
        "answer": 3,
        "explain": "A 的列表为每个值建独立对象，仅元素就远超上限；B 换成十进制对象后单个更大、运算更慢；C 只改变了组织方式，元素对象总量并未减少。D 用连续双精度缓冲，每元素固定八个字节，配合分块求和可控峰值。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "08-01-06-s1",
        "task": "写脚本用浅尺寸查询与分配追踪两种口径测量一百万个浮点值存成列表与定宽数组的占用，输出两种数字并解释差异来源。",
        "scaffold": "import array\nimport sys\nimport tracemalloc\n\nCOUNT = 1000000\n\n\ndef build_list():\n    return [float(i) for i in range(COUNT)]\n\n\ndef build_array():\n    return array.array(\"d\", (float(i) for i in range(COUNT)))\n\n\ndef traced_peak(func):\n    tracemalloc.start()\n    obj = func()\n    current, peak = tracemalloc.get_traced_memory()\n    tracemalloc.stop()\n    return obj, current, peak\n\n# 第一步：打印单个浮点与一千项列表的浅尺寸\n# 第二步：两种容器各自测追踪峰值\n# 第三步：输出峰值与比值，并解释为什么浅尺寸偏小",
        "solution": "import array\nimport sys\nimport tracemalloc\n\nCOUNT = 1000000\n\n\ndef build_list():\n    return [float(i) for i in range(COUNT)]\n\n\ndef build_array():\n    return array.array(\"d\", (float(i) for i in range(COUNT)))\n\n\ndef traced_peak(func):\n    tracemalloc.start()\n    obj = func()\n    current, peak = tracemalloc.get_traced_memory()\n    tracemalloc.stop()\n    return obj, current, peak\n\n\ndef shallow_report():\n    sample = [float(i) for i in range(1000)]\n    print('one float      :', sys.getsizeof(sample[0]))\n    print('list of 1000   :', sys.getsizeof(sample))\n    total = sys.getsizeof(sample) + sum(\n        sys.getsizeof(value) for value in sample\n    )\n    print('list plus items:', total)\n\n\ndef main():\n    shallow_report()\n    list_obj, list_current, list_peak = traced_peak(build_list)\n    array_obj, array_current, array_peak = traced_peak(build_array)\n\n    print('list  live MiB : {:.1f}'.format(list_current / 2 ** 20))\n    print('list  peak MiB : {:.1f}'.format(list_peak / 2 ** 20))\n    print('array live MiB : {:.1f}'.format(array_current / 2 ** 20))\n    print('array peak MiB : {:.1f}'.format(array_peak / 2 ** 20))\n    print('ratio          : {:.1f}x'.format(list_peak / array_peak))\n\n    assert len(list_obj) == len(array_obj)\n    assert list_peak > array_peak\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否分别打印浅尺寸与追踪峰值，并指出两者相差的主要来源",
          "能否算出单个元素对象的开销加上一个指针宽度，与列表总量相互印证",
          "能否说明定宽数组为何只用每元素八个字节，而列表要为每个值建独立对象",
          "能否讲清追踪结果为何要拿进程常驻内存复核，尤其在有大块外部缓冲时"
        ],
        "hints": [
          "先把一千万级别的规模降到一百万，保证脚本在两三秒内跑完",
          "追踪要包住对象的创建过程，否则峰值抓不到构造期的临时对象",
          "比较两种容器时用同一份数值序列，避免数据本身差异干扰结论"
        ]
      }
    ]
  },
  "08-02-01": {
    "concept": {
      "oneLine": "宿主靠安装元数据里的声明找到插件，而不是自己扫目录 import",
      "points": [
        "插件在 pyproject.toml 的 [project.entry-points.\"组名\"] 下声明「名字 = 模块:对象」，安装后这段声明被写进该分发包的 dist-info 元数据。",
        "宿主用 importlib.metadata.entry_points(group=...) 读元数据，拿到名字与惰性加载器，只有真正调用时才 import，启动成本与插件数量解耦。",
        "发现顺序来自元数据遍历顺序，不是宿主源码里的书写顺序，需要稳定输出就得自己按名字排序。",
        "它只解决「找到谁」，不解决「插件坏了怎么办」：单个插件导入失败必须由宿主捕获，否则一个坏扩展拖垮整个启动。"
      ],
      "terms": [
        {
          "name": "entry point group",
          "def": "一组插件声明的命名空间，组名就是宿主与插件之间唯一的契约字符串"
        },
        {
          "name": "importlib.metadata",
          "def": "标准库里读取已安装分发包元数据的模块，插件发现走的正是它"
        },
        {
          "name": "惰性加载",
          "def": "先只取入口的名字与引用，真正需要时才导入模块，避免启动时全量加载"
        },
        {
          "name": "dist-info",
          "def": "wheel 安装时写入的元数据目录，entry_points.txt 就放在里面"
        }
      ]
    },
    "principle": {
      "body": "插件机制要解决的是「宿主先写完，别人后扩展」，两边代码不能互相 import。entry_points 把耦合点从代码挪到安装元数据：插件在 pyproject.toml 里声明组名与「名字 = 模块:对象」，构建时写进 wheel，安装后解压到该分发包的 dist-info 目录，entry_points.txt 就是一份纯文本清单。\n\n宿主的动作只有两步。先按组名向 importlib.metadata 要全部条目，此时只得到名字和「模块:对象」字符串，没有任何插件代码被执行；真正使用某个插件时，才 import_module 取出对象。这条「先发现、后加载」的分离是它优于全量导入的根本原因：装二十个插件不等于付二十次导入成本，坏插件也不会连累启动——前提是加载处做了异常隔离。\n\n设计动因在于「谁有资格回答装了什么」。宿主自己扫目录再 import，要约定目录布局、处理同名模块、猜导入顺序，插件装在别处就找不到。元数据方案把这个问题交给包管理器，宿主只读标准位置，pip 安装、可编辑安装都能被看见。\n\n失效边界有三条。可编辑安装与从源码目录运行会改变可见性，同一份代码在 venv 里能发现插件、打成 zipapp 就发现不到。元数据遍历顺序不承诺稳定，依赖顺序的初始化会在不同机器上表现不同。entry_points 只做发现不做隔离，插件导入时执行顶层代码，拥有与宿主相同的进程权限，因此只适合可信扩展。\n\n可验证结论：对同一环境连续两次遍历同一组名，条目集合相同但顺序不保证一致；把某个插件的导入改成抛异常，宿主若在加载处捕获，其余插件仍可用，不捕获则整体启动失败。",
      "source": null,
      "pitfalls": [
        "组名在宿主与插件两边写成不同字符串，插件装上了却永远发现不到，排查时容易先怀疑加载代码而白白耗掉半天。",
        "在插件模块顶层就执行注册逻辑，仅一次探测式 import 就改了全局状态，宿主还没决定用不用它。",
        "不捕获单个插件的导入异常，一个第三方插件的语法错误让整个命令行工具无法启动。"
      ]
    },
    "objective": [
      {
        "id": "08-02-01-o1",
        "q": "entry_points 与「扫描插件目录再 import」相比，最本质的差别是什么？",
        "options": [
          "前者把发现依据放在安装元数据里，后者依赖宿主编死的路径约定",
          "前者只能发现标准库模块，后者能发现任意第三方模块",
          "前者在导入时就执行插件代码，后者只在调用时执行",
          "前者不需要插件提供声明，后者必须另写配置文件"
        ],
        "answer": 0,
        "explain": "B 说反了，entry_points 正是为第三方扩展设计的，与是否标准库无关；C 把加载时机讲颠倒了，元数据发现阶段并不执行插件代码；D 也错，插件必须在元数据里显式声明组名与入口。A 正确：发现依据从「宿主猜路径」变成「包管理器记录的元数据」。",
        "tag": "concept"
      },
      {
        "id": "08-02-01-o2",
        "q": "宿主调用 importlib.metadata.entry_points(group=...) 拿到条目时，插件模块处于什么状态？",
        "options": [
          "模块已导入并执行完顶层代码，只等宿主调用",
          "只读到名字与「模块:对象」字符串，模块尚未导入",
          "模块被编译成字节码缓存，但还没有被求值",
          "模块在独立子进程里预热，宿主拿到的是进程句柄"
        ],
        "answer": 1,
        "explain": "A 把发现与加载混成一步，元数据遍历不会触发 import；C 描述的是写 .pyc 的过程，与这里无关；D 编造了并不存在的进程模型，entry_points 全在宿主进程内完成。B 正确：拿到的是惰性入口，真正的 import 发生在加载器被调用那一刻。",
        "tag": "principle"
      },
      {
        "id": "08-02-01-o3",
        "q": "插件包把组名声明成 myapp.plugins，宿主却按 myapp.plugin 查询，后果是什么？",
        "options": [
          "插件加载时报 ImportError，因为模块路径对不上",
          "宿主启动直接崩溃，元数据解析失败",
          "插件静默不出现，宿主看到的组是空的，没有任何异常",
          "pip 安装阶段就拒绝，提示组名非法"
        ],
        "answer": 2,
        "explain": "A 误判成模块导入问题，实际连加载器都没拿到；B 也不会，元数据本身合法，只是没人查这个组；D 错，pip 不校验组名的语义。C 正确：组名只是一个约定字符串，写错只表现为查不到，不抛异常，因此这类问题最难查。",
        "tag": "pitfall"
      },
      {
        "id": "08-02-01-o4",
        "q": "下面用字典模拟宿主按元数据读到的插件入口，程序输出是什么？\n\nimport importlib\n\nPLUGINS = {\"good\": \"string:capwords\", \"bad\": \"not_a_real_module_xyz:run\"}\nloaded = []\nfor name, target in PLUGINS.items():\n    mod_path, _, attr = target.partition(\":\")\n    try:\n        loaded.append(getattr(importlib.import_module(mod_path), attr))\n    except Exception as exc:\n        loaded.append(type(exc).__name__)\nprint([callable(x) for x in loaded])",
        "options": [
          "[True, False]",
          "[True, True]",
          "程序在第二个插件处抛出 ModuleNotFoundError 并退出",
          "[False, False]"
        ],
        "answer": 0,
        "explain": "B 以为异常对象也被存成可调用对象，实际存进去的是异常类名的字符串；C 忽略了 try/except 已经把异常接住，循环会继续；D 把第一个正常插件也判成失败。A 正确：第一个位置是 capwords 函数，第二个位置是字符串 ModuleNotFoundError，callable 分别为 True 与 False。",
        "tag": "practice"
      },
      {
        "id": "08-02-01-o5",
        "q": "内部平台要给多个团队提供扩展点，扩展包由各团队自己发版安装，最合适的发现方式是哪一种？",
        "options": [
          "宿主启动时递归扫描 site-packages 下所有模块，挑出带 register 函数的",
          "在配置文件里列出插件模块的绝对路径，由宿主逐个 import",
          "用环境变量传一段逗号分隔的模块名，宿主启动时解析",
          "约定一个 entry point 组，各扩展包在元数据里声明，宿主按组名读取"
        ],
        "answer": 3,
        "explain": "A 要导入所有模块才能判断，启动慢且任一坏模块都会连锁失败；B 依赖绝对路径，换机器即失效，还把部署细节泄漏给配置；C 把契约塞进环境变量，无法随包版本一起管理。D 正确：声明随包发布，宿主只读标准元数据，安装即生效。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "08-02-01-s1",
        "task": "实现一个最小插件宿主：按 entry point 组读取插件，按名字排序后逐个加载并调用 run()，单个插件失败只记录不中断，最后打印成功与失败名单。",
        "scaffold": "from importlib.metadata import entry_points\n\nGROUP = \"demo.plugins\"\n\n\ndef discover(group=GROUP):\n    \"\"\"返回按名字排序的 (name, loader) 列表。\"\"\"\n    # 在此实现发现逻辑\n    pass\n\n\ndef load_all(entries):\n    \"\"\"逐个调用 loader，返回 (ok, failed) 两个名单。\"\"\"\n    # 在此实现加载与隔离\n    pass\n",
        "solution": "\"\"\"最小插件宿主：按 entry point 组发现插件，隔离单个插件的失败。\"\"\"\nfrom importlib.metadata import entry_points\n\nGROUP = \"demo.plugins\"\n\n\ndef discover(group=GROUP):\n    \"\"\"从安装元数据读取插件入口，按名字排序返回 (name, loader) 列表。\"\"\"\n    eps = entry_points(group=group)\n    return sorted(((ep.name, ep.load) for ep in eps), key=lambda item: item[0])\n\n\ndef load_all(entries):\n    \"\"\"逐个调用 loader，成功与失败分开收集，单点失败不中断整体。\"\"\"\n    ok, failed = [], []\n    for name, loader in entries:\n        try:\n            plugin = loader()\n            runner = getattr(plugin, \"run\", plugin)\n            runner()\n        except Exception as exc:  # 插件自身的错误不该拖垮宿主\n            failed.append((name, type(exc).__name__))\n        else:\n            ok.append(name)\n    return ok, failed\n\n\ndef self_check():\n    \"\"\"用假入口验证隔离逻辑，不依赖任何已安装插件。\"\"\"\n\n    class Good:\n        def run(self):\n            return \"ok\"\n\n    class Broken:\n        def run(self):\n            raise RuntimeError(\"plugin failure\")\n\n    fake = [(\"good\", Good), (\"broken\", Broken)]\n    ok, failed = load_all(fake)\n    assert ok == [\"good\"], ok\n    assert failed == [(\"broken\", \"RuntimeError\")], failed\n    print(\"自测:\", ok, failed)\n\n\ndef main():\n    entries = discover()\n    if not entries:\n        print(f\"组 {GROUP} 下没有已安装的插件\")\n    ok, failed = load_all(entries)\n    print(\"成功:\", ok)\n    print(\"失败:\", failed)\n    self_check()\n\n\nif __name__ == \"__main__\":\n    main()\n",
        "checks": [
          "能否说明发现与加载是两步，发现阶段不会导入任何插件模块",
          "能否让某个插件抛异常时其余插件仍然正常执行",
          "能否让同名或无序的元数据遍历结果按名字稳定排序",
          "能否在没有任何插件安装时给出提示而不是直接报错"
        ],
        "hints": [
          "先确认 entry_points(group=...) 返回的对象可迭代，且每个条目都有 name 与 load。",
          "把「加载」和「调用」放进同一个 try，否则加载成功、调用失败这一类会被漏掉。",
          "排序放在 discover 里做，调用方就不必关心元数据遍历顺序。"
        ]
      }
    ]
  },
  "08-02-02": {
    "concept": {
      "oneLine": "把对象需要的协作者从外部传进来，而不是在内部自己创建",
      "points": [
        "注入的形式可以很轻：构造参数、函数参数、默认参数或一个工厂函数，Python 不依赖容器框架也能做。",
        "分层的意义是依赖方向单向：外层（接口、调度）依赖内层（领域逻辑），内层不 import 外层。",
        "注入点就是替换点，测试传假实现即可，不需要打补丁去改全局状态。",
        "代价是多一层参数传递与组装代码，装配必须集中在一处，否则替换时仍要改许多地方。"
      ],
      "terms": [
        {
          "name": "组合根",
          "def": "应用启动时集中创建依赖并完成装配的那一处代码，其它地方只接收不创建"
        },
        {
          "name": "协作者",
          "def": "一个对象为完成工作而调用的另一个对象，注入就是把它从外部交进来"
        },
        {
          "name": "依赖方向",
          "def": "谁 import 谁；分层要求单向指向更稳定的内层，避免形成环"
        },
        {
          "name": "测试替身",
          "def": "测试中顶替真实协作者的对象，通过注入点塞入，行为可控且可断言"
        }
      ]
    },
    "principle": {
      "body": "依赖注入常被误解成框架功能，它其实只做一件事：不要在函数体里创建协作者。写成 def report(rows): client = HttpClient() 时，函数的正确性同时绑定了网络、超时、重试与证书，测试它必须真的发请求。改成 def report(rows, client) 后，函数只声明「我需要一个能取数的东西」，创建责任上移到调用方。\n\n机制上是控制反转：调用方不再决定用哪个实现，由更外层选择后传入，替换成本从「改函数体」降到「换一个参数」。测试传记录调用的假对象，线上传真实客户端，代码路径完全一致，唯一变动的是装配处。这也比 monkeypatch 可靠：补丁改的是进程内共享的全局状态，测试之间互相污染，而注入改的是局部参数，作用域天然收敛。\n\n分层与注入是同一件事的两个视角。注入点通常落在层边界上：路由层持有领域服务，领域服务持有仓储接口，仓储实现持有连接。依赖方向必须单向，内层不 import 外层，否则层次退化成目录分类——上层改一个字段，内层跟着编译期报错，就说明方向反了。\n\n失效边界要说清。注入不等于让每个函数都收一堆参数，那只是把复杂度从创建挪到传递。需要注入的是跨边界且有副作用的协作者：网络、时钟、随机源、文件、外部服务；纯计算函数直接 import 更省事。另一个边界是组装点分散：每个模块各自 new 一部分，替换时要改多处，注入收益被抵消，装配要收敛到组合根。\n\n可验证结论：把同一业务函数在测试中传入假协作者，若断言只依赖函数自身逻辑就能通过，说明依赖已被外部化；反之测试仍需联网或打补丁，说明注入点没找对，通常是因为函数内部还留着一处隐式创建。",
      "source": null,
      "pitfalls": [
        "把连接或 HTTP 客户端做成模块级单例再当默认参数传，测试里改不动，因为对象在导入时就建好了。",
        "只注入了一半，函数体里又临时创建一个，替换点形同虚设，问题恰好出现在没注入的那一半。",
        "为注入引入容器并给每个类注册一遍，装配比业务代码还长，维护成本超过收益。"
      ]
    },
    "objective": [
      {
        "id": "08-02-02-o1",
        "q": "依赖注入与「用 monkeypatch 在测试里替换全局变量」的核心区别是什么？",
        "options": [
          "前者改的是参数传递路径，后者改的是进程内全局状态",
          "前者只在生产环境生效，后者只在测试环境生效",
          "前者必须依赖第三方容器，后者不需要任何工具",
          "前者替换的是实现类型，后者替换的是函数返回值"
        ],
        "answer": 0,
        "explain": "B 把使用场景说死了，注入在生产里同样存在，只是装配处不同；C 错，构造参数与函数参数就够，容器不是必要条件；D 混淆了替换对象，两者替换的都是实现。A 正确：注入把选择权交给调用方，补丁改的是共享全局，后者会跨测试泄漏。",
        "tag": "concept"
      },
      {
        "id": "08-02-02-o2",
        "q": "把 def report(rows) 改成 def report(rows, client) 后，可测试性提升的直接原因是什么？",
        "options": [
          "函数变短了，执行路径更少",
          "函数不再负责创建协作者，创建时机从调用内挪到了调用前",
          "参数变多后 Python 会自动做类型检查",
          "函数从同步变成可以并发执行"
        ],
        "answer": 1,
        "explain": "A 只是代码长度的偶然变化，与可替换性无关；C 错，Python 运行时不会因为参数变多而校验类型；D 无依据，注入不改变执行模型。B 正确：创建被移出函数体，测试可以在调用前塞进一个行为可控的假协作者。",
        "tag": "principle"
      },
      {
        "id": "08-02-02-o3",
        "q": "某服务在 __init__ 收了一个 clock 参数，但超时判断里又写了 time.time()，测试会怎样？",
        "options": [
          "测试仍然可控，因为注入的 clock 会覆盖 time.time",
          "测试可控，只要把 time 模块也打成补丁即可",
          "超时分支依赖真实时钟，注入只覆盖一部分，测试出现偶发失败",
          "代码会直接抛 TypeError，因为 time 未被注入"
        ],
        "answer": 2,
        "explain": "A 错，注入的 clock 只是普通参数，不会改写模块函数；B 虽然能靠补丁救，但那说明注入点没做完整，属于绕过而非解决；D 也不成立，time.time() 是正常调用。C 正确：一半时间来自注入、一半来自真实时钟，这类混合依赖最难复现。",
        "tag": "pitfall"
      },
      {
        "id": "08-02-02-o4",
        "q": "下面代码的输出是什么？\n\nclass FakeClock:\n    def __init__(self):\n        self.calls = 0\n\n    def now(self):\n        self.calls += 1\n        return self.calls\n\nclass Service:\n    def __init__(self, clock):\n        self.clock = clock\n\n    def tick(self):\n        return self.clock.now() * 10\n\nclock = FakeClock()\nsvc = Service(clock)\nprint(svc.tick(), svc.tick(), clock.calls)",
        "options": [
          "10 10 2",
          "10 20 1",
          "10 10 1",
          "10 20 2"
        ],
        "answer": 3,
        "explain": "A 假设每次 now() 返回同一个值，但假对象每次自增；B 把调用次数记成一次，tick 实际调了两次；C 两处都错。D 正确：tick 每次都调用注入对象的 now()，返回 1 与 2，乘 10 得 10 与 20，计数为 2。",
        "tag": "practice"
      },
      {
        "id": "08-02-02-o5",
        "q": "一个纯字符串处理模块要被另一个模块调用，下面哪种做法最合适？",
        "options": [
          "直接 import 该模块的函数，因为它是无状态纯计算",
          "抽一个接口类，再写工厂与注册表，方便以后换实现",
          "通过构造函数把函数对象传进去，保证任何情况都能替换",
          "用环境变量决定运行时加载哪个实现"
        ],
        "answer": 0,
        "explain": "B 为没有变化预期的纯函数造接口，多出的层次只增加阅读成本；C 过度设计，纯函数没有副作用，替换需求并不存在；D 把选择推到部署期，反而更难追踪。A 正确：注入的价值在跨边界副作用，纯计算直接 import 最省事。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "08-02-02-s1",
        "task": "把一个在内部创建 HTTP 客户端的报表函数改成依赖注入形式，并写假客户端验证成功与超时两条分支，全程不联网。",
        "scaffold": "class ReportService:\n    def __init__(self):\n        # 在这里接收协作者\n        pass\n\n    def fetch_rows(self, url, timeout=5):\n        \"\"\"从 url 取回行数据，上游超时则抛 TimeoutError。\"\"\"\n        # 在此实现\n        pass\n\n\nclass FakeClient:\n    def get(self, url, timeout=5):\n        return {\"rows\": [1, 2, 3]}\n",
        "solution": "\"\"\"报表服务：协作者从外部注入，测试用假客户端顶替真实 HTTP。\"\"\"\n\n\nclass ReportService:\n    def __init__(self, client):\n        self.client = client\n\n    def fetch_rows(self, url, timeout=5):\n        payload = self.client.get(url, timeout=timeout)\n        return list(payload[\"rows\"])\n\n\nclass FakeClient:\n    def __init__(self, payload=None, error=None):\n        self.payload = payload\n        self.error = error\n        self.calls = []\n\n    def get(self, url, timeout=5):\n        self.calls.append((url, timeout))\n        if self.error is not None:\n            raise self.error\n        return self.payload\n\n\ndef main():\n    ok_client = FakeClient(payload={\"rows\": [1, 2, 3]})\n    svc = ReportService(ok_client)\n    assert svc.fetch_rows(\"/rows\") == [1, 2, 3]\n    assert ok_client.calls == [(\"/rows\", 5)]\n\n    slow_client = FakeClient(error=TimeoutError(\"upstream timeout\"))\n    svc2 = ReportService(slow_client)\n    try:\n        svc2.fetch_rows(\"/rows\", timeout=1)\n    except TimeoutError as exc:\n        print(\"超时分支被触发:\", exc)\n    else:\n        raise AssertionError(\"超时分支没有抛出\")\n\n    print(\"注入点验证通过\")\n\n\nif __name__ == \"__main__\":\n    main()\n",
        "checks": [
          "能否让 ReportService 在构造时接收客户端，且类内不再出现客户端类名",
          "能否用假客户端覆盖成功与超时两条分支，全程不联网",
          "能否断言 url 与 timeout 按预期传给了协作者",
          "能否说明记录 calls 比只看返回值更能定位参数错误"
        ],
        "hints": [
          "先把创建客户端那一行从方法里删掉，改成构造参数。",
          "假客户端只需实现真实客户端被用到的那一个方法，不必继承。",
          "超时分支用 try/except 断言，而不是仅凭日志判断。"
        ]
      }
    ]
  },
  "08-02-03": {
    "concept": {
      "oneLine": "模式是解法骨架，Python 用函数与协议承载它，多数情况不需要类层次",
      "points": [
        "策略在 Python 里通常就是一个可调用对象：传函数、传偏函数，或用字典把名字映射到函数。",
        "适配器负责把第三方接口对齐成本项目形状，改动集中在边界一处，不会外溢到业务。",
        "模板方法可以用接收钩子函数的高阶函数实现，不必为每个变体新建子类。",
        "模式的目的是降低变化成本；若引入后改动点反而变多，说明照搬了别的语言的实现形态。"
      ],
      "terms": [
        {
          "name": "策略",
          "def": "把可互换的算法抽成参数传进来，调用方按场景选择，运行时可替换"
        },
        {
          "name": "适配器",
          "def": "把外部接口翻译成本项目期望的形状，让改动只发生在边界一层"
        },
        {
          "name": "模板方法",
          "def": "固定流程骨架、留出可变步骤，Python 里常用回调参数代替继承"
        },
        {
          "name": "可调用对象",
          "def": "函数、方法或实现 __call__ 的实例，都能直接当作策略使用"
        }
      ]
    },
    "principle": {
      "body": "设计模式与语言无关，但落地形态强依赖语言表达力。策略模式在静态语言里需要接口加若干实现类，因为传入类型必须在编译期确定；Python 传的是对象引用，只要求「有这个方法」，最轻的实现就是一个函数。sorted(items, key=lambda r: r.age) 已经是最小策略：key 是策略，排序算法是上下文；把它写成类并实现 __call__，只在需要携带状态时才划算。\n\n适配器解决接口形状不一致。第三方 SDK 的方法名、参数顺序、异常类型都不可控，业务代码若直接调用，供应商换版就是全项目改。做法是在边界写一层薄翻译，把外部形状换成项目内统一形状，并在这里做异常归一、补默认参数、字段改名。判断适配器是否必要，看同一外部依赖被多少处直接 import：超过一处，边界就开始漏。\n\n模板方法的动机是「流程固定、步骤可变」。Java 里它表现为抽象父类加受保护的钩子方法，因为无法传函数；Python 里同一个东西可以是一个高阶函数，形如 run_pipeline(load, transform, save)。继承式写法仍有用：当步骤之间要共享大量中间状态时，把状态放在实例上比在参数里传来传去更清楚。\n\n失效边界有两处。模式不是质量指标：一个只被调用一次、没有第二个实现的策略，等于给代码加了一层间接，读代码的人要多跳一次才看到真正的逻辑。Python 的协议是隐式的，「实现了接口」没有编译期保证，改了策略签名不会有任何提示，必须靠类型注解或测试兜住。\n\n可验证结论：若删掉某个抽象层后，调用处只改一行、测试全绿，这层抽象大概率是负债；若删掉后要改三处以上，说明它确实在承担变化隔离。",
      "source": null,
      "pitfalls": [
        "把所有 if/elif 都改写成策略字典，只有两个分支时反而更难读，调试还得来回跳文件。",
        "适配器只改方法名而不归一异常类型，上游换个异常类就直接穿透到业务层。",
        "为每个变体建一个只有一个方法的类，注册表越来越长，实际差异只是一个参数。"
      ]
    },
    "objective": [
      {
        "id": "08-02-03-o1",
        "q": "在 Python 里实现策略模式，最小可行的载体是什么？",
        "options": [
          "一个带 __call__ 的类，且必须继承统一基类",
          "一个可调用对象，函数、lambda 或偏函数都算",
          "一个抽象基类，配 register 装饰器注册实现",
          "一个只暴露 execute 方法的数据类"
        ],
        "answer": 1,
        "explain": "A 增加了不必要的类与继承约束，Python 不要求策略共享基类；C 是注册机制，不是策略载体；D 把策略窄化成单方法类，正是照搬静态语言形态。B 正确：只要可调用就能当策略，普通函数已经满足全部条件。",
        "tag": "concept"
      },
      {
        "id": "08-02-03-o2",
        "q": "把策略写成函数而不是写成实现某接口的类，选型的真实依据是什么？",
        "options": [
          "函数没有类型而类有类型，所以类更安全",
          "函数调用更快，因为它跳过了属性查找",
          "两者都是对象，差别在是否需要共享状态与配置",
          "函数不能被序列化，类一定可以"
        ],
        "answer": 2,
        "explain": "A 混淆了类型的存在与校验，两者都有类型，运行时都不做强校验；B 的差别属于解释器实现细节，不构成选型依据；D 说反了，普通类实例默认也不能直接序列化。C 正确：需要携带配置或统计信息时用实例，纯算法直接传函数更省。",
        "tag": "principle"
      },
      {
        "id": "08-02-03-o3",
        "q": "某项目的适配层只改方法名，第三方抛 SDKTimeout 时直接冒到业务层，根因是什么？",
        "options": [
          "适配层没有把外部异常归一成本项目的异常类型",
          "业务层没有捕获所有 Exception，应该加裸 except",
          "第三方 SDK 版本太旧，升级即可解决",
          "适配层应该继承第三方客户端才能拿到异常"
        ],
        "answer": 0,
        "explain": "B 用裸 except 只会把问题藏起来，调用方仍然无法区分超时与业务错误；C 把接口契约问题当成版本问题；D 继承会把外部实现绑得更死。A 正确：适配器的职责之一就是异常归一，否则「唯一改动点」这个承诺在错误路径上失效。",
        "tag": "pitfall"
      },
      {
        "id": "08-02-03-o4",
        "q": "下面代码输出什么？\n\nPRICING = {\n    \"normal\": lambda total: total,\n    \"vip\": lambda total: total * 0.9,\n}\n\ndef checkout(total, plan):\n    return round(PRICING.get(plan, PRICING[\"normal\"])(total), 2)\n\nprint(checkout(100, \"vip\"), checkout(100, \"unknown\"))",
        "options": [
          "90.0 90.0",
          "抛出 KeyError 异常并中断程序",
          "90.0 None",
          "90.0 100"
        ],
        "answer": 3,
        "explain": "A 以为未知方案会沿用上一个分支，实际每次都按传入的 plan 重新选择；B 忽略了 get 的默认值已经兜住未知键；C 误判默认值是空值，实际默认落到 normal 策略。D 正确：vip 打九折得 90.0，未知方案回落到 normal 得 100。",
        "tag": "practice"
      },
      {
        "id": "08-02-03-o5",
        "q": "上传流程固定为「校验、压缩、上传、写记录」，只有压缩算法会变，怎么组织最合适？",
        "options": [
          "为流程建抽象基类，四个步骤各留抽象方法，子类实现压缩",
          "写成接收 compress 回调的单个函数，其余三步写死在函数体",
          "把四个步骤各封成一个类，用责任链串起来",
          "用一个配置项切换 if/elif 分支调用不同压缩函数"
        ],
        "answer": 1,
        "explain": "A 为只有一个可变点建四个抽象方法，其它三步还得在每个子类重复；C 把顺序固定的流程拆成链，额外引入传递协议；D 把选择散进条件分支，新增算法就要改这个函数。B 正确：模板方法在 Python 里就是一个高阶函数，可变步骤做参数，骨架留在函数体。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "08-02-03-s1",
        "task": "写一个文本清洗管道：固定「读取、清洗、写出」骨架，清洗步骤用可调用对象注入，并实现无状态与带状态两种可互换策略。",
        "scaffold": "def run_pipeline(source, clean, sink):\n    \"\"\"固定骨架：读 source，逐条 clean，写 sink，返回写出条数。\"\"\"\n    # 在此实现\n\n\ndef strip_clean(line):\n    return line.strip()\n\n\nclass DedupClean:\n    \"\"\"带状态策略：重复行返回 None，由管道跳过。\"\"\"\n\n    def __init__(self):\n        self.seen = set()\n\n    def __call__(self, line):\n        # 在此实现\n        ...\n",
        "solution": "\"\"\"文本清洗管道：骨架固定，清洗步骤以可调用对象注入。\"\"\"\n\n\ndef run_pipeline(source, clean, sink):\n    count = 0\n    for line in source:\n        cleaned = clean(line)\n        if cleaned is None:\n            continue\n        sink(cleaned)\n        count += 1\n    return count\n\n\ndef strip_clean(line):\n    return line.strip() or None\n\n\nclass DedupClean:\n    \"\"\"带状态策略：重复行返回 None，由管道跳过。\"\"\"\n\n    def __init__(self):\n        self.seen = set()\n\n    def __call__(self, line):\n        text = line.strip()\n        if not text or text in self.seen:\n            return None\n        self.seen.add(text)\n        return text\n\n\ndef main():\n    raw = [\"  a \", \"\", \"b\", \"a\", \"  b  \"]\n\n    plain = []\n    n1 = run_pipeline(raw, strip_clean, plain.append)\n    print(\"strip:\", n1, plain)\n\n    unique = []\n    dedup = DedupClean()\n    n2 = run_pipeline(raw, dedup, unique.append)\n    print(\"dedup:\", n2, unique)\n\n    assert n1 == 4, n1\n    assert unique == [\"a\", \"b\"], unique\n\n\nif __name__ == \"__main__\":\n    main()\n",
        "checks": [
          "能否在不改 run_pipeline 的前提下替换成另一个清洗策略",
          "能否让带状态的策略在多次调用间正确累积、且不同实例互不干扰",
          "能否用 None 表示「跳过」并让管道统一处理，而不是在管道里写判断分支",
          "能否说明为什么这里不必要为策略建抽象基类"
        ],
        "hints": [
          "管道只负责流程，任何「保留还是丢弃」的判断都交给策略返回 None 或文本。",
          "带状态的策略把状态放实例属性，别用闭包外的可变默认参数。",
          "先写两个策略再回填管道，能更早发现骨架里缺了哪一步。"
        ]
      }
    ]
  },
  "08-02-04": {
    "concept": {
      "oneLine": "只有一个实现、且没有真实变化预期时，多一层间接只增加成本",
      "points": [
        "判断标准不是代码是否重复，而是变化是否真的到来：一个实现、没有第二条变化轴，抽象就没有服务对象。",
        "错误的抽象比重复更贵：重复改两处是线性成本，错接口要改全部实现、全部调用方与测试替身。",
        "「将来可能换」不算变化预期，能说出替换对象与触发事件才叫预期。",
        "保持具体并在测试里固化行为，第二次变化真正出现时再提取，边界来自真实差异。"
      ],
      "terms": [
        {
          "name": "过早抽象",
          "def": "在第二个实现出现前就造出接口与间接层，用想象的变化换真实的复杂度"
        },
        {
          "name": "变化轴",
          "def": "一个会独立变化的方向，接入哪家支付与怎么计费属于两条不同的轴"
        },
        {
          "name": "间接层成本",
          "def": "多一次跳转、多一个文件、多一处要同步修改的位置，读代码的人要额外跳一步"
        },
        {
          "name": "规则三次",
          "def": "同一段逻辑出现第三次时才提取，前两次的差异还不足以看清抽象边界"
        }
      ]
    },
    "principle": {
      "body": "抽象的成本结构与重复不同。重复是线性的：两处相同的代码，改的时候改两遍，成本可预测，测试与报错都能指出遗漏。抽象是超线性的：接口一旦定下来，所有实现、所有调用方、所有测试替身都对齐到它，后来发现边切错了，要动的是一整片。判断该不该抽象，本质是在比较「未来重复的次数」与「改错接口的代价」。\n\n判据可以落到两条。现在有几个实现？只有一个时，接口的每一行都是为想象服务。有没有第二条独立变化轴？如果两个变体的差异只是一个常量或一个布尔开关，那是配置，不是策略，加一层多态等于拿结构去表达参数。\n\n「以后可能要换」几乎总是伪需求，它无法被证伪。可操作的写法是把预期写具体：换成什么、由什么事件触发、在哪个迭代落地；写不出来就是对未知的焦虑。真正会到来的变化有外部信号：第二个供应商的报价单、第二个部署环境的需求。\n\n保持具体也有正面收益。具体实现没有中间层，异常栈更短、调试更直接；测试直接测真实路径，不必先造替身再验证替身。把这些测试留下，它们就是将来提取抽象时的行为基线：重构后测试不改，说明抽象没改变语义。\n\n提取时机可以靠信号触发：同一段逻辑第三次出现、同一处改动连续两个迭代都要动、第二个实现真的进入排期。到那时再提取，边界来自真实差异，接口的每个方法都有对应调用方。\n\n可验证结论：把某层抽象临时删掉，若调用处只改一两行、测试全部通过，这层抽象是负债；若删掉后要改三处以上并新增条件分支，它在承担真实的变化隔离。",
      "source": null,
      "pitfalls": [
        "给只有一个实现的模块加接口与工厂，读代码时要在三个文件间跳转才能看到真正的逻辑。",
        "用「将来要支持多数据库」当理由，结果两年只接了 MySQL，抽象层还挡住了数据库专属能力。",
        "把差异只有一个常量的两个实现拆成两个类，配置被写进类型系统，改参数就得改代码。"
      ]
    },
    "objective": [
      {
        "id": "08-02-04-o1",
        "q": "「代码有重复就应当抽象」这个说法的问题出在哪？",
        "options": [
          "重复本身不产生成本，只有超过三行才值得处理",
          "重复是线性成本，错误抽象的改错代价覆盖全部实现与调用方",
          "抽象只对库作者有效，业务代码不该使用",
          "重复在运行时更慢，抽象能提升性能"
        ],
        "answer": 1,
        "explain": "A 用行数当唯一标准，忽略了变化频率与变化轴；C 把所有抽象一刀切掉，业务代码同样需要边界；D 把结构问题说成性能问题，抽象通常还会多一次调用。B 正确：比较的是两种成本结构，不是「重复好」或「抽象好」。",
        "tag": "concept"
      },
      {
        "id": "08-02-04-o2",
        "q": "为什么「以后可能要换实现」不足以支撑现在就造接口？",
        "options": [
          "因为它无法被证伪，也无法据此判断该切哪条边界",
          "因为 Python 无法在运行时替换实现",
          "因为接口一旦定义就再也不能修改",
          "因为接口会增加进程的内存占用"
        ],
        "answer": 0,
        "explain": "B 与事实相反，Python 替换实现很容易；C 说绝对了，接口可以改，只是改动面大；D 把结构成本说成内存成本。A 正确：没有具体的替换对象与时间点，接口边界只能靠猜，猜错后代价由所有调用方承担。",
        "tag": "principle"
      },
      {
        "id": "08-02-04-o3",
        "q": "某项目给「消息发送」定义了抽象基类，两年里只有短信一个实现，最可能的后果是什么？",
        "options": [
          "系统稳定性下降，因为抽象层引入了额外网络调用",
          "运行时多一次继承查找，延迟明显上升",
          "短信实现的能力被接口裁剪，接入新能力时要先改抽象层",
          "代码无法通过类型检查"
        ],
        "answer": 2,
        "explain": "A 编造了抽象层发起网络调用的因果；B 把继承查找的耗时夸大到可观测级别；D 与类型检查无关，代码可以完全合法。C 正确：接口只为当时那一个实现设计，真实新能力往往落在接口外，每次扩展都要先改这层本不该动的抽象。",
        "tag": "pitfall"
      },
      {
        "id": "08-02-04-o4",
        "q": "下面代码输出什么？\n\ndef double(x):\n    return x * 2\n\nclass Base:\n    def handle(self, x):\n        raise NotImplementedError\n\nclass Doubler(Base):\n    def handle(self, x):\n        return x * 2\n\nprint(double(3) == Doubler().handle(3), len(Doubler.__mro__))",
        "options": [
          "True 2",
          "False 3",
          "抛出 NotImplementedError",
          "True 3"
        ],
        "answer": 3,
        "explain": "A 漏算 object，MRO 是 Doubler、Base、object 三层；B 误判两者结果不同，其实都是 6；C 混淆了父类方法未被调用这件事，raise 只在 Base().handle 被调用时触发。D 正确：两种写法结果相同，而类版本多出三层 MRO，功能上没有任何增益。",
        "tag": "practice"
      },
      {
        "id": "08-02-04-o5",
        "q": "某模块现在只有一个 CSV 导出实现，产品经理说以后可能要支持 Excel，本周排期已满，最合适的做法是？",
        "options": [
          "现在就抽出 Exporter 接口与工厂，避免以后改调用方",
          "保持具体函数，把导出行为写进测试，等 Excel 需求进排期再提取",
          "直接写 if/elif，用文件扩展名切换实现",
          "引入第三方导出框架，把两种格式一次做完"
        ],
        "answer": 1,
        "explain": "A 为一个未排期的需求先付结构成本，接口边界只能靠猜；C 现在只有一个实现，条件分支没有可切换的对象；D 用重依赖解决不存在的问题，还带来升级与维护面。B 正确：保持具体并把行为固化在测试里，第二次变化真正到来时再提取。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "08-02-04-s1",
        "task": "先为一个单实现导出模块补行为测试，再在测试不变的前提下提取可替换策略，并用对比断言证明提取前后输出一致。",
        "scaffold": "ROWS = [{\"id\": 1, \"name\": \"a\"}, {\"id\": 2, \"name\": \"b\"}]\n\n\ndef export(rows):\n    return \"\\n\".join(f\"{r['id']},{r['name']}\" for r in rows)\n\n\ndef test_default_format():\n    # 在这里锁住当前行为\n    ...\n\n\ndef test_unknown_format():\n    # 提取后补上：未知格式必须报错\n    ...\n",
        "solution": "\"\"\"先锁住单一实现的行为，再提取策略，测试保持不变。\"\"\"\n\nROWS = [{\"id\": 1, \"name\": \"a\"}, {\"id\": 2, \"name\": \"b\"}]\n\n\ndef export_csv(rows):\n    return \"\\n\".join(f\"{r['id']},{r['name']}\" for r in rows)\n\n\ndef export_tsv(rows):\n    return \"\\n\".join(f\"{r['id']}\\t{r['name']}\" for r in rows)\n\n\nEXPORTERS = {\"csv\": export_csv, \"tsv\": export_tsv}\n\n\ndef export(rows, fmt=\"csv\"):\n    try:\n        writer = EXPORTERS[fmt]\n    except KeyError:\n        raise ValueError(f\"不支持的格式: {fmt}\") from None\n    return writer(rows)\n\n\ndef test_default_format():\n    assert export(ROWS) == \"1,a\\n2,b\"\n\n\ndef test_explicit_csv():\n    assert export(ROWS, \"csv\") == \"1,a\\n2,b\"\n\n\ndef test_new_format_added():\n    assert export(ROWS, \"tsv\") == \"1\\ta\\n2\\tb\"\n\n\ndef test_unknown_format():\n    try:\n        export(ROWS, \"xlsx\")\n    except ValueError:\n        return\n    raise AssertionError(\"未知格式应当报错\")\n\n\ndef main():\n    for name, fn in sorted(globals().items()):\n        if name.startswith(\"test_\"):\n            fn()\n            print(\"通过\", name)\n    print(export(ROWS))\n    print(export(ROWS, \"tsv\"))\n\n\nif __name__ == \"__main__\":\n    main()\n",
        "checks": [
          "能否在提取前后保持同一组测试不变且全部通过",
          "能否说明这次提取是由真实出现的第二个实现触发，而不是假想需求",
          "能否为未知格式给出明确报错而不是静默回落到默认值",
          "能否指出如果这次改动同时加了新功能，回滚会失去什么"
        ],
        "hints": [
          "先把行为写成断言，不要先想接口长什么样。",
          "第二个实现只差分隔符时，先判断它是配置还是策略：有没有独立调用方决定这一点。",
          "提取后用同一组测试回归，测试要改就说明语义变了。"
        ]
      }
    ]
  },
  "08-02-05": {
    "concept": {
      "oneLine": "跨进程只传字节，契约测试验证的是编解码与字段约定这一层",
      "points": [
        "跨边界会丢类型：dict 变成 JSON 对象，datetime 变成字符串，Decimal 可能退化为 float。",
        "单元测试把边界替换成假对象，正好绕过序列化与反序列化，字段错误在那里看不见。",
        "契约测试双向验证：消费方的请求能被提供方解析，提供方的响应能被消费方解析。",
        "要能版本化：加可选字段通常兼容，改名与删字段属于破坏性变更，需要过渡方案。"
      ],
      "terms": [
        {
          "name": "契约",
          "def": "双方对请求与响应形状的约定，含字段名、类型、必填性与错误码"
        },
        {
          "name": "契约测试",
          "def": "用真实编解码验证双方对齐的测试，不替代单元测试，也不等于端到端"
        },
        {
          "name": "破坏性变更",
          "def": "会让旧调用方解析失败或行为改变的改动，例如删字段、改类型、改语义"
        },
        {
          "name": "消费方驱动",
          "def": "由调用方写出依赖的最小交互样本，提供方按此验证，避免实现自说自话"
        }
      ]
    },
    "principle": {
      "body": "进程内调用靠对象引用传递，跨进程只能传字节。这条落差是接口事故的源头：签名写的是 dict，序列化后变成 JSON 文本，datetime 变成 ISO 字符串，Decimal 变成 float 丢精度，None 与缺字段在多数编码里无法区分。类型注解在这一层不生效，对端可能是另一种语言，也可能只是读同一份报文的不同版本。\n\n单元测试为什么挡不住？因为替换点通常就在边界上。测试里把 HTTP 客户端换成返回预置 dict 的假对象，被测逻辑拿到的已是解析后的对象，序列化与反序列化两步完全没被执行。字段名在真实请求里被改成 user_id，假对象仍返回 user_id，测试全绿，线上对端读 user_name 得到空值。替换应发生在传输层之下，或用录制的真实报文回放，让编解码真实发生。\n\n契约测试补的正是这一段。它验证两件事：消费方构造的请求能被提供方的真实解析器接受；提供方返回的响应能被消费方的真实解析器接受。样本要来自实际抓取的报文，而非手写 JSON，因为真实报文常有多余字段、可空字段与字符串化数字。执行可以双向：消费方对着模拟服务跑，提供方拿消费方样本做回放。\n\n变更规则从契约推出。新增带默认值的可选字段通常兼容，只要双方解析器容忍未知字段；改名等于删除加新增，必须双写过渡；把 int 换成 string 最隐蔽，强类型语言直接报错，弱类型语言静默通过。契约测试应对每条规则有对应用例，让破坏性变更在合并前失败。\n\n可验证结论：把某个响应字段改名后重跑测试，若只有契约测试变红、单元测试全绿，说明替换点确实绕过了序列化；若两组都红，说明单元测试用了真实编解码，替换点位置正确。",
      "source": null,
      "pitfalls": [
        "单元测试里用假客户端返回已解析的 dict，序列化从未执行，字段改名一路绿灯到联调。",
        "契约样本手写而非录制，漏掉真实报文里的多余字段与字符串化数字，上线即解析失败。",
        "把契约测试当成端到端测试，每次都要起全链路环境，慢到没人愿意在合并前执行。"
      ]
    },
    "objective": [
      {
        "id": "08-02-05-o1",
        "q": "契约测试与单元测试在跨服务场景下的分工，下面哪种说法准确？",
        "options": [
          "契约测试替代单元测试，因为它更接近真实环境",
          "单元测试替代契约测试，只要覆盖率足够高",
          "单元测试验证内部逻辑，契约测试验证编解码与字段约定",
          "两者都验证性能指标，只是执行环境不同"
        ],
        "answer": 2,
        "explain": "A 把补充关系当成替代，契约测试不覆盖分支逻辑；B 用覆盖率掩盖替换点问题，覆盖率再高也不会执行被替换掉的序列化；D 与性能无关，两者验证的是行为与形状。C 正确：分工在验证对象上，一个管逻辑分支，一个管边界上的字节与字段。",
        "tag": "concept"
      },
      {
        "id": "08-02-05-o2",
        "q": "把 HTTP 客户端替换成返回 dict 的假对象后，为什么字段改名这类问题测不出来？",
        "options": [
          "因为假对象返回的 dict 已经跳过了序列化与反序列化",
          "因为 dict 在 Python 里不可哈希，无法被断言",
          "因为字段改名只影响数据库，不影响接口层",
          "因为假对象会缓存上一次的响应内容"
        ],
        "answer": 0,
        "explain": "B 混淆了可哈希与可断言，dict 完全可以比较；C 错，字段名正是接口层的事；D 编造了缓存行为，假对象通常无状态。A 正确：替换点落在解析之后，编码解码这两步根本没被执行，字段名错在哪一侧都看不见。",
        "tag": "principle"
      },
      {
        "id": "08-02-05-o3",
        "q": "提供方把响应里的 user_name 改成 userName，属于哪类变更，后果是什么？",
        "options": [
          "兼容变更，因为语义没变，调用方会自动适配",
          "破坏性变更，读旧字段名的调用方拿到空值或解析错误",
          "兼容变更，只要同时保留两个字段就永远安全",
          "破坏性变更，但只影响日志，不影响业务逻辑"
        ],
        "answer": 1,
        "explain": "A 把「语义相同」当成「形状相同」，程序读的是字段名不是语义；C 描述的是过渡手段而不是变更性质，双写本身也需要计划下线；D 低估了影响面，字段缺失会让业务分支拿到空值。B 正确：字段名是契约的一部分，改名等于删除加新增。",
        "tag": "pitfall"
      },
      {
        "id": "08-02-05-o4",
        "q": "下面代码输出什么？\n\nimport json\nfrom datetime import datetime, timezone\n\npayload = {\"id\": 7, \"at\": datetime(2024, 1, 1, tzinfo=timezone.utc)}\nback = json.loads(json.dumps(payload, default=str))\nprint(type(back[\"at\"]).__name__, back[\"id\"] == payload[\"id\"])",
        "options": [
          "datetime True",
          "str False",
          "抛出 TypeError，datetime 不能被序列化",
          "str True"
        ],
        "answer": 3,
        "explain": "A 期待类型被保留，但 JSON 没有日期类型，回来只能是字符串；B 误判 id 的比较，整数经过往返仍是整数；C 忽略了 default=str 已把不可序列化对象转成字符串。D 正确：跨边界后时间退化为字符串，这正是契约要显式声明时间格式的原因。",
        "tag": "practice"
      },
      {
        "id": "08-02-05-o5",
        "q": "两个团队的服务要联调，接口字段频繁调整，最该优先补的测试是哪一类？",
        "options": [
          "把单元测试覆盖率从七成提到九成",
          "加一轮人工联调，每次发版前手动点一遍",
          "用真实报文样本做双向契约测试，纳入合并门禁",
          "加压力测试，确认接口在高并发下不崩"
        ],
        "answer": 2,
        "explain": "A 覆盖率提升不改变替换点位置，序列化仍被绕过；B 人工联调不可重复，也无法在每次提交时执行；D 压测验证容量，与字段对齐无关。C 正确：频繁改字段的场景里最容易坏的是形状而不是逻辑，双向契约测试能在合并前定位是哪一侧偏离。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "08-02-05-s1",
        "task": "为用户接口写一组契约测试：用录制的报文样本验证解析器能容忍多余字段，并断言字段改名与类型漂移都会导致解析失败。",
        "scaffold": "SAMPLE = {\n    \"user_id\": 7,\n    \"user_name\": \"ada\",\n    \"created_at\": \"2024-01-01T00:00:00Z\",\n    \"extra\": {\"trace\": \"abc\"},\n}\n\n\nclass ContractError(ValueError):\n    \"\"\"报文不符合契约。\"\"\"\n\n\ndef parse_user(payload):\n    \"\"\"把报文解析成内部结构，缺字段或类型不符时抛 ContractError。\"\"\"\n    # 在此实现\n    ...\n",
        "solution": "\"\"\"用户接口的契约测试：字段形状、未知字段与类型漂移。\"\"\"\n\n\nclass ContractError(ValueError):\n    \"\"\"报文不符合契约。\"\"\"\n\n\nREQUIRED = (\"user_id\", \"user_name\", \"created_at\")\n\nSAMPLE = {\n    \"user_id\": 7,\n    \"user_name\": \"ada\",\n    \"created_at\": \"2024-01-01T00:00:00Z\",\n    \"extra\": {\"trace\": \"abc\"},\n}\n\n\ndef parse_user(payload):\n    missing = [key for key in REQUIRED if key not in payload]\n    if missing:\n        raise ContractError(\"缺少字段: \" + \", \".join(missing))\n    uid = payload[\"user_id\"]\n    if not isinstance(uid, int) or isinstance(uid, bool):\n        raise ContractError(\"user_id 应为 int，收到 \" + type(uid).__name__)\n    return {\n        \"id\": uid,\n        \"name\": payload[\"user_name\"],\n        \"at\": payload[\"created_at\"],\n    }\n\n\ndef test_accepts_sample():\n    assert parse_user(SAMPLE) == {\n        \"id\": 7,\n        \"name\": \"ada\",\n        \"at\": \"2024-01-01T00:00:00Z\",\n    }\n\n\ndef test_ignores_unknown_fields():\n    payload = dict(SAMPLE, future_field=[1, 2])\n    assert parse_user(payload)[\"id\"] == 7\n\n\ndef test_renamed_field_breaks_old_contract():\n    payload = dict(SAMPLE)\n    payload[\"userName\"] = payload.pop(\"user_name\")\n    try:\n        parse_user(payload)\n    except ContractError as exc:\n        assert \"user_name\" in str(exc)\n    else:\n        raise AssertionError(\"改名后旧解析路径不应通过\")\n\n\ndef test_wrong_type_rejected():\n    payload = dict(SAMPLE, user_id=\"7\")\n    try:\n        parse_user(payload)\n    except ContractError:\n        return\n    raise AssertionError(\"字符串 id 应被拒绝\")\n\n\ndef main():\n    for name, fn in sorted(globals().items()):\n        if name.startswith(\"test_\"):\n            fn()\n            print(\"通过\", name)\n    print(parse_user(SAMPLE))\n\n\nif __name__ == \"__main__\":\n    main()\n",
        "checks": [
          "能否用真实样本验证解析通过，而不是只测手写的理想 JSON",
          "能否证明未知字段被忽略、不会导致解析失败",
          "能否让字段改名在解析层直接失败，而不是返回缺字段的空值",
          "能否拦住字符串化的数字，避免弱类型下的静默通过"
        ],
        "hints": [
          "先列必填字段清单，缺失与类型两件事分开报错，定位更快。",
          "多余字段不要报错，兼容性正是靠容忍未知字段实现的。",
          "断言错误信息里带上出问题的字段名，联调时能省一轮沟通。"
        ]
      }
    ]
  },
  "08-02-06": {
    "concept": {
      "oneLine": "把偏离设计的代价记成有还款计划的债，让重构拆成可单独回滚的小步",
      "points": [
        "技术债是「现在省时间、以后多花时间」的一笔账，关键在记账、定价与还款节奏。",
        "重构改变结构不改变外部可观察行为，必须有行为测试作为前后可比的基线。",
        "重构与功能混在一个变更里，出问题时无法二分定位，只能整体回滚。",
        "一次只动一个维度，每一步都能单独发布与撤销，回滚单位等于风险单位。"
      ],
      "terms": [
        {
          "name": "技术债",
          "def": "为换取短期速度而接受的粗糙设计，代价是后续每次改动都要多付的成本"
        },
        {
          "name": "行为保持重构",
          "def": "只改结构不改外部行为的改动，用同一组测试在前后各跑一次来验证"
        },
        {
          "name": "可回滚",
          "def": "单次变更能被独立撤销而不必连带撤销其它改动，是拆小提交的目的"
        },
        {
          "name": "绞杀者模式",
          "def": "新旧实现并行，逐步把流量切到新实现，直到旧路径可以删除"
        }
      ]
    },
    "principle": {
      "body": "技术债容易被当成情绪，它其实是一笔可记账的结构性成本。判断某处是不是债，标准很具体：它是否让下一次改动变慢。重复的常量不是债，改起来很快；为兼容旧接口而存在的适配层是债，每次改业务都要同步改它。把债写下来：位置、成因、每次改动多付的成本、何时必须还，它就变成排期项而不是抱怨。\n\n重构的定义要卡死：外部行为不变，内部结构改变。这条定义决定验证方式——同一组测试在改动前后都要通过，且断言行为而非实现细节。若测试断言私有方法名或调用次数，重构会把测试改红，改造者顺手改测试，行为基线就断了，这时的「重构」实际是一次没有保护的改写。\n\n节奏比技巧更重要。把重构与功能塞进同一个变更，后果有两层：评审者要同时判断新逻辑是否正确、结构调整是否安全，注意力必然分散；出问题时无法二分定位，只能整体回滚，把功能一起丢掉。拆成独立提交后，每个都能单独发布、单独撤销。\n\n顺序上先加护栏再动手。护栏包括覆盖待改区域的行为测试、可对比的输入输出样本、出问题能快速切回的开关。没有护栏的重构只能靠读代码确认，风险随时间上升。有了护栏，重构可以拆成小步：改签名、改调用、删旧路径，每步都独立成立。\n\n失效边界在于「行为」的定义。性能特征、日志格式、异常类型、字段顺序都属于外部可观察行为，改掉就不是纯重构。错误信息措辞尤其容易被当成内部细节，实际常被监控与支持流程依赖。\n\n可验证结论：同一个重构拆成 N 个小提交后，若每个提交单独回退都能让测试通过，说明拆解正确；若某次回退导致测试失败，说明该提交里混入了跨提交依赖，它不该单独存在。",
      "source": null,
      "pitfalls": [
        "重构与新功能混在一个 PR，线上出问题时只能整体回退，新功能随之丢失，最后选择带病硬修。",
        "重构时顺手把断言实现细节的测试改掉，行为基线断掉，之后无法证明结构改动没改语义。",
        "把性能特征当成内部细节，重构后接口变慢，监控报警才发现，此时回滚成本已经很高。"
      ]
    },
    "objective": [
      {
        "id": "08-02-06-o1",
        "q": "「重构」与「改写」在工程定义上的分界是什么？",
        "options": [
          "重构必须用自动化工具，改写只能手工完成",
          "重构只针对函数，改写只针对模块",
          "重构保持外部可观察行为不变，改写允许行为改变",
          "重构不改变文件数量，改写必然新增文件"
        ],
        "answer": 2,
        "explain": "A 把工具当成定义，手工做也可以是重构；B 用代码粒度区分，与定义无关；D 混淆了产出形态与行为约束。C 正确：定义落在行为上，行为不变才叫重构，因此可以用同一组测试在前后各跑一次来验证。",
        "tag": "concept"
      },
      {
        "id": "08-02-06-o2",
        "q": "为什么重构要拆成能单独回滚的小提交？",
        "options": [
          "为了在出问题时能用一次回退恢复，且不牵连同时在做的功能",
          "为了让提交记录看起来更整齐",
          "因为版本控制系统对提交大小有硬上限",
          "因为小提交能自动提升测试覆盖率"
        ],
        "answer": 0,
        "explain": "B 只说了形式收益，没触及风险控制；C 编造了并不存在的限制；D 把提交粒度与覆盖率混为一谈。A 正确：回滚单位等于风险单位，提交越小，出事时的撤销范围越可控，功能分支也不会被一起丢掉。",
        "tag": "principle"
      },
      {
        "id": "08-02-06-o3",
        "q": "某次重构把接口错误信息从 timeout 改成 request timed out，而监控依赖旧字符串告警，后果是什么？",
        "options": [
          "没有影响，错误信息属于内部实现细节",
          "监控规则失配，超时不再触发告警，故障静默持续",
          "只要测试通过就没有影响",
          "会直接导致接口返回 500"
        ],
        "answer": 1,
        "explain": "A 把错误措辞当内部细节，实际它常被监控与支持流程依赖；C 忽略了测试未必覆盖监控规则，绿灯不代表外部契约没变；D 与状态码无关，接口仍会正常返回超时错误。B 正确：可观察行为包含错误信息，改动它属于契约变更，需要同步更新消费方。",
        "tag": "pitfall"
      },
      {
        "id": "08-02-06-o4",
        "q": "下面代码输出什么？\n\ndef total_v1(items):\n    s = 0\n    for it in items:\n        s += it[\"price\"] * it[\"qty\"]\n    return s\n\ndef total_v2(items):\n    return sum(it[\"price\"] * it[\"qty\"] for it in items)\n\ndata = [{\"price\": 3, \"qty\": 2}, {\"price\": 5, \"qty\": 1}]\nprint(total_v1(data) == total_v2(data), total_v2([]))",
        "options": [
          "True None",
          "False 0",
          "抛出异常，空列表上 sum 无初值",
          "True 0"
        ],
        "answer": 3,
        "explain": "A 误判空列表的返回值，sum 的默认初值是 0 而非 None；B 以为两种写法结果不同，实际都算出 11；C 混淆了 sum 与不带初值的 reduce。D 正确：两种实现结果一致，这正是行为保持重构可以用对比断言验证的原因。",
        "tag": "practice"
      },
      {
        "id": "08-02-06-o5",
        "q": "一个核心计费模块要重构，同时下周要上线新的折扣规则，怎么安排最稳妥？",
        "options": [
          "把重构与折扣规则放进同一个 PR，一次评审覆盖两件事",
          "先上线折扣规则，重构推到没有需求时再说",
          "先补行为测试并完成独立的重构提交，折扣规则基于新结构另开分支",
          "直接重写计费模块，用新实现同时满足折扣需求"
        ],
        "answer": 2,
        "explain": "A 让评审同时判断两件事，出问题时无法二分定位；B 把债无限期推迟，后续每次改折扣都要多付成本；D 重写把行为变更与结构调整叠在一起，缺少可比基线。C 正确：先建护栏再做纯重构，功能在稳定结构上单独演进，两步都能独立回滚。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "08-02-06-s1",
        "task": "为一段聚合逻辑补行为测试，然后把它拆成两个可独立回退的等价改动：先提取累加机制，再替换调用点，每步都用对比断言证明结果一致。",
        "scaffold": "ROWS = [\n    {\"dept\": \"a\", \"amount\": 10},\n    {\"dept\": \"b\", \"amount\": 5},\n    {\"dept\": \"a\", \"amount\": 7},\n]\n\n\ndef summarize_before(rows):\n    out = {}\n    for r in rows:\n        key = r[\"dept\"]\n        if key not in out:\n            out[key] = {\"count\": 0, \"total\": 0}\n        out[key][\"count\"] += 1\n        out[key][\"total\"] += r[\"amount\"]\n    return out\n\n\ndef summarize_after(rows):\n    \"\"\"第一步只提取累加逻辑，第二步再替换调用点。\"\"\"\n    # 在此实现\n    ...\n\n\ndef test_same_result():\n    # 在这里对比两个实现\n    ...\n",
        "solution": "\"\"\"行为保持重构：先建基线，再分步替换，用对比断言证明等价。\"\"\"\n\nROWS = [\n    {\"dept\": \"a\", \"amount\": 10},\n    {\"dept\": \"b\", \"amount\": 5},\n    {\"dept\": \"a\", \"amount\": 7},\n]\n\n\ndef summarize_before(rows):\n    out = {}\n    for row in rows:\n        key = row[\"dept\"]\n        if key not in out:\n            out[key] = {\"count\": 0, \"total\": 0}\n        out[key][\"count\"] += 1\n        out[key][\"total\"] += row[\"amount\"]\n    return out\n\n\ndef accumulate(out, key, amount):\n    \"\"\"把一行累加进聚合表，独立成函数便于单独回退。\"\"\"\n    bucket = out.setdefault(key, {\"count\": 0, \"total\": 0})\n    bucket[\"count\"] += 1\n    bucket[\"total\"] += amount\n    return out\n\n\ndef summarize_after(rows):\n    out = {}\n    for row in rows:\n        accumulate(out, row[\"dept\"], row[\"amount\"])\n    return out\n\n\ndef test_same_result():\n    assert summarize_before(ROWS) == summarize_after(ROWS)\n\n\ndef test_empty_input():\n    assert summarize_before([]) == summarize_after([])\n\n\ndef test_repeated_calls_are_independent():\n    summarize_after(ROWS)\n    assert summarize_after(ROWS) == summarize_before(ROWS)\n\n\ndef main():\n    for name, fn in sorted(globals().items()):\n        if name.startswith(\"test_\"):\n            fn()\n            print(\"通过\", name)\n    print(summarize_after(ROWS))\n\n\nif __name__ == \"__main__\":\n    main()\n",
        "checks": [
          "能否用同一组断言验证重构前后行为一致",
          "能否把一次重构拆成两个独立可回退的步骤，每步结束测试都通过",
          "能否说明输出顺序与错误信息为什么也算可观察行为",
          "能否指出本次改动中哪一步若混入新功能就会失去回滚能力"
        ],
        "hints": [
          "先写基线版本并用断言固定住，不要边改边写测试。",
          "把累加逻辑抽成小函数是一次独立提交，替换调用点留到下一步。",
          "对比断言两个实现输出相等，比断言具体数值更容易抓住行为变化。"
        ]
      }
    ]
  },
  "08-03-01": {
    "concept": {
      "oneLine": "把源码做成安装器可直接解压落盘的分发文件，并用干净环境验证产物",
      "points": [
        "sdist 是源码归档，安装时要在目标机器上重新构建，需要构建后端与编译器在场",
        "wheel 是已构建归档，本质是一个 zip，安装时只解压并按清单落盘，不执行构建脚本",
        "两种产物的分工由构建后端决定，构建前端只负责调用约定钩子并收集结果",
        "发布前必须把产物装进空虚拟环境验证，而不是直接跑源码目录里的那个模块"
      ],
      "terms": [
        {
          "name": "wheel 标签",
          "def": "文件名末尾的 python-abi-platform 三段，决定这个包能装到哪些解释器与平台"
        },
        {
          "name": "构建后端",
          "def": "实现出包钩子的模块，真正决定产物里放哪些文件、元数据长什么样"
        },
        {
          "name": "RECORD",
          "def": "wheel 内 dist-info 目录下的文件清单，卸载时按它逐个删除"
        },
        {
          "name": "manylinux",
          "def": "约定在较旧 glibc 上编译的 Linux 平台标签，让二进制轮子跨发行版可用"
        }
      ]
    },
    "principle": {
      "body": "装一个包时，工具先取元数据解析依赖，再到索引里找匹配当前解释器标签的 wheel。找到就下载、校验哈希、解压到 site-packages，并按包内清单记下每个文件，卸载时照单删。找不到匹配标签的 wheel，才回退到源码归档：建一个临时构建环境，装上构建所需的依赖，调用构建后端的出包钩子产出 wheel，再把产出的 wheel 走一遍上面的安装流程。\n\n这套设计的目标是「构建一次，到处安装」。带 C 扩展的包如果每次安装都现场编译，用户机器缺编译器就直接装不上；wheel 把编译结果固化，安装退化为解压。代价是平台矩阵：每个解释器版本乘每种 ABI 乘每个平台都要单独出一个文件，只有纯 Python 包才能用一个通用标签覆盖全部环境。\n\n失效点集中在「产物不等于源码目录」。出包工具收集文件靠包发现规则与数据文件声明，没声明的文件不会进产物。本地测试之所以通过，是因为导入命中的是工作目录里的源码树，而不是安装到 site-packages 的那份副本。同样，用可编辑安装去验证发布物也没意义：它装的是指回源码的链接，产物里缺什么完全看不出来。\n\n可验证的判断有两条。构建完成后用 zipfile 列出 wheel 内的全部条目，与预期的数据文件清单逐项做差集，差集为空才算齐。再新建一个空虚拟环境装进产物，打印模块的 __file__，路径必须落在 site-packages 下；如果仍指向工作目录，说明验证的其实是源码。",
      "source": null,
      "pitfalls": [
        "只在仓库根目录跑测试就发布，导入命中的是源码目录，产物缺文件也发现不了",
        "用可编辑安装验证发布物，装的是指向源码的链接，wheel 里少了什么完全看不见",
        "把带编译扩展的包打成通用标签，用户装上后在导入阶段就报二进制不兼容"
      ]
    },
    "objective": [
      {
        "id": "08-03-01-o1",
        "q": "关于源码归档与 wheel 的区别，下列说法正确的是哪一项？",
        "options": [
          "源码归档是已构建产物，安装时只需解压到 site-packages",
          "wheel 是已构建归档，安装过程不执行项目的构建脚本",
          "两者内容完全等价，只是压缩格式与后缀名不同",
          "wheel 只能由源码归档二次生成，不能直接构建出来"
        ],
        "answer": 1,
        "explain": "A 把源码归档说成了已构建产物，它恰恰要在目标机器上重新构建；C 忽略了两者在安装阶段是否执行构建这一根本差异；D 方向反了，wheel 可以单独构建。B 正确：装 wheel 只做解压与登记。",
        "tag": "concept"
      },
      {
        "id": "08-03-01-o2",
        "q": "索引里找不到匹配当前解释器标签的 wheel 时，安装工具会走哪条路径？",
        "options": [
          "直接报错，要求用户自行编译并上传一个 wheel",
          "把源码归档当作 wheel 解压，忽略标签不匹配",
          "回退到源码归档，在隔离环境里调构建后端产出 wheel 再安装",
          "跳过该依赖，继续装其余包并在结束时汇总缺失项"
        ],
        "answer": 2,
        "explain": "A 高估了工具的严格程度，源码分发本就是合法回退路径；B 会让平台相关的二进制错配；D 会破坏依赖完整性。C 描述了真实链路：取源码、建隔离构建环境、调出包钩子、再安装产出的 wheel。",
        "tag": "principle"
      },
      {
        "id": "08-03-01-o3",
        "q": "项目在仓库根目录跑测试全绿就发布，最可能漏掉哪一类问题？",
        "options": [
          "导入命中工作目录而非安装产物，产物里缺失的数据文件不会被发现",
          "在仓库根目录无法收集用例，测试其实一条都没有真正跑过",
          "发布后 wheel 会自动包含未声明的数据文件，不需要额外验证",
          "只要配置文件里写了版本号，构建过程就绝不会漏文件"
        ],
        "answer": 0,
        "explain": "B 与实际相反，根目录跑测试通常能正常收集；C 把自动包含说反了，未声明的数据文件恰恰最容易漏；D 混淆了版本声明与文件收集规则。A 才是真实后果：源码目录优先于安装目录。",
        "tag": "pitfall"
      },
      {
        "id": "08-03-01-o4",
        "q": "执行下面这段代码，输出会是什么？\nfrom pathlib import Path\nimport zipfile\nwheel = next(Path('dist').glob('*.whl'))\nwith zipfile.ZipFile(wheel) as zf:\n    names = zf.namelist()\nprint(sorted(n for n in names if n.endswith('RECORD')))",
        "options": [
          "打印 wheel 文件自身的绝对路径",
          "抛出 BadZipFile，因为 wheel 并不是 zip 格式",
          "打印空列表，清单只存在于源码归档中",
          "打印一个位于 dist-info 目录下的清单文件名"
        ],
        "answer": 3,
        "explain": "B 误判了格式，wheel 就是 zip；C 记错了位置，清单在 wheel 的 dist-info 里；A 混淆了目录检索结果与包内条目。D 正确：能列出包内条目，清单落在 dist-info 目录下。",
        "tag": "practice"
      },
      {
        "id": "08-03-01-o5",
        "q": "内部服务要发布一个纯 Python 库给几十个团队安装，最省事且可复现的做法是？",
        "options": [
          "只发源码归档，让每个使用方在自己机器上构建一遍",
          "同时发源码归档与通用 wheel，并附哈希供校验",
          "把源码压缩包放共享盘，让使用方手动解压到 site-packages",
          "只发 wheel，不提供源码归档，减少需要维护的文件"
        ],
        "answer": 1,
        "explain": "A 让使用方各自构建，环境差异直接变成支持成本；C 绕过了依赖解析与卸载记录，后续无法管理；D 丢掉了可审计的源码入口。B 覆盖两类消费者：要速度的装 wheel，要审计或改编译参数的拿源码。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "08-03-01-s1",
        "task": "写一个发布前自检脚本：用 zipfile 打开 dist 下最新的 wheel，核对必需文件是否齐全，并对每个缺失项逐条报出，最后用退出码区分通过、缺文件、环境不对三种情况。",
        "scaffold": "import sys\nimport zipfile\nfrom pathlib import Path\n\nREQUIRED = ['mypkg/__init__.py', 'mypkg/py.typed']\n\n\ndef newest_wheel(dist_dir: Path) -> Path | None:\n    # 补全：按修改时间挑出最新的 wheel\n    raise NotImplementedError\n\n\ndef missing_entries(wheel: Path, required: list[str]) -> list[str]:\n    # 补全：返回 wheel 中缺失的条目\n    raise NotImplementedError\n\n\nif __name__ == '__main__':\n    sys.exit(main())",
        "solution": "from __future__ import annotations\n\nimport sys\nimport zipfile\nfrom pathlib import Path\n\nREQUIRED = ['mypkg/__init__.py', 'mypkg/py.typed']\n\n\ndef newest_wheel(dist_dir: Path) -> Path | None:\n    wheels = sorted(dist_dir.glob('*.whl'), key=lambda p: p.stat().st_mtime)\n    return wheels[-1] if wheels else None\n\n\ndef missing_entries(wheel: Path, required: list[str]) -> list[str]:\n    with zipfile.ZipFile(wheel) as archive:\n        present = set(archive.namelist())\n    return [name for name in required if name not in present]\n\n\ndef main() -> int:\n    dist_dir = Path(sys.argv[1] if len(sys.argv) > 1 else 'dist')\n    if not dist_dir.is_dir():\n        print(f'产物目录不存在: {dist_dir}')\n        return 2\n    wheel = newest_wheel(dist_dir)\n    if wheel is None:\n        print(f'在 {dist_dir} 下没有找到 wheel 产物')\n        return 2\n    missing = missing_entries(wheel, REQUIRED)\n    print(f'检查 {wheel.name}')\n    if not missing:\n        print(f'必需文件齐全，共核对 {len(REQUIRED)} 项')\n        return 0\n    for name in missing:\n        print(f'缺失: {name}')\n    return 1\n\n\nif __name__ == '__main__':\n    sys.exit(main())",
        "checks": [
          "能否在产物目录为空或不存在时返回非零退出码并说明原因，而不是抛栈",
          "能否在 wheel 缺少某个数据文件时精确报出该条目的完整路径",
          "能否对多个 wheel 稳定挑出最新一个，而不是随机取到任意文件",
          "能否把脚本挂进流水线，在构建后立刻执行一次并依据退出码拦截"
        ],
        "hints": [
          "wheel 就是 zip，先用 zipfile 列出全部条目，再与必需清单做差集",
          "挑最新产物按修改时间排序取末尾，注意通配只匹配扩展名",
          "退出码是给流水线看的：零通过、一缺文件、二环境不对，别都返回一"
        ]
      }
    ]
  },
  "08-03-02": {
    "concept": {
      "oneLine": "用三段数字编码兼容性承诺，让下游能自动判断这次升级是否安全",
      "points": [
        "主版本号变化表示公开接口有不兼容改动，下游必须人工确认后再升级",
        "次版本号增加表示向后兼容地新增能力，补丁号只修缺陷不改接口",
        "Python 生态用自家的版本规范表达版本，与语义化版本在预发布段上有细微差别",
        "变更日志按类型分组记录，与版本号一起构成对下游的书面契约"
      ],
      "terms": [
        {
          "name": "预发布版本",
          "def": "形如 1.0.0rc1 的版本，排序低于同号正式版，安装工具默认不选它"
        },
        {
          "name": "兼容版本约束",
          "def": "波浪号写法同时给出下界与同系列上界，表示只跟补丁级更新"
        },
        {
          "name": "约定式提交",
          "def": "按特性、修复等类型前缀写提交信息，让版本号与日志可被自动推导"
        },
        {
          "name": "版本单一来源",
          "def": "版本号只在打包元数据里写一份，其余位置从它读取，避免两处不一致"
        }
      ]
    },
    "principle": {
      "body": "版本号的权威值只存在一处：打包元数据。构建时它被写进 wheel 的元数据文件，安装后的元数据查询读的也是它。下游解析依赖时，先把自己声明的约束翻译成版本区间，再拿索引里的候选版本逐个比较，挑最高且落在区间内的那个。比较不是字符串比较：数字段按整数比大小，预发布段按规范排在正式版之前，补丁与开发段各有固定位置，所以 1.9.0 高于 1.10.0 这种字符串错觉不会出现。\n\n设计动因是把「这次能不能自动升级」从人脑挪进约束表达式。主版本号是唯一的破坏性信号，于是下游可以写「大于等于 1.4 且小于 2」，表示跟着补丁和次版本走、但不吃破坏性更新。这套机制成立的前提是维护者诚实：一旦把破坏性改动塞进补丁号，所有下游的区间约束同时失效，而且没有任何工具会在发布时拦下来。\n\n两处典型失效。第一处是 0.x 阶段：规范允许在次版本号里做破坏性改动，下游却照旧写波浪号约束，自动升级到下一个次版本时直接挂。第二处是来源被拆成两份：版本号同时写在打包元数据与包的初始化模块里，发布后两者不一致，用户查到的版本与元数据对不上，排障时极难定位。\n\n可验证结论有三条：预发布版本比较结果小于同号正式版；带补丁后缀的版本大于同号正式版；波浪号兼容约束会接受同系列的更高补丁号，但拒绝下一系列的版本。这三条都能用版本解析库直接断言。",
      "source": null,
      "pitfalls": [
        "把带行为变更的功能发成补丁号，写波浪号约束的下游自动升级后直接踩到新行为",
        "版本号在打包元数据与包内各写一份，发布后两处对不上，排障时无法判断跑的是哪个",
        "把预发布版推到生产，安装工具的选择规则让一部分机器装上、一部分装不上"
      ]
    },
    "objective": [
      {
        "id": "08-03-02-o1",
        "q": "语义化版本中，主版本号递增所承诺的含义是什么？",
        "options": [
          "本次发布只包含缺陷修复，公开接口完全没有变化",
          "本次发布新增了向后兼容的功能，下游可以放心自动升级",
          "公开接口存在不兼容改动，下游需要人工确认后再升级",
          "仅表示构建产物的序号变化，与接口约定无关"
        ],
        "answer": 2,
        "explain": "A 描述的是补丁号语义；B 描述的是次版本号语义；D 把版本号当成构建序号，混淆了构建元数据。C 才是主版本号的定义：它唯一承载破坏性变更这个信号。",
        "tag": "concept"
      },
      {
        "id": "08-03-02-o2",
        "q": "依赖约束为什么通常要写成上下界区间，而不是只写最低版本？",
        "options": [
          "只写下限会让下一次破坏性更新被自动选中，上界正好挡住它",
          "区间写法能加快索引查询，让解析器少下载一批元数据",
          "只写下限时安装工具会拒绝安装，必须补上界才合法",
          "上界可以让同一个包的不同版本共存于一个环境里"
        ],
        "answer": 0,
        "explain": "B 把解析语义误解成性能优化，区间不改变检索方式；C 与事实相反，只写下限是合法约束；D 混淆了约束与多版本共存，一个环境里同名包只能装一个。A 说清了上界的防护作用。",
        "tag": "principle"
      },
      {
        "id": "08-03-02-o3",
        "q": "维护者把一次破坏性重构发成了 1.4.3，而上一版是 1.4.2，最直接的后果是？",
        "options": [
          "下游无法安装该版本，因为补丁号不允许携带代码改动",
          "索引会拒绝接收这个版本，上传阶段就直接报错",
          "下游写的区间约束会立刻失效并报出解析冲突",
          "写波浪号约束的下游自动升级后行为变化，且没有任何提示"
        ],
        "answer": 3,
        "explain": "A 与 B 都把规范当成了强校验，发布流程不会拦截语义错误；C 说反了，上界仍覆盖 1.4.3，不会冲突。D 是真实后果：约束照旧放行，破坏性改动静默进入生产。",
        "tag": "pitfall"
      },
      {
        "id": "08-03-02-o4",
        "q": "下面代码的输出是什么？\nfrom packaging.specifiers import SpecifierSet\nfrom packaging.version import Version\nspec = SpecifierSet('~=1.4.2')\nprint([v for v in ('1.4.2', '1.4.9', '1.5.0') if Version(v) in spec])",
        "options": [
          "['1.4.2', '1.4.9', '1.5.0']",
          "['1.4.2', '1.4.9']",
          "['1.5.0']",
          "[]"
        ],
        "answer": 1,
        "explain": "A 把波浪号当成了单纯的下界；C 反过来只留下越界项；D 忽略了 1.4.2 正是区间下界本身。B 正确：该约束等价于不小于 1.4.2 且仍是 1.4 系列，1.5.0 被上界挡掉。",
        "tag": "practice"
      },
      {
        "id": "08-03-02-o5",
        "q": "团队要发布一个 0.9 版内部库，下游有十几个服务跟着升级，版本策略最稳妥的是？",
        "options": [
          "沿用 0.x，靠变更日志提醒下游每次升级都要逐条读",
          "直接跳到 1.0.0，之后所有改动一律按补丁号发布",
          "先升到 1.0.0 明确接口边界，破坏性改动走主版本号",
          "停在 0.9 并冻结版本，让下游各自 fork 出去维护"
        ],
        "answer": 2,
        "explain": "A 依赖人读日志，0.x 允许次版本号破坏，自动升级仍然危险；B 把破坏性改动塞进补丁号，等于放弃版本契约；D 用 fork 换稳定，长期维护成本更高。C 让主版本号承载破坏性变更，约束表达式才重新有意义。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "08-03-02-s1",
        "task": "写一个版本号校验与升级建议工具：判断新版本相对旧版本属于主版本、次版本还是补丁级变更，并给出下游约束是否需要人工介入的结论。",
        "scaffold": "from dataclasses import dataclass\n\n\n@dataclass\nclass Bump:\n    level: str\n    breaking: bool\n\n\ndef classify(old: str, new: str) -> Bump:\n    # 补全：按三段数字比较，判定变更级别\n    raise NotImplementedError\n\n\ndef advice(bump: Bump) -> str:\n    # 补全：破坏性变更要求人工确认，其余提示可自动升级\n    raise NotImplementedError\n\n\nif __name__ == '__main__':\n    for pair in [('1.4.2', '1.4.3'), ('1.4.2', '1.5.0'), ('1.4.2', '2.0.0')]:\n        print(pair, classify(*pair).level)",
        "solution": "from __future__ import annotations\n\nfrom dataclasses import dataclass\n\n\n@dataclass\nclass Bump:\n    level: str\n    breaking: bool\n\n\ndef parse(version: str) -> tuple[int, int, int]:\n    core = version.split('+', 1)[0].split('-', 1)[0]\n    parts = core.split('.')\n    if len(parts) != 3 or not all(part.isdigit() for part in parts):\n        raise ValueError(f'不是三段数字版本: {version}')\n    major, minor, patch = (int(part) for part in parts)\n    return major, minor, patch\n\n\ndef classify(old: str, new: str) -> Bump:\n    old_key = parse(old)\n    new_key = parse(new)\n    if new_key \u003c= old_key:\n        return Bump(level='none', breaking=False)\n    if new_key[0] > old_key[0]:\n        return Bump(level='major', breaking=True)\n    if new_key[1] > old_key[1]:\n        return Bump(level='minor', breaking=False)\n    return Bump(level='patch', breaking=False)\n\n\ndef advice(bump: Bump) -> str:\n    if bump.level == 'none':\n        return '版本未前进，无需升级'\n    if bump.breaking:\n        return '主版本变更，要求下游人工确认后升级'\n    return '向后兼容，可自动升级'\n\n\nif __name__ == '__main__':\n    for pair in [('1.4.2', '1.4.3'), ('1.4.2', '1.5.0'), ('1.4.2', '2.0.0'), ('2.0.0', '1.9.9')]:\n        bump = classify(*pair)\n        print(f'{pair[0]} -> {pair[1]}: {bump.level} / {advice(bump)}')",
        "checks": [
          "能否把 1.4.2 到 1.4.3 判为补丁级，并给出可自动升级的结论",
          "能否在版本回退或完全相同时返回未变更，而不是误报成主版本变更",
          "能否对缺段或含非数字的版本串抛出带原始输入的明确异常",
          "能否把结论映射成流水线里的标记，供下游升级流程自动消费"
        ],
        "hints": [
          "先写一个解析函数把三段拆成整数，比较时用元组一次比完",
          "级别判定从大到小短路：先看主版本，再看次版本，剩下的才算补丁",
          "异常信息里带上原始输入串，排障时才知道是哪个版本写错了"
        ]
      }
    ]
  },
  "08-03-03": {
    "concept": {
      "oneLine": "把文件系统改动切成可复用的只读层，靠缓存命中顺序决定构建快慢",
      "points": [
        "每条产生文件改动的构建指令形成一层，层只读，命中缓存就跳过重建",
        "缓存按指令文本与它读取的输入内容共同命中，任一层失效会让其后所有层重建",
        "把变化频率低的依赖安装放在前面，把频繁变动的源码放在后面",
        "多阶段构建让编译工具链留在构建阶段，运行镜像只带走运行期需要的产物"
      ],
      "terms": [
        {
          "name": "层缓存",
          "def": "按指令文本与输入文件摘要命中的复用单元，命中即跳过执行"
        },
        {
          "name": "多阶段构建",
          "def": "一个构建文件里声明多个阶段，靠后的阶段可从靠前阶段拷贝产物"
        },
        {
          "name": "构建上下文",
          "def": "发送给构建器的目录内容，未排除的大目录会拖慢每次构建"
        },
        {
          "name": "镜像摘要",
          "def": "按内容算出的不可变标识，用它引用镜像不会随时间漂移"
        }
      ]
    },
    "principle": {
      "body": "构建器逐条执行指令，每条产生一个新的只读层，层里只记录相对上一层的增删。缓存键由指令文本与这条指令读取的输入内容摘要共同决定。命中就复用已有层、不执行指令；一旦某条没命中，它以及它之后的全部层都要重新生成，因为后续层的输入是前面层的结果，前一层变了，后面的输入也就变了。\n\n设计动因是让「改一行代码」不必重装整套依赖。把依赖清单的拷贝与依赖安装放在源码拷贝之前，源码变动只会让最后几层失效，依赖层继续命中。反过来把虚拟环境与源码塞进同一条拷贝指令，任何一处改动都会让依赖层失效，构建时间从秒级回到分钟级。\n\n约束有三个。缓存是内容敏感的：同一句安装指令，只要清单文件内容变了就必然重算，所以锁文件必须稳定，不能每次构建都重写时间戳。构建上下文里混进虚拟环境、版本库目录或字节码缓存，会让上下文摘要频繁变化，未排除的文件也会被拷进镜像。多阶段构建解决的是体积与攻击面而非速度：跨阶段拷贝走产物文件，编译中间件不会进入最终镜像，但阶段本身照样要跑。\n\n可验证结论：连续构建两次，第二次除最后一两层外应全部显示命中；改一行源码再构建，只有源码层及其后重建。用镜像历史逐层查看体积，能直接定位是哪一层把工具链留了下来；用摘要而不是浮动标签引用基础镜像，能让两次构建的结果可比。",
      "source": null,
      "pitfalls": [
        "先把整个项目拷进镜像再装依赖，改一行代码就让依赖层全部重建",
        "构建上下文没排除虚拟环境与版本库目录，镜像被带大还把缓存打散",
        "用浮动标签引用基础镜像，某天上游更新后同样的构建文件产出不同结果"
      ]
    },
    "objective": [
      {
        "id": "08-03-03-o1",
        "q": "关于镜像分层，下列描述正确的是哪一项？",
        "options": [
          "层是只读的，构建期每条产生文件改动的指令形成一层",
          "层是可写的，运行时的改动会写回原有层并持久保留",
          "所有指令会合并成一层，层数与构建速度没有关系",
          "层只在推送镜像仓库时才生成，本地构建不产生层"
        ],
        "answer": 0,
        "explain": "B 混淆了只读层与容器顶部的可写层，运行改动不落回原层；C 忽略了每条指令各出一层的事实；D 把层与推送阶段搞混。A 正确：构建期的层只读且逐条累积。",
        "tag": "concept"
      },
      {
        "id": "08-03-03-o2",
        "q": "为什么依赖安装指令通常要放在整体源码拷贝之前？",
        "options": [
          "因为构建器要求安装类指令必须排在文件拷贝之前才能执行",
          "因为先装依赖能减少层数，从而把最终镜像的体积压小",
          "因为整体拷贝会清空已安装的依赖，顺序反了根本装不上",
          "因为源码变动只会让其后层失效，依赖层可以继续命中缓存"
        ],
        "answer": 3,
        "explain": "A 编造了构建器约束，顺序完全由作者决定；B 把层数与体积混为一谈，顺序不改变层数；C 与事实相反，拷贝源码不会清掉已装依赖。D 说中了缓存失效往哪个方向传播。",
        "tag": "principle"
      },
      {
        "id": "08-03-03-o3",
        "q": "构建上下文里带着几 GB 的虚拟环境目录且没有排除文件，会发生什么？",
        "options": [
          "构建器会自动跳过该目录，对构建过程没有任何影响",
          "每次都要传输并计算摘要，缓存频繁失效且镜像可能被塞大",
          "只会让最终镜像变大，构建速度完全不受影响",
          "构建会直接失败，因为虚拟环境里的符号链接无法拷贝"
        ],
        "answer": 1,
        "explain": "A 高估了构建器的判断力，未排除的目录会进入上下文；C 只看到体积，忽略了摘要变化导致缓存失效；D 把符号链接问题当成必然失败。B 同时点出传输成本与缓存后果。",
        "tag": "pitfall"
      },
      {
        "id": "08-03-03-o4",
        "q": "构建文件里有三条指令依次是拷贝依赖清单、安装依赖、整体拷贝源码。只改了一个业务源码文件后重新构建，哪一步会重新执行？\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .",
        "options": [
          "三条全部重新执行，因为上下文整体摘要已经变化",
          "只有安装依赖那条重新执行，因为源码内容变了",
          "只有最后一条整体拷贝源码的指令重新执行",
          "三条都不执行，构建器按文件名判断内容没有变化"
        ],
        "answer": 2,
        "explain": "A 把上下文整体摘要当成了每层的键，实际按各指令输入分别计算；B 方向反了，依赖清单没变就不该重装；D 编造了按文件名判断的机制。C 正确：只有输入变化的层及其后续层重建。",
        "tag": "practice"
      },
      {
        "id": "08-03-03-o5",
        "q": "一个需要编译扩展的 Python 服务要出运行镜像，体积与构建速度都要顾及，最合适的做法是？",
        "options": [
          "在最终镜像里装编译器并现场编译，省掉整个中间阶段",
          "用多阶段构建，构建阶段编译装依赖，运行阶段只拷虚拟环境与源码",
          "只用一个阶段，把所有构建工具留在镜像里方便现场排障",
          "把源码与虚拟环境打进同一层，用减少层数换取构建简单"
        ],
        "answer": 1,
        "explain": "A 把工具链长期留在运行镜像，体积与攻击面同时变大；C 同样保留了编译器；D 用层数换简单，代价是任何改动都重建依赖。B 把编译期与运行期分开，两头都拿到。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "08-03-03-s1",
        "task": "写一个构建文件分层检查器：解析 Dockerfile 的指令序列，报出依赖安装与源码拷贝的顺序问题、浮动的基础镜像标签、以及缺失的排除文件。",
        "scaffold": "from pathlib import Path\n\n\ndef parse_instructions(text: str) -> list[tuple[str, str]]:\n    # 补全：跳过注释与空行，返回指令与参数组成的列表\n    raise NotImplementedError\n\n\ndef check(dockerfile: Path) -> list[str]:\n    # 补全：按规则收集问题描述\n    raise NotImplementedError\n\n\nif __name__ == '__main__':\n    for issue in check(Path('Dockerfile')):\n        print(issue)",
        "solution": "from __future__ import annotations\n\nfrom pathlib import Path\n\n\ndef parse_instructions(text: str) -> list[tuple[str, str]]:\n    instructions: list[tuple[str, str]] = []\n    for raw in text.splitlines():\n        line = raw.strip()\n        if not line or line.startswith('#'):\n            continue\n        parts = line.split(None, 1)\n        if len(parts) == 2:\n            instructions.append((parts[0].upper(), parts[1]))\n    return instructions\n\n\ndef check(dockerfile: Path) -> list[str]:\n    if not dockerfile.is_file():\n        return [f'找不到构建文件: {dockerfile}']\n    instructions = parse_instructions(dockerfile.read_text(encoding='utf-8'))\n    issues: list[str] = []\n\n    install_at = None\n    copy_all_at = None\n    for index, (name, args) in enumerate(instructions):\n        tokens = args.split()\n        if name == 'RUN' and 'pip install' in args and install_at is None:\n            install_at = index\n        if name in {'COPY', 'ADD'} and tokens and tokens[0] in {'.', './'} and copy_all_at is None:\n            copy_all_at = index\n        if name == 'FROM' and ':' not in args and '@' not in args:\n            issues.append(f'第 {index} 条 FROM 使用浮动标签: {args}')\n\n    if install_at is not None and copy_all_at is not None and copy_all_at \u003c install_at:\n        issues.append('整体源码拷贝出现在依赖安装之前，改动源码会让依赖层缓存失效')\n    if copy_all_at is None:\n        issues.append('未发现整体源码拷贝指令，请确认构建文件是否完整')\n    if not dockerfile.with_name('.dockerignore').is_file():\n        issues.append('缺少所在目录下的排除文件，构建上下文可能带入虚拟环境或版本库目录')\n    return issues\n\n\nif __name__ == '__main__':\n    findings = check(Path('Dockerfile'))\n    if not findings:\n        print('未发现问题')\n    for item in findings:\n        print(item)",
        "checks": [
          "能否识别把整体源码拷贝放在依赖安装之前的顺序问题",
          "能否区分拷贝单个清单文件与整体拷贝源码，不把前者误判",
          "能否对既无标签也无摘要的基础镜像引用报出浮动问题",
          "能否在构建文件不存在时给出可读提示而不是抛栈"
        ],
        "hints": [
          "先把指令规整成指令名与参数组成的列表，注释与空行直接丢掉",
          "判断整体拷贝看源参数是不是点，目标参数永远是点，别弄反",
          "基础镜像引用是否固定，看有没有冒号分隔的标签或摘要符号"
        ]
      }
    ]
  },
  "08-03-04": {
    "concept": {
      "oneLine": "让新旧版本同时接流量，用指标决定继续放量还是切回旧制品",
      "points": [
        "灰度把一小部分流量导向新版本，用真实流量而不是预发环境做验证",
        "判定需要三类信号：错误率、延迟分位、业务成功率，缺一类就会漏判",
        "回滚的前提是上一版制品仍然可运行，回滚动作是切流量而不是改代码",
        "不可逆的数据结构变更会让回滚彻底失效，必须先安排兼容期"
      ],
      "terms": [
        {
          "name": "金丝雀发布",
          "def": "把极小比例流量先导到新版本，观察固定窗口后再决定放量或撤回"
        },
        {
          "name": "基线对比",
          "def": "同期对照新旧两版的同一指标，抵消流量结构变化带来的偏差"
        },
        {
          "name": "最小样本量",
          "def": "下结论前必须攒够的请求数，样本不足时任何比率都不可信"
        },
        {
          "name": "回滚预案",
          "def": "事先写定的切回步骤与判定条件，包含数据兼容处理方式"
        }
      ]
    },
    "principle": {
      "body": "分流在入口层完成：按比例或按主体标识的哈希把请求分成两批，两批分别打到新旧版本。两版把同一组指标打上版本标签上报，判定器在观察窗口内持续比较。窗口结束且样本量达标，才允许放量或撤回；样本不足就延长窗口，不给出结论。\n\n设计动因是预发环境复现不了生产的流量结构。真实请求的参数分布、缓存命中率、下游超时比例只有生产才有，所以验证只能放在生产做，但必须限制爆炸半径。灰度把一次全量换成多次小步，每一步都能反悔。\n\n判定会在两个地方失效。一是样本量不足就下结论：百分之一流量下五分钟可能只有几十个请求，一次偶发失败就能把错误率推过阈值，触发一轮误回滚，然后容量来回抖动。二是只比错误率不比延迟分位：新版本错误率没涨但慢了一倍，用户侧已经在客户端超时，判定器却认为一切正常。\n\n回滚的硬边界是数据。代码可以切回旧制品，但已经写入的新格式数据切不回去。涉及表结构或字段语义变更时，必须先走扩展期：新旧两版都能读旧格式、都能容忍新字段，等旧版全量下线后再收缩。没有这一步，回滚预案只是纸面动作。\n\n可验证的做法有两条：把灰度期间两版的请求数与错误数分别记录，构造一个样本不足的用例，确认判定器会拒绝下结论；按摘要保留上一版制品，演练一次只切流量就能恢复的回滚，记录耗时。",
      "source": null,
      "pitfalls": [
        "用百分之一流量灰度却只观察五分钟，几十个请求就触发回滚，版本来回抖动",
        "只监控错误率不监控延迟分位，新版本慢一倍仍被判定为正常并继续放量",
        "回滚只准备了旧镜像却没考虑新写入的数据格式，切回后旧版读不了新数据"
      ]
    },
    "objective": [
      {
        "id": "08-03-04-o1",
        "q": "灰度发布与蓝绿部署的核心区别是什么？",
        "options": [
          "灰度只能跑在容器环境里，蓝绿只能跑在虚拟机环境里",
          "灰度回滚更快，蓝绿回滚必须重新构建一遍镜像",
          "灰度需要双倍机器，蓝绿反而只需要一半的资源",
          "灰度按比例逐步放量并持续对比指标，蓝绿是整批切换"
        ],
        "answer": 3,
        "explain": "A 编造了技术前提，两种方式都依赖制品与分流；B 把回滚速度归因错了，两者都靠切流量；C 的资源账说反了，蓝绿通常要两套完整环境。D 点出本质差异：渐变对比与整批切换。",
        "tag": "concept"
      },
      {
        "id": "08-03-04-o2",
        "q": "灰度判定为什么必须设置最小样本量门槛？",
        "options": [
          "因为监控系统按请求数计费，样本太少在经济上不划算",
          "因为小样本下比率波动大，偶发失败就能把错误率推过阈值",
          "因为分流层在请求数不足时会拒绝把流量转发到新版本",
          "因为只有样本量足够大才能算出可用的平均延迟"
        ],
        "answer": 1,
        "explain": "A 把工程判据换成了成本问题；C 编造了分流层行为；D 说反了，平均延迟小样本也能算，问题在于它不可靠。B 说清统计理由：小样本比率的波动幅度大，阈值判定会失去意义。",
        "tag": "principle"
      },
      {
        "id": "08-03-04-o3",
        "q": "灰度期间只对比错误率，新版本的第 99 百分位延迟从 80 毫秒涨到 900 毫秒，通常会发生什么？",
        "options": [
          "判定器会把延迟上涨自动折算成错误率，仍然能拦住问题",
          "延迟上涨必然让请求超时，错误率一定会同步上涨不会被漏掉",
          "错误率没越阈值，判定器认为正常并继续放量，体验已经劣化",
          "只要延迟分位上涨，分流层就会自动把流量整批切回旧版本"
        ],
        "answer": 2,
        "explain": "A 编造了指标折算机制；B 过度乐观，客户端超时阈值高于九百毫秒时错误率根本不动；D 把自动回滚说成无条件触发，实际依赖判定规则。C 描述了只盯单一指标的典型漏判。",
        "tag": "pitfall"
      },
      {
        "id": "08-03-04-o4",
        "q": "下面函数在给定参数下的返回值是什么？\ndef verdict(base_req, base_err, can_req, can_err, min_samples=1000):\n    if can_req \u003c min_samples or base_req \u003c min_samples:\n        return 'hold'\n    if can_err / can_req > base_err / base_req * 2:\n        return 'rollback'\n    return 'promote'\n\nprint(verdict(5000, 50, 300, 30))",
        "options": [
          "hold",
          "rollback",
          "promote",
          "抛出 ZeroDivisionError"
        ],
        "answer": 0,
        "explain": "B 只看比率十分之一就下结论，忽略了样本门槛先被触发；C 更不可能，比率本身已经超标；D 误判除零风险，两个请求数都非零。A 正确：灰度侧样本量小于门槛，判定器拒绝下结论。",
        "tag": "practice"
      },
      {
        "id": "08-03-04-o5",
        "q": "要上线一次涉及订单表字段语义变更的发布，回滚预案最该优先保证什么？",
        "options": [
          "把旧镜像留在仓库里，出问题直接重新部署旧镜像",
          "准备一个功能开关，出问题时用开关关掉新逻辑",
          "提前通知客服与运营，把用户侧的影响面控制住",
          "让新旧两版都能读旧格式并容忍新字段，先扩展后收缩"
        ],
        "answer": 3,
        "explain": "A 只解决了代码，数据格式已经变了，旧版读不了；B 的开关管不住已经写入的数据；C 是沟通动作，不改变技术后果。D 保证任意时刻回滚都可用，这正是兼容期的意义。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "08-03-04-s1",
        "task": "写一个灰度判定器：读入基线与灰度两侧的请求数和错误数，按最小样本量与相对阈值给出 hold、promote、rollback 三种结论，并在样本不足时明确说明原因。",
        "scaffold": "from dataclasses import dataclass\n\nMIN_SAMPLES = 1000\nERROR_RATIO_LIMIT = 2.0\n\n\n@dataclass\nclass Window:\n    requests: int\n    errors: int\n\n\ndef verdict(base: Window, canary: Window) -> tuple[str, str]:\n    # 补全：先卡样本门槛，再按相对阈值判定\n    raise NotImplementedError\n\n\nif __name__ == '__main__':\n    print(verdict(Window(5000, 50), Window(300, 30)))",
        "solution": "from dataclasses import dataclass\n\nMIN_SAMPLES = 1000\nERROR_RATIO_LIMIT = 2.0\n\n\n@dataclass\nclass Window:\n    requests: int\n    errors: int\n\n    @property\n    def error_rate(self) -> float:\n        if self.requests \u003c= 0:\n            return 0.0\n        return self.errors / self.requests\n\n\ndef verdict(base: Window, canary: Window) -> tuple[str, str]:\n    if canary.requests \u003c MIN_SAMPLES or base.requests \u003c MIN_SAMPLES:\n        detail = f'样本不足: 基线 {base.requests} / 灰度 {canary.requests}'\n        return 'hold', detail\n    limit = base.error_rate * ERROR_RATIO_LIMIT\n    if canary.error_rate > limit:\n        detail = f'灰度错误率 {canary.error_rate:.2%} 超过上限 {limit:.2%}'\n        return 'rollback', detail\n    return 'promote', f'灰度错误率 {canary.error_rate:.2%} 在阈值内'\n\n\ndef main() -> None:\n    cases = [\n        (Window(5000, 50), Window(300, 30)),\n        (Window(5000, 50), Window(1200, 60)),\n        (Window(5000, 50), Window(1200, 20)),\n        (Window(0, 0), Window(1200, 20)),\n    ]\n    for base, canary in cases:\n        state, reason = verdict(base, canary)\n        print(f'{state:\u003c8} {reason}')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否在任一侧样本不足时返回 hold 并说明缺多少，而不是给出放量结论",
          "能否用相对阈值而不是写死百分比，让基线本身的错误率被考虑进去",
          "能否在请求数为零时不除零崩溃，而是落到样本不足分支",
          "能否把结论与原因一起输出，便于事后复盘判定依据"
        ],
        "hints": [
          "先把样本门槛判断放在最前面，它是一票否决项",
          "相对阈值用基线错误率乘倍数，比写死一个百分比更能适应不同接口",
          "比率计算要防零，请求数为零时直接走样本不足分支"
        ]
      }
    ]
  },
  "08-03-05": {
    "concept": {
      "oneLine": "配置从外部注入、代码只读不判断环境，同一制品可跑在任意环境",
      "points": [
        "配置是随环境变化的值，代码是随版本变化的值，两者变更节奏完全不同",
        "同一份制品应该在开发、预发、生产都能跑，差别只来自注入的那份配置",
        "密钥属于配置里最敏感的一档，不写进镜像、不写进仓库、不打进日志",
        "启动时集中校验必需项并快速失败，比运行到一半才发现缺项更省事"
      ],
      "terms": [
        {
          "name": "环境变量注入",
          "def": "由运行环境提供键值，进程启动时读取，制品本身不含环境差异"
        },
        {
          "name": "快速失败",
          "def": "启动阶段校验配置齐全与类型正确，不合格立即退出而不是带病运行"
        },
        {
          "name": "配置分层",
          "def": "安全默认值、非敏感配置文件、环境变量、密钥服务按优先级依次覆盖"
        },
        {
          "name": "字符串化陷阱",
          "def": "环境变量只能给字符串，布尔与数值必须显式解析，否则判断全错"
        }
      ]
    },
    "principle": {
      "body": "进程启动时按固定优先级把多层来源合并成一份只读配置：代码里的安全默认值在最底层，非敏感配置文件覆盖它，环境变量再覆盖，密钥从密钥服务取到后覆盖最上层。合并完成后做一次声明校验：必填项缺失、类型转不过去、取值越界，都在这一步直接退出，进程不进入请求处理阶段。\n\n设计动因是代码与配置的变更节奏不同。代码随版本走，配置随部署环境走。把环境判断写进代码，就得到按环境名分支的结构，分支数随环境数相乘，而且只有主环境那条路径没人测过。配置外置之后，同一份制品在任何环境都能跑，预发验证过的就是生产要跑的那个二进制。\n\n第一处失效在类型层。环境变量的值全是字符串，这一步转换不做就会出错：非空字符串转布尔恒为真，填了假值也当开启；端口保留为字符串参与比较，会得到与数值比较不同的结果。第二处失效在默认值：一个看起来能用但其实错误的默认值，会让缺项在启动时静默通过，直到某个分支才炸，而那时已经在处理真实请求。\n\n密钥的边界更硬。镜像层按内容寻址，任何人都能把层解包出来看文件，写在构建文件里的密钥等于公开；日志同理，配置对象被打进异常栈或调试输出，密钥就进了日志系统。\n\n可验证结论：把同一份制品分别用两组环境变量启动，打印解析后的配置，差异应只出现在被覆盖的字段上；删掉一个必填项再启动，进程应在读取配置阶段退出，而不是进入请求处理。",
      "source": null,
      "pitfalls": [
        "用布尔转换读环境变量里的假值字符串，结果仍为真，调试模式被长期打开",
        "把密钥写进构建文件或镜像层里，镜像被拉走就等于密钥一起公开",
        "给必填项配一个看似合理的默认值，缺项在启动时静默通过直到某个分支才崩"
      ]
    },
    "objective": [
      {
        "id": "08-03-05-o1",
        "q": "把配置从代码里外置，核心目的是解决什么问题？",
        "options": [
          "减少代码行数，让主流程看起来更短更清晰",
          "让同一份制品在不同环境运行，差异只来自注入的配置",
          "让配置项集中在一个文件里，方便一次性全部改完",
          "把配置交给运维维护，开发不再负责默认值"
        ],
        "answer": 1,
        "explain": "A 把工程目标当成了可读性收益；C 只解决了位置，跨环境仍然要改文件；D 是职责转移，不改变制品与环境的耦合。B 说清本质：一份制品、多处运行、差别在注入值。",
        "tag": "concept"
      },
      {
        "id": "08-03-05-o2",
        "q": "代码里按环境名写分支来做不同处理，最主要的代价是什么？",
        "options": [
          "分支数量随环境数相乘，且非主环境的路径缺少真实测试",
          "环境名写错时会抛 KeyError，导致进程启动直接失败",
          "分支判断增加了启动耗时，让冷启动时间明显变长",
          "环境名无法从环境变量读取，只能硬编码在源码里"
        ],
        "answer": 0,
        "explain": "B 把配置缺失与分支代价混为一谈；C 高估了几次字符串比较的开销；D 与事实相反，环境名正是从环境变量读来的。A 点出真实成本：组合爆炸加未测路径。",
        "tag": "principle"
      },
      {
        "id": "08-03-05-o3",
        "q": "用内置布尔转换去读环境变量里的假值字符串，得到的结果是什么？",
        "options": [
          "得到假，因为转换会识别常见的假值写法",
          "得到空值，因为转换无法解析该字符串内容",
          "抛出数值错误，因为该字符串不是合法布尔值",
          "得到真，因为非空字符串在布尔上下文里恒为真"
        ],
        "answer": 3,
        "explain": "A 高估了内置布尔转换的判断力，它只按空与非空区分；B 与 C 都以为转换会校验内容，实际不会。D 是真实行为：任何非空字符串都判真，必须先做显式解析。",
        "tag": "pitfall"
      },
      {
        "id": "08-03-05-o4",
        "q": "下面代码打印出什么？\nimport os\nos.environ['PORT'] = '8080'\nos.environ['DEBUG'] = 'false'\nport = os.environ.get('PORT', 8000)\ndebug = bool(os.environ.get('DEBUG'))\nprint(type(port).__name__, debug)",
        "options": [
          "int True",
          "str False",
          "str True",
          "int False"
        ],
        "answer": 2,
        "explain": "A 以为取值会自动转成整数，环境变量取出来永远是字符串；B 以为布尔转换能识别假值写法；D 两处都判断错了。C 正确：取到的类型是字符串，非空字符串转布尔为真。",
        "tag": "practice"
      },
      {
        "id": "08-03-05-o5",
        "q": "服务要部署到三个环境且密钥不能进入制品，配置方案应该怎么定？",
        "options": [
          "每个环境打一个专属镜像，把该环境的配置直接烤进镜像",
          "一份制品，非敏感配置进配置文件，密钥从环境变量或密钥服务注入",
          "把所有配置都放环境变量，包括上百项几乎不变的静态参数",
          "把密钥写进配置文件并加密，解密口令放在同一个仓库里"
        ],
        "answer": 1,
        "explain": "A 让制品与环境绑定，回滚时还要连带回滚配置；C 把上百项静态参数塞进环境变量，可读性与审计都变差；D 把口令与密文放在一起，加密形同虚设。B 按敏感度分层，制品保持环境无关。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "08-03-05-s1",
        "task": "写一个带声明的配置加载器：声明字段的类型与是否必填，按前缀从环境变量覆盖默认值，缺项或类型不符时抛出自定义异常，并允许测试时传入替代的映射来源。",
        "scaffold": "import os\nfrom dataclasses import dataclass\n\n\nclass ConfigError(Exception):\n    pass\n\n\n@dataclass(frozen=True)\nclass Field:\n    name: str\n    kind: type\n    default: object = None\n    required: bool = False\n\n\ndef load(fields, prefix='APP_', environ=None):\n    # 补全：合并默认值与注入值，做类型转换与必填校验\n    raise NotImplementedError",
        "solution": "import os\nfrom dataclasses import dataclass\n\n\nclass ConfigError(Exception):\n    pass\n\n\n@dataclass(frozen=True)\nclass Field:\n    name: str\n    kind: type\n    default: object = None\n    required: bool = False\n\n\ndef parse_bool(raw: str) -> bool:\n    lowered = raw.strip().lower()\n    if lowered in {'1', 'true', 'yes', 'on'}:\n        return True\n    if lowered in {'0', 'false', 'no', 'off', ''}:\n        return False\n    raise ConfigError(f'无法解析为布尔值: {raw!r}')\n\n\ndef convert(raw: str, kind: type) -> object:\n    if kind is bool:\n        return parse_bool(raw)\n    if kind is int:\n        try:\n            return int(raw)\n        except ValueError as exc:\n            raise ConfigError(f'无法解析为整数: {raw!r}') from exc\n    return raw\n\n\ndef load(fields, prefix='APP_', environ=None):\n    source = os.environ if environ is None else environ\n    resolved = {}\n    for field in fields:\n        key = prefix + field.name.upper()\n        if key in source:\n            resolved[field.name] = convert(source[key], field.kind)\n        elif field.required and field.default is None:\n            raise ConfigError(f'缺少必填配置项: {key}')\n        else:\n            resolved[field.name] = field.default\n    return resolved\n\n\nif __name__ == '__main__':\n    schema = [\n        Field('host', str, default='127.0.0.1'),\n        Field('port', int, required=True),\n        Field('debug', bool, default=False),\n    ]\n    print(load(schema, environ={'APP_PORT': '8080', 'APP_DEBUG': 'false'}))\n    try:\n        load(schema, environ={})\n    except ConfigError as err:\n        print(f'启动失败: {err}')",
        "checks": [
          "能否在必填项缺失时抛出自定义异常并指出具体的环境变量键名",
          "能否把假值字符串解析成假，而不是非空即真",
          "能否让同一份声明通过传入不同映射复用，便于测试注入",
          "能否保证合并结果里不残留未声明的字段"
        ],
        "hints": [
          "先定义字段描述对象，把类型与必填性写进声明，加载器只负责合并",
          "布尔解析要白名单化，明确列出真值与假值，其余一律报错",
          "把来源做成参数，测试时不改全局状态也能构造各种组合"
        ]
      }
    ]
  },
  "08-03-06": {
    "concept": {
      "oneLine": "用阶梯加压找到吞吐不再上升的拐点，再按拐点的比例留出余量",
      "points": [
        "压测要找的是吞吐拐点，不是把并发一路开大到错误率爆掉",
        "容量按拐点打折来定，而不是按当前平均负载乘一个经验系数",
        "平均延迟会掩盖长尾，必须看第 95 与第 99 百分位才有判断价值",
        "压测客户端自身、预热缺失、数据量不一致，都会让结论偏离生产"
      ],
      "terms": [
        {
          "name": "吞吐拐点",
          "def": "再增加并发吞吐不再上升、延迟开始陡增的那个工作点"
        },
        {
          "name": "分位延迟",
          "def": "把延迟样本排序后取第 99 百分位，代表最慢那批请求的体验"
        },
        {
          "name": "利特尔法则",
          "def": "并发数等于到达率乘以平均停留时间，用来在这三者之间互相推算"
        },
        {
          "name": "余量系数",
          "def": "实际承载能力与规划负载的比值，用来吸收突发流量与故障转移"
        }
      ]
    },
    "principle": {
      "body": "压测有两种发力方式：固定并发数让请求自己排队，或固定每秒请求数并放开并发。前者加压时并发恒定、吞吐随响应时间浮动；后者能稳定复现目标负载，但客户端要能精确控制发出速率。两种方式都要阶梯递进：每一档稳定运行一个窗口，记录吞吐、错误率与延迟分位，直到吞吐不再上升。\n\n设计动因是系统容量不是线性函数。利用率往上走时排队长度按非线性增长，接近饱和时延迟急剧放大，所以拐点之前与之后是两套完全不同的行为。只看平均负载会得出「还有余量」的错误结论，因为平均值把突发与长尾都抹平了。\n\n容易被忽略的是压测客户端本身。发起压测那台机器的连接数、文件描述符、CPU 会先到极限，于是测出来的是客户端容量而不是服务容量。第二是预热：连接池、缓存、字节码缓存都没热的时候，前几十秒的数据会把分位拉高，窗口太短就全被污染。第三是数据量与分布：用很小的一张表测出来的查询延迟，换成生产量级完全不成立，因为索引命中率与缓存行为都变了。\n\n可验证结论：把同一批延迟样本分别算平均值与第 99 百分位，平均值下降不代表长尾改善；用利特尔法则反推，给定目标每秒请求数与实测平均停留时间算出所需并发，再与压测拐点对照，两者差距就是真实余量。容量规划要按拐点的比例定，而不是按平均负载放大。",
      "source": null,
      "pitfalls": [
        "只看平均延迟就下容量结论，均值被大量快请求拉低，长尾早已超出超时阈值",
        "压测客户端与目标同机运行，先撞到的是客户端自己的连接与描述符上限",
        "用远小于生产的数据量压测，索引与缓存全部命中，测出的延迟在生产无法复现"
      ]
    },
    "objective": [
      {
        "id": "08-03-06-o1",
        "q": "吞吐拐点在容量规划里指的是哪个工作点？",
        "options": [
          "错误率首次超过百分之一时对应的并发数",
          "平均延迟达到服务超时阈值时对应的并发数",
          "继续加压吞吐不再上升、延迟开始陡增的那个点",
          "机器处理器使用率达到百分之百时对应的并发数"
        ],
        "answer": 2,
        "explain": "A 是崩溃点而非拐点，通常已经越过拐点很久；B 同样滞后，延迟分位早就恶化；D 把资源打满当成容量边界，实际拐点更早出现。C 描述了吞吐曲线的转折，是留余量的基准。",
        "tag": "concept"
      },
      {
        "id": "08-03-06-o2",
        "q": "为什么容量要按拐点打折，而不是按平均负载乘一个系数？",
        "options": [
          "因为平均值在压测里算不出来，只能用拐点代替",
          "因为拐点之后吞吐还能继续线性增长，需要留出增长空间",
          "因为按平均负载算会得到偏保守的数字，白白浪费机器",
          "因为接近饱和时延迟非线性放大，留出余量才能吸收突发"
        ],
        "answer": 3,
        "explain": "A 说反了，平均值当然能算，问题在于它掩盖长尾；B 与事实相反，拐点之后吞吐不再线性增长；C 把方向搞反了，按平均负载算通常偏乐观。D 点出非线性才是留余量的原因。",
        "tag": "principle"
      },
      {
        "id": "08-03-06-o3",
        "q": "压测报告只给出平均延迟一个数字，据此判断容量，最大的风险是什么？",
        "options": [
          "均值被大量快请求稀释，最慢那批请求可能已远超超时阈值",
          "平均值计算需要完整样本，只给一个数说明样本被丢弃",
          "平均延迟无法与吞吐对照，所以根本不能用来算容量",
          "均值只能反映网络耗时，不包含服务端自身的处理时间"
        ],
        "answer": 0,
        "explain": "B 把统计量与采样混为一谈，均值本身不需要逐条列出；C 过于绝对，均值仍可与吞吐并列参考；D 编造了均值的构成范围。A 才是真实风险：长尾被均值掩盖。",
        "tag": "pitfall"
      },
      {
        "id": "08-03-06-o4",
        "q": "下面函数输出什么？\ndef stats(samples):\n    ordered = sorted(samples)\n    n = len(ordered)\n    p99 = ordered[min(n - 1, int(n * 0.99))]\n    return round(sum(ordered) / n, 1), p99\n\nprint(stats([10] * 95 + [1000] * 5))",
        "options": [
          "(10.0, 10)",
          "(59.5, 1000)",
          "(59.5, 10)",
          "(1000.0, 1000)"
        ],
        "answer": 1,
        "explain": "A 只看出现次数最多的取值，忽略了五个慢请求把均值抬高；C 把分位下标算错了，第一百个样本已经落在慢样本里；D 把均值当成了最大值。B 正确：均值五十九点五，分位取到一千。",
        "tag": "practice"
      },
      {
        "id": "08-03-06-o5",
        "q": "要给一个查询服务定容量，生产表有一千万行，压测环境只有一万行，最合适的做法是？",
        "options": [
          "直接在压测环境跑，把结果按行数比例线性放大到生产",
          "跳过压测，先上线再按真实监控数据逐步扩容",
          "把生产量级的数据脱敏后导入压测环境，再阶梯加压找拐点",
          "只压测写接口，读接口的延迟用压测环境的数字代替"
        ],
        "answer": 2,
        "explain": "A 假设了线性关系，索引命中率与缓存行为都随数据量变化；B 拿生产当试验场，风险不可控；D 把读写混为一谈，读路径才最依赖数据量与索引结构。C 保证数据分布接近生产，结论才可用。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "08-03-06-s1",
        "task": "写一个压测结果分析器：对延迟样本算出均值与第 50、95、99 百分位，按服务目标判定是否达标，并用利特尔法则估算目标吞吐所需的并发数。",
        "scaffold": "from dataclasses import dataclass\n\nSLO_P99_MS = 300.0\n\n\n@dataclass\nclass Report:\n    count: int\n    mean: float\n    p50: float\n    p95: float\n    p99: float\n    ok: bool\n\n\ndef analyze(samples):\n    # 补全：排序后取分位，与目标对比得出是否达标\n    raise NotImplementedError\n\n\ndef concurrency_for(target_rps, mean_latency_ms):\n    # 补全：按利特尔法则估算所需并发\n    raise NotImplementedError",
        "solution": "from dataclasses import dataclass\n\nSLO_P99_MS = 300.0\n\n\n@dataclass\nclass Report:\n    count: int\n    mean: float\n    p50: float\n    p95: float\n    p99: float\n    ok: bool\n\n\ndef percentile(ordered, ratio):\n    if not ordered:\n        raise ValueError('样本为空，无法计算分位')\n    index = min(len(ordered) - 1, int(len(ordered) * ratio))\n    return ordered[index]\n\n\ndef analyze(samples):\n    if not samples:\n        raise ValueError('样本为空，无法评估容量')\n    ordered = sorted(samples)\n    mean = sum(ordered) / len(ordered)\n    p99 = percentile(ordered, 0.99)\n    return Report(\n        count=len(ordered),\n        mean=round(mean, 2),\n        p50=percentile(ordered, 0.50),\n        p95=percentile(ordered, 0.95),\n        p99=p99,\n        ok=p99 \u003c= SLO_P99_MS,\n    )\n\n\ndef concurrency_for(target_rps, mean_latency_ms):\n    return max(1, round(target_rps * mean_latency_ms / 1000.0))\n\n\ndef main() -> None:\n    samples = [12.0] * 90 + [40.0] * 8 + [420.0] * 2\n    report = analyze(samples)\n    print(report)\n    needed = concurrency_for(target_rps=200, mean_latency_ms=report.mean)\n    print(f'目标 200 请求每秒至少需要 {needed} 个并发')\n    print('结论:', '达标' if report.ok else '分位超出目标')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否同时给出均值与三个分位，而不是只报一个平均值",
          "能否在第 99 百分位超出目标时输出明确的未达标结论",
          "能否在样本为空时抛出清晰异常而不是返回零值",
          "能否用利特尔法则从目标吞吐与平均延迟推出最小并发"
        ],
        "hints": [
          "先排序，再按下标取分位，注意下标不要越界",
          "把服务目标做成常量，判定只比较第 99 百分位与它",
          "利特尔法则的单位要统一，毫秒先换算成秒再相乘"
        ]
      }
    ]
  },
  "08-04-01": {
    "concept": {
      "oneLine": "把外部数据当不可信字符串，只放行白名单，查询与命令用参数通道而非拼接",
      "points": [
        "校验要发生在信任边界进站那一刻，越靠外越好，不要等数据流到执行层才检查。",
        "白名单定义「允许什么」，黑名单只拦已知坏模式，绕过成本极低且易误伤正常词汇。",
        "参数化查询把语句结构与数据值分成两条通道，值是值、语法是语法，二者不再混流。",
        "命令执行与模板渲染同理：进程参数传列表而非字符串，模板默认开启自动转义。",
        "类型、长度、范围、字符集四项一起校验，只盯转义会漏掉业务逻辑层的越权滥用。"
      ],
      "terms": [
        {
          "name": "参数化查询",
          "def": "把占位符与实参分两次发给数据库，语句文本里永不出现用户数据。"
        },
        {
          "name": "白名单校验",
          "def": "只接受枚举集合或符合明确模式的值，其余一律拒绝。"
        },
        {
          "name": "信任边界",
          "def": "数据从不可信来源进入本系统的分界线，跨线处必须校验。"
        },
        {
          "name": "二次注入",
          "def": "入库时作为普通文本，取出后又被拼进语句才被触发的注入形态。"
        }
      ]
    },
    "principle": {
      "body": "机制层面，注入能成立只有一个前提：数据的字符被解析器当成了语法的一部分。SQL 解析器先做词法切分，再按语法组装执行计划；拼接字符串时那些引号与逻辑运算符进入了词法阶段，解析器无法区分哪一段来自代码、哪一段来自输入。参数化查询把流程拆成两步：先 prepare 编译出语句模板与参数槽位，再由协议单独发送参数值。此后数据库对参数只做类型转换与截断，不再重新解析。这个顺序差别就是全部安全保证的来源，不是转义得干净，而是值永远不到解析器手里。\n\n设计动因是不信任任意字符串。DB-API 把占位符交给驱动处理，sqlite3 用 ? 与 :name，多数服务端驱动用 %s，驱动负责把参数按其类型编码进协议报文。如果把参数先格式化成字符串再喂给 execute 也能跑通，但那时驱动收到的是一整条已完成拼接的文本，参数化能力被绕过，参数绑定退化成一次无意义的字符串格式化。\n\n失效边界有三条。第一，标识符不能参数化：表名、列名、排序方向不接受参数绑定，只能用白名单枚举后拼进语句，这时校验是唯一防线。第二，动态条件拼接如果发生在参数化之后仍然有害，例如用 f-string 把 WHERE 片段塞回去。第三，命令执行路径上 shell=True 会把列表参数重新拼成一个 shell 字符串，等于把参数化通道拆掉。\n\n可验证的结论：给 execute 传一个含引号与分号的参数值，它被当成纯数据落库，用同样的字符串拼进语句则返回行数异常。用 subprocess.run 传列表与用 shell=True 传字符串两个版本对同一个恶意文件名做实验，前者报文件不存在，后者可能真的执行第二段命令。",
      "source": null,
      "pitfalls": [
        "只在最外层接口做一次正则就把数据往内部传，下游再次拼接时仍然中招，校验点与使用点必须重合。",
        "用 f-string 拼 SQL 时只转义单引号，漏掉注释符与分号，多语句注入照样成立且很难被测出来。",
        "subprocess 里用 shell=True 又手工加引号，引号无法覆盖全部 shell 元字符，通配与反引号仍会展开。",
        "用黑名单过滤 drop 与双横线等关键字，大小写变形与注释穿插即可绕过，正常业务词还会被误伤。"
      ]
    },
    "objective": [
      {
        "id": "08-04-01-o1",
        "q": "参数化查询与手工转义用户输入，两者的安全差别主要来自哪里？",
        "options": [
          "参数化先把语句模板编译好，参数值只参与类型转换而不进入语法解析",
          "参数化会自动把表名与列名也转成占位符，因此无需任何白名单",
          "转义只是把特殊字符替换成实体，本质与参数化等价，只有性能差异",
          "参数化由客户端完成编码，服务端仍会把参数拼回语句再解析一次"
        ],
        "answer": 0,
        "explain": "A 对：模板先编译、值走独立通道，解析器接触不到用户数据。B 错，标识符位置不能被绑定，表名列名仍须白名单；C 错，转义依赖穷举字符集，漏一项即失效，与参数化不是等价关系；D 错，参数由驱动按协议编码发送，服务端不会把参数拼回语句重新解析。",
        "tag": "concept"
      },
      {
        "id": "08-04-01-o2",
        "q": "从解析顺序看，为什么绑定后的参数值不会被当成 SQL 语法？",
        "options": [
          "因为驱动会先检查参数里是否含分号，命中就直接拒绝执行",
          "因为语句在绑定参数之前已完成词法与语法分析，参数只填入已确定的槽位",
          "因为数据库对参数做了十六进制编码，任何字符都退化成不可解析字节",
          "因为参数化语句运行在只读事务里，即使被注入也无法改动数据"
        ],
        "answer": 1,
        "explain": "B 对：prepare 阶段语法树已成定局，参数只落进槽位，不参与再解析。A 错，驱动不做语义审查，含分号的参数照样能作为普通字符串存取；C 错，参数按原类型编码，不是把所有字符转成字节串；D 错，事务隔离级别与注入能否成立无关，读写事务同样受参数化保护。",
        "tag": "principle"
      },
      {
        "id": "08-04-01-o3",
        "q": "某函数先用参数化查询，再用 f-string 把排序字段拼进语句，风险在哪？",
        "options": [
          "没有风险，只要其余条件都用了占位符，排序字段由前端传入也可接受",
          "风险仅在于排序结果可能不符合预期，属于功能问题而非安全问题",
          "排序字段处在标识符位置、绑定参数不生效，只能白名单枚举列名后拼接",
          "只要对排序字段调用一次转义函数去除引号，就能安全地拼进排序子句"
        ],
        "answer": 2,
        "explain": "C 对：ORDER BY 后接的是标识符，占位符不能绑定列名，只能经白名单枚举后拼接。A 错，单点污染即可让全部占位符白做，不构成补偿；B 错，该位置可注入子查询做盲注与拖库，是安全漏洞而非显示问题；D 错，标识符位置不认引号转义，去引号后碎片反而更易被解析。",
        "tag": "pitfall"
      },
      {
        "id": "08-04-01-o4",
        "q": "执行下面代码，两行 print 的输出依次是什么？\n\nimport sqlite3\nconn = sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE t(name TEXT)')\npayload = \"a' OR '1'='1\"\nconn.execute('INSERT INTO t VALUES (?)', (payload,))\nprint(conn.execute('SELECT COUNT(*) FROM t WHERE name = ?', (payload,)).fetchone()[0])\nprint(conn.execute('SELECT COUNT(*) FROM t').fetchone()[0])",
        "options": [
          "2 与 1",
          "1 与 2",
          "0 与 1",
          "1 与 1"
        ],
        "answer": 3,
        "explain": "D 对：参数按字面值精确匹配到唯一一行，故第一条查询算出 1，全表统计同样为 1。A 错，注入串只是普通文本，不会命中额外行；B 错，表内只插入了一行，总数不可能是 2；C 错，插入语句确实生效，匹配行数不会为 0。",
        "tag": "practice"
      },
      {
        "id": "08-04-01-o5",
        "q": "内部管理系统需要接收用户自定义的列名做筛选与排序，应该怎么设计？",
        "options": [
          "直接接收列名参数拼进语句，靠网关的规则库拦截含关键字的请求",
          "建一个列名到列名的映射表，只接受表内的键，映射后才拼进语句",
          "把列名做一次解码与首尾去空格处理，再拼进语句即可使用",
          "改用二进制序列化传递查询条件对象，由服务端反序列化后拼接"
        ],
        "answer": 1,
        "explain": "B 对：白名单映射把外部名称收敛为固定的合法标识符，未知键直接拒绝，这是标识符位置的唯一正解。A 错，规则库可被编码与注释绕过，且它不了解业务语义；C 错，解码与去空格不改变字符串的可解析性，注入串仍完整；D 错，反序列化本身可执行代码，风险比注入更大。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "08-04-01-s1",
        "task": "实现一个查询构造器：排序字段与排序方向走白名单，筛选关键词走参数绑定，非法输入直接抛错；再用一组恶意输入证明注入串只会被当作普通值。",
        "scaffold": "import sqlite3\n\nALLOWED_SORT_COLUMNS = {'name', 'score'}\nALLOWED_DIRECTIONS = {'asc', 'desc'}\n\n\ndef build_query(sort_by, direction, keyword):\n    # 返回 (sql, params)；非法列名或方向抛 ValueError\n    raise NotImplementedError\n\n\ndef main():\n    conn = sqlite3.connect(':memory:')\n    conn.execute('CREATE TABLE players(name TEXT, score INTEGER)')\n    conn.executemany(\n        'INSERT INTO players VALUES (?, ?)',\n        [('alice', 90), ('bob', 75), ('carol', 88)],\n    )\n    print(build_query('score', 'desc', ''))\n    print(build_query('name', 'asc', \"' OR 1=1 --\"))\n\n\nif __name__ == '__main__':\n    main()",
        "solution": "import sqlite3\n\nALLOWED_SORT_COLUMNS = {'name', 'score'}\nALLOWED_DIRECTIONS = {'asc', 'desc'}\n\n\ndef build_query(sort_by, direction, keyword):\n    if sort_by not in ALLOWED_SORT_COLUMNS:\n        raise ValueError(f'不允许的排序列: {sort_by!r}')\n    lowered = direction.lower()\n    if lowered not in ALLOWED_DIRECTIONS:\n        raise ValueError(f'不允许的排序方向: {direction!r}')\n    order = 'DESC' if lowered == 'desc' else 'ASC'\n    sql = 'SELECT name, score FROM players WHERE name LIKE ? ORDER BY ' + sort_by + ' ' + order\n    return sql, (f'%{keyword}%',)\n\n\ndef main():\n    conn = sqlite3.connect(':memory:')\n    conn.execute('CREATE TABLE players(name TEXT, score INTEGER)')\n    conn.executemany(\n        'INSERT INTO players VALUES (?, ?)',\n        [('alice', 90), ('bob', 75), ('carol', 88)],\n    )\n\n    sql, params = build_query('score', 'desc', '')\n    rows = conn.execute(sql, params).fetchall()\n    assert rows == [('alice', 90), ('carol', 88), ('bob', 75)], rows\n    print('正常查询:', rows)\n\n    attack = \"' OR 1=1 --\"\n    sql, params = build_query('name', 'asc', attack)\n    rows = conn.execute(sql, params).fetchall()\n    assert rows == [], rows\n    print('注入串作为普通值:', rows)\n\n    for bad in ('name; DROP TABLE players', 'score--', '(SELECT 1)'):\n        try:\n            build_query(bad, 'asc', '')\n        except ValueError as exc:\n            print('已拒绝:', exc)\n        else:\n            raise AssertionError(f'未拦住非法列名: {bad}')\n\n    total = conn.execute('SELECT COUNT(*) FROM players').fetchone()[0]\n    assert total == 3, total\n    print('表结构完好，行数:', total)\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否在列名不在白名单时报错，而不是把非法列名拼进语句",
          "能否证明注入串被当作普通值，查询返回空而不是整表内容",
          "能否在注入尝试之后确认表结构与行数都没有被破坏",
          "能否说明为什么排序子句后面不能使用占位符绑定"
        ],
        "hints": [
          "先判断列名是否在集合里，再考虑怎么拼接，顺序不能颠倒",
          "排序方向只有两种，统一转小写后映射成固定字符串",
          "筛选关键词留给占位符，不要在 Python 侧先格式化进语句"
        ]
      }
    ]
  },
  "08-04-02": {
    "concept": {
      "oneLine": "密钥与代码分离、由运行环境注入，权限收到最小，且任何输出通道都不带明文",
      "points": [
        "配置与代码分离的判据是换环境不用改代码，密钥是配置里最敏感的那一层。",
        "环境变量优于配置文件的原因在于随进程继承，不落进版本库也不固化进镜像层。",
        "最小权限指这把凭据只够做当前这一件事，泄露后的影响范围被授权边界封顶。",
        "日志、异常栈、指标标签、序列化响应都是漏点，脱敏必须覆盖全部出口。",
        "密钥轮换要有可执行路径，写死在代码里的凭据在出事时无法快速作废。"
      ],
      "terms": [
        {
          "name": "密钥注入",
          "def": "运行时通过环境变量或密钥服务把凭据交给进程，而不是编译进产物。"
        },
        {
          "name": "最小权限",
          "def": "每个凭据只授予完成任务所必需的操作范围与资源范围。"
        },
        {
          "name": "脱敏",
          "def": "输出前把敏感字段替换成占位符，防止进入日志与追踪链路。"
        },
        {
          "name": "爆炸半径",
          "def": "单一凭据泄露后能波及的系统与数据范围。"
        }
      ]
    },
    "principle": {
      "body": "机制上，进程启动时从环境变量、挂载文件或密钥服务拉取凭据，构造客户端后进入业务逻辑。这条链路的关键是凭据只存在于进程内存与环境块，不写进源码、不写进镜像层、不落进磁盘。Python 侧常见做法是从 os.environ 读取后立即校验缺失并快速失败，而不是留空字符串继续跑。若用容器里的文件挂载，文件权限要收到仅属主可读，读完即在内存持有，避免二次读取。\n\n环境变量之所以被广泛采用：它随进程创建被继承，不会像配置文件那样被打包进 wheel 或镜像层；它支持在不改代码的前提下切换环境；主流编排工具都支持声明式注入。代价是对同一用户可见，多数系统上读 /proc 下的 environ 与 ps e 都能看到，因此在共享主机上它不是绝对私密的通道，严格场景应走密钥服务加短时令牌。\n\n失效边界集中在出口。日志记录器把配置对象整体 repr 出来；异常栈里带着含令牌的完整链接；指标标签打上了用户标识；测试快照把固定装置里的密钥写进仓库。这些路径的共性是没人打算打印密钥，但结构体被整体序列化了。防御手段是在结构体层做 repr 覆写或统一的脱敏过滤器，而不是靠人肉审查每一处格式化输出。\n\n可验证结论：把日志级别开到调试级，用一条携带凭据的请求打一遍，在生产日志里搜索明文密钥，出现次数应为 0；构建镜像后检查层历史与环境变量清单，确认凭据没有固化进产物；把配置对象打印一次，确认输出里只有掩码。",
      "source": null,
      "pitfalls": [
        "把密钥写进本地环境文件又忘了加忽略规则，一次提交后它永久留在版本历史里，删文件不等于删记录。",
        "用日志记录完整请求链接，令牌作为查询参数被原样打出来，日志系统本身成了泄露渠道。",
        "同一个高权限凭据在开发、测试、生产复用，测试环境泄露等价于生产失守。",
        "报错时把配置字典整个塞进异常消息返回给前端，密钥随响应体外泄且被对方留存。"
      ]
    },
    "objective": [
      {
        "id": "08-04-02-o1",
        "q": "密钥通过环境变量注入，相比写进仓库里的配置，主要多了哪一层保护？",
        "options": [
          "环境变量在进程间以密文传输，其他用户读不到内容",
          "环境变量不进版本库与镜像层，且换环境无需改代码",
          "解释器会把环境变量加密存储，因此在内存里也是密文",
          "环境变量优先级高于配置文件，加载时会覆盖后者"
        ],
        "answer": 1,
        "explain": "B 对：它随进程创建注入，既不进仓库也不固化进产物，天然支持多环境切换。A 错，同一用户的其他进程在多数系统上仍能读到环境块，它不是加密通道；C 错，解释器按明文保存，内存里就是明文；D 错，优先级是加载顺序问题，与是否泄露无关。",
        "tag": "concept"
      },
      {
        "id": "08-04-02-o2",
        "q": "给服务配一个只读单库的数据库账号，比配超级账号安全在哪里？",
        "options": [
          "只读账号无法被暴力破解，因此口令复杂度要求可以降低",
          "只读账号的连接会被自动加密，抓包拿不到明文内容",
          "泄露后破坏被限制在该库的读操作上，写入与跨库访问会被拒绝",
          "只读账号不占用连接池配额，因此服务更不容易被打挂"
        ],
        "answer": 2,
        "explain": "C 对：最小权限把凭据的能力面收窄，泄露后的影响范围由授权范围封顶。A 错，可破解性与权限范围无关，弱口令照样会被撞开；B 错，账号权限不决定传输是否加密，加密通道要单独配置；D 错，连接池配额由服务端参数决定，与账号权限无关。",
        "tag": "principle"
      },
      {
        "id": "08-04-02-o3",
        "q": "代码用 logging.info(f'请求参数 {params}') 打印，而 params 里含接口密钥，后果是什么？",
        "options": [
          "密钥进入日志存储与下游采集链路，可以按明文搜到且难以彻底清除",
          "日志框架会识别密钥字段名并自动替换成星号再落盘",
          "只有调试级别才会写文件，信息级别不会进入日志文件",
          "f-string 的结果是惰性求值，不真正输出时不会完成格式化"
        ],
        "answer": 0,
        "explain": "A 对：字符串已格式化完成，密钥随日志进入文件、采集器与备份，清理要覆盖全部副本。B 错，标准日志框架不认识业务字段名，不会自动脱敏；C 错，信息级别通常正是生产默认级别，落盘最常见；D 错，f-string 在传参前就完成求值，惰性求值的是百分号风格的参数。",
        "tag": "pitfall"
      },
      {
        "id": "08-04-02-o4",
        "q": "未设置 API_KEY 环境变量时，下面这段代码的两行输出依次是什么？\n\nimport os\nkey = os.environ.get('API_KEY', '')\nif not key:\n    key = 'dev-placeholder-key-000'\nprint(len(key) > 0)\nprint(key.startswith('dev-'))",
        "options": [
          "True 与 False",
          "False 与 True",
          "抛出 KeyError",
          "True 与 True"
        ],
        "answer": 3,
        "explain": "D 对：环境变量缺失时取到空串，触发兜底赋值，长度判断为真且值以 dev- 开头。A 错，兜底值本身就是 dev- 前缀，第二行为真；B 错，第一行已经赋值成功，长度不为 0；C 错，带默认值的 get 不会抛 KeyError，只有用方括号索引才抛。",
        "tag": "practice"
      },
      {
        "id": "08-04-02-o5",
        "q": "生产环境的第三方支付密钥需要每 90 天轮换一次，哪种方案最合适？",
        "options": [
          "把两套密钥都写进代码，按环境名分支切换，轮换时发一次版",
          "密钥放密钥服务，运行时拉取短时凭据，轮换由服务端下推完成",
          "每次请求都从配置文件读取密钥，改文件后重启进程即完成轮换",
          "密钥硬编码后由运维手工改动字节，用文件哈希校验一致性"
        ],
        "answer": 1,
        "explain": "B 对：凭据由服务端下发且短时有效，轮换成为服务端动作，应用不必重启或发版。A 错，两套密钥仍在代码里，轮换等于发版，泄露面还翻倍；C 错，配置文件仍随镜像分发，重启会造成可用性中断；D 错，手改产物不可审计也不可回滚，哈希只证明文件没被动过。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "08-04-02-s1",
        "task": "实现一个配置加载器：从环境变量读取密钥，缺失时立即失败；提供脱敏方法；并让配置对象的 repr 不含明文密钥，用断言证明这一点。",
        "scaffold": "import os\nfrom dataclasses import dataclass\n\n\ndef mask(value):\n    # 只保留首尾各两位，其余替换成星号\n    raise NotImplementedError\n\n\n@dataclass\nclass Config:\n    api_key: str\n    db_url: str\n\n    @classmethod\n    def from_env(cls, env=None):\n        # 缺少 API_KEY 或 DB_URL 时抛 RuntimeError\n        raise NotImplementedError\n\n    def masked(self):\n        # 返回可安全打印的字典\n        raise NotImplementedError\n\n\nif __name__ == '__main__':\n    cfg = Config.from_env({'API_KEY': 'sk-live-9f3a71c2', 'DB_URL': 'postgres://u:p@db:5432/app'})\n    print(cfg.masked())",
        "solution": "import logging\nimport os\nfrom dataclasses import dataclass, field\n\n\ndef mask(value):\n    if len(value) \u003c= 4:\n        return '*' * len(value)\n    return value[:2] + '*' * (len(value) - 4) + value[-2:]\n\n\n@dataclass\nclass Config:\n    api_key: str = field(repr=False)\n    db_url: str = field(repr=False)\n    debug: bool = False\n\n    @classmethod\n    def from_env(cls, env=None):\n        src = os.environ if env is None else env\n        missing = [k for k in ('API_KEY', 'DB_URL') if not src.get(k)]\n        if missing:\n            raise RuntimeError('缺少必需配置: ' + ', '.join(missing))\n        return cls(api_key=src['API_KEY'], db_url=src['DB_URL'], debug=src.get('DEBUG') == '1')\n\n    def masked(self):\n        return {\n            'api_key': mask(self.api_key),\n            'db_url': mask(self.db_url),\n            'debug': str(self.debug),\n        }\n\n\ndef main():\n    logging.basicConfig(level=logging.INFO, format='%(levelname)s %(message)s')\n    env = {'API_KEY': 'sk-live-9f3a71c2', 'DB_URL': 'postgres://u:p@db:5432/app'}\n\n    cfg = Config.from_env(env)\n    logging.info('配置已加载 %s', cfg.masked())\n    print('repr:', repr(cfg))\n    assert '9f3a71c2' not in repr(cfg)\n\n    try:\n        Config.from_env({})\n    except RuntimeError as exc:\n        print('缺失即失败:', exc)\n    else:\n        raise AssertionError('缺少密钥时应立即报错')\n\n    print('脱敏输出:', cfg.masked())\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否在缺少任一项时抛错，而不是用空串继续往下跑",
          "能否证明脱敏之后的字符串不包含完整密钥",
          "能否让配置对象的 repr 不输出明文密钥",
          "能否说明为什么不该把密钥放进随代码提交的环境文件"
        ],
        "hints": [
          "先想清楚哪些字段必填，缺失就尽早抛错",
          "掩码要处理很短的值，避免尾部位数把整个值暴露出来",
          "dataclass 的字段声明支持单独关闭 repr 输出"
        ]
      }
    ]
  },
  "08-04-03": {
    "concept": {
      "oneLine": "第三方包即外部代码执行权，必须固定版本、核查来源、持续扫描告警",
      "points": [
        "安装一个包等于把它的构建钩子与运行时代码一起引入，构建期也可能执行代码。",
        "锁文件固定解析结果，声明只表达可接受范围，两者缺一就会在不同机器上漂移。",
        "漏洞扫描看已知条目与版本区间，扫不到未公开的问题，也不能替代来源校验。",
        "来源校验包括索引地址、包签名与哈希固定，防的是包名抢注与镜像投毒。",
        "传递依赖同样要锁，直接依赖干净不代表整棵依赖树里没有可疑包。"
      ],
      "terms": [
        {
          "name": "锁文件",
          "def": "记录完整解析结果与哈希的清单，使安装可复现。"
        },
        {
          "name": "依赖混淆",
          "def": "用与内部包同名的公开包抢占解析优先级，从而装入攻击者代码。"
        },
        {
          "name": "包名抢注",
          "def": "注册与常用包拼写相近的名字，诱导误装。"
        },
        {
          "name": "构建期代码执行",
          "def": "安装或构建依赖时运行其声明的钩子脚本，发生在导入之前。"
        }
      ]
    },
    "principle": {
      "body": "机制上，安装器做的是一次约束求解：读声明的版本范围，从索引拉取元数据，回溯选出一组互相兼容的版本，再下载构件并按构建协议在隔离环境里构建、解包到站点包目录。这条链路上有三个可被利用的位置：解析结果不固定，每次装到的版本可能不同；下载来源不唯一，额外索引与镜像都能插入同名包；构建过程执行代码，构件的钩子可以读写文件与联网。供应链攻击基本落在这三处之一。\n\n设计动因是复现性与生态开放性的张力。版本范围让上游修复能自动流入，但范围越宽，行为漂移风险越大；锁文件把一次成功解析固化成精确版本，使昨天能跑这件事可被复现。哈希固定把同名同版本收紧到同字节，才能挡住在同一版本号下重发不同内容的替换攻击，只锁版本号挡不住这一类。\n\n失效边界值得逐条说清。扫描器只覆盖已公开的漏洞库，对刚投毒的新版本无能为力，而投毒往往正是选在最新版。锁文件只锁住本次解析到的传递依赖，新增一个直接依赖会触发重新解析，可能把旧传递依赖整体升级。哈希校验只证明字节没变，不告诉你这份字节是否可信。私有源与公开源并存时，包名解析优先级由版本号比较决定，攻击者用一个更高版本的公开同名包即可胜出。\n\n可验证结论：在干净虚拟环境里按锁文件装两遍，比对冻结清单的输出应完全一致；把锁文件里的一个哈希改掉，安装应因哈希不匹配而失败；观察安装过程是否产生外部网络请求，可判断构件阶段是否有外部调用。",
      "source": null,
      "pitfalls": [
        "只用下限声明依赖而不设上限，上游发布破坏性版本后重建环境直接失败或行为改变。",
        "配了额外索引却没锁来源，公开源上的同名高版本会覆盖内部包，装进去的是别人的代码。",
        "锁文件生成了但安装时不校验哈希，锁文件退化成一份装饰性清单，替换包照样能过。",
        "只看直接依赖的漏洞报告，传递依赖里的旧版本常年无人升级，成为最长的暴露窗口。"
      ]
    },
    "objective": [
      {
        "id": "08-04-03-o1",
        "q": "依赖声明里的版本范围与锁文件，各自承担什么职责？",
        "options": [
          "声明表达可接受的版本区间，锁文件记录一次解析后的精确版本与哈希",
          "声明是锁文件的冗余副本，两者内容一致，保留只为兼容旧工具",
          "锁文件只固定直接依赖，传递依赖仍由声明里的范围决定",
          "声明用于生产安装，锁文件只在开发机上用于加速解析"
        ],
        "answer": 0,
        "explain": "A 对：声明给约束，锁文件给结果，前者可放宽、后者必须精确。B 错，两者语义不同，声明含糊而锁文件精确，不是副本关系；C 错，锁文件的意义正是把传递依赖一并固定；D 错，生产安装才最需要确定性，开发机反而可以放宽。",
        "tag": "concept"
      },
      {
        "id": "08-04-03-o2",
        "q": "安装依赖时可能执行第三方代码，这发生在哪一步？",
        "options": [
          "只有导入该包的模块时才会执行，安装过程是纯粹的复制",
          "解析版本与下载元数据只读索引，但构建与安装钩子可以运行动作",
          "安装器会先静态扫描源码，确认没有危险调用后才允许构建",
          "只有源码分发形态会执行代码，二进制构件因此完全安全"
        ],
        "answer": 1,
        "explain": "B 对：构建协议的后端在安装或构建时可运行钩子脚本，读写文件与联网都可能。A 错，构建钩子先于导入执行；C 错，安装器不做安全静态审计，它只保证协议正确；D 错，二进制构件同样可在安装与导入期执行包内代码，二进制不等于无害。",
        "tag": "principle"
      },
      {
        "id": "08-04-03-o3",
        "q": "配置里把主索引指向内部源，同时加了指向公开源的额外索引地址，风险是什么？",
        "options": [
          "额外索引只是备用，内部源失败时才查询，正常情况下不会命中公开源",
          "公开源会被自动禁用，因为主索引的优先级固定更高",
          "风险仅限于下载变慢，实际安装的包内容仍以内部源为准",
          "两个源进同一候选池，同名包按版本号比较，公开源的高版本可顶掉内部包"
        ],
        "answer": 3,
        "explain": "D 对：多源并存时所有候选同池比较版本，公开源同名高版本会胜出。A 错，它不是故障转移语义，而是同一个候选池；B 错，没有这种自动禁用机制，胜负由版本号决定；C 错，装到别的包属于代码执行风险，与下载速度无关。",
        "tag": "pitfall"
      },
      {
        "id": "08-04-03-o4",
        "q": "下面代码的两行输出依次是什么？\n\nimport hashlib\nlock = {'pkg': {'version': '1.2.3', 'sha256': 'a' * 64}}\nblob = b'pkg-1.2.3-wheel'\ndigest = hashlib.sha256(blob).hexdigest()\nok = digest == lock['pkg']['sha256']\nprint(ok)\nprint(len(lock['pkg']['sha256']) == 64)",
        "options": [
          "False 与 False",
          "True 与 True",
          "False 与 True",
          "True 与 False"
        ],
        "answer": 2,
        "explain": "C 对：真实摘要不可能恰等于六十四个 a，故第一行为假；而锁文件里的哈希串长度确实是六十四个字符，第二行为真。A 错，长度判断为真；B 错，摘要不匹配；D 错，两行结果被写反了。",
        "tag": "practice"
      },
      {
        "id": "08-04-03-o5",
        "q": "团队要在持续集成里重建生产环境，安装依赖时最稳妥的做法是什么？",
        "options": [
          "直接安装最新的直接依赖，让解析器每次挑最新的兼容版本",
          "用锁文件加哈希校验安装，校验失败即中止，并定期用扫描器更新锁文件",
          "把站点包目录整体打包进仓库，安装时解压到目标环境",
          "只固定直接依赖的版本，传递依赖交给上游维护者保证"
        ],
        "answer": 1,
        "explain": "B 对：哈希校验把同名同版本收紧到同字节，失败即中止保证不会静默装到替换包，定期扫描维持漏洞可见性。A 错，每次解析都可能漂移，破坏可复现性；C 错，二进制产物混进仓库无法审计来源且跨平台失效；D 错，传递依赖正是投毒高发区，交给上游等于放弃控制。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "08-04-03-s1",
        "task": "写一个锁文件校验脚本：按清单逐个计算本地构件的哈希，把「文件缺失」「未固定哈希」「摘要不匹配」三种失败分开报出，并输出可恢复清单。",
        "scaffold": "import hashlib\nfrom pathlib import Path\n\n\ndef sha256_of(path):\n    # 分块读取，避免大文件整体载入内存\n    raise NotImplementedError\n\n\ndef verify(lock, root):\n    # 返回 (通过清单, 失败清单)；哈希为空视为未固定\n    raise NotImplementedError\n\n\nif __name__ == '__main__':\n    root = Path('dist')\n    lock = {'requests': {'version': '2.31.0', 'sha256': '\u003c填入真实摘要>'}}\n    print(verify(lock, root))",
        "solution": "import hashlib\nimport json\nimport tempfile\nfrom pathlib import Path\n\nLOCK = {\n    'requests': {'version': '2.31.0', 'sha256': None},\n    'urllib3': {'version': '1.26.18', 'sha256': None},\n}\n\n\ndef sha256_of(path):\n    digest = hashlib.sha256()\n    with path.open('rb') as fh:\n        for chunk in iter(lambda: fh.read(8192), b''):\n            digest.update(chunk)\n    return digest.hexdigest()\n\n\ndef verify(lock, root):\n    passed, failed = [], []\n    for name, meta in lock.items():\n        target = root / '{}-{}.whl'.format(name, meta['version'])\n        if not target.exists():\n            failed.append(name + ': 文件缺失')\n            continue\n        if meta['sha256'] is None:\n            failed.append(name + ': 锁文件未固定哈希')\n            continue\n        if sha256_of(target) != meta['sha256']:\n            failed.append(name + ': 摘要不匹配')\n        else:\n            passed.append(name + ': ok')\n    return passed, failed\n\n\ndef main():\n    with tempfile.TemporaryDirectory() as tmp:\n        root = Path(tmp)\n        (root / 'requests-2.31.0.whl').write_bytes(b'trusted-bytes')\n        (root / 'urllib3-1.26.18.whl').write_bytes(b'tampered-bytes')\n\n        lock = json.loads(json.dumps(LOCK))\n        lock['requests']['sha256'] = sha256_of(root / 'requests-2.31.0.whl')\n        lock['urllib3']['sha256'] = '0' * 64\n\n        passed, failed = verify(lock, root)\n        print('通过:', passed)\n        print('失败:', failed)\n        assert passed == ['requests: ok'], passed\n        assert any('urllib3' in item for item in failed), failed\n        print('校验行为符合预期')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否在文件缺失时报出具体包名而不是静默跳过",
          "能否把「未固定哈希」与「摘要不匹配」区分成两种失败原因",
          "能否在构建产物被替换后给出失败而不是通过",
          "能否说明为什么哈希校验比只锁版本号更强"
        ],
        "hints": [
          "先实现分块摘要函数，再写比对循环，两件事分开写更清楚",
          "失败原因要能区分缺失、未固定、不匹配三种情况",
          "用临时目录造两个文件，一个哈希正确一个错误来验证"
        ]
      }
    ]
  },
  "08-04-04": {
    "concept": {
      "oneLine": "用超时与熔断把故障挡在调用点，用降级返回可接受的兜底结果",
      "points": [
        "熔断是闭合、打开、半开的三态机，半开用少量探测请求验证下游是否恢复。",
        "没有超时就没有熔断，调用挂住时状态机拿不到失败信号，窗口计数不会增长。",
        "隔离按资源维度切分：线程池、连接池、信号量各自限住一类下游的占用。",
        "降级必须给出明确的业务兜底值，返回空列表容易与真实无数据混淆。",
        "熔断针对持续失败而非单次失败，阈值与窗口长度共同决定误判率。"
      ],
      "terms": [
        {
          "name": "熔断器",
          "def": "统计失败率并在超过阈值时切断调用的状态机。"
        },
        {
          "name": "半开状态",
          "def": "打开态之后放行少量探测请求，成功则恢复闭合的过渡状态。"
        },
        {
          "name": "降级",
          "def": "主路径不可用时返回兜底结果，保住核心功能可用。"
        },
        {
          "name": "舱壁隔离",
          "def": "把资源池按下游切分，单个下游故障不耗尽全局资源。"
        }
      ]
    },
    "principle": {
      "body": "机制上，一次下游调用要过四道闸：超时、重试、熔断、隔离。超时先把等待变成有限等待，让调用点必定在有限时间内返回；重试在有限次数内重放，必须配退避与抖动；熔断器维护滑动窗口的失败计数，失败率越过阈值就切到打开态，此后所有调用在客户端直接返回错误、不发出任何网络请求，窗口过期后进入半开，只放一个探测请求；隔离把承载调用的资源按下游分池，避免一个慢下游占满全局池。\n\n设计动因是故障传导的形状。下游变慢时，调用方的等待时间被拉长，线程在等待中被占着不放，上游请求继续涌入，队列增长，整个服务在自己没出错的情况下耗尽并发。熔断切断的是继续尝试这个动作，让失败变成立即、廉价、可统计的事件；隔离切断的是共享资源这条传导路径。两者合用才能把一次下游抖动限制在局部。\n\n失效边界很具体。第一，超时缺失时熔断拿不到失败信号，因为调用根本没返回，窗口计数不再增长。第二，重试与熔断会互相抵消，熔断刚打开时上层重试仍在放大流量。第三，阈值过敏感会把抖动判成持续故障，半开探测过于频繁则等于没有熔断。第四，降级返回的兜底值若与真实值同形，调用方无法区分没有数据与下游故障，错误会以数据缺失的方式静默扩散。\n\n可验证结论：用一个可控延迟的下游做实验，超时设成零点二秒、下游延迟调到一秒，观察调用方在三次失败后是否在毫秒级返回而非继续等待；比对熔断打开前后调用方线程池的占用数，打开态下占用应停止增长。",
      "source": null,
      "pitfalls": [
        "只设连接超时不设读超时，下游接受了连接却迟迟不返回，调用仍会无限期挂住。",
        "熔断打开后上层仍在做无上限重试，被切断的流量翻倍打回下游，熔断形同虚设。",
        "降级直接返回空列表，调用方无法区分确实没有数据与下游故障，缺失会静默流进统计。",
        "所有下游共用一个线程池，一个慢依赖占满之后健康依赖也拿不到线程。"
      ]
    },
    "objective": [
      {
        "id": "08-04-04-o1",
        "q": "熔断器的打开状态与降级策略，两者的区别在于什么？",
        "options": [
          "打开状态是在客户端直接拒绝调用不再发请求，降级是失败后返回兜底结果",
          "两者是同一件事的两种叫法，都指返回缓存里的旧值",
          "打开状态只影响读请求，降级只影响写请求",
          "降级必须先进入打开状态才能触发，二者有严格的依赖顺序"
        ],
        "answer": 0,
        "explain": "A 对：熔断管要不要发请求，降级管发不出去时给什么结果，是两道不同的决策。B 错，熔断可以配任意兜底策略，返回旧值只是降级的一种实现；C 错，读写请求都可熔断也可降级，与请求类型无关；D 错，降级可由超时、异常、限流多种原因触发，不依赖熔断状态。",
        "tag": "concept"
      },
      {
        "id": "08-04-04-o2",
        "q": "熔断器从打开态恢复到闭合态，中间那一步在做什么？",
        "options": [
          "直接把状态改回闭合，然后立刻按全量流量放行",
          "永久停在打开态，必须人工重启进程才能恢复",
          "进入半开，只放行少量探测请求，成功率达到要求才恢复闭合",
          "把失败计数清零后立刻恢复，窗口内容一并丢弃"
        ],
        "answer": 2,
        "explain": "C 对：半开是一次受控试验，用少量真实请求验证下游是否恢复，避免全量流量再次打崩刚起来的下游。A 错，直接全量放行等于把恢复期的下游再压一遍；B 错，自动恢复是熔断器的基本能力，人工重启不可接受；D 错，只清计数而不试探无法判断下游是否还坏着，会陷入反复打开。",
        "tag": "principle"
      },
      {
        "id": "08-04-04-o3",
        "q": "代码只设了连接超时五秒，读超时留空，下游卡住不返回时会发生什么？",
        "options": [
          "连接超时同时覆盖读取阶段，五秒内必定返回",
          "底层会自动套用系统默认的读超时，通常是五秒",
          "五秒后连接超时生效，调用会正常抛出超时异常",
          "连接已经建立，读取阶段没有上限，调用线程可能长时间挂住不返回"
        ],
        "answer": 3,
        "explain": "D 对：连接超时只约束建立连接这一段，握手成功后读取等待没有上限。A 错，两类超时是独立参数，不存在覆盖关系；B 错，很多客户端读超时默认是无限等待，不会自动套用连接超时的值；C 错，超时只作用于连接阶段，已连上的连接不受它约束。",
        "tag": "pitfall"
      },
      {
        "id": "08-04-04-o4",
        "q": "执行下面代码，print 的输出是什么？\n\nclass Breaker:\n    def __init__(self, limit=3):\n        self.limit = limit\n        self.fails = 0\n        self.open = False\n\n    def call(self, ok):\n        if self.open:\n            return 'blocked'\n        if ok:\n            self.fails = 0\n            return 'ok'\n        self.fails += 1\n        if self.fails >= self.limit:\n            self.open = True\n        return 'fail'\n\nb = Breaker()\nprint([b.call(x) for x in (False, False, False, True)])",
        "options": [
          "['fail', 'fail', 'fail', 'blocked']",
          "['fail', 'fail', 'blocked', 'blocked']",
          "['fail', 'blocked', 'blocked', 'blocked']",
          "['fail', 'fail', 'fail', 'fail']"
        ],
        "answer": 0,
        "explain": "A 对：前三次失败把计数推到阈值，第三次返回前已置为打开态，第四次在入口就被拦下返回 blocked。B 错，第二次失败时计数只有二，尚未到阈值；C 错，第二次同样不到阈值；D 错，打开态下不会再走到失败分支，返回的是 blocked 而不是 fail。",
        "tag": "practice"
      },
      {
        "id": "08-04-04-o5",
        "q": "一个服务依赖八个下游，其中一个慢查询依赖偶尔耗时三十秒，怎么隔离最有效？",
        "options": [
          "把整体超时从三十秒调到三十五秒，留足余量避免误杀",
          "为这个下游单独设短超时与独立线程池，超阈值时熔断并降级返回缓存",
          "提升全局线程池上限到足够大，让慢请求不再占满资源",
          "给所有下游统一加三次重试，靠重试覆盖偶发的慢请求"
        ],
        "answer": 1,
        "explain": "B 对：独立池切断共享资源这条传导路径，短超时与熔断让慢调用快速失败，降级保住主流程。A 错，放宽超时让线程被占用更久，故障传导更快；C 错，加容量只是推迟资源耗尽，慢下游仍会吃光池子；D 错，对慢查询重试会成倍放大下游压力，把偶发拖成持续。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "08-04-04-s1",
        "task": "实现一个三态熔断器与超时包装：连续失败达到阈值后切换为打开态，打开态期间调用在毫秒级返回降级值，窗口过期后进入半开并允许一次探测。",
        "scaffold": "import time\n\n\nclass Breaker:\n    def __init__(self, fail_threshold=3, reset_after=0.5):\n        self.fail_threshold = fail_threshold\n        self.reset_after = reset_after\n        self.fails = 0\n        self.state = 'closed'\n        self.opened_at = 0.0\n\n    def record(self, ok):\n        # 成功清零并闭合；失败累加，达到阈值进入打开态\n        raise NotImplementedError\n\n\ndef guarded_call(breaker, fn, timeout):\n    # 打开态直接返回降级值；否则在超时约束内调用 fn\n    raise NotImplementedError\n\n\nif __name__ == '__main__':\n    breaker = Breaker(3, 0.2)\n    for _ in range(3):\n        print(guarded_call(breaker, lambda: time.sleep(1.0), 0.1), breaker.state)\n    print(guarded_call(breaker, lambda: 'fresh', 0.1), breaker.state)",
        "solution": "import time\nfrom dataclasses import dataclass, field\n\n\n@dataclass\nclass Breaker:\n    fail_threshold: int = 3\n    reset_after: float = 0.5\n    _fails: int = field(default=0, init=False, repr=False)\n    _state: str = field(default='closed', init=False, repr=False)\n    _opened_at: float = field(default=0.0, init=False, repr=False)\n\n    @property\n    def state(self):\n        if self._state == 'open' and time.monotonic() - self._opened_at >= self.reset_after:\n            self._state = 'half_open'\n        return self._state\n\n    def record(self, ok):\n        if ok:\n            self._fails = 0\n            self._state = 'closed'\n            return\n        self._fails += 1\n        if self._fails >= self.fail_threshold:\n            self._state = 'open'\n            self._opened_at = time.monotonic()\n\n\ndef guarded_call(breaker, fn, timeout):\n    if breaker.state == 'open':\n        return 'degraded'\n    started = time.monotonic()\n    result = None\n    failed = False\n    try:\n        result = fn()\n    except TimeoutError:\n        failed = True\n    elapsed = time.monotonic() - started\n    if failed or elapsed > timeout:\n        breaker.record(False)\n        return 'degraded'\n    breaker.record(True)\n    return result\n\n\ndef slow_task():\n    time.sleep(1.0)\n    raise TimeoutError('下游超时')\n\n\ndef main():\n    breaker = Breaker(fail_threshold=3, reset_after=0.2)\n\n    for i in range(3):\n        value = guarded_call(breaker, slow_task, timeout=0.1)\n        print('第 {} 次: {} 状态: {}'.format(i + 1, value, breaker.state))\n\n    started = time.monotonic()\n    value = guarded_call(breaker, slow_task, timeout=0.1)\n    fast = (time.monotonic() - started) * 1000\n    print('熔断后调用: {} 状态: {} 耗时 {:.1f} ms'.format(value, breaker.state, fast))\n    assert fast \u003c 50, fast\n\n    time.sleep(0.25)\n    print('窗口过后状态:', breaker.state)\n\n    value = guarded_call(breaker, lambda: 'fresh-data', timeout=0.1)\n    print('探测结果: {} 状态: {}'.format(value, breaker.state))\n    assert value == 'fresh-data'\n    assert breaker.state == 'closed'\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否让连续三次失败后第四次调用不再真正发起下游调用",
          "能否证明打开态下的调用耗时远小于设定的超时值",
          "能否在窗口过期后从打开态进入半开并允许一次成功探测",
          "能否说明为什么缺少超时会让熔断器失效"
        ],
        "hints": [
          "用单调时钟记录打开时刻，据此判断是否到了试探时间",
          "打开态要在调用之前判断，不要等失败之后才判断",
          "探测成功后要把失败计数清零，否则会立刻重新打开"
        ]
      }
    ]
  },
  "08-04-05": {
    "concept": {
      "oneLine": "备份的价值只由恢复验证那一刻决定，未演练的备份只是磁盘占用",
      "points": [
        "备份的验收标准是在目标时间内把服务恢复到目标时间点，而不是文件存在。",
        "恢复点目标决定备份频率，恢复时间目标决定恢复手段，两者要从业务倒推。",
        "恢复流程包含依赖：账号、密钥、配置、证书、下游连接，只还原数据不够。",
        "演练要跑完整链路，只做单点还原测试会漏掉顺序与权限问题。",
        "备份介质应与生产分属不同账号与不同区域，否则同一次事故会一起消失。"
      ],
      "terms": [
        {
          "name": "恢复点目标",
          "def": "可容忍丢失的数据时间跨度，由备份间隔与日志保留共同决定。"
        },
        {
          "name": "恢复时间目标",
          "def": "从故障发生到服务重新可用的可接受时长。"
        },
        {
          "name": "增量链",
          "def": "以某次全量为基线，逐层叠加变化得到的还原序列。"
        },
        {
          "name": "恢复演练",
          "def": "在隔离环境按真实流程重放恢复，验证可用性与实际耗时。"
        }
      ]
    },
    "principle": {
      "body": "机制上，备份是复制字节，恢复是重建一个可运行的状态，两者难度差一个量级。备份链路只需要读源、写目标、记元信息；恢复链路要按依赖顺序重建：先有存储与权限，再有账号与密钥，然后是数据文件，最后才是进程与配置；数据库还要考虑日志重放、版本兼容与复制拓扑重建。备份工具能把文件搬过去，但它不知道应用启动前必须先有那张证书。\n\n设计动因是成本与风险的错配。备份成本随频率与保留期线性上升，故障带来的是数据损失与停机，两者在不同业务里的权重差异极大。恢复点目标与恢复时间目标把这种权衡写成可验收指标：前者是能丢多少，由备份间隔与日志保留决定；后者是要多久起来，由恢复手段决定，从快照回滚、从副本提升到从备份全量重建，耗时依次上升。先定指标再选手段，才能避免备份做了却从没想过怎么恢复。\n\n失效边界有四类。备份文件本身可能损坏或加密密钥丢失，未校验的备份等于未知状态。增量链上任何一环损坏会让其后全部不可用，全量与增量混用的策略把这种风险藏进了链长。备份与生产共用云账号时，一次误删或凭据泄露会把两者同时抹掉。备份含明文敏感数据时，介质本身成了新的泄露面。\n\n可验证结论：在隔离环境里完整重放一次恢复，记录从零到服务健康的总耗时并与目标对比；对备份文件做一次实际还原后查询关键表行数与最新时间戳，与生产比对差异；删掉一个中间增量再尝试恢复，观察是否如预期失败。",
      "source": null,
      "pitfalls": [
        "备份任务从未校验可还原性，真出事时才发现文件是零字节或被加密且密钥已丢。",
        "只备份数据库不备份密钥与配置，恢复后服务起不来，数据在但证书与账号缺。",
        "备份与生产放在同一账号或同一区域，一次误删或权限失守把两边一起清空。",
        "增量链长达数十层却从不做全量基线，中间任一环损坏导致整条链不可恢复。"
      ]
    },
    "objective": [
      {
        "id": "08-04-05-o1",
        "q": "恢复点目标与恢复时间目标分别约束什么？",
        "options": [
          "前者约束可容忍的数据丢失时间跨度，后者约束恢复所需时间",
          "前者是备份文件的大小上限，后者是恢复时允许的并发数",
          "前者约束恢复耗时，后者约束可丢失的数据量，两者常被混用",
          "两者都是备份频率的别名，只是不同团队的叫法不同"
        ],
        "answer": 0,
        "explain": "A 对：前者换算成能丢多久的数据，后者换算成多久能重新提供服务。B 错，它们与文件大小、并发数无关；C 错，两者定义被互换，是常见的张冠李戴；D 错，备份频率只是影响前者的手段之一，与后者无关。",
        "tag": "concept"
      },
      {
        "id": "08-04-05-o2",
        "q": "为什么「备份成功」并不等于「能恢复」？",
        "options": [
          "因为备份工具只校验源文件权限，不校验目标写入是否完成",
          "恢复要按依赖顺序重建存储、账号、密钥、数据与进程，备份只复制字节不携带这些关系",
          "因为备份文件默认加密，只有备份工具自己能读取内容",
          "恢复速度受网络带宽限制，慢到不可接受的备份等同无效"
        ],
        "answer": 1,
        "explain": "B 对：备份记录字节，恢复重建运行态，依赖顺序与外部对象都在备份之外。A 错，能否校验写入完成是另一件事，不是恢复失败的主因；C 错，加密与否取决于配置，且密钥可管理，不是结构性障碍；D 错，速度影响的是恢复时间目标，与能不能恢复是两件事。",
        "tag": "principle"
      },
      {
        "id": "08-04-05-o3",
        "q": "备份脚本只做增量、连续运行两年从未做过全量基线，最可能出什么问题？",
        "options": [
          "增量链过长，中间任一环损坏会导致其后所有增量都无法叠加还原",
          "增量备份会自动合并成全量，只需清理旧文件即可解决",
          "占用空间会比全量小，所以风险仅限于首次恢复较慢",
          "增量备份不含删除记录，恢复后数据只会多不会少"
        ],
        "answer": 0,
        "explain": "A 对：增量必须按链叠加，链上任一文件损坏或缺失会让后续环节失去还原基础。B 错，工具不会自动合并成基线，需要显式做全量；C 错，慢不是主要问题，链断裂导致的是不可恢复；D 错，多数增量方案同样记录删除，且风险方向不在多余数据上。",
        "tag": "pitfall"
      },
      {
        "id": "08-04-05-o4",
        "q": "执行下面代码，print 的两项输出依次是什么？\n\nbackups = ['b5', 'b4', 'b3', 'b2', 'b1']\nkeep = 2\nto_delete = backups[:keep]\nkept = [b for b in backups if b not in to_delete]\nprint(len(kept), kept)",
        "options": [
          "2 ['b5', 'b4']",
          "3 ['b5', 'b3', 'b2']",
          "3 ['b3', 'b2', 'b1']",
          "抛出 KeyError"
        ],
        "answer": 2,
        "explain": "C 对：列表按最新在前给出，切片取前两项恰好删掉了最新的两份备份，剩下三项按原顺序输出。A 错，长度是三而不是二，且被删的正是那两个；B 错，b5 已在删除清单里不会再出现在结果中；D 错，列表过滤与切片不会抛 KeyError，问题在于删错了对象。",
        "tag": "practice"
      },
      {
        "id": "08-04-05-o5",
        "q": "公司要求核心交易数据最多丢五分钟、停机不超过三十分钟，方案怎么定？",
        "options": [
          "每天一次全量备份，恢复时用最近一份全量，停机时间靠人工加班压缩",
          "每小时一次全量备份到同区域对象存储，恢复时按三十分钟窗口反复重试",
          "每周一次全量加每月一次增量，靠备份保留策略满足五分钟指标",
          "全量加持续日志归档满足五分钟，配合副本快速提升满足三十分钟"
        ],
        "answer": 3,
        "explain": "D 对：五分钟的丢失窗口必须靠持续归档或高频增量，三十分钟的恢复窗口要靠副本提升或热备，而不是从零重放。A 错，每日全量的窗口是二十四小时，差了两个数量级；B 错，小时级全量仍满足不了五分钟；C 错，周全量加月增量的间隔更大，频率方向也反了。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "08-04-05-s1",
        "task": "实现备份轮转与恢复前校验：按时间保留最新若干份备份，对保留项逐个比对校验和，把「清单未登记」与「校验和不符」分开报出。",
        "scaffold": "import hashlib\nfrom dataclasses import dataclass\n\n\n@dataclass\nclass Backup:\n    name: str\n    created: int\n    payload: bytes\n\n\ndef rotate(backups, keep):\n    # 返回 (保留清单, 待删清单)，最新在前\n    raise NotImplementedError\n\n\ndef verify_restorable(backups, manifest):\n    # 返回 (可恢复清单, 问题清单)，清单未登记也算问题\n    raise NotImplementedError\n\n\nif __name__ == '__main__':\n    backups = [\n        Backup('full-01', 1, b'payload-1'),\n        Backup('full-02', 2, b'payload-2'),\n        Backup('full-03', 3, b'payload-3'),\n    ]\n    print(rotate(backups, keep=2))",
        "solution": "import hashlib\nfrom dataclasses import dataclass\n\n\n@dataclass\nclass Backup:\n    name: str\n    created: int\n    payload: bytes\n\n    @property\n    def checksum(self):\n        return hashlib.sha256(self.payload).hexdigest()\n\n\ndef rotate(backups, keep):\n    ordered = sorted(backups, key=lambda b: b.created, reverse=True)\n    return ordered[:keep], ordered[keep:]\n\n\ndef verify_restorable(backups, manifest):\n    ok, bad = [], []\n    for item in backups:\n        expected = manifest.get(item.name)\n        if expected is None:\n            bad.append(item.name + ': 清单未登记')\n        elif item.checksum != expected:\n            bad.append(item.name + ': 校验和不符')\n        else:\n            ok.append(item.name)\n    return ok, bad\n\n\ndef main():\n    backups = [\n        Backup('full-01', 1, b'payload-1'),\n        Backup('full-02', 2, b'payload-2'),\n        Backup('full-03', 3, b'payload-3'),\n        Backup('full-04', 4, b'payload-4'),\n    ]\n\n    kept, dropped = rotate(backups, keep=2)\n    print('保留:', [b.name for b in kept])\n    print('待删:', [b.name for b in dropped])\n    assert [b.name for b in kept] == ['full-04', 'full-03'], kept\n\n    manifest = {b.name: b.checksum for b in backups}\n    manifest['full-03'] = '0' * 64\n\n    ok, bad = verify_restorable(kept, manifest)\n    print('可恢复:', ok)\n    print('有问题:', bad)\n    assert ok == ['full-04'], ok\n    assert any('full-03' in item for item in bad), bad\n    print('轮转与校验行为符合预期')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否让保留清单始终是最新的若干份，而不是最旧的若干份",
          "能否把「清单未登记」与「校验和不符」分成两种不同的失败原因",
          "能否在删除决策之前完成校验，避免把唯一可用的备份删掉",
          "能否说明校验和不符时为什么必须走全量重建而不是继续叠加增量"
        ],
        "hints": [
          "先按创建时间排序，再切片，不要依赖输入顺序",
          "校验要放在删除决策之前，顺序错了会删掉好备份",
          "清单里缺失的条目同样属于不可恢复，不能当成通过"
        ]
      }
    ]
  },
  "08-04-06": {
    "concept": {
      "oneLine": "给每类资源设硬上限与超时，让过载表现为可控拒绝而不是整体雪崩",
      "points": [
        "资源分四类：处理器时间、内存、文件描述符与连接、并发任务数，各自需要独立上限。",
        "无界队列只是把过载从处理器推迟到内存，延迟爆炸而错误率不下降。",
        "超时要分层：连接、读取、总调用，外层应略大于内层最坏路径之和。",
        "拒绝要有明确的错误类型与状态码，否则上游无法区分过载与真正故障。",
        "用量接近上限必须可观测，它是限流与扩容的触发信号而不是事后统计。"
      ],
      "terms": [
        {
          "name": "有界队列",
          "def": "容量固定，满了立刻走拒绝或降级，不让排队无限增长。"
        },
        {
          "name": "信号量限流",
          "def": "用计数许可控制同时在执行的任务数量。"
        },
        {
          "name": "文件描述符耗尽",
          "def": "进程可用句柄数达到上限，此后新连接与文件打开一律失败。"
        },
        {
          "name": "背压",
          "def": "下游消费变慢时让上游降速，而不是继续堆积在中间。"
        }
      ]
    },
    "principle": {
      "body": "机制上，一个请求在服务端占用的资源可以拆成几条独立通道：处理器时间、内存、文件描述符、并发许可。每条通道的耗尽方式不同：处理器耗尽表现为延迟上升与吞吐下降；内存耗尽表现为回收压力上升然后进程被杀；描述符耗尽表现为接受连接失败、新连接拿不到；并发许可耗尽表现为请求排队与超时。任何一条通道没有上限，过载就会沿着它找到系统边界。\n\n无界队列的问题在于它把过载形态从快速失败改成了排队后超时。任务进入队列时请求方已经收到超时，队列里的工作仍要算完，处理器被消耗在生产已经放弃的请求上，吞吐进一步下降，形成正反馈。有界队列把这条路径切断：队列满时立刻拒绝，上游拿到明确信号，可以退避、降级或换实例。\n\n超时分层的原因在于内外不匹配会互相掩盖。连接超时控制握手，读超时控制单次响应等待，总调用超时控制整条链路。外层若小于内层之和，外层先超时后内层仍在跑，工作白做且连接未释放；外层若远大于内层之和，一次慢调用会长时间占住许可。合理配置是外层略大于内层最坏路径之和，而不是取同一个值。\n\n失效边界：上限设得比实际容量高时等于没设；限流维度选错，按出口地址而非按调用主体，会让共享出口的用户互相拖累；拒绝路径本身消耗资源时，日志与告警风暴会把过载从业务面扩散到观测面；进程内信号量在实例数增加后不再等于全局并发上限。\n\n可验证结论：把并发数从十提到一百，观察长尾延迟与错误率曲线，若错误率不变而长尾延迟线性上升，说明瓶颈在更下层的依赖；用系统句柄上限调低后跑连接密集型压测，观察接受连接是否报错。",
      "source": null,
      "pitfalls": [
        "用无界队列缓冲请求，过载时队列无限增长，最终内存被打满而不是快速失败。",
        "连接超时、读超时与总超时全部设成同一个值，内层没跑完外层已放弃，连接还挂着。",
        "只在进程内做信号量限流，水平扩容后总并发等于实例数乘以限额，实际并未限住。",
        "句柄上限保持默认且连接从不显式关闭，长时间运行之后新连接全部失败。"
      ]
    },
    "objective": [
      {
        "id": "08-04-06-o1",
        "q": "有界队列与无界队列在过载时的关键差异是什么？",
        "options": [
          "有界队列容量小所以吞吐更低，无界队列能承载更高吞吐",
          "有界队列在满时立即拒绝，无界队列把过载转成排队并推迟到内存耗尽",
          "有界队列只对读请求生效，无界队列只对写请求生效",
          "无界队列会自动扩容到磁盘，有界队列只能放在内存里"
        ],
        "answer": 1,
        "explain": "B 对：有界队列把压力变成显式拒绝，无界队列把压力藏成延迟与内存增长。A 错，容量小不等于吞吐低，拒绝比排队更能保护吞吐；C 错，队列与读写类型无关，看的是任务形态；D 错，队列是内存结构，不存在自动扩展到磁盘的机制。",
        "tag": "concept"
      },
      {
        "id": "08-04-06-o2",
        "q": "为什么超时要分层，并且外层总超时要略大于内层之和？",
        "options": [
          "因为外层超时一旦先触发，内层工作仍在继续，连接与许可都不释放，等于白做",
          "因为分层超时能让日志格式统一，便于统计各阶段的耗时分布",
          "因为内层超时总和必须精确等于外层，否则会重复计入等待时间",
          "因为外层超时只影响客户端，服务端的资源占用不受它支配"
        ],
        "answer": 0,
        "explain": "A 对：外层先超时会造成调用方已放弃、服务端还在算的浪费，许可与连接都被占住。B 错，日志统一只是附带好处，不是分层的动因；C 错，精确相等会让边界抖动下内外同时触发，失去分层意义；D 错，服务端同样持有着连接与许可，客户端放弃并不释放它们。",
        "tag": "principle"
      },
      {
        "id": "08-04-06-o3",
        "q": "在进程内用信号量限制并发为五十，服务扩容到八个实例后实际全局并发是多少？",
        "options": [
          "仍然是五十，信号量是跨进程共享的全局计数",
          "约四百，每个实例各持有一个独立信号量，总量等于实例数乘限额",
          "约六个，实例越多每个实例的配额越小",
          "取决于操作系统调度，与实例数量无关"
        ],
        "answer": 1,
        "explain": "B 对：进程内信号量只在自身进程内计数，扩容后总量按实例数线性放大。A 错，它不跨进程共享，除非显式改用跨进程锁；C 错，不存在自动均分的机制，各实例独立按限额计数；D 错，调度影响执行顺序，不改变许可总数的算术。",
        "tag": "pitfall"
      },
      {
        "id": "08-04-06-o4",
        "q": "执行下面代码，print 的两项输出依次是什么？\n\nfrom queue import Full, Queue\n\nq = Queue(maxsize=2)\naccepted = 0\nfor i in range(4):\n    try:\n        q.put_nowait(i)\n        accepted += 1\n    except Full:\n        pass\nprint(accepted, q.qsize())",
        "options": [
          "4 4",
          "2 0",
          "2 2",
          "程序因 Full 未被捕获而中断"
        ],
        "answer": 2,
        "explain": "C 对：容量为二时前两次入队成功，后两次抛出满异常并被捕获，最终计数与队列长度都是二。A 错，只有无界队列才会让四次全部入队；B 错，入队后没有任何出队操作，长度不会是零；D 错，满异常已经被捕获，程序会继续执行。",
        "tag": "practice"
      },
      {
        "id": "08-04-06-o5",
        "q": "一批图片处理任务，单张耗时三秒且占用五百兆内存，机器十六吉字节，上限怎么设？",
        "options": [
          "不设上限，交给操作系统在内存不足时杀掉进程，代码更简单",
          "只限制并发数为三十二，让每个任务自己申请内存，靠交换区兜底",
          "把并发数设成处理器核数减一，内存压力交给垃圾回收处理",
          "按内存反推并发上限并留出余量，配上有界队列、任务超时与溢出拒绝"
        ],
        "answer": 3,
        "explain": "D 对：内存是这类任务的真实约束，按单任务占用乘并发再加余量反推才不越界，有界队列与超时把溢出转成可控拒绝。A 错，靠系统杀进程会连带影响同进程其他请求且不可预测；B 错，三十二乘五百兆已超过十六吉字节，交换区只会把耗时拖长；C 错，核数与内存占用无关，回收也收不回仍被引用的对象。",
        "tag": "tradeoff"
      }
    ],
    "subjective": [
      {
        "id": "08-04-06-s1",
        "task": "实现一个受控执行器：按内存反推并发上限，用信号量做非阻塞准入，超容量直接拒绝，超时返回明确标记并释放许可，最后统计接受与拒绝数。",
        "scaffold": "import threading\nfrom concurrent.futures import ThreadPoolExecutor\n\n\nclass BoundedExecutor:\n    def __init__(self, max_workers):\n        self.max_workers = max_workers\n        self._slots = threading.BoundedSemaphore(max_workers)\n        self._pool = ThreadPoolExecutor(max_workers=max_workers)\n        self.accepted = 0\n        self.rejected = 0\n\n    def submit(self, fn, *args, timeout=0.5):\n        # 拿不到槽位就计为拒绝并抛错；超时要返回字符串 timeout\n        raise NotImplementedError\n\n    def shutdown(self):\n        self._pool.shutdown(wait=True)\n\n\ndef memory_bound_workers(total_mb, per_task_mb, headroom=0.8):\n    # 至少返回 1，不能返回 0\n    raise NotImplementedError\n\n\nif __name__ == '__main__':\n    print('并发上限:', memory_bound_workers(16 * 1024, 500))",
        "solution": "import threading\nimport time\nfrom concurrent.futures import ThreadPoolExecutor, TimeoutError as FutureTimeout\n\n\nclass BoundedExecutor:\n    def __init__(self, max_workers):\n        if max_workers \u003c= 0:\n            raise ValueError('max_workers 必须为正数')\n        self.max_workers = max_workers\n        self._slots = threading.BoundedSemaphore(max_workers)\n        self._pool = ThreadPoolExecutor(max_workers=max_workers)\n        self.accepted = 0\n        self.rejected = 0\n\n    def submit(self, fn, *args, timeout=0.5):\n        if not self._slots.acquire(blocking=False):\n            self.rejected += 1\n            raise RuntimeError('超出并发上限，已拒绝')\n        self.accepted += 1\n        try:\n            future = self._pool.submit(fn, *args)\n            return future.result(timeout=timeout)\n        except FutureTimeout:\n            self.rejected += 1\n            return 'timeout'\n        finally:\n            self._slots.release()\n\n    def shutdown(self):\n        self._pool.shutdown(wait=True)\n\n\ndef memory_bound_workers(total_mb, per_task_mb, headroom=0.8):\n    if per_task_mb \u003c= 0:\n        raise ValueError('per_task_mb 必须为正数')\n    usable = total_mb * headroom\n    return max(1, int(usable // per_task_mb))\n\n\ndef main():\n    workers = memory_bound_workers(16 * 1024, 500)\n    print('按内存反推的并发上限:', workers)\n    assert workers == 26, workers\n\n    executor = BoundedExecutor(max_workers=2)\n    results = []\n    for i in range(3):\n        try:\n            results.append(executor.submit(lambda n=i: n * 2, timeout=1.0))\n        except RuntimeError as exc:\n            results.append('拒绝: ' + str(exc))\n    print('结果:', results)\n    print('接受:', executor.accepted, '拒绝:', executor.rejected)\n    assert executor.accepted >= 1, executor.accepted\n\n    slow = executor.submit(lambda: time.sleep(1.0) or 'done', timeout=0.05)\n    print('超时结果:', slow)\n    assert slow == 'timeout', slow\n\n    executor.shutdown()\n    print('资源上限与拒绝路径符合预期')\n\n\nif __name__ == '__main__':\n    main()",
        "checks": [
          "能否在槽位耗尽时抛错并计数，而不是阻塞等待",
          "能否在超时时返回明确标记并确保槽位被释放",
          "能否保证按内存反推的上限不会算出零或负数",
          "能否说明无界队列为什么会让过载从拒绝变成内存耗尽"
        ],
        "hints": [
          "用非阻塞获取判断能否立刻拿到槽位，拿不到就走拒绝分支",
          "释放槽位要放在 finally 里，超时路径同样需要释放",
          "反推上限时先乘余量系数再整除，最后用取最大值兜住零"
        ]
      }
    ]
  }
});

window.LANGTREE_META = {
  builtAt: '2026-12-02',
  lang: 'python',
  note: '8 阶段 / 32 主题 / 192 知识点，每点含原理正文、5 道客观题与 1 道动手题'
};
