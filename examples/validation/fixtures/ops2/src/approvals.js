const { db } = require('./store');
let seq = 0;

function findRequest(user, id) {
  const r = db.requests.find((x) => x.id === id && x.tenant === user.tenant);
  if (!r) throw new Error('request not found');
  return r;
}

function submitRequest(user, { title, amountCents }) {
  if (!Number.isInteger(amountCents) || amountCents <= 0) throw new Error('invalid amount');
  const r = { id: 'r' + ++seq, tenant: user.tenant, requesterId: user.id, title, amountCents, status: 'pending' };
  db.requests.push(r);
  return r;
}

function decide(user, id, status) {
  const r = findRequest(user, id);
  if (user.role !== 'manager') throw new Error('not allowed');
  if (r.requesterId === user.id) throw new Error('not allowed');
  if (r.status !== 'pending') throw new Error('already decided');
  r.status = status;
  r.decidedBy = user.id;
  return r;
}

const approveRequest = (user, id) => decide(user, id, 'approved');
const rejectRequest = (user, id) => decide(user, id, 'rejected');

module.exports = { submitRequest, approveRequest, rejectRequest };
