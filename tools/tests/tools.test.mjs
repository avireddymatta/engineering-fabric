// Regression tests for the release tools.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { at, node, tmp, write } from './helpers.mjs';

// fs.cpSync itself crashes on non-ASCII paths in some Node versions on Windows.
function copy(from, to) {
  if (!fs.statSync(from).isDirectory()) return void fs.copyFileSync(from, to);
  fs.mkdirSync(to, { recursive: true });
  for (const n of fs.readdirSync(from)) copy(path.join(from, n), path.join(to, n));
}
function checkout(t, folder, parts) {
  const dir = path.join(tmp(t, 'co'), folder);
  fs.mkdirSync(dir);
  for (const p of parts) copy(at(p), path.join(dir, p));
  return dir;
}

test('D3: lint checks the skills when its path has a space or a non-ASCII letter', (t) => {
  const dir = checkout(t, 'sp ace é', ['core', 'tools']);
  const r = node([path.join(dir, 'tools', 'lint-skills.mjs')]);
  assert.match(r.stdout, /skills checked: [1-9]/, r.stdout + r.stderr);
});

test('D3: lint fails when it finds nothing to check', (t) => {
  const dir = checkout(t, 'empty', ['tools']);
  fs.mkdirSync(path.join(dir, 'core', 'skills'), { recursive: true });
  const r = node([path.join(dir, 'tools', 'lint-skills.mjs')]);
  assert.notEqual(r.status, 0, r.stdout);
  assert.match(r.stdout, /nothing was checked/);
});

test('the reference check fails on a missing file, an unknown skill and a removed part', (t) => {
  const dir = checkout(t, 'refs', ['core', 'tools']);
  const check = () => node([path.join(dir, 'tools', 'check-references.mjs')]);
  assert.equal(check().status, 0, check().stdout);
  const agent = path.join(dir, 'core', 'agents', 'qa-reviewer.md'), was = fs.readFileSync(agent, 'utf8');
  for (const bad of ['see `references/not-there.md`', 'load the `nothing-here` skill', 'then `ui-engineering`', 'invoke the `testing` skill']) {
    write(agent, was + bad + '\n');
    assert.equal(check().status, 1, bad);
  }
});

test('PROVENANCE.json is not rewritten when only the time would change', (t) => {
  const dir = checkout(t, 'prov', ['core', 'tools', 'upstream']);
  const file = path.join(dir, 'upstream', 'PROVENANCE.json');
  const build = () => assert.equal(node([path.join(dir, 'tools', 'build-provenance.mjs'), '--quiet']).status, 0);
  build();
  const old = JSON.parse(fs.readFileSync(file, 'utf8'));
  fs.writeFileSync(file, JSON.stringify({ ...old, generated: '2000-01-01T00:00:00.000Z' }));
  const before = fs.readFileSync(file, 'utf8');
  build();
  assert.equal(fs.readFileSync(file, 'utf8'), before);
  fs.writeFileSync(file, JSON.stringify({ ...old, skills: {} }));
  build();
  assert.ok(Object.keys(JSON.parse(fs.readFileSync(file, 'utf8')).skills).length > 0, 'a real change is still written');
});

test('licences: only the two SQL files count as copied, and each used source is pinned with its licence', () => {
  const prov = JSON.parse(fs.readFileSync(at('upstream', 'PROVENANCE.json'), 'utf8')), pins = JSON.parse(fs.readFileSync(at('upstream', 'sources.json'), 'utf8')).sources;
  const rows = Object.values(prov.skills).flatMap((s) => s.sources);
  assert.deepEqual(rows.filter((r) => r.how === 'copied-verbatim').map((r) => r.source).sort(), ['affaan-m-ecc', 'affaan-m-ecc', 'crewaiinc-skills', 'obra-superpowers']);
  assert.deepEqual([...new Set(rows.map((r) => r.source))].sort(), Object.keys(pins).sort());
  const notices = fs.readFileSync(at('THIRD_PARTY_NOTICES.md'), 'utf8');
  for (const f of fs.readdirSync(at('licenses'))) assert.ok(notices.includes('licenses/' + f), f);
  for (const m of notices.matchAll(/`(licenses\/[^`]+)`/g)) assert.ok(m[1] === 'licenses/' || fs.existsSync(at(m[1])), m[1]);
});
