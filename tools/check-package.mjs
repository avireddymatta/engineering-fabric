#!/usr/bin/env node
// The plugin must deliver everything by itself. Fails if the start-up hook does more than print the guidance,
// if a copied skill has no licence, or if any file points at one person's computer. Usage: node tools/check-package.mjs [plugin folder]
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { RULE, lf, ruleFor } from './sync-guidance.mjs';
const core = resolve(process.argv[2] || join(dirname(fileURLToPath(import.meta.url)), '..', 'core'));
const bad = []; const need = (ok, what) => { if (!ok) bad.push(what); };
const read = (...p) => readFileSync(join(core, ...p), 'utf8');

// 1. the hook: one event, one command, prints one local file; no script, network, model or installed program
const { hooks } = JSON.parse(read('hooks', 'hooks.json'));
need(JSON.stringify(Object.keys(hooks)) === '["SessionStart"]', 'only SessionStart may have a hook');
const all = hooks.SessionStart.flatMap((g) => g.hooks);
need(all.length === 1 && all[0].type === 'command' && all[0].command === 'cat "${CLAUDE_PLUGIN_ROOT}/hooks/guidance.md"', 'the hook must only print hooks/guidance.md');
// resume and fork keep the text from the saved conversation; firing there would add a second copy
need(hooks.SessionStart[0].matcher === 'startup|clear|compact', 'the hook must fire on startup, clear and compact only');
need(JSON.stringify(readdirSync(join(core, 'hooks')).sort()) === '["guidance.md","hooks.json"]', 'hooks/ must hold only guidance.md and hooks.json');
const text = read('hooks', 'guidance.md');
need(text.length < 9000, `guidance is ${text.length} characters; Claude Code cuts it at 10,000`);
need(/^[\n\x20-\x7e]*$/.test(text.replace(/\r\n/g, '\n')), 'guidance must be plain ASCII, so every shell prints it unchanged');

// GitHub Copilot ignores what the hook prints; it reads the same text as a plugin rule. One text, two ways in.
const hasRule = existsSync(join(core, 'rules', RULE));
need(hasRule && JSON.stringify(readdirSync(join(core, 'rules'))) === JSON.stringify([RULE]), `rules/ must hold only ${RULE}`);
need(hasRule && lf(read('rules', RULE)) === ruleFor(text), `rules/${RULE} must be its header and an exact copy of hooks/guidance.md: run node tools/sync-guidance.mjs`);

// 2. skills taken from other projects carry their licence
const skills = readdirSync(join(core, 'skills'));
const ADAPTED = ['accessibility-engineering', 'api-and-interface-design', 'claude-cookbooks', 'crewai', 'diagnosing-bugs', 'observability-and-instrumentation', 'performance-optimization', 'receiving-code-review'];
for (const s of ADAPTED) need(existsSync(join(core, 'skills', s, 'LICENSE')), `${s}: missing, or without its LICENSE`);
for (const s of skills) need(existsSync(join(core, 'skills', s, 'SOURCES.md')), `${s}: no SOURCES.md`);

// 3. nothing points at one computer or at personal set-up
const PERSONAL = /[A-Z]:[\\/]+(?:Users|repos)[\\/]|\/c\/Users\/|\/home\/(?!user\b|runner\b|you\b)[a-z]|\/Users\/(?!you\b|name\b|me\b)[A-Za-z]|personal:working-principle/;
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
const files = walk(core);
for (const f of files) { const m = readFileSync(f, 'utf8').match(PERSONAL); if (m) bad.push(`${f.slice(core.length + 1)}: ${m[0]}`); }
for (const b of bad) console.log('PROBLEM ' + b);
console.log(`checked ${files.length} files, ${skills.length} skills, guidance ${text.length} characters; problems ${bad.length}`);
process.exit(bad.length ? 1 : 0);
