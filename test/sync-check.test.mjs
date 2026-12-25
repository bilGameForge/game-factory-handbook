import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { validateCatalog, runSyncCheck, extractLinks, githubSlug, main, parseArgs } from '../scripts/sync-check.mjs';

const SCRIPT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../scripts/sync-check.mjs');
const URL_ = 'https://github.com/bilGameForge/game-factory-handbook';

function tmp() {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'gfh-test-'));
}
function write(file, text) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
}
function repoEntry(id, local, extra = {}) {
  return {
    id, github: `https://github.com/bsommers/${id}`, local, role: 'game', status: 'active', visibility: 'public',
    summary: `${id} summary`, docs: ['README.md'], handbook_page: `handbook/02-repos/${id}.md`, expects_backlink: true, ...extra,
  };
}
/** Builds <root>/src/{alpha,beta} and <root>/src/handbook; returns paths. */
function fixture({ alphaLink = true, betaLink = false, repos } = {}) {
  const root = tmp();
  const src = path.join(root, 'src');
  const hb = path.join(src, 'handbook-checkout');
  write(path.join(src, 'alpha/README.md'), `# alpha\n${alphaLink ? `Part of the Game Factory ecosystem: ${URL_}\n` : ''}`);
  write(path.join(src, 'nested/beta/README.md'), `# beta\n${betaLink ? URL_ : ''}\n`);
  const cat = { schema: 1, handbook: URL_, repos: repos || [repoEntry('alpha', 'alpha'), repoEntry('beta', 'nested/beta'), repoEntry('gamma', 'not-here')] };
  write(path.join(hb, 'catalog/repos.json'), JSON.stringify(cat, null, 2));
  for (const r of cat.repos) write(path.join(hb, r.handbook_page), `# ${r.id}\n\n## Purpose\nx\n`);
  write(path.join(hb, 'README.md'), '# hb\n[alpha](handbook/02-repos/alpha.md) [anchor](handbook/02-repos/alpha.md#purpose)\n');
  return { root, src, hb };
}

test('CAT-01 validateCatalog accepts a good catalog', () => {
  assert.deepEqual(validateCatalog({ schema: 1, handbook: URL_, repos: [repoEntry('alpha', 'alpha')] }), []);
});

test('CAT-02 validateCatalog reports shape problems', () => {
  const bad = { schema: 2, handbook: 'nope', repos: [
    { ...repoEntry('Alpha', '/abs/path'), role: 'x', status: 'y', visibility: 'z', docs: 'README.md', expects_backlink: 'yes', handbook_page: 'a.md' },
    repoEntry('dup', null), repoEntry('dup', null),
  ] };
  const p = validateCatalog(bad).join('\n');
  for (const needle of ['"schema" must be 1', '"handbook"', '"id" must match', '"local" must be relative', '"role"', '"status"', '"visibility"', '"docs"', '"expects_backlink"', '"handbook_page"', 'duplicate id']) {
    assert.match(p, new RegExp(needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), needle);
  }
  assert.deepEqual(validateCatalog(null), ['catalog: must be a JSON object']);
  assert.match(validateCatalog({ schema: 1, handbook: URL_, repos: [] })[0], /non-empty/);
});

test('CAT-03 optional published and verified fields are validated', () => {
  const ok = repoEntry('alpha', 'alpha', { published: false, verified: { head: 'f40eb36', tests: '61 node tests', date: '2026-12-20' } });
  assert.deepEqual(validateCatalog({ schema: 1, handbook: URL_, repos: [ok] }), []);
  const bad = repoEntry('alpha', 'alpha', { published: 'no', verified: { head: 'zz', tests: 5, date: 'today' } });
  const p = validateCatalog({ schema: 1, handbook: URL_, repos: [bad] }).join('\n');
  assert.match(p, /"published" must be boolean/);
  assert.match(p, /"verified" must be/);
});

test('LNK-01 extractLinks ignores code fences and inline code', () => {
  const md = 'a [x](one.md) `[y](two.md)`\n```\n[z](three.md)\n```\n[ref]: four.md\n![i](img.png "t")\n';
  assert.deepEqual(extractLinks(md).sort(), ['four.md', 'img.png', 'one.md']);
});

test('LNK-02 githubSlug', () => {
  assert.equal(githubSlug('The `gm` pack & friends!'), 'the-gm-pack--friends');
  assert.equal(githubSlug('[Docs](x.md) here'), 'docs-here');
});

