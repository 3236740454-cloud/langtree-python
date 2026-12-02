"""认证放依赖链、限流按主体维度：先认出是谁，再按谁计数。

运行: python sol_04.py
"""

import base64
import hashlib
import hmac
import time
from dataclasses import dataclass, field

from fastapi import Depends, FastAPI, Request
from fastapi.responses import JSONResponse
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from fastapi.testclient import TestClient

SECRET = b"local-demo-secret"


def issue_token(subject: str) -> str:
    body = subject.encode()
    sig = hmac.new(SECRET, body, hashlib.sha256).hexdigest()[:16]
    return base64.urlsafe_b64encode(body + b":" + sig.encode()).decode()


def verify_token(token: str) -> str | None:
    try:
        raw = base64.urlsafe_b64decode(token.encode())
        subject, sig = raw.rsplit(b":", 1)
    except (ValueError, base64.binascii.Error):
        return None
    expected = hmac.new(SECRET, subject, hashlib.sha256).hexdigest()[:16]
    if not hmac.compare_digest(sig.decode(), expected):
        return None
    return subject.decode()


@dataclass
class Bucket:
    tokens: float
    updated: float


@dataclass
class SubjectRateLimiter:
    """令牌桶按主体计数；IP 只是认证缺失时的兜底键。"""

    capacity: float = 3.0
    refill_per_second: float = 0.5
    buckets: dict[str, Bucket] = field(default_factory=dict)

    def consume(self, key: str, now: float | None = None) -> tuple[bool, float]:
        now = time.monotonic() if now is None else now
        bucket = self.buckets.get(key) or Bucket(self.capacity, now)
        elapsed = max(0.0, now - bucket.updated)
        bucket.tokens = min(self.capacity, bucket.tokens + elapsed * self.refill_per_second)
        bucket.updated = now
        if bucket.tokens >= 1.0:
            bucket.tokens -= 1.0
            self.buckets[key] = bucket
            return True, 0.0
        self.buckets[key] = bucket
        wait = (1.0 - bucket.tokens) / self.refill_per_second
        return False, round(wait, 3)


limiter = SubjectRateLimiter()
bearer = HTTPBearer(auto_error=False)


@dataclass
class Principal:
    subject: str


class Unauthenticated(Exception):
    pass


class RateLimited(Exception):
    def __init__(self, retry_after: float) -> None:
        self.retry_after = retry_after


app = FastAPI()


@app.exception_handler(Unauthenticated)
async def on_unauthenticated(request: Request, exc: Unauthenticated) -> JSONResponse:
    return JSONResponse(
        status_code=401,
        content={"code": "UNAUTHORIZED", "message": "凭证无效或缺失"},
        headers={"WWW-Authenticate": "Bearer"},
    )


@app.exception_handler(RateLimited)
async def on_rate_limited(request: Request, exc: RateLimited) -> JSONResponse:
    return JSONResponse(
        status_code=429,
        content={"code": "RATE_LIMITED", "message": "请求过于频繁"},
        headers={"Retry-After": str(int(exc.retry_after) + 1)},
    )


def get_principal(
    credentials: HTTPAuthorizationCredentials | None = Depends(bearer),
) -> Principal:
    if credentials is None or credentials.scheme.lower() != "bearer":
        raise Unauthenticated("缺少 Bearer 令牌")
    subject = verify_token(credentials.credentials)
    if subject is None:
        raise Unauthenticated("令牌签名不匹配")
    return Principal(subject=subject)


def enforce_rate_limit(principal: Principal = Depends(get_principal)) -> Principal:
    allowed, retry_after = limiter.consume(principal.subject)
    if not allowed:
        raise RateLimited(retry_after)
    return principal


@app.get("/reports")
def reports(principal: Principal = Depends(enforce_rate_limit)) -> dict[str, str]:
    return {"subject": principal.subject}


def main() -> None:
    client = TestClient(app)
    alice = issue_token("alice")
    bob = issue_token("bob")

    assert client.get("/reports").status_code == 401
    assert client.get("/reports", headers={"Authorization": "Bearer forged:xx"}).status_code == 401

    for _ in range(3):
        ok = client.get("/reports", headers={"Authorization": f"Bearer {alice}"})
        assert ok.status_code == 200, ok.text
        assert ok.json() == {"subject": "alice"}

    blocked = client.get("/reports", headers={"Authorization": f"Bearer {alice}"})
    assert blocked.status_code == 429, blocked.text
    assert int(blocked.headers["Retry-After"]) >= 1

    # 同一台机器（TestClient 的对端地址相同）上的另一个主体不受影响。
    other = client.get("/reports", headers={"Authorization": f"Bearer {bob}"})
    assert other.status_code == 200, other.text
    assert other.json()["subject"] == "bob"

    fresh = SubjectRateLimiter()
    assert fresh.consume("k", now=100.0) == (True, 0.0)
    assert fresh.consume("k", now=100.0)[0] is True
    assert fresh.consume("k", now=100.0)[0] is True
    assert fresh.consume("k", now=100.0)[0] is False
    assert fresh.consume("k", now=100.0 + 1.0 / 0.5 * 1.0)[0] is True
    assert fresh.consume("other", now=100.0)[0] is True

    print("sol_04 ok: 401/429 语义、按主体分桶、NAT 下互不牵连")


if __name__ == "__main__":
    main()
