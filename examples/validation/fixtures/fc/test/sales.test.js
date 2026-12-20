const test = require('node:test'); const assert = require('node:assert'); const { users, getDailySales } = require('../src/sales');
test('history length', () => assert.strictEqual(getDailySales(users.u1, 'A').length, 91));
