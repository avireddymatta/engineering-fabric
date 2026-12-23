#!/usr/bin/env node
// Build upstream/PROVENANCE.json from every SOURCES.md table under core/ and packs/.
// Usage: node tools/build-provenance.mjs [--quiet]
// Tolerant: odd rows are reported, never fatal. Exports buildProvenance() for upstream-accept.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const LIB = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// Short names people use in SOURCES.md, mapped to manifest ids (matched after the full ids).
const ALIASES = {
  addyosmani: 'addyosmani-agent-skills', 'addy': 'addyosmani-agent-skills',
  anthropic: 'anthropics-skills', anthropics: 'anthropics-skills',
  caveman: 'juliusbrussee-caveman', codegraph: 'colbymchenry-codegraph',
  ecc: 'affaan-m-ecc', affaan: 'affaan-m-ecc', impeccable: 'pbakaus-impeccable',
  karpathy: 'multica-ai-karpathy-skills', pocock: 'mattpocock-skills', mattpocock: 'mattpocock-skills',
  ponytail: 'dietrichgebert-ponytail', superpowers: 'obra-superpowers', obra: 'obra-superpowers',
  'ui-ux-pro-max': 'nextlevelbuilder-ui-ux-pro-max', nextlevelbuilder: 'nextlevelbuilder-ui-ux-pro-max',
  'understand-anything': 'knowifylab-understand-anything',
  'link7373/agentic-bi-team': 'link7373-agentic-bi-team', 'link7373': 'link7373-agentic-bi-team', 'dbt-labs/dbt-agent-skills': 'dbt-labs-dbt-agent-skills',
  'mmccalla/coding-agent-skill-library': 'mmccalla-coding-agent-skill-library', 'onewave-ai/claude-skills': 'onewave-ai-claude-skills', 'borghei/claude-skills': 'borghei-claude-skills', knowifylab: 'knowifylab-understand-anything',
};

export function walk(dir, name, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, name, out);
    else if (e.name === name) out.push(p);
  }
  return out;
}

