#!/usr/bin/env node
// Read-only compatibility report. Changes nothing, sends nothing, installs nothing.
// Usage: node doctor.mjs [--project <dir>] [--config <claude config dir>]
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const opt = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const cfg = path.resolve(opt('--config') || process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), '.claude'));
const project = opt('--project') ? path.resolve(opt('--project')) : null;
const here = path.dirname(fileURLToPath(import.meta.url));
const pluginRoot = path.resolve(here, '..', '..', '..');            // .../core  (skills/setup/scripts -> core)
const ownSkills = fs.existsSync(path.join(pluginRoot, 'skills')) ? fs.readdirSync(path.join(pluginRoot, 'skills')) : [];
const unreadable = [];
const readJson = (f) => {
  if (!fs.existsSync(f)) return null;
  try { return JSON.parse(fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, '')); } catch { unreadable.push(f); return null; }
};
const dirs = (d) => (fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name) : []);
const out = []; const say = (s = '') => out.push(s);
const BLOCK = /<!-- engineering-fabric:orchestration/;
const ROUTERS = ['using-superpowers', 'using-agent-skills'];

say(`Engineering Fabric compatibility report (read-only)\nconfig folder: ${cfg}${project ? '\nproject: ' + project : ''}\nplugin folder: ${pluginRoot}\n`);

// 1. duplicate names in standalone user and project skills
const dupSets = [['user skills', path.join(cfg, 'skills')]];
if (project) dupSets.push(['project skills', path.join(project, '.claude', 'skills')]);
for (const [label, d] of dupSets) {
  const names = dirs(d); const dup = names.filter((n) => ownSkills.includes(n));
  say(`${label}: ${names.length} found, ${dup.length} with the same name as an Engineering Fabric skill${dup.length ? ': ' + dup.join(', ') : ''}`);
  if (dup.length) say('  Both exist side by side (Engineering Fabric skills are namespaced as engineering-fabric:<name>), so the model sees two similar descriptions. Keep the one you prefer and retire the other yourself; nothing was changed.');
  const routers = names.filter((n) => ROUTERS.includes(n)); if (routers.length) say(`  competing skill routers: ${routers.join(', ')}`);
}

// 2. plugins and hooks
const settings = readJson(path.join(cfg, 'settings.json')) || {};
const enabled = Object.entries(settings.enabledPlugins || {}).filter(([, v]) => v).map(([k]) => k);
const others = enabled.filter((k) => !/^engineering-fabric/.test(k));
say(`\nenabled plugins other than Engineering Fabric: ${others.length}${others.length ? ' (' + others.join(', ') + ')' : ''}`);
const competing = others.filter((k) => /superpowers/i.test(k));
if (competing.length) say(`  ${competing.join(', ')} injects its own "invoke skills first" text at session start. Two routers can double the process. Choose one; Engineering Fabric does not disable it for you.`);
const userHooks = Object.keys(settings.hooks || {});
say(`user-level hook events in settings.json: ${userHooks.length ? userHooks.join(', ') : 'none'}`);
const hooksOff = settings.disableAllHooks === true;
say(hooksOff ? 'Engineering Fabric has one hook, which gives its guidance at session start, but "disableAllHooks" is on: the guidance does not arrive. The skills still work.' : 'Engineering Fabric has one hook: it prints its own guidance text at session start. A company policy can still block it.');
const installed = readJson(path.join(cfg, 'plugins', 'installed_plugins.json'));
const retired = [...new Set([...enabled, ...Object.keys((installed && installed.plugins) || {})])].filter((k) => /^engineering-fabric-/.test(k)).sort();
if (retired.length) say(`older Engineering Fabric plugins still installed or enabled: ${retired.join(', ')}\n  They were removed in 0.3 and get no updates. Uninstall them yourself, or stay on 0.2.0-rc.1 if you use them.`);

