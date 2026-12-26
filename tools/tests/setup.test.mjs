// Regression tests for the setup skill's scripts (D1, D2, D24, D25, D27). CLAUDE_CONFIG_DIR is always a temp folder.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { at, node, tmp, write } from './helpers.mjs';

const script = at('core', 'skills', 'setup', 'scripts', 'orchestration.mjs');
const doctor = at('core', 'skills', 'setup', 'scripts', 'doctor.mjs');
const BEGIN = '<!-- engineering-fabric:orchestration v1. -->';
const END = '<!-- end engineering-fabric:orchestration -->';

function setup(t, content) {
  const cfg = tmp(t, 'cfg');
  const file = path.join(cfg, 'CLAUDE.md');
  if (content !== undefined) write(file, content);
  const go = (...args) => node([script, ...args], { env: { ...process.env, CLAUDE_CONFIG_DIR: cfg }, cwd: cfg });
  return { cfg, file, go, read: () => fs.readFileSync(file, 'utf8') };
}

test('D1: a marker quoted in prose never costs the user any text', (t) => {
  const mine = 'Note: the block starts with <!-- engineering-fabric:orchestration\nKEEP-ME\n';
  const s = setup(t, mine);
  for (let i = 0; i < 2; i++) assert.equal(s.go('add', '--apply').status, 0);
  assert.ok(s.read().startsWith(mine), s.read());
  assert.equal(s.go('remove', '--apply').status, 0);
  assert.equal(s.read(), mine);
});

for (const [name, content] of [
  ['a begin marker without its end', `mine\n${BEGIN}\nKEEP-ME\n`],
  ['an end marker without its begin', `mine\n${END}\nKEEP-ME\n`],
  ['a duplicated block', `${BEGIN}\nold\n${END}\nKEEP-ME\n${BEGIN}\nold\n${END}\n`],
  ['markers in a code block', `\`\`\`\n${BEGIN}\nKEEP-ME\n${END}\n\`\`\`\n`],
  ['markers in the wrong order', `${END}\nKEEP-ME\n${BEGIN}\n`],
]) {
  test(`D1: ${name}: nothing changes, the reason is given, exit non-zero`, (t) => {
    const s = setup(t, content);
    for (const action of ['add', 'remove']) {
      const r = s.go(action, '--apply');
      assert.notEqual(r.status, 0, r.stdout);
      assert.match(r.stderr, /Nothing was changed/);
      assert.equal(s.read(), content);
    }
  });
}

test('D2: a read-only CLAUDE.md does not block later applies', (t) => {
  const s = setup(t, 'mine\n');
  write(s.file + '.fabric-backup', 'older');
  fs.chmodSync(s.file, 0o444);
  t.after(() => { try { fs.chmodSync(s.file, 0o644); } catch { /* gone */ } });
  if (process.getuid?.() !== 0) {
    const first = s.go('add', '--apply');
    assert.notEqual(first.status, 0);
    assert.doesNotMatch(first.stderr, /\n\s+at /, 'a message, not a stack trace');
  }
  fs.chmodSync(s.file, 0o644);
  const again = s.go('add', '--apply');
  assert.equal(again.status, 0, again.stderr);
  assert.match(s.read(), /Engineering Fabric/);
  assert.equal(s.go('remove', '--apply').status, 0);
});

test('D24: --config is honoured and unknown flags are refused', (t) => {
  const s = setup(t);
  const other = tmp(t, 'other');
  assert.equal(s.go('add', '--config', other, '--apply').status, 0);
  assert.ok(fs.existsSync(path.join(other, 'CLAUDE.md')));
  assert.ok(!fs.existsSync(s.file));
  assert.equal(s.go('add', '--aply').status, 2);
  assert.equal(s.go('add', '--target', 'project', '--dir').status, 2);
});

test('D27: an update keeps the block where it is and leaves CRLF, LF and BOM bytes alone', (t) => {
  const head = '\uFEFFtop\r\nlf-line\n';
  const tail = '\r\nbelow the block\r\n';
  const s = setup(t, `${head}${BEGIN}\r\nstale\r\n${END}\r\n${tail}`);
  assert.equal(s.go('add', '--apply').status, 0);
  assert.ok(s.read().startsWith(head), JSON.stringify(s.read().slice(0, 60)));
  assert.ok(s.read().endsWith(tail), JSON.stringify(s.read().slice(-60)));
  assert.match(s.go('add').stdout, /no change/);
});

test('a UTF-16 CLAUDE.md is left alone', (t) => {
  const s = setup(t, Buffer.from('\uFEFFmine\n', 'utf16le'));
  const before = fs.readFileSync(s.file);
  assert.notEqual(s.go('add', '--apply').status, 0);
  assert.deepEqual(fs.readFileSync(s.file), before);
});

