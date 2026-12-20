#!/usr/bin/env node
// Fails if a skill mentions `references/x`, `templates/x` or `scripts/x` (in backticks) that does not exist in that skill or any other skill.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const skills = [];
for (const base of ['core/skills', ...readdirSync(join(root, 'packs')).map((p) => `packs/${p}/skills`)]) {
  for (const s of readdirSync(join(root, base))) if (statSync(join(root, base, s)).isDirectory()) skills.push(join(root, base, s));
}
let bad = 0, checked = 0;
const walk = (d, o = []) => { for (const e of readdirSync(d, { withFileTypes: true })) { const p = join(d, e.name); e.isDirectory() ? walk(p, o) : /\.md$/.test(e.name) && o.push(p); } return o; };
for (const dir of skills) {
  for (const f of walk(dir)) {
    if (/[\\/]reference[\\/]|SOURCES\.md$/.test(f)) continue;
    const text = readFileSync(f, 'utf8');
    for (const m of text.matchAll(/`((?:references|templates|scripts)\/[A-Za-z0-9_./-]+\.[a-z]+)`/g)) {
      const rel = m[1];
      const cands = [join(dir, rel), join(dirname(f), rel), ...skills.map((s) => join(s, rel))]; // cross-skill pointers are allowed if the file exists in some skill
      checked++;
      if (!cands.some(existsSync)) { bad++; console.log(`MISSING ${f.slice(root.length + 1)} -> ${rel}`); }
    }
  }
}
console.log(`checked ${checked} references in ${skills.length} skills; missing ${bad}`);
process.exit(bad ? 1 : 0);
