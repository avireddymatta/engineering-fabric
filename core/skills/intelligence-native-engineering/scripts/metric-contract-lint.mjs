#!/usr/bin/env node
// Lint metric contracts written in the template format (templates/metric-contract.md).
// Usage: node metric-contract-lint.mjs <file-or-folder> [...]    Exit 0 clean, 1 findings, 2 usage.
// Checks: every required field present and filled; no duplicate id or name across the set;
// ratio formulas show a numerator and a denominator; money metrics name a currency;
// every metric names a reconciliation. It reads files only.
import fs from 'node:fs';
import path from 'node:path';

const REQUIRED = ['id', 'business definition', 'decision it serves', 'formula', 'source of truth', 'grain', 'time rule', 'unit', 'inclusions', 'exclusions', 'edge cases', 'freshness', 'access', 'owner', 'reconciles to'];
const args = process.argv.slice(2);
if (!args.length || args.includes('--help')) { console.error('usage: node metric-contract-lint.mjs <file-or-folder> [...]'); process.exit(2); }

const files = [];
const walk = (p) => { const s = fs.statSync(p); if (s.isDirectory()) fs.readdirSync(p).forEach((n) => walk(path.join(p, n))); else if (/\.(md|txt)$/i.test(p)) files.push(p); };
try { args.forEach(walk); } catch (e) { console.error(String(e.message)); process.exit(2); }

const blocks = [];
for (const f of files) {
  const text = fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, '').replace(/\r/g, '');
  const parts = text.split(/^# Metric:\s*/m).slice(1);
  for (const part of parts) {
    const lines = part.split('\n'); const name = lines[0].trim(); const fields = {};
    let cur = null;
    for (const l of lines.slice(1)) {
      const m = l.match(/^([a-z][a-z ]*?):\s*(.*)$/);
      if (m && (REQUIRED.includes(m[1]) || ['dimensions', 'currency', 'target', 'thresholds', 'version'].includes(m[1]))) { cur = m[1]; fields[cur] = m[2]; }
      else if (cur && l.trim() && /^\s/.test(l)) fields[cur] += ' ' + l.trim();
    }
    blocks.push({ file: f, name, fields });
  }
}
if (!blocks.length) { console.error('no "# Metric: <name>" blocks found'); process.exit(2); }

const findings = [];
const add = (b, msg) => findings.push(`${path.basename(b.file)} :: ${b.name}: ${msg}`);
const filled = (v) => v && v.trim() && !/^<.*>$/.test(v.trim()) && !/<[^>]+>/.test(v);
const seenId = new Map(), seenName = new Map();
for (const b of blocks) {
  for (const k of REQUIRED) if (!filled(b.fields[k])) add(b, `missing or unfilled field "${k}"`);
  const id = (b.fields.id || '').trim().toLowerCase(), nm = b.name.trim().toLowerCase();
  if (id && seenId.has(id)) add(b, `duplicate id "${id}" (also in ${seenId.get(id)})`); else if (id) seenId.set(id, b.name);
  if (seenName.has(nm)) add(b, `duplicate name (also in ${seenName.get(nm)}): two definitions for one name`); else seenName.set(nm, b.name);
  const f = b.fields.formula || '';
  if (/(rate|ratio|percent|%|average|per )/i.test(b.name + ' ' + (b.fields['business definition'] || '')) && !/[\/÷]|divided by|\bper\b/i.test(f)) add(b, 'looks like a ratio or average but the formula shows no numerator and denominator');
  const money = /(revenue|cost|price|amount|spend|margin|profit|balance|payment|refund|budget)/i.test(b.name + ' ' + (b.fields.unit || ''));
  if (money && !/[A-Z]{3}|currency|per tenant|minor unit|cents/i.test((b.fields.currency || '') + ' ' + (b.fields.unit || ''))) add(b, 'money metric without a currency or minor-unit rule');
  if (!/zero|no data|empty|insufficient|null|partial/i.test(b.fields['edge cases'] || '')) add(b, 'edge cases do not mention zero, empty or insufficient data');
}
for (const f of findings) console.log('FINDING ' + f);
console.log(`${blocks.length} metric contract(s) checked, ${findings.length} finding(s)`);
process.exit(findings.length ? 1 : 0);
