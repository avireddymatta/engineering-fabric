#!/usr/bin/env node
// Selftest for the probes in the folder above. Starts demo-server.mjs twice on 127.0.0.1 (flawed and fixed,
// ports chosen by the OS), runs every script against both, and checks that each one FLAGS the flawed
// behaviour (exit 1, with the expected finding) and PASSES the fixed one (exit 0). Stops both servers
// it started. Usage: node run-selftest.mjs [--verbose]. Exit 0 when every case behaves as expected.
import { spawn, spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url)), scripts = path.dirname(here), spec = f => path.join(here, 'specs', f);
const verbose = process.argv.includes('--verbose');

function start(mode) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [path.join(here, 'demo-server.mjs'), '--mode', mode, '--port', '0'], { stdio: ['ignore', 'pipe', 'inherit'] });
    child.stdout.on('data', d => { const m = /LISTENING (\d+)/.exec(String(d)); if (m) resolve({ child, base: `http://127.0.0.1:${m[1]}` }); });
    child.on('exit', c => reject(new Error(`demo server (${mode}) exited ${c}`)));
  });
}
function run(script, args) {
  const r = spawnSync(process.execPath, [path.join(scripts, script), ...args], { encoding: 'utf8', timeout: 120000 });
  let json; try { json = JSON.parse(r.stdout); } catch { /* human output */ }
  return { exit: r.status, json, out: r.stdout, err: r.stderr };
}
const fields = j => (j?.pairs || []).flatMap(p => p.differences.map(d => d.field));

const flawed = await start('flawed'), fixed = await start('fixed');
console.log(`demo servers: flawed ${flawed.base} (pid ${flawed.child.pid}), fixed ${fixed.base} (pid ${fixed.child.pid})`);
const cases = [];
const add = (name, script, args, wantExit, extra) => cases.push({ name, script, args, wantExit, extra });

for (const [label, srv, want] of [['flawed', flawed, 1], ['fixed', fixed, 0]]) {
  const b = ['--base', srv.base, '--json'];
  add(`refusal-compare ${label}: status, body and length per pair`, 'refusal-compare.mjs', ['--spec', spec('refusals.json'), ...b], want,
    want ? j => ['status', 'body.error', 'body length'].every(f => fields(j).includes(f)) && j.pairs.every(p => p.differences.length) : j => j.pairs.length === 3);
  add(`refusal-compare ${label}: timing side channel`, 'refusal-compare.mjs', ['--spec', spec('refusals-timing.json'), '--timing', '--repeat', '20', ...b], want,
    j => fields(j).includes('timing') === Boolean(want));
  add(`concurrency-probe ${label}: 20 refunds, one idempotency key`, 'concurrency-probe.mjs', ['--spec', spec('refund-same-key.json'), '--rounds', '3', ...b], want,
    want ? j => j.findings.some(f => /duplicate effect/.test(f.message)) : null);
  add(`concurrency-probe ${label}: 10 refunds of 4000 against 5997 paid (double spend)`, 'concurrency-probe.mjs', ['--spec', spec('refund-double-spend.json'), '--rounds', '3', ...b], want,
    want ? j => j.findings.some(f => /duplicate effect/.test(f.message)) : null);
  add(`concurrency-probe ${label}: one key, two different bodies`, 'concurrency-probe.mjs', ['--spec', spec('refund-key-different-body.json'), '--rounds', '3', ...b], want,
    want ? j => j.findings.some(f => /duplicate effect/.test(f.message)) : null);
  add(`concurrency-probe ${label}: 25 concurrent increments (lost update)`, 'concurrency-probe.mjs', ['--spec', spec('counter.json'), '--rounds', '3', ...b], want,
    want ? j => j.findings.some(f => /lost update/.test(f.message)) : null);
  add(`transition-matrix ${label}: 5 states x 5 x 4 roles`, 'transition-matrix.mjs', ['--spec', spec('approvals.json'), ...b], want,
    want ? j => ['accepted-but-forbidden', 'refused-but-allowed', 'accepted-but-state-unchanged'].every(k => j.findings.some(f => f.finding.includes(k)))
      && j.findings.some(f => f.role === 'self-approver' && f.to === 'approved') && j.findings.some(f => f.from === 'approved' && f.to === 'approved')
      && j.findings.some(f => f.role === 'other-tenant-approver')
      : j => j.cells === 100);
  add(`money-check ${label}: module mode`, 'money-check.mjs', ['--module', path.join(here, 'demo-money.mjs'), '--export', label, '--json'], want,
    j => (want ? j.failed > 0 : j.passed === j.total && j.skipped === 0));
  add(`money-check ${label}: command mode`, 'money-check.mjs', ['--cmd', `"${process.execPath}" "${path.join(here, 'demo-money.mjs')}" ${label}`, '--json'], want,
    j => (want ? j.failed > 0 : j.passed === j.total));
}
add('money-check --demo-float lists the float failures', 'money-check.mjs', ['--demo-float', '--json'], 1, j => j.failed > 0 && j.passed > 0);
add('safety: a non-loopback host is refused before any request', 'refusal-compare.mjs', ['--spec', spec('refusals.json'), '--base', 'http://example.com'], 2, null);
add('safety: a non-loopback host is refused (concurrency-probe)', 'concurrency-probe.mjs', ['--spec', spec('counter.json'), '--base', 'http://10.0.0.1:80'], 2, null);
add('safety: a non-loopback host is refused (transition-matrix)', 'transition-matrix.mjs', ['--spec', spec('approvals.json'), '--base', 'http://example.com'], 2, null);
add('safety: an env-looking spec file is refused unread', 'concurrency-probe.mjs', ['--spec', '.env.selftest-not-read'], 2, null);
add('usage: no arguments', 'transition-matrix.mjs', [], 2, null);
add('setup: a control request that is refused (another tenant order) stops the probe', 'refusal-compare.mjs', ['--spec', spec('bad-control.json'), '--base', fixed.base], 2, null);

let ok = 0;
try {
  for (const c of cases) {
    const r = run(c.script, c.args);
    let good = r.exit === c.wantExit, why = good ? '' : `exit ${r.exit}, wanted ${c.wantExit}`;
    if (good && c.extra) { good = Boolean(r.json) && c.extra(r.json); if (!good) why = 'exit right, but the expected finding was not in the output'; }
    if (good) ok++;
    console.log(`${good ? 'ok  ' : 'FAIL'}  ${c.name}  (exit ${r.exit})${why ? '  ' + why : ''}`);
    if (verbose || !good) console.log((r.out + r.err).split('\n').slice(0, 25).map(l => '      ' + l).join('\n'));
  }
} finally { flawed.child.kill(); fixed.child.kill(); }
console.log(`${ok} of ${cases.length} selftest cases behaved as expected (run-selftest.mjs)`);
process.exit(ok === cases.length ? 0 : 1);
