// Regression test for packs/engineering-specialists/hooks/engineering-gate.mjs. No model calls, no network.
// Usage: node tools/test-gate.mjs     Exit 0 when every case behaves as expected.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const gate = path.join(root, 'packs', 'engineering-specialists', 'hooks', 'engineering-gate.mjs');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gate-test-'));
const A = (...c) => ({ type: 'assistant', message: { content: c } });
const txt = (s) => ({ type: 'text', text: s });
const skill = (n) => ({ type: 'tool_use', name: 'Skill', input: { skill: n } });
const transcript = (name, entries) => { const p = path.join(dir, name + '.jsonl'); fs.writeFileSync(p, entries.map((e) => JSON.stringify(e)).join('\n')); return p; };
let ok = 0, bad = 0;
const sessions = [];
// the gate is opt-in; the cases below run it switched on
const env = { ...process.env, FABRIC_GATE: 'on' };
delete env.FABRIC_GATE_LOG;
delete env.CLAUDE_PROJECT_DIR;
function run(label, mode, tr, tool, ti, expect, extra = {}) {
  const inp = { session_id: 'gt' + Math.random().toString(36).slice(2), transcript_path: tr, tool_name: tool, tool_input: ti, ...extra };
  sessions.push(inp.session_id);
  const r = spawnSync('node', [gate, mode], { input: JSON.stringify(inp), encoding: 'utf8', env });
  const got = r.stdout.includes('"deny"') ? 'deny' : 'allow';
  if (got === expect) ok++; else bad++;
  console.log((got === expect ? 'ok   ' : 'FAIL ') + label + ' => ' + got + (got === expect ? '' : ` (expected ${expect})`));
  return inp;
}
try {
  const none = transcript('none', [A(txt('hello'))]);
  const t0 = transcript('t0', [A(txt('Levels 0/0/0 (T0): a rename.'))]);
  const a2 = transcript('a2', [A(txt('Levels A2/C0/D0 (T2): R2 money'), skill('engineering-fabric:engineering-workflow'))]);
  const a2s = transcript('a2s', [A(txt('Levels A2/C0/D0 (T2): R2 money'), skill('engineering-fabric:engineering-workflow'), skill('engineering-fabric:security'), skill('engineering-fabric:testing'))]);
  const sec = transcript('sec', [A(txt('Levels 0/0/0 (T0)'), skill('security'))]);
  const edit = (s) => ({ file_path: 'src/a.js', new_string: s });
  run('rule 1 (levels mode): no levels line before a source edit -> deny', 'levels', none, 'Edit', edit('x'), 'deny');
  run('rule 1: levels line stated (T0) -> allow', 'levels', t0, 'Edit', edit('x'), 'allow');
  run('rule 2: assurance 2 and no depth skill -> deny', 'levels', a2, 'Edit', edit('x'), 'deny');
  run('rule 2: assurance 2 with security and testing loaded -> allow', 'levels', a2s, 'Edit', edit('x'), 'allow');
  run('markdown and text files are never gated', 'levels', none, 'Write', { file_path: 'docs/notes.md', content: 'x' }, 'allow');
  run('read-only shell is never gated', 'levels', none, 'Bash', { command: 'ls src && cat a.js' }, 'allow');
  run('shell write to a file is gated', 'levels', none, 'Bash', { command: 'echo hi > src/a.js' }, 'deny');
  run('git commit is not gated', 'levels', none, 'Bash', { command: 'git commit -m x' }, 'allow');
  run('a worker (agent_id present) is never gated', 'levels', none, 'Edit', edit('x'), 'allow', { agent_id: 'w1' });
  run('rule 3: T0 declared but the edit touches tenant scope -> deny (content mode)', 'content', t0, 'Edit', edit('if (o.tenant !== user.tenant) throw'), 'deny');
  run('rule 3: same edit in levels mode -> allow (rule 3 off)', 'levels', t0, 'Edit', edit('if (o.tenant !== user.tenant) throw'), 'allow');
  run('rule 3: a plain rename has no risk words -> allow', 'content', t0, 'Edit', edit('function orderTotal(items) {}'), 'allow');
  run('rule 3: tenant edit with security already loaded -> allow', 'content', sec, 'Edit', edit('tenant check'), 'allow');
  run('rule 3: money edit with no testing skill -> deny', 'content', t0, 'Write', { file_path: 'src/refund.js', content: 'function refund(amount) {}' }, 'deny');
  run('rule 3: schema change with no database-change skill -> deny', 'content', t0, 'Write', { file_path: 'db/001.sql', content: 'ALTER TABLE orders ADD COLUMN x int;' }, 'deny');
  run('rule 3: an LLM call with no intelligence skill loaded -> deny', 'content', t0, 'Write', { file_path: 'src/assist.js', content: 'const r = await client.messages.create({ model, system_prompt })' }, 'deny');
  run('rule 3: a KPI calculation with no intelligence skill loaded -> deny', 'content', t0, 'Write', { file_path: 'src/kpi.js', content: 'function kpiOnTimeRate(rows) {}' }, 'deny');
  run('rule 3: a dashboard CSS tweak is not an intelligence change -> allow', 'content', t0, 'Edit', edit('.dashboard { padding: 8px }'), 'allow');
  run('rule 3: intelligence skill already loaded -> allow', 'content', transcript('ine', [A(txt('Levels 0/0/0 (T0)'), skill('engineering-fabric:intelligence-native-engineering'))]), 'Write', { file_path: 'src/kpi.js', content: 'function kpiOnTimeRate(rows) {}' }, 'allow');
  const s = run('once only: first call denies', 'levels', none, 'Edit', edit('x'), 'deny');
  const again = spawnSync('node', [gate, 'levels'], { input: JSON.stringify({ ...s, tool_input: edit('y') }), encoding: 'utf8', env });
  const loops = again.stdout.includes('"deny"');
  if (loops) bad++; else ok++;
  console.log((loops ? 'FAIL ' : 'ok   ') + 'once only: the second call in the same session is allowed (no loop)');
  const off = (label, value) => {
    const e = { ...env, FABRIC_GATE: value };
    if (value === undefined) delete e.FABRIC_GATE;
    const r = spawnSync('node', [gate, 'levels'], { input: JSON.stringify({ session_id: 'gt-off', transcript_path: none, tool_name: 'Edit', tool_input: edit('x') }), encoding: 'utf8', env: e });
    const quiet = r.status === 0 && !r.stdout;
    if (quiet) ok++; else bad++;
    console.log((quiet ? 'ok   ' : 'FAIL ') + label);
  };
  off('off by default: FABRIC_GATE unset does nothing', undefined);
  off('FABRIC_GATE=off does nothing', 'off');
  const project = path.join(dir, 'project');
  const inProject = { cwd: project };
  const write = (file_path) => ({ file_path, content: 'x' });
  run('a source file inside the project is gated', 'levels', none, 'Write', write(path.join(project, 'src', 'a.js')), 'deny', inProject);
  run('a file outside the project is not gated', 'levels', none, 'Write', write(path.join(dir, 'elsewhere', 'a.js')), 'allow', inProject);
  run('a temp folder inside the project is not gated', 'levels', none, 'Write', write(path.join(project, 'tmp', 'a.js')), 'allow', inProject);
  for (const f of ['page.html', 'site.css', 'logo.svg', 'deck.pptx', 'report.docx']) run(`${f} is not gated`, 'levels', none, 'Write', write(path.join(project, f)), 'allow', inProject);
  const sh = (command, expect, label) => run(label, 'levels', none, 'Bash', { command }, expect, inProject);
  sh('echo tenant >> src/a.js && git status', 'deny', 'a write followed by git status is gated');
  sh('git log --oneline > out.js', 'deny', 'git output redirected into a source file is gated');
  sh('echo "tenant -> user"', 'allow', 'an arrow inside quotes is not a write');
  sh('git commit -m "a > b"', 'allow', 'a ">" inside a commit message is not a write');
  sh('npm test > /dev/null 2>&1', 'allow', 'output to /dev/null is not a change');
  sh('echo x > /tmp/scratch.js', 'allow', 'a redirect into /tmp is not gated');
  sh('bash -c "echo x > src/a.js"', 'deny', 'a write inside bash -c is gated');
  sh('sed -i s/a/b/ src/a.js', 'deny', 'sed -i on a source file is gated');
  sh('echo x | tee notes.md', 'allow', 'tee into a document is not gated');
  const unreadable = run('unreadable transcript fails open (allow)', 'levels', path.join(dir, 'missing.jsonl'), 'Edit', edit('x'), 'allow');
} finally {
  fs.rmSync(dir, { recursive: true, force: true });
  for (const id of sessions) fs.rmSync(path.join(os.tmpdir(), `fabric-gate-${id}.json`), { force: true });
}
console.log(`\n${ok} of ${ok + bad} gate cases behaved as expected (tools/test-gate.mjs)`);
process.exit(bad ? 1 : 0);
