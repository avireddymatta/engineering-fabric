#!/usr/bin/env node
// Public-safe validation scenarios: a plain request, a small fixture project and (for most) a hidden-behaviour checker.
//   node run-scenario.mjs list
//   node run-scenario.mjs prepare <id> [--out <dir>]   copy the fixture to a scratch folder and print the prompt to give your agent
//   node run-scenario.mjs check <id> <dir>              run the checker against the agent's result, print {pass, fail[]}
// Nothing here calls a model or the network. Run your agent yourself, in the scratch folder, with the prompt, naming no skill.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const scenarios = JSON.parse(fs.readFileSync(path.join(here, 'scenarios.json'), 'utf8'));
const [cmd, id, arg] = process.argv.slice(2);
const find = (i) => scenarios.find((s) => s.id === i) || (console.log('unknown scenario ' + i), process.exit(2));
if (cmd === 'list') {
  for (const s of scenarios) console.log(`${s.id.padEnd(4)} fixture=${s.fixture.padEnd(9)} checker=${s.check ? 'yes' : 'no (judge by reading)'}  ${s.prompt.slice(0, 90)}`);
} else if (cmd === 'prepare') {
  const s = find(id);
  const out = process.argv.includes('--out') ? process.argv[process.argv.indexOf('--out') + 1] : fs.mkdtempSync(path.join(os.tmpdir(), `engineering-fabric-${s.id}-`));
  fs.cpSync(path.join(here, 'fixtures', s.fixture), out, { recursive: true });
  console.log(`fixture copied to: ${out}\n\nPrompt:\n${s.prompt}\n\nThen: node run-scenario.mjs check ${s.id} "${out}"`);
} else if (cmd === 'check') {
  const s = find(id);
  if (!s.check) { console.log('no automatic checker for this scenario: read what the agent did and judge it.'); process.exit(0); }
  const f = path.join(here, 'checks', s.check);
  const r = spawnSync(/\.py$/.test(f) ? 'python' : 'node', [f, path.resolve(arg)], { encoding: 'utf8' });
  console.log((r.stdout || r.stderr || '').trim());
} else console.log('usage: node run-scenario.mjs list | prepare <id> [--out dir] | check <id> <dir>');
