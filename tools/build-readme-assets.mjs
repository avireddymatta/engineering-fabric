#!/usr/bin/env node
// Draws the README graphics (docs/assets/*.svg). Every number shown in a picture is in DATA below and
// explained in docs/EVIDENCE.md. Usage: node tools/build-readme-assets.mjs [--check]
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const out = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'docs', 'assets'), check = process.argv.includes('--check');

export const DATA = {
  context: [['Version 0.1', 'five plugins and block', 4160], ['Version 0.2', 'core and block', 1120]],
  // label, second line, then [passed, runs] for plain Claude, 0.1 and 0.2
  outcomes: [
    ['Refund: another tenant’s order is', 'refused exactly like a missing one', [0, 3], [3, 3], [8, 8]],
    ['Approval: another tenant’s request is', 'refused exactly like a missing one', [0, 3], [3, 3], [10, 10]],
    ['Database migration says', 'how to undo it', [0, 3], [3, 3], [3, 3]],
    ['AI feature answers clearly when', 'the AI service fails or hangs', [0, 3], [0, 3], [8, 8]],
    ['Unfamiliar, dangerous work:', 'asks the owner before building', [0, 4], [4, 4], [2, 2]],
  ],
  same: [['Seeded defects found, five small apps', '77 of 78', 'not run', '77 of 78'], ['Three small new features', 'full marks', 'not run', 'full marks']],
};

const THEMES = {
  light: { ink: '#16202E', mute: '#566375', line: '#D3DAE3', panel: '#F5F7FA', accent: '#C2410C', soft: '#FDF0E9', bg: '#FFFFFF' },
  dark: { ink: '#E8EDF4', mute: '#9DAABB', line: '#36414F', panel: '#161D27', accent: '#FF8F5E', soft: '#2B1D17', bg: '#0D1117' },
};
const FONT = `font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif"`;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const text = (x, y, s, { size = 20, fill, weight = 400, anchor = 'start' }) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${esc(s)}</text>`;
const svg = (w, h, title, desc, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="t d" ${FONT}>\n<title id="t">${esc(title)}</title>\n<desc id="d">${esc(desc)}</desc>\n${body.flat(9).join('\n')}\n</svg>\n`;

// Many plain threads: the agent's own work. Seven coloured ones, woven in only where they are needed.
function hero() {
  const W = 1280, H = 360, gap = 24, b = [], ys = Array.from({ length: 15 }, (_, i) => 12 + i * gap);
  b.push(`<defs><linearGradient id="f" x1="0" x2="1"><stop offset=".44" stop-color="#5F7694" stop-opacity="0"/><stop offset=".60" stop-color="#5F7694"/></linearGradient><clipPath id="c"><rect width="${W}" height="${H}" rx="14"/></clipPath></defs>`);
  b.push(`<g clip-path="url(#c)"><rect width="${W}" height="${H}" fill="#111C2C"/>`);
  const woven = [[792, 5, 9], [842, 2, 6], [892, 4, 12], [942, 8, 13], [1010, 1, 5], [1094, 3, 10], [1178, 6, 13]], w = 20;
  // under: the coloured thread in shade; then the plain threads; then the places where the coloured thread passes over
  for (const [x, a, z] of woven) b.push(`<rect x="${x - w / 2}" y="${ys[a] - 15}" width="${w}" height="${(z - a) * gap + 30}" rx="6" fill="#A9502B"/>`);
  for (const y of ys) b.push(`<rect x="0" y="${y - 5}" width="${W}" height="10" fill="url(#f)"/>`);
  woven.forEach(([x, a, z], k) => { for (let i = a; i <= z; i++) if ((i + k) % 2 === 0) b.push(`<rect x="${x - w / 2}" y="${ys[i] - 13}" width="${w}" height="26" rx="6" fill="#FF9466"/>`); });
  b.push(text(72, 168, 'Engineering', { size: 100, weight: 700, fill: '#FFFFFF' }), text(72, 274, 'Fabric', { size: 100, weight: 700, fill: '#FFFFFF' }), '</g>');
  return svg(W, H, 'Engineering Fabric', 'The name beside a woven pattern: many plain threads, with seven coloured threads woven in at a few places.', b);
}

