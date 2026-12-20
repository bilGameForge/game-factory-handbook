import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'docs', 'diagrams');

function walk(d, out = []) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

test('ecosystem map SVG lists every catalog repo (re-render after catalog changes)', () => {
  const cat = JSON.parse(fs.readFileSync(path.join(root, 'catalog', 'repos.json'), 'utf8'));
  const svg = fs.readFileSync(path.join(dir, 'ecosystem', '01_ecosystem_map.svg'), 'utf8');
  for (const r of cat.repos) assert.ok(svg.includes(r.id), `${r.id} missing from 01_ecosystem_map.svg; run docs/diagrams/render.sh`);
});

test('every figure has an SVG and a PNG with valid headers', () => {
  const files = walk(dir);
  for (const py of files.filter((f) => /\/\d\d_[^/]+\.py$/.test(f))) {
    const stem = py.replace(/\.py$/, '');
    const svg = fs.readFileSync(`${stem}.svg`, 'utf8');
    assert.ok(svg.trimStart().startsWith('<svg') && svg.trimEnd().endsWith('</svg>'), `${stem}.svg malformed`);
    assert.deepEqual([...fs.readFileSync(`${stem}.png`).subarray(0, 4)], [0x89, 0x50, 0x4e, 0x47], `${stem}.png not a PNG`);
  }
});

test('no machine-specific paths in the repo docs', () => {
  const bad = new RegExp(['/ho' + 'me/', '/data' + 'napps'].join('|'));
  for (const f of walk(path.join(root, 'docs')).filter((p) => /\.(md|py|svg|sh)$/.test(p))) {
    assert.ok(!bad.test(fs.readFileSync(f, 'utf8')), `${path.relative(root, f)} contains a machine path`);
  }
});
