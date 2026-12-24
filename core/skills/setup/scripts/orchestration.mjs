#!/usr/bin/env node
// Remove Engineering Fabric's marked block from a CLAUDE.md, or add it where hooks are not allowed. Dry run unless --apply.
// Since 0.3 the plugin gives the same text at session start (hooks/guidance.md), so the block is normally not needed.
// Usage: node orchestration.mjs add|remove --target user|project [--dir <project dir>] [--config <claude config dir>] [--apply]
// Touches only a well-formed block: its begin and end markers each alone on their own line, once, outside code
// fences. Anything half, duplicated or unclear: nothing is written and the script says why (exit 1).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const usage = (msg) => {
  if (msg) console.error(msg);
  console.error('usage: node orchestration.mjs add|remove --target user|project [--dir <project dir>] [--config <claude config dir>] [--apply]');
  process.exit(2);
};
const stop = (msg) => { console.error(msg); process.exit(1); };

const [action, ...rest] = process.argv.slice(2);
if (!['add', 'remove'].includes(action)) usage();
const opts = {};
let apply = false;
for (let i = 0; i < rest.length; i++) {
  if (rest[i] === '--apply') apply = true;
  else if (['--target', '--dir', '--config'].includes(rest[i])) {
    if (!rest[i + 1] || rest[i + 1].startsWith('--')) usage(`${rest[i]} needs a value`);
    opts[rest[i]] = rest[++i];
  } else usage(`unknown argument: ${rest[i]}`);
}
const target = opts['--target'] || 'user';
if (!['user', 'project'].includes(target)) usage();

const here = path.dirname(fileURLToPath(import.meta.url));
const guidance = path.join(here, '..', '..', '..', 'hooks', 'guidance.md');
if (action === 'add' && !fs.existsSync(guidance)) stop(`Nothing was changed: ${guidance} is missing. Run the script from the installed plugin.`);
const block = action === 'add' ? `<!-- engineering-fabric:orchestration v2. Managed block: re-run the setup script to update or remove it. -->\n${fs.readFileSync(guidance, 'utf8').replace(/\r\n/g, '\n').trim()}\n<!-- end engineering-fabric:orchestration -->` : '';
const cfg = path.resolve(opts['--config'] || process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), '.claude'));
const file = target === 'user' ? path.join(cfg, 'CLAUDE.md') : path.join(path.resolve(opts['--dir'] || process.cwd()), 'CLAUDE.md');

const exists = fs.existsSync(file);
const bytes = exists ? fs.readFileSync(file) : Buffer.alloc(0);
const text = bytes.toString('utf8');
if (bytes.includes(0) || !Buffer.from(text, 'utf8').equals(bytes)) stop(`${file} is not plain UTF-8 text (perhaps UTF-16). Nothing was changed. Save it as UTF-8 and run again.`);
const bom = text.startsWith('\uFEFF') ? '\uFEFF' : '';
const old = text.slice(bom.length);
const eol = old.includes('\r\n') ? '\r\n' : '\n';

// Every line keeps its own ending, so text outside the block stays byte for byte as it was.
const lines = old.match(/[^\n]*\n|[^\n]+$/g) || [];
const BEGIN = /^<!-- engineering-fabric:orchestration\b(?:(?!-->).)*-->[ \t]*$/;
const END = /^<!-- end engineering-fabric:orchestration -->[ \t]*$/;
const begins = [], ends = [], unclear = [];
let fence = '';
lines.forEach((line, i) => {
  const l = line.replace(/\r?\n$/, '');
  const f = l.match(/^ {0,3}(`{3,}|~{3,})/);
  if (f) { if (!fence) fence = f[1]; else if (f[1].startsWith(fence)) fence = ''; return; }
  const t = l.trim();
  const kind = BEGIN.test(t) ? begins : END.test(t) ? ends : null;
  if (!kind) return;                        // a marker quoted inside a sentence is just text
  if (fence) unclear.push(`line ${i + 1} is a marker inside a code block`);
  else if (l !== l.trimStart()) unclear.push(`line ${i + 1} is an indented marker`);
  else kind.push(i);
});
if (begins.length > 1 || ends.length > 1) unclear.push(`${begins.length} begin and ${ends.length} end markers (expected one of each)`);
else if (begins.length !== ends.length) unclear.push(begins.length ? `begin marker on line ${begins[0] + 1} has no end marker` : `end marker on line ${ends[0] + 1} has no begin marker`);
else if (begins.length && ends[0] < begins[0]) unclear.push('the end marker comes before the begin marker');
if (unclear.length) stop(`Nothing was changed: the Engineering Fabric block in ${file} is not clear.\n  ${unclear.join('\n  ')}\nFix or delete those marker lines by hand, then run again.`);

const own = block.split('\n').join(eol) + eol;
const found = begins.length === 1;
const before = found ? lines.slice(0, begins[0]).join('') : old;
const after = found ? lines.slice(ends[0] + 1).join('') : '';
let next;
if (action === 'add') {
  if (found) next = before + own + after;
  else next = old ? old.replace(/(\r?\n)*$/, '') + eol + eol + own : own;
} else if (found) {
  const head = before.replace(/(\r?\n)+$/, ''), tail = after.replace(/^(\r?\n)+/, '');
  next = head && tail ? head + eol + eol + tail : head ? head + eol : tail;
} else next = old;

if (next === old) { console.log(`no change: ${file} already ${action === 'add' ? 'has the current block' : 'has no block'}`); process.exit(0); }
console.log(`${apply ? 'APPLY' : 'DRY RUN'}: ${action} the orchestration block in ${file}`);
console.log(action === 'add' ? '--- block ---\n' + block + '\n--- end ---' : '(the marked block would be removed; the rest of the file is kept as is)');
if (!apply) { console.log('Nothing written. Re-run with --apply to write.'); process.exit(0); }

const backup = file + '.fabric-backup';
try {
  if (exists) {
    try { fs.accessSync(file, fs.constants.W_OK); } catch { stop(`Nothing was changed: ${file} is read-only.`); }
    // a fresh file, so a read-only mode on the original never carries over to the backup
    if (fs.existsSync(backup)) { fs.chmodSync(backup, 0o644); fs.rmSync(backup); }
    fs.writeFileSync(backup, bytes);
  }
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, bom + next);
} catch (e) { stop(`Could not write ${e.path || file}: ${e.code || e.message}`); }
console.log(exists ? `written. A copy of the previous file is next to it: ${path.basename(backup)}` : 'written.');