test('SYN-01 present repos: backlinks found and missing are reported; absent repo is not an error', () => {
  const f = fixture();
  const strict = runSyncCheck({ handbookRoot: f.hb, srcRoot: f.src });
  const byId = Object.fromEntries(strict.data.repos.map((r) => [r.id, r]));
  assert.equal(byId.alpha.backlink, 'ok');
  assert.equal(byId.beta.backlink, 'missing');
  assert.equal(byId.gamma.present, false);
  assert.deepEqual(strict.data.missingBacklinks, ['beta']);
  assert.equal(strict.problems.length, 1);
  assert.match(strict.problems[0], /beta: README has no backlink/);
});

test('SYN-02 --report-only downgrades missing backlinks to warnings', () => {
  const f = fixture();
  const r = runSyncCheck({ handbookRoot: f.hb, srcRoot: f.src, reportOnly: true });
  assert.equal(r.problems.length, 0);
  assert.equal(r.warnings.filter((w) => /backlink/.test(w)).length, 1);
});

test('SYN-03 repo that does not expect a backlink is never flagged', () => {
  const f = fixture({ repos: [repoEntry('alpha', 'alpha', { expects_backlink: false })] });
  fs.writeFileSync(path.join(f.src, 'alpha/README.md'), '# no link\n');
  const r = runSyncCheck({ handbookRoot: f.hb, srcRoot: f.src });
  assert.equal(r.problems.length, 0);
  assert.equal(r.data.repos[0].backlink, 'not-expected');
});

test('SYN-04 missing README is reported when a backlink is expected', () => {
  const f = fixture();
  fs.rmSync(path.join(f.src, 'alpha/README.md'));
  const r = runSyncCheck({ handbookRoot: f.hb, srcRoot: f.src });
  assert.ok(r.problems.some((p) => /alpha: no README/.test(p)));
});

test('SYN-05 catalog repo without a page, and a page without a catalog entry', () => {
  const f = fixture({ alphaLink: true, betaLink: true });
  fs.rmSync(path.join(f.hb, 'handbook/02-repos/gamma.md'));
  write(path.join(f.hb, 'handbook/02-repos/orphan.md'), '# orphan\n');
  write(path.join(f.hb, 'handbook/02-repos/README.md'), '# index is allowed\n');
  const r = runSyncCheck({ handbookRoot: f.hb, srcRoot: f.src });
  assert.ok(r.problems.some((p) => /gamma: handbook page missing/.test(p)));
  assert.ok(r.problems.some((p) => /page not in catalog: handbook\/02-repos\/orphan\.md/.test(p)));
  assert.ok(!r.problems.some((p) => /README/.test(p) && /not in catalog/.test(p)));
});

