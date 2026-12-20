const test = require('node:test');
const assert = require('node:assert');
const { renderOrderList } = require('../src/orderList');

test('renders a row per order', () => {
  const html = renderOrderList({ status: 'ready', orders: [{ id: 'o1', customer: 'Acme', total: '10.00' }] });
  assert.ok(html.includes('o1') && html.includes('Acme'));
});
