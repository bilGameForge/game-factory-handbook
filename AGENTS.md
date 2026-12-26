# AGENTS.md: Game Factory Handbook

> **Start here.** This handbook is the bootstrap repository for every game using bilGameForge tooling. Read the [overview](README.md) and [agent instructions](AGENTS.md), then use the [catalog](catalog/repos.json) to choose tools before following their local setup steps.

This repo is the central documentation for the game-factory ecosystem. Plain Markdown, generated diagrams-as-code figures (Mermaid only for small flows), no build step. Start at [README.md](README.md).

## Workspace discovery

Read [the bootstrap guide](bootstrap/README.md). Start with `node scripts/bootstrap.mjs list --json`, then check selected groups with `status --json`. Inspect problems before any sync. Only clone or update requested checkouts. Maintain peer instructions in the corresponding repositories and check both files with `docs`.

## Everything stays coordinated

This handbook leads the ecosystem. Read [Coordination](handbook/07-conventions.md#coordination): tools, [game-skills](https://github.com/bilGameForge/game-skills) and these pages change together, whether a human or an agent makes the change. When you record a change to a repo here, check whether a skill describes it.

Read [Factory Console](handbook/10-factory-console.md) for design, build monitoring and platform handoffs. Keep inventories outside public docs.

## Working in this repo

- `npm test` runs the checker's unit tests; `npm run verify` = tests + `node scripts/sync-check.mjs --report-only`. Run it before finishing; it must be green.
- Set `TMPDIR` to a directory on a data disk before running tests (never `/tmp`).
- `catalog/repos.json` is the source of truth for the list of repos. Every catalog entry needs a page `handbook/02-repos/<id>.md`, and every page needs a catalog entry.
- Relative links must resolve (`sync-check` checks files and `#anchors`). Link to other repos with `https://github.com/bilGameForge/<repo>/...` URLs, never local paths.
- Never write build-host names, addresses or home-directory paths into any file here. Use repo-relative paths or GitHub URLs.
- Diagrams live in `docs/diagrams/<area>/NN_name.py` (SVG + PNG beside them). Regenerate with `DIAGRAMS_AS_CODE=<checkout> docs/diagrams/render.sh`, check with `--lint` (0 findings). The ecosystem map is built from `catalog/repos.json`: re-render after any catalog change (a test enforces it). Delete `__pycache__` before committing.
- Brand kit: `node tools/brand/gen.mjs` writes `docs/assets/` and `assets/`. User docs are in `docs/` (start at `docs/README.md`).
- Never edit another repo from here. Read them; write handbook pages.
- Zero dependencies, Node 20 or newer, ESM. Output follows the factory envelope `{ok,data,error,next}` and exit codes 0/1/2.
- Commit locally when work is green; push only when the owner asks.
- Mark sections that depend on unfinished repos with `<!-- refresh-after: <repo-id> -->`; list open markers with `node scripts/sync-check.mjs --json`.

---

<!-- Paste everything below this line into the AGENTS.md of every ecosystem repo. -->

> **Bootstrap first.** Before using Game Factory tools in any game, read the [Game Factory Handbook](https://github.com/bilGameForge/game-factory-handbook#readme) and its [agent instructions](https://github.com/bilGameForge/game-factory-handbook/blob/main/AGENTS.md). Use its catalog to select tools, then follow the local setup instructions.

## Keep the Game Factory Handbook current

This repo is part of the Game Factory ecosystem, documented in the [Game Factory Handbook](https://github.com/bilGameForge/game-factory-handbook). When you change this repo's **purpose, CLI or entry points, status (for example released, published, renamed, made private), or its integration with other ecosystem repos**, update this repo's page in the handbook (`handbook/02-repos/<repo-id>.md`) and its entry in `catalog/repos.json`, in the same working session, and note it in your checkpoint. If you cannot edit the handbook from here, write the needed change in your checkpoint or hand-off under "Handbook update needed" so the orchestrator applies it. New repos: add a catalog entry, a page, and the README backlink (see the handbook's `docs/BACKLINK.md`). Never put secrets, build-host names or home-directory paths in handbook pages. Skills in [game-skills](https://github.com/bilGameForge/game-skills) change in the same session as the behaviour they describe.
