# Backlink snippet

Every ecosystem repo whose catalog entry has `expects_backlink: true` should point back at the handbook from its README, so a reader who lands on one repo can find the whole picture. `scripts/sync-check.mjs` looks for the handbook URL in the README and reports repos that lack it.

## The snippet

Put this line near the top of the repo's `README.md`, right after the title and one-line description:

```markdown
> **Part of the Game Factory ecosystem** — see the [Game Factory Handbook](https://github.com/bilGameForge/game-factory-handbook) for how this repo fits with the others.
```

Rules:

- Keep the URL exactly `https://github.com/bilGameForge/game-factory-handbook` (the checker matches it, case-insensitively).
- One line, no badges needed.
- If you can, link your own page too: `https://github.com/bilGameForge/game-factory-handbook/blob/HEAD/handbook/02-repos/<repo-id>.md`.

## Also add the agent clause

Paste the section from the handbook's [AGENTS.md](../AGENTS.md) ("Keep the Game Factory Handbook current") into the repo's own `AGENTS.md`. The backlink makes the repo discoverable; the clause keeps the handbook current.

## Who adds it

The owner of each repo (or that repo's agent session) adds the snippet in a normal commit. The handbook never edits other repos. Adoption status is whatever `node scripts/sync-check.mjs` reports; until the repos adopt it, `npm run verify` treats missing backlinks as warnings.

## Repos that should carry it

See the catalog entries with `"expects_backlink": true` in [catalog/repos.json](../catalog/repos.json). The two ontology repos (ontology-graph-visualizer, OntoLogic) are integration targets rather than factory components and are marked `false`.
