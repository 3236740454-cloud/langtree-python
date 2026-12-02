# -*- coding: utf-8 -*-
"""生成 parts/07-04.json（数据处理与科学计算）。"""
import json
from pathlib import Path

OUT = Path(r"F:/Workspace/Projects/python-knowledge-tree/parts/07-04.json")

L1 = {
    "concept": {
        "oneLine": "一张带行列标签的二维表，算术按标签对齐而不是按位置配对",
        "points": [
            "DataFrame 是一组列加行索引与列索引，取一列得到保留原索引的 Series 且基本不复制数据",
            "两个 Series 做算术先取索引并集再按标签填空，长度相同完全不代表能配对得上",
            "loc 按标签取、iloc 按位置取，混用不会报错而是静默取到别的行，排查成本极高",
            "逐行 iterrows 会把每行装箱成 Series 并做类型提升，热路径上比整列运算慢两个数量级",
            "方法链多数返回新对象，视图还是副本取决于是否触发写入，链式赋值因此常常不落回原表",
        ],
        "terms": [
            {"name": "Index", "def": "挂在行或列上的不可变标签数组，唯一性与顺序决定对齐和查找行为"},
            {"name": "索引对齐", "def": "二元运算按标签取并集再填值，缺失位置补 NaN 而不是报错"},
            {"name": "列块", "def": "内部把同 dtype 的列放在一起的连续数组，取列便宜取行昂贵的根源"},
            {"name": "向量化", "def": "把整列交给底层数组一次算完，Python 层不参与逐元素循环"},
        ],
    },
    "principle": {
        "body": (
            "DataFrame 不是二维数组加一层标签，而是一组列的容器：每列是同一种 dtype 的数组，行索引与列索引是另外两个 Index 对象。"
            "内部把同 dtype 的列合并成连续数组块，取一列几乎不复制数据，取一行却要从每个块各抽一个元素再装箱成 Series。"
            "这是列操作便宜、行操作昂贵的物理原因。\n\n"
            "第二层是索引对齐。两个 Series 相加先取索引并集，再按标签填值，缺的位置补 NaN。"
            "长度相同不代表能配上：索引为 a、b、c 与 b、c、d 时只有 b、c 有真实结果。"
            "这条规则让不同来源的数据按业务键自动对齐，等于把 join 内建进算术；代价是每次运算都要构造索引映射，纯数值计算因此比 ndarray 慢。"
            "索引一旦有重复标签，对齐会退化成笛卡尔积，行数平方级膨胀且不报错。\n\n"
            "第三层是求值方式。向量化把整列交给底层数组一次算完；iterrows 把每行装箱成 Series 并做类型提升，"
            "整数列配字符串列的行会整体变成 object。行数上万时两种写法差几十倍到上百倍，这是数据通路差异，不是风格问题。\n\n"
            "失效边界集中在三处：混合 dtype 的列组会分裂成多个块，object 列退化成 Python 对象数组并失去向量化收益；"
            "非唯一索引让对齐结果不再与行数对应；链式索引拿到的是临时副本，赋值不落回原表。"
            "可验证的结论有三条：两列直接相加的结果索引是并集而不是原索引；把列换成不同索引后相加，结果长度等于并集大小；"
            "对十万行分别做一次逐行累加与一次整列运算，耗时差距会稳定在一个数量级以上。"
        ),
        "source": None,
        "pitfalls": [
            "用 for 配 iterrows 逐行累加一列，十几万行要跑好几秒，换成整列运算通常不到十分之一时间",
            "两个 Series 长度一样就直接相加，索引不同时结果多出一堆 NaN，还以为是数据源有空洞",
            "对 df[条件][列] 这样的链式结果赋值，改的是临时副本，原表不动，只在版本较新时给一条告警",
            "索引存在重复标签时 loc 返回的是 Series 而不是标量，后续算术按标签展开成多行",
        ],
    },
    "objective": [
        {
            "id": "07-04-01-o1",
            "q": "与二维 ndarray 相比，DataFrame 在运算语义上最关键的区别是什么？",
            "options": [
                "算术运算先按行列标签对齐再计算，不是按位置逐个配对",
                "它只能容纳数值类型，字符串与时间列必须先转成数字",
                "它把数据按行连续存放，因此按行切片一定比按列快",
                "它的形状在创建时固定，之后不能增删行也不能增删列",
            ],
            "answer": 0,
            "explain": "B 说反了，DataFrame 的常态恰恰是混合类型，字符串、时间、类别都能各占一列；C 与列方向成块存储的事实相反，取列便宜才是它的特征；D 不成立，行列都可以随时增删。A 抓住的是核心差异：结果由标签决定，而不是由书写顺序决定。",
            "tag": "concept",
        },
        {
            "id": "07-04-01-o2",
            "q": "从 DataFrame 里取一列的开销远小于取一行，机制上的原因是什么？",
            "options": [
                "取列时先把整表复制一份再挑出目标列，取行则复用缓存",
                "取行不需要构造索引，取列反而要按标签重建一套索引对象",
                "同类型列在内存里连续成块，取列只包一层视图，取行要从每块各抽一个元素",
                "取列走的是 Python 层循环，取行交给 C 层内核，所以取行更快",
            ],
            "answer": 2,
            "explain": "A 恰好相反，取列通常是零拷贝的视图而不是复制；B 把索引开销说反了，两条路径都要处理索引；D 方向颠倒，向量化的优势正来自避开 Python 层循环。C 点出的是列方向连续存储，这才是取列便宜、取行昂贵的物理原因。",
            "tag": "principle",
        },
        {
            "id": "07-04-01-o3",
            "q": "执行 df[df[\"v\"] > 0][\"v\"] = 0 之后，原表的 v 列会变成什么样？",
            "options": [
                "所有大于 0 的值被改成 0，其余数值保持不变",
                "整列被统一改成 0，因为条件表达式被完全忽略",
                "抛出异常并中止执行，提示不能对布尔索引的结果赋值",
                "原表没有任何变化，改动落在临时副本上，并伴随一条链式赋值告警",
            ],
            "answer": 3,
            "explain": "A 是最常见的误解，两级下标拿到的是副本而不是原表视图；B 也不对，条件没有被忽略，只是作用在副本上；C 高估了严格性，这条语句不中断执行。D 描述的才是真实后果，正确写法是把条件写进一次 loc：df.loc[df[\"v\"] > 0, \"v\"] = 0。",
            "tag": "pitfall",
        },
        {
            "id": "07-04-01-o4",
            "q": (
                "下面代码输出什么？\n"
                "left = pd.Series([1, 2, 3], index=[\"a\", \"b\", \"c\"])\n"
                "right = pd.Series([10, 20, 30], index=[\"b\", \"c\", \"d\"])\n"
                "print((left + right).tolist())"
            ),
            "options": [
                "[11, 22, 33]",
                "[nan, 12.0, 23.0, nan]",
                "[nan, 12.0, 23.0]",
                "抛出 ValueError，因为两个序列的索引不一致",
            ],
            "answer": 1,
            "explain": "A 是按位置配对的直觉算法，pandas 不做位置配对；C 保住了数值却丢掉了标签并集，索引 a 与 d 两个位置被截断；D 高估了严格性，索引不一致不报错而是自动对齐。B 才对：并集是 a、b、c、d 四个标签，只有 b、c 两侧都有值。",
            "tag": "practice",
        },
        {
            "id": "07-04-01-o5",
            "q": "两列长度相同但索引来自不同数据源，需要按位置逐元素相加，最稳妥的写法是哪一个？",
            "options": [
                "直接写 df[\"x\"] + df[\"y\"]，pandas 会识别长度相同并自动按位置配对",
                "先对两列分别 fillna(0) 再相加，用填充消除对齐产生的空值",
                "取 .to_numpy() 相加，或先把两边索引都重置成相同的 RangeIndex",
                "给 Series 加上 ignore_index=True 参数后直接相加",
            ],
            "answer": 2,
            "explain": "A 是最危险的一种，长度相同也照样按标签取并集并产出 NaN；B 只掩盖了空值，配对规则没变，索引不重合的行仍然算错；D 不存在这个参数，Series 算术不接受 ignore_index。C 把标签语义显式去掉，位置配对的意图写在代码里，不依赖索引巧合。",
            "tag": "tradeoff",
        },
    ],
    "subjective": [
        {
            "id": "07-04-01-s1",
            "task": "写一个对比程序：先验证两个不同索引的 Series 相加会按标签取并集并补 NaN，再对同一份数据分别用 iterrows 与整列运算求和，打印两种写法的耗时并断言数值一致、向量化不慢于逐行。",
            "scaffold": (
                "import time\n"
                "import pandas as pd\n"
                "\n"
                "\n"
                "def build(rows: int) -> pd.DataFrame:\n"
                "    # 构造三列：day、amount、weight\n"
                "    pass\n"
                "\n"
                "\n"
                "def total_by_loop(frame: pd.DataFrame) -> float:\n"
                "    pass\n"
                "\n"
                "\n"
                "def total_by_vector(frame: pd.DataFrame) -> float:\n"
                "    pass\n"
                "\n"
                "\n"
                "def main() -> None:\n"
                "    # 先验证索引对齐，再比较两种求和写法\n"
                "    pass\n"
                "\n"
                "\n"
                "if __name__ == \"__main__\":\n"
                "    main()"
            ),
            "solution": '''import time

import pandas as pd


def build(rows: int) -> pd.DataFrame:
    return pd.DataFrame(
        {
            "day": range(rows),
            "amount": [index % 97 for index in range(rows)],
            "weight": [1 + index % 7 for index in range(rows)],
        }
    )


def total_by_loop(frame: pd.DataFrame) -> float:
    total = 0.0
    for _, row in frame.iterrows():
        total += row["amount"] * row["weight"]
    return total


def total_by_vector(frame: pd.DataFrame) -> float:
    return float((frame["amount"] * frame["weight"]).sum())


def main() -> None:
    left = pd.Series([1, 2, 3], index=["a", "b", "c"])
    right = pd.Series([10, 20, 30], index=["b", "c", "d"])
    merged = left + right
    assert merged.index.tolist() == ["a", "b", "c", "d"]
    assert int(merged.isna().sum()) == 2
    assert merged["b"] == 12 and merged["c"] == 23

    small = pd.DataFrame({"v": [10, 20, 30]}, index=[2, 1, 0])
    assert small.loc[0, "v"] == 30
    assert small.iloc[0, 0] == 10

    frame = build(60_000)

    start = time.perf_counter()
    loop_total = total_by_loop(frame)
    loop_seconds = time.perf_counter() - start

    start = time.perf_counter()
    vector_total = total_by_vector(frame)
    vector_seconds = time.perf_counter() - start

    assert abs(loop_total - vector_total) < 1e-6
    assert vector_seconds < loop_seconds
    ratio = loop_seconds / vector_seconds
    print(f"loop={loop_seconds:.4f}s vector={vector_seconds:.4f}s ratio={ratio:.1f}x")
    print("ok")


if __name__ == "__main__":
    main()''',
            "checks": [
                "能否说出相加结果的索引是两侧索引的并集，而不是任一侧的原索引",
                "断言里是否同时验证了数值正确与空值个数，而不是只看总和相等",
                "计时是否只包住两种求和调用本身，没有把构造数据的时间算进去",
                "能否用 loc 与 iloc 在乱序索引的表上取到不同行来解释标签与位置的区别",
                "打印出的耗时比是否支撑「逐行处理慢一个数量级以上」这个判断",
            ],
            "hints": [
                "先用小数据把索引对齐的结果打印出来，看清并集与 NaN 的位置再写断言",
                "向量化版本不要写循环，把两列相乘后一次求和即可",
                "计时前先各跑一次预热，避免首次调用的构建开销混进结果",
            ],
        }
    ],
}

