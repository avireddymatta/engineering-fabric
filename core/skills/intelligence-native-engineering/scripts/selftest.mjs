#!/usr/bin/env node
// Self-test for the two scripts here. No network, no model. Exit 0 when every case behaves as expected.
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawnSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)); const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ine-self-'));
let ok = 0, bad = 0; const run = (script, file, expectExit, expectText, label) => { const r = spawnSync('node', [path.join(here, script), path.join(dir, file)], { encoding: 'utf8' });
  const pass = r.status === expectExit && (!expectText || (r.stdout + r.stderr).includes(expectText)); pass ? ok++ : bad++; console.log((pass ? 'ok   ' : 'FAIL ') + label + (pass ? '' : `  (exit ${r.status}; wanted ${expectExit} ${expectText || ''})`)); };
const w = (n, t) => fs.writeFileSync(path.join(dir, n), t);
try {
  const good = `# Metric: Order cycle time\nid: order-cycle-time\nbusiness definition: days from submission to approval\ndecision it serves: which queue to staff\nformula: sum(approved - submitted in days) / count(approved orders)\nsource of truth: order_events\ngrain: one row per order\ntime rule: approval date, UTC, tenant time zone\nunit: days\ninclusions: approved orders\nexclusions: cancelled, test\nedge cases: zero approved orders shows insufficient data\nfreshness: 15 minutes\naccess: tenant managers\nowner: operations lead\nreconciles to: count of approved events within 0\n`;
  w('good.md', good); run('metric-contract-lint.mjs', 'good.md', 0, '0 finding', 'a complete contract passes');
  w('bad.md', good.replace('# Metric: Order cycle time','# Metric: Approval rate').replace('owner: operations lead\n', '').replace('formula: sum(approved - submitted in days) / count(approved orders)', 'formula: cycle time'));
  run('metric-contract-lint.mjs', 'bad.md', 1, 'missing or unfilled field "owner"', 'a missing owner is flagged');
  run('metric-contract-lint.mjs', 'bad.md', 1, 'no numerator and denominator', 'a ratio-like metric without a numerator and denominator is flagged');
  w('dup.md', good + '\n' + good); run('metric-contract-lint.mjs', 'dup.md', 1, 'duplicate', 'two definitions of one metric are flagged');
  w('empty.md', 'nothing here'); run('metric-contract-lint.mjs', 'empty.md', 2, 'no "# Metric', 'a file with no contracts is a usage error');
  const mk = (fn) => JSON.stringify({ seasonLength: 7, points: Array.from({ length: 40 }, (_, i) => { const a = 100 + 10 * Math.sin(2 * Math.PI * i / 7) + ((i * 37) % 11 - 5) * 1.5; return { t: new Date(2026, 0, 1 + i).toISOString().slice(0, 10), actual: a, forecast: fn(i, a), issuedAt: new Date(2025, 11, 31 + i).toISOString().slice(0, 10) }; }) });
  w('fc-good.json', mk((i, a) => 100 + 10 * Math.sin(2 * Math.PI * i / 7))); run('forecast-backtest.mjs', 'fc-good.json', 0, 'acceptable', 'an accurate forecast beats the baselines');
  w('fc-bad.json', mk((i, a) => 140)); run('forecast-backtest.mjs', 'fc-bad.json', 1, 'does not beat', 'a forecast worse than the seasonal baseline is flagged');
  w('fc-leak.json', JSON.stringify({ points: Array.from({ length: 12 }, (_, i) => ({ t: `2026-02-${String(i + 1).padStart(2, '0')}`, actual: i, forecast: i, issuedAt: `2026-02-${String(i + 1).padStart(2, '0')}` })) }));
  run('forecast-backtest.mjs', 'fc-leak.json', 1, 'leakage', 'a forecast issued at the target time is flagged as leakage');
  w('fc-few.json', JSON.stringify({ points: [{ t: '2026-01-01', actual: 1, forecast: 1 }, { t: '2026-01-02', actual: 2, forecast: 2 }] })); run('forecast-backtest.mjs', 'fc-few.json', 1, 'fewer than 10', 'too few points is flagged');
} finally { fs.rmSync(dir, { recursive: true, force: true }); }
console.log(`\n${ok} of ${ok + bad} cases behaved as expected (selftest.mjs)`); process.exit(bad ? 1 : 0);
