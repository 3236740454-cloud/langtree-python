# -*- coding: utf-8 -*-
"""从 parts/07-04.json 抽出每个 solution 落盘并真实执行，同时核对答案分布。"""
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(r"F:/Workspace/Projects/python-knowledge-tree")
PART = ROOT / "parts" / "07-04.json"
WORK = ROOT / "scratch" / "_solrun"
DEPS = ROOT / "scratch" / "_pyverify"

data = json.loads(PART.read_text(encoding="utf-8"))
WORK.mkdir(parents=True, exist_ok=True)

failed = 0
for leaf_id, leaf in data["leaves"].items():
    answers = [q["answer"] for q in leaf["objective"]]
    if not {0, 1, 2, 3} <= set(answers):
        print("ANSWER-COVERAGE FAIL", leaf_id, answers)
        failed += 1

    tag_cycle = ["concept", "principle", "pitfall", "practice", "tradeoff"]
    tags = [q["tag"] for q in leaf["objective"]]
    if tags != tag_cycle:
        print("TAG ORDER WARN", leaf_id, tags)

    sol = leaf["subjective"][0]["solution"]
    target = WORK / f"{leaf_id}.py"
    target.write_text(sol, encoding="utf-8")
    env = {
        "PYTHONPATH": str(DEPS),
        "PYTHONIOENCODING": "utf-8",
        "SYSTEMROOT": r"C:\\Windows",
        "PATH": r"C:\\Windows\\System32;C:\\Windows",
    }
    proc = subprocess.run(
        [sys.executable, str(target)],
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
        env=env,
        cwd=str(WORK),
        timeout=300,
    )
    status = "OK " if proc.returncode == 0 else "ERR"
    if proc.returncode != 0:
        failed += 1
    print(f"{status} {leaf_id} rc={proc.returncode} answers={answers}")
    if proc.stdout.strip():
        for line in proc.stdout.strip().splitlines()[-3:]:
            print("    out:", line)
    if proc.returncode != 0:
        for line in proc.stderr.strip().splitlines()[-8:]:
            print("    err:", line)

print("failed:", failed)
