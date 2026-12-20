#!/usr/bin/env node
// Generates the game-factory-handbook brand kit (open book with a cube, green accent): docs/assets/{logo,icon,social}.svg, assets/logo.svg, docs/assets/icons/icon-*.svg, then PNGs via inkscape.
// Usage: node tools/brand/gen.mjs [--no-png]
import { mkdirSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const C = { bg: '#070d1c', bg2: '#0b1530', cy: '#00e5ff', sky: '#38bdf8', gn: '#00ff9d', mg: '#ff4fd8', am: '#ffb02e', tx: '#e6f4ff', dim: '#7aa2c8' };
const MONO = "'JetBrains Mono','DejaVu Sans Mono','Menlo','Consolas',monospace";
const f = (n) => +n.toFixed(2);

const defs = `<defs>
  <filter id="glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <filter id="tglow" x="-10%" y="-20%" width="120%" height="140%"><feGaussianBlur stdDeviation="1.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <linearGradient id="bgg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.bg2}"/><stop offset="1" stop-color="${C.bg}"/></linearGradient>
  <linearGradient id="top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7ff6ff"/><stop offset="1" stop-color="${C.cy}"/></linearGradient>
  <linearGradient id="left" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.gn}"/><stop offset="1" stop-color="#00a86b"/></linearGradient>
  <linearGradient id="right" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.mg}"/><stop offset="1" stop-color="#9a1f86"/></linearGradient>
</defs>`;

const hex = (cx, cy, r, rot = -90) => Array.from({ length: 6 }, (_, i) => { const a = (rot + i * 60) * Math.PI / 180; return `${f(cx + r * Math.cos(a))},${f(cy + r * Math.sin(a))}`; }).join(' ');
function gearPath(cx, cy, rOut, rIn, teeth) { // trapezoid teeth
  const pts = [], step = 2 * Math.PI / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step - Math.PI / 2;
    for (const [da, r] of [[-0.30, rIn], [-0.17, rOut], [0.17, rOut], [0.30, rIn]]) pts.push([cx + r * Math.cos(a + da * step * 1.6), cy + r * Math.sin(a + da * step * 1.6)]);
  }
  return 'M' + pts.map((p) => `${f(p[0])},${f(p[1])}`).join('L') + 'Z';
}
function cube(cx, cy, s) { // isometric cube, s = edge to vertex
  const dx = s * Math.cos(Math.PI / 6), dy = s / 2;
  const T = [[cx, cy - s], [cx + dx, cy - dy], [cx, cy], [cx - dx, cy - dy]], L = [[cx - dx, cy - dy], [cx, cy], [cx, cy + s], [cx - dx, cy + dy]], R = [[cx, cy], [cx + dx, cy - dy], [cx + dx, cy + dy], [cx, cy + s]];
  const P = (a) => a.map((p) => `${f(p[0])},${f(p[1])}`).join(' ');
  return `<polygon points="${P(L)}" fill="url(#left)"/><polygon points="${P(R)}" fill="url(#right)"/><polygon points="${P(T)}" fill="url(#top)"/><g fill="none" stroke="${C.bg}" stroke-width="${f(s / 22)}" stroke-linejoin="round" opacity=".7"><polygon points="${P(T)}"/><polygon points="${P(L)}"/><polygon points="${P(R)}"/></g>`;
}
// emblem centred on (cx,cy) with outer hexagon radius R: an open book with a cube resting on its pages
function emblem(cx, cy, R) {
  const k = R / 190, sw = (w) => f(w * k);
  const X = (x) => f(cx + x * k), Y = (y) => f(cy + y * k);
  const nodes = hex(cx, cy, R).split(' ').map((p) => { const [x, y] = p.split(','); return `<circle cx="${x}" cy="${y}" r="${sw(9)}" fill="${C.bg}" stroke="${C.gn}" stroke-width="${sw(4)}"/>`; }).join('');
  const left = `M${X(0)},${Y(104)} C${X(-34)},${Y(84)} ${X(-80)},${Y(80)} ${X(-124)},${Y(92)} L${X(-124)},${Y(22)} C${X(-80)},${Y(10)} ${X(-34)},${Y(14)} ${X(0)},${Y(36)} Z`;
  const right = `M${X(0)},${Y(104)} C${X(34)},${Y(84)} ${X(80)},${Y(80)} ${X(124)},${Y(92)} L${X(124)},${Y(22)} C${X(80)},${Y(10)} ${X(34)},${Y(14)} ${X(0)},${Y(36)} Z`;
  const lines = [-1, 1].map((sd) => [44, 60, 76].map((y, i) => `<path d="M${X(sd * 18)},${Y(y + 4 + i * 0)} C${X(sd * 44)},${Y(y - 12)} ${X(sd * 74)},${Y(y - 14)} ${X(sd * 102)},${Y(y - 8)}" />`).join('')).join('');
  return `<g filter="url(#glow)">
    <polygon points="${hex(cx, cy, R)}" fill="url(#bgg)" stroke="${C.gn}" stroke-width="${sw(6)}" stroke-linejoin="round"/>
    <polygon points="${hex(cx, cy, R * 0.86, -60)}" fill="none" stroke="${C.sky}" stroke-width="${sw(3)}" stroke-dasharray="${sw(14)} ${sw(9)}" opacity=".8"/>
    <path d="${left}" fill="${C.bg2}" stroke="${C.gn}" stroke-width="${sw(5)}" stroke-linejoin="round"/>
    <path d="${right}" fill="${C.bg2}" stroke="${C.gn}" stroke-width="${sw(5)}" stroke-linejoin="round"/>
    <g fill="none" stroke="${C.sky}" stroke-width="${sw(3)}" stroke-linecap="round" opacity=".7">${lines}</g>
    ${nodes}
  </g>${cube(cx, cy - 34 * k, 58 * k)}`;
}
const svg = (w, h, body, extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" ${extra}>\n${defs}\n${body}\n</svg>\n`;
const grid = (w, h, step, op = 0.07) => { let d = ''; for (let x = 0; x <= w; x += step) d += `M${x},0V${h}`; for (let y = 0; y <= h; y += step) d += `M0,${y}H${w}`; return `<path d="${d}" stroke="${C.cy}" stroke-width="1" opacity="${op}" fill="none"/>`; };

// ---- square icon (no text) ----
const iconSvg = svg(512, 512, `<rect width="512" height="512" rx="96" fill="url(#bgg)"/>${grid(512, 512, 32)}<rect x="6" y="6" width="500" height="500" rx="90" fill="none" stroke="${C.cy}" stroke-width="4" opacity=".6"/>${emblem(256, 256, 190)}`);

// ---- conveyor strip with little cubes ----
function conveyor(x, y, w) {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="10" rx="5" fill="${C.bg2}" stroke="${C.sky}" stroke-width="2"/>`;
  for (let i = 0; i < w / 22; i++) s += `<line x1="${x + 10 + i * 22}" y1="${y + 2}" x2="${x + 4 + i * 22}" y2="${y + 8}" stroke="${C.sky}" stroke-width="2" opacity=".6"/>`;
  const cols = [['url(#left)'], ['url(#right)'], ['url(#top)']];
  for (let i = 0, cx = x + 40; cx < x + w - 24; i++, cx += 110) s += `<g transform="translate(${cx} ${y - 4})"><polygon points="-12,-10 0,-17 12,-10 12,2 0,9 -12,2" fill="${cols[i % 3][0]}" stroke="${C.bg}" stroke-width="1.5" stroke-linejoin="round"/></g>`;
  return s;
}
const chip = (x, y, t, col) => `<g><rect x="${x}" y="${y}" width="${t.length * 13 + 24}" height="30" rx="8" fill="${C.bg}" stroke="${col}" stroke-width="2"/><text x="${x + 12}" y="${y + 21}" font-family="${MONO}" font-size="16" font-weight="700" fill="${col}" letter-spacing="1.5">${t}</text></g>`;

// ---- hero banner 1200x360 ----
const heroSvg = svg(1200, 360, `<rect width="1200" height="360" fill="url(#bgg)"/>${grid(1200, 360, 40)}
${emblem(190, 170, 132)}
<text x="364" y="132" font-family="${MONO}" font-size="50" font-weight="800" fill="${C.tx}" letter-spacing="6" filter="url(#tglow)">GAME FACTORY</text>
<text x="360" y="222" font-family="${MONO}" font-size="84" font-weight="800" fill="${C.gn}" letter-spacing="6" filter="url(#tglow)">HANDBOOK</text>
<text x="364" y="266" font-family="${MONO}" font-size="19" fill="${C.dim}" letter-spacing="1.5">the map, the rules and the memory of the ecosystem</text>
${chip(364, 288, 'MAP', C.gn)}${chip(458, 288, 'CATALOG', C.sky)}${chip(588, 288, 'SYNC', C.mg)}${chip(682, 288, 'REPORTS', C.am)}
${conveyor(790, 330, 380)}
<g opacity=".9"><text x="1170" y="64" text-anchor="end" font-family="${MONO}" font-size="15" fill="${C.dim}" letter-spacing="2">16 REPOS · 10 PAGES · 1 CHECKER</text>
<text x="1170" y="90" text-anchor="end" font-family="${MONO}" font-size="15" fill="${C.gn}" letter-spacing="2">catalog-driven · link-checked</text></g>`);

// ---- social card 1280x640 ----
const socialSvg = svg(1280, 640, `<rect width="1280" height="640" fill="url(#bgg)"/>${grid(1280, 640, 40)}
${emblem(640, 230, 150)}
<text x="640" y="450" text-anchor="middle" font-family="${MONO}" font-size="64" font-weight="800" fill="${C.tx}" letter-spacing="6" filter="url(#tglow)">GAME FACTORY <tspan fill="${C.gn}">HANDBOOK</tspan></text>
<text x="640" y="500" text-anchor="middle" font-family="${MONO}" font-size="24" fill="${C.dim}" letter-spacing="2">the central documentation for the whole ecosystem</text>
${chip(404, 530, 'MAP', C.gn)}${chip(498, 530, 'CATALOG', C.sky)}${chip(628, 530, 'SYNC', C.mg)}${chip(722, 530, 'REPORTS', C.am)}
${conveyor(240, 600, 800)}`);

// ---- category icons 64x64 ----
const G = { cy: C.cy, gn: C.gn, mg: C.mg, am: C.am, sky: C.sky };
const glyphs = {
  catalog: [`<rect x="18" y="16" width="28" height="32" rx="3"/><path d="M24 25h16M24 32h16M24 39h10"/><circle cx="44" cy="44" r="6" fill="${C.bg}"/>`, C.gn],
  'sync-check': [`<path d="M18 30a14 14 0 0124-8l4 4M46 34a14 14 0 01-24 8l-4-4"/><path d="M46 16v10H36M18 48V38h10"/><path d="M27 32l4 4 7-8" stroke="${C.gn}"/>`, C.cy],
  pages: [`<path d="M32 22C26 18 20 18 14 20v26c6-2 12-2 18 2 6-4 12-4 18-2V20c-6-2-12-2-18 2zM32 22v26"/>`, C.sky],
  reports: [`<path d="M18 46V20M18 46h30"/><rect x="24" y="32" width="6" height="14"/><rect x="34" y="24" width="6" height="22"/><rect x="44" y="36" width="0.1" height="10"/>`, C.am],
  diagrams: [`<rect x="14" y="18" width="14" height="10" rx="2"/><rect x="36" y="18" width="14" height="10" rx="2"/><rect x="25" y="38" width="14" height="10" rx="2"/><path d="M21 28v4h11v6M43 28v4H32"/>`, C.mg],
  backlink: [`<path d="M27 37l10-10"/><path d="M30 24l4-4a8 8 0 0112 12l-4 4M34 40l-4 4a8 8 0 01-12-12l4-4"/>`, C.gn],
};
const iconSvgs = Object.fromEntries(Object.entries(glyphs).map(([name, [body, col]]) => [name, svg(64, 64, `<rect x="4" y="4" width="56" height="56" rx="12" fill="${C.bg}" stroke="${col}" stroke-width="1.75"/><path d="M20 4v56M36 4v56M52 4v56M4 20h56M4 36h56M4 52h56" stroke="${col}" stroke-width=".5" opacity=".12"/><g fill="none" stroke="${col}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${body}</g>`)]));

// ---- write ----
const out = (rel, s) => { const p = join(ROOT, rel); mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, s); return p; };
const png = process.argv.includes('--no-png') ? () => {} : (rel, w) => { const p = join(ROOT, rel); execFileSync('inkscape', [p, '--export-type=png', `--export-filename=${p.replace(/\.svg$/, '.png')}`, `--export-width=${w}`], { stdio: 'ignore' }); };
for (const [rel, s, w] of [['assets/logo.svg', iconSvg, 512], ['docs/assets/icon.svg', iconSvg, 512], ['docs/assets/logo.svg', heroSvg, 1200], ['docs/assets/social.svg', socialSvg, 1280]]) { out(rel, s); png(rel, w); }
for (const [n, s] of Object.entries(iconSvgs)) { const rel = `docs/assets/icons/icon-${n}.svg`; out(rel, s); png(rel, 128); }
console.log(`brand kit written: 4 hero/icon/social + ${Object.keys(iconSvgs).length} category icons`);
