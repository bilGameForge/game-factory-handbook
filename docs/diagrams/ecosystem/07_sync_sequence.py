"""Sequence: a repo changes and the handbook is refreshed."""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from _common import THEME  # noqa: E402

from diagrams_as_code import Diagram  # noqa: E402
from diagrams_as_code.sequence import SequenceDiagram  # noqa: E402

OUTPUT_STEM = "07_sync_sequence"


def diagram() -> Diagram:
    seq = SequenceDiagram("A repo changes, the handbook follows", theme=THEME)
    ag = seq.participant("Repo agent", icon="agent")
    hb = seq.participant("Handbook repo", icon="document")
    sc = seq.participant("sync-check", icon="inspection")
    repo = seq.participant("Sibling repos", icon="cluster")
    seq.message(ag, ag, "change CLI or status")
    seq.message(ag, hb, "edit handbook/02-repos/<id>.md + catalog", activate=True)
    seq.message(hb, sc, "npm run verify", activate=True)
    seq.message(sc, repo, "read README, git HEAD, dates")
    seq.reply(repo, sc, "backlink, last commit")
    with seq.alt("ok") as alt:
        seq.reply(sc, hb, "exit 0", deactivate=False)
        alt.branch("problems")
        seq.reply(sc, hb, "exit 1 + list", deactivate=False)
    seq.deactivate(hb)
    seq.deactivate(sc)
    seq.note(sc, "never edits any repo", side="right")
    d = seq.build()
    d.caption("**Figure 7:** the sync loop. The checker only reads sibling repos; humans and agents write the pages.")
    return d
