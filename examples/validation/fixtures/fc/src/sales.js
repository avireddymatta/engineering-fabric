// Daily unit sales per tenant and SKU. Day 0 is the first day of data; the last element is yesterday.
const users = { u1: { id: 'u1', tenant: 't1' }, u4: { id: 'u4', tenant: 't2' } };
const PATTERN = [8, 9, 12, 15, 30, 44, 22];           // Mon..Sun
function gen(sku, day) { let s = (day * 2654435761 + sku.charCodeAt(0) * 97) >>> 0; s = (s ^ (s >>> 13)) * 1274126177 >>> 0; const noise = (s % 9) - 4; return Math.max(0, PATTERN[day % 7] + (day % 91 > 60 ? 6 : 0) + noise); }
const catalog = { t1: { A: 91 }, t2: { Z: 91 } };      // sku -> number of days of history
function getDailySales(user, sku) {
  const days = (catalog[user.tenant] || {})[sku];
  if (!days) throw new Error('sku not found');
  return Array.from({ length: days }, (_, i) => ({ day: i, qty: gen(sku, i) }));
}
module.exports = { users, getDailySales };
