import warnings
from pydantic import BaseModel, ConfigDict

print("== class Config: orm_mode (v1 spelling) under v2 ==")
try:
    with warnings.catch_warnings(record=True) as w:
        warnings.simplefilter("always")
        class M(BaseModel):
            x: int
            class Config:
                orm_mode = True
    print("  defined OK; warnings:", [f"{x.category.__name__}: {x.message}" for x in w])
    class Obj:
        x = 5
    try:
        print("  from ORM obj ->", M.model_validate(Obj()))
    except Exception as e:
        print("  model_validate(ORM) failed:", type(e).__name__, str(e)[:120])
except Exception as e:
    print("  class creation failed:", type(e).__name__, str(e)[:200])

print("== unknown Config key ==")
try:
    class N(BaseModel):
        x: int
        class Config:
            totally_unknown_key = 1
    print("  unknown key accepted silently")
except Exception as e:
    print("  unknown key ->", type(e).__name__, str(e)[:160])

print("== from_attributes=True works ==")
class P(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    x: int
class Obj:
    x = 7
print("  ->", P.model_validate(Obj()))

print("== parse_obj vs model_validate ==")
print("  has parse_obj:", hasattr(M, "parse_obj"), "| has model_validate:", hasattr(M, "model_validate"))
