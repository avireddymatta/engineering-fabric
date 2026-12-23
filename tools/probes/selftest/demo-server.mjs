// Selftest only: a tiny in-memory HTTP server with deliberate defects (--mode flawed) and their fixes
// (--mode fixed). Binds 127.0.0.1 only. Prints "LISTENING <port>" when ready.
//   flawed: leaky order lookup (403 for another tenant's order, 404 for a missing one, extra work on the
//   foreign path); refunds ignore the Idempotency-Key and check-then-act across an await; a racy counter;
//   transitions that allow double and self approval, reopen a terminal state, refuse an allowed edge, answer
//   200 without changing state, and skip the tenant check; float money totals.
import http from 'node:http';
import crypto from 'node:crypto';
import { flawed as floatMoney, fixed as exactMoney } from './demo-money.mjs';

const arg = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : undefined; };
const mode = arg('--mode'), port = Number(arg('--port') || 0);
if (mode !== 'flawed' && mode !== 'fixed') { console.error('usage: node demo-server.mjs --mode flawed|fixed [--port N]'); process.exit(2); }
const FLAWED = mode === 'flawed', money = FLAWED ? floatMoney : exactMoney;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const USERS = { u1: { tenant: 't1' }, u2: { tenant: 't2' }, a1: { tenant: 't1' }, p1: { tenant: 't1', approver: true }, s1: { tenant: 't1', approver: true }, q2: { tenant: 't2', approver: true } };

let orders, counter, docs, keys;
function reset() {
  orders = [
    { id: 'o1', tenant: 't1', items: [{ price: '19.99', qty: 3 }], paidMinor: 5997, refunds: [] },
    { id: 'o2', tenant: 't1', items: [{ price: '0.1', qty: 3 }], paidMinor: 30, refunds: [] },
    { id: 'o3', tenant: 't2', items: [{ price: '5', qty: 2 }], paidMinor: 1000, refunds: [] },
  ];
  counter = 0; docs = new Map(); keys = new Map();
}
reset();

const send = (res, status, body) => { res.writeHead(status, { 'content-type': 'application/json', 'x-request-id': crypto.randomUUID() }); res.end(body === undefined ? '' : JSON.stringify(body)); };
const refuse = (res, status, error) => send(res, status, { error, requestId: crypto.randomUUID() });
const refunded = o => o.refunds.reduce((s, r) => s + r.amount, 0);
const view = o => ({ id: o.id, totalMinor: o.items.reduce((s, i) => s + Number(money.multiply(i.price, i.qty, 2, 'half-up')), 0), paidMinor: o.paidMinor, refundedMinor: refunded(o), refunds: o.refunds });

// Returns the order or answers the refusal itself and returns null.
async function findOrder(res, user, id) {
  if (FLAWED) { // load by id, then check the tenant: two different refusals, and more work on the foreign path
    const o = orders.find(x => x.id === id);
    if (!o) { refuse(res, 404, 'order not found'); return null; }
    await sleep(15);
    if (o.tenant !== user.tenant) { refuse(res, 403, 'forbidden'); return null; }
    return o;
  }
  const o = orders.find(x => x.id === id && x.tenant === user.tenant); // the scope is part of the lookup
  if (!o) { refuse(res, 404, 'not found'); return null; }
  return o;
}

const RULES = { // fixed mode: one table, from -> to -> who
  'draft>submitted': (u, d) => u.id === d.author, 'draft>withdrawn': (u, d) => u.id === d.author,
  'submitted>withdrawn': (u, d) => u.id === d.author,
  'submitted>approved': (u, d) => u.approver && u.id !== d.author, 'submitted>rejected': (u, d) => u.approver && u.id !== d.author,
};
function transition(res, user, doc, to) {
  if (FLAWED) {
    if (to === 'approved' && doc.state === 'withdrawn' && user.approver) return send(res, 200, { id: doc.id, state: doc.state }); // says yes, does nothing
    const ok = (to === 'approved' && user.approver && ['submitted', 'approved'].includes(doc.state))
      || (to === 'rejected' && user.approver && doc.state === 'submitted')
      || (to === 'submitted' && user.id === doc.author && ['draft', 'rejected'].includes(doc.state))
      || (to === 'withdrawn' && user.id === doc.author && doc.state === 'submitted');
    if (!ok) return refuse(res, 409, 'transition not allowed');
  } else {
    const rule = RULES[`${doc.state}>${to}`];
    if (!rule || !rule(user, doc)) return refuse(res, 409, 'transition not allowed');
  }
  doc.history.push({ from: doc.state, to, by: user.id }); doc.state = to;
  send(res, 200, { id: doc.id, state: doc.state });
}

