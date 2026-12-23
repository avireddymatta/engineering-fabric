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
const run = (name, args, program = process.execPath) => {
  const r = spawnSync(program, args, { cwd: root, encoding: 'utf8', env: { ...process.env, PYTHONDONTWRITEBYTECODE: '1' } });
  const ok = r.status === 0;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
  if (!ok) console.log((r.stdout + r.stderr).split('\n').slice(-12).join('\n'));
  return ok;
};
const results = [];
results.push(run('lint skills', ['tools/lint-skills.mjs']));
results.push(run('gate tests', ['tools/test-gate.mjs']));
results.push(run('regression tests (Node)', ['--test', ...readdirSync(join(root, 'tools/tests')).filter((f) => f.endsWith('.test.mjs')).map((f) => join('tools', 'tests', f))]));
// Python regression tests sit beside the other tests of each skill and need only the standard library.
const python = ['python3', 'python'].find((p) => spawnSync(p, ['--version']).status === 0);
const pythonTests = readdirSync(join(root, 'packs'), { recursive: true }).map(String).filter((f) => /(^|[\\/])tests[\\/]test_fix_\w+\.py$/.test(f));
if (!python) { console.log('FAIL  regression tests (Python): no python on PATH'); results.push(false); }
else if (!pythonTests.length) { console.log('FAIL  regression tests (Python): none found'); results.push(false); }
else for (const f of pythonTests) results.push(run(`regression tests (${f.split(/[\\/]/).pop()})`, [join('packs', f)], python));
results.push(run('no dangling skill references', ['tools/check-references.mjs']));
console.log('NOTE  directory edition not checked: frozen at 0.1.0 while the directory appeal is open; redo directory/rewrites.json for the 0.2 core before regenerating');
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
