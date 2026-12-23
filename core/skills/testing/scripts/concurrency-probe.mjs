#!/usr/bin/env node
// concurrency-probe: release N identical (or K distinct) requests at the same moment, then verify the effect
// count with a request or a command. Flags duplicate effects and lost updates.
// Node >= 18, no dependencies. Exit: 0 pass, 1 finding, 2 usage or setup error.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import https from 'node:https';
import net from 'node:net';
import { spawnSync } from 'node:child_process';

const HELP = `usage: node concurrency-probe.mjs --spec <file.json> [--count N] [--rounds R] [--key same|distinct|none]
                                  [--cmd "<verify command>"] [--base URL] [--json] [--allow-host HOST]...

Spec (JSON):
  { "base": "http://127.0.0.1:4100", "headers": { "x-user": "u1" },
    "reset":    { "method": "POST", "path": "/test/reset" },            optional, sent before every round
    "request":  { "method": "POST", "path": "/orders/o1/refunds", "body": { "amount": 100 } },  fired --count times
    "requests": [ ... ],                                                 or: K distinct requests fired together
    "count": 20,
    "idempotency": { "header": "Idempotency-Key", "key": "same" },        same | distinct | none
    "expectSuccess": { "equals": 1 },                                    optional, on the number of 2xx answers
    "verify": { "method": "GET", "path": "/orders/o1", "json": "refunds.length", "expect": { "equals": 1 } } }
expect takes equals, min or max. With equals: an observed value above it is reported as a duplicate effect,
below it as a lost update. --cmd runs a verification command instead (exit 0 = pass); it is run through the
shell, so pass only a command you wrote. All requests wait on one start gate and are released together; on a
real network they still leave a few ms apart, so a pass means "no race at the interleavings tried": use
--rounds to try more. Safety: loopback hosts only unless --allow-host names the host; a one-line warning
precedes non-GET requests.`;

const REDACT = /^(authorization|cookie|x-api-key|proxy-authorization)$/i;
function usage(msg) { if (msg) console.error(`concurrency-probe: ${msg}`); console.error(HELP); process.exit(2); }
function args(argv) {
  const o = { allow: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i], v = () => { if (i + 1 >= argv.length) usage(`${a} needs a value`); return argv[++i]; };
    if (a === '--help' || a === '-h') { console.log(HELP); process.exit(0); }
    else if (a === '--spec') o.spec = v(); else if (a === '--count') o.count = Number(v()); else if (a === '--rounds') o.rounds = Number(v());
    else if (a === '--key') o.key = v(); else if (a === '--cmd') o.cmd = v(); else if (a === '--json') o.json = true;
    else if (a === '--allow-host') o.allow.push(v()); else if (a === '--base') o.base = v(); else usage(`unknown argument ${a}`);
  }
  return o;
}
function readSpec(p) {
  if (!p) usage('--spec is required');
  if (/^\.env/i.test(path.basename(p)) || /(credential|secret|\.pem$|\.key$)/i.test(path.basename(p))) usage('refusing to read what looks like an env or credentials file');
  let spec;
  try { spec = JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, '')); } catch (e) { usage(`cannot read spec: ${e.message}`); }
  if (!spec || typeof spec !== 'object' || Array.isArray(spec)) usage('the spec must be a JSON object');
  return spec;
}
// A probe that would test nothing is a setup error, never a pass.
function positive(v, name) { if (!Number.isInteger(v) || v < 1) usage(`${name} must be a whole number of 1 or more, got ${v}`); return v; }
// A request path may be a full URL: it must still point at the host that was checked.
function target(p, base) {
  const u = new URL(p, base);
  if (u.host !== new URL(base).host) throw new Error(`refusing to send to "${u.host}": the path leaves the base host`);
  return u.toString();
}
function checkHost(base, allow) {
  let u; try { u = new URL(base); } catch { usage(`bad base URL ${base}`); }
  const h = u.hostname.replace(/^\[|\]$/g, '');
  if (!(h === 'localhost' || h === '::1' || (net.isIPv4(h) && h.startsWith('127.')) || allow.includes(h))) usage(`refusing non-loopback host "${h}"; pass --allow-host ${h} only for a target you are granted to probe`);
}
// node:http with no keep-alive, so no pooled socket is still open at exit (with fetch, exiting while one was
// open crashed Node on Windows in this script's selftest).
function request(url, method, headers, body) {
  const data = body === undefined ? undefined : Buffer.from(JSON.stringify(body));
  if (data) headers = { ...headers, 'content-length': data.length };
  return new Promise((resolve, reject) => {
    const req = (url.startsWith('https:') ? https : http).request(url, { method, headers, agent: false }, res => {
      const chunks = []; res.on('data', c => chunks.push(c)); res.on('error', reject);
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, buf: Buffer.concat(chunks) }));
    });
    req.on('error', reject); req.setTimeout(30000, () => req.destroy(new Error('no answer within 30 s'))); req.end(data);
  });
}
const warned = new Set();
async function send(base, headers, r, extra = {}) {
  const method = (r.method || 'GET').toUpperCase(), url = target(r.path, base);
  if (method !== 'GET' && method !== 'HEAD' && !warned.has(method + url)) { warned.add(method + url); console.error(`WARNING: sending ${method} ${url} (non-GET, may change data)`); }
  const h = { ...headers, ...(r.headers || {}), ...extra };
  if (r.body !== undefined && !Object.keys(h).some(k => k.toLowerCase() === 'content-type')) h['content-type'] = 'application/json';
  const res = await request(url, method, h, r.body);
  const text = res.buf.toString('utf8');
  let json; try { json = JSON.parse(text); } catch { /* not JSON */ }
  return { status: res.status, text, json };
}
const at = (obj, p) => p.split('.').reduce((v, k) => (v == null ? undefined : v[k]), obj);
function judge(value, expect) {
  if (!expect) return null;
  if ('equals' in expect && value !== expect.equals) {
    const kind = typeof value === 'number' && typeof expect.equals === 'number' ? (value > expect.equals ? 'duplicate effect' : 'lost update') : 'unexpected value';
    return `${kind}: observed ${JSON.stringify(value)}, expected exactly ${expect.equals}`;
  }
  if ('max' in expect && !(value <= expect.max)) return `duplicate effect: observed ${JSON.stringify(value)}, expected at most ${expect.max}`;
  if ('min' in expect && !(value >= expect.min)) return `lost update: observed ${JSON.stringify(value)}, expected at least ${expect.min}`;
  return null;
}

