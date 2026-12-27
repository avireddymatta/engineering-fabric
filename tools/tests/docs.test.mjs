// The document check must notice each kind of mistake it promises to find.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { at, node, tmp } from './helpers.mjs';
const check = at('tools', 'check-docs.mjs');
const copy = (t) => { const d = tmp(t, 'docs'); for (const f of ['.claude-plugin', 'core', 'docs', 'examples', 'tools', 'licenses', 'upstream']) fs.cpSync(at(f), path.join(d, f), { recursive: true }); for (const f of fs.readdirSync(at('.'))) if (/^(LICENSE|NOTICE|.*\.md)$/.test(f)) fs.copyFileSync(at(f), path.join(d, f)); return d; };
const change = (d, f, from, to) => { const p = path.join(d, f), s = fs.readFileSync(p, 'utf8'); assert.ok(s.includes(from), from); fs.writeFileSync(p, s.replace(from, to)); };
const add = (f, text) => (d) => fs.appendFileSync(path.join(d, f), '\n' + text + '\n');

test('the real documents pass', () => { const r = node([check]); assert.equal(r.status, 0, r.stdout); });
for (const [name, breakIt, says] of [
  ['a dead link', add('docs/USAGE.md', '[x](NOPE.md)'), /dead link NOPE\.md/],
  ['a link to a heading that is gone', add('docs/USAGE.md', '[x](INSTALL.md#nope)'), /no heading for INSTALL\.md#nope/],
  ['a wrong count', add('README.md', 'It has 25 skills.'), /"25 skills"/],
  ['a wrong count in words', add('docs/USAGE.md', 'Seven adapted skills.'), /"Seven adapted skills"/],
  ['a skill missing from the README', (d) => change(d, 'README.md', '| `crewai` |', '| crew |'), /no table row for crewai/],
  ['a skill without its entry', (d) => change(d, 'docs/CAPABILITIES.md', '· `crewai`', '· `crew`'), /no entry for crewai/],
  ['an entry without its limits', (d) => change(d, 'docs/CAPABILITIES.md', '- **Limits:** no certification', '- No certification'), /security has no "Limits"/],
  ['a wrong name in copied settings', (d) => change(d, 'docs/INSTALL.md', '    "engineering-fabric@engineering-fabric": true', '    "fabric@engineering-fabric": true'), /in a settings example is not/],
  ['a table row without a cell', (d) => change(d, 'docs/COMPATIBILITY.md', ' | **no**, [see below](#openai-codex) |', ' |'), /has 4 cells, not 5/],
  ['an unused picture', (d) => fs.writeFileSync(path.join(d, 'docs', 'assets', 'old.svg'), '<svg/>'), /old\.svg: not used/],
  ['a retired name', add('docs/USAGE.md', 'Use `money-and-state`.'), /earlier version/],
  ['another install command', add('docs/INSTALL.md', '`claude plugin install fabric@somewhere`'), /unexpected command/],
  ['the VS Code way that fails', add('docs/USAGE.md', 'In VS Code run **Chat: Install Plugin from Source**.'), /does not work with this repository/],
  ['an old version', (d) => change(d, 'core/.claude-plugin/plugin.json', '"version": "', '"version": "9.'), /does not name version 9\./],
  ['a guidance that was changed after the comparison', add('core/hooks/guidance.md', '- One more line.'), /changed since the comparison/],
  ['a skill description that was changed after it', (d) => change(d, 'core/skills/security/SKILL.md', 'description: Use when', 'description: Use if'), /changed since the comparison/],
  ['a picture of another version', (d) => change(d, 'README.md', 'Results of 0', 'Results of 9'), /the picture must say/],
  ['a page nobody links to', (d) => fs.writeFileSync(path.join(d, 'docs', 'LOST.md'), '# Lost\n'), /LOST\.md: no page links/],
  ['two titles', add('docs/USAGE.md', '# Again'), /exactly one title/],
]) test(`refused: ${name}`, (t) => { const d = copy(t); breakIt(d); const r = node([check, d]); assert.equal(r.status, 1); assert.match(r.stdout, says); });