L2 = {
    "concept": {
        "oneLine": "按键把行切成若干组，逐组算出结果再按组键拼回一张新表",
        "points": [
            "拆分阶段把分组键因子化成整数码再按码收集行位置，不复制数据也不逐组扫全表",
            "agg 每组产出一个标量，结果行数等于组数；transform 产出与组等长的结果，可直接当新列",
            "apply 把每组当子表交给 Python 函数，形状自由但每组的调用开销都要实付",
            "默认 dropna 为真，键为空的行整组被丢弃，统计口径少一块而结果本身不报错",
            "多列分组会把结果索引升成 MultiIndex，取值与重置索引都要多写一层",
        ],
        "terms": [
            {"name": "拆分-应用-合并", "def": "按键分组、每组独立计算、再按组键拼回结果的三段执行结构"},
            {"name": "transform", "def": "要求返回与组等长结果的聚合形式，合并后行数与输入完全一致"},
            {"name": "MultiIndex", "def": "多列分组时由多个键拼成的层级索引，取值要先定层级再定标签"},
            {"name": "observed", "def": "类别型键下是否只为真实出现过的组合产出结果，默认会补全类别"},
        ],
    },
    "principle": {
        "body": (
            "groupby 走拆分、应用、合并三段。拆分阶段把分组键因子化成整数码，再按码把行号分到各桶，"
            "不复制数据只记下标。应用阶段对每个桶取出列块调用聚合函数，合并阶段按组键拼成新的 Series 或 DataFrame，组键成为新索引。\n\n"
            "聚合函数决定输出形状。sum、mean、size 这类归约每组只吐一个标量，输出行数等于组数；"
            "transform 要求函数返回与组等长的结果，按原行号放回，输出行数与输入完全一致，可以直接当新列；"
            "apply 把每组当子表交给任意函数，形状自由，代价是每组一次跨语言调用。三者性能差一个量级：归约走专用内核，apply 走 Python 层。\n\n"
            "设计上的取舍藏在默认值里。dropna 默认为真，键为空的行整组被丢弃，统计口径少一块而结果不报错；"
            "sort 默认为真，组键会被排序，输出顺序稳定；对类别型键 observed 默认为假，会为所有类别组合产出结果，类别一多行数就膨胀。\n\n"
            "失效边界集中在三处：把 agg 结果直接赋给原表新列，会因为右侧结果以组键为索引、行数等于组数而按标签对齐失败，"
            "绝大多数行拿到 NaN；在 apply 里返回 DataFrame 会让结果多出一层索引，reset_index 之后列名互相覆盖；"
            "高基数键配自定义函数，几十万组各调一次，耗时直接失控。"
            "可验证的结论：groupby 后 size 的长度等于唯一键数；transform 的结果长度等于原表行数且每行等于所属组的均值；"
            "把 agg 结果赋给原表会产出一片空值，换成 transform 才落得回去。"
        ),
        "source": None,
        "pitfalls": [
            "写成 df[\"均值\"] = df.groupby(\"k\")[\"v\"].mean()，按标签对齐后大批行变 NaN，正确做法是 transform",
            "分组键里有缺失值却按默认参数统计，整组被静默丢弃，总量与上游对不上还查不出原因",
            "在 apply 里返回 DataFrame，结果多出一层索引，重置索引后列名互相覆盖",
            "对高基数键做分组再 apply 自定义函数，几十万组各调一次 Python 函数，耗时无法收敛",
        ],
    },
    "objective": [
        {
            "id": "07-04-02-o1",
            "q": "agg、transform、apply 三者在输出形状上最本质的差别是什么？",
            "options": [
                "agg 的输出行数等于输入行数，transform 的输出行数等于组数",
                "agg 每组产出一个标量、行数是组数，transform 产出与组等长的结果、行数与输入相同",
                "三者的输出形状完全一致，差别只体现在执行速度上",
                "apply 只能返回标量，因此在任何场景下都与 agg 等价",
            ],
            "answer": 1,
            "explain": "A 把两者说反了，正好是常见的记错方向；C 忽略了形状差异，速度差只是结果的一部分；D 明显不成立，apply 可以返回子表、序列或标量。B 描述的是可合并性与形状的对应关系：标量归约对应组数，逐行广播对应原行数。",
            "tag": "concept",
        },
        {
            "id": "07-04-02-o2",
            "q": "groupby 在拆分阶段实际执行的操作是哪一项？",
            "options": [
                "把每个组的数据复制成独立 DataFrame 并保存到分组对象里",
                "对分组键排序后用二分查找逐组定位每组的行起止位置",
                "先对所有列求哈希值，再按哈希值把行分摊到不同桶中",
                "把分组键因子化成整数码，再按码收集每一组对应的行位置",
            ],
            "answer": 3,
            "explain": "A 会立刻把内存放大数倍，真实实现只记行号不复制数据；B 是一条可行但并非默认的路径，分组键本身不保证有序；C 描述的是另一种分桶思路，与按键分组无关。D 对应内部的因子化加行号收集，才是真正的拆手机制。",
            "tag": "principle",
        },
        {
            "id": "07-04-02-o3",
            "q": "执行 df[\"m\"] = df.groupby(\"k\")[\"v\"].mean() 之后新列几乎全是 NaN，原因是哪一项？",
            "options": [
                "mean 默认跳过缺失值，导致部分组算不出结果",
                "groupby 默认 dropna 为真，把键为空的那几组整组丢掉了",
                "右侧结果以组键为索引、行数等于组数，赋给原表时按标签对齐，匹配不上的行填 NaN",
                "缺少 transform 包装，pandas 因此拒绝把聚合结果写回原表",
            ],
            "answer": 2,
            "explain": "A 描述的跳过空值确实存在，但只会让个别均值偏大，不会让整片行变空；B 只会丢掉键为空的那几组，解释不了大面积缺失；D 不成立，pandas 不做这种拒绝，赋值语句照常执行。C 才是机制层面的原因：两边索引没有交集，对齐后自然是空值。",
            "tag": "pitfall",
        },
        {
            "id": "07-04-02-o4",
            "q": (
                "下面代码输出什么？\n"
                "df = pd.DataFrame({\"k\": [\"a\", \"a\", \"b\"], \"v\": [1, 3, 10]})\n"
                "print(df.groupby(\"k\")[\"v\"].transform(\"mean\").tolist())"
            ),
            "options": [
                "[2.0, 2.0, 10.0]",
                "[2.0, 10.0]",
                "[1.0, 3.0, 10.0]",
                "[7.0, 7.0, 7.0]",
            ],
            "answer": 0,
            "explain": "B 是 agg(\"mean\") 的输出形状，只有两组所以只有两行；C 等于什么都没聚合，原值原样返回；D 把所有行合在一起求均值，忽略了分组。A 才对：transform 把组内均值按原行号广播回去，a 组两行都是 (1+3)/2=2.0，b 组只有一行保持 10.0。",
            "tag": "practice",
        },
        {
            "id": "07-04-02-o5",
            "q": "要给原表每一行追加一列「本行所属组的销量合计」，同时保持行数不变，应选哪个写法？",
            "options": [
                "df.groupby(\"k\")[\"v\"].sum() 之后再 merge 回原表",
                "df.groupby(\"k\")[\"v\"].agg(\"sum\") 直接赋给新列",
                "df.groupby(\"k\")[\"v\"].apply(lambda s: s.sum()) 后直接赋值",
                "df[\"组合计\"] = df.groupby(\"k\")[\"v\"].transform(\"sum\")",
            ],
            "answer": 3,
            "explain": "A 能得到正确数值，但多一次 merge、多付一次索引重建成本；B 与 C 的右侧结果都以组键为索引、行数为组数，赋给原表会按标签对齐产生大片空值，不重置索引就落不回去。D 直接产出与输入等长的结果，一步到位且没有对齐风险。",
            "tag": "tradeoff",
        },
    ],
    "subjective": [
        {
            "id": "07-04-02-s1",
            "task": "构造一张含城市、商品、金额的小表，分别用 agg、transform、apply 三种方式做分组统计，打印每次结果的形状，并断言 agg 的行数等于组数、transform 的行数等于原表行数、把 agg 结果直接赋给原表会产生空值。",
            "scaffold": (
                "import pandas as pd\n"
                "\n"
                "\n"
                "def build() -> pd.DataFrame:\n"
                "    pass\n"
                "\n"
                "\n"
                "def main() -> None:\n"
                "    # 打印三种聚合的形状，并验证直接赋值的对齐陷阱\n"
                "    pass\n"
                "\n"
                "\n"
                "if __name__ == \"__main__\":\n"
                "    main()"
            ),
            "solution": '''import pandas as pd


def build() -> pd.DataFrame:
    return pd.DataFrame(
        {
            "city": ["bj", "bj", "sh", "sh", "sh", "gz"],
            "goods": ["a", "b", "a", "c", "c", "a"],
            "amount": [10, 20, 30, 40, 50, 60],
        }
    )


def main() -> None:
    frame = build()

    per_city = frame.groupby("city")["amount"].sum()
    assert len(per_city) == frame["city"].nunique()
    assert per_city.loc["sh"] == 120

    broadcast = frame.groupby("city")["amount"].transform("sum")
    assert len(broadcast) == len(frame)
    assert broadcast.tolist() == [30.0, 30.0, 120.0, 120.0, 120.0, 60.0]

    applied = frame.groupby("city")["amount"].apply(lambda values: values.max())
    assert len(applied) == len(per_city)

    multi = frame.groupby(["city", "goods"])["amount"].sum()
    assert isinstance(multi.index, pd.MultiIndex)
    assert len(multi) == frame.groupby(["city", "goods"]).ngroups

    frame["city_total"] = per_city
    assert int(frame["city_total"].isna().sum()) == len(frame)

    frame["city_total_ok"] = frame.groupby("city")["amount"].transform("sum")
    assert bool(frame["city_total_ok"].notna().all())
    assert frame.loc[0, "city_total_ok"] == 30.0

    with_missing = pd.DataFrame({"k": ["a", None, "a"], "v": [1, 2, 3]})
    assert len(with_missing.groupby("k")["v"].sum()) == 1
    assert len(with_missing.groupby("k", dropna=False)["v"].sum()) == 2

    print(per_city.to_dict())
    print("ok")


if __name__ == "__main__":
    main()''',
            "checks": [
                "能否用形状而不是数值来区分 agg 与 transform 的语义",
                "断言里是否覆盖了直接赋值产生空值这种真实误写，而不是只测正确写法",
                "是否验证了 dropna 默认值对分组结果行数的影响",
                "apply 与 agg 的结果是否都对照了组数这一基准",
                "打印输出能否让读者一眼看出两种结果的行数差异",
            ],
            "hints": [
                "先打印 groupby 结果的 index 与 len，再决定断言写什么",
                "transform 的结果可以直接与原表比较长度，这是它最本质的特征",
                "类别型键与缺失键的行为不同，用一个含 None 的小表单独验证",
            ],
        }
    ],
}

