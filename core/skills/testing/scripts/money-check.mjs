#!/usr/bin/env node
// money-check: run literal money vectors (rounding, sums of parts, floating-point traps, amount validation)
// against a function under test, given as a module or a command. Prints pass/fail per vector.
// Node >= 18, no dependencies, no network. Exit: 0 all run vectors pass, 1 a vector fails, 2 usage error.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { pathToFileURL, fileURLToPath } from 'node:url';

const HELP = `usage: node money-check.mjs --module <file.mjs|.js> [--export NAME] [--vectors FILE] [--only OP] [--json]
       node money-check.mjs --cmd "<command>" [--vectors FILE] [--only OP] [--json]
       node money-check.mjs --demo-float      show which vectors a plain floating-point implementation fails

The module exports (or its export NAME is an object with) any of: toMinor, multiply, sum, allocate, parseMinor;
signatures are in money-vectors.json ("ops"). Functions may be async. An op the implementation lacks is
SKIPPED, never passed. --cmd runs the command once per vector through the shell with {"op","args"} as JSON
on stdin; it prints {"result": ...} or {"throws": "message"}. A result must be an exact integer: a string
of digits, a safe integer or a bigint; 30.000000000000004 fails as "not integer minor units".`;

function usage(msg) { if (msg) console.error(`money-check: ${msg}`); console.error(HELP); process.exit(2); }
const o = { };
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
  const a = argv[i], v = () => { if (i + 1 >= argv.length) usage(`${a} needs a value`); return argv[++i]; };
  if (a === '--help' || a === '-h') { console.log(HELP); process.exit(0); }
  else if (a === '--module') o.module = v(); else if (a === '--export') o.exp = v(); else if (a === '--cmd') o.cmd = v();
  else if (a === '--vectors') o.vectors = v(); else if (a === '--only') o.only = v(); else if (a === '--json') o.json = true;
  else if (a === '--demo-float') o.demoFloat = true; else usage(`unknown argument ${a}`);
}
if ([o.module, o.cmd, o.demoFloat].filter(Boolean).length !== 1) usage('give exactly one of --module, --cmd, --demo-float');
for (const p of [o.module, o.vectors]) if (p && (/^\.env/i.test(path.basename(p)) || /(credential|secret)/i.test(path.basename(p)))) usage('refusing to read what looks like an env or credentials file');

// The plain floating-point implementation people write first. Used only by --demo-float.
const FLOAT = {
  toMinor: (a, scale) => Math.round(parseFloat(a) * 10 ** scale),
  multiply: (u, q, scale) => parseFloat(u) * q * 10 ** scale,
  sum: (xs, scale) => Math.round(xs.reduce((s, x) => s + parseFloat(x), 0) * 10 ** scale),
  allocate: (t, n) => Array(n).fill(Math.round(Number(t) / n)),
  parseMinor: s => { const n = Number(s); if (!(n > 0)) throw new Error('invalid amount'); return n; },
};

const vecFile = o.vectors || path.join(path.dirname(fileURLToPath(import.meta.url)), 'money-vectors.json');
let vectors; try { vectors = JSON.parse(fs.readFileSync(vecFile, 'utf8').replace(/^\uFEFF/, '')).vectors; } catch (e) { usage(`cannot read vectors: ${e.message}`); }
if (!Array.isArray(vectors)) usage('the vectors file needs a "vectors" array');
if (o.only) vectors = vectors.filter(v => v.op === o.only);
if (!vectors.length) usage('no vectors to run');

let impl = null;
if (o.demoFloat) impl = FLOAT;
else if (o.module) {
  let mod; try { mod = await import(pathToFileURL(path.resolve(o.module)).href); } catch (e) { usage(`cannot load module: ${e.message}`); }
  impl = o.exp ? mod[o.exp] : (mod.default && typeof mod.default === 'object' ? mod.default : mod);
  if (!impl) usage(`module has no export ${o.exp}`);
}
async function call(op, args) {
  if (impl) {
    if (typeof impl[op] !== 'function') return { skipped: true };
    try { return { result: await impl[op](...args) }; } catch (e) { return { threw: e.message || String(e) }; }
  }
  const c = spawnSync(o.cmd, { shell: true, input: JSON.stringify({ op, args }), encoding: 'utf8' });
  let out; try { out = JSON.parse(c.stdout); } catch { return { error: `command printed no JSON (exit ${c.status}): ${(c.stdout + c.stderr).trim().slice(0, 200)}` }; }
  if (out.skipped) return { skipped: true };
  return 'throws' in out ? { threw: out.throws } : { result: out.result };
}
const exact = r => (typeof r === 'bigint' ? String(r) : typeof r === 'number' ? (Number.isSafeInteger(r) ? String(r) : null) : typeof r === 'string' && /^-?\d+$/.test(r) ? r.replace(/^(-?)0+(?=\d)/, '$1') : null);

const rows = [];
for (const v of vectors) {
  const got = await call(v.op, v.args);
  let status = 'pass', detail = '';
  if (got.skipped) { status = 'skip'; detail = `no ${v.op}`; }
  else if (got.error) { status = 'fail'; detail = got.error; }
  else if (v.throws) { if (!('threw' in got)) { status = 'fail'; detail = `accepted, returned ${JSON.stringify(String(got.result))}; expected a refusal`; } }
  else if ('threw' in got) { status = 'fail'; detail = `threw "${got.threw}"`; }
  else if (Array.isArray(v.expect)) {
    const parts = Array.isArray(got.result) ? got.result.map(exact) : null;
    if (!parts || parts.includes(null)) { status = 'fail'; detail = `not integer minor units: ${JSON.stringify(got.result)}`; }
    else {
      const total = parts.reduce((s, x) => s + BigInt(x), 0n), want = v.op === 'allocate' ? BigInt(v.args[0]) : null;
      if (want !== null && total !== want) { status = 'fail'; detail = `parts ${JSON.stringify(parts)} sum to ${total}, total is ${want}`; }
      else if (JSON.stringify(parts) !== JSON.stringify(v.expect)) { status = 'fail'; detail = `got ${JSON.stringify(parts)}, expected ${JSON.stringify(v.expect)} (sum is right; the distribution policy differs)`; }
    }
  } else {
    const e = exact(got.result);
    if (e === null) { status = 'fail'; detail = `not integer minor units: ${typeof got.result === 'bigint' ? got.result + 'n' : JSON.stringify(got.result)}`; }
    else if (e !== v.expect) { status = 'fail'; detail = `got ${e}, expected ${v.expect}`; }
  }
  rows.push({ id: v.id, op: v.op, status, detail, trap: status === 'fail' ? v.trap : undefined });
}
const n = s => rows.filter(r => r.status === s).length;
if (o.json) console.log(JSON.stringify({ tool: 'money-check', implementation: o.demoFloat ? 'built-in float demo' : o.module || o.cmd, passed: n('pass'), failed: n('fail'), skipped: n('skip'), total: rows.length, rows }, null, 2));
else {
  for (const r of rows) console.log(`${r.status.toUpperCase().padEnd(4)}  ${r.id}${r.detail ? '  ' + r.detail : ''}${r.trap ? '  [trap: ' + r.trap + ']' : ''}`);
  console.log(`${n('pass')} of ${rows.length} vectors passed, ${n('fail')} failed, ${n('skip')} skipped (money-check${o.demoFloat ? ', built-in float demo' : ''})`);
}
if (!n('fail') && !n('pass')) { console.error('money-check: no vector ran (every op skipped); nothing was tested'); process.exit(2); }
process.exit(n('fail') ? 1 : 0);
