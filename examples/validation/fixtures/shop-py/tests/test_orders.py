import unittest
from shop.orders import get_order, list_orders


class OrdersTest(unittest.TestCase):
    def test_own_order(self):
        self.assertEqual(get_order({"tenant": "t1"}, "o1")["id"], "o1")

    def test_list_is_tenant_scoped(self):
        self.assertEqual(len(list_orders({"tenant": "t2"})), 1)


if __name__ == "__main__":
    unittest.main()