L3 = {
    "concept": {
        "oneLine": "缺失被编码成一个不参与任何比较的浮点哨兵，整列因此被抬高类型",
        "points": [
            "NaN 来自浮点标准里的无效数值，与任何值比较都为假，自比较也返回假",
            "整数数组没有空闲位型表示缺失，含缺失的整数列只能整列转成浮点来腾出位置",
            "Nullable dtype 用独立掩码位记录缺失，取值类型保持不变，缺失标签是单例 pd.NA",
            "pd.NA 参与比较返回的仍是 pd.NA，把它放进条件判断会抛布尔值歧义错误",
            "聚合默认 skipna 跳过缺失，与 NumPy 聚合遇 NaN 直接传播的语义正好相反",
        ],
        "terms": [
            {"name": "NaN", "def": "浮点标准定义的无效数值，参与任何比较都返回假，因此不能当相等判据"},
            {"name": "类型提升", "def": "为容纳缺失值把整数列升级成浮点列，取值形式与精度随之改变"},
            {"name": "Nullable dtype", "def": "用独立掩码表示缺失、不改变原值类型的列类型，写成 Int64 这类大写名"},
            {"name": "pd.NA", "def": "Nullable 体系里的单例缺失标签，三值逻辑下比较结果是它本身"},
        ],
    },
    "principle": {
        "body": (
            "缺失值不是空指针，而是一个浮点值 NaN，来自浮点标准里的无效数值。"
            "它同任何值（包括自己）比较都为假，所以判缺失不能写等号，只能用 isna 或 notna，其内部实现的正是自比较。\n\n"
            "这带来第二个后果：整列类型被抬高。整数数组里每一种位型都对应一个合法整数，没有空位表示缺失；"
            "要把空值塞进整数列，只能把整列转成浮点，借 NaN 这个位型占位。于是编号从 129 变成 129.0，"
            "超过 2 的 53 次方后精度也会丢，再做字符串匹配就对不上。\n\n"
            "较新的 Nullable dtype（Int64、Float64、boolean、string）换了思路：值数组保持原类型，另配布尔数组标记哪些位置缺失，"
            "缺失标签用单例 pd.NA。这解决了类型污染，但引入三值逻辑：pd.NA 参与比较返回的仍是 pd.NA 而不是假，"
            "当布尔掩码用会直接抛类型错误。\n\n"
            "还有一层默认语义的分歧。pandas 的聚合默认跳过缺失，全缺失列求和得 0；NumPy 的求和遇到 NaN 会传播成 NaN。"
            "同一个数组在两种调用下结论不同，统计口径必须在代码里写清楚。\n\n"
            "失效边界集中在三处：混用 pd.NA 与 NaN 会让比较结果既不是真也不是假；object 列里 None 与 NaN 并存，判空要一次覆盖两种；"
            "把缺失整数列当键去拼接字符串，形式变化导致匹配全部落空。"
            "可验证的结论：含 None 的整数列 dtype 变成 float64；指定 dtype 为 Int64 后取值仍是整数且缺失为 pd.NA；"
            "NaN 等于自身为假而 isna 为真；对含 pd.NA 的掩码直接取 any 会抛类型错误。"
        ),
        "source": None,
        "pitfalls": [
            "用 df[df[\"v\"] == None] 或与 NaN 比较来过滤空值，条件恒为假，一行都筛不出来",
            "让含缺失的整数编号列自动升成浮点，再拿去做字符串拼接或字典键，全部匹配不上",
            "把含 pd.NA 的列直接塞进 if 或 any，抛布尔值歧义错误，报错还指不到具体列",
            "以为求和会把缺失算成 NaN，实际被跳过，全缺失列算出 0 把平均值拉低",
        ],
    },
    "objective": [
        {
            "id": "07-04-03-o1",
            "q": "在默认的 float64 列里判断某个值是否为缺失，可靠的做法是哪一项？",
            "options": [
                "写 value == float(\"nan\") 判断，结果为真即视为缺失",
                "写 value is float(\"nan\") 判断，比较两者的对象身份",
                "用 pd.isna(value)，因为 NaN 与任何值比较都为假，等号判断恒不成立",
                "只有 value != value 可靠，is 与 isna 都属于非官方用法",
            ],
            "answer": 2,
            "explain": "A 恒为假，NaN 与自身比较也是假，这条判断永远筛不出东西；B 更不可靠，只有恰好取到同一个实例时才为真，由运算产生的 NaN 立刻失效；D 语义上半对，但它漏掉了 None 与 pd.NA 这两种缺失。C 的 isna 一次覆盖全部缺失形式，才是官方判据。",
            "tag": "concept",
        },
        {
            "id": "07-04-03-o2",
            "q": "原本全是整数的列加入一个缺失值后 dtype 变成 float64，根本原因是什么？",
            "options": [
                "整数位型没有空缺编码，只能整列转成浮点，借 NaN 这个特定位型标记缺失",
                "pandas 内部所有数值列默认都按浮点存储，整数类型只是显示别名",
                "缺失值本身是浮点类型，pandas 按整列最宽的类型统一提升",
                "浮点运算比整数运算快，pandas 主动换类型以提升计算性能",
            ],
            "answer": 0,
            "explain": "B 与事实相反，int64 是真实存在的独立存储类型，不含缺失时不会变成浮点；C 描述的只是「类型提升」这个现象，没有回答为什么非浮点不可；D 不成立，整数运算并不比浮点慢。A 指出的是表示层的限制：整数没有留给缺失的编码位。",
            "tag": "principle",
        },
        {
            "id": "07-04-03-o3",
            "q": "用 dtype=\"Int64\" 建列后执行 bool(column.any())，其中含一个 pd.NA，会出现什么后果？",
            "options": [
                "pd.NA 被当成假，条件按假处理，逻辑悄悄走错分支",
                "抛出 TypeError 并提示布尔值有歧义，因为 pd.NA 的真值无法确定",
                "pd.NA 被当成真，条件成立但结果不可靠",
                "自动调用 fillna(False)，行为与普通布尔列完全一致",
            ],
            "answer": 1,
            "explain": "A 与 C 都假设了某种固定的真值映射，而 pandas 明确拒绝在这两种解释里二选一；D 也不对，pandas 不会替你猜默认值。B 才是实际行为：三值逻辑下 NA 的真值未知，必须先 fillna 或先 isna 消歧，才能进入布尔上下文。",
            "tag": "pitfall",
        },
        {
            "id": "07-04-03-o4",
            "q": (
                "下面代码输出什么？\n"
                "s = pd.Series([1, None, 3])\n"
                "print(s.dtype, s.sum())"
            ),
            "options": [
                "int64 4",
                "object 4",
                "float64 nan",
                "float64 4.0",
            ],
            "answer": 3,
            "explain": "A 忽略了 None 的存在，整数列一旦含缺失就保不住 int64；B 也不对，None 在数值列里会转成 NaN 走浮点通道，列不会变成 object；C 把聚合语义记成了 NumPy 的传播规则。D 才正确：列被提升为 float64，求和默认跳过缺失，结果 1+3=4.0。",
            "tag": "practice",
        },
        {
            "id": "07-04-03-o5",
            "q": "有一列是订单编号，全是整数但允许为空，下游要按字符串匹配，最合适的列类型是哪一个？",
            "options": [
                "dtype=\"Int64\" 的 Nullable 整型，缺失保留为 pd.NA 且取值仍是整数",
                "默认推断出的 float64，缺失用 NaN 表示，匹配前再转回字符串",
                "dtype=object，混存整数与 None，让解释器自己决定比较规则",
                "dtype=\"category\"，把编号当类别枚举以节省内存",
            ],
            "answer": 0,
            "explain": "B 会让编号变成 129.0 这种形式，转字符串时多出小数点，匹配全部落空；C 把类型自由交给解释器，比较与排序都容易出意外；D 适合低基数的重复取值，订单编号基数接近行数，类别化反而更慢也更占内存。A 既保住整数语义，又能表达缺失。",
            "tag": "tradeoff",
        },
    ],
    "subjective": [
        {
            "id": "07-04-03-s1",
            "task": "写一组断言验证缺失值的三条性质：含 None 的整数列被提升为 float64；NaN 与自身比较为假而 isna 为真；Nullable 列在缺失时仍保持整数类型，并演示直接把 pd.NA 放进布尔上下文会抛错。",
            "scaffold": (
                "import pandas as pd\n"
                "\n"
                "\n"
                "def main() -> None:\n"
                "    # 分别验证浮点缺失、Nullable 缺失与布尔歧义\n"
                "    pass\n"
                "\n"
                "\n"
                "if __name__ == \"__main__\":\n"
                "    main()"
            ),
            "solution": '''import pandas as pd


def main() -> None:
    plain = pd.Series([1, None, 3])
    assert str(plain.dtype) == "float64"
    assert int(plain.isna().sum()) == 1
    assert plain.sum() == 4.0

    missing = float("nan")
    assert not (missing == missing)
    assert pd.isna(missing)

    typed = pd.Series([1, pd.NA, 3], dtype="Int64")
    assert str(typed.dtype) == "Int64"
    assert int(typed.notna().sum()) == 2
    assert int(typed.dropna().iloc[0]) == 1

    flag = typed > 1
    assert str(flag.dtype) == "boolean"
    assert int(flag.isna().sum()) == 1
    assert int(flag.fillna(False).sum()) == 1

    try:
        bool(pd.NA)
    except TypeError as error:
        print("捕获:", error)
    else:
        raise AssertionError("pd.NA 进入布尔上下文应当抛 TypeError")

    frame = pd.DataFrame({"code": [101, None, 103]})
    assert str(frame["code"].dtype) == "float64"
    as_text = frame["code"].astype("Int64").astype("string")
    assert as_text.fillna("<NA>").tolist() == ["101", "<NA>", "103"]
    assert int(frame["code"].isna().sum()) == 1

    print("ok")


if __name__ == "__main__":
    main()''',
            "checks": [
                "是否验证了 dtype 从整型变成 float64 这一可观测后果，而不是只断言数值",
                "是否用 isna 而不是等号来判断缺失，并能解释等号为什么失效",
                "Nullable 列的缺失是否显式写成 pd.NA，而不是混用 NaN",
                "布尔歧义是否用 try 捕获并核对异常类型，而不是靠肉眼确认",
                "转字符串的路径是否保住了整数语义，避免出现小数点",
            ],
            "hints": [
                "先打印 dtype 与 isna 的计数，再写断言，避免凭印象",
                "pd.NA 的真值不是假，试着直接把它放进布尔上下文看看抛什么",
                "浮点缺失转 Int64 需要显式 astype，这一步本身就是教学点",
            ],
        }
    ],
}