test('D25: doctor reads settings.json with a BOM and warns about an invalid one', (t) => {
  const cfg = tmp(t, 'doc');
  const settings = path.join(cfg, 'settings.json');
  write(settings, '\uFEFF{"enabledPlugins":{"other@x":true}}');
  assert.match(node([doctor, '--config', cfg]).stdout, /other than Engineering Fabric: 1/);
  write(settings, '{broken');
  assert.match(node([doctor, '--config', cfg]).stdout, /WARNING: .*settings\.json is not readable JSON/);
});

test('doctor says when the CLAUDE.md block is old, and when it is a second copy', (t) => {
  const run = (body) => { const cfg = tmp(t, 'cfg'); write(path.join(cfg, 'CLAUDE.md'), body); return node([doctor], { env: { ...process.env, CLAUDE_CONFIG_DIR: cfg }, cwd: cfg }).stdout; };
  const block = `${BEGIN}\n${fs.readFileSync(at('core', 'hooks', 'guidance.md'), 'utf8').trim()}\n${END}\n`;
  assert.match(run(`${BEGIN}\ninvoke the \`engineering-workflow\` skill first\n${END}\n`), /user CLAUDE\.md: present and OUTDATED/);
  assert.match(run(`${BEGIN}\n- Asked to test something: \`testing\`.\n${END}\n`), /user CLAUDE\.md: present and OUTDATED/);
  assert.match(run('I once used engineering-workflow.\n' + block), /user CLAUDE\.md: present, a second copy/);
  assert.match(run('mine\r\n' + block.replace(/\r?\n/g, '\r\n')), /user CLAUDE\.md: present, a second copy/);
});

test('the block of 0.2 is replaced: the removed skills leave, the user\'s own text stays', (t) => {
  const old = `${BEGIN}\n## Engineering Fabric\n\n- Load a skill: \`security\`, \`ui-engineering\`.\n- Asked to test something: \`testing\`.\n${END}\n`;
  const s = setup(t, 'before\n\n' + old + '\nafter\n');
  assert.equal(s.go('add', '--apply').status, 0);
  assert.doesNotMatch(s.read(), /ui-engineering|\`testing\`/);
  assert.ok(s.read().startsWith('before\n\n') && s.read().endsWith('\nafter\n'));
  assert.equal(s.go('remove', '--apply').status, 0);
  assert.equal(s.read(), 'before\n\nafter\n');
});

test('doctor names older plugins that no longer exist, enabled or only installed', (t) => {
  const cfg = tmp(t, 'old');
  write(path.join(cfg, 'settings.json'), '{"enabledPlugins":{"engineering-fabric@engineering-fabric":true,"engineering-fabric-design@engineering-fabric":true}}');
  write(path.join(cfg, 'plugins', 'installed_plugins.json'), '{"plugins":{"engineering-fabric@engineering-fabric":[],"engineering-fabric-style@engineering-fabric":[]}}');
  assert.match(node([doctor, '--config', cfg]).stdout, /still installed or enabled: engineering-fabric-design@engineering-fabric, engineering-fabric-style@engineering-fabric\n/);
});

test('doctor reports cut lines, dead links and a full memory index, and is quiet about a healthy one', (t) => {
  const cfg = tmp(t, 'mem'); const project = tmp(t, 'my_app');
  const memory = path.join(cfg, 'projects', project.replace(/[^A-Za-z0-9]/g, '-'), 'memory');
  const run = (index) => { write(path.join(memory, 'MEMORY.md'), index); return node([doctor, '--config', cfg, '--project', project]).stdout; };
  write(path.join(memory, 'a.md'), 'note');
  const bad = run('- [A](a.md): decide yourself, do not\u2026\n- [B](gone.md): keep answers...\n- [C](https://example.com/x.md): fine\n');
  assert.match(bad, /2 lines end in/); assert.match(bad, /missing notes: gone\.md\n/);
  assert.doesNotMatch(run('- [A](a.md): decide yourself\n'), /lines end in|missing notes|close to or over/);
  assert.match(run('- [A](a.md): x\n'.repeat(201)), /close to or over/);
});

test('doctor says whether the project names its crew file', (t) => {
  const cfg = tmp(t, 'crew'); const project = tmp(t, 'app');
  const run = () => node([doctor, '--config', cfg, '--project', project]).stdout;
  assert.match(run(), /crew file: none found/);
  write(path.join(project, 'docs', 'crew.md'), 'people');
  assert.match(run(), /do not name it/);
  write(path.join(project, 'AGENTS.md'), '- People: `docs/crew.md`\n');
  assert.match(run(), /crew file: named/);
});

test('doctor says the block is needed when hooks are switched off', (t) => {
  const cfg = tmp(t, 'off');
  write(path.join(cfg, 'settings.json'), '{"disableAllHooks":true}');
  write(path.join(cfg, 'CLAUDE.md'), `${BEGIN}\n${fs.readFileSync(at('core', 'hooks', 'guidance.md'), 'utf8').trim()}\n${END}\n`);
  const out = node([doctor, '--config', cfg]).stdout;
  assert.match(out, /disableAllHooks/); assert.match(out, /present, needed because hooks are off/);
});