// 3. CLAUDE.md
const has = (f) => fs.existsSync(f) && BLOCK.test(fs.readFileSync(f, 'utf8'));
// The plugin gives this text itself, so a block is a second copy, or an old one that names skills that no longer exist.
const flat = (s) => (s.match(/<!-- engineering-fabric:orchestration[^]*?<!-- end engineering-fabric:orchestration -->/) || [''])[0].replace(/\r\n/g, '\n').trim();
const inner = (s) => flat(s).split('\n').slice(1, -1).join('\n').trim();
const current = fs.readFileSync(path.join(pluginRoot, 'hooks', 'guidance.md'), 'utf8').replace(/\r\n/g, '\n').trim();
const REMOVE = 'Remove it: orchestration.mjs remove --target user|project';
const blockState = (f) => !has(f) ? 'absent, as it should be' : inner(fs.readFileSync(f, 'utf8')) !== current ? `present and OUTDATED (from another version, or edited by hand; it may name skills that no longer exist). ${REMOVE}` : hooksOff ? 'present, needed because hooks are off' : `present, a second copy of what the plugin already gives. ${REMOVE}`;
say(`\norchestration block in user CLAUDE.md: ${blockState(path.join(cfg, 'CLAUDE.md'))}`);
if (project) say(`orchestration block in project CLAUDE.md: ${blockState(path.join(project, 'CLAUDE.md'))} (project CLAUDE.md exists: ${fs.existsSync(path.join(project, 'CLAUDE.md'))})`);
if (project && fs.existsSync(path.join(project, '.claude', 'settings.json'))) say('project has its own .claude/settings.json: its permissions and hooks are untouched and combine with user-level ones.');

// 4. the memory index: Claude Code loads its first 200 lines or 25 KB at session start, and none of the notes behind it
if (project && !settings.autoMemoryDirectory) {
  const memory = path.join(cfg, 'projects', project.replace(/[^A-Za-z0-9]/g, '-'), 'memory');
  const index = path.join(memory, 'MEMORY.md');
  if (fs.existsSync(index)) {
    const text = fs.readFileSync(index, 'utf8'); const lines = text.split(/\r?\n/).filter(Boolean);
    const cut = lines.filter((l) => /(\u2026|\.\.\.)\s*$/.test(l));
    const dead = [...text.matchAll(/\]\(([^)#:]+\.md)\)/g)].map((m) => m[1]).filter((f) => !fs.existsSync(path.join(memory, f)));
    const kb = Buffer.byteLength(text) / 1024;
    say(`\nmemory index of the project: ${lines.length} lines, ${kb.toFixed(1)} KB`);
    if (lines.length > 180 || kb > 22) say('  close to or over what is loaded (200 lines or 25 KB): what stands below that is not seen. Move finished work to another file.');
    if (cut.length) say(`  ${cut.length} lines end in "...": the rule itself may be missing. First: ${cut[0].slice(0, 80)}`);
    if (dead.length) say(`  links to missing notes: ${dead.join(', ')}`);
    say('  A standing wish is safest as a short line in the user or project CLAUDE.md.');
  }
}

// 5. the people who use the project
if (project) {
  const own = ['CLAUDE.md', 'AGENTS.md', path.join('.github', 'copilot-instructions.md')].map((f) => path.join(project, f)).filter((f) => fs.existsSync(f)).map((f) => fs.readFileSync(f, 'utf8')).join('\n');
  const crew = fs.existsSync(path.join(project, 'docs', 'crew.md'));
  say(/crew|people-cards/i.test(own) ? '\ncrew file: named in the project instructions' : `\ncrew file: ${crew ? 'docs/crew.md exists, but the project instructions do not name it, so nobody will read it' : 'none found; the first large change writes one (discover-requirements, references/real-users.md)'}`);
}

// 6. reference-read rule
const mine = installed && Object.entries(installed.plugins || {}).filter(([k]) => /^engineering-fabric@/.test(k)).map(([, v]) => v[0] && v[0].installPath).filter(Boolean);
const rules = (settings.permissions && settings.permissions.allow) || [];
say('\nreference files: skills read their own references/ folder, which lies outside the project, so Claude Code may ask or refuse.');
const roots = mine && mine.length ? mine : [pluginRoot];
for (const r of roots) {
  const full = path.resolve(r).replace(/\\/g, '/');
  const rule = /^[A-Za-z]:/.test(full) ? `Read(//${full[0].toLowerCase()}${full.slice(2)}/**)` : `Read(/${full}/**)`;
  say(`  ${rules.includes(rule) ? 'rule present' : 'suggested rule (read-only, this folder only; add it yourself if you want no prompts)'}: ${rule}`);
}
for (const f of unreadable) say(`\nWARNING: ${f} is not readable JSON, so the counts above that come from it are not reliable.`);
say('\nNothing was changed.');
console.log(out.join('\n'));
