#!/usr/bin/env node
// Add or remove Engineering Fabric's marked orchestration block in a CLAUDE.md. Dry run unless --apply.
// Usage: node orchestration.mjs add|remove --target user|project [--dir <project dir>] [--apply]
// Touches only the text between its own markers. Never reads or writes anything else.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const action = args[0];
const opt = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const apply = args.includes('--apply');
const target = opt('--target') || 'user';
if (!['add', 'remove'].includes(action) || !['user', 'project'].includes(target)) {
  console.log('usage: node orchestration.mjs add|remove --target user|project [--dir <project dir>] [--apply]');
  process.exit(2);
}
const here = path.dirname(fileURLToPath(import.meta.url));
const block = fs.readFileSync(path.join(here, '..', 'references', 'orchestration.md'), 'utf8').replace(/\r\n/g, '\n').trimEnd();
const cfg = process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), '.claude');
const file = target === 'user' ? path.join(cfg, 'CLAUDE.md') : path.join(path.resolve(opt('--dir') || process.cwd()), 'CLAUDE.md');
const old = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
const crlf = old.includes('\r\n');
const re = /<!-- engineering-fabric:orchestration[\s\S]*?<!-- end engineering-fabric:orchestration -->\r?\n?/;
const stripped = old.replace(/\r\n/g, '\n').replace(re, '').trimEnd();
let next = action === 'remove' ? stripped + (stripped ? '\n' : '') : (stripped ? stripped + '\n\n' : '') + block + '\n';
if (crlf) next = next.replace(/\n/g, '\r\n');
if (next === old) { console.log(`no change: ${file} already ${action === 'add' ? 'has the current block' : 'has no block'}`); process.exit(0); }
console.log(`${apply ? 'APPLY' : 'DRY RUN'}: ${action} the orchestration block in ${file}`);
console.log(action === 'add' ? '--- block ---\n' + block + '\n--- end ---' : '(the marked block would be removed; the rest of the file is kept as is)');
if (!apply) { console.log('Nothing written. Re-run with --apply to write.'); process.exit(0); }
if (old) fs.copyFileSync(file, file + '.fabric-backup');
fs.mkdirSync(path.dirname(file), { recursive: true });
fs.writeFileSync(file, next);
console.log(`written. A copy of the previous file is next to it: ${path.basename(file)}.fabric-backup`);
