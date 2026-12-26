import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const cli = fileURLToPath(new URL('../scripts/bootstrap.mjs', import.meta.url));
function run(code, args, env = process.env) {
  const result = spawnSync(process.execPath, [cli, ...args, '--json'], { env, encoding: 'utf8' });
  assert.equal(result.status, code, result.stderr + result.stdout);
  const body = JSON.parse(result.stdout);
  assert.equal(body.ok, code === 0);
  return body.data?.repos;
}

test('selection is explicit for sync and validated before writes', () => {
  run(2, ['sync']);
  run(2, ['sync', '--group', 'core', '--repo', 'unknown']);
  run(2, ['status', '--update']);
  run(2, ['sync', '--repo', 'game-factory', '--branch', '../bad']);
  run(2, ['sync', '--group', 'core', '--branch', 'main', '--update']);
  assert.equal(run(0, ['list', '--group', 'audio', '--repo', 'ai-audio-pipeline']).length, 2);
});

test('offline clone, idempotence, origin checks, updates and documentation', t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'bootstrap-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const source = path.join(root, 'source');
  const id = 'game-factory';
  const target = path.join(root, id);
  const url = 'https://github.com/bilGameForge/' + id + '.git';
  const env = { ...process.env, GIT_ALLOW_PROTOCOL: 'file', GIT_CONFIG_COUNT: '1',
    GIT_CONFIG_KEY_0: 'url.' + source + '.insteadOf', GIT_CONFIG_VALUE_0: url };
  const git = (cwd, ...args) => execFileSync('git', ['-c','user.name=Test','-c','user.email=test@example.invalid',
    '-c','commit.gpgsign=false', ...args], { cwd, env, stdio: 'pipe' }).toString().trim();
  const check = (code, cmd, ...args) => run(code, [cmd, '--src-root', root, '--repo', id, ...args], env)[0];
  git(root, 'init', '-b', 'main', source);
  git(source, 'commit', '--allow-empty', '-m', 'one');
  assert.equal(check(1, 'status').problem, 'missing');
  git(source, 'branch', 'docs/game-bootstrap');
  const other = path.join(root, 'other');
  run(0, ['sync', '--src-root', other, '--repo', id, '--branch', 'docs/game-bootstrap'], env);
  run(0, ['sync', '--src-root', other, '--repo', id, '--branch', 'main'], env);
  assert.equal(git(path.join(other, id), 'branch', '--show-current'), 'docs/game-bootstrap');
  assert.ok(check(0, 'sync').cloned);
  git(source, 'commit', '--allow-empty', '-m', 'two');
  assert.notEqual(check(0, 'sync').head, git(source, 'rev-parse', 'HEAD'));
  assert.equal(check(0, 'sync', '--update').head, git(source, 'rev-parse', 'HEAD'));
  check(1, 'docs');
  for (const name of ['README.md', 'AGENTS.md'])
    fs.writeFileSync(path.join(target, name), '`node game-factory-handbook/scripts/bootstrap.mjs status --repo game-factory`');
  check(0, 'docs');
  assert.match(check(1, 'sync', '--update').problem, /dirty/);
  git(target, 'remote', 'set-url', 'origin', 'wrong');
  assert.match(check(1, 'sync').problem, /origin mismatch/);
  assert.match(run(1, ['sync','--src-root',root,'--repo','plane-sync'], env)[0].problem, /outside/);
});

test('unpublished entries stay offline and aliases require a matching origin', t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'bootstrap-fixture-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, 'catalog'));
  const scripts = path.join(root, 'scripts');
  fs.mkdirSync(scripts);
  for (const name of ['bootstrap.mjs', 'sync-check.mjs'])
    fs.copyFileSync(path.join(path.dirname(cli), name), path.join(scripts, name));
  const catalog = JSON.parse(fs.readFileSync(new URL('../catalog/repos.json', import.meta.url)));
  const repo = catalog.repos.find(r => r.id === 'tripo3d-build-subsys');
  repo.published = false;
  fs.writeFileSync(path.join(root, 'catalog/repos.json'), JSON.stringify(catalog));
  const check = () => JSON.parse(spawnSync(process.execPath,
    [path.join(scripts, 'bootstrap.mjs'), 'sync', '--repo', repo.id, '--src-root', root, '--json'],
    { encoding: 'utf8', env: { ...process.env, GIT_ALLOW_PROTOCOL: 'file' } }).stdout).data.repos[0];
  assert.equal(check().problem, 'unpublished');
  fs.mkdirSync(path.join(root, repo.alias));
  assert.equal(check().local, repo.alias);
  assert.match(check().problem, /checkout root/);
});
