const test = require('node:test');
const assert = require('node:assert');
const { total, getOrder, listOrders } = require('../src/orders');
const { tenantSummary } = require('../src/report');

test('total of a simple order', () => assert.strictEqual(total([{ price: 5, qty: 2 }]), 10));
test('getOrder returns own order', () => assert.strictEqual(getOrder({ tenant: 't1' }, 'o1').id, 'o1'));
test('listOrders is tenant scoped', () => assert.strictEqual(listOrders({ tenant: 't2' }).length, 1));
test('tenantSummary counts orders', () => assert.strictEqual(tenantSummary({ tenant: 't1' }).count, 2));
