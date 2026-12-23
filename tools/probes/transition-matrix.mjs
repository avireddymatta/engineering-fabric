#!/usr/bin/env node
// transition-matrix: try EVERY from x to (x role) transition against a resettable fixture and report each
// accepted-but-forbidden, refused-but-allowed, and status-versus-state mismatch.
// Node >= 18, no dependencies. Exit: 0 matrix matches, 1 finding, 2 usage or setup error.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import https from 'node:https';
import net from 'node:net';
import { spawnSync } from 'node:child_process';

const HELP = `usage: node transition-matrix.mjs --spec <file.json> [--base URL] [--json] [--allow-host HOST]...
       node transition-matrix.mjs --spec <file.json> --cmd "<command with {from} {to} {role}>" [--json]

Spec (JSON):
  { "states": ["draft", "submitted", "approved"],
    "roles": { "author": { "user": "a1" }, "approver": { "user": "p1" } },   optional; values become {placeholders}
    "allowed": [ { "from": "draft", "to": "submitted", "roles": ["author"] } ],  roles omitted = every role
    "base": "http://127.0.0.1:4100", "headers": {},                        HTTP mode only
    "setup":   { "method": "POST", "path": "/test/docs", "body": { "state": "{from}" }, "capture": { "id": "id" } },
    "attempt": { "method": "POST", "path": "/docs/{id}/transition", "headers": { "x-user": "{user}" }, "body": { "to": "{to}" } },
    "check":   { "method": "GET", "path": "/docs/{id}", "headers": { "x-user": "{user}" }, "statePath": "state" } }
setup must create a fresh record in state {from} for every cell (a test-only fixture route or a seeded copy);
capture copies response JSON fields into placeholders. A 2xx attempt counts as accepted. check (optional,
recommended) reads the state back: a 2xx that left the state unchanged, or a refusal that changed it, is a
mismatch. Self-transitions (from = to) are tried too: they catch double approval.
--cmd mode runs the command once per cell (through the shell): exit 0 = accepted, 1 = refused, other = error;
it must set up its own fixture. State and role names must match [A-Za-z0-9_.-].
Safety: loopback hosts only unless --allow-host names the host; a one-line warning precedes non-GET requests.`;

function usage(msg) { if (msg) console.error(`transition-matrix: ${msg}`); console.error(HELP); process.exit(2); }
function args(argv) {
  const o = { allow: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i], v = () => { if (i + 1 >= argv.length) usage(`${a} needs a value`); return argv[++i]; };
    if (a === '--help' || a === '-h') { console.log(HELP); process.exit(0); }
    else if (a === '--spec') o.spec = v(); else if (a === '--cmd') o.cmd = v(); else if (a === '--json') o.json = true;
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
const fill = (v, vars) => typeof v === 'string' ? v.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m))
  : Array.isArray(v) ? v.map(x => fill(x, vars)) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fill(x, vars)])) : v;
const at = (obj, p) => p.split('.').reduce((v, k) => (v == null ? undefined : v[k]), obj);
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
  const key = method + new URL(r.path, base).pathname.replace(/[^/]+$/, '*');
  if (method !== 'GET' && method !== 'HEAD' && !warned.has(key)) { warned.add(key); console.error(`WARNING: sending ${method} ${url} (non-GET, may change data; further similar requests not announced)`); }
  const h = { ...headers, ...(r.headers || {}) };
  if (r.body !== undefined) h['content-type'] = 'application/json';
  const res = await request(url, method, h, r.body);
  const text = res.buf.toString('utf8'); let json; try { json = JSON.parse(text); } catch { /* not JSON */ }
  return { status: res.status, json };
}

