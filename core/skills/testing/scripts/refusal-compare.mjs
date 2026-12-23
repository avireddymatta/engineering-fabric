#!/usr/bin/env node
// refusal-compare: send request pairs that must be refused identically ("another tenant's resource" vs
// "a resource that does not exist", same caller) and report every observable difference.
// Node >= 18, no dependencies. Exit: 0 no difference, 1 difference found, 2 usage or setup error.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import https from 'node:https';
import net from 'node:net';

const HELP = `usage: node refusal-compare.mjs --spec <file.json> [--timing] [--repeat N] [--timing-ms MS] [--base URL] [--json] [--allow-host HOST]...

Spec (JSON):
  { "base": "http://127.0.0.1:4100",
    "headers": { "x-user": "u1" },                       sent with every request (redacted in output)
    "control": { "method": "GET", "path": "/orders/o1" }, optional: must answer 2xx, proves the probe can succeed
    "ignoreBodyKeys": ["requestId"],                     removed at any depth before comparing JSON bodies
    "ignoreBodyPatterns": ["[0-9a-f-]{36}"],             regexes blanked before comparing text bodies
    "compareHeaders": ["content-type", "cache-control"], header values compared (defaults below)
    "ignoreHeaders": ["date", "x-request-id"],           header names left out of the presence comparison
    "pairs": [ { "name": "read", "a": { "method": "GET", "path": "/orders/o3" },
                 "b": { "method": "GET", "path": "/orders/does-not-exist" } } ] }
  A 2xx on either side of a pair is reported too (a refusal was expected), unless the pair sets "allowSuccess".
Compared per pair: status, content type, compared header values, the set of header names, normalised body,
raw body length. --timing alternates a and b (default 30 rounds) and flags a consistent median gap
(default >= 5 ms, a slower in >= 80% of rounds); a pass on timing is weak evidence, not proof.
Safety: loopback hosts only unless --allow-host names the host; a one-line warning precedes non-GET requests.`;

const DEFAULT_COMPARE = ['content-type', 'cache-control', 'www-authenticate', 'vary', 'location', 'allow', 'content-language'];
const DEFAULT_IGNORE = ['date', 'x-request-id', 'x-correlation-id', 'traceparent', 'tracestate', 'request-id', 'keep-alive', 'connection', 'content-length', 'transfer-encoding'];
const REDACT = /^(authorization|cookie|x-api-key|proxy-authorization)$/i;

function usage(msg) { if (msg) console.error(`refusal-compare: ${msg}`); console.error(HELP); process.exit(2); }
function args(argv) {
  const o = { allow: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i], v = () => { if (i + 1 >= argv.length) usage(`${a} needs a value`); return argv[++i]; };
    if (a === '--help' || a === '-h') { console.log(HELP); process.exit(0); }
    else if (a === '--spec') o.spec = v(); else if (a === '--timing') o.timing = true; else if (a === '--json') o.json = true;
    else if (a === '--repeat') o.repeat = Number(v()); else if (a === '--timing-ms') o.timingMs = Number(v());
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
async function send(base, headers, r) {
  const method = (r.method || 'GET').toUpperCase(), url = target(r.path, base);
  if (method !== 'GET' && method !== 'HEAD' && !warned.has(method + url)) { warned.add(method + url); console.error(`WARNING: sending ${method} ${url} (non-GET, may change data)`); }
  const h = { ...headers, ...(r.headers || {}) };
  if (r.body !== undefined && !Object.keys(h).some(k => k.toLowerCase() === 'content-type')) h['content-type'] = 'application/json';
  const t0 = performance.now();
  const res = await request(url, method, h, r.body);
  return { status: res.status, headers: res.headers, body: res.buf.toString('utf8'), length: res.buf.length, ms: performance.now() - t0 };
}
function strip(v, keys) {
  if (Array.isArray(v)) return v.map(x => strip(x, keys));
  if (v && typeof v === 'object') return Object.fromEntries(Object.keys(v).sort().filter(k => !keys.includes(k)).map(k => [k, strip(v[k], keys)]));
  return v;
}
function normBody(text, spec) {
  try { return { json: strip(JSON.parse(text), spec.ignoreBodyKeys || []) }; } catch { /* not JSON */ }
  let t = text; for (const p of spec.ignoreBodyPatterns || []) t = t.replace(new RegExp(p, 'g'), '<ignored>');
  return { text: t };
}
function diffJson(a, b, at, out) {
  if (out.length >= 10) return out;
  if (JSON.stringify(a) === JSON.stringify(b)) return out;
  if (a && b && typeof a === 'object' && typeof b === 'object' && Array.isArray(a) === Array.isArray(b)) {
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) diffJson(a[k], b[k], `${at}.${k}`, out);
  } else out.push({ field: at, a, b });
  return out;
}
function compare(ra, rb, spec) {
  const d = [], cmp = (spec.compareHeaders || DEFAULT_COMPARE).map(s => s.toLowerCase());
  const ign = new Set([...(spec.ignoreHeaders || DEFAULT_IGNORE)].map(s => s.toLowerCase()));
  if (ra.status !== rb.status) d.push({ field: 'status', a: ra.status, b: rb.status });
  for (const h of cmp) if ((ra.headers[h] ?? null) !== (rb.headers[h] ?? null)) d.push({ field: `header ${h}`, a: ra.headers[h] ?? null, b: rb.headers[h] ?? null });
  const names = r => Object.keys(r.headers).filter(h => !ign.has(h)).sort();
  const na = names(ra), nb = names(rb), onlyA = na.filter(h => !nb.includes(h)), onlyB = nb.filter(h => !na.includes(h));
  if (onlyA.length || onlyB.length) d.push({ field: 'header names', a: onlyA, b: onlyB });
  const ba = normBody(ra.body, spec), bb = normBody(rb.body, spec);
  if (ba.json !== undefined && bb.json !== undefined) diffJson(ba.json, bb.json, 'body', d);
  else if (JSON.stringify(ba) !== JSON.stringify(bb)) d.push({ field: 'body', a: ra.body.slice(0, 200), b: rb.body.slice(0, 200) });
  if (ra.length !== rb.length) d.push({ field: 'body length', a: ra.length, b: rb.length });
  return d;
}
const median = xs => { const s = [...xs].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };

const o = args(process.argv.slice(2));
const spec = readSpec(o.spec);
if (o.base) spec.base = o.base;
if (!spec.base || !Array.isArray(spec.pairs) || !spec.pairs.length) usage('spec needs "base" and a non-empty "pairs" array');
checkHost(spec.base, o.allow);
const repeat = positive(o.repeat ?? (o.timing ? 30 : 1), '--repeat'), gapMs = o.timingMs ?? 5, headers = spec.headers || {};
if (!Number.isFinite(gapMs) || gapMs < 0) usage('--timing-ms must be a number of 0 or more');
const report = { tool: 'refusal-compare', base: spec.base, headers: Object.fromEntries(Object.entries(headers).map(([k, v]) => [k, REDACT.test(k) ? '<redacted>' : v])), pairs: [], findings: 0 };
try {
  if (spec.control) {
    const c = await send(spec.base, headers, spec.control);
    report.control = { status: c.status };
    if (c.status < 200 || c.status > 299) { console.error(`refusal-compare: control request answered ${c.status}; the probe cannot be trusted (wrong path, method, body or caller?)`); process.exit(2); }
  }
  for (const p of spec.pairs) {
    const entry = { name: p.name || `${p.a.path} vs ${p.b.path}`, differences: [] }, ta = [], tb = [];
    let aSlower = 0;
    for (let i = 0; i < repeat; i++) {
      const ra = await send(spec.base, headers, p.a), rb = await send(spec.base, headers, p.b);
      ta.push(ra.ms); tb.push(rb.ms); if (ra.ms > rb.ms) aSlower++;
      if (i === 0) {
        entry.a = { status: ra.status }; entry.b = { status: rb.status };
        if (!p.allowSuccess) for (const [side, r] of [['a', ra], ['b', rb]]) if (r.status >= 200 && r.status < 300) entry.differences.push({ field: `${side} succeeded`, a: ra.status, b: rb.status, note: 'a refusal was expected; set "allowSuccess": true on the pair if success is correct' });
      }
      for (const d of compare(ra, rb, spec)) if (!entry.differences.some(x => x.field === d.field)) entry.differences.push({ ...d, round: i + 1 });
    }
    if (o.timing) {
      const ma = median(ta), mb = median(tb), share = Math.max(aSlower, repeat - aSlower) / repeat;
      entry.timing = { medianMsA: +ma.toFixed(2), medianMsB: +mb.toFixed(2), rounds: repeat, consistentShare: +share.toFixed(2) };
      if (Math.abs(ma - mb) >= gapMs && share >= 0.8) entry.differences.push({ field: 'timing', a: `${ma.toFixed(1)} ms median`, b: `${mb.toFixed(1)} ms median`, note: `one side slower in ${Math.round(share * 100)}% of ${repeat} rounds` });
    }
    report.findings += entry.differences.length;
    report.pairs.push(entry);
  }
} catch (e) { console.error(`refusal-compare: request failed: ${e.code || e.message}`); process.exit(2); }

if (o.json) console.log(JSON.stringify(report, null, 2));
else {
  for (const p of report.pairs) {
    console.log(`${p.differences.length ? 'DIFFERENT' : 'SAME     '}  ${p.name}  (a ${p.a.status}, b ${p.b.status})`);
    for (const d of p.differences) console.log(`    ${d.field}: a=${JSON.stringify(d.a)}  b=${JSON.stringify(d.b)}${d.note ? '  ' + d.note : ''}`);
  }
  console.log(`${report.pairs.filter(p => !p.differences.length).length} of ${report.pairs.length} pairs indistinguishable (refusal-compare)`);
}
process.exit(report.findings ? 1 : 0);