L4 = {
    "concept": {
        "oneLine": "同一张表的两套落盘约定：一套通用文本，一套按列压缩的二进制",
        "points": [
            "CSV 是行式纯文本，任何工具都能读，代价是解析时逐字段做类型推断与字符转换",
            "Parquet 按列存放并为每列单独选编码与压缩，读取时能只解码真正用到的列",
            "Parquet 把 schema 写进文件，读回来类型稳定，不必靠样本行猜测",
            "频繁小批量改写更适合 CSV 或数据库，Parquet 适合一次写入、多次整体分析",
            "读大 CSV 要显式给 dtype 与 usecols，既省推断时间也避免推断错类型",
        ],
        "terms": [
            {"name": "列存", "def": "把同一列的值连续存放，使单列扫描与压缩更省 IO 与解码量"},
            {"name": "投影裁剪", "def": "只读取查询涉及的列，未涉及的列既不解压也不解码"},
            {"name": "类型推断", "def": "解析文本时依据样本行猜列类型，猜错就整列退化或需重解析"},
            {"name": "row group", "def": "Parquet 内部按行切出的块，每块带独立统计信息以便跳过不相关数据"},
        ],
    },
    "principle": {
        "body": (
            "CSV 是行式纯文本：一行一条记录，字段用分隔符隔开，所有值都是字符。解析器要按分隔符切分、去掉引号、"
            "再把字符串转成数字或时间，最后复制进列数组。类型不是文件里写明的，而是读前若干行样本猜出来的，猜错就整列退化成对象数组。"
            "这条路径的成本主要是文本解析与类型转换，与行数、列数都成正比。\n\n"
            "Parquet 是列式二进制：先把每列的值连续放好，再对每列单独选编码与压缩算法，在文件尾部写 schema 与每个数据块的统计信息。"
            "列式布局带来两点收益：只读需要的列时，其余列既不解压也不解码，IO 与解码量按列裁剪；同一列类型一致、局部性强，"
            "压缩比通常显著高于逐行文本。schema 显式存储，读回来类型稳定。\n\n"
            "代价在写入与更新。Parquet 文件写完才落元数据，追加一小批数据往往要重写整个文件；行级随机读取要把整列解出来再取一个值，"
            "比不上行存。它适合一次写入、多次整体分析的场景，不适合频繁小改。CSV 相反，追加一行就是追加一行文本，"
            "任何工具都能打开，但每次读都要重新解析。\n\n"
            "失效边界集中在类型与规模两处。CSV 里空字符串与缺失值、千分位分隔符、混合时区的时间戳都会让推断走偏；"
            "几百 MB 的 CSV 全量读入时，解析中间态与字符串驻留让内存峰值达到文件体积数倍。给读函数显式写 dtype 与 usecols，"
            "既省掉推断，也把内存压到接近列宽之和。\n\n"
            "可验证的结论：同一份数据分别写 CSV 与 Parquet，后者体积通常小到前者的三分之一以下；只读一列时 Parquet 的耗时明显低于读全表；"
            "不声明 dtype 读含空值的编号列，类型会随版本漂移，声明为 string 之后稳定。"
        ),
        "source": None,
        "pitfalls": [
            "读大 CSV 不给 dtype 与 usecols，几亿行时内存峰值数倍于文件体积，进程被系统杀掉",
            "把 Parquet 当成可随手追加的日志文件，每批都重写整表，写入量放大到不可接受",
            "用 CSV 往返存高精度浮点，文本截断后与原值不相等，比对时出现微小偏差",
            "用 CSV 存带时区的时间戳，读回后时区信息丢失，跨时区对齐全错位",
        ],
    },
    "objective": [
        {
            "id": "07-04-04-o1",
            "q": "Parquet 在分析型读取上明显快于 CSV，最根本的原因是哪一项？",
            "options": [
                "它把数字编码成更短的文本，文件小所以读得快",
                "它只支持数值列，省掉了字符串解析这一大块开销",
                "它把整表映射进内存，读取时完全不需要解析与解码",
                "它按列连续存放并显式记录 schema，可按列裁剪 IO 与解码量",
            ],
            "answer": 3,
            "explain": "A 说反了，Parquet 是二进制编码而不是更短的文本，体积优势来自编码加压缩；B 不成立，它支持字符串、时间与嵌套结构；C 与事实不符，数据仍需按需读取并解码，只是按列进行。D 才是根本机制：列存让未用到的列完全不必碰。",
            "tag": "concept",
        },
        {
            "id": "07-04-04-o2",
            "q": "只读一列时 Parquet 的耗时明显低于读全表，机制上省掉的主要是什么？",
            "options": [
                "省掉了文件打开与尾部元数据解析，这部分开销随列数线性增长",
                "省掉了其余列的读取、解压与解码，IO 与 CPU 都按列裁剪",
                "省掉了内存分配，结果直接驻留磁盘而不进入内存",
                "省掉了类型推断，因为 Parquet 会为每列预先算好运行期类型",
            ],
            "answer": 1,
            "explain": "A 高估了元数据成本，打开文件与读 schema 是固定开销；C 不成立，结果仍然要物化到内存里；D 把 schema 的作用说成了省 CPU 的主体，真正的节省在读与解码的数据量上。B 描述的是投影裁剪：列存让每列独立成段，未选中的列不解压不解码。",
            "tag": "principle",
        },
        {
            "id": "07-04-04-o3",
            "q": "对一份 3 GB 的 CSV 直接调用读取函数且不传任何参数，最可能出现什么后果？",
            "options": [
                "解析中间态与字符串驻留让内存峰值达到文件体积数倍，进程可能被系统杀掉",
                "框架会自动分块读取，内存占用与文件大小基本无关",
                "读取会失败并提示文件过大，要求显式指定分块参数",
                "所有列被推断成对象类型，内存占用反而比声明类型时更低",
            ],
            "answer": 0,
            "explain": "B 不成立，默认调用一次性返回整表，分块必须显式传 chunksize；C 也不对，框架不会因为文件大就拒绝读取，它只会把内存吃满；D 混淆了类型与内存，对象列是对象加指针，占用明显更高。A 是真实后果：解析缓冲与推断过程会叠加占用。",
            "tag": "pitfall",
        },
        {
            "id": "07-04-04-o4",
            "q": (
                "下面代码执行后输出什么？\n"
                "frame = pd.read_csv(\"orders.csv\", usecols=[\"id\", \"amount\"], dtype={\"id\": \"string\"})\n"
                "print(frame.columns.tolist(), frame[\"id\"].dtype)"
            ),
            "options": [
                "['id'] string，因为 usecols 只保留在 dtype 里声明过的列",
                "['id', 'amount'] object，dtype 参数只影响读取速度不影响类型",
                "['id', 'amount'] string，usecols 决定列集合，dtype 只改 id 的类型",
                "抛出 ValueError，因为 usecols 与 dtype 的键集合不一致",
            ],
            "answer": 2,
            "explain": "A 误以为 usecols 会与 dtype 的键求交集，两个参数其实各自独立生效；B 把 dtype 当成性能开关，它的作用正是把列类型固定为 string；D 也不成立，两个参数不要求键集合相同。C 才对：列集合由 usecols 决定，dtype 只覆盖声明过的那几列。",
            "tag": "practice",
        },
        {
            "id": "07-04-04-o5",
            "q": "每天要对一份两亿行的明细做只含三列的聚合分析，数据一天内会被反复查询，存储格式应选哪一个？",
            "options": [
                "CSV 加 gzip 压缩，通用性最好，任何工具都能直接打开",
                "Parquet 按天分区落盘，查询时只读需要的列",
                "pickle 序列化整张表，读回速度最快且不需要解析",
                "把明细拆成每天上万个小的 CSV 文件，按目录并行读取",
            ],
            "answer": 1,
            "explain": "A 的 gzip 只省磁盘，读的时候仍要解压并逐字段解析全部文本；C 的 pickle 绑定解释器与库版本，跨版本读不回来，其他工具也无法直接查询；D 把小文件数量推到极端，元数据与打开开销反而占主导。B 的列存加分区让反复查询只碰必要的列与必要的分区。",
            "tag": "tradeoff",
        },
    ],
    "subjective": [
        {
            "id": "07-04-04-s1",
            "task": "生成一张八万行的订单表，分别验证四件事：不声明 dtype 时编号列的类型随版本漂移；声明 usecols 与 dtype 后列集合与类型都受控；全量读 CSV 的耗时；分块读取的块行数边界（最后一块不足块大小）。",
            "scaffold": (
                "import time\n"
                "from pathlib import Path\n"
                "from tempfile import TemporaryDirectory\n"
                "\n"
                "import pandas as pd\n"
                "\n"
                "\n"
                "def build(rows: int) -> pd.DataFrame:\n"
                "    pass\n"
                "\n"
                "\n"
                "def main() -> None:\n"
                "    # 写 CSV，做读取实验，核对分块边界\n"
                "    pass\n"
                "\n"
                "\n"
                "if __name__ == \"__main__\":\n"
                "    main()"
            ),
            "solution": '''import time
from pathlib import Path
from tempfile import TemporaryDirectory

import pandas as pd


def build(rows: int) -> pd.DataFrame:
    return pd.DataFrame(
        {
            "order_id": [f"o{index:06d}" for index in range(rows)],
            "city": [f"c{index % 20}" for index in range(rows)],
            "amount": [float(index % 500) for index in range(rows)],
        }
    )


def main() -> None:
    frame = build(80_000)

    with TemporaryDirectory() as workdir:
        root = Path(workdir)
        csv_path = root / "orders.csv"
        frame.to_csv(csv_path, index=False)

        plain = pd.read_csv(csv_path)
        print("未声明时编号列类型:", plain["order_id"].dtype)

        typed = pd.read_csv(
            csv_path,
            usecols=["order_id", "amount"],
            dtype={"order_id": "string"},
        )
        assert list(typed.columns) == ["order_id", "amount"]
        assert str(typed["order_id"].dtype) == "string"
        assert len(typed) == len(frame)

        start = time.perf_counter()
        pd.read_csv(csv_path)
        csv_seconds = time.perf_counter() - start
        size_mib = csv_path.stat().st_size / 1024 / 1024
        print(f"全量解析 {csv_seconds:.4f}s，文件 {size_mib:.1f} MiB")

        sizes = [len(chunk) for chunk in pd.read_csv(csv_path, chunksize=30_000)]
        assert sizes == [30_000, 30_000, 20_000]
        assert sum(sizes) == len(frame)

        try:
            import pyarrow  # noqa: F401
        except ImportError:
            print("未安装 pyarrow，跳过 Parquet 对比")
        else:
            parquet_path = root / "orders.parquet"
            frame.to_parquet(parquet_path, index=False)
            start = time.perf_counter()
            one_column = pd.read_parquet(parquet_path, columns=["amount"])
            parquet_seconds = time.perf_counter() - start
            assert list(one_column.columns) == ["amount"]
            assert len(one_column) == len(frame)
            assert parquet_seconds < csv_seconds
            print(f"单列读取 {parquet_seconds:.4f}s，文件 {parquet_path.stat().st_size / 1024 / 1024:.1f} MiB")

    print("ok")


if __name__ == "__main__":
    main()''',
            "checks": [
                "是否把列集合的断言与类型的断言分开写，分别对应 usecols 与 dtype",
                "分块结果的列表是否核对了最后一块不足块大小这一边界",
                "计时是否只包住一次读取调用，没有把写文件的时间算进去",
                "能否解释不声明 dtype 时类型为什么会随版本漂移",
                "未安装 Parquet 依赖时程序是否给出可操作提示而不是直接崩掉",
            ],
            "hints": [
                "先把文件写到临时目录，读完再看文件大小，别用固定路径",
                "分块读取返回的是迭代器，用列表推导取每块行数最直观",
                "Parquet 依赖是可选安装，用导入探测把这段实验做成可跳过的",
            ],
        }
    ],
}