const o = args(process.argv.slice(2));
const spec = readSpec(o.spec);
if (o.base) spec.base = o.base;
if (!Array.isArray(spec.states) || spec.states.length < 2) usage('spec needs "states" (at least two)');
const roles = spec.roles || { any: {} }, names = [...spec.states, ...Object.keys(roles)];
if (typeof roles !== 'object' || Array.isArray(roles) || !Object.keys(roles).length) usage('"roles" must name at least one role (or leave it out)');
if (names.some(n => !/^[\w.-]+$/.test(n))) usage('state and role names must match [A-Za-z0-9_.-]');
if (!o.cmd) { if (!spec.base || !spec.setup || !spec.attempt) usage('HTTP mode needs "base", "setup" and "attempt" (or use --cmd)'); checkHost(spec.base, o.allow); }
const allowed = (from, to, role) => (spec.allowed || []).some(e => e.from === from && e.to === to && (!e.roles || e.roles.includes(role)));

const cells = [], findings = [];
try {
  for (const role of Object.keys(roles)) for (const from of spec.states) for (const to of spec.states) {
    const vars = { ...roles[role], role, from, to }, expect = allowed(from, to, role);
    let accepted, after, note;
    if (o.cmd) {
      const c = spawnSync(fill(o.cmd, vars), { shell: true, encoding: 'utf8' });
      if (c.status !== 0 && c.status !== 1) { console.error(`transition-matrix: command exited ${c.status} for ${role} ${from}->${to}: ${(c.stderr || '').trim()}`); process.exit(2); }
      accepted = c.status === 0;
    } else {
      const s = await send(spec.base, spec.headers || {}, fill(spec.setup, vars));
      if (s.status < 200 || s.status > 299) { console.error(`transition-matrix: setup answered ${s.status} for state ${from}`); process.exit(2); }
      for (const [k, p] of Object.entries(spec.setup.capture || {})) vars[k] = at(s.json, p);
      const a = await send(spec.base, spec.headers || {}, fill(spec.attempt, vars));
      accepted = a.status >= 200 && a.status < 300; note = a.status;
      if (spec.check) {
        const c = await send(spec.base, spec.headers || {}, fill(spec.check, vars));
        after = at(c.json, spec.check.statePath || 'state');
      }
    }
    const kinds = [];
    if (accepted && !expect) kinds.push('accepted-but-forbidden');
    if (!accepted && expect) kinds.push('refused-but-allowed');
    if (after !== undefined && accepted && from !== to && after !== to) kinds.push('accepted-but-state-unchanged');
    if (after !== undefined && !accepted && after !== from) kinds.push('refused-but-state-changed');
    const cell = { role, from, to, expected: expect ? 'allowed' : 'forbidden', accepted, status: note, stateAfter: after, finding: kinds.join(' + ') || null };
    cells.push(cell); if (kinds.length) findings.push(cell);
  }
} catch (e) { console.error(`transition-matrix: request failed: ${e.code || e.message}`); process.exit(2); }

if (o.json) console.log(JSON.stringify({ tool: 'transition-matrix', cells: cells.length, findings }, null, 2));
else {
  const mark = c => (!c.finding ? (c.accepted ? 'a' : '.') : /state/.test(c.finding) ? 'M' : c.accepted ? 'X' : 'R');
  const w = Math.max(...spec.states.map(s => s.length));
  for (const role of Object.keys(roles)) {
    console.log(`\nrole ${role} (rows from, columns to)`);
    console.log(' '.repeat(w + 2) + spec.states.map((s, i) => String(i + 1)).join(' '));
    for (const from of spec.states) console.log(from.padEnd(w + 2) + spec.states.map(to => mark(cells.find(c => c.role === role && c.from === from && c.to === to))).join(' '));
  }
  console.log(`\ncolumns: ${spec.states.map((s, i) => `${i + 1}=${s}`).join(' ')}`);
  console.log('legend: a accepted as expected, . refused as expected, X accepted but forbidden, R refused but allowed, M status and state disagree');
  for (const f of findings) console.log(`FINDING ${f.finding}: role ${f.role}, ${f.from} -> ${f.to} (status ${f.status ?? '-'}${f.stateAfter !== undefined ? `, state after ${f.stateAfter}` : ''})`);
  console.log(`${cells.length - findings.length} of ${cells.length} cells as specified (transition-matrix)`);
}
process.exit(findings.length ? 1 : 0);
