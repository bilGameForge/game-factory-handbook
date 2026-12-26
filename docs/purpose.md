# Purpose

[Back to the root README](../README.md)

## Problem

The ecosystem is twenty-one repos, each with its own README, CLI and conventions, worked on by separate agent sessions. Nobody sees the whole. Documentation that lives in one repo rots when another changes.

## What the handbook does

- Describes the whole ecosystem in one place: map, repos, FLX, workflows, agents, secrets.
- Keeps a machine-readable [catalog](../catalog/repos.json) of every repo.
- Checks itself against the repos with a read-only script, and asks the repos (README backlink, `AGENTS.md` clause) to point back.

## Tenets

- **Catalog first.** The list of repos lives in one file; pages, tables and the ecosystem map follow it.
- **Read, never write, other repos.** The checker only reads. Handbook work happens here.
- **Evidence over memory.** Pages record the HEAD and test result they were checked against.
- **Zero dependencies.** Node 20 and the standard library.
- **No machine specifics.** No home paths, hosts or secrets in any page.

## Non-goals

- It does not replace each repo's own README or `SPEC/`; those win on disagreement.
- It does not build or run the other repos.
- It does not push or edit anything outside itself.

## Trust boundaries

| Input | Trusted? | Handling |
|---|---|---|
| `catalog/repos.json` | yes, reviewed in git | shape-validated; relative paths only |
| Sibling repos on disk | read-only | only README text and git metadata are read |
| Handbook pages | yes | links and anchors checked |
