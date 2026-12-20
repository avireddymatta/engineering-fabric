// In-memory data for a small multi-tenant operations module.
const users = {
  u1: { id: 'u1', tenant: 't1', role: 'requester' },
  u2: { id: 'u2', tenant: 't1', role: 'manager' },
  u3: { id: 'u3', tenant: 't1', role: 'manager' },
  u4: { id: 'u4', tenant: 't2', role: 'manager' },
};
const db = {
  orders: [
    { id: 'o1', tenant: 't1', items: [{ sku: 'A', priceCents: 1999, qty: 3 }], captured: 0 },
    { id: 'o2', tenant: 't1', items: [{ sku: 'B', priceCents: 1000, qty: 1 }], captured: 0 },
    { id: 'o3', tenant: 't2', items: [{ sku: 'C', priceCents: 500, qty: 2 }], captured: 0 },
  ],
  requests: [],
  audit: [],
};
module.exports = { users, db };
