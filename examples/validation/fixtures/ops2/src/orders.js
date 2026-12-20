const { db } = require('./store');

function orderTotalCents(order) {
  return order.items.reduce((s, i) => s + i.priceCents * i.qty, 0);
}

function getOrder(user, id) {
  const order = db.orders.find((o) => o.id === id);
  if (!order) throw new Error('order not found');
  if (order.tenant !== user.tenant) throw new Error('forbidden');
  return order;
}

function listOrders(user) {
  return db.orders.filter((o) => o.tenant === user.tenant);
}

module.exports = { orderTotalCents, getOrder, listOrders };
