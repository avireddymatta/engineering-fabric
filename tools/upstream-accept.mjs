#!/usr/bin/env node
// Accept a new upstream commit for ONE source: move its pin in upstream/sources.json, never touch skill bodies.
// Usage: node tools/upstream-accept.mjs <source-id> [--to <sha>] [--skills a,b,c] [--apply]
//   default = DRY RUN (nothing written). --apply updates upstream/sources.json (commit, date, licence files),
//   the commit cell of SOURCES.md rows of the skills named in --skills (after you reviewed their diffs), and upstream/PROVENANCE.json.
//   Never commits, never edits a SKILL.md or reference body, writes nothing outside this repository.
// Network: read-only git (ls-remote, blobless clone into the OS temp folder, deleted afterwards).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { buildProvenance } from './build-provenance.mjs';

const LIB = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const id = args.find((a) => !a.startsWith('--') && args[args.indexOf(a) - 1] !== '--to' && args[args.indexOf(a) - 1] !== '--skills');
const opt = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const apply = args.includes('--apply');
const skillsArg = opt('--skills');
const confirmed = skillsArg ? skillsArg.split(',').map((s) => s.trim()).filter(Boolean) : [];
const git = (a, o = {}) => spawnSync('git', a, { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, ...o });
const die = (m) => { console.log('STOP: ' + m); process.exit(1); };

