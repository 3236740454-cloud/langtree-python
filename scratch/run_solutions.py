"""抽取 parts/<topic>.json 里每个叶子的 solution 并逐个执行。"""
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(r"F:\Workspace\Projects\python-knowledge-tree")


def main() -> int:
    topic = sys.argv[1] if len(sys.argv) > 1 else "05-03"
    part = json.loads((ROOT / "parts" / f"{topic}.json").read_text(encoding="utf-8"))
    work = ROOT / "scratch" / f"runs-{topic}"
    work.mkdir(parents=True, exist_ok=True)

    failed = 0
    for leaf_id, leaf in part["leaves"].items():
        code = leaf["subjective"][0]["solution"]
        path = work / f"leaf_{leaf_id.replace('-', '_')}.py"
        path.write_text(code, encoding="utf-8")
        try:
            result = subprocess.run(
                [sys.executable, str(path)],
                capture_output=True,
                text=True,
                timeout=240,
                cwd=str(work),
            )
        except subprocess.TimeoutExpired:
            print(f"TIMEOUT {leaf_id}")
            failed += 1
            continue
        ok = result.returncode == 0
        failed += 0 if ok else 1
        print(f"{'OK  ' if ok else 'FAIL'} {leaf_id}")
        if result.stdout.strip():
            print("  out:", result.stdout.strip().replace("\n", " | "))
        if not ok:
            print("  err:", result.stderr.strip()[-1500:])

    print(f"python={sys.version.split()[0]} failed={failed}")
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