function detectSource(text, ids) {
  const t = text.toLowerCase();
  for (const id of ids) if (t.includes(id)) return id;
  const urlm = t.match(/github\.com\/([\w.-]+)\/([\w.-]+?)(?:\.git)?(?:[\s)`/]|$)/);
  if (urlm) { const id = `${urlm[1]}-${urlm[2]}`; if (ids.includes(id)) return id; }
  for (const [a, id] of Object.entries(ALIASES)) {
    if (new RegExp(`(^|[^a-z0-9-])${a.replace(/[-]/g, '\\-')}([^a-z0-9-]|$)`).test(t)) return id;
  }
  return null;
}

function classify(rowText, firstCell) {
  const t = rowText.toLowerCase();
  if (/copied verbatim|\bverbatim\b/.test(t) && !/nothing[^|]*verbatim/.test(t) && !/not copied verbatim/.test(t)) return 'copied-verbatim';
  if (/\bmerg(ed|e)\b/.test(t)) return 'merged';
  if (/restat|ideas|rewritten|written new|own words|adapted|abstracted|folded|taken/.test(t)) return 'restated';
  if (/\bdropped\b|\bnot used\b|\bnot copied\b|\bdeclined\b|\bnot taken\b|\brejected\b/.test(t)) return 'dropped';
  return 'unknown';
}

function cells(line) {
  let s = line.trim();
  if (s.startsWith('|')) s = s.slice(1);
  if (s.endsWith('|')) s = s.slice(0, -1);
  return s.split(/(?<!\\)\|/).map((c) => c.trim());
}

const SHA = /\b[0-9a-f]{40}\b/;
const SHA12 = /\b[0-9a-f]{12}\b/;

export function buildProvenance({ quiet = false, write = true } = {}) {
  const manifest = JSON.parse(fs.readFileSync(path.join(LIB, 'upstream', 'sources.json'), 'utf8'));
  const ids = Object.keys(manifest.sources).sort((a, b) => b.length - a.length);
  const customRoot = LIB;
  const inScope = (p) => /^(core|packs)\//.test(path.relative(LIB, p).split(path.sep).join('/'));
  const skillDirs = walk(path.join(LIB, 'core'), 'SKILL.md').concat(walk(path.join(LIB, 'packs'), 'SKILL.md')).map((p) => path.dirname(p)).filter(inScope);
  const srcFiles = walk(path.join(LIB, 'core'), 'SOURCES.md').concat(walk(path.join(LIB, 'packs'), 'SOURCES.md'));
  const skills = {};
  const unparsedSkills = [];
  const oddRows = [];

  for (const dir of skillDirs) {
    const rel = path.relative(customRoot, dir).split(path.sep).join('/');
    const name = path.basename(dir);
    const sf = path.join(dir, 'SOURCES.md');
    const entry = { name, dir: rel, hasSourcesFile: fs.existsSync(sf), original: false, sources: [] };
    skills[name] = entry;
    if (!entry.hasSourcesFile) { unparsedSkills.push({ skill: name, why: 'no SOURCES.md' }); continue; }
    const text = fs.readFileSync(sf, 'utf8').replace(/\r\n/g, '\n');
    if (/^\s*(original work|written new|nothing was copied)/im.test(text) || /^original\b/im.test(text.split('\n').slice(0, 4).join('\n'))) entry.originalNote = true;
    const lines = text.split('\n');
    let header = null; let lastCommit = null; const lastBySource = {};
    let tableRows = 0; let sourceRows = 0;
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (!line.trim().startsWith('|')) { header = null; continue; }
      const c = cells(line);
      if (c.every((x) => /^:?-{2,}:?$/.test(x) || x === '')) continue; // separator
      if (header === null) { header = c.map((x) => x.toLowerCase()); continue; }
      tableRows++;
      const rowText = c.join(' | ');
      const first = c[0] || '';
      if (/^(original|library-internal)/i.test(first) || /^original\b/i.test(first)) { entry.original = true; continue; }
      const ci = header.findIndex((h) => /commit/.test(h));
      let commitCell = ci >= 0 ? (c[ci] || '') : '';
      const hasPath = /`[^`]+`/.test(first);
      const src = detectSource(first, ids) || detectSource(rowText, ids);
      // Only rows that name a source and either a path or a commit are provenance rows.
      if (!src) {
        if (hasPath || SHA.test(rowText)) oddRows.push({ skill: name, line: i + 1, why: 'no source id recognised', row: rowText.slice(0, 120) });
        continue;
      }
      let sha = (commitCell.match(SHA) || [])[0] || (rowText.match(SHA) || [])[0] || null;
      if (!sha) {
        const s12 = (commitCell.match(SHA12) || [])[0];
        if (s12) { const full = manifest.sources[src].commit; sha = full.startsWith(s12) ? full : s12; }
      }
      if (!sha && /^same\b/i.test(commitCell.trim())) sha = lastBySource[src] || lastCommit;
      if (!sha) { oddRows.push({ skill: name, line: i + 1, why: 'no commit found (kept as null)', row: rowText.slice(0, 120) }); }
      if (sha) { lastBySource[src] = sha; lastCommit = sha; }
      const paths = [];
      for (const m of first.matchAll(/`([^`]+)`/g)) {
        let p = m[1].replace(/^upstream\/[^/]+\//, '').replace(/^\.\//, '').replace(/\s+\(.*$/, '');
        if (/^\w[\w./-]*$/.test(p) && (p.includes('/') || p.includes('.'))) paths.push(p);
      }
      const how = classify(c.slice(1).join(' | '), first);
      entry.sources.push({
        source: src, upstreamPath: paths.length ? paths : [], pinnedCommit: sha,
        how, sourcesLine: i + 1,
      });
      sourceRows++;
    }
    if (sourceRows === 0 && !entry.original && !entry.originalNote) unparsedSkills.push({ skill: name, why: `no source rows recognised (${tableRows} table rows)` });
  }

  const out = {
    generated: new Date().toISOString(),
    note: 'Generated by tools/build-provenance.mjs from core/ and packs/ SOURCES.md files. Do not edit by hand.',
    skills,
    oddRows,
  };
  const total = Object.keys(skills).length;
  const withSources = Object.values(skills).filter((s) => s.sources.length > 0).length;
  const originals = Object.values(skills).filter((s) => s.sources.length === 0 && (s.original || s.originalNote)).length;
  const parsed = withSources + originals;
  // Rewrite only when something other than the timestamp changed.
  const file = path.join(LIB, 'upstream', 'PROVENANCE.json');
  let previous = null;
  try { previous = JSON.parse(fs.readFileSync(file, 'utf8')); } catch { /* absent or unreadable: write it */ }
  const changed = !previous || JSON.stringify({ ...previous, generated: 0 }) !== JSON.stringify({ ...out, generated: 0 });
  if (write && changed) fs.writeFileSync(file, JSON.stringify(out, null, 2) + '\n');
  if (!quiet) {
    const hows = {};
    for (const s of Object.values(skills)) for (const e of s.sources) hows[e.how] = (hows[e.how] || 0) + 1;
    const bySrc = {};
    for (const s of Object.values(skills)) for (const e of s.sources) bySrc[e.source] = (bySrc[e.source] || 0) + 1;
    console.log(`SOURCES.md files: ${srcFiles.length}; custom skills: ${total}`);
    console.log(`parsed: ${parsed} of ${total} (${withSources} with upstream rows, ${originals} original-only)`);
    console.log('rows by how: ' + JSON.stringify(hows));
    console.log('rows by source: ' + JSON.stringify(bySrc));
    if (unparsedSkills.length) { console.log('NOT PARSED:'); for (const u of unparsedSkills) console.log(`  ${u.skill}: ${u.why}`); }
    if (oddRows.length) { console.log(`odd rows (${oddRows.length}):`); for (const o of oddRows.slice(0, 15)) console.log(`  ${o.skill}:${o.line} ${o.why}`); if (oddRows.length > 15) console.log('  ...'); }
    console.log(write && changed ? 'wrote upstream/PROVENANCE.json' : 'upstream/PROVENANCE.json left as it is');
  }
  return out;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  buildProvenance({ quiet: process.argv.includes('--quiet') });
}
