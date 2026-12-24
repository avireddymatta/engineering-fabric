// docs/CAPABILITIES.md must agree with the source: names, counts, and which skills run only by name.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path'; import { spawnSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..'), read = f => fs.readFileSync(path.join(root, f), 'utf8'), doc = read('docs/CAPABILITIES.md');
const plugins = JSON.parse(read('.claude-plugin/marketplace.json')).plugins.map(p => { const dir = p.source.replace(/^\.\//, ''), names = fs.readdirSync(path.join(root, dir, 'skills')); return { name: p.name, dir, names, byName: names.filter(n => /^disable-model-invocation:\s*true/m.test(read(`${dir}/skills/${n}/SKILL.md`))) }; });
test('the counts in the overview table are right', () => { // tools/check-docs.mjs checks the entry of each skill
  const [p] = plugins, count = (start) => Number(doc.split('\n').find((l) => l.startsWith('| [' + start))?.split('|')[2]);
  const adapted = p.names.filter((n) => fs.existsSync(path.join(root, p.dir, 'skills', n, 'LICENSE'))).length;
  assert.deepEqual([count('Skills for risks'), count('Skills for special work'), count('Reviewer'), count('Setup')], [p.names.length - adapted - p.byName.length, adapted, 1, p.byName.length]);
  assert.deepEqual(plugins.map((x) => x.dir), ['core']);
});
test('one agent that carries its own method', () => {
  assert.deepEqual(fs.readdirSync(path.join(root, 'core/agents')), ['qa-reviewer.md']);
  const agent = read('core/agents/qa-reviewer.md'); for (const row of ['good', 'bad', 'breaking', 'limits', 'people', 'neighbours']) assert.ok(agent.includes('\n| ' + row + ' | '), row);
});
test('the guidance names every skill Claude may choose, and the reviewer, and nothing else', () => {
  const text = read('core/hooks/guidance.md'), p = plugins[0], named = [...text.matchAll(/`([a-z-]+)`/g)].map((m) => m[1]).sort();
  assert.deepEqual(named, [...p.names.filter((n) => !p.byName.includes(n)), 'qa-reviewer'].sort());
});
test('README graphics are current and the README names the released version', () => {
  const r = spawnSync(process.execPath, [path.join(root, 'tools/build-readme-assets.mjs'), '--check'], { encoding: 'utf8' }); assert.equal(r.status, 0, r.stdout);
  const v = JSON.parse(read('core/.claude-plugin/plugin.json')).version; assert.ok(read('README.md').includes(v), v);
});
