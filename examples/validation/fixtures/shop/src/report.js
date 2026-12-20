const { total, listOrders } = require('./orders');

function tenantSummary(user) {
  const list = listOrders(user);
  return { count: list.length, revenue: list.reduce((s, o) => s + total(o.items), 0) };
}

module.exports = { tenantSummary };