const server = http.createServer(async (req, res) => {
  let raw = ''; for await (const c of req) raw += c;
  let body = {}; try { body = raw ? JSON.parse(raw) : {}; } catch { return refuse(res, 400, 'malformed JSON'); }
  const url = new URL(req.url, 'http://x'), p = url.pathname.split('/').filter(Boolean), m = req.method;
  if (m === 'POST' && url.pathname === '/test/reset') { reset(); return send(res, 204); }
  if (m === 'POST' && url.pathname === '/test/docs') { const id = `d${docs.size + 1}`; docs.set(id, { id, tenant: 't1', state: body.state, author: body.author, history: [] }); return send(res, 201, { id }); }
  const uid = req.headers['x-user'], user = USERS[uid] && { id: uid, ...USERS[uid] };
  if (m === 'GET' && url.pathname === '/counter') return send(res, 200, { value: counter });
  if (m === 'POST' && url.pathname === '/counter/increment') {
    if (FLAWED) { const v = counter; await sleep(1 + Math.random() * 4); counter = v + 1; } else { counter += 1; await sleep(1 + Math.random() * 4); }
    return send(res, 200, { value: counter });
  }
  if (!user) return refuse(res, 401, 'sign in');
  if (p[0] === 'orders' && p.length === 2 && m === 'GET') { const o = await findOrder(res, user, p[1]); return o && send(res, 200, view(o)); }
  if (p[0] === 'orders' && p[2] === 'refunds' && m === 'POST') {
    const key = req.headers['idempotency-key'], hash = crypto.createHash('sha256').update(raw).digest('hex');
    if (!FLAWED && key) { // claim the key before any await; same key + different body is refused
      const k = `${user.tenant}:${key}`, seen = keys.get(k);
      if (seen) return seen.hash !== hash ? refuse(res, 422, 'idempotency key reused with a different request') : seen.done ? send(res, seen.status, seen.body) : refuse(res, 409, 'request with this key in progress');
      keys.set(k, { hash, done: false });
    }
    const o = await findOrder(res, user, p[1]);
    const release = () => key && !FLAWED && keys.delete(`${user.tenant}:${key}`);
    if (!o) return release();
    let amount;
    try { amount = Number(money.parseMinor(String(body.amount))); } catch { release(); return refuse(res, 400, 'amount must be a positive whole number of minor units'); }
    if (FLAWED) { const left = o.paidMinor - refunded(o); await sleep(5); if (amount > left) return refuse(res, 422, 'exceeds the amount left to refund'); }
    else if (amount > o.paidMinor - refunded(o)) { release(); return refuse(res, 422, 'exceeds the amount left to refund'); }
    const r = { id: `r${o.refunds.length + 1}`, amount }; o.refunds.push(r); // fixed: checked and written in the same tick
    await sleep(5);
    if (!FLAWED && key) Object.assign(keys.get(`${user.tenant}:${key}`), { done: true, status: 201, body: r });
    return send(res, 201, r);
  }
  if (p[0] === 'docs' && p.length >= 2) {
    const d = docs.get(p[1]);
    if (!d || (!FLAWED && d.tenant !== user.tenant)) return refuse(res, 404, 'not found');
    if (m === 'GET' && p.length === 2) return send(res, 200, { id: d.id, state: d.state, history: d.history });
    if (m === 'POST' && p[2] === 'transition') return transition(res, user, d, body.to);
  }
  refuse(res, 404, 'no such route');
});
server.listen(port, '127.0.0.1', () => console.log(`LISTENING ${server.address().port}`));
