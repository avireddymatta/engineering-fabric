#!/usr/bin/env node
// Runs every release check and exits 1 if any fails. Usage: node tools/validate-release.mjs [--terms <file>]
import { spawnSync } from 'node:child_process';
import { readFileSync, readdirSync, existsSync, writeFileSync, mkdtempSync } from 'node:fs';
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
results.push(run('regression tests (Node)', ['--test', ...readdirSync(join(root, 'tools/tests')).filter((f) => f.endsWith('.test.mjs')).map((f) => join('tools', 'tests', f))]));
results.push(run('probe self-test', ['tools/probes/selftest/run-selftest.mjs']));
results.push(run('metric and forecast script self-test', ['core/skills/ai-and-analytics/scripts/selftest.mjs']));
results.push(run('self-contained plugin', ['tools/check-package.mjs']));
results.push(run('no dangling skill references', ['tools/check-references.mjs']));
results.push(run('documents agree with the source', ['tools/check-docs.mjs']));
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
// The marketplace lists exactly the plugin that is here, and nothing else can be installed from it.
const market = JSON.parse(readFileSync(join(root, '.claude-plugin/marketplace.json'), 'utf8')).plugins;
const plugin = JSON.parse(readFileSync(join(root, 'core/.claude-plugin/plugin.json'), 'utf8'));
const packaged = market.length === 1 && market[0].source === './core' && market[0].name === plugin.name && !plugin.hooks && !plugin.mcpServers && !plugin.dependencies;
console.log(`${packaged ? 'PASS' : 'FAIL'}  packaging: one plugin, ${plugin.name} ${plugin.version}, no servers or dependencies`);
results.push(packaged);
process.exit(results.every(Boolean) ? 0 : 1);
