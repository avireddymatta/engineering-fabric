#!/usr/bin/env node
// Fails if the plugin mentions a file that does not exist, a skill that does not exist, or a part removed in 0.3.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, resolve, dirname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..'), core = join(root, 'core');
const names = readdirSync(join(core, 'skills')).filter((s) => statSync(join(core, 'skills', s)).isDirectory());
const skills = names.map((s) => join(core, 'skills', s));
// Parts of earlier versions. A pointer to one of them would send the model to something it cannot load.
const REMOVED = ['testing', 'ui-engineering', 'engineering-workflow', 'implement-change', 'question-policy', 'verify-and-report', 'spec-and-plan', 'root-cause-debugging', 'api-and-integration', 'performance', 'refactor-and-design', 'release-and-operations', 'code-exploration', 'docs-and-decisions', 'finish-and-integrate', 'delegate-and-gate', 'worker-contract', 'skill-authoring', 'research-and-sources', 'review', 'design-studio', 'business-docs'];
const BUILT_IN = ['claude-api', 'code-review', 'simplify'];
const gone = new RegExp('`(?:engineering-fabric(?:-[a-z]+)?:)?(' + REMOVED.join('|') + ')`|specialists pack|optional pack|FABRIC_GATE|FABRIC_WORKER_GUARD');
let bad = 0, checked = 0;
const miss = (f, what) => { bad++; console.log(`MISSING ${f.slice(root.length + 1)} -> ${what}`); };
const walk = (d, o = []) => { for (const e of readdirSync(d, { withFileTypes: true })) { const p = join(d, e.name); e.isDirectory() ? walk(p, o) : /\.(md|mjs)$/.test(e.name) && o.push(p); } return o; };
for (const f of walk(core)) {
  if (/SOURCES\.md$/.test(f)) continue; // history: names what a source was used for at the time
  const text = readFileSync(f, 'utf8'), dir = skills.find((s) => f.startsWith(s + sep)) || core;
  if (f.startsWith(join(core, 'skills', 'claude-cookbooks', 'examples') + sep)) continue; // other people's notebooks: they mention their own files
  const guides = join(dir, 'guides'), known = [...names, ...BUILT_IN, ...(existsSync(guides) ? readdirSync(guides) : [])];
  const copied = f.startsWith(guides + sep);
  if (copied && !f.endsWith(sep + 'GUIDE.md')) continue; // background notes of the copied guides describe files of their own project
  const g = copied ? null : text.match(gone); if (g) miss(f, `${g[0]} (removed in 0.3)`);
  for (const m of text.matchAll(/`([a-z][a-z0-9-]+)`\s+skill\b/g)) { checked++; if (!known.includes(m[1])) miss(f, `skill ${m[1]}`); }
  for (const m of text.matchAll(/`((?:references|templates|scripts)\/[A-Za-z0-9_./-]+\.[a-z]+)`/g)) {
    checked++;
    if (![join(dir, m[1]), join(dirname(f), m[1]), ...skills.map((s) => join(s, m[1]))].some(existsSync)) miss(f, m[1]);
  }
  if (/[\\/]references[\\/]/.test(f)) for (const m of text.matchAll(/`([a-z][a-z0-9-]+\.md)`/g)) { checked++; if (!existsSync(join(dirname(f), m[1]))) miss(f, m[1]); }
}
console.log(`checked ${checked} references in ${skills.length} skills; missing ${bad}`);
process.exit(bad || !checked ? 1 : 0);
