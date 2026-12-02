import sqlite3
from fastapi import Depends, FastAPI, Request
from fastapi.testclient import TestClient

con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE items (id INTEGER PRIMARY KEY, score INTEGER, created TEXT)")
con.executemany("INSERT INTO items (id, score, created) VALUES (?,?,?)",
                [(i, i % 7, f"2026-01-{i:04d}") for i in range(1, 51)])
con.execute("CREATE INDEX idx_score_id ON items (score, id)")

print("== G2. offset shift: insert a row that sorts FIRST ==")
def page(offset, limit=3):
    return [r[0] for r in con.execute(
        "SELECT id FROM items ORDER BY score, id LIMIT ? OFFSET ?", (limit, offset))]

p1 = page(0); p2 = page(3)
print("  before insert: page1", p1, "page2", p2, "overlap", set(p1) & set(p2))
con.execute("INSERT INTO items (id, score, created) VALUES (?,?,?)", (999, -1, "2026-00-01"))
p1b = page(0); p2b = page(3)
print("  after  insert: page1", p1b, "page2", p2b, "overlap", set(p1b) & set(p2b))

print("== H2. portable keyset form plan (no row-value dependency) ==")
sql = ("SELECT id, score FROM items "
       "WHERE score > ? OR (score = ? AND id > ?) "
       "ORDER BY score, id LIMIT 3")
plan = [p[-1] for p in con.execute("EXPLAIN QUERY PLAN " + sql, (-1, -1, 0)).fetchall()]
print("  plan:", plan)
print("  rows:", [r[0] for r in con.execute(sql, (-1, -1, 0))])
cur_score, cur_id = -1, 999
print("  next:", [r[0] for r in con.execute(sql, (cur_score, cur_score, cur_id))])

print("== H3. keyset completeness: no skips, no dups across pages ==")
seen, cs, ci = [], -99, 0
while True:
    rows = con.execute(sql, (cs, cs, ci)).fetchall()
    if not rows:
        break
    seen.extend(r[0] for r in rows)
    cs, ci = rows[-1][1], rows[-1][0]
allids = [r[0] for r in con.execute("SELECT id FROM items ORDER BY score, id")]
print("  keyset =", seen == allids, "count", len(seen), "unique", len(set(seen)))

print("== K. middleware sees 404 too ==")
app2 = FastAPI()
hit = []
@app2.middleware("http")
async def mw(request: Request, call_next):
    hit.append(request.url.path)
    return await call_next(request)
@app2.get("/exists")
def e():
    return {"ok": True}
c2 = TestClient(app2)
c2.get("/exists"); c2.get("/nope")
print("  middleware saw:", hit)

print("== L. sub-dependency shared across two deps: cached once? ==")
app3 = FastAPI()
count = {"n": 0}
def base():
    count["n"] += 1
    return count["n"]
def dep_a(v=Depends(base)):
    return f"a{v}"
def dep_b(v=Depends(base)):
    return f"b{v}"
@app3.get("/share")
def share(x=Depends(dep_a), y=Depends(dep_b)):
    return {"x": x, "y": y, "base_calls": count["n"]}
print("  ", TestClient(app3).get("/share").json())

print("== I/J. rate limit window semantics ==")
def fixed_window(times, limit=3, window=10):
    b, ok = {}, 0
    for t in times:
        k = int(t // window)
        b.setdefault(k, 0)
        if b[k] < limit:
            b[k] += 1
            ok += 1
    return ok
print("  fixed window burst 9,9,9,10,10,10 allowed:", fixed_window([9, 9, 9, 10, 10, 10]), "/6")

def token_bucket(times, rate=1.0, cap=3.0):
    tok, last, ok = cap, times[0], 0
    for t in times:
        tok = min(cap, tok + (t - last) * rate)
        last = t
        if tok >= 1:
            tok -= 1
            ok += 1
    return ok
print("  bucket 5 at same instant:", token_bucket([0]*5), "/5 ; spaced 1s:", token_bucket([0,1,2,3,4]), "/5")

print("== M. request.client.host behind proxy vs X-Forwarded-For ==")
app4 = FastAPI()
@app4.get("/who")
def who(request: Request):
    return {"peer": request.client.host, "xff": request.headers.get("x-forwarded-for")}
c4 = TestClient(app4)
print("  ", c4.get("/who", headers={"x-forwarded-for": "1.2.3.4"}).json())
print("  default peer:", c4.get("/who").json())
