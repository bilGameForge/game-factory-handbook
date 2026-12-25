# game-skills

[Console handoff](../10-factory-console.md) — Routes factory-console, plan-game-design and target-matrix.

[game-skills](https://github.com/bilGameForge/game-skills) is an active public repository in the game-tool role. Its default checkout directory is `game-skills`.

It holds the game factory's skills, sorted by type under `skills/<type>/`, for Claude Code, Codex, Antigravity and Cursor / Grok Build. Install them into a game project with `python3 scripts/install.py --project <dir> --harness all`.

## Key docs

- [Catalog by type](https://github.com/bilGameForge/game-skills/blob/HEAD/docs/CATALOG.md), including proposed skills
- [Plan](https://github.com/bilGameForge/game-skills/blob/HEAD/docs/PLAN.md)
- [README](https://github.com/bilGameForge/game-skills/blob/HEAD/README.md) and [agent instructions](https://github.com/bilGameForge/game-skills/blob/HEAD/AGENTS.md)

## Integration

Factory skills are still written in [game-factory](game-factory.md) (`skills/*.md`) and imported with `scripts/import-game-factory.py`. Making game-skills the only copy is phase 4 of the plan. The rule that keeps tools, skills and this handbook in step is in [Conventions](../07-conventions.md#coordination).

Return to the [repo index](README.md).