function flow(c) {
  const b = [], x = 40, tx = 84;
  const node = (y, title, sub, o = {}) => [`<circle cx="${x}" cy="${y}" r="11" fill="${o.open ? c.bg : c.ink}" stroke="${c.ink}" stroke-width="3" ${o.open ? 'stroke-dasharray="5 4"' : ''}/>`, text(tx, y + 1, title, { size: 24, weight: 600, fill: c.ink }), text(tx, y + 30, sub, { size: 19, fill: c.mute })];
  b.push(`<path d="M${x} 40V${742}" stroke="${c.ink}" stroke-width="4" fill="none"/>`);
  b.push(`<path d="M${x} 140 C${x} 205 150 190 226 212" stroke="${c.accent}" stroke-width="5" fill="none"/>`, `<path d="M226 372 C150 392 ${x} 380 ${x} 440" stroke="${c.accent}" stroke-width="5" fill="none"/>`);
  b.push(`<rect x="226" y="192" width="552" height="200" rx="12" fill="${c.soft}" stroke="${c.accent}" stroke-width="2"/>`, text(250, 230, 'Yes: load that one skill, before editing', { size: 22, weight: 600, fill: c.accent }));
  ['Access and permissions', 'Stored data', 'Money, stock, approvals', 'Metrics and AI features', 'Screens and print', 'Unfamiliar business rules'].forEach((s, i) => { const cx = 250 + (i % 2) * 280, cy = 270 + Math.floor(i / 2) * 42; b.push(`<rect x="${cx}" y="${cy - 14}" width="8" height="16" rx="3" fill="${c.accent}"/>`, text(cx + 18, cy, s, { size: 19, fill: c.ink })); });
  ['No, for most', 'work: nothing', 'is loaded'].forEach((s, i) => b.push(text(64, 272 + i * 25, s, { size: 19, fill: c.ink, weight: 600 })));
  b.push(node(40, 'You ask, in your own words', 'Your project’s own rules come first'));
  b.push(node(140, 'Is one of these risks really in the change?', 'The model decides, from one line per skill'));
  b.push(node(450, 'The agent builds it, its own way', 'No coordinator, no scoring step, no required report'));
  b.push(node(547, 'Checks in proportion to the risk', 'The refused case, the repeat, the limit, the way back'));
  b.push(node(644, 'Independent review, only when you ask', 'A second agent starts from the business rules and tries to break it', { open: true }));
  b.push(node(741, 'A result you can judge', 'What was verified, and what is still unproven'));
  return svg(800, 790, 'How Engineering Fabric works', 'A request goes to the agent. If no listed risk is in the change, nothing is loaded and the agent simply builds it. If a risk is present, one matching skill is loaded first. Checks follow the risk, an independent review runs only on request, and the result says what was verified.', b);
}

function anatomy(c) {
  const b = [], row = (y, h, title, sub, o = {}) => [`<rect x="1" y="${y}" width="798" height="${h}" rx="12" fill="${o.fill || c.panel}" stroke="${o.stroke || c.line}" stroke-width="2" ${o.dash ? 'stroke-dasharray="7 5"' : ''}/>`, text(24, y + 35, title, { size: 22, weight: 600, fill: o.color || c.ink }), sub ? text(24, y + 64, sub, { size: 19, fill: c.mute }) : ''];
  const chips = (y, list, w, o = {}) => list.map((s, i) => [`<rect x="${24 + i * (w + 10)}" y="${y}" width="${w}" height="40" rx="8" fill="${c.bg}" stroke="${o.stroke || c.line}" stroke-width="1.5" ${o.dash ? 'stroke-dasharray="5 4"' : ''}/>`, text(24 + i * (w + 10) + w / 2, y + 26, s, { size: 18, fill: c.ink, anchor: 'middle' })]);
  b.push(row(1, 84, 'Your project', 'CLAUDE.md, own skills, tests. It comes first'));
  b.push(row(97, 84, 'Claude Code, the agent', 'Plans, writes, debugs and tests with its own judgement'));
  b.push(row(193, 116, 'Engineering Fabric core', '', { fill: c.soft, stroke: c.accent, color: c.accent }), chips(250, ['Short block', 'Seven skills', 'Setup', 'On-request review'], 180, { stroke: c.accent }));
  b.push(row(321, 116, 'Optional packs, only if you install them', '', { dash: true }), chips(378, ['Specialists', 'Design', 'Documents', 'Learning', 'Style'], 142, { dash: true }));
  b.push(row(449, 84, 'Your other plugins, MCP servers and permissions', 'Not changed. The core adds no hooks and connects to nothing'));
  return svg(800, 534, 'What Engineering Fabric adds', 'Layers from top to bottom: your project, which comes first; Claude Code; the Engineering Fabric core with a short block, seven skills, setup and an on-request reviewer; five optional packs; and your other tools, which are not changed.', b);
}

