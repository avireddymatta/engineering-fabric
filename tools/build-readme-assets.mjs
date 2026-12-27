#!/usr/bin/env node
// Draws the README graphics (docs/assets/*.svg). Every number shown in a picture is in DATA below and
// explained in docs/EVIDENCE.md. Usage: node tools/build-readme-assets.mjs [--check]
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const out = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'docs', 'assets'), check = process.argv.includes('--check');

export const DATA = {
  version: '0.3.0-rc.7',
  // label, second line, then [passed, runs] for plain Claude and for this version
  outcomes: [
    ['Refund: another tenant’s order is', 'refused exactly like a missing one', [0, 3], [3, 3]],
    ['Approval: another tenant’s request is', 'refused exactly like a missing one', [0, 3], [3, 3]],
    ['Receipt: another tenant’s order is', 'refused exactly like a missing one', [0, 3], [2, 3]],
    ['Database migration says', 'how to undo it', [0, 3], [3, 3]],
    ['AI feature answers clearly when', 'the AI service fails or hangs', [0, 3], [3, 3]],
  ],
  same: [['A new price: everywhere it matters', '3 of 3', '3 of 3'], ['Release README: old claims removed', '3 of 3', '3 of 3'], ['Renamed setting, plan for a move', '4 of 4', '4 of 4']],
};

const THEMES = {
  light: { ink: '#16202E', mute: '#566375', line: '#D3DAE3', panel: '#F5F7FA', accent: '#C2410C', soft: '#FDF0E9', bg: '#FFFFFF' },
  dark: { ink: '#E8EDF4', mute: '#9DAABB', line: '#36414F', panel: '#161D27', accent: '#FF8F5E', soft: '#2B1D17', bg: '#0D1117' },
};
const FONT = `font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif"`;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const text = (x, y, s, { size = 20, fill, weight = 400, anchor = 'start' }) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${esc(s)}</text>`;
const svg = (w, h, title, desc, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="t d" ${FONT}>\n<title id="t">${esc(title)}</title>\n<desc id="d">${esc(desc)}</desc>\n${body.flat(9).join('\n')}\n</svg>\n`;

// Many plain threads: the agent's own work. Five coloured ones, woven in only where they are needed.
function hero() {
  const W = 1280, H = 360, gap = 24, b = [], ys = Array.from({ length: 15 }, (_, i) => 12 + i * gap);
  b.push(`<defs><linearGradient id="f" x1="0" x2="1"><stop offset=".44" stop-color="#5F7694" stop-opacity="0"/><stop offset=".60" stop-color="#5F7694"/></linearGradient><clipPath id="c"><rect width="${W}" height="${H}" rx="14"/></clipPath></defs>`);
  b.push(`<g clip-path="url(#c)"><rect width="${W}" height="${H}" fill="#111C2C"/>`);
  const woven = [[812, 5, 9], [886, 2, 6], [960, 7, 13], [1050, 1, 5], [1150, 4, 11]], w = 20;
  // under: the coloured thread in shade; then the plain threads; then the places where the coloured thread passes over
  for (const [x, a, z] of woven) b.push(`<rect x="${x - w / 2}" y="${ys[a] - 15}" width="${w}" height="${(z - a) * gap + 30}" rx="6" fill="#A9502B"/>`);
  for (const y of ys) b.push(`<rect x="0" y="${y - 5}" width="${W}" height="10" fill="url(#f)"/>`);
  woven.forEach(([x, a, z], k) => { for (let i = a; i <= z; i++) if ((i + k) % 2 === 0) b.push(`<rect x="${x - w / 2}" y="${ys[i] - 13}" width="${w}" height="26" rx="6" fill="#FF9466"/>`); });
  b.push(text(72, 168, 'Engineering', { size: 100, weight: 700, fill: '#FFFFFF' }), text(72, 274, 'Fabric', { size: 100, weight: 700, fill: '#FFFFFF' }), '</g>');
  return svg(W, H, 'Engineering Fabric', 'The name beside a woven pattern: many plain threads, with five coloured threads woven in at a few places.', b);
}

function outcomes(c) {
  const b = [], X = [440, 620], H = 74, top = 78;
  b.push(text(0, 26, 'Each dot is one run', { size: 19, fill: c.mute }));
  ['Plain Claude', 'With Fabric'].forEach((s, i) => b.push(text(X[i] - 7, 26, s, { size: 19, weight: 700, fill: i === 1 ? c.accent : c.ink })));
  b.push(`<circle cx="8" cy="48" r="7" fill="${c.ink}"/>`, text(22, 54, 'did it', { size: 18, fill: c.mute }), `<circle cx="92" cy="48" r="6" fill="none" stroke="${c.mute}" stroke-width="2"/>`, text(106, 54, 'did not', { size: 18, fill: c.mute }));
  DATA.outcomes.forEach(([l1, l2, ...arms], r) => { const y = top + r * H; b.push(`<path d="M0 ${y}H800" stroke="${c.line}" stroke-width="1.5"/>`, text(0, y + 32, l1, { size: 19, fill: c.ink }), text(0, y + 56, l2, { size: 19, fill: c.ink }));
    arms.forEach(([ok, n], a) => { const col = a === 1 ? c.accent : c.ink; for (let i = 0; i < n; i++) b.push(i < ok ? `<circle cx="${X[a] + i * 19}" cy="${y + 27}" r="7" fill="${col}"/>` : `<circle cx="${X[a] + i * 19}" cy="${y + 27}" r="6" fill="none" stroke="${c.mute}" stroke-width="2"/>`); b.push(text(X[a] - 7, y + 58, `${ok} of ${n}`, { size: 18, fill: c.mute })); }); });
  const y2 = top + DATA.outcomes.length * H + 14; b.push(`<rect x="0" y="${y2}" width="800" height="${50 + DATA.same.length * 34}" rx="10" fill="${c.panel}"/>`, text(16, y2 + 32, 'No measured difference', { size: 19, weight: 700, fill: c.ink }));
  DATA.same.forEach(([l, ...v], i) => { const y = y2 + 64 + i * 34; b.push(text(16, y, l, { size: 18, fill: c.ink })); v.forEach((s, a) => b.push(text(X[a] - 7, y, s, { size: 18, fill: c.mute }))); });
  return svg(800, y2 + 52 + DATA.same.length * 34, `Selected results: plain Claude and Engineering Fabric ${DATA.version}`, [...DATA.outcomes.map(([a, b2, p, n]) => `${a} ${b2}: plain ${p.join(' of ')}, with Fabric ${n.join(' of ')}.`), ...DATA.same.map(([l, ...v]) => `${l}: plain ${v[0]}, with Fabric ${v[1]}.`)].join(' '), b);
}

const files = { 'hero.svg': hero() };
for (const [t, c] of Object.entries(THEMES)) for (const [n, f] of Object.entries({ outcomes })) files[`${n}-${t}.svg`] = f(c);
let stale = 0;
for (const [f, s] of Object.entries(files)) { const p = path.join(out, f); if (check) { if (!fs.existsSync(p) || fs.readFileSync(p, 'utf8') !== s) { console.log('stale: ' + f); stale++; } } else { fs.mkdirSync(out, { recursive: true }); fs.writeFileSync(p, s); } }
if (stale) process.exit(1);
