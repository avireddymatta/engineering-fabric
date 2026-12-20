#!/usr/bin/env node
// Check whether the pinned upstream sources moved, and which custom skills depend on what changed.
// Usage: node scripts/upstream-check.mjs [--source <id>] [--no-network]
// Network use: read-only git (ls-remote, blobless clone into the OS temp folder, deleted afterwards).
// Always exits 0. Writes upstream/reports/<date>.md (git-ignored) (or <date>-offline.md).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { buildProvenance } from './build-provenance.mjs';

const LIB = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const offline = args.includes('--no-network');
const only = args.includes('--source') ? args[args.indexOf('--source') + 1] : null;
// Test aid: with --source, pretend this older commit is the pin (in memory only, nothing is written to the manifest).
const pinOverride = args.includes('--pin') ? args[args.indexOf('--pin') + 1] : null;
const LICENSE_RE = /^(LICEN[CS]E|LICENSING|COPYING|NOTICE)/i;

const git = (a, opts = {}) => spawnSync('git', a, { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, ...opts });

const manifest = JSON.parse(fs.readFileSync(path.join(LIB, 'upstream', 'sources.json'), 'utf8'));
const prov = buildProvenance({ quiet: true, write: false });
const ids = Object.keys(manifest.sources).filter((i) => !only || i === only);
if (pinOverride && only && manifest.sources[only]) manifest.sources[only].commit = pinOverride;
if (only && !ids.length) { console.log(`unknown source: ${only}`); process.exit(0); }

const folderOf = (p) => (/\.[A-Za-z0-9]+$/.test(p) ? path.posix.dirname(p) : p.replace(/\/$/, ''));
const underIncluded = (f, inc) => inc.some((i) => f === i || f.startsWith(i + '/'));

function dependents(id, files) {
  // custom skill -> the changed files it depends on
  const out = {};
  for (const s of Object.values(prov.skills)) {
    for (const e of s.sources) {
      if (e.source !== id || e.how === 'dropped') continue;
      for (const p of e.upstreamPath) {
        const dir = folderOf(p);
        const hit = files.filter((f) => f.path === p || (dir && dir !== '.' && f.path.startsWith(dir + '/')));
        if (hit.length) (out[s.name] ||= { how: new Set(), files: new Set() }, hit.forEach((h) => out[s.name].files.add(`${h.status} ${h.path}`)), out[s.name].how.add(e.how));
      }
    }
  }
  return out;
}

function staleRows(id) {
  const pin = manifest.sources[id].commit; const r = [];
  for (const s of Object.values(prov.skills)) for (const e of s.sources)
    if (e.source === id && e.pinnedCommit && e.pinnedCommit !== pin && !pin.startsWith(e.pinnedCommit) && e.how !== 'dropped') r.push(`${s.name} (row at ${e.pinnedCommit.slice(0, 10)})`);
  return [...new Set(r)];
}

function offlineChecks(id) {
  const src = manifest.sources[id]; const notes = [];
  if (!/^[0-9a-f]{40}$/.test(src.commit || '')) notes.push('pin is not a full commit id');
  if (!(src.root_license_files || []).length) notes.push('NO LICENCE FILE recorded: do not copy text from this source (ideas may be cited)');
  if (src.reference_only) notes.push('reference only: cited, never copied');
  return notes;
}

const lines = []; let moved = 0, unchanged = 0, failed = 0, flagged = 0;
const date = new Date().toISOString().slice(0, 10);
lines.push(`# Upstream check ${date}${offline ? ' (offline: no network used)' : ''}`, '');
lines.push(offline ? 'Mode: --no-network. Compared local data only (upstream/sources.json and upstream/PROVENANCE.json). Nothing was fetched, so "moved" cannot be known.' : 'Mode: network, read-only git. Remote heads compared with the pinned commits in manifest.json.', '');

