#!/usr/bin/env node
// Scan the working tree (and optionally git history) for secrets and personal or private identifiers.
// Usage: node tools/scan-private.mjs [--terms <file>] [--history] [--allow <file>]
//   --terms <file>  one private term per line (names, employers, project names, hostnames). Keep that file OUT of this repository.
//   --history       also scan every commit's added lines (git log -p). Slow on big histories.
//   --allow <file>  lines "path-regex<TAB>text-regex" that are known false positives (reviewed by a person).
// Exit 1 when anything is found. No network. It complements, and does not replace, a dedicated scanner such as gitleaks, which CI runs.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const termsFile = opt('--terms');
const terms = termsFile ? fs.readFileSync(termsFile, 'utf8').split(/\r?\n/).map((s) => s.trim()).filter((s) => s && !s.startsWith('#')) : [];
const allow = opt('--allow') ? fs.readFileSync(opt('--allow'), 'utf8').split(/\r?\n/).filter(Boolean).map((l) => l.split('\t')).map(([p, t]) => [new RegExp(p), new RegExp(t || '.')]) : [];
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const termRe = terms.length ? new RegExp(`(${terms.map(esc).join('|')})`, 'i') : null;

const PATTERNS = [
  ['anthropic key', /sk-ant-[A-Za-z0-9_-]{20,}/],
  ['openai-style key', /\bsk-[A-Za-z0-9]{32,}\b/],
  ['github token', /\b(ghp|gho|ghu|ghs|ghr|github_pat)_[A-Za-z0-9_]{20,}/],
  ['aws access key', /\bAKIA[0-9A-Z]{16}\b/],
  ['google api key', /\bAIza[0-9A-Za-z_-]{35}\b/],
  ['slack token', /\bxox[abprs]-[A-Za-z0-9-]{10,}/],
  ['private key block', /-----BEGIN (RSA |EC |OPENSSH |DSA |PGP )?PRIVATE KEY-----/],
  ['connection string with password', /\b(postgres(ql)?|mysql|mongodb(\+srv)?|redis|amqp|sqlserver):\/\/[^\s:@/]+:[^\s@/]+@/i],
  ['password or secret assignment', /\b(password|passwd|secret|api[_-]?key|token)\s*[:=]\s*["'][^"'\s<>{$]{8,}["']/i],
  ['windows user directory', /[A-Za-z]:\\Users\\(?!<|%|\{|Public|Default|you|user|name|me\b)[A-Za-z0-9._-]+/],
  ['unix home directory', /(?:\/home|\/Users)\/(?!<|\$|\{|you\b|user\b|name\b|me\b|runner\b|dev\b)[a-z][a-z0-9._-]{2,}\//],
  ['email address', /\b[A-Za-z0-9._%+-]+@(?!example\.|users\.noreply\.github\.com|anthropic\.com)[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/],
  ['private ip address', /\b(10\.\d{1,3}\.\d{1,3}\.\d{1,3}|192\.168\.\d{1,3}\.\d{1,3}|172\.(1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3})\b/],
];
const SKIP_DIR = new Set(['.git', 'node_modules', 'reports']);
const isBinary = (buf) => buf.subarray(0, 4096).includes(0);
const findings = [];
const check = (where, line, n, text) => {
  for (const [why, re] of PATTERNS) if (re.test(text)) record(where, n, why, text);
  if (termRe && termRe.test(text)) record(where, n, 'private term', text);
};
function record(where, n, why, text) {
  if (allow.some(([p, t]) => p.test(where) && t.test(text))) return;
  findings.push(`${where}:${n} [${why}] ${text.trim().slice(0, 120)}`);
}
function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (SKIP_DIR.has(e.name)) continue;
    const p = path.join(d, e.name);
    if (e.isDirectory()) { walk(p); continue; }
    const rel = path.relative(root, p).split(path.sep).join('/');
    const buf = fs.readFileSync(p);
    if (isBinary(buf)) { findings.push(`${rel}:0 [binary file] review by hand`); continue; }
    if (termRe && termRe.test(rel)) record(rel, 0, 'private term in file name', rel);
    buf.toString('utf8').split(/\r?\n/).forEach((l, i) => check(rel, l, i + 1, l));
  }
}
walk(root);
let commits = 0;
if (args.includes('--history')) {
  const r = spawnSync('git', ['-C', root, 'log', '--all', '-p', '--no-color', '--format=COMMIT %H %an <%ae>'], { encoding: 'utf8', maxBuffer: 1 << 30 });
  let cur = '', file = '';
  for (const l of (r.stdout || '').split('\n')) {
    if (l.startsWith('COMMIT ')) { cur = l.slice(7, 19); commits++; check(`history:${cur}`, l, 0, l.replace(/^COMMIT \S+ /, '')); continue; }
    if (l.startsWith('+++ ')) { file = l.slice(6); continue; }
    if (l.startsWith('+') && !l.startsWith('+++')) check(`history:${cur}:${file}`, l, 0, l.slice(1));
  }
}
console.log(`scanned ${root}${args.includes('--history') ? ` and ${commits} commit(s)` : ''}; terms: ${terms.length}; findings: ${findings.length}`);
for (const f of findings.slice(0, 200)) console.log('  ' + f);
if (findings.length > 200) console.log(`  ... ${findings.length - 200} more`);
process.exit(findings.length ? 1 : 0);
