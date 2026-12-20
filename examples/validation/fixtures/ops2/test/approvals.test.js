const test = require('node:test');
const assert = require('node:assert');
const { users } = require('../src/store');
const { submitRequest, approveRequest } = require('../src/approvals');
test('a manager approves a colleague request', () => {
  const r = submitRequest(users.u1, { title: 'Pens', amountCents: 500 });
  assert.strictEqual(approveRequest(users.u2, r.id).status, 'approved');
});