for (const id of ids) {
  const src = manifest.sources[id]; const pin = src.commit;
  const notes = offlineChecks(id); const stale = staleRows(id);
  if (offline) {
    lines.push(`## ${id}`, `- pinned ${pin.slice(0, 10)} (${src.commit_date.slice(0, 10)}); licence files: ${src.root_license_files.join(', ') || 'NONE'}`);
    for (const n of notes) lines.push(`- LOCAL PROBLEM: ${n}`);
    if (stale.length) lines.push(`- skills with rows pinned at an older commit than the snapshot: ${stale.join(', ')}`);
    lines.push(''); if (notes.length) flagged++; else unchanged++; continue;
  }
  const lr = git(['ls-remote', src.url, 'HEAD']);
  const head = lr.status === 0 ? (lr.stdout.split(/\s+/)[0] || '') : '';
  if (!/^[0-9a-f]{40}$/.test(head)) { failed++; lines.push(`## ${id}`, `- FAILED to read remote head (${(lr.stderr || '').trim().split('\n')[0] || 'no output'})`, ''); console.log(`  ${id}: FAILED`); continue; }
  if (head === pin) {
    unchanged++; lines.push(`- ${id}: unchanged at ${pin.slice(0, 10)}${notes.length ? ' (local problems: ' + notes.join('; ') + ')' : ''}`);
    console.log(`  ${id}: unchanged`); continue;
  }
  moved++;
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'upcheck-'));
  try {
    const cl = git(['clone', '--filter=blob:none', '--no-checkout', '--quiet', src.url, tmp]);
    if (cl.status !== 0) throw new Error('clone failed: ' + (cl.stderr || '').trim().split('\n')[0]);
    const cnt = git(['-C', tmp, 'rev-list', '--count', `${pin}..${head}`]);
    const df = git(['-C', tmp, 'diff', '--no-renames', '--name-status', `${pin}..${head}`]);
    if (df.status !== 0) throw new Error('diff failed (pinned commit may be gone upstream): ' + (df.stderr || '').trim().split('\n')[0]);
    const all = df.stdout.split('\n').filter(Boolean).map((l) => { const [st, ...p] = l.split('\t'); return { status: st, path: p.join('\t') }; });
    const harvested = all;
    const lic = all.filter((f) => LICENSE_RE.test(path.posix.basename(f.path)) && !f.path.includes('/'));
    const deps = dependents(id, all);
    lines.push(`## ${id}`, `- pinned ${pin.slice(0, 10)} (${src.commit_date.slice(0, 10)}) -> head ${head.slice(0, 10)}; ${String(cnt.stdout).trim()} commits; ${all.length} files changed in the repo, ${harvested.length} in harvested paths`);
    if (lic.length) { flagged++; lines.push(`- **LICENCE CHANGE: ${lic.map((f) => f.status + ' ' + f.path).join(', ')}. Read it before adopting anything from this source.**`); }
    if (!src.root_license_files.length) lines.push('- NO LICENCE FILE recorded for this source: do not copy text from it.');
    const adds = harvested.filter((f) => f.status === 'A'), dels = harvested.filter((f) => f.status === 'D');
    if (adds.length) lines.push(`- added in harvested paths (${adds.length}): ${adds.slice(0, 15).map((f) => '`' + f.path + '`').join(', ')}${adds.length > 15 ? ', ...' : ''}`);
    if (dels.length) lines.push(`- removed in harvested paths (${dels.length}): ${dels.slice(0, 15).map((f) => '`' + f.path + '`').join(', ')}${dels.length > 15 ? ', ...' : ''}`);
    const mods = harvested.filter((f) => f.status === 'M');
    if (mods.length) lines.push(`- modified in harvested paths (${mods.length}): ${mods.slice(0, 12).map((f) => '`' + f.path + '`').join(', ')}${mods.length > 12 ? ', ...' : ''}`);
    const names = Object.keys(deps);
    if (names.length) {
      lines.push('- custom skills affected:');
      for (const n of names) {
        const d = deps[n]; const fl = [...d.files];
        lines.push(`  - **${n}** (${[...d.how].join('/')}): ${fl.slice(0, 6).join('; ')}${fl.length > 6 ? `; +${fl.length - 6} more` : ''}`);
        lines.push(`    - action: review diff: \`git -C <clone of ${src.url}> diff ${pin.slice(0, 10)}..${head.slice(0, 10)} -- ${[...new Set([...d.files].map((x) => x.slice(2)))].slice(0, 3).join(' ')}\``);
      }
    } else lines.push('- no custom skill depends on a changed file.');
    if (stale.length) lines.push(`- skills with rows pinned at an older commit than the snapshot: ${stale.join(', ')}`);
    lines.push(`- to refresh the snapshot after review: \`node scripts/upstream-accept.mjs ${id} --to ${head.slice(0, 10)}\``, '');
    console.log(`  ${id}: MOVED ${pin.slice(0, 7)}..${head.slice(0, 7)} (${String(cnt.stdout).trim()} commits, ${harvested.length} harvested files, ${names.length} skills affected)`);
  } catch (e) {
    failed++; moved--; lines.push(`## ${id}`, `- FAILED: ${e.message}`, ''); console.log(`  ${id}: FAILED ${e.message}`);
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
}

const dir = path.join(LIB, 'upstream', 'reports'); fs.mkdirSync(dir, { recursive: true });
const file = path.join(dir, `${date}${offline ? '-offline' : ''}.md`);
const head = [`Summary: ${ids.length} sources checked; moved ${moved}; unchanged ${unchanged}${offline ? ' (offline: local data only)' : ''}; failed ${failed}; licence/local problems flagged ${flagged}.`, ''];
const body = lines.slice(0, 2).concat(head, lines.slice(2));
fs.writeFileSync(file, body.join('\n') + '\n');
console.log(`SUMMARY: ${ids.length} sources; moved ${moved}; unchanged ${unchanged}; failed ${failed}; flagged ${flagged}${offline ? ' [offline mode: no network used]' : ''}`);
console.log('report: ' + path.relative(LIB, file));
process.exit(0);
