// docs/CAPABILITIES.md must agree with the source: names, counts, and which skills run only by name.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path'; import { spawnSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..'), read = f => fs.readFileSync(path.join(root, f), 'utf8'), doc = read('docs/CAPABILITIES.md');
const plugins = JSON.parse(read('.claude-plugin/marketplace.json')).plugins.map(p => { const dir = p.source.replace(/^\.\//, ''), names = fs.readdirSync(path.join(root, dir, 'skills')); return { name: p.name, dir, names, byName: names.filter(n => /^disable-model-invocation:\s*true/m.test(read(`${dir}/skills/${n}/SKILL.md`))) }; });
test('every skill is listed and the counts per plugin are right', () => {
  for (const p of plugins) { const row = doc.split('\n').find(l => l.startsWith('|') && l.includes('`' + p.name + '`') && l.includes('`' + p.dir + '`')); assert.ok(row, p.name); assert.deepEqual(row.split('|').slice(3, 6).map(x => Number(x)), [p.names.length, p.names.length - p.byName.length, p.byName.length], p.name); for (const n of p.names) assert.ok(doc.includes('`' + n + '`'), n); }
  assert.ok(doc.includes(`${plugins.reduce((s, p) => s + p.names.length, 0)} skills`));
});
test('agents and hooks are where the page says', () => {
  const has = f => fs.existsSync(path.join(root, f)); assert.ok(has('core/agents/qa-reviewer.md') && has('packs/engineering-specialists/agents/worker.md')); assert.ok(!has('core/hooks'));
  assert.deepEqual(plugins.filter(p => has(p.dir + '/hooks')).map(p => p.name), ['engineering-fabric-specialists']);
});
test('README graphics are current and the README names the released version', () => {
  const r = spawnSync(process.execPath, [path.join(root, 'tools/build-readme-assets.mjs'), '--check'], { encoding: 'utf8' }); assert.equal(r.status, 0, r.stdout);
  const v = JSON.parse(read('core/.claude-plugin/plugin.json')).version; assert.ok(read('README.md').includes(v), v);
});
test('relative links in the product documents resolve', () => {
  const docs = ['README.md', 'SECURITY.md', 'CONTRIBUTING.md', 'core/README.md', ...fs.readdirSync(path.join(root, 'docs')).filter(f => f.endsWith('.md')).map(f => 'docs/' + f), ...plugins.slice(1).map(p => p.dir + '/README.md')];
  for (const d of docs) for (const m of read(d).matchAll(/(?:\]\(|(?:src|srcset|href)=")(?!https?:|#|mailto:)([^)#\s"]+)/g)) assert.ok(fs.existsSync(path.join(root, path.dirname(d), m[1])), d + ' -> ' + m[1]);
});
