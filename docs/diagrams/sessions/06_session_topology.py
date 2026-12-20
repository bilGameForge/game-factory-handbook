"""Session/agent topology: per-repo sessions with the handbook as the hub."""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from _common import THEME, box  # noqa: E402

from diagrams_as_code import Diagram  # noqa: E402

OUTPUT_STEM = "06_session_topology"


def diagram() -> Diagram:
    d = Diagram("Session and agent topology", theme=THEME, layout="manual")
    with d:
        with d.group("One agent session per repo", padding=30, header_height=44):
            s1 = box(d, "s1", "game sessions\nshinobi-rx, pallet-runner, pixel", 0, 1, "robot", w=250)
            s2 = box(d, "s2", "factory session\ngame-factory, pipelines", 0, 2, "cluster", w=250)
            s3 = box(d, "s3", "FLX layer sessions\nlines, gateway, foreman", 0, 3, "queue", w=250)
            s4 = box(d, "s4", "secret-keeper session\nprivate", 0, 4, "vault", w=250)
        orch = box(d, "orch", "owner + orchestrator\nassigns repos, pushes", 1, 0, "manager", w=250, dx=30)
        hb = box(d, "hb", "game-factory-handbook\ncatalog, pages, sync-check", 1, 2.5, "document", w=250, dx=30)
        with d.group("Per-repo files every session keeps", padding=30, header_height=44):
            ck = box(d, "ck", "docs/CHECKPOINT.md\nHANDOFF.md, next command", 2, 0, "handoff", w=250, dx=100)
            ag = box(d, "ag", "AGENTS.md\nhandbook clause", 2, 2.5, "policy", w=250, dx=100)
        s1 >> d.edge("page + catalog") >> hb
        s2 >> d.edge() >> hb
        s3 >> d.edge() >> hb
        s4 >> d.edge() >> hb
        hb >> d.edge("sync-check report") >> orch
        orch >> d.edge("resume: verify claims", style="dashed") >> ck
        hb >> d.edge("clause to paste", style="dashed") >> ag
        d.caption("**Figure 6:** each repo has its own agent session and checkpoint. Sessions read other repos freely but "
                  "edit only their own; the handbook is the shared hub they update and the orchestrator verifies.")
    return d
