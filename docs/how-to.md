# How-to

[Back to the root README](../README.md)

## Add a repo

1. Append an entry to `repos` in `catalog/repos.json`:

   ```json
   {
     "id": "my-new-repo",
     "github": null,
     "local": "my-new-repo",
     "role": "game-tool",
     "status": "planned",
     "visibility": "unpublished",
     "summary": "One sentence.",
     "docs": ["README.md"],
     "handbook_page": "handbook/02-repos/my-new-repo.md",
     "expects_backlink": true
   }
   ```

   `role` is one of `hub game game-tool pipeline audio assets tracking ontology format gateway foreman security`; `status` one of `active released building planned archived`; `visibility` one of `public private unpublished`.
2. Create `handbook/02-repos/my-new-repo.md` (copy the layout of any page there) and add a row to `handbook/02-repos/README.md`.
3. Run the checker. Before the page exists it says:

   ```text
   problem: my-new-repo: handbook page missing: handbook/02-repos/my-new-repo.md
   FAILED: 1 problem(s)
   ```

4. Re-render the ecosystem map so the new box appears: `docs/diagrams/render.sh docs/diagrams/ecosystem/01_ecosystem_map.py`. If the role is new to the map, add it to `GROUPS` in that script.
5. Ask the repo's owner to add the [backlink](BACKLINK.md) and the agent clause.
6. `npm run verify`.

## Refresh after a repo changes

1. Run `node scripts/sync-check.mjs --report-only` and look for `STALE` or `warning: ... docs entry point not found`.
2. Read the repo's README, `SPEC/` and `--help`; update `handbook/02-repos/<id>.md`.
3. Update `status`, `summary` and `verified {head, tests, date}` in the catalog.
4. For a section that depends on unfinished work, leave `<!-- refresh-after: <repo-id> -->`; list open markers with `node scripts/sync-check.mjs --json`.
5. Re-render figures if relationships changed.

## Add a page

1. Create `handbook/NN-name.md` and link it from `README.md` and `handbook/00-start-here.md`.
2. Use relative links only; link to other repos by GitHub URL.
3. A broken link or anchor is reported:

   ```text
   problem: broken link in handbook/zz.md: nope.md (missing file)
   ```

## Add or change a figure

1. Add `docs/diagrams/<area>/NN_name.py` defining `diagram()`, using `box()` from `docs/diagrams/_common.py`.
2. `docs/diagrams/render.sh` then `docs/diagrams/render.sh --lint`; look at the PNG.
3. Embed the SVG with a relative path and list it in [diagrams/README.md](diagrams/README.md).
