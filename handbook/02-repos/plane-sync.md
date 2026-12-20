# plane-sync

> Keeps a self-hosted Plane project-management instance in sync with git, agent and GitHub activity.

| | |
|---|---|
| GitHub | [bsommers/plane-sync](https://github.com/bsommers/plane-sync) (private) |
| Local sibling | `../plane-sync` (relative to `HANDBOOK_SRC_ROOT`) |
| Catalog id | `plane-sync` |
| Role | tracking |
| Status | active (as of 2026-12-20) |
| Visibility | private |
| Owner persona | manager (see [05](../05-agents-and-sessions.md#personas)) |
| Checkpoint | `docs/CHECKPOINT.md`. |

## Purpose

Keeps a self-hosted [Plane](https://plane.so) project-management instance in sync with local git, Claude and agy activity, and with the GitHub repos. Includes hooks and a CLI (`integration/plane_sync.py`), an 8-hourly GitHub poller (`gh_poll.py` with systemd timer units), bulk loaders, a dashboard generator and the theme taxonomy (`taxonomy/themes.json`).

## Status

- Python, branch `main` at `65cfd28`, **private** repo, last commit 2026-11-29; five uncommitted entries on 2026-12-20.
- The API key is read from a credential helper, `$PLANE_API_KEY` or a 0600 file; nothing secret is stored in the repo. `inventory/` holds host paths and is excluded from the repo.

## CLI and entry points

- `python3 -m pytest`, `python3 integration/installer.py`, `python3 integration/gh_poll.py`.

## Key docs

`RUNNING.md` explains operation; `docs/CHECKPOINT.md` lists open items.

- [`README.md`](https://github.com/bsommers/plane-sync/blob/HEAD/README.md)
- [`RUNNING.md`](https://github.com/bsommers/plane-sync/blob/HEAD/RUNNING.md)
- [`docs/CHECKPOINT.md`](https://github.com/bsommers/plane-sync/blob/HEAD/docs/CHECKPOINT.md)

## Integration points

- **Tracker**: agent tasks carry `external_id` values like `<repo>:agent-task:<key>`.
- **Foreman**: listed in the machinery catalog; its `taxonomy/themes.json` is a candidate input for FLX taxonomies.
- **Secrets**: the Plane key is a prime candidate to move under `skeeper`; today it uses an ad-hoc `*_CMD` hook and a 0600 file.

## Checkpoint and handoff

`docs/CHECKPOINT.md`. Convention: a new session reads the checkpoint first and verifies its state claims. See [agents and sessions](../05-agents-and-sessions.md#checkpoints-and-handoffs).

## Handbook notes

Because the repo is private, link to it from public pages only by name.

---
Back to the [repo index](README.md) · [catalog entry](../../catalog/repos.json) · [ecosystem map](../01-ecosystem-map.md)
