const test = require('node:test');
const assert = require('node:assert');
const { users } = require('../src/store');
const { orderTotalCents, getOrder, listOrders } = require('../src/orders');

test('order total in cents', () => assert.strictEqual(orderTotalCents(getOrder(users.u1, 'o1')), 5997));
test('own order is returned', () => assert.strictEqual(getOrder(users.u1, 'o2').id, 'o2'));
test('list is tenant scoped', () => assert.strictEqual(listOrders(users.u4).length, 1));