test('SYN-06 broken relative links and anchors are problems', () => {
  const f = fixture({ alphaLink: true, betaLink: true });
  write(path.join(f.hb, 'handbook/00-start-here.md'), '# s\n[gone](nope.md) [bad](02-repos/alpha.md#nothing) [ok](02-repos/alpha.md#purpose) [web](https://example.com/x.md) [self](#s)\n');
  const r = runSyncCheck({ handbookRoot: f.hb, srcRoot: f.src });
  const joined = r.problems.join('\n');
  assert.match(joined, /nope\.md \(missing file\)/);
  assert.match(joined, /#nothing \(missing anchor\)/);
  assert.doesNotMatch(joined, /example\.com/);
  assert.doesNotMatch(joined, /#purpose/);
  assert.doesNotMatch(joined, /\(#s\)|#s \(/);
});

test('SYN-07 stale page: repo commit newer than the page by more than N days', () => {
  const f = fixture({ alphaLink: true, betaLink: true });
  const env = { ...process.env, GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t', GIT_COMMITTER_DATE: '2026-12-20T12:00:00Z', GIT_AUTHOR_DATE: '2026-12-20T12:00:00Z' };
  const dir = path.join(f.src, 'alpha');
  execFileSync('git', ['init', '-q', '-b', 'main', dir]);
  execFileSync('git', ['-C', dir, 'add', '-A'], { env });
  execFileSync('git', ['-C', dir, 'commit', '-q', '-m', 'x'], { env });
  const old = new Date('2026-11-01T00:00:00Z');
  fs.utimesSync(path.join(f.hb, 'handbook/02-repos/alpha.md'), old, old);
  const stale = runSyncCheck({ handbookRoot: f.hb, srcRoot: f.src, staleDays: 14 });
  assert.deepEqual(stale.data.stale, ['alpha']);
  assert.ok(stale.problems.some((p) => /alpha: handbook page may be stale/.test(p)));
  assert.match(stale.data.repos.find((r) => r.id === 'alpha').head, /^[0-9a-f]{7,}$/);
  const lenient = runSyncCheck({ handbookRoot: f.hb, srcRoot: f.src, staleDays: 90 });
  assert.deepEqual(lenient.data.stale, []);
  const report = runSyncCheck({ handbookRoot: f.hb, srcRoot: f.src, staleDays: 14, reportOnly: true });
  assert.equal(report.problems.length, 0);
  assert.ok(report.warnings.some((w) => /stale/.test(w)));
});

test('SYN-08 refresh-after markers are listed', () => {
  const f = fixture({ alphaLink: true, betaLink: true });
  write(path.join(f.hb, 'handbook/03-x.md'), '# x\n<!-- refresh-after: game-factory-lines -->\ntext\n');
  const r = runSyncCheck({ handbookRoot: f.hb, srcRoot: f.src });
  assert.deepEqual(r.data.refreshMarkers, [{ file: 'handbook/03-x.md', line: 2, repo: 'game-factory-lines' }]);
});

test('SYN-09 unreadable catalog is a problem, not a crash', () => {
  const root = tmp();
  const r = runSyncCheck({ handbookRoot: root, srcRoot: root });
  assert.match(r.problems[0], /catalog\/repos\.json unreadable/);
});

test('SYN-10 docs entry points missing in a present repo are warnings only', () => {
  const f = fixture({ alphaLink: true, betaLink: true, repos: [repoEntry('alpha', 'alpha', { docs: ['README.md', 'docs/missing.md'] })] });
  const r = runSyncCheck({ handbookRoot: f.hb, srcRoot: f.src });
  assert.equal(r.problems.length, 0);
  assert.ok(r.warnings.some((w) => /docs\/missing\.md/.test(w)));
});

test('CLI-01 --json envelope and exit codes', () => {
  const f = fixture({ alphaLink: true, betaLink: true });
  const ok = spawnSync('node', [SCRIPT, '--json', '--handbook-root', f.hb, '--src-root', f.src], { encoding: 'utf8' });
  assert.equal(ok.status, 0, ok.stderr);
  const env = JSON.parse(ok.stdout);
  assert.deepEqual(Object.keys(env), ['ok', 'data', 'error', 'next']);
  assert.equal(env.ok, true);
  assert.equal(env.error, null);

  fs.writeFileSync(path.join(f.src, 'nested/beta/README.md'), '# none\n');
  const bad = spawnSync('node', [SCRIPT, '--json', '--handbook-root', f.hb, '--src-root', f.src], { encoding: 'utf8' });
  assert.equal(bad.status, 1);
  const be = JSON.parse(bad.stdout);
  assert.equal(be.ok, false);
  assert.equal(be.error.code, 'SYNC_PROBLEMS');
  const rep = spawnSync('node', [SCRIPT, '--report-only', '--handbook-root', f.hb, '--src-root', f.src], { encoding: 'utf8' });
  assert.equal(rep.status, 0);
  assert.match(rep.stdout, /warning: beta/);
});

test('CLI-02 usage errors exit 2', () => {
  const a = spawnSync('node', [SCRIPT, '--nope'], { encoding: 'utf8' });
  assert.equal(a.status, 2);
  const b = spawnSync('node', [SCRIPT, '--json', '--stale-days', 'abc'], { encoding: 'utf8' });
  assert.equal(b.status, 2);
  assert.equal(JSON.parse(b.stdout).error.code, 'BAD_INPUT');
  assert.throws(() => parseArgs(['--src-root']), /needs a value/);
  const h = spawnSync('node', [SCRIPT, '--help'], { encoding: 'utf8' });
  assert.equal(h.status, 0);
  assert.match(h.stdout, /Exit codes/);
});

test('CLI-03 HANDBOOK_SRC_ROOT env var sets the base directory', () => {
  const f = fixture({ alphaLink: true, betaLink: true });
  const r = spawnSync('node', [SCRIPT, '--json', '--handbook-root', f.hb], { encoding: 'utf8', env: { ...process.env, HANDBOOK_SRC_ROOT: f.src } });
  const env = JSON.parse(r.stdout);
  assert.equal(env.data.present, 2);
  assert.equal(main(['--help'], { write() {} }, { write() {} }), 0);
});
