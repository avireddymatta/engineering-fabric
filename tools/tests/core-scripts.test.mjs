// Regression tests for the core skills' scripts (D4 to D9, D18). No network: refused hosts use the reserved .invalid name.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { at, node, run, sh, tmp, write } from './helpers.mjs';

const script = (...p) => at('core', 'skills', ...p);
const specialist = (...p) => at('packs', 'engineering-specialists', 'skills', ...p);
const testing = (f) => script('testing', 'scripts', f);
const ine = (f) => script('intelligence-native-engineering', 'scripts', f);
const spec = (t, body) => write(path.join(tmp(t, 'spec'), 'spec.json'), JSON.stringify(body));

const BASE = 'http://127.0.0.1:9';
const probes = {
  'concurrency-probe.mjs': (base) => ({ base, request: { path: '/x' }, expectSuccess: { equals: 0 } }),
  'refusal-compare.mjs': (base) => ({ base, pairs: [{ a: { path: '/a' }, b: { path: '/b' } }] }),
  'transition-matrix.mjs': (base) => ({ base, states: ['a', 'b'], setup: { path: '/s' }, attempt: { path: '/t' } }),
};

test('D4: a remote name that starts with 127. is refused', (t) => {
  for (const [file, make] of Object.entries(probes)) {
    const r = node([testing(file), '--spec', spec(t, make('http://127.evil.invalid'))]);
    assert.equal(r.status, 2, file);
    assert.match(r.stderr, /refusing non-loopback host/, file);
  }
});

test('D4: a request path cannot leave the checked host', (t) => {
  const bodies = {
    'concurrency-probe.mjs': { base: BASE, request: { path: 'http://other.invalid/x' }, expectSuccess: { equals: 0 } },
    'refusal-compare.mjs': { base: BASE, pairs: [{ a: { path: '//other.invalid/a' }, b: { path: '/b' } }] },
    'transition-matrix.mjs': { base: BASE, states: ['a', 'b'], setup: { path: 'http://other.invalid/s' }, attempt: { path: '/t' } },
  };
  for (const [file, body] of Object.entries(bodies)) {
    const r = node([testing(file), '--spec', spec(t, body)]);
    assert.equal(r.status, 2, file + r.stdout);
    assert.match(r.stderr, /leaves the base host/, file);
  }
});

test('D5: a probe that would test nothing is an error, not a pass', (t) => {
  const c = probes['concurrency-probe.mjs'](BASE), r = probes['refusal-compare.mjs'](BASE), m = probes['transition-matrix.mjs'](BASE);
  for (const [file, body, ...args] of [
    ['concurrency-probe.mjs', c, '--rounds', '-1'], ['concurrency-probe.mjs', c, '--count', '0'], ['concurrency-probe.mjs', { ...c, request: undefined, requests: [] }],
    ['refusal-compare.mjs', r, '--repeat', '-1'], ['refusal-compare.mjs', r, '--timing', '--timing-ms', 'abc'],
    ['transition-matrix.mjs', { ...m, roles: {} }],
  ]) {
    const out = node([testing(file), '--spec', spec(t, body), ...args]);
    assert.equal(out.status, 2, `${file} ${args.join(' ')}: ${out.stdout}`);
    assert.match(out.stderr, /must/, file);
  }
});

test('D18: bad input gives a message and exit 2, not a stack trace', (t) => {
  const none = spec(t, null);
  const cases = [
    ...Object.keys(probes).map((f) => [testing(f), '--spec', none]),
    [testing('money-check.mjs'), '--demo-float', '--vectors', spec(t, {})],
    [ine('forecast-backtest.mjs'), spec(t, { points: [{ t: '2026-01-01', actual: 1, forecast: 1 }] }), '--season', '-7'],
  ];
  for (const args of cases) {
    const r = node(args);
    assert.equal(r.status, 2, args[0] + r.stderr);
    assert.doesNotMatch(r.stderr, /\n\s+at /, args[0]);
  }
});

