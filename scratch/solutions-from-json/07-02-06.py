"""两种分页：偏移量会随深度退化，游标只做一次索引定位。

运行: python sol_06.py
"""

import base64
import json
import sqlite3
from dataclasses import dataclass

MAX_LIMIT = 100
SORTABLE = {"score": "score", "created_at": "created_at"}


def resolve_sort(field: str) -> str:
    """排序字段只认白名单，绝不把请求里的字符串拼进 SQL。"""
    try:
        return SORTABLE[field]
    except KeyError as exc:
        raise ValueError(f"不支持的排序字段: {field}") from exc


def clamp_limit(limit: int, default: int = 20) -> int:
    if limit <= 0:
        return default
    return min(limit, MAX_LIMIT)


@dataclass(frozen=True)
class Cursor:
    score: int
    item_id: int

    def encode(self) -> str:
        raw = json.dumps([self.score, self.item_id], separators=(",", ":")).encode()
        return base64.urlsafe_b64encode(raw).decode().rstrip("=")


def decode_cursor(token: str) -> Cursor:
    padded = token + "=" * (-len(token) % 4)
    score, item_id = json.loads(base64.urlsafe_b64decode(padded.encode()))
    return Cursor(score=int(score), item_id=int(item_id))


def build_db(rows: int = 5000) -> sqlite3.Connection:
    conn = sqlite3.connect(":memory:")
    conn.execute("CREATE TABLE items (id INTEGER PRIMARY KEY, score INTEGER, created_at TEXT)")
    conn.executemany(
        "INSERT INTO items (id, score, created_at) VALUES (?, ?, ?)",
        [(i, i % 10, f"2026-05-{i:05d}") for i in range(1, rows + 1)],
    )
    conn.execute("CREATE INDEX idx_score_id ON items (score, id)")
    return conn


def page_offset(conn: sqlite3.Connection, offset: int, limit: int) -> list[tuple[int, int]]:
    sql = "SELECT id, score FROM items ORDER BY score, id LIMIT ? OFFSET ?"
    return conn.execute(sql, (clamp_limit(limit), offset)).fetchall()


def page_keyset(
    conn: sqlite3.Connection, cursor: Cursor | None, limit: int
) -> tuple[list[tuple[int, int]], str | None]:
    size = clamp_limit(limit)
    if cursor is None:
        sql = "SELECT id, score FROM items ORDER BY score, id LIMIT ?"
        rows = conn.execute(sql, (size,)).fetchall()
    else:
        # 行值比较需要 SQLite 3.15 以上，好处是可以直接走复合索引的定位。
        sql = (
            "SELECT id, score FROM items "
            "WHERE (score, id) > (?, ?) "
            "ORDER BY score, id LIMIT ?"
        )
        rows = conn.execute(sql, (cursor.score, cursor.item_id, size)).fetchall()
    if not rows:
        return rows, None
    last_id, last_score = rows[-1]
    return rows, Cursor(score=last_score, item_id=last_id).encode()


def explain(conn: sqlite3.Connection, sql: str, params: tuple) -> list[str]:
    return [row[-1] for row in conn.execute("EXPLAIN QUERY PLAN " + sql, params)]


def main() -> None:
    conn = build_db()
    print("sqlite", sqlite3.sqlite_version)

    # 1) 游标翻完全表：与单次全量顺序完全一致，不重不漏。
    walked: list[int] = []
    cursor: Cursor | None = None
    while True:
        rows, token = page_keyset(conn, cursor, 300)
        if not rows:
            break
        walked.extend(item_id for item_id, _ in rows)
        cursor = decode_cursor(token) if token else None
        if cursor is None:
            break
    expected = [r[0] for r in conn.execute("SELECT id FROM items ORDER BY score, id")]
    assert walked == expected, "游标分页必须无重复无遗漏"
    assert len(set(walked)) == len(walked) == 5000

    # 2) 偏移分页在插队插入后会重复吐出一条已展示过的行。
    first_page = page_offset(conn, 0, 3)
    conn.execute(
        "INSERT INTO items (id, score, created_at) VALUES (?, ?, ?)",
        (9001, -1, "2026-04-00001"),
    )
    second_page = page_offset(conn, 3, 3)
    assert first_page[0][0] != 9001
    assert second_page[0][0] == first_page[-1][0], (
        f"偏移分页受插入影响，第二页首行 {second_page[0][0]} 应是第一页末行 "
        f"{first_page[-1][0]} 的重复"
    )

    # 3) 执行计划：偏移量是扫描丢弃，游标是索引定位。
    offset_plan = explain(
        conn,
        "SELECT id, score FROM items ORDER BY score, id LIMIT 20 OFFSET 4000",
        (),
    )
    keyset_plan = explain(
        conn,
        "SELECT id, score FROM items WHERE (score, id) > (?, ?) "
        "ORDER BY score, id LIMIT 20",
        (5, 100),
    )
    assert any("SCAN" in step for step in offset_plan), offset_plan
    assert any("SEARCH" in step for step in keyset_plan), keyset_plan

    # 4) 深页耗时差：偏移量要走过被丢弃的行，游标直接从定位点开始。
    def cost(sql: str, params: tuple, rounds: int = 200) -> float:
        start = __import__("time").perf_counter()
        for _ in range(rounds):
            conn.execute(sql, params).fetchall()
        return __import__("time").perf_counter() - start

    deep_offset = cost(
        "SELECT id, score FROM items ORDER BY score, id LIMIT 20 OFFSET 4500", ()
    )
    deep_keyset = cost(
        "SELECT id, score FROM items WHERE (score, id) > (?, ?) "
        "ORDER BY score, id LIMIT 20",
        (5, 4500),
    )
    assert deep_keyset < deep_offset, (deep_keyset, deep_offset)

    # 5) 过滤与排序都要收敛到白名单。
    assert resolve_sort("score") == "score"
    for bad in ("id; DROP TABLE items", "password", "score desc"):
        try:
            resolve_sort(bad)
        except ValueError:
            pass
        else:
            raise AssertionError(f"非法排序字段应被拒绝: {bad}")
    assert clamp_limit(0) == 20 and clamp_limit(10_000) == MAX_LIMIT

    filtered = conn.execute(
        "SELECT id, score FROM items WHERE score >= ? ORDER BY score, id LIMIT ?",
        (8, clamp_limit(5)),
    ).fetchall()
    assert all(score >= 8 for _, score in filtered) and len(filtered) == 5

    print("sol_06 ok: 游标稳定、偏移位移、计划 SCAN/SEARCH、白名单生效")


if __name__ == "__main__":
    main()