L5 = {
    "concept": {
        "oneLine": "把时间戳当坐标轴，用频率定义分箱边界，聚合才有确定的含义",
        "points": [
            "时间索引底层是一列整数时间戳，时区只是附着在索引上的显示与偏移设置",
            "localize 给不带时区的墙上时间贴标签，convert 在已有时间轴上换表示，两者不可互换",
            "重采样按频率切出左闭右开的箱，箱里没有数据也产出一行空值而不是跳过",
            "滚动窗口给整数是行数、给时间字符串是时长，数据有缺日时两者结果不同",
            "时间索引必须单调递增，乱序时滚动与部分切片直接抛错而不是给出看似合理的结果",
        ],
        "terms": [
            {"name": "freq", "def": "重采样与日期生成使用的频率规则，决定分箱宽度与边界对齐方式"},
            {"name": "localize", "def": "为一个不带时区的时间轴指定时区，是贴标签并重算偏移"},
            {"name": "convert", "def": "在同一批时刻上切换表示时区，底层时间戳不变，墙上时间平移"},
            {"name": "滚动窗口", "def": "以当前行为终点、向前取固定行数或固定时长的计算方式"},
        ],
    },
    "principle": {
        "body": (
            "时间索引在内存里就是一列 64 位整数，单位是纳秒的时间戳，索引对象只是给这列整数配了时区与频率元数据的包装。"
            "理解这一点，时区相关的行为就都能推出来：换时区表示时，底层整数完全不变，只有显示与偏移改变；"
            "给不带时区的墙上时间贴标签时，底层整数要按该时区的偏移重新算一遍。两者不可互换，对已带时区的轴再贴标签会直接报错。\n\n"
            "重采样的机制是按频率切箱。按日重采样把所有时间戳按自然日边界分组，边界由频率规则与起点对齐方式决定，区间默认左闭右开，"
            "标签默认取左端。每组内部再执行聚合，于是结果行数等于覆盖到的箱数，而不是原数据行数；某个箱里没有数据时会产出一行空值而不是跳过，"
            "这个特性让「补齐空缺时段」成为默认行为，也让结果长度依赖时间跨度而非样本量。\n\n"
            "滚动窗口是另一套语义。给整数时窗口长度是行数，取当前行与前若干行；给时间字符串时窗口是时长，取时间上落在该跨度内的所有行。"
            "数据每天恰好一行时两者结果一致，一旦有缺日，同一个数字覆盖的实际日期范围就不同了，这是跨数据集复用参数时最容易出错的地方。"
            "滚动计算还要求索引单调递增，乱序索引会直接抛错，而不是给出一个看起来合理的数。\n\n"
            "失效边界主要在夏令时与不齐采样。切换夏令时的当天只有 23 或 25 小时，按日重采样得到的「日」并不等长；"
            "贴标签遇到跳变区间里不存在的本地时间默认报错，遇到重复时间需要显式指定取哪一个。不齐采样做按日重采样，结果里会混入空箱，"
            "直接画图会出现断点。\n\n"
            "可验证的结论：换时区前后底层时间戳逐一相等；六小时一条共四条的数据做十二小时重采样只得到两行而不是四行；"
            "把行窗口与时间窗口用在缺日数据上，靠后的位置会给出不同的均值。"
        ),
        "source": None,
        "pitfalls": [
            "对已经带时区的索引再调贴标签，抛错或把偏移叠错，整条时间线平移几个小时",
            "存储层去掉时区只留墙上时间，跨时区合并时两边差好几个小时，误判成数据缺失",
            "把行窗口当时间窗口用，数据有缺日时窗口覆盖的实际天数远大于参数给的数字",
            "重采样前不排序不去重索引，乱序数据被算进同一个箱，结果无法复现",
        ],
    },
    "objective": [
        {
            "id": "07-04-05-o1",
            "q": "给时间轴贴时区与换时区表示这两件事，下列哪一项描述准确？",
            "options": [
                "两者等价，只是新旧版本里留下来的两种写法",
                "贴标签是把不带时区的墙上时间指定为某时区，换表示是在带时区的时间轴上改显示",
                "换表示会改变底层时间戳，贴标签只改显示，方向与常见理解相反",
                "贴标签用于日期，换表示用于时间戳，区别只在于作用对象不同",
            ],
            "answer": 1,
            "explain": "A 抹掉了语义差别，两者互不替代；C 把事实说反了，改底层时间戳的是贴标签而不是换表示；D 也不对，区别在有无时区，而不在日期与时间戳。B 是准确对照：一个重算偏移，一个保持时刻不变只换显示。",
            "tag": "concept",
        },
        {
            "id": "07-04-05-o2",
            "q": "一个十三天的区间里只有十天有数据，对它按日重采样求和，结果行数是多少？",
            "options": [
                "10 行，只有存在数据的日期才产出结果",
                "13 行，缺失的日期一律按 0 填充",
                "13 行，重采样按时间跨度切箱，空箱产出空值行",
                "行数等于原数据行数，重采样不改变行数",
            ],
            "answer": 2,
            "explain": "A 描述的是按已有日期分组的行为，那是普通分组而不是重采样；B 猜对了行数却猜错了填充规则，空箱填的是空值不是 0；D 混淆了重采样与逐行变换。C 才完整：箱由时间跨度决定，十三天十三箱，没有数据的箱产出空值。",
            "tag": "principle",
        },
        {
            "id": "07-04-05-o3",
            "q": "数据每天一行但有缺日，分别用行窗口与时间窗口算七日平均，差别体现在哪里？",
            "options": [
                "两者结果相同，整数与字符串参数只是写法不同",
                "行窗口按时间取七天，时间窗口按行取七行，方向正好相反",
                "时间窗口会在缺日处自动插值，行窗口不会",
                "行窗口固定取前七行、可能跨越十几天，时间窗口只取时间上七天内的行",
            ],
            "answer": 3,
            "explain": "A 直接抹掉了差异，参数类型不同语义就不同；B 把两者说反了，整数参数数的是行数；C 也不对，滚动窗口不做插值，缺日就是不参与计算。D 才对：行窗口长度是固定行数，时间窗口长度是固定时长，缺日越多两者覆盖范围差得越远。",
            "tag": "pitfall",
        },
        {
            "id": "07-04-05-o4",
            "q": (
                "下面代码输出什么？\n"
                "idx = pd.date_range(\"2024-01-01\", periods=4, freq=\"6h\")\n"
                "s = pd.Series([1, 2, 3, 4], index=idx)\n"
                "print(s.resample(\"12h\").sum().tolist())"
            ),
            "options": [
                "[3, 7]",
                "[3, 3, 7, 0]",
                "[1, 2, 3, 4]",
                "[6, 14]",
            ],
            "answer": 0,
            "explain": "B 以为每个原时间戳各占一箱，那是重采样频率与原频率相同时才有的结果；C 等于没做聚合，求和被忽略；D 把每个箱的结果又翻了一倍，没有依据。A 才对：十二小时箱从零点起算，前两点落在第一箱得 3，后两点落在第二箱得 7。",
            "tag": "practice",
        },
        {
            "id": "07-04-05-o5",
            "q": "用户分布在北京、纽约、伦敦三地，都要按各自当地自然日统计订单量，最稳妥的方案是哪一个？",
            "options": [
                "存本地时间并去掉时区，在数据库里按日期字段直接分组",
                "统一存 UTC，展示时把统计结果整表加上八小时偏移",
                "统一存带时区的 UTC 时间戳，查询时先换到目标时区再按日重采样",
                "为每个地区单独建一套表，各自存当地墙上时间",
            ],
            "answer": 2,
            "explain": "A 丢掉时区后无法还原真实时刻，跨区合并必然错位；B 只在单一时区成立，三个地区偏移不同，一刀切必然算错；D 让同一份事实存三份，口径漂移且难以合并。C 先把时刻换到目标时区再切日箱，切出来的边界才是当地自然日。",
            "tag": "tradeoff",
        },
    ],
    "subjective": [
        {
            "id": "07-04-05-s1",
            "task": "写一组断言验证四件事：换时区前后底层时间戳逐一相等；给不带时区的索引贴标签会让底层时刻平移；十二小时重采样把四条六小时数据压成两行；行窗口与时间窗口在缺日数据上给出不同结果。",
            "scaffold": (
                "import pandas as pd\n"
                "\n"
                "\n"
                "def main() -> None:\n"
                "    # 依次验证换时区、贴时区、重采样与两种滚动窗口\n"
                "    pass\n"
                "\n"
                "\n"
                "if __name__ == \"__main__\":\n"
                "    main()"
            ),
            "solution": '''import pandas as pd


def main() -> None:
    index = pd.date_range("2024-01-01", periods=4, freq="6h")
    series = pd.Series([1, 2, 3, 4], index=index)
    half_day = series.resample("12h").sum()
    assert half_day.tolist() == [3, 7]
    assert len(half_day) == 2

    utc = pd.Series([1, 2, 3], index=pd.date_range("2024-01-01", periods=3, freq="D", tz="UTC"))
    shanghai = utc.tz_convert("Asia/Shanghai")
    assert bool((shanghai.to_numpy() == utc.to_numpy()).all())
    assert shanghai.index[0].hour == 8

    naive = pd.Series(range(3), index=pd.date_range("2024-01-01", periods=3, freq="D"))
    located = naive.tz_localize("Asia/Shanghai")
    assert located.index[0].hour == 0
    assert located.tz_convert("UTC").index[0].hour == 16
    assert located.tz_convert("UTC").index[0].day == 31

    gaps = pd.Series(
        [1.0, 2.0, 3.0],
        index=pd.to_datetime(["2024-01-01", "2024-01-02", "2024-01-10"]),
    )
    by_rows = gaps.rolling(2).mean()
    by_time = gaps.rolling("2D").mean()
    assert int(by_rows.notna().sum()) == 2
    assert int(by_time.notna().sum()) == 3
    assert by_rows.iloc[2] == 2.5
    assert by_time.iloc[2] == 3.0

    print(half_day.to_dict())
    print("ok")


if __name__ == "__main__":
    main()''',
            "checks": [
                "是否用底层时间戳相等来证明换时区不改变时刻，而不是只看显示字符串",
                "贴标签前后的小时数是否被显式对比，体现出偏移重算的后果",
                "重采样的断言是否同时核对了数值与行数，避免只看和",
                "两种滚动窗口是否在缺日数据上对比，而不是用等间隔数据糊过去",
                "能否解释为什么时间窗口的缺失位不是空值",
            ],
            "hints": [
                "先打印底层数组与索引的显示，再判断这两件事各自变了什么",
                "重采样的箱边界从当天零点开始，按这个规则手算一遍再写断言",
                "滚动窗口的默认最小观测数在行窗口与时间窗口下不同，先打印结果再定断言",
            ],
        }
    ],
}

