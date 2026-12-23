// Regression tests for the design pack's Node scripts, the release tools and the corrected skill texts.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { at, node, tmp, write } from './helpers.mjs';

const pack = (...p) => at('packs', 'design-studio', 'skills', ...p);
const read = (...p) => fs.readFileSync(at(...p), 'utf8');
const skill = (name, file = 'SKILL.md') => fs.readFileSync(pack(name, file), 'utf8');
const tokens = JSON.stringify({ primitive: { color: { blue: { 500: { $value: '#0000ff' } } } } });

// fs.cpSync itself crashes on non-ASCII paths in some Node versions on Windows.
function copy(from, to) {
  if (!fs.statSync(from).isDirectory()) return void fs.copyFileSync(from, to);
  fs.mkdirSync(to, { recursive: true });
  for (const n of fs.readdirSync(from)) if (n !== '__pycache__') copy(path.join(from, n), path.join(to, n));
}
function checkout(t, folder, parts) {
  const dir = path.join(tmp(t, 'co'), folder);
  fs.mkdirSync(dir);
  for (const p of parts) copy(at(p), path.join(dir, p));
  return dir;
}

test('D12: generate-tokens keeps an existing file unless forced', (t) => {
  const dir = tmp(t);
  write(path.join(dir, 'o.json'), tokens);
  const out = write(path.join(dir, 't.css'), 'SENTINEL');
  const gen = (...a) => node([pack('design-system', 'scripts', 'generate-tokens.cjs'), '--config', 'o.json', '-o', 't.css', ...a], { cwd: dir });
  assert.notEqual(gen().status, 0);
  assert.equal(fs.readFileSync(out, 'utf8'), 'SENTINEL');
  assert.equal(gen('--force').status, 0);
  assert.notEqual(fs.readFileSync(out, 'utf8'), 'SENTINEL');
});

test('D13: sync-brand-to-tokens --help or a typo writes nothing', (t) => {
  const dir = tmp(t);
  copy(pack('brand', 'references', 'brand-guideline-template.md'), write(path.join(dir, 'docs', 'brand-guidelines.md'), ''));
  const sync = (...a) => node([pack('brand', 'scripts', 'sync-brand-to-tokens.cjs'), ...a], { cwd: dir });
  assert.equal(sync('--help').status, 0);
  assert.equal(sync('--dryrun').status, 2);
  assert.ok(!fs.existsSync(path.join(dir, 'assets')));
  assert.equal(sync().status, 0);
  write(path.join(dir, 'assets', 'design-tokens.css'), 'SENTINEL');
  assert.equal(sync('--force').status, 0);
  assert.notEqual(fs.readFileSync(path.join(dir, 'assets', 'design-tokens.css'), 'utf8'), 'SENTINEL', 'a forced sync still rebuilds the CSS');
});

test('D26: wrong arguments give a message, not a stack trace', (t) => {
  const dir = tmp(t);
  write(path.join(dir, 'a.css'), 'a{}');
  for (const args of [
    [pack('design-system', 'scripts', 'validate-tokens.cjs'), '--dir', 'a.css'],
    [pack('brand', 'scripts', 'extract-colors.cjs'), '--palette', '--brand-file'],
  ]) {
    const r = node(args, { cwd: dir });
    assert.notEqual(r.status, 0);
    assert.doesNotMatch(r.stderr, /\n\s+at /, args[0]);
    assert.match(r.stderr, /--dir must be a folder|--brand-file needs a path/);
  }
});

test('D3: lint checks the skills when its path has a space or a non-ASCII letter', (t) => {
  const dir = checkout(t, 'sp ace é', ['core', 'packs', 'tools']);
  const r = node([path.join(dir, 'tools', 'lint-skills.mjs')]);
  assert.match(r.stdout, /skills checked: [1-9]/, r.stdout + r.stderr);
});

test('D3: lint fails when it finds nothing to check', (t) => {
  const dir = checkout(t, 'empty', ['tools']);
  fs.mkdirSync(path.join(dir, 'core', 'skills'), { recursive: true });
  fs.mkdirSync(path.join(dir, 'packs'));
  const r = node([path.join(dir, 'tools', 'lint-skills.mjs')]);
  assert.notEqual(r.status, 0, r.stdout);
  assert.match(r.stdout, /nothing was checked/);
});

test('D23: the directory build works in a non-ASCII path', { skip: 'directory edition is frozen at 0.1.0 while the appeal is open; its rewrite rules must be redone for the 0.2 core' }, (t) => {
  const dir = checkout(t, '日 é', ['core', 'directory', 'tools']);
  const r = node([path.join(dir, 'tools', 'build-directory.mjs'), '--check']);
  assert.equal(r.status, 0, r.stdout + r.stderr);
});

test('release check: PROVENANCE.json is not rewritten when only the time would change', (t) => {
  const dir = checkout(t, 'prov', ['core', 'packs', 'tools', 'upstream']);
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

test('D20: tool texts name tools/, the folder the files are in', () => {
  for (const f of ['test-gate.mjs', 'upstream-check.mjs']) assert.doesNotMatch(read('tools', f), /scripts\/(test-gate|upstream)/, f);
});

test('D14: design-system does not claim that --fix rewrites', () => {
  assert.doesNotMatch(skill('design-system'), /--fix` rewrites/);
});

test('texts: slides gives the JSON shape and the print rule', () => {
  assert.match(skill('slides'), /"slides": \[/);
  assert.match(skill('slides'), /one slide on each page/);
  assert.doesNotMatch(skill('slides'), /computed from where the skill is installed/);
});

test('texts: design-studio counts the data files that are there', () => {
  const data = fs.readdirSync(pack('ui-ux-pro-max', 'data'), { recursive: true }).map(String);
  const count = (ext) => data.filter((f) => f.endsWith(ext)).length;
  assert.ok(skill('design-studio').includes(`${count('.csv')} CSV tables and ${count('.json')} JSON files`));
});

test('texts: nothing offers the Google Fonts data that is not shipped', () => {
  assert.doesNotMatch(skill('ui-ux-pro-max').match(/^description:.*$/m)[0], /Google Fonts/);
  assert.doesNotMatch(skill('ui-ux-pro-max', 'references/full-workflow.md'), /google-fonts/);
});
