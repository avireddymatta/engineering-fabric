#!/usr/bin/env node
// Backtest forecasts against simple baselines and check for leakage.
// Usage: node forecast-backtest.mjs <file.json> [--season N]     Exit 0 acceptable, 1 findings, 2 usage.
// Input: { "seasonLength": 7, "points": [ { "t": "2026-01-01", "actual": 10, "forecast": 9.5, "issuedAt": "2025-12-31" }, ... ] }
//   t in time order; "forecast" is what the candidate predicted for t; "issuedAt" is when it was produced.
// Reports MAE, bias, sMAPE for the candidate, the naive (previous actual) and the seasonal-naive baselines.
// Findings: forecast issued at or after the target time (leakage); fewer than 10 scored points; candidate not
// better than the best baseline; large bias; zero actuals making percentage errors meaningless.
import fs from 'node:fs';
const argv = process.argv.slice(2);
if (!argv.length || argv.includes('--help')) { console.error('usage: node forecast-backtest.mjs <file.json> [--season N]'); process.exit(2); }
let data; try { data = JSON.parse(fs.readFileSync(argv[0], 'utf8').replace(/^\uFEFF/, '')); } catch (e) { console.error('cannot read input: ' + e.message); process.exit(2); }
const si = argv.indexOf('--season'); const season = si >= 0 ? +argv[si + 1] : data.seasonLength || 0;
if (!Number.isInteger(season) || season < 0) { console.error('the season length must be a whole number of 0 or more'); process.exit(2); }
if (!data || !Array.isArray(data.points)) { console.error('no points'); process.exit(2); }
const pts = data.points; const findings = [];
if (!pts.length) { console.error('no points'); process.exit(2); }
for (let i = 1; i < pts.length; i++) if (new Date(pts[i].t) <= new Date(pts[i - 1].t)) { findings.push(`points are not in strictly increasing time order at index ${i}`); break; }
let leaks = 0; for (const p of pts) if (p.issuedAt && new Date(p.issuedAt) >= new Date(p.t)) leaks++;
if (leaks) findings.push(`${leaks} forecast(s) issued at or after the time they predict (leakage)`);
const rows = [];
for (let i = 0; i < pts.length; i++) {
  const p = pts[i]; if (typeof p.forecast !== 'number' || typeof p.actual !== 'number') continue;
  const naive = i >= 1 ? pts[i - 1].actual : null;
  const snaive = season && i >= season ? pts[i - season].actual : null;
  rows.push({ a: p.actual, c: p.forecast, n: naive, s: snaive });
}
const score = (key) => { const r = rows.filter((x) => x[key] !== null); if (!r.length) return null;
  const err = r.map((x) => x[key] - x.a); const mae = err.reduce((s, e) => s + Math.abs(e), 0) / r.length; const bias = err.reduce((s, e) => s + e, 0) / r.length;
  const sm = r.reduce((s, x) => s + (Math.abs(x.a) + Math.abs(x[key]) === 0 ? 0 : 2 * Math.abs(x[key] - x.a) / (Math.abs(x.a) + Math.abs(x[key]))), 0) / r.length;
  return { n: r.length, mae, bias, smape: sm }; };
const res = { candidate: score('c'), naive: score('n'), seasonalNaive: score('s') };
const fmt = (o) => o ? `n=${o.n} MAE=${o.mae.toFixed(3)} bias=${o.bias.toFixed(3)} sMAPE=${(o.smape * 100).toFixed(1)}%` : 'n/a (not enough history)';
console.log('candidate     ' + fmt(res.candidate)); console.log('naive         ' + fmt(res.naive)); console.log('seasonal naive ' + fmt(res.seasonalNaive));
if (!res.candidate || res.candidate.n < 10) findings.push(`fewer than 10 scored points (${res.candidate ? res.candidate.n : 0}); the result is anecdote, not evidence`);
// The candidate and a baseline are compared only on the points both of them predict.
for (const [key, label] of [['n', 'naive'], ['s', 'seasonal naive']]) {
  const shared = rows.filter((x) => x[key] !== null); if (!shared.length) continue;
  const mae = (k) => shared.reduce((s, x) => s + Math.abs(x[k] - x.a), 0) / shared.length;
  const c = mae('c'), b = mae(key);
  console.log(`candidate against ${label} on ${shared.length} shared points: MAE ${c.toFixed(3)} against ${b.toFixed(3)}`);
  if (c >= b) findings.push(`candidate MAE ${c.toFixed(3)} does not beat the ${label} baseline ${b.toFixed(3)} on the same ${shared.length} points: use the baseline`);
}
if (res.candidate) { const scale = rows.reduce((s, x) => s + Math.abs(x.a), 0) / rows.length || 1; if (Math.abs(res.candidate.bias) > 0.1 * scale) findings.push(`bias ${res.candidate.bias.toFixed(3)} is more than 10% of the mean actual: systematically ${res.candidate.bias > 0 ? 'high' : 'low'}`); }
if (rows.some((x) => x.a === 0)) findings.push('some actuals are zero: do not report MAPE; sMAPE and MAE only');
for (const f of findings) console.log('FINDING ' + f);
console.log(findings.length ? `${findings.length} finding(s)` : 'acceptable against baselines');
process.exit(findings.length ? 1 : 0);