test('D6: the candidate and a baseline are compared on the same points', (t) => {
  // candidate exact for the first season, then off by 9; seasonal naive is off by 7
  const points = Array.from({ length: 21 }, (_, i) => {
    const actual = 100 + 7 * Math.floor(i / 7) + 50 * ((i % 7) % 2);
    return { t: `2026-03-${String(i + 1).padStart(2, '0')}`, actual, forecast: i < 7 ? actual : actual + 9 };
  });
  const r = node([ine('forecast-backtest.mjs'), spec(t, { seasonLength: 7, points })]);
  assert.equal(r.status, 1, r.stdout);
  assert.match(r.stdout, /does not beat the seasonal naive baseline 7\.000 on the same 14 points/);
});

test('D7: the first metric of a file with a BOM is checked', (t) => {
  const file = write(path.join(tmp(t), 'm.md'), '\uFEFF# Metric: A\nid: a\n\n# Metric: B\nid: b\n');
  assert.match(node([ine('metric-contract-lint.mjs'), file]).stdout, /2 metric contract\(s\) checked/);
});

function polluter(t, npm, files, prepare = () => {}) {
  const dir = tmp(t, 'pol');
  for (const f of files) write(path.join(dir, 'src', f), '');
  fs.chmodSync(write(path.join(dir, 'bin', 'npm'), `#!/bin/sh\n${npm}\n`), 0o755);
  prepare(dir);
  const file = specialist('root-cause-debugging', 'scripts', 'find-polluter.sh').replace(/\\/g, '/');
  return run(sh(), ['-c', 'cd "$1" && PATH="$PWD/bin:$PATH" bash "$2" dirty "src/*.test.js"', '_', dir.replace(/\\/g, '/'), file]);
}

test('D8: find-polluter does not report clean when it could not test', (t) => {
  for (const [name, r] of [
    ['runner does not start', polluter(t, 'exit 127', ['a.test.js'])],
    ['every run fails', polluter(t, 'exit 1', ['a.test.js'])],
    ['pollution already there', polluter(t, 'exit 0', ['a.test.js'], (d) => write(path.join(d, 'dirty'), ''))],
    ['no test files', polluter(t, 'exit 0', ['a.js'])],
  ]) {
    assert.equal(r.status, 2, `${name}: ${r.stdout}${r.stderr}`);
    assert.doesNotMatch(r.stdout, /all tests clean/, name);
  }
  assert.equal(polluter(t, 'exit 0', ['a.test.js']).status, 0);
});

test('D8: find-polluter handles a test path with a space', (t) => {
  const r = polluter(t, '[ -f "$2" ] || exit 1\ncase "$2" in *"a b"*) : > dirty ;; esac', ['a b.test.js']);
  assert.equal(r.status, 1, r.stdout + r.stderr);
  assert.match(r.stdout, /FOUND POLLUTER/);
});

test('D9: review-package without an outfile says how to call it', (t) => {
  const dir = tmp(t, 'rp');
  const git = (...a) => run('git', ['-C', dir, '-c', 'user.name=t', '-c', 'user.email=t@example.invalid', ...a]);
  git('init', '-q');
  git('commit', '-q', '--allow-empty', '-m', 'one');
  git('commit', '-q', '--allow-empty', '-m', 'two');
  write(path.join(dir, 'plan.md'), 'plan');
  const file = specialist('delegate-and-gate', 'scripts', 'review-package').replace(/\\/g, '/');
  const call = (...a) => run(sh(), [file, '-C', dir.replace(/\\/g, '/'), ...a]);
  const short = call('plan.md', 'HEAD~1', 'HEAD');
  assert.equal(short.status, 2, short.stderr);
  assert.match(short.stderr, /usage: .*OUTFILE/);
  assert.equal(call('plan.md', 'HEAD~1', 'HEAD', 'out.diff').status, 0);
});
