// Regression tests for the two hooks (D15, D16, D17, D18, D28 and the gate's opt-in default).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { at, node, tmp, write } from './helpers.mjs';

const gate = at('packs', 'engineering-specialists', 'hooks', 'engineering-gate.mjs');
const guard = at('packs', 'engineering-specialists', 'hooks', 'worker-guard.mjs');
const transcript = (dir) => write(path.join(dir, 't.jsonl'), JSON.stringify({ type: 'assistant', message: { content: [{ type: 'text', text: 'hello' }] } }));

function ask(t, input, gateEnv = 'on', extraEnv = {}) {
  const dir = tmp(t, 'gate');
  const session = 'ht' + path.basename(dir).replace(/\W/g, '');
  const state = path.join(path.dirname(dir), `fabric-gate-${session}.json`);
  t.after(() => fs.rmSync(state, { force: true }));
  const env = { ...process.env, ...extraEnv };
  delete env.CLAUDE_PROJECT_DIR;
  if (gateEnv === null) delete env.FABRIC_GATE; else env.FABRIC_GATE = gateEnv;
  const body = { session_id: session, cwd: path.join(dir, 'p'), transcript_path: transcript(dir), ...input };
  return node([gate, 'levels'], { input: JSON.stringify(body), env });
}
const edit = { tool_name: 'Edit', tool_input: { file_path: 'src/a.js', new_string: 'x' } };
const bash = (command) => ({ tool_name: 'Bash', tool_input: { command } });
const denied = (r) => r.stdout.includes('"deny"');

test('gate: off unless FABRIC_GATE=on', (t) => {
  assert.equal(denied(ask(t, edit, null)), false);
  assert.equal(denied(ask(t, edit, 'off')), false);
  assert.equal(denied(ask(t, edit, 'on')), true);
});

test('D15: FABRIC_GATE_LOG writes a line', (t) => {
  const log = path.join(tmp(t), 'gate.log');
  ask(t, edit, 'on', { FABRIC_GATE_LOG: log });
  assert.match(fs.readFileSync(log, 'utf8'), /"decision":"deny"/);
});

test('D16: a write is not hidden by git words, and a quoted arrow is not a write', (t) => {
  assert.equal(denied(ask(t, bash('echo tenant >> src/a.js && git status'))), true);
  assert.equal(denied(ask(t, bash('git log --oneline > out.js'))), true);
  assert.equal(denied(ask(t, bash('echo "tenant -> user"'))), false);
});

test('gate: paths outside the project, temp and document-like files are ignored', (t) => {
  for (const f of ['../elsewhere/a.js', 'tmp/a.js', 'a.html', 'a.css', 'a.svg', 'a.pptx']) {
    assert.equal(denied(ask(t, { tool_name: 'Write', tool_input: { file_path: f, content: 'x' } })), false, f);
  }
});

test('gate: an unreadable transcript is reported once on stderr', (t) => {
  const r = ask(t, { ...edit, transcript_path: path.join(tmp(t), 'missing.jsonl') });
  assert.equal(r.status, 0);
  assert.match(r.stderr, /cannot read the session transcript/);
});

test('D18: input "null" crashes neither hook', (t) => {
  for (const hook of [gate, guard]) {
    const r = node([hook], { input: 'null', env: { ...process.env, FABRIC_GATE: 'on' } });
    assert.equal(r.status, 0, hook + r.stderr);
  }
});

test('D17, D28: worker-guard cases', () => {
  const cases = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'test-worker-guard.mjs');
  const r = node([cases, guard]);
  assert.equal(r.status, 0, r.stdout.slice(-3000));
});
