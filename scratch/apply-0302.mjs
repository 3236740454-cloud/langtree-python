// 一次性修订 03-02 的 principle 正文长度、oneLine 与两处 solution bug。
import { readFileSync, writeFileSync } from 'node:fs'

const file = 'parts/03-02.json'
const part = JSON.parse(readFileSync(file, 'utf8'))
const L = part.leaves

const join = (...paras) => paras.join('\n\n')

L['03-02-01'].principle.body = join(
  '名字归属在编译期一次定死。函数体里只要出现一次对某名字的赋值语句，这个名字在整个函数体内都被登记成本地名，解释器不看它在第几行。内层函数引用的名字本地找不到、却在外层函数的局部名表里时，编译器把外层那个局部变量从普通栈槽提升成 cell，名字写进内层的 co_freevars。外层帧销毁后 cell 仍被内层函数对象持有，值就这样活过了栈帧。',
  '读写由此分岔。读自由变量不需要声明，LEGB 向外找到闭包层的 cell 取出对象。写则不同，内层里写 x = 1 会让编译器把 x 判成本地名，前一行再读它就抛 UnboundLocalError；要改外层那一份必须写 nonlocal x，编译器才会生成写 cell 的指令。',
  '这样设计是因为 Python 只有函数作用域，没有块作用域，名字归属必须在编译期固定才能给每个函数分配定长栈槽。若允许隐式对外层赋值，「这个 x 属于谁」就无法静态判定，语言选择「有赋值即本地」，把跨层写入降级为显式声明的例外。代价是 UnboundLocalError 几乎都出自这一条。',
  '边界有三处。nonlocal 只沿嵌套函数链向外找，找不到就 SyntaxError，跳不到模块级；类体不构成闭包作用域，类体里写的 lambda 看不到类属性；闭包存变量而非快照，循环里建的多个闭包共享同一个 cell，循环结束后全读到终值。可验证判据：f.__code__.co_freevars 给出自由变量名，f.__closure__ 给出等长 cell 元组，cell_contents 取值；把循环变量写成 lambda i=i: i 的默认值就绕开共享。',
)

L['03-02-02'].principle.body = join(
  '@ 是纯语法调整：@dec 加在 def f() 前，等价于定义完再写一句 f = dec(f)。执行时机是那条 def 被执行的时刻，模块导入跑到这里跑一次，函数体内的嵌套 def 每调用外层函数跑一次。装饰器顶层（不是包装函数内部）的代码只在定义时执行一次。',
  '装饰器返回什么，名字就绑什么。返回新建的包装函数最常见；返回原函数等于什么都不做；返回非可调用对象，之后调用得到 TypeError。包装层的契约是接住调用方原本会传的一切参数，所以签名通常写成 wrapper(*args, **kwargs) 再原样转发；写死形参时多传一个关键字就报错，报错位置却在包装层。',
  '动因是统一插入横切逻辑：日志、计时、重试、缓存、权限检查都要在调用前后做事，逐个函数改写会把业务代码淹掉。代价是每层包装多一次函数调用，真正的函数被藏进闭包，调试器、traceback、签名内省都多一层。',
  '不带 wraps 的后果可验证：__name__ 变成 wrapper，__doc__ 变 None，inspect.signature 显示 (*args, **kwargs)，文档工具全部失准。wraps 把 __name__、__doc__、__module__、__dict__ 从原函数拷到包装函数并挂 __wrapped__，inspect.unwrap 顺着它剥回原函数。它拷不动 __code__：包装函数的字节码不会因为戴了 wraps 就变成原函数的，co_argcount 仍按 *args 计算。写错层会让 def 直接失败或得到 None。',
)

L['03-02-03'].principle.body = join(
  '三层结构可以逐步展开。@retry(3) 出现在 def 前时，解释器先求值 retry(3) 得到一个函数，再把它作用在刚定义的 f 上，执行 decorator(f)，得到包装函数并绑定给 f。retry 收配置，decorator 收函数，wrapper 收调用参数。最外层与中间层在定义期跑完，最内层每次调用才跑。',
  '少写一层 return 的后果很具体。retry 忘记 return decorator 就返回 None，名字 f 直接绑成 None，导入能成功，第一次调用才抛 TypeError。另一种错配是定义了三层却按无参方式使用：写成 @retry 而不是 @retry(3)，此时 f 被当成 retries 传进最外层，返回的是还没被调用过的 decorator，行为整体跑偏。',
  '为什么参数要放最外层：函数签名只有一种用途。若让 dec(func, n) 同时承担装配与配置，@ 语法里就分不清哪个位置是函数，@dec 与 @dec(3) 会互相污染。分层把配置和装配拆开，代价是多一层嵌套，读代码时容易数错层，审阅时先数 return 有几层。',
  '边界：参数在定义期求值一次，之后所有调用复用同一份，把可变对象当参数并在包装层里改它，会影响该装饰器下的每一次调用；装饰器参数与被装饰函数的形参同名时，闭包层先被读到。可验证判据：type(retry(3)) 是可调用对象，retry(3)(f) 才是包装后的函数；把 @retry(3) 改成 @retry，f 会从函数变成装饰器内部的 decorator。',
)

L['03-02-04'].concept.oneLine = '三个工具分别补元数据、记调用结果、预绑参数，都在改造函数对象'