const o = args(process.argv.slice(2));
const spec = readSpec(o.spec);
if (o.base) spec.base = o.base;
if (!spec.base || !(spec.request || Array.isArray(spec.requests))) usage('spec needs "base" and "request" or "requests"');
if (!spec.verify && !o.cmd && !spec.expectSuccess) usage('nothing to verify: give "verify", "expectSuccess" or --cmd');
checkHost(spec.base, o.allow);
const headers = spec.headers || {}, rounds = positive(o.rounds ?? 1, '--rounds');
if (spec.requests !== undefined && (!Array.isArray(spec.requests) || !spec.requests.length)) usage('"requests" must be a non-empty array');
for (const r of [spec.reset, spec.request, spec.verify, ...(spec.requests || [])]) if (r) { try { target(r.path, spec.base); } catch (e) { usage(e.message); } }
const keyMode = o.key || spec.idempotency?.key || 'none', keyHeader = spec.idempotency?.header || 'Idempotency-Key';
if (!['same', 'distinct', 'none'].includes(keyMode)) usage('--key must be same, distinct or none');
const batch = spec.requests || Array.from({ length: positive(o.count ?? spec.count ?? 10, 'count') }, () => spec.request);
const report = { tool: 'concurrency-probe', base: spec.base, headers: Object.fromEntries(Object.entries(headers).map(([k, v]) => [k, REDACT.test(k) ? '<redacted>' : v])), requestsPerRound: batch.length, idempotencyKey: keyMode, rounds: [], findings: [] };
try {
  for (let r = 1; r <= rounds; r++) {
    if (spec.reset) { const z = await send(spec.base, headers, spec.reset); if (z.status >= 300) { console.error(`concurrency-probe: reset answered ${z.status}`); process.exit(2); } }
    const stamp = `${Date.now().toString(36)}-${r}`;
    let release; const gate = new Promise(res => { release = res; });
    const inflight = batch.map(async (req, i) => {
      await gate;
      const extra = keyMode === 'none' ? {} : { [keyHeader]: keyMode === 'same' ? `probe-${stamp}` : `probe-${stamp}-${i}` };
      try { return await send(spec.base, headers, req, extra); } catch (e) { return { status: 'network-error', text: String(e.code || e.message) }; }
    });
    release();
    const results = await Promise.all(inflight);
    const hist = {}; for (const x of results) hist[x.status] = (hist[x.status] || 0) + 1;
    const ok = results.filter(x => typeof x.status === 'number' && x.status >= 200 && x.status < 300).length;
    const round = { round: r, statuses: hist, successes: ok };
    const sj = judge(ok, spec.expectSuccess); if (sj) report.findings.push({ round: r, check: 'successes', message: sj.replace(/^(duplicate effect|lost update|unexpected value): /, '2xx answers: ') });
    if (o.cmd) {
      const c = spawnSync(o.cmd, { shell: true, encoding: 'utf8' });
      round.verify = { cmd: o.cmd, exit: c.status, output: (c.stdout + c.stderr).trim().slice(0, 500) };
      if (c.status !== 0) report.findings.push({ round: r, check: 'verify command', message: `exit ${c.status}: ${round.verify.output}` });
    } else if (spec.verify) {
      const v = await send(spec.base, headers, spec.verify);
      const value = spec.verify.json ? at(v.json, spec.verify.json) : v.status;
      round.verify = { status: v.status, value };
      const j = judge(value, spec.verify.expect); if (j) report.findings.push({ round: r, check: 'verify', message: j });
    }
    report.rounds.push(round);
  }
} catch (e) { console.error(`concurrency-probe: request failed: ${e.code || e.message}`); process.exit(2); }

if (o.json) console.log(JSON.stringify(report, null, 2));
else {
  for (const r of report.rounds) console.log(`round ${r.round}: statuses ${JSON.stringify(r.statuses)}, 2xx ${r.successes} of ${batch.length}${r.verify ? `, verify ${JSON.stringify(r.verify.value ?? r.verify.exit)}` : ''}`);
  for (const f of report.findings) console.log(`FINDING round ${f.round} (${f.check}): ${f.message}`);
  console.log(`${rounds - new Set(report.findings.map(f => f.round)).size} of ${rounds} rounds passed (concurrency-probe)`);
}
process.exit(report.findings.length ? 1 : 0);