function outcomes(c) {
  const b = [], X = [372, 494, 616], H = 74, top = 78;
  b.push(text(0, 26, 'Each dot is one run', { size: 19, fill: c.mute }));
  ['Plain', '0.1', '0.2'].forEach((s, i) => b.push(text(X[i] - 7, 26, s, { size: 19, weight: 700, fill: i === 2 ? c.accent : c.ink })));
  b.push(`<circle cx="8" cy="48" r="7" fill="${c.ink}"/>`, text(22, 54, 'did it', { size: 18, fill: c.mute }), `<circle cx="92" cy="48" r="6" fill="none" stroke="${c.mute}" stroke-width="2"/>`, text(106, 54, 'did not', { size: 18, fill: c.mute }));
  DATA.outcomes.forEach(([l1, l2, ...arms], r) => { const y = top + r * H; b.push(`<path d="M0 ${y}H800" stroke="${c.line}" stroke-width="1.5"/>`, text(0, y + 32, l1, { size: 19, fill: c.ink }), text(0, y + 56, l2, { size: 19, fill: c.ink }));
    arms.forEach(([ok, n], a) => { const col = a === 2 ? c.accent : c.ink; for (let i = 0; i < n; i++) b.push(i < ok ? `<circle cx="${X[a] + i * 19}" cy="${y + 27}" r="7" fill="${col}"/>` : `<circle cx="${X[a] + i * 19}" cy="${y + 27}" r="6" fill="none" stroke="${c.mute}" stroke-width="2"/>`); b.push(text(X[a] - 7, y + 58, `${ok} of ${n}`, { size: 18, fill: c.mute })); }); });
  const y2 = top + DATA.outcomes.length * H + 14; b.push(`<rect x="0" y="${y2}" width="800" height="${50 + DATA.same.length * 34}" rx="10" fill="${c.panel}"/>`, text(16, y2 + 32, 'No measured difference', { size: 19, weight: 700, fill: c.ink }));
  DATA.same.forEach(([l, ...v], i) => { const y = y2 + 64 + i * 34; b.push(text(16, y, l, { size: 18, fill: c.ink })); v.forEach((s, a) => b.push(text(X[a] - 7, y, s, { size: 18, fill: c.mute }))); });
  return svg(800, y2 + 52 + DATA.same.length * 34, 'Selected results: plain Claude, version 0.1 and version 0.2', [...DATA.outcomes.map(([a, b2, p, o, n]) => `${a} ${b2}: plain ${p.join(' of ')}, 0.1 ${o.join(' of ')}, 0.2 ${n.join(' of ')}.`), ...DATA.same.map(([l, ...v]) => `${l}: plain ${v[0]}, 0.1 ${v[1]}, 0.2 ${v[2]}.`)].join(' '), b);
}

function context(c) {
  const b = [], max = 4160, W = 480, x0 = 210;
  DATA.context.forEach(([n, s, v], i) => { const y = 8 + i * 78, w = Math.round((v / max) * W); b.push(text(0, y + 24, n, { size: 20, weight: 600, fill: c.ink }), text(0, y + 48, s, { size: 17, fill: c.mute }), `<rect x="${x0}" y="${y + 4}" width="${w}" height="46" rx="4" fill="${i ? c.accent : c.mute}"/>`, text(x0 + w + 14, y + 35, v.toLocaleString('en-US'), { size: 24, weight: 700, fill: i ? c.accent : c.ink })); });
  b.push(`<path d="M${x0} 0V152" stroke="${c.ink}" stroke-width="2"/>`, text(x0, 180, 'Tokens present in every session before you type. Scale starts at zero.', { size: 17, fill: c.mute }));
  return svg(800, 192, 'Always-on text per session', 'Version 0.1 with five plugins: 4,160 tokens. Version 0.2 core: 1,120 tokens. This is not total token use.', b);
}

const files = { 'hero.svg': hero() };
for (const [t, c] of Object.entries(THEMES)) for (const [n, f] of Object.entries({ flow, anatomy, outcomes, context })) files[`${n}-${t}.svg`] = f(c);
let stale = 0;
for (const [f, s] of Object.entries(files)) { const p = path.join(out, f); if (check) { if (!fs.existsSync(p) || fs.readFileSync(p, 'utf8') !== s) { console.log('stale: ' + f); stale++; } } else { fs.mkdirSync(out, { recursive: true }); fs.writeFileSync(p, s); } }
if (stale) process.exit(1);
