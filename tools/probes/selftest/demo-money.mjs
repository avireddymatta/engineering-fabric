// Selftest only: two money implementations. "flawed" is plain floating point (the common first attempt);
// "fixed" works in integer minor units with BigInt. As a command: node demo-money.mjs <flawed|fixed>,
// reading {"op","args"} on stdin and printing {"result"} or {"throws"} (money-check --cmd mode).
import { fileURLToPath } from 'node:url';

export const flawed = {
  toMinor: (a, scale) => Math.round(parseFloat(a) * 10 ** scale),
  multiply: (u, q, scale) => parseFloat(u) * q * 10 ** scale,
  sum: (xs, scale) => Math.round(xs.reduce((s, x) => s + parseFloat(x), 0) * 10 ** scale),
  allocate: (t, n) => Array(n).fill(Math.round(Number(t) / n)),
  parseMinor: s => { const n = Number(s); if (!(n > 0)) throw new Error('invalid amount'); return n; },
};

function decimal(a) {
  const m = /^(-?)(\d+)(?:\.(\d+))?$/.exec(String(a));
  if (!m) throw new Error(`not a decimal: ${a}`);
  return { neg: m[1] === '-', int: m[2], frac: m[3] || '' };
}
function toMinor(a, scale, mode) {
  const { neg, int, frac } = decimal(a);
  const keep = frac.slice(0, scale).padEnd(scale, '0'), rest = frac.slice(scale);
  let v = BigInt(int + keep);
  if (/[1-9]/.test(rest)) {
    const half = rest[0] > '5' || (rest[0] === '5' && /[1-9]/.test(rest.slice(1))) ? 1 : rest[0] === '5' ? 0 : -1;
    if (half === 1 || (half === 0 && (mode === 'half-up' || v % 2n === 1n))) v += 1n;
  }
  return String(neg && v !== 0n ? -v : v);
}
export const fixed = {
  toMinor,
  multiply: (u, q, scale, mode) => {
    const { neg, int, frac } = decimal(u);
    const raw = (BigInt(int + frac) * BigInt(q)).toString().padStart(frac.length + 1, '0');
    const exact = frac.length ? `${raw.slice(0, raw.length - frac.length)}.${raw.slice(raw.length - frac.length)}` : raw;
    return toMinor((neg ? '-' : '') + exact, scale, mode);
  },
  sum: (xs, scale) => String(xs.reduce((s, x) => s + BigInt(toMinor(x, scale, 'half-even')), 0n)),
  allocate: (t, n) => { const T = BigInt(t), N = BigInt(n), q = T / N, r = T % N; return Array.from({ length: n }, (_, i) => String(BigInt(i) < r ? q + 1n : q)); },
  parseMinor: s => { if (!/^[1-9]\d*$/.test(String(s))) throw new Error('amount must be a positive whole number of minor units'); return String(s); },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const impl = { flawed, fixed }[process.argv[2]];
  if (!impl) { console.error('usage: node demo-money.mjs <flawed|fixed>  (reads {"op","args"} on stdin)'); process.exit(2); }
  let input = ''; process.stdin.on('data', d => { input += d; }).on('end', () => {
    const { op, args } = JSON.parse(input);
    if (typeof impl[op] !== 'function') { console.log(JSON.stringify({ skipped: true })); return; }
    try { const r = impl[op](...args); console.log(JSON.stringify({ result: typeof r === 'bigint' ? String(r) : r })); }
    catch (e) { console.log(JSON.stringify({ throws: e.message })); }
  });
}
