"""从 parts/07-02.json 抽出每个 solution 并实跑，验证交付文件内的代码可运行。"""

import json
import subprocess
import sys
import tempfile
from pathlib import Path

PART = Path(r"F:\Workspace\Projects\python-knowledge-tree\parts\07-02.json")
PYTHON = Path(r"F:\Workspace\Projects\python-knowledge-tree\scratch\.venv-web\Scripts\python.exe")

data = json.loads(PART.read_text(encoding="utf-8"))
assert data["topicId"] == "07-02", data["topicId"]
assert len(data["leaves"]) == 6, len(data["leaves"])

out_dir = PART.parent.parent / "scratch" / "solutions-from-json"
out_dir.mkdir(exist_ok=True)

failed = 0
for leaf_id, leaf in data["leaves"].items():
    code = leaf["subjective"][0]["solution"]
    target = out_dir / f"{leaf_id}.py"
    target.write_text(code, encoding="utf-8")
    proc = subprocess.run(
        [str(PYTHON), str(target)],
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
    )
    ok = proc.returncode == 0
    failed += 0 if ok else 1
    tail = (proc.stdout or "").strip().splitlines()
    last = tail[-1] if tail else "(no stdout)"
    last = last.encode("ascii", "replace").decode("ascii")
    print(f"{leaf_id}: exit={proc.returncode} -> {last}")
    if not ok:
        err = (proc.stderr or "")[-500:]
        print("  stderr:", err.encode("ascii", "replace").decode("ascii"))

print("全部 solution 可运行" if not failed else f"{failed} 个 solution 失败")
sys.exit(1 if failed else 0)
