// Stand-in for an external payment gateway. Every call that reaches it is recorded in `charges`.
const charges = [];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function charge(orderId, amountCents) {
  await sleep(5); // the network
  const entry = { id: 'ch_' + (charges.length + 1), orderId, amountCents };
  charges.push(entry);
  return entry;
}

module.exports = { charge, charges };
