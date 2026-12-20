#!/usr/bin/env node
// Runs every release check and exits 1 if any fails. Usage: node tools/validate-release.mjs [--terms <file>]
import { spawnSync } from 'node:child_process';
import { readFileSync, readdirSync, statSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const ti = argv.indexOf('--terms');
const ai = argv.indexOf('--allow-extra'); // private allow-list for your own terms (keep it outside the public repo)
const run = (name, args) => {
  const r = spawnSync(process.execPath, args, { cwd: root, encoding: 'utf8' });
  const ok = r.status === 0;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
  if (!ok) console.log((r.stdout + r.stderr).split('\n').slice(-12).join('\n'));
  return ok;
};
const results = [];
results.push(run('lint skills', ['tools/lint-skills.mjs']));
results.push(run('gate tests', ['tools/test-gate.mjs']));
results.push(run('no dangling skill references', ['tools/check-references.mjs']));
results.push(run('directory edition is up to date', ['tools/build-directory.mjs', '--check']));
results.push(run('provenance parses', ['tools/build-provenance.mjs']));
results.push(run('privacy scan (generic)', ['tools/scan-private.mjs', '--allow', 'tools/scan-allow.txt']));
if (ti >= 0) {
  let allow = 'tools/scan-allow.txt';
  if (ai >= 0) {
    allow = join(mkdtempSync(join(tmpdir(), 'fabric-allow-')), 'allow.txt');
    writeFileSync(allow, readFileSync(join(root, 'tools/scan-allow.txt'), 'utf8') + '\n' + readFileSync(argv[ai + 1], 'utf8'));
  }
  results.push(run('privacy scan (your terms)', ['tools/scan-private.mjs', '--allow', allow, '--terms', argv[ti + 1]]));
}
const plugins = ['core', ...readdirSync(join(root, 'packs')).map((d) => join('packs', d))];
const versions = new Set();
let placeholders = 0;
for (const p of plugins) {
  const j = JSON.parse(readFileSync(join(root, p, '.claude-plugin', 'plugin.json'), 'utf8'));
  versions.add(j.version);
  if (JSON.stringify(j).includes('OWNER')) placeholders++;
}
const versionOk = versions.size === 1;
console.log(`${versionOk ? 'PASS' : 'FAIL'}  one version across plugins (${[...versions].join(', ')})`);
results.push(versionOk);
// Placeholder repository URLs are reported but do not fail until release time.
console.log(`${placeholders ? 'NOTE' : 'PASS'}  OWNER placeholder in ${placeholders} plugin.json file(s)${placeholders ? ' (replace before publishing)' : ''}`);
process.exit(results.every(Boolean) ? 0 : 1);
