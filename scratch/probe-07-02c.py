import sqlite3, time
from fastapi import BackgroundTasks, FastAPI, HTTPException
from fastapi.testclient import TestClient

print("== A2. bg task raises, client-visible status (raise_server_exceptions=False) ==")
app = FastAPI()

def boom():
    raise RuntimeError("bg failed")

@app.get("/boom")
def r0(bt: BackgroundTasks):
    bt.add_task(boom)
    return {"ok": True}

c = TestClient(app, raise_server_exceptions=False)
resp = c.get("/boom")
print("  status:", resp.status_code, "body:", resp.text[:60])

print("== F. keyset vs offset on sqlite: EXPLAIN detail ==")
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE items (id INTEGER PRIMARY KEY, score INTEGER, created TEXT)")
con.executemany(
    "INSERT INTO items (id, score, created) VALUES (?,?,?)",
    [(i, i % 7, f"2026-01-{i:04d}") for i in range(1, 20001)],
)
con.execute("CREATE INDEX idx_score_id ON items (score, id)")
for label, sql, params in [
    ("offset deep", "SELECT id, score FROM items ORDER BY score, id LIMIT 20 OFFSET 15000", ()),
    ("keyset", "SELECT id, score FROM items WHERE (score, id) > (?, ?) ORDER BY score, id LIMIT 20", (3, 8571)),
]:
    plan = con.execute("EXPLAIN QUERY PLAN " + sql, params).fetchall()
    print(f"  {label}: {[p[-1] for p in plan]}")

print("== G. offset pagination duplicates after concurrent insert ==")
def page(offset, limit=3):
    return [r[0] for r in con.execute(
        "SELECT id FROM items ORDER BY score, id LIMIT ? OFFSET ?", (limit, offset))]

first = page(0)
print("  page1:", first)
con.execute("INSERT INTO items (id, score, created) VALUES (?,?,?)", (30001, 0, "2026-02-01"))
second = page(3)
print("  page2 after insert:", second, "-> overlap:", set(first) & set(second))

print("== H. tuple comparison keyset skips/dups with non-unique sort key? ==")
rows = [r[0] for r in con.execute(
    "SELECT id FROM items WHERE (score, id) > (?, ?) ORDER BY score, id LIMIT 5", (0, 0))]
print("  keyset from (0,0):", rows)
rows2 = [r[0] for r in con.execute(
    "SELECT id FROM items WHERE (score, id) > (?) ORDER BY score, id LIMIT 5", (0,))]
print("  keyset single-key (score only) compiles to:", rows2[:5])

print("== I. fixed window boundary doubles burst ==")
def fixed_window_hits(times, limit=3, window=10):
    buckets = {}
    allowed = 0
    for t in times:
        key = int(t // window)
        buckets.setdefault(key, 0)
        if buckets[key] < limit:
            buckets[key] += 1
            allowed += 1
    return allowed
print("  burst across boundary (t=9..11):", fixed_window_hits([9, 9, 9, 10, 10, 10]), "of 6")

print("== J. token bucket allows burst up to capacity then throttles ==")
def token_bucket(times, rate=1.0, capacity=3.0):
    tokens, last, allowed = capacity, times[0], 0
    for t in times:
        tokens = min(capacity, tokens + (t - last) * rate)
        last = t
        if tokens >= 1:
            tokens -= 1
            allowed += 1
    return allowed
print("  same instant x5:", token_bucket([0, 0, 0, 0, 0]), "of 5")
print("  spaced 1s x5:", token_bucket([0, 1, 2, 3, 4]), "of 5")

print("== K. middleware runs on every request incl. 404? ==")
app2 = FastAPI()
hit = []
@app2.middleware("http")
async def mw(request, call_next):
    hit.append(request.url.path)
    return await call_next(request)
@app2.get("/exists")
def e():
    return {"ok": True}
c2 = TestClient(app2)
c2.get("/exists"); c2.get("/nope")
print("  middleware saw:", hit)

print("== L. dependency graph: sub-dependency sharing across two deps ==")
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