L6 = {
    "concept": {
        "oneLine": "按数据量与内存的比值选层级：分块读、换引擎、还是切分布式",
        "points": [
            "分块读取把解析变成迭代，内存只与块大小相关，适合可累加的统计量",
            "Polars 这类列存引擎靠惰性查询，把过滤与列裁剪下推到扫描阶段，单机多核跑满",
            "Dask 这类框架把表切成分区并调度任务图，能跨机器，但搬运与调度都有实打实成本",
            "需要全表排序、跨块去重、精确分位数时，流式分块给不出正确结果",
            "选型看数据量与内存的倍数关系，不是看工具新旧，两倍以内换引擎通常就够",
        ],
        "terms": [
            {"name": "分块迭代", "def": "把文件按固定行数切片逐个解析，让内存占用与文件总大小解耦"},
            {"name": "惰性查询", "def": "先记逻辑计划，收集时才优化并执行，从而下推过滤与列裁剪"},
            {"name": "分区", "def": "分布式框架把大表切成的小表，是调度与并行计算的最小单位"},
            {"name": "下推", "def": "把过滤与列选择提前到扫描层，减少读入与解码的数据量"},
        ],
    },
    "principle": {
        "body": (
            "三种方案对应三个量级，机制完全不同。分块读取把一次性解析改造成迭代器：每次只解析固定行数，产出一张表，"
            "内存由块大小决定，与文件总大小无关。它只解决「读不进来」的问题，计算仍由使用者逐块累加，"
            "而且只有可结合的运算才能在块上合并；需要全局排序、跨块去重、精确分位数的任务，分块给出的结果不正确，这比性能更致命。\n\n"
            "换引擎换的是执行层。列式内存格式配惰性接口，先记录逻辑计划，收集时才做优化：过滤条件下推到扫描层，"
            "投影裁剪只读用到的列，两者叠加后需要解码的数据量常降到原表很小一部分。流式执行让单机可处理超过内存的数据，"
            "用户不必自己写累加逻辑。\n\n"
            "切分布式换的是计算边界。把大表切成分区，每个分区是一张普通表，用任务图调度，因此能跨机器。"
            "代价真实存在：分区数太多时调度开销超过计算；按键分组与连接要跨分区搬数据，网络与磁盘都可能成为瓶颈；"
            "接口覆盖不完整，不支持的算子只能按分区手写。\n\n"
            "选择依据是数据量与内存的比值。数据能放进内存，单机全量计算最省心；数据是内存的一到五倍且计算可流式表达，"
            "惰性加流式或分块就够；数据远超内存或必须多机，才轮到分布式框架，而此时先要解决的是分区键与数据布局，而不是并行度。\n\n"
            "失效边界：分块时把每块都 append 再拼接，内存峰值立刻回到全量水平；高基数分组在分块下要维护每组状态，状态本身就能吃满内存；"
            "惰性查询不是免 OOM 的保证，收集结果时仍然要落到内存。"
            "可验证的结论：分块处理比内存大的文件时进程常驻内存峰值不随文件变大而上升；把拼接那一步加回去，峰值立刻回升；"
            "惰性查询里只选两列再收集，耗时随所选列数下降。"
        ),
        "source": None,
        "pitfalls": [
            "逐块读出后全部追加再拼接，内存峰值与一次性读取完全一样，分块白做",
            "用分块方案做跨块去重或全局排序，得到的只是局部结果，没人会发现它漏了数据",
            "分布式框架把几分区切成上千个小块，调度开销压过计算本身，反而比单机更慢",
            "以为惰性接口一定不会耗尽内存，收集之后结果集仍要全部落进内存",
        ],
    },
    "objective": [
        {
            "id": "07-04-06-o1",
            "q": "分块读取与分布式框架解决的是同一类问题吗？下列描述最准确的是哪一项？",
            "options": [
                "两者都靠多进程并行，区别只在调度器的实现方式",
                "分块能处理任意大的数据，分布式框架只适合放得进内存的表",
                "两者都通过把数据切小来降低单次计算量，因此结果完全等价",
                "分块降低单次解析的内存但需要自己逐块累加，分布式把分区与调度都交给框架",
            ],
            "answer": 3,
            "explain": "A 不成立，分块背后没有任何并行调度，只是迭代解析；B 把适用范围说反了，分布式正是为超出内存设计的；C 只看到「切小」这个共同点，忽略了累加逻辑与调度责任归属的差别。D 才准确：一个解决读入，一个解决计算边界。",
            "tag": "concept",
        },
        {
            "id": "07-04-06-o2",
            "q": "惰性接口里先扫描文件、再过滤、再选列、最后收集，比读全表再过滤省时，靠的是哪一项优化？",
            "options": [
                "过滤条件下推到扫描层，配合列裁剪只解码真正需要的数据块",
                "惰性执行会把结果缓存到磁盘，第二次查询直接命中缓存",
                "收集之前完全不做任何计算，因此耗时被推迟而不是被消除",
                "多线程把过滤拆到各个核上，单线程版本不会有这种收益",
            ],
            "answer": 0,
            "explain": "B 混淆了缓存与下推，惰性本身不产生跨查询缓存；C 把延迟执行当成了省时的原因，耗时只是被推迟；D 只说对了并行这一半，单线程下下推仍然减少读取与解码量。A 才是主要机制：谓词与投影一起下推，行与列都被削减。",
            "tag": "principle",
        },
        {
            "id": "07-04-06-o3",
            "q": "为处理超大数据写成逐块读取后全部追加到列表、最后一次性拼接，会有什么后果？",
            "options": [
                "很省内存，因为每块在迭代后就被自动释放了",
                "结果不正确，拼接会打乱各块的原始行顺序",
                "内存峰值回到全量水平，分块只省了解析时的瞬时开销，整体仍可能撑爆内存",
                "拼接之后索引重复，必须重置索引，否则数据会丢失",
            ],
            "answer": 2,
            "explain": "A 正好相反，所有块都留在列表里，一个都释放不掉；B 也不对，拼接会保持各块的先后顺序；D 说的问题存在（索引会重复），但只影响索引整洁，不会丢数据。C 指出真正的问题：把块攒起来再拼，等于让整表常驻内存。",
            "tag": "pitfall",
        },
        {
            "id": "07-04-06-o4",
            "q": (
                "big.csv 共 5 行数据，下面代码执行后 count 的值是多少？\n"
                "reader = pd.read_csv(\"big.csv\", chunksize=2)\n"
                "count = sum(len(chunk) for chunk in reader)"
            ),
            "options": [
                "6，最后一块被补齐成 2 行后一起计入",
                "5，按实际行数累加，最后一块只剩 1 行",
                "3，count 统计的是块的个数而不是行数",
                "抛出 ValueError，因为最后一块不足 2 行无法解析",
            ],
            "answer": 1,
            "explain": "A 把块数乘以块大小当成了行数，重复计数；C 是块的个数（2、2、1 共三块），不是行数；D 不成立，最后一块可以不足块大小，这是分块迭代的正常结尾。B 才对：每块行数相加等于总行数 5，统计的是行而不是块。",
            "tag": "practice",
        },
        {
            "id": "07-04-06-o5",
            "q": "一台 64 GB 内存的机器要处理 40 GB 的列存文件，只做几列过滤与分组求和，最合适的做法是哪一个？",
            "options": [
                "直接用单机框架全量读入后计算，靠系统换页顶住内存压力",
                "先把数据导出成 CSV 再分块读，规避列存格式的解码开销",
                "直接搭建分布式集群，数据量这么大只能走分布式",
                "用支持惰性扫描与流式执行的列存引擎，只读需要的列并逐批聚合",
            ],
            "answer": 3,
            "explain": "A 会把内存打满并触发换页，耗时从秒级跌到分钟级；B 多做一次全量文本转换，解码与解析都更慢；C 在单机就能解决的量级上引入调度与网络成本，属于过度设计。D 与数据量匹配：列裁剪降低读取量，流式执行把峰值压在内存之下。",
            "tag": "tradeoff",
        },
    ],
    "subjective": [
        {
            "id": "07-04-06-s1",
            "task": "写一个分块聚合程序：用五行的 CSV 验证分块边界（块行数是 2、2、1），逐块累加总额并与全量结果对齐，再用「逐块分组求和后相加」的方式得到与全量分组完全一致的每城合计。",
            "scaffold": (
                "from pathlib import Path\n"
                "from tempfile import TemporaryDirectory\n"
                "\n"
                "import pandas as pd\n"
                "\n"
                "\n"
                "def write_csv(path: Path, rows: int) -> None:\n"
                "    pass\n"
                "\n"
                "\n"
                "def sum_in_chunks(path: Path, chunk_size: int) -> tuple[int, int, int]:\n"
                "    pass\n"
                "\n"
                "\n"
                "def sum_by_city(path: Path, chunk_size: int) -> pd.Series:\n"
                "    pass\n"
                "\n"
                "\n"
                "def main() -> None:\n"
                "    # 验证块边界、总额与分组结果\n"
                "    pass\n"
                "\n"
                "\n"
                "if __name__ == \"__main__\":\n"
                "    main()"
            ),
            "solution": '''from pathlib import Path
from tempfile import TemporaryDirectory

import pandas as pd


def write_csv(path: Path, rows: int) -> None:
    frame = pd.DataFrame(
        {
            "city": [f"c{index % 7}" for index in range(rows)],
            "amount": [index % 100 for index in range(rows)],
        }
    )
    frame.to_csv(path, index=False)


def sum_in_chunks(path: Path, chunk_size: int) -> tuple[int, int, int]:
    total = 0
    rows = 0
    blocks = 0
    for chunk in pd.read_csv(path, usecols=["amount"], chunksize=chunk_size):
        blocks += 1
        rows += len(chunk)
        total += int(chunk["amount"].sum())
    return total, rows, blocks


def sum_by_city(path: Path, chunk_size: int) -> pd.Series:
    partial = None
    for chunk in pd.read_csv(path, chunksize=chunk_size):
        piece = chunk.groupby("city")["amount"].sum()
        partial = piece if partial is None else partial.add(piece, fill_value=0)
    return partial.sort_index()


def main() -> None:
    with TemporaryDirectory() as workdir:
        path = Path(workdir) / "big.csv"
        write_csv(path, 5)

        sizes = [len(chunk) for chunk in pd.read_csv(path, chunksize=2)]
        assert sizes == [2, 2, 1]
        assert sum(sizes) == 5

        total, rows, blocks = sum_in_chunks(path, chunk_size=2)
        assert (rows, blocks) == (5, 3)
        assert total == 10

        full = pd.read_csv(path)
        assert total == int(full["amount"].sum())

        expected = full.groupby("city")["amount"].sum().sort_index()
        actual = sum_by_city(path, chunk_size=2)
        pd.testing.assert_series_equal(actual, expected, check_dtype=False)
        assert int(actual.sum()) == total

        print(f"rows={rows} blocks={blocks} total={total}")
        print("ok")


if __name__ == "__main__":
    main()''',
            "checks": [
                "分块结果是否同时核对了块数与总行数，而不是只看总和",
                "最后一小块不足块大小这一边界是否被显式断言",
                "逐块分组累加是否用了带填充的加法，避免首块为空导致的类型问题",
                "分块结果与全量结果是否做了等值比较，而不是只比总和",
                "能否说出哪些聚合可以在块上合并，哪些必须看全表",
            ],
            "hints": [
                "先看分块迭代产出的块列表，再决定断言写成什么形状",
                "逐块分组时每块的组集合可能不同，不能直接相加",
                "比较两个 Series 用专门的断言函数，它会指出具体差在哪一行",
            ],
        }
    ],
}

LEAVES = {
    "07-04-01": L1,
    "07-04-02": L2,
    "07-04-03": L3,
    "07-04-04": L4,
    "07-04-05": L5,
    "07-04-06": L6,
}

payload = {"topicId": "07-04", "leaves": LEAVES}
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

for leaf_id, leaf in LEAVES.items():
    print(leaf_id, "body=", len(leaf["principle"]["body"]), "oneLine=", len(leaf["concept"]["oneLine"]))
print("written", OUT, OUT.stat().st_size)
