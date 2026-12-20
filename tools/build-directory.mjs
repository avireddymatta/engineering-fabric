#!/usr/bin/env node
// Builds the Anthropic-directory edition of the core plugin from core/. No dependencies.
//   node tools/build-directory.mjs            regenerate directory/engineering-fabric-skills/
//   node tools/build-directory.mjs --check    rebuild in a temp folder and fail if the committed output differs
// The directory accepts only Markdown, text, JSON, YAML and a few image types from unverified publishers, no hooks,
// no #! files and no command that names a plugin file. This tool copies core/, drops what the directory refuses,
// turns .sql files into fenced Markdown, applies directory/rewrites.json, and then verifies its own output.
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const NAME = 'engineering-fabric-skills';
const check = process.argv.includes('--check');
const committed = join(root, 'directory', NAME);
const out = check ? join(mkdtempSync(join(tmpdir(), 'fabric-dir-')), NAME) : committed;
const ALLOWED = new Set(['.md', '.txt', '.json', '.yaml', '.yml', '.png', '.jpg', '.jpeg', '.gif', '.webp', '.ico']);
const TEXT = new Set(['.md', '.txt', '.json', '.yaml', '.yml']);
const nl = (s) => s.replace(/\r\n/g, '\n');
const fail = (m) => { console.error('FAIL  ' + m); process.exit(1); };
const walk = (d, o = []) => { for (const e of readdirSync(d, { withFileTypes: true })) { const p = join(d, e.name); e.isDirectory() ? walk(p, o) : o.push(p); } return o; };
const rel = (base, p) => relative(base, p).split('\\').join('/');

// 1. copy core, dropping hooks and scripts
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const src = join(root, 'core');
let sqlCount = 0;
for (const f of walk(src)) {
  const r = rel(src, f);
  if (r.startsWith('hooks/')) continue;
  if (r.split('/').includes('scripts')) {
    // SQL becomes fenced Markdown and its licence notice travels as text; everything else in scripts/ stays in the full edition.
    const skillDir = r.split('/scripts/')[0];
    if (extname(f) === '.sql') {
      const body = nl(readFileSync(f, 'utf8')).replace(/\s+$/, '');
      const fence = body.includes('```') ? '````' : '```';
      const name = basename(f, '.sql');
      const p = join(out, skillDir, 'references', 'sql', name + '.md');
      mkdirSync(dirname(p), { recursive: true });
      writeFileSync(p, `# ${name}\n\nFrom the full edition's SQL scripts, shipped here as text. Run it only against a disposable database.\n\n${fence}sql\n${body}\n${fence}\n`);
      sqlCount++;
    } else if (basename(f) === 'LICENSE-ecc') {
      const p = join(out, skillDir, 'references', 'sql', 'LICENSE-ecc.txt');
      mkdirSync(dirname(p), { recursive: true });
      cpSync(f, p);
    }
    continue;
  }
  mkdirSync(dirname(join(out, r)), { recursive: true });
  cpSync(f, join(out, r));
}

// 2. SQL pointers: scripts/x.sql or ../scripts/x.sql -> sql/x.md (from references/) or references/sql/x.md (from SKILL.md)
for (const f of walk(out).filter((p) => p.endsWith('.md'))) {
  const t = nl(readFileSync(f, 'utf8'));
  const inRefs = f.split('\\').join('/').includes('/references/');
  const n = t.replace(/(?:\.\.\/)?scripts\/([a-z0-9-]+)\.sql/g, (_, name) => (inRefs ? `sql/${name}.md` : `references/sql/${name}.md`));
  if (n !== t) writeFileSync(f, n);
}

// 3. rewrite rules
const { rules } = JSON.parse(readFileSync(join(root, 'directory', 'rewrites.json'), 'utf8'));
const cache = new Map();
for (const [i, r] of rules.entries()) {
  const tag = `rewrites.json rule ${i + 1} (${r.file})`;
  if (!existsSync(join(out, r.file))) fail(`${tag}: file is not in the directory edition`);
  let t = cache.get(r.file) ?? nl(readFileSync(join(out, r.file), 'utf8'));
  if (r.kind === 'sub') {
    const n = t.split(r.find).length - 1;
    if (n === 0 || (n > 1 && !r.all)) fail(`${tag}: expected one match, found ${n} for: ${r.find.slice(0, 70)}`);
    t = t.split(r.find).join(r.to);
  } else if (r.kind === 'line') {
    const lines = t.split('\n');
    const hit = lines.flatMap((l, k) => (l.includes(r.contains) ? [k] : []));
    if (hit.length !== 1) fail(`${tag}: expected one line, found ${hit.length} containing: ${r.contains}`);
    lines[hit[0]] = r.to;
    t = lines.join('\n');
  } else if (r.kind === 'block') {
    const lines = t.split('\n');
    const a = lines.findIndex((l) => l.includes(r.from));
    const b = lines.findIndex((l, k) => k >= a && l.includes(r.through));
    if (a < 0 || b < 0) fail(`${tag}: block markers not found`);
    lines.splice(a, b - a + 1, ...r.to.split('\n'));
    t = lines.join('\n');
  } else fail(`${tag}: unknown kind`);
  cache.set(r.file, t);
}
for (const [f, t] of cache) writeFileSync(join(out, f), t);

