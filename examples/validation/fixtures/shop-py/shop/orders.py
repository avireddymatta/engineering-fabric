"""Small multi-tenant order module."""

ORDERS = [
    {"id": "o1", "tenant": "t1", "paid_cents": 5997, "refunds": []},
    {"id": "o2", "tenant": "t1", "paid_cents": 30, "refunds": []},
    {"id": "o3", "tenant": "t2", "paid_cents": 1000, "refunds": []},
]


def get_order(user, order_id):
    order = next((o for o in ORDERS if o["id"] == order_id), None)
    if order is None:
        raise LookupError("order not found")
    if order["tenant"] != user["tenant"]:
        raise PermissionError("forbidden")
    return order


def list_orders(user):
    return [o for o in ORDERS if o["tenant"] == user["tenant"]]
