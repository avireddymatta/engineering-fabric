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
say('The Engineering Fabric core plugin adds no hooks. The optional specialists pack adds two PreToolUse hooks (only while it is enabled):\n  - engineering-gate: OFF unless FABRIC_GATE=on. When on, it pauses the FIRST risky edit of a session once (access, money, approval, schema, AI or KPI code) until the matching skill is loaded.\n  - worker-guard: stops a subagent from starting another Claude process. A tripwire, not a sandbox. Off: set FABRIC_WORKER_GUARD=off.');

// 3. CLAUDE.md
const has = (f) => fs.existsSync(f) && BLOCK.test(fs.readFileSync(f, 'utf8'));
// A 0.1 block sends the model to engineering-workflow, which the core no longer has.
const blockState = (f) => !has(f) ? 'absent' : /<!-- engineering-fabric:orchestration[^]*?engineering-workflow[^]*?<!-- end engineering-fabric:orchestration -->/.test(fs.readFileSync(f, 'utf8')) ? 'present but OUTDATED (version 0.1; it names a skill the core no longer has). Replace it: orchestration.mjs add --target user|project' : 'present';
say(`\norchestration block in user CLAUDE.md: ${blockState(path.join(cfg, 'CLAUDE.md'))}`);
if (project) say(`orchestration block in project CLAUDE.md: ${blockState(path.join(project, 'CLAUDE.md'))} (project CLAUDE.md exists: ${fs.existsSync(path.join(project, 'CLAUDE.md'))})`);
if (project && fs.existsSync(path.join(project, '.claude', 'settings.json'))) say('project has its own .claude/settings.json: its permissions and hooks are untouched and combine with user-level ones.');

// 4. reference-read rule
const installed = readJson(path.join(cfg, 'plugins', 'installed_plugins.json'));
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
