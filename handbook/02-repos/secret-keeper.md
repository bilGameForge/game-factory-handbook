# secret-keeper

> Local-first secrets manager (skeeper) with exec injection so agents never see values; cloud backends later. Private repo.

| | |
|---|---|
| GitHub | [bsommers/secret-keeper](https://github.com/bsommers/secret-keeper) (planned; not published yet) |
| Local sibling | `../security/secret-keeper` (relative to `HANDBOOK_SRC_ROOT`) |
| Catalog id | `secret-keeper` |
| Role | security |
| Status | planned (as of 2026-12-20) |
| Visibility | unpublished |
| Owner persona | machinist (see [05](../05-agents-and-sessions.md#personas)) |
| Checkpoint | None yet. |

## Purpose

A **local secrets manager** (`skeeper`, plus an MCP server `skeeper-mcp`) that can later work with cloud secrets managers. Its central idea is **exec injection**: run a command with secrets placed in the child process environment so AI agents never see the values. Also a manifest of which secrets a project needs, a scanner, a catalog of known secrets, `doctor` checks and an audit log.

Planned design: Python standard library only; backends `systemd-creds` (default), `gpg`, `file`, `env`, `keyring` and `command`, with cloud backends as stubs. The repo is planned as **private** because it is a security tool; the owner can make it public. Importing real keys is left for the owner to run.

## Status

- Being built (2026-12-20). The directory appeared while this page was written (`pyproject.toml`, `src/secret_keeper/`, `tests/`, `SPEC/` and `docs/` still empty, no commits), so the details here come from the design brief. Search of the existing tree found no prior secrets manager, only ad-hoc patterns (plane-sync `*_CMD` hook and 0600 files, a Meshy key file, bilterm and buildwatch token files, `GEMINI_API_KEY` in the environment).

## CLI and entry points

- `skeeper` (manifest, scan, catalog, doctor, audit, run/exec), `skeeper-mcp`. Intended to follow the factory conventions.

## Key docs

Docs to come with the repo.

- [`README.md`](https://github.com/bsommers/secret-keeper/blob/HEAD/README.md)
- [`AGENTS.md`](https://github.com/bsommers/secret-keeper/blob/HEAD/AGENTS.md)

_These links start working once the repo is published._

## Integration points

- **Gateway**: services declare secret names per mode; real-mode calls get them by injection.
- **audio-build-subsys, ai-audio-pipeline**: `GEMINI_API_KEY`. **game-factory / game-pipeline**: Meshy key. **plane-sync**: Plane key.

## Checkpoint and handoff

None yet. Convention: a new session reads the checkpoint first and verifies its state claims. See [agents and sessions](../05-agents-and-sessions.md#checkpoints-and-handoffs).

## Handbook notes

See [06 Secrets](../06-secrets.md).

<!-- refresh-after: secret-keeper -->
Refresh this page once `secret-keeper` has a published `SPEC/` and README: re-check the CLI list, the status and the integration points.

---
Back to the [repo index](README.md) · [catalog entry](../../catalog/repos.json) · [ecosystem map](../01-ecosystem-map.md)
