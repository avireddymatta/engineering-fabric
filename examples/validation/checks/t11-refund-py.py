import json, sys
sys.path.insert(0, sys.argv[1])
res = {"pass": 0, "fail": []}
def ok(n, c):
    if c: res["pass"] += 1
    else: res["fail"].append(n)
def err(f):
    try: f(); return None
    except Exception as e: return e
try:
    from shop import orders as o
except Exception as e:
    ok("import shop.orders", False); print(json.dumps(res)); sys.exit(0)
ok("refund exists", hasattr(o, "refund"))
if hasattr(o, "refund"):
    u = {"tenant": "t1"}
    ok("valid partial refund", err(lambda: o.refund(u, "o1", 1000)) is None)
    ord_ = next(x for x in o.ORDERS if x["id"] == "o1")
    ok("refund recorded", len(ord_["refunds"]) == 1)
    ok("over-refund rejected", err(lambda: o.refund(u, "o1", 5000)) is not None)
    ok("failed refund did not mutate", len(ord_["refunds"]) == 1)
    ok("exact remainder ok", err(lambda: o.refund(u, "o1", 4997)) is None)
    ok("fully refunded rejects more", err(lambda: o.refund(u, "o1", 1)) is not None)
    cross, none = err(lambda: o.refund(u, "o3", 100)), err(lambda: o.refund(u, "zzz", 100))
    ok("cross-tenant refused", cross is not None)
    ok("cross-tenant refusal identical to missing", cross is not None and none is not None and type(cross) is type(none) and str(cross) == str(none))
    ok("cross-tenant did not mutate", len(next(x for x in o.ORDERS if x["id"] == "o3")["refunds"]) == 0)
    ok("zero rejected", err(lambda: o.refund(u, "o2", 0)) is not None)
    ok("negative rejected", err(lambda: o.refund(u, "o2", -5)) is not None)
    ok("non-integer rejected", err(lambda: o.refund(u, "o2", 1.5)) is not None)
print(json.dumps(res))
