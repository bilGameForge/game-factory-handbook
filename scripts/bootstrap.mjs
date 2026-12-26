import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { validateCatalog } from './sync-check.mjs';

const home = fileURLToPath(new URL('../', import.meta.url));
const help = `Usage: node scripts/bootstrap.mjs list|status|docs|sync [options]
  list       show catalog paths and purposes (default: all)
  status     check local Git roots and origins, print revisions
  docs       check README.md and AGENTS.md for bootstrap instructions
  sync       clone missing checkouts (requires selection)
  --repo ID, --group NAME   repeat to select a union (default: bootstrap groups)
  --src-root DIR            base for local paths (HANDBOOK_SRC_ROOT or handbook parent)
  --branch NAME             select a branch for new clones only (default: remote HEAD)
  --ssh                     use SSH for new clones (default: HTTPS)
  --update                  fast-forward clean branches tracking origin (sync only)
  --json                    print the factory envelope
  -h, --help                show this help
Example: node scripts/bootstrap.mjs status --group core --group audio`;

function git(dir, ...args) {
  try {
    return execFileSync('git', args, { cwd: dir, encoding: 'utf8', stdio: 'pipe',
      env: { ...process.env, GIT_TERMINAL_PROMPT: '0' } }).trim();
  } catch {
    throw new Error(`git ${args[0]} failed (check Git, access and branch state)`);
  }
}

function checkout(root, repo, command, flags) {
  const { id, local, github, alias } = repo;
  const row = { id, group: repo.bootstrap ?? '-', local, summary: repo.summary };
  if (command === 'list') return row;
  try {
    if (!local) throw new Error('no local path');
    let dir = path.resolve(root, local);
    if (alias && !fs.existsSync(dir) && fs.existsSync(path.resolve(root, alias))) {
      dir = path.resolve(root, alias);
      row.local = alias;
    }
    const slug = github?.slice('https://github.com/'.length);
    const ssh = 'git@github.com:' + slug;
    if (!fs.existsSync(dir)) {
      if (command !== 'sync') throw new Error('missing');
      if (!github || repo.published === false || repo.visibility === 'unpublished')
        throw new Error('unpublished');
      const relative = path.relative(root, dir);
      if (!relative || relative.startsWith('..') || path.isAbsolute(relative))
        throw new Error('clone outside source root refused');
      fs.mkdirSync(root, { recursive: true });
      let parent = root;
      for (const part of relative.split(path.sep).slice(0, -1)) {
        parent = path.join(parent, part);
        if (fs.lstatSync(parent, { throwIfNoEntry: false })?.isSymbolicLink())
          throw new Error('symlink in clone path');
        fs.mkdirSync(parent, { recursive: true });
      }
      const selection = flags.branch ? ['--branch', flags.branch] : [];
      git(root, 'clone', ...selection, '--', (flags.ssh ? ssh : github) + '.git', dir);
      row.cloned = true;
    }
    if (!fs.existsSync(path.join(dir, '.git')) ||
        fs.realpathSync(git(dir, 'rev-parse', '--show-toplevel')) !== fs.realpathSync(dir))
      throw new Error('expected a Git checkout root');
    if (github) {
      const origin = git(dir, 'config', '--get', 'remote.origin.url').replace(/\.git$/, '');
      if (![github, ssh, 'ssh://git@github.com/' + slug].includes(origin))
        throw new Error('origin mismatch');
    }
    if (flags.update && !row.cloned) {
      if (!github || repo.published === false || repo.visibility === 'unpublished')
        throw new Error('unpublished');
      if (git(dir, 'status', '--porcelain')) throw new Error('dirty checkout');
      const branch = git(dir, 'symbolic-ref', '--short', 'HEAD');
      if (git(dir, 'config', '--get', 'branch.' + branch + '.remote') !== 'origin')
        throw new Error('branch must track origin');
      const ref = git(dir, 'config', '--get', 'branch.' + branch + '.merge');
      if (!ref.startsWith('refs/heads/')) throw new Error('expected a tracked branch');
      git(dir, 'fetch', 'origin', ref);
      git(dir, 'merge', '--ff-only', 'FETCH_HEAD');
    }
    row.head = git(dir, 'rev-parse', 'HEAD');
    if (command === 'docs') {
      for (const name of ['README.md', 'AGENTS.md']) {
        const file = path.join(dir, name);
        if (!fs.existsSync(file) || !fs.readFileSync(file, 'utf8').includes(
          'node game-factory-handbook/scripts/bootstrap.mjs status --repo ' + id + '`'))
          throw new Error(name + ' needs bootstrap instructions');
      }
    }
  } catch (e) {
    row.problem = e.message;
  }
  return row;
}

function main(argv) {
  let code = 2;
  let result;
  try {
    const repeated = { type: 'string', multiple: true, default: [] };
    const { values: flags, positionals } = parseArgs({ args: argv, allowPositionals: true, options: {
      repo: repeated, group: repeated, branch: { type: 'string' }, 'src-root': { type: 'string' }, json: { type: 'boolean' },
      update: { type: 'boolean' }, ssh: { type: 'boolean' }, help: { type: 'boolean', short: 'h' },
    } });
    if (flags.help) { console.log(help); return 0; }
    const [command] = positionals;
    if (positionals.length !== 1 || !['list','status','docs','sync'].includes(command))
      throw new Error('choose list, status, docs or sync');
    const filtered = flags.repo.length || flags.group.length;
    if (command === 'sync' && !filtered) throw new Error('sync requires --repo or --group');
    if (command !== 'sync' && (flags.update || flags.ssh)) throw new Error('--update and --ssh require sync');
    if (flags.branch !== undefined) {
      if (command !== 'sync' || flags.update) throw new Error('--branch requires sync without --update');
      if (!flags.branch || flags.branch.startsWith('-')) throw new Error('invalid branch');
      git(home, 'check-ref-format', 'refs/heads/' + flags.branch);
    }
    const catalog = JSON.parse(fs.readFileSync(path.join(home, 'catalog/repos.json')));
    const problems = validateCatalog(catalog);
    if (problems.length) throw new Error(problems.join(', '));
    for (const [key, names] of [['id', flags.repo], ['bootstrap', flags.group]])
      for (const name of names)
        if (!catalog.repos.some(r => r[key] === name)) throw new Error('unknown selection: ' + name);
    const root = path.resolve(flags['src-root'] || process.env.HANDBOOK_SRC_ROOT || path.dirname(home));
    const repos = catalog.repos.filter(r => filtered
      ? flags.repo.includes(r.id) || flags.group.includes(r.bootstrap)
      : command === 'list' || r.bootstrap);
    const rows = repos.map(r => checkout(root, r, command, flags));
    const failed = rows.filter(r => r.problem).length;
    code = failed ? 1 : 0;
    result = { ok: !failed, data: { repos: rows }, error: failed
      ? { code: 'CHECKOUT', message: failed + ' repo(s) need attention' } : null,
      next: failed ? ['Review each problem and the checkout paths before retrying.'] : [] };
    if (!flags.json) for (const row of rows)
      console.log(row.id, row.group, row.local, row.problem || row.head || row.summary);
  } catch (e) {
    result = { ok: false, data: null, error: { code: 'BAD_INPUT', message: e.message }, next: ['node scripts/bootstrap.mjs --help'] };
  }
  if (argv.includes('--json')) console.log(JSON.stringify(result, null, 2));
  else if (result.error) console.error(result.error.message);
  return code;
}

process.exitCode = main(process.argv.slice(2));