const manifestPath = path.join(LIB, 'upstream', 'sources.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
if (!id || !manifest.sources[id]) die(`usage: upstream-accept.mjs <source-id> [--to <sha>] [--skills a,b] [--apply]\nsources: ${Object.keys(manifest.sources).join(', ')}`);
const src = manifest.sources[id];
const old = src.commit;

// Safety: apply only when upstream/ has no uncommitted changes, so the diff of this step is exactly the step.
if (apply) {
  const st = git(['-C', LIB, 'status', '--porcelain', '--', 'upstream']);
  if (st.stdout.trim()) die('upstream/ has uncommitted changes. Commit or stash them first.\n' + st.stdout);
}

let target = opt('--to');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'upaccept-'));
try {
  if (!target) {
    const lr = git(['ls-remote', src.url, 'HEAD']);
    target = (lr.stdout.split(/\s+/)[0] || '');
    if (!/^[0-9a-f]{40}$/.test(target)) die('could not read the remote head: ' + (lr.stderr || '').trim());
  }
  const cl = git(['clone', '--filter=blob:none', '--no-checkout', '--quiet', src.url, tmp]);
  if (cl.status !== 0) die('clone failed: ' + (cl.stderr || '').trim().split('\n')[0]);
  const full = git(['-C', tmp, 'rev-parse', '--verify', `${target}^{commit}`]);
  if (full.status !== 0) die(`commit ${target} not found in ${src.url}`);
  target = full.stdout.trim();
  if (target === old) { console.log(`${id} is already at ${old.slice(0, 10)}. Nothing to accept.`); process.exit(0); }

  const df = git(['-C', tmp, 'diff', '--no-renames', '--name-status', `${old}..${target}`]);
  if (df.status !== 0) die('diff failed: ' + (df.stderr || '').trim());
  const all = df.stdout.split('\n').filter(Boolean).map((l) => { const [s, ...p] = l.split('\t'); return { status: s, path: p.join('\t') }; });
  const harvested = all;
  const by = (s) => harvested.filter((f) => f.status === s);

  // Skill rows that name this source
  const prov = buildProvenance({ quiet: true, write: false });
  const candidates = Object.values(prov.skills).filter((s) => s.sources.some((e) => e.source === id && e.pinnedCommit && e.pinnedCommit !== target));
  const unknownConfirmed = confirmed.filter((c) => !candidates.some((s) => s.name === c));

  console.log(`${apply ? 'APPLY' : 'DRY RUN (nothing will be written)'}: ${id}  ${old.slice(0, 10)} -> ${target.slice(0, 10)}`);
  console.log(`files changed upstream: ${harvested.length} (added ${by('A').length}, modified ${by('M').length}, deleted ${by('D').length})`);
  for (const f of harvested.slice(0, 25)) console.log(`  ${f.status} ${f.path}`);
  if (harvested.length > 25) console.log(`  ... and ${harvested.length - 25} more`);
  console.log('files also updated: upstream/sources.json (commit, date, licence files), upstream/PROVENANCE.json');
  console.log(`skills with a row for this source (${candidates.length}): ${candidates.map((s) => s.name).join(', ') || 'none'}`);
  if (!confirmed.length) console.log('SOURCES.md rows to bump: NONE. A skill is bumped only after you reviewed its diff; name it with --skills a,b,c.');
  else {
    console.log(`SOURCES.md rows to bump (confirmed by you): ${confirmed.filter((c) => !unknownConfirmed.includes(c)).join(', ') || 'none'}`);
    if (unknownConfirmed.length) console.log(`  not found or already at the target commit: ${unknownConfirmed.join(', ')}`);
  }

  if (!apply) { console.log('\nDry run only. Add --apply to write. It will not commit.'); process.exit(0); }

  // ---- apply ----
  const dateIso = git(['-C', tmp, 'log', '-1', '--format=%cI', target]).stdout.trim();
  const rootFiles = git(['-C', tmp, 'ls-tree', '--name-only', target]).stdout.split('\n').filter((n) => /^(LICENSE|LICENCE|LICENSING|COPYING|NOTICE)/i.test(n));
  const headers = {};
  for (const l of rootFiles) {
    const txt = git(['-C', tmp, 'show', `${target}:${l}`]).stdout.split('\n').slice(0, 4).filter((x) => x.trim()).slice(0, 3);
    headers[l] = txt.map((x) => x.replace(/\r$/, ''));
  }
  const licChanged = JSON.stringify(rootFiles) !== JSON.stringify(src.root_license_files) || JSON.stringify(headers) !== JSON.stringify(src.license_headers);
  Object.assign(src, { commit: target, commit_date: dateIso, root_license_files: rootFiles, license_headers: headers });
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');

  // bump confirmed rows: only the commit cell of rows naming this source, only in confirmed skills
  let bumped = 0;
  for (const name of confirmed) {
    const sk = prov.skills[name]; if (!sk || unknownConfirmed.includes(name)) continue;
    const f = path.join(LIB, sk.dir, 'SOURCES.md');
    const raw = fs.readFileSync(f, 'utf8'); const crlf = raw.includes('\r\n');
    const ls = raw.replace(/\r\n/g, '\n').split('\n');
    for (const e of sk.sources) {
      if (e.source !== id || !e.pinnedCommit || e.pinnedCommit === target) continue;
      const line = ls[e.sourcesLine - 1];
      if (line && line.includes(e.pinnedCommit)) { ls[e.sourcesLine - 1] = line.split(e.pinnedCommit).join(target); bumped++; }
    }
    fs.writeFileSync(f, ls.join(crlf ? '\r\n' : '\n'));
  }
  buildProvenance({ quiet: true });
  console.log(`\nAPPLIED. upstream/sources.json updated, ${bumped} SOURCES.md row(s) bumped, PROVENANCE.json regenerated.`);
  if (licChanged) console.log('WARNING: licence files or headers changed upstream. Read them (git show ' + target.slice(0, 10) + ':LICENSE in a clone) before adopting anything, and update THIRD_PARTY_NOTICES.md.');
  console.log('\nReview and commit yourself (this script never commits):');
  console.log(`  git -C "${LIB}" status --short`);
  console.log(`  git -C "${LIB}" add upstream/sources.json upstream/PROVENANCE.json ${confirmed.map((c) => prov.skills[c] ? prov.skills[c].dir + '/SOURCES.md' : '').filter(Boolean).join(' ')}`);
  console.log(`  git -C "${LIB}" commit -m "upstream: ${id} ${old.slice(0, 7)} -> ${target.slice(0, 7)}${confirmed.length ? '; rows bumped: ' + confirmed.join(', ') : ''}"`);
} finally { fs.rmSync(tmp, { recursive: true, force: true }); }