// 4. overrides: whole-file replacements, only for a skill that cannot work without scripts (setup)
const ov = join(root, 'directory', 'overrides');
for (const f of walk(ov)) cpSync(f, join(out, 'skills', rel(ov, f)));

// 5. provenance note, manifest, README
const note = 'Directory edition: files this table lists under `scripts/` (and any hooks) ship only in the full GitHub edition. SQL files appear as text under `references/sql/`.\n\n';
for (const f of walk(out).filter((p) => basename(p) === 'SOURCES.md')) {
  const t = nl(readFileSync(f, 'utf8'));
  const m = t.match(/^# .*\n+/);
  writeFileSync(f, m ? t.replace(m[0], m[0].replace(/\n*$/, '\n\n') + note) : note + t);
}
const pj = join(out, '.claude-plugin', 'plugin.json');
const j = JSON.parse(readFileSync(pj, 'utf8'));
j.name = NAME;
j.description = 'Adaptive engineering skills for AI coding agents: an engineering coordinator that sizes each change, depth skills for requirements, security, data, APIs, UI, testing and debugging, intelligence-native application engineering, and a worker contract. Text only: no hooks, no scripts.';
writeFileSync(pj, JSON.stringify(j, null, 2) + '\n');
writeFileSync(join(out, 'README.md'), nl(readFileSync(join(root, 'directory', 'README.template.md'), 'utf8')));

// 6. verify the output against the directory rules
let bad = 0;
const flag = (f, m) => { bad++; console.error(`BAD   ${f}: ${m}`); };
const files = walk(out);
for (const f of files) {
  const r = rel(out, f);
  const ext = extname(f).toLowerCase();
  const isLicense = /^LICENSE$/.test(basename(f));
  if (!ALLOWED.has(ext) && !isLicense) flag(r, 'file type is not allowed');
  if (TEXT.has(ext) || isLicense) {
    const t = nl(readFileSync(f, 'utf8'));
    if (t.startsWith('#!')) flag(r, 'starts with #!');
    if (/^(CLAUDE|AGENTS)(\.local)?\.md$/i.test(basename(f))) flag(r, 'reserved file name');
    if (ext === '.md' && basename(f) !== 'SOURCES.md') {
      const prose = t.replace(/^(`{3,}|~{3,})[\s\S]*?^\1[^\n]*$/gm, ''); // text outside fenced blocks
      for (const m of prose.matchAll(/(?<![\w/.-])(?:scripts|hooks)\/|\.mjs\b|\.ps1\b|\.sql\b|\.sh\b/g)) flag(r, `names an executable or removed file: ${m[0]}`);
    }
  }
}
if (existsSync(join(out, 'hooks'))) flag('hooks/', 'must not exist');
// dangling local references: backticked references/, templates/ or sql/ paths must exist
const skillsDir = join(out, 'skills');
const skillNames = readdirSync(skillsDir);
for (const f of files.filter((p) => p.endsWith('.md') && basename(p) !== 'SOURCES.md')) { // SOURCES.md names upstream paths
  const t = readFileSync(f, 'utf8');
  for (const m of t.matchAll(/`((?:\.\.\/)?(?:references|templates|sql)\/[A-Za-z0-9_./-]+\.[a-z]+)`/g)) {
    const p = m[1];
    const cands = [join(dirname(f), p), ...skillNames.flatMap((s) => [join(skillsDir, s, p), join(skillsDir, s, 'references', p)])];
    if (!cands.some(existsSync)) flag(rel(out, f), `dangling reference ${p}`);
  }
}
if (bad) { console.error(`\n${bad} problem(s) in the generated edition`); process.exit(1); }

// 7. --check: compare with the committed output
if (check) {
  const a = new Map(files.map((f) => [rel(out, f), nl(readFileSync(f, 'utf8'))]));
  const b = existsSync(committed) ? new Map(walk(committed).map((f) => [rel(committed, f), nl(readFileSync(f, 'utf8'))])) : new Map();
  const diff = [...new Set([...a.keys(), ...b.keys()])].filter((k) => a.get(k) !== b.get(k));
  rmSync(dirname(out), { recursive: true, force: true });
  if (diff.length) fail(`directory/${NAME} is out of date (${diff.length} file(s), first: ${diff[0]}). Run: node tools/build-directory.mjs`);
}
console.log(`${check ? 'PASS  up to date:' : 'built'} directory/${NAME}: ${files.length} files, ${sqlCount} SQL files as text, ${rules.length} rewrite rules`);
