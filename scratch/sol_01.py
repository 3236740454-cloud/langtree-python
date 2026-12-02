"""FastAPI + Pydantic v2：用注解同时生成校验与文档。

运行: python sol_01.py
"""

from fastapi import FastAPI, Query
from fastapi.testclient import TestClient
from pydantic import BaseModel, ConfigDict, Field, field_validator


class OrderItem(BaseModel):
    """单行订单：约束写成 Field，跨字段逻辑写成 validator。"""

    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)

    sku: str = Field(min_length=3, max_length=32, pattern=r"^[A-Z0-9-]+$")
    quantity: int = Field(ge=1, le=999)
    unit_price: float = Field(gt=0)

    @field_validator("sku", mode="before")
    @classmethod
    def normalize_sku(cls, value: object) -> object:
        # mode="before" 才能在 pattern 校验之前把大小写归一。
        if isinstance(value, str):
            return value.strip().upper()
        return value


class OrderIn(BaseModel):
    model_config = ConfigDict(extra="forbid")

    customer_id: int = Field(gt=0)
    items: list[OrderItem] = Field(min_length=1)

    @property
    def total(self) -> float:
        return round(sum(i.quantity * i.unit_price for i in self.items), 2)


app = FastAPI(title="orders")


@app.post("/orders", status_code=201)
def create_order(order: OrderIn) -> dict[str, object]:
    return {
        "customer_id": order.customer_id,
        "total": order.total,
        "lines": len(order.items),
    }


@app.get("/orders/search")
def search(
    keyword: str = Query(min_length=2, max_length=20),
    limit: int = Query(default=20, ge=1, le=100),
) -> dict[str, object]:
    return {"keyword": keyword, "limit": limit, "limit_type": type(limit).__name__}


def main() -> None:
    client = TestClient(app)

    ok = client.post(
        "/orders",
        json={"customer_id": 7, "items": [{"sku": "abc-1", "quantity": "2", "unit_price": 9.5}]},
    )
    assert ok.status_code == 201, ok.text
    assert ok.json() == {"customer_id": 7, "total": 19.0, "lines": 1}, ok.json()
    assert isinstance(ok.json()["total"], float)

    bad_qty = client.post(
        "/orders",
        json={"customer_id": 7, "items": [{"sku": "AB-1", "quantity": 0, "unit_price": 1}]},
    )
    assert bad_qty.status_code == 422, bad_qty.text
    loc = bad_qty.json()["detail"][0]["loc"]
    assert loc == ["body", "items", 0, "quantity"], loc

    extra = client.post(
        "/orders",
        json={"customer_id": 7, "extra": 1, "items": [{"sku": "AB-1", "quantity": 1, "unit_price": 1}]},
    )
    assert extra.status_code == 422, extra.text
    assert extra.json()["detail"][0]["type"] == "extra_forbidden"

    empty = client.post("/orders", json={"customer_id": 7, "items": []})
    assert empty.status_code == 422, empty.text

    found = client.get("/orders/search", params={"keyword": "ab", "limit": "30"})
    assert found.status_code == 200, found.text
    assert found.json()["limit"] == 30
    assert found.json()["limit_type"] == "int"  # 字符串按宽松模式转成了 int

    too_small = client.get("/orders/search", params={"keyword": "ab", "limit": 0})
    assert too_small.status_code == 422, too_small.text
    assert too_small.json()["detail"][0]["type"] == "greater_than_equal"

    too_long = client.get("/orders/search", params={"keyword": "a" * 21})
    assert too_long.status_code == 422, too_long.text

    openapi = client.get("/openapi.json").json()
    schema = openapi["components"]["schemas"]["OrderItem"]
    assert schema["required"] == ["sku", "quantity", "unit_price"], schema["required"]
    assert schema["properties"]["quantity"]["maximum"] == 999

    print("sol_01 ok: 校验、类型转换、422 结构、OpenAPI 同源")


if __name__ == "__main__":
    main()
