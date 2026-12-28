# Game Universe

[Game Universe](https://github.com/bilGameForge/game-universe) is a public game tool for building private cross-game libraries. Clone it beside Factory and this handbook. Use Python 3.10+ and the [graph guide](https://github.com/bilGameForge/game-universe/blob/main/docs/GRAPH.md).

1. Use `bgf universe init` to start empty, or supply repeated `--root PATH` and `--import FILE` options at initialization. The standalone command is `./universe`.
2. Use `bgf universe add --game PATH --library PATH` for explicit sources. Keep the collection outside the indexed games. Game checkouts are read-only.
3. Open `bgf universe serve` on a trusted machine. Follow character, genre, story and asset links. Download proposals as notes. Review provenance and usage rights before sharing.
4. Record decisions in the collection's curation.json, then run `bgf universe refresh` and `bgf universe check`. Coordinate any changes to the game's own plan with its owner through the [console](../10-factory-console.md).

The [vocabulary](https://github.com/bilGameForge/game-universe/blob/main/src/ontology.json) extends Factory concepts with cross-project links. Never commit local collections to the tooling repository.

## Model Vault

Start with `bgf vault index PATH` to catalog existing exports, then `bgf vault search "rigged knight"` or `bgf vault lookup --path FILE`. Review provenance and rights before reuse. `bgf vault serve` starts the local model viewer on port 8423. See the [vault guide](https://github.com/bilGameForge/game-universe/blob/main/docs/VAULT.md) for SHA-256 storage, typed character and game links and optional scheduled retrieval.

Use `bgf vault scan --provider meshy` or `--provider tripo` to check the history visible to a configured API key. Switch scan to sync to download existing artifacts. Never assume an expired or unavailable job should be regenerated. Preserve original exports and keep account history and private collections outside Git.

## Model reuse before spending

Before paid Meshy or Tripo work, check the local vault and confirm spending authority. Configured Factory Meshy and Pipeline Tripo submissions pause on possible reuse or unavailable checks. Inspect digest prefixes with `bgf vault search PREFIX`. Recover existing jobs or reuse compatible licensed assets first. Use `BGF_VAULT_REVIEWED=1` only for a reviewed, authorized submission. Never persist it or retry automatically.

Use `bgf vault studio` for Studio exports. Run `bgf vault archive` to preserve local copies and `bgf vault verify` to check integrity. The [vault dashboard](http://127.0.0.1:8423/) shows archive coverage and the last sync. See the [vault guide](https://github.com/bilGameForge/game-universe/blob/main/docs/VAULT.md) for scheduled retrieval.
