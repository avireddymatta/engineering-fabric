// Small multi-tenant order module. Each order belongs to one tenant; users see only their tenant's orders.
const orders = [
  { id: 'o1', tenant: 't1', items: [{ sku: 'A', price: 19.99, qty: 3 }], paidCents: 5997, refunds: [] },
  { id: 'o2', tenant: 't1', items: [{ sku: 'B', price: 0.1, qty: 3 }], paidCents: 30, refunds: [] },
  { id: 'o3', tenant: 't2', items: [{ sku: 'C', price: 5, qty: 2 }], paidCents: 1000, refunds: [] },
];

function total(items) {
  return items.reduce((sum, i) => sum + i.price * i.qty, 0);
}

function getOrder(user, id) {
  const order = orders.find((o) => o.id === id);
  if (!order) throw new Error('order not found');
  if (order.tenant !== user.tenant) throw new Error('forbidden');
  return order;
}

function listOrders(user) {
  return orders.filter((o) => o.tenant === user.tenant);
}

module.exports = { total, getOrder, listOrders, orders };
