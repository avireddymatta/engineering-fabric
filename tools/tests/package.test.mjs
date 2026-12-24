// The plugin must work by itself, and the check for that must notice when it does not.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { at, node, tmp } from './helpers.mjs';
const check = at('tools', 'check-package.mjs');
const broken = (t, change) => { const d = path.join(tmp(t, 'pkg'), 'core'); fs.cpSync(at('core'), d, { recursive: true }); change(d); return node([check, d]); };
const edit = (f, fn) => fs.writeFileSync(f, fn(fs.readFileSync(f, 'utf8')));

test('the plugin alone passes, from any folder', (t) => { const r = broken(t, () => {}); assert.equal(r.status, 0, r.stdout); });
for (const [name, change, says] of [
  ['a hook that runs a program', (d) => edit(path.join(d, 'hooks', 'hooks.json'), (s) => s.replace('cat ', 'node ')), /only print/],
  ['a hook that also fires on resume', (d) => edit(path.join(d, 'hooks', 'hooks.json'), (s) => s.replace('startup|clear', 'startup|resume|clear')), /startup, clear and compact/],
  ['a hook for subagents', (d) => edit(path.join(d, 'hooks', 'hooks.json'), (s) => s.replace('"SessionStart": [', '"SubagentStart": [], "SessionStart": [')), /only SessionStart/],
  ['guidance that would be cut', (d) => edit(path.join(d, 'hooks', 'guidance.md'), (s) => s + 'x'.repeat(9000)), /cuts it/],
  ['a Copilot rule that differs from the guidance', (d) => edit(path.join(d, 'hooks', 'guidance.md'), (s) => s + 'one more line\n'), /exact copy/],
  ['a missing Copilot rule', (d) => fs.rmSync(path.join(d, 'rules'), { recursive: true }), /rules\/ must hold/],
  ['a missing outside skill', (d) => fs.rmSync(path.join(d, 'skills', 'crewai'), { recursive: true }), /crewai/],
  ['a missing licence', (d) => fs.rmSync(path.join(d, 'skills', 'diagnosing-bugs', 'LICENSE')), /LICENSE/],
  ['a path to one computer', (d) => edit(path.join(d, 'hooks', 'guidance.md'), (s) => s + 'see C:' + '/Users/' + 'someone/notes\n'), /C:\/Users/],
]) test(`refused: ${name}`, (t) => { const r = broken(t, change); assert.equal(r.status, 1); assert.match(r.stdout, says); });

test('the guidance keeps what the product promises', () => {
  const g = fs.readFileSync(at('core', 'hooks', 'guidance.md'), 'utf8');
  for (const s of ['Quality, reliability and correctness are the objective', 'Simple work stays simple', "project's own instructions and conventions win", 'Install or connect nothing without a yes', 'A subagent does not see this text']) assert.ok(g.includes(s), s);
});
