import asyncio, contextvars
from fastapi import Depends, FastAPI, BackgroundTasks, Request
from fastapi.testclient import TestClient
from starlette.responses import StreamingResponse

ctx: contextvars.ContextVar[str] = contextvars.ContextVar("rid", default="-")

print("== A. background task raising: what status does client see ==")
app = FastAPI()

def boom():
    raise RuntimeError("bg failed")

@app.get("/boom")
def boom_route(bt: BackgroundTasks):
    bt.add_task(boom)
    return {"ok": True}

c = TestClient(app, raise_server_exceptions=True)
try:
    r = c.get("/boom")
    print("  status:", r.status_code, r.json())
except RuntimeError as e:
    print("  client/test raised:", type(e).__name__, e)

print("== B. contextvar set in middleware visible in bg task? ==")
app2 = FastAPI()
seen = {}

@app2.middleware("http")
async def mw(request: Request, call_next):
    token = ctx.set("REQ-42")
    try:
        seen["middleware_before"] = ctx.get()
        resp = await call_next(request)
        seen["middleware_after"] = ctx.get()
        return resp
    finally:
        ctx.reset(token)

def bg_read():
    seen["bg_ctx"] = ctx.get()

@app2.get("/ctx")
def ctx_route(bt: BackgroundTasks):
    seen["handler_ctx"] = ctx.get()
    bt.add_task(bg_read)
    return {"ctx": ctx.get()}

print("  resp:", TestClient(app2).get("/ctx").json())
print("  seen:", seen)

print("== C. deferred task (create_task scheduled from handler) vs dep teardown ==")
order = []
class Resource:
    closed = False
    def close(self):
        self.closed = True
        order.append("close")

app3 = FastAPI()

def get_res():
    r = Resource()
    try:
        yield r
    finally:
        r.close()

late_result = {}

async def late_use(r):
    await asyncio.sleep(0.05)
    late_result["closed"] = r.closed

@app3.get("/late")
async def late_route(bt: BackgroundTasks, r: Resource = Depends(get_res)):
    asyncio.get_running_loop().create_task(late_use(r))
    return {"ok": True}

TestClient(app3).get("/late")
import time
time.sleep(0.2)
print("  resource closed when deferred task ran:", late_result)

print("== D. order for async dep + async bg ==")
order2 = []
def adep():
    order2.append("dep-enter")
    try:
        yield "r"
    finally:
        order2.append("dep-exit")

app4 = FastAPI()

async def abg():
    order2.append("bg")

@app4.get("/o")
async def o_route(bt: BackgroundTasks, r: str = Depends(adep)):
    order2.append("handler")
    bt.add_task(abg)
    return {"r": r}

TestClient(app4).get("/o")
print("  order:", order2)

print("== E. does bg run before or after response body is sent (streaming)? ==")
order3 = []
async def slow_gen():
    for i in range(3):
        order3.append(f"chunk{i}")
        yield b"x"
        await asyncio.sleep(0.01)

app5 = FastAPI()

def bg3():
    order3.append("bg")

@app5.get("/stream")
def stream_route(bt: BackgroundTasks):
    bt.add_task(bg3)
    return StreamingResponse(slow_gen(), media_type="text/plain")

r = TestClient(app5).get("/stream")
print("  body:", r.text, "order:", order3)
