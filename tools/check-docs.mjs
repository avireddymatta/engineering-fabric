#!/usr/bin/env node
// The documents must agree with the source. Fails on dead links and headings, wrong skill counts or names, install commands
// that differ from the real ones, retired names, a missing version, and pages nobody links to. Usage: node tools/check-docs.mjs [repository folder]
import { readFileSync, writeFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, resolve, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { REMOVED, RENAMED, PACKS } from './retired-names.mjs';
const root = resolve(process.argv.slice(2).find((a) => !a.startsWith('--')) || join(dirname(fileURLToPath(import.meta.url)), '..'));
const read = (f) => readFileSync(join(root, f), 'utf8').replace(/\r\n/g, '\n');
const bad = []; const need = (ok, what) => { if (!ok) bad.push(what); };
const md = (d) => (existsSync(join(root, d)) ? readdirSync(join(root, d)).filter((f) => f.endsWith('.md')).map((f) => (d === '.' ? f : `${d}/${f}`)) : []);
const pages = [...md('.'), ...md('docs'), ...['core/README.md', 'examples/validation/README.md', 'tools/probes/README.md'].filter((f) => existsSync(join(root, f)))];
// Pages that describe earlier versions may use their names and counts.
const history = (f) => /CHANGELOG|RELEASE-NOTES|EVIDENCE|MIGRATION/.test(f);

// the facts, taken from the source
const plugin = JSON.parse(read('core/.claude-plugin/plugin.json')), market = JSON.parse(read('.claude-plugin/marketplace.json'));
const skills = readdirSync(join(root, 'core/skills')), byName = skills.filter((s) => /^disable-model-invocation:\s*true/m.test(read(`core/skills/${s}/SKILL.md`)));
const adapted = skills.filter((s) => existsSync(join(root, 'core/skills', s, 'LICENSE'))), chosen = skills.filter((s) => !byName.includes(s));
const counts = { total: skills.length, chosen: chosen.length, adapted: adapted.length, own: chosen.length - adapted.length };
const repo = plugin.repository.replace('https://github.com/', ''), id = `${plugin.name}@${market.name}`;

// 1. links, headings, and pages nobody links to
const prose = (t) => t.replace(/^```[^]*?^```/gm, '');
const headings = (t) => [...prose(t).matchAll(/^(#{1,6})\s+(.+)$/gm)].map((m) => ({ level: m[1].length, text: m[2].trim() }));
const slug = (s) => s.toLowerCase().replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');
const linked = new Set(['README.md']);
for (const f of pages) {
  const text = prose(read(f)), hs = headings(read(f)), names = hs.map((h) => slug(h.text));
  if (f !== 'README.md') need(hs.filter((h) => h.level === 1).length === 1, `${f}: needs exactly one title`); // the README has a picture instead
  if (!/CHANGELOG/.test(f)) for (const n of new Set(names)) need(names.filter((x) => x === n).length === 1, `${f}: heading "${n}" is used twice`);
  hs.forEach((h, i) => need(!i || h.level <= hs[i - 1].level + 1 || f === 'README.md', `${f}: "${h.text}" skips a heading level`));
  for (const [, target] of text.matchAll(/(?:\]\(|(?:src|srcset|href)=")(?!https?:|mailto:)([^)\s"]+)/g)) {
    const [p, anchor] = target.split('#'), to = p ? relative(root, join(root, dirname(f), p)).replace(/\\/g, '/') : f;
    if (!existsSync(join(root, to))) { bad.push(`${f}: dead link ${target}`); continue; }
    linked.add(to);
    if (anchor && to.endsWith('.md')) need(headings(read(to)).some((h) => slug(h.text) === anchor), `${f}: no heading for ${target}`);
  }
}
for (const f of md('docs')) need(linked.has(f) || /RELEASE-NOTES/.test(f), `${f}: no page links to it`);

// 2. skill names and counts
const word = { five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16 };
const sayCounts = (f, t) => { for (const m of t.matchAll(/\b(\d+|[a-z]+)\s+((?:of our own|own|adapted|short|core)\s+)?skills\b/gi)) {
  const n = word[m[1].toLowerCase()] ?? Number(m[1]); if (!(n >= 5)) continue; // "three skills" is an example, not a count of what is inside
  const ok = /adapted/i.test(m[2] || '') ? n === counts.adapted : /own/i.test(m[2] || '') ? n === counts.own : Object.values(counts).includes(n);
  need(ok, `${f}: "${m[0]}", but there are ${counts.total} skills: ${counts.chosen} chosen by the agent (${counts.own} own, ${counts.adapted} adapted) and ${byName.length} typed`);
} };
for (const f of pages) if (!history(f)) sayCounts(f, read(f));
sayCounts('plugin.json', plugin.description); sayCounts('marketplace.json', JSON.stringify(market));
for (const s of chosen) need(read('README.md').includes('| `' + s + '` |'), `README.md: no table row for ${s}`);
// every skill and agent has its own entry, with the same five facts
const agents = readdirSync(join(root, 'core/agents')).map((f) => f.replace(/\.md$/, '')), parts = read('docs/CAPABILITIES.md').split(/^(?=#{2,3} )/m);
for (const s of [...skills, ...agents]) {
  const entry = parts.find((p) => p.split('\n')[0].endsWith('\u00b7 `' + s + '`'));
  need(entry, `docs/CAPABILITIES.md: no entry for ${s}`);
  if (entry) for (const fact of ['Say, for example', 'Starts', 'From', 'Needs', 'Limits']) need(entry.includes(`- **${fact}:** `), `docs/CAPABILITIES.md: ${s} has no "${fact}"`);
}
for (const f of readdirSync(join(root, 'docs/assets'))) need(linked.has(`docs/assets/${f}`), `docs/assets/${f}: not used by any page`);
for (const f of pages) for (const m of read(f).matchAll(/\/engineering-fabric:([a-z-]+)/g)) need(skills.includes(m[1]) || history(f), `${f}: ${m[0]} does not exist`);

// 3. retired names
const gone = new RegExp('`(?:engineering-fabric:)?(' + [...REMOVED, ...RENAMED, ...PACKS].join('|') + ')`');
for (const f of pages) if (!history(f)) for (const line of read(f).split('\n')) {
  const m = line.match(gone); if (m && !/older block/.test(line)) bad.push(`${f}: ${m[0]} is a name of an earlier version`);
}

// 4. install, update and uninstall commands
const allowed = [`install ${plugin.name} --marketplace ${repo}`, ...['install', 'add', 'update', 'uninstall', 'enable', 'disable'].map((c) => `${c} ${id}`), `marketplace update ${market.name}`, `marketplace remove ${market.name}`, `marketplace add ${repo}`, 'marketplace add <', 'marketplace list', 'uninstall <name>@', 'list', 'validate'];
let commands = 0;
for (const f of pages) if (!/RELEASE-NOTES|CHANGELOG/.test(f)) for (const m of read(f).matchAll(/(?:\b(?:claude|copilot|codex) |\/)plugin (?!`|marketplace`)((?:install|add|update|uninstall|enable|disable|list|validate|marketplace)\b[^`\n]*)/g)) {
  commands++; need(allowed.some((a) => m[1].startsWith(a)), `${f}: unexpected command "plugin ${m[1]}"`);
}
need(commands > 0, 'no install command found, so none was checked');
for (const c of [`claude plugin install ${plugin.name} --marketplace ${repo}`, `copilot plugin install ${id}`, `/plugin marketplace add ${repo}\n/plugin install ${id}`]) need(read('README.md').includes(c), `README.md: "${c}" is missing`);

// a table row with a missing cell shifts what it says
for (const f of pages) {
  let width = 0, code = false;
  read(f).split('\n').forEach((l, i) => {
    if (l.startsWith('```')) code = !code;
    if (code || !l.startsWith('|')) { width = 0; return; }
    const cells = l.replace(/\\\|/g, '').replace(/`[^`]*`/g, '').split('|').length;
    if (width) need(cells === width, `${f}:${i + 1}: this table row has ${cells - 2} cells, not ${width - 2}`); else width = cells;
  });
}
// settings that people copy: valid JSON with the real names; and one installation section per tool
for (const f of pages) for (const [, json] of read(f).matchAll(/^```json\n([^]*?)^```/gm)) {
  let v; try { v = JSON.parse(json); } catch { bad.push(`${f}: a JSON example is not valid`); continue; }
  for (const k of Object.keys(v.enabledPlugins || {})) need(k === id, `${f}: "${k}" in a settings example is not ${id}`);
  for (const [k, m] of Object.entries(v.extraKnownMarketplaces || {})) need(k === market.name && m.source?.repo === repo, `${f}: wrong marketplace in a settings example`);
}
for (const h of ['Claude Code', 'GitHub Copilot in VS Code', 'GitHub Copilot CLI', 'Computers managed by an organisation']) need(headings(read('docs/INSTALL.md')).some((x) => x.level === 2 && x.text === h), `docs/INSTALL.md: no section "${h}"`);
if (plugin.version.includes('-')) for (const f of ['README.md', 'docs/INSTALL.md', 'docs/STATUS.md']) need(/release candidate/.test(read(f)), `${f}: does not say that ${plugin.version} is a release candidate`);

// Copilot looks for plugin.json at the top of a repository when it installs "from source"; ours is in core/, so that way must only appear as a warning.
for (const f of pages) if (!history(f)) for (const line of read(f).split('\n')) if (/Install Plugin from Source/i.test(line)) need(/do not use|does not work/i.test(line), `${f}: "Install Plugin from Source" does not work with this repository`);

// 5. pages that speak about the present state name the present version
for (const f of ['README.md', 'docs/STATUS.md', 'docs/COMPATIBILITY.md', 'CHANGELOG.md']) need(existsSync(join(root, f)) && read(f).includes(plugin.version), `${f}: does not name version ${plugin.version}`);

// 6. results belong to a text: what decides which skill is loaded (guidance and descriptions) is the text that was compared with plain Claude,
// or the README says openly that it was not. After a new comparison: --record writes the fingerprint.
const chooses = read('core/hooks/guidance.md') + skills.map((s) => read(`core/skills/${s}/SKILL.md`).match(/^description:.*$/m)?.[0]).join('\n');
const print = createHash('sha256').update(chooses).digest('hex').slice(0, 16), record = 'examples/validation/compared.json';
if (process.argv.includes('--record')) writeFileSync(join(root, record), JSON.stringify({ version: plugin.version, text: print }) + '\n');
const compared = existsSync(join(root, record)) ? JSON.parse(read(record)) : {};
need(compared.text === print || read('README.md').includes(`not repeated for ${plugin.version}`), `the guidance or a skill description changed since the comparison with ${compared.version || 'nothing'}: repeat it (docs/RELEASING.md), or say in the README that it was "not repeated for ${plugin.version}"`);
need(compared.text !== print || read('README.md').includes(`Results of ${compared.version}`), `README.md: the picture must say "Results of ${compared.version}"`);

for (const b of bad) console.log('PROBLEM ' + b);
console.log(`checked ${pages.length} pages, ${commands} commands, ${counts.total} skills; problems ${bad.length}`);
process.exit(bad.length ? 1 : 0);
