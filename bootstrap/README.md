# Set up a game workspace

Use Node 20+ and Git. From a directory for tool checkouts, clone the handbook once. Skip the first command if it is already present.

```sh
git clone --branch docs/game-bootstrap https://github.com/bilGameForge/game-factory-handbook.git
cd game-factory-handbook
node scripts/bootstrap.mjs list
node scripts/bootstrap.mjs status --group core --group audio
node scripts/bootstrap.mjs sync --branch docs/game-bootstrap --group core --group audio
node scripts/bootstrap.mjs status --group core --group audio --json
```

A missing checkout on the first status run is expected. Check the paths before sync. The [catalog](../catalog/repos.json) supplies repository IDs, paths, groups and GitHub URLs. Each tool manages its own dependencies.

| Select | Where to start |
|---|---|
| `--group core` | In [game-factory](../handbook/02-repos/game-factory.md), run `scripts/bootstrap.sh --json` then `bin/factory guide route "Godot 4 side-scroller with existing sprites" --json`. See [game-skills](../handbook/02-repos/game-skills.md) for installation by harness. Keep source art separate and scaffold only into an unused directory. |
| `--group audio` | Preview sound plans in [audio-build-subsys](../handbook/02-repos/audio-build-subsys.md). Test loops and Godot integration in [ai-audio-pipeline](../handbook/02-repos/ai-audio-pipeline.md) with ffmpeg available. |
| `--group 3d` | Prepare requests in [Tripo](../handbook/02-repos/tripo3d-build-subsys.md) and inspect meshes with [Blender](../handbook/02-repos/blender-swarm-kit.md). |
| `--group pipeline` | [Lines](../handbook/02-repos/game-factory-lines.md) validates FLX. [Foreman](../handbook/02-repos/game-factory-foreman.md) records decisions. [Workflows](../handbook/02-repos/game-factory-workflows.md) defines 3D workflows. [Game Pipeline](../handbook/02-repos/game-pipeline.md) validates and builds supported manifests. The last two require private access. |

## Recreate the shared tool workspace

From this handbook branch, run the following to clone all ten peers with their matching bootstrap instructions. Private repositories require access. Existing checkouts keep their current branches and edits.

```sh
node scripts/bootstrap.mjs sync --branch docs/game-bootstrap --group core --group pipeline --group audio --group 3d
node scripts/bootstrap.mjs docs
node scripts/sync-check.mjs
```

Use `--branch NAME` only for new clones. Omit it to take the remote default branch. Use `--update` separately when you want to update an existing checkout.

## Commands

- `list` shows all catalog entries. `status` checks checkout roots, configured origins and revisions offline. `docs` checks the discovery command in README.md and AGENTS.md without editing either file. Both checks default to the four groups above.
- Repeat `--repo ID` or `--group NAME` to combine selections. Set `--src-root DIR` or `HANDBOOK_SRC_ROOT` to override the handbook parent. An existing `tripo3d` directory is recognized if the canonical folder is absent. Some catalog paths start with `../`. Inspect them with status. Sync only clones inside the source root.
- `sync` requires a selection. It clones missing published repositories over HTTPS or with `--ssh`. Configure Git credentials first. Existing checkouts remain unchanged unless you add `--update`, which fetches the tracked origin branch and merges fast-forward only into a clean checkout. For example, run `node scripts/bootstrap.mjs sync --repo game-factory --update`. Review each target before updating.
- Exit 0 means success, 1 indicates per-repository problems and 2 indicates bad input. Use `--json` for `{ok,data,error,next}`. Check each `data.repos` row for a problem. Successful operations persist when another repo fails. Status reports local commits only.
- To onboard a tool, follow [the maintenance guide](../handbook/09-maintenance.md), set its catalog `bootstrap` group and add the same command to both peer documents, replacing ID in `node game-factory-handbook/scripts/bootstrap.mjs status --repo ID`. Run `node scripts/bootstrap.mjs docs --repo ID` and `npm run verify`.
