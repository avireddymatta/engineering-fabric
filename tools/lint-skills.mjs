// Static lint for the skills in this repository. No dependencies. Usage: node tools/lint-skills.mjs [--warn-only] [--terms <file>]
// Layout checked:  core/skills/<skill>/SKILL.md   packs/<pack>/skills/<skill>/SKILL.md   core/agents/*.md   packs/<pack>/agents/*.md
// --terms <file>: one private term per line (a maintainer-local file, never committed); any match in core skills is an error.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { frontmatterProblems } from './frontmatter-check.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const warnOnly = process.argv.includes('--warn-only');
const errors = [], warns = [];
const err = (f, m) => errors.push(`${path.relative(root, f)}: ${m}`);
const warn = (f, m) => warns.push(`${path.relative(root, f)}: ${m}`);

const ALLOWED_KEYS = new Set(['name', 'description', 'disable-model-invocation', 'argument-hint', 'license', 'metadata', 'user-invocable', 'version', 'homepage', 'allowed-tools']);
const termsFile = process.argv.includes('--terms') ? process.argv[process.argv.indexOf('--terms') + 1] : null;
const terms = termsFile ? fs.readFileSync(termsFile, 'utf8').split(/\r?\n/).map((s) => s.trim()).filter((s) => s && !s.startsWith('#')) : [];
const PROJECT_WORDS = terms.length ? new RegExp('(' + terms.map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'i') : /(?!)/;
const RISKY = /(git push\b|reset --hard|git clean|rm -rf|--force\b|migrate reset|db push|git checkout --)/;

function listSkills() {
  const out = [];
  const core = path.join(root, 'core', 'skills');
  if (fs.existsSync(core)) for (const d of fs.readdirSync(core, { withFileTypes: true })) if (d.isDirectory()) out.push({ dir: path.join(core, d.name), kind: 'core' });
  const packs = path.join(root, 'packs');
  if (fs.existsSync(packs)) for (const p of fs.readdirSync(packs, { withFileTypes: true })) if (p.isDirectory() && fs.existsSync(path.join(packs, p.name, 'skills')))
    for (const d of fs.readdirSync(path.join(packs, p.name, 'skills'), { withFileTypes: true })) if (d.isDirectory()) out.push({ dir: path.join(packs, p.name, 'skills', d.name), kind: 'pack' });
  return out;
}

function frontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return null;
  const fm = {}; let key = null;
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z][\w-]*):\s*(.*)$/);
    if (kv) { key = kv[1]; fm[key] = kv[2].trim(); }
    else if (key && /^\s+\S/.test(line)) fm[key] = (fm[key] + ' ' + line.trim()).trim();
  }
  for (const k of Object.keys(fm)) fm[k] = fm[k].replace(/^["'>|-]+\s*/, '').replace(/["']$/, '');
  return { fm, body: text.slice(m[0].length) };
}

// names that are valid targets of "the `x` skill": this repository, other well-known skills and harness built-ins
const known = new Set(['code-review', 'simplify', 'security-review', 'init', 'loop', 'schedule', 'run', 'ship', 'steward', 'claude-api', 'update-config', 'frontend-design']);
const skills = listSkills();
for (const s of skills) known.add(path.basename(s.dir));

let count = 0, desc = 0;
const seen = new Map();
for (const s of skills) {
  const f = path.join(s.dir, 'SKILL.md'), name = path.basename(s.dir);
  if (!fs.existsSync(f)) { err(s.dir, 'no SKILL.md'); continue; }
  count++;
  const text = fs.readFileSync(f, 'utf8');
  const p = frontmatter(text);
  if (!p) { err(f, 'no frontmatter'); continue; }
  for (const m of frontmatterProblems(text)) err(f, m);
  const { fm, body } = p;
  for (const k of Object.keys(fm)) if (!ALLOWED_KEYS.has(k)) err(f, `unknown frontmatter key "${k}"`);
  if (fm.name !== name) err(f, `name "${fm.name}" must equal folder "${name}"`);
  if (seen.has(name)) err(f, `duplicate skill name (also ${seen.get(name)})`); else seen.set(name, f);
  const explicit = /^true$/i.test(fm['disable-model-invocation'] || '');
  if (!fm.description) err(f, 'no description');
  else {
    desc += fm.description.length;
    const max = name === 'engineering-workflow' ? 350 : explicit ? 600 : 450;
    if (fm.description.length > max) err(f, `description ${fm.description.length} chars > ${max}`);
    if (!explicit && !/^Use when\b/.test(fm.description)) err(f, 'auto skill description must start with "Use when"');
    if (!explicit && !/\bNot for\b/.test(fm.description) && name !== 'engineering-workflow') warn(f, 'description has no "Not for" clause');
  }
  const lines = text.split(/\r?\n/).length, words = body.split(/\s+/).filter(Boolean).length;
  const maxLines = name === 'engineering-workflow' ? 80 : 150, maxWords = name === 'engineering-workflow' ? 800 : 1800   // the coordinator carries the routing table (signal -> skill), so it gets a little more room than a normal skill;
  if (lines > maxLines) err(f, `SKILL.md has ${lines} lines > ${maxLines}`);
  if (words > maxWords) err(f, `SKILL.md has ${words} words > ${maxWords}`);
  if (!fs.existsSync(path.join(s.dir, 'SOURCES.md'))) err(s.dir, 'no SOURCES.md (list upstream sources with commit and license, or "original")');
  if (s.kind === 'core') for (const file of walk(s.dir)) if (/\.(md|sh|mjs|js|json|py|ps1)$/.test(file) && PROJECT_WORDS.test(fs.readFileSync(file, 'utf8'))) err(file, 'project-specific name in a global core skill');
  // referenced local files must exist
  for (const m of body.matchAll(/`((?:references|scripts|templates|assets)\/[\w./-]+)`/g)) if (!fs.existsSync(path.join(s.dir, m[1]))) err(f, `missing file ${m[1]}`);
  for (const m of body.matchAll(/\]\(((?:references|scripts|templates|assets)\/[^)#\s]+)\)/g)) if (!fs.existsSync(path.join(s.dir, m[1]))) err(f, `broken link ${m[1]}`);
  // "the `x` skill" must resolve
  for (const m of body.matchAll(/`([a-z][a-z0-9-]+)`\s+skill\b/g)) if (!known.has(m[1])) err(f, `references unknown skill "${m[1]}"`);
  for (const file of walk(s.dir)) if (/\.md$/.test(file)) { const t = fs.readFileSync(file, 'utf8'); const r = t.match(RISKY); if (r) warn(file, `contains "${r[0]}" (check it is a prohibition or an explicit grant, not advice)`); }
}
function* walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) yield* walk(p); else yield p; } }

const packDirs = fs.existsSync(path.join(root, 'packs')) ? fs.readdirSync(path.join(root, 'packs')).map((p) => path.join(root, 'packs', p, 'agents')) : [];
for (const agents of [path.join(root, 'core', 'agents'), ...packDirs]) if (fs.existsSync(agents)) for (const a of fs.readdirSync(agents)) if (a.endsWith('.md')) {
  const f = path.join(agents, a), p = frontmatter(fs.readFileSync(f, 'utf8'));
  if (!p) { err(f, 'no frontmatter'); continue; }
  for (const m of frontmatterProblems(fs.readFileSync(f, 'utf8'))) err(f, m);
  if (!p.fm.name || !p.fm.description) err(f, 'agent needs name and description');
}

if (!count) err(root, 'no skills found, so nothing was checked');

console.log(`skills checked: ${count}; model-visible description characters: ${desc}`);
if (warns.length) { console.log(`\nWARNINGS (${warns.length}):`); warns.forEach(w => console.log('  ' + w)); }
if (errors.length) { console.log(`\nERRORS (${errors.length}):`); errors.forEach(e => console.log('  ' + e)); }
else console.log('\nno errors');
process.exit(errors.length && !warnOnly ? 1 : 0);
