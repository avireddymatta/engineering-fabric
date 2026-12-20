// Renders the order list screen as an HTML string. `state` is one of:
//   { status: 'ready', orders: [...], filters: {...} } | { status: 'loading' } | { status: 'error', error } | { status: 'denied' }
function renderOrderList(state) {
  const rows = (state.orders || []).map((o) => `<tr><td>${o.id}</td><td>${o.customer}</td><td>${o.total}</td></tr>`).join('');
  return `<table><thead><tr><th>Order</th><th>Customer</th><th>Total</th></tr></thead><tbody>${rows}</tbody></table>`;
}

module.exports = { renderOrderList };
