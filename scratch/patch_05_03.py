"""按实测结果修正 05-03.json 中 05-03-02 与 05-03-04 的表述与参考实现。"""
import json
from pathlib import Path

ROOT = Path(r"F:\Workspace\Projects\python-knowledge-tree")
PART = ROOT / "parts" / "05-03.json"


def replace(text: str, old: str, new: str, label: str) -> str:
    if text.count(old) != 1:
        raise SystemExit(f"锚点不唯一或缺失: {label} (count={text.count(old)})")
    return text.replace(old, new)


def main() -> None:
    part = json.loads(PART.read_text(encoding="utf-8"))
    leaf2 = part["leaves"]["05-03-02"]
    leaf4 = part["leaves"]["05-03-04"]

    body = leaf2["principle"]["body"]
    body = replace(
        body,
        "任何依赖子进程改完父进程能读到的设计，在进程模型下都不成立。",
        "反过来的陷阱也存在：同一个工作进程被复用来处理多个任务时，它自己的模块级状态会在任务之间累积，看起来像跨任务共享，实际只是没有换进程。",
        "leaf2.principle.body",
    )
    leaf2["principle"]["body"] = body

    pit = leaf2["principle"]["pitfalls"]
    pit[3] = (
        "把子进程里的全局自增当成跨进程共享，父进程读到的仍是原值；"
        "同一工作进程复用处理多个任务时它自己的状态又会累积，两个方向都容易误判"
    )

    sub = leaf2["subjective"][0]
    sub["solution"] = replace(
        sub["solution"],
        "def bump(rounds: int) -> int:\n"
        "    '''在子进程里累加模块级 TOTAL，父进程读不到这个改动。'''\n"
        "    global TOTAL\n"
        "    for _ in range(rounds):\n"
        "        TOTAL += 1\n"
        "    return TOTAL",
        "def bump(rounds: int) -> Tuple[int, int]:\n"
        "    '''在子进程里累加模块级 TOTAL，返回 (进程号, 累加后的值)。'''\n"
        "    global TOTAL\n"
        "    for _ in range(rounds):\n"
        "        TOTAL += 1\n"
        "    return (os.getpid(), TOTAL)",
        "leaf2.bump",
    )
    sub["solution"] = replace(
        sub["solution"],
        "    with ProcessPoolExecutor(max_workers=2, mp_context=ctx) as pool:\n"
        "        bumped = list(pool.map(bump, [1000, 1000]))\n"
        "    assert bumped == [1000, 1000], bumped\n"
        "    assert TOTAL == 0, '子进程的修改不应回流到父进程'",
        "    with ProcessPoolExecutor(max_workers=2, mp_context=ctx) as pool:\n"
        "        bumped = list(pool.map(bump, [1000, 1000]))\n\n"
        "    reuse_pids = [pid for pid, _ in bumped]\n"
        "    values = [value for _, value in bumped]\n"
        "    assert all(value >= 1000 for value in values), bumped\n"
        "    assert max(values) <= 2000, bumped\n"
        "    assert TOTAL == 0, '子进程的修改不应回流到父进程'",
        "leaf2.assert",
    )
    sub["solution"] = replace(
        sub["solution"],
        "    print(f'blocks={len(blocks)} pids={sorted(pids)} parent={os.getpid()}')",
        "    print(f'blocks={len(blocks)} pids={sorted(pids)}')\n"
        "    print(f'reuse pids={reuse_pids} values={values} parent_total={TOTAL} parent={os.getpid()}')",
        "leaf2.print",
    )
    sub["checks"][1] = (
        "能否解释 bumped 的两个值可能都是 1000、也可能出现 1000 与 2000，"
        "取决于两个块是否落进同一个工作进程"
    )

    leaf4["subjective"][0]["checks"][2] = (
        "能否解释 cpu 组里进程池耗时远超串行，是单个块计算量太小、spawn 启动成本占主导所致"
    )

    PART.write_text(
        json.dumps(part, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    print("patched ok")


if __name__ == "__main__":
    main()
