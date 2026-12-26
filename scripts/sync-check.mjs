#!/usr/bin/env node
// sync-check: keeps the Game Factory Handbook and the ecosystem repos aware of each other.
// Zero dependencies, Node >= 20. Read-only: never edits the handbook or any other repo.
//
//   node scripts/sync-check.mjs [--json] [--report-only] [--src-root DIR] [--stale-days N]
//
// Exit codes: 0 ok, 1 problems found, 2 usage error. With --json prints {ok,data,error,next}.

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const HANDBOOK_URL = 'https://github.com/bilGameForge/game-factory-handbook';
export const ROLES = ['hub', 'game', 'game-tool', 'pipeline', 'audio', 'assets', 'tracking', 'ontology', 'format', 'gateway', 'foreman', 'security'];
export const STATUSES = ['active', 'released', 'building', 'planned', 'archived'];
export const VISIBILITIES = ['public', 'private', 'unpublished'];
const ID_RE = /^[a-z][a-z0-9-]{0,63}$/;
const DEFAULT_STALE_DAYS = 14;

const here = path.dirname(fileURLToPath(import.meta.url));
export const DEFAULT_HANDBOOK_ROOT = path.resolve(here, '..');

// ---------- helpers ----------

function git(repoDir, args) {
  try {
    return execFileSync('git', ['-C', repoDir, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return null;
  }
}

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function walk(dir, filter, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name === 'node_modules' || ent.name === '.git') continue;
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, filter, out);
    else if (filter(p)) out.push(p);
  }
  return out;
}

function toPosix(p) {
  return p.split(path.sep).join('/');
}

// ---------- catalog ----------

export function validateCatalog(cat) {
  const problems = [];
  const add = (m) => problems.push(m);
  if (!cat || typeof cat !== 'object' || Array.isArray(cat)) return ['catalog: must be a JSON object'];
  if (cat.schema !== 1) add('catalog: "schema" must be 1');
  if (typeof cat.handbook !== 'string' || !/^https:\/\/github\.com\/[^/]+\/[^/]+$/.test(cat.handbook)) add('catalog: "handbook" must be a GitHub repo URL');
  if (!Array.isArray(cat.repos) || cat.repos.length === 0) {
    add('catalog: "repos" must be a non-empty array');
    return problems;
  }
  const seen = new Set();
  cat.repos.forEach((r, i) => {
    const where = `repos[${i}]${r && r.id ? ` (${r.id})` : ''}`;
    if (!r || typeof r !== 'object' || Array.isArray(r)) return add(`${where}: must be an object`);
    if (typeof r.id !== 'string' || !ID_RE.test(r.id)) add(`${where}: "id" must match ${ID_RE}`);
    else if (seen.has(r.id)) add(`${where}: duplicate id`);
    else seen.add(r.id);
    if (r.github !== null && !(typeof r.github === 'string' && /^https:\/\/github\.com\/[^/]+\/[^/]+$/.test(r.github))) add(`${where}: "github" must be a GitHub repo URL or null`);
    if (r.local !== null && typeof r.local !== 'string') add(`${where}: "local" must be a string or null`);
    if (typeof r.local === 'string' && (path.isAbsolute(r.local) || /^[A-Za-z]:/.test(r.local))) add(`${where}: "local" must be relative`);
    if (!ROLES.includes(r.role)) add(`${where}: "role" must be one of ${ROLES.join('|')}`);
    if (!STATUSES.includes(r.status)) add(`${where}: "status" must be one of ${STATUSES.join('|')}`);
    if (!VISIBILITIES.includes(r.visibility)) add(`${where}: "visibility" must be one of ${VISIBILITIES.join('|')}`);
    if (typeof r.summary !== 'string' || !r.summary.trim()) add(`${where}: "summary" must be a non-empty string`);
    if (!Array.isArray(r.docs) || r.docs.some((d) => typeof d !== 'string' || !d || path.isAbsolute(d))) add(`${where}: "docs" must be an array of repo-relative paths`);
    if (typeof r.handbook_page !== 'string' || !/^handbook\/02-repos\/[A-Za-z0-9._-]+\.md$/.test(r.handbook_page)) add(`${where}: "handbook_page" must be handbook/02-repos/<name>.md`);
    if (typeof r.expects_backlink !== 'boolean') add(`${where}: "expects_backlink" must be boolean`);
    for (const field of ['bootstrap', 'alias']) {
      if (r[field] !== undefined && (typeof r[field] !== 'string' || !/^[a-z0-9][a-z0-9_-]*$/.test(r[field])))
        add(`${where}: invalid ${field}`);
    }
    if (r.published !== undefined && typeof r.published !== 'boolean') add(`${where}: "published" must be boolean when present`);
    if (r.verified !== undefined) {
      const v = r.verified;
      if (!v || typeof v !== 'object' || typeof v.head !== 'string' || !/^[0-9a-f]{7,40}$/.test(v.head) || typeof v.tests !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v.date || '')) add(`${where}: "verified" must be {head (hex), tests (string), date (YYYY-MM-DD)}`);
    }
  });
  const pages = new Set();
  for (const r of cat.repos) {
    if (r && typeof r.handbook_page === 'string') {
      if (pages.has(r.handbook_page)) add(`catalog: handbook_page used twice: ${r.handbook_page}`);
      pages.add(r.handbook_page);
    }
  }
  return problems;
}