L['03-02-04'].principle.body = join(
  'wraps 做的是属性拷贝：把 __module__、__name__、__qualname__、__annotations__、__doc__ 逐个赋给包装函数，再把原函数的 __dict__ 更新进去，最后设 __wrapped__。它不碰 __code__，字节码与参数个数仍属于包装函数；inspect.signature 能报出原签名，是因为它发现 __wrapped__ 后跟进去读，包装函数并不真的拥有那些参数。',
  'lru_cache 的核心是一张字典：命中返回旧值，未命中调用原函数并存结果。键是带类型标记的元组，f(1) 与 f(1.0) 是两个键；带关键字调用还会在键里插入一段标记，f(1, 2) 与 f(1, b=2) 同样不共键。参数因此必须可哈希，传 list 或 dict 会在构造键时抛 TypeError。maxsize 有限时按最近最少使用淘汰，设 None 则只增不减；cache_info() 与 cache_clear() 分别读计数、清空。',
  'partial 保存 func、args、keywords 三样，调用时把新参数拼在已绑参数之后、新关键字合并覆盖到已绑关键字之上。它不复制函数体、不做签名校验，预绑错位置要等到真正调用才暴露；partial 也没有 __name__，需要 update_wrapper 补。',
  '边界有两条。其一，lru_cache 用在实例方法上，键里含 self，缓存条目持有实例引用，实例永不回收，长跑进程里就是内存泄漏。其二，缓存返回可变对象后调用方就地修改，下次命中拿到被改过的对象。可验证判据：同参数连续调用两次后 cache_info().misses 只增加一次，换个参数才第二次增加。',
)

L['03-02-05'].principle.body = join(
  '把两行装饰器摊平就能定序。@a 在上、@b 在下，作用在 f 上是 a(b(f))。括号从里往外算，b 先运行、a 后运行；b 处理原始 f，a 处理 b 返回的包装函数。于是有两条互逆的顺序：应用从下往上，调用从上往下。',
  '运行时的形态是一串壳。最外层包装先收到调用参数，做自己的前置动作，把参数转发给下一层；最后一层才真正执行原函数，返回值沿原路逐层加工回去。前置逻辑的顺序与调用顺序一致，后置逻辑的顺序与之相反。日志里常见的现象是 enter A、enter B、执行、exit B、exit A，方向一读就清楚。',
  '顺序为什么重要，缓存最直白。缓存在上层、日志在下层时，命中直接返回，根本不进日志那层，日志里看不到「有一次逻辑调用被省掉」；日志在上层、缓存在下层，每次调用都先记一行再进缓存，日志包含全部调用。两种排法都不算错，取决于要回答「真实计算了几次」还是「业务调用了几次」。缓存键同理：先归一化再缓存，与先缓存再归一化，算出的键不同，命中率明显偏移。',
  '边界：装饰器返回非可调用对象时，叠加会让错误提前到定义期暴露，后面的装饰器收到 None；叠了三层而某层少写 return，只在调用期崩一次，报错位置却在最外层；每层都保留 __wrapped__ 时 inspect.unwrap 能一路剥回原函数，中间某层忘了 wraps，链就在那里断掉。可验证判据：在每层包装里各打印一行标记，按出现次序直接读出两种顺序；对比 f.__wrapped__.__name__ 与 inspect.unwrap(f).__name__，能看出中间层是否漏了 wraps。',
)

L['03-02-06'].principle.body = join(
  '类能当装饰器，靠两条现有规则叠加。@dec 等价于 f = dec(f)，dec 只要可调用就行；类本身可调用，实例定义了 __call__ 后也可调用。两种写法由此分岔：类直接放在 @ 后，被装饰函数成为构造参数，f 绑成该类的实例；类实例放在 @ 后，走 __call__，绑定的是它的返回值。',
  '类直接做装饰器时，__init__(self, func) 把原函数存成属性，状态放实例属性上；f(3) 触发 __call__(self, 3)，内部再调 self.func(3)。好处是状态公开：能直接读、能断言、能写日志，而闭包的状态藏在 cell 里只能靠 __closure__ 反查。代价是每个被装饰函数多一个实例，且 inspect.isfunction(f) 返回 False。',
  '容易翻车的地方在方法上。把实例当方法装饰器时，obj.method 取值先查类属性，发现它不是函数就原样返回；于是 obj.method(3) 里的 3 落到 self 之外的位置，报错是参数个数不对。修法是实现 __get__(self, instance, owner)，instance 不为 None 时返回把 self.func 绑定到 instance 的可调用对象。',
  '另一条边界是共享。装饰器实例只创建一次，被装饰的每个函数都指向同一实例，计数与缓存被所有函数共用；要让每个函数各自计数，就把实例当工厂，在 __call__(self, func) 里返回新包装对象。可验证判据：inspect.isfunction(dec) 对类装饰器为 False、对闭包为 True；obj.method(3) 是否报参数缺失，直接暴露 __get__ 有没有实现。',
)

// solution 修正
const s1 = L['03-02-01'].subjective[0]
s1.solution = s1.solution.replace(
  "    assert table[0].__closure__ is None, '用默认参数就没有闭包' if False else True",
  "    assert table[2].__defaults__ == (3,), '倍率固在默认值里'",
)

const s4 = L['03-02-04'].subjective[0]
s4.solution = s4.solution.replace(
  'assert slow_square.cache == {(3, ()): 9}',
  'assert slow_square.cache == {((3,), ()): 9}',
)

const s5 = L['03-02-05'].subjective[0]
s5.solution = s5.solution.replace(
  'import functools\n\n\ndef log_calls',
  'import functools\nimport inspect\n\n\ndef log_calls',
)
s5.solution = s5.solution.replace(
  '    assert functools.unwrap(add) is not None',
  "    assert inspect.unwrap(add).__name__ == 'add'",
)

for (const [id, leaf] of Object.entries(L)) {
  console.log(id, 'body=' + leaf.principle.body.length, 'oneLine=' + leaf.concept.oneLine.length)
}

writeFileSync(file, JSON.stringify(part, null, 2) + '\n', 'utf8')
console.log('patched')
