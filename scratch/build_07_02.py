"""把 6 个叶子数据合成 parts/07-02.json，并做一轮附加自检。"""

import json
import sys
from pathlib import Path

ROOT = Path(r"F:\Workspace\Projects\python-knowledge-tree")
SCRATCH = ROOT / "scratch"
sys.path.insert(0, str(SCRATCH))

import leaf_07_02_01 as l1  # noqa: E402
import leaf_07_02_02 as l2  # noqa: E402
import leaf_07_02_03 as l3  # noqa: E402
import leaf_07_02_04 as l4  # noqa: E402
import leaf_07_02_05 as l5  # noqa: E402
import leaf_07_02_06 as l6  # noqa: E402

ORDER = ["07-02-01", "07-02-02", "07-02-03", "07-02-04", "07-02-05", "07-02-06"]
LEAVES = {
    "07-02-01": l1.LEAF,
    "07-02-02": l2.LEAF,
    "07-02-03": l3.LEAF,
    "07-02-04": l4.LEAF,
    "07-02-05": l5.LEAF,
    "07-02-06": l6.LEAF,
}

problems = []
letters = lambda s: sorted({c for c in str(s) if c in "ABCD"})
for leaf_id in ORDER:
    leaf = LEAVES[leaf_id]
    body = leaf["principle"]["body"]
    if not 400 <= len(body) <= 700:
        problems.append(f"{leaf_id} principle 字数 {len(body)} 不在 400~700")
    answers = [q["answer"] for q in leaf["objective"]]
    if set(answers) != {0, 1, 2, 3}:
        problems.append(f"{leaf_id} 正确项未覆盖 A/B/C/D: {answers}")
    for i, q in enumerate(leaf["objective"], 1):
        if len(letters(q["explain"])) < 2:
            problems.append(f"{leaf_id}-o{i} explain 字母不足: {q['explain'][:30]}")
        if len(q["explain"]) < 40:
            problems.append(f"{leaf_id}-o{i} explain 过短 {len(q['explain'])}")
        if q["id"] != f"{leaf_id}-o{i}":
            problems.append(f"{leaf_id}-o{i} id 错: {q['id']}")

if problems:
    print("SELFTEST FAIL")
    for p in problems:
        print(" -", p)
    sys.exit(1)

payload = {"topicId": "07-02", "leaves": {k: LEAVES[k] for k in ORDER}}
out = ROOT / "parts" / "07-02.json"
out.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f"SELFTEST OK -> {out} ({out.stat().st_size} bytes)")
for leaf_id in ORDER:
    body = LEAVES[leaf_id]["principle"]["body"]
    ans = [q["answer"] for q in LEAVES[leaf_id]["objective"]]
    print(f"  {leaf_id}: body={len(body)}字 answers={ans}")