// ---------- links ----------

function stripCode(text) {
  return text
    .replace(/^(```|~~~)[^\n]*\n[\s\S]*?^\1[^\n]*$/gm, '')
    .replace(/`[^`\n]*`/g, '');
}

export function githubSlug(heading) {
  const plain = heading
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[`*]/g, '')
    .replace(/<[^>]+>/g, '')
    .trim()
    .toLowerCase();
  return plain.replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');
}

function anchorsOf(file, cache) {
  if (cache.has(file)) return cache.get(file);
  const set = new Set();
  const counts = new Map();
  const text = stripCode(fs.readFileSync(file, 'utf8'));
  for (const m of text.matchAll(/^#{1,6}\s+(.+?)\s*#*\s*$/gm)) {
    const base = githubSlug(m[1]);
    const n = counts.get(base) || 0;
    counts.set(base, n + 1);
    set.add(n === 0 ? base : `${base}-${n}`);
  }
  cache.set(file, set);
  return set;
}

export function extractLinks(text) {
  const body = stripCode(text);
  const out = [];
  for (const m of body.matchAll(/!?\[[^\]\n]*\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g)) out.push(m[1]);
  for (const m of body.matchAll(/^\s{0,3}\[[^\]\n]+\]:\s*<?(\S+?)>?(?:\s+.*)?$/gm)) out.push(m[1]);
  return out;
}

export function checkLinks(handbookRoot) {
  const files = [];
  for (const f of ['README.md', 'AGENTS.md', 'CHANGELOG.md']) {
    const p = path.join(handbookRoot, f);
    if (fs.existsSync(p)) files.push(p);
  }
  for (const d of ['handbook', 'reports', 'docs']) walk(path.join(handbookRoot, d), (p) => p.endsWith('.md'), files);
  const broken = [];
  const cache = new Map();
  let checked = 0;
  for (const file of files) {
    const rel = toPosix(path.relative(handbookRoot, file));
    for (const raw of extractLinks(fs.readFileSync(file, 'utf8'))) {
      if (/^[a-z][a-z0-9+.-]*:/i.test(raw) || raw.startsWith('//')) continue;
      checked++;
      let [target, frag] = raw.split('#');
      let decoded = target;
      try { decoded = decodeURIComponent(target); } catch { /* keep raw */ }
      const dest = decoded === '' ? file : decoded.startsWith('/') ? path.join(handbookRoot, decoded) : path.resolve(path.dirname(file), decoded);
      if (!fs.existsSync(dest)) {
        broken.push({ file: rel, link: raw, reason: 'missing file' });
        continue;
      }
      if (frag && fs.statSync(dest).isFile() && dest.endsWith('.md')) {
        let f = frag;
        try { f = decodeURIComponent(frag); } catch { /* keep */ }
        if (!anchorsOf(dest, cache).has(f.toLowerCase())) broken.push({ file: rel, link: raw, reason: 'missing anchor' });
      }
    }
  }
  return { files: files.length, checked, broken };
}

// ---------- refresh markers ----------

export function findRefreshMarkers(handbookRoot) {
  const out = [];
  const files = [];
  for (const d of ['handbook', 'reports', 'docs']) walk(path.join(handbookRoot, d), (p) => p.endsWith('.md'), files);
  for (const file of files) {
    const lines = fs.readFileSync(file, 'utf8').split('\n');
    lines.forEach((line, i) => {
      for (const m of line.matchAll(/<!--\s*refresh-after:\s*([a-z0-9-]+)\s*-->/g)) {
        out.push({ file: toPosix(path.relative(handbookRoot, file)), line: i + 1, repo: m[1] });
      }
    });
  }
  return out;
}

// ---------- main check ----------

function pageDate(handbookRoot, rel) {
  const abs = path.join(handbookRoot, rel);
  if (!fs.existsSync(abs)) return null;
  const mtime = fs.statSync(abs).mtime;
  const dirty = git(handbookRoot, ['status', '--porcelain', '--', rel]);
  const committed = git(handbookRoot, ['log', '-1', '--format=%cI', '--', rel]);
  if (committed && dirty === '') return new Date(committed);
  return mtime;
}

export function runSyncCheck(opts = {}) {
  const handbookRoot = path.resolve(opts.handbookRoot || DEFAULT_HANDBOOK_ROOT);
  const srcRoot = path.resolve(opts.srcRoot || process.env.HANDBOOK_SRC_ROOT || path.dirname(handbookRoot));
  const staleDays = opts.staleDays ?? DEFAULT_STALE_DAYS;
  const reportOnly = !!opts.reportOnly;
  const problems = [];
  const warnings = [];
  const soft = reportOnly ? warnings : problems; // adoption-dependent findings

  const catalogFile = path.join(handbookRoot, 'catalog', 'repos.json');
  let catalog;
  try {
    catalog = readJson(catalogFile);
  } catch (e) {
    return { problems: [`catalog/repos.json unreadable: ${e.message}`], warnings, data: { handbook: handbookRoot } };
  }
  const shape = validateCatalog(catalog);
  problems.push(...shape);
  const repos = Array.isArray(catalog.repos) ? catalog.repos.filter((r) => r && typeof r === 'object') : [];
  const handbookUrl = (typeof catalog.handbook === 'string' ? catalog.handbook : HANDBOOK_URL).toLowerCase();

  // (c) pages <-> catalog
  const pageSet = new Set(repos.map((r) => r.handbook_page).filter(Boolean));
  for (const r of repos) {
    if (r.handbook_page && !fs.existsSync(path.join(handbookRoot, r.handbook_page))) problems.push(`${r.id}: handbook page missing: ${r.handbook_page}`);
  }
  const pagesDir = path.join(handbookRoot, 'handbook', '02-repos');
  for (const f of walk(pagesDir, (p) => p.endsWith('.md'))) {
    const rel = toPosix(path.relative(handbookRoot, f));
    if (path.basename(f).toLowerCase() === 'readme.md') continue;
    if (!pageSet.has(rel)) problems.push(`page not in catalog: ${rel}`);
  }

  // (b) + (e) per repo
  const now = Date.now();
  const repoRows = [];
  for (const r of repos) {
    const row = { id: r.id, local: r.local ?? null, present: false, head: null, lastCommit: null, backlink: 'n/a', pageDate: null, stale: false };
    if (typeof r.local === 'string') {
      const dir = path.resolve(srcRoot, r.local);
      if (fs.existsSync(dir) && fs.statSync(dir).isDirectory()) {
        row.present = true;
        row.head = git(dir, ['rev-parse', '--short', 'HEAD']);
        row.lastCommit = git(dir, ['log', '-1', '--format=%cI']);
        // backlink
        const readme = ['README.md', 'readme.md', 'Readme.md'].map((n) => path.join(dir, n)).find((p) => fs.existsSync(p));
        if (!r.expects_backlink) row.backlink = 'not-expected';
        else if (!readme) {
          row.backlink = 'no-readme';
          soft.push(`${r.id}: no README to carry the handbook backlink`);
        } else if (fs.readFileSync(readme, 'utf8').toLowerCase().includes(handbookUrl)) row.backlink = 'ok';
        else {
          row.backlink = 'missing';
          soft.push(`${r.id}: README has no backlink to ${catalog.handbook || HANDBOOK_URL} (see docs/BACKLINK.md)`);
        }
        // docs entry points
        for (const d of r.docs || []) {
          if (typeof d === 'string' && !fs.existsSync(path.join(dir, d))) warnings.push(`${r.id}: docs entry point not found in repo: ${d}`);
        }
        // staleness
        if (row.lastCommit && r.handbook_page) {
          const pd = pageDate(handbookRoot, r.handbook_page);
          if (pd) {
            row.pageDate = pd.toISOString();
            const lagDays = (new Date(row.lastCommit).getTime() - pd.getTime()) / 86400000;
            row.lagDays = Math.round(lagDays * 10) / 10;
            if (lagDays > staleDays) {
              row.stale = true;
              soft.push(`${r.id}: handbook page may be stale (repo last commit ${row.lastCommit.slice(0, 10)}, page ${pd.toISOString().slice(0, 10)}, > ${staleDays} days)`);
            }
          }
        }
      }
    }
    repoRows.push(row);
  }

  // (d) links
  const links = checkLinks(handbookRoot);
  for (const b of links.broken) problems.push(`broken link in ${b.file}: ${b.link} (${b.reason})`);

  const markers = findRefreshMarkers(handbookRoot);

  const data = {
    handbook: path.basename(handbookRoot),
    srcRootSet: !!(opts.srcRoot || process.env.HANDBOOK_SRC_ROOT),
    reportOnly,
    staleDays,
    catalog: { repos: repos.length, shapeProblems: shape.length },
    repos: repoRows,
    present: repoRows.filter((r) => r.present).length,
    missingBacklinks: repoRows.filter((r) => r.backlink === 'missing' || r.backlink === 'no-readme').map((r) => r.id),
    stale: repoRows.filter((r) => r.stale).map((r) => r.id),
    links: { files: links.files, checked: links.checked, broken: links.broken.length },
    refreshMarkers: markers,
  };
  return { problems, warnings, data };
}

// ---------- CLI ----------

const HELP = `sync-check - verify the Game Factory Handbook is in sync with the ecosystem repos

Usage: node scripts/sync-check.mjs [options]

  --json              print the {ok,data,error,next} envelope
  --report-only       missing backlinks and stale pages are warnings, not failures
  --src-root DIR      base dir for catalog "local" paths (env HANDBOOK_SRC_ROOT; default: parent of this repo)
  --stale-days N      flag pages older than the repo's last commit by more than N days (default ${DEFAULT_STALE_DAYS})
  -h, --help          this text

Exit codes: 0 ok, 1 problems found, 2 usage error. Never edits any repo.`;

export function parseArgs(argv) {
  const o = { json: false, reportOnly: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const val = () => {
      if (i + 1 >= argv.length) throw new Error(`${a} needs a value`);
      return argv[++i];
    };
    if (a === '--json') o.json = true;
    else if (a === '--report-only') o.reportOnly = true;
    else if (a === '--src-root') o.srcRoot = val();
    else if (a === '--handbook-root') o.handbookRoot = val();
    else if (a === '--stale-days') {
      const n = Number(val());
      if (!Number.isFinite(n) || n < 0) throw new Error('--stale-days must be a number >= 0');
      o.staleDays = n;
    } else if (a === '-h' || a === '--help') o.help = true;
    else throw new Error(`unknown argument: ${a}`);
  }
  return o;
}

export function main(argv, out = process.stdout, err = process.stderr) {
  let opts;
  try {
    opts = parseArgs(argv);
  } catch (e) {
    const wantsJson = argv.includes('--json');
    if (wantsJson) out.write(JSON.stringify({ ok: false, data: null, error: { code: 'BAD_INPUT', message: e.message }, next: ['node scripts/sync-check.mjs --help'] }, null, 2) + '\n');
    else err.write(`error: ${e.message}\n${HELP}\n`);
    return 2;
  }
  if (opts.help) {
    out.write(HELP + '\n');
    return 0;
  }
  const { problems, warnings, data } = runSyncCheck(opts);
  const ok = problems.length === 0;
  if (opts.json) {
    const next = ok
      ? warnings.length ? ['adopt the backlink: see docs/BACKLINK.md', 'refresh stale pages, then commit'] : []
      : ['fix the listed problems and re-run: npm run verify'];
    const env = {
      ok,
      data: { ...data, problems, warnings },
      error: ok ? null : { code: 'SYNC_PROBLEMS', message: `${problems.length} problem(s) found`, details: { problems } },
      next,
    };
    out.write(JSON.stringify(env, null, 2) + '\n');
  } else {
    out.write(`Game Factory Handbook sync-check${opts.reportOnly ? ' (report-only)' : ''}\n`);
    if (data.repos) {
      out.write(`catalog: ${data.catalog.repos} repos, ${data.present} present locally\n`);
      for (const r of data.repos) {
        const state = r.present ? `${r.head || 'no-commits'} ${r.lastCommit ? r.lastCommit.slice(0, 10) : '-'} backlink=${r.backlink}${r.stale ? ' STALE' : ''}` : 'not present';
        out.write(`  ${r.id.padEnd(28)} ${state}\n`);
      }
      out.write(`links: ${data.links.checked} checked in ${data.links.files} files, ${data.links.broken} broken\n`);
      out.write(`refresh-after markers: ${data.refreshMarkers.length}\n`);
    }
    for (const w of warnings) out.write(`warning: ${w}\n`);
    for (const p of problems) out.write(`problem: ${p}\n`);
    out.write(ok ? 'OK\n' : `FAILED: ${problems.length} problem(s)\n`);
  }
  return ok ? 0 : 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  process.exitCode = main(process.argv.slice(2));
}
