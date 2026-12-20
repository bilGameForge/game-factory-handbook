"""The gateway in front of the factory services."""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from _common import THEME, box  # noqa: E402

from diagrams_as_code import Diagram  # noqa: E402

OUTPUT_STEM = "03_gateway_in_front"


def diagram() -> Diagram:
    d = Diagram("Gateway in front of the services", theme=THEME, layout="manual")
    with d:
        with d.group("Callers", padding=30, header_height=44):
            ag = box(d, "ag", "AI agents", 0, 0.2, "agent")
            hu = box(d, "hu", "humans, CLI", 0, 1.4, "user")
            ci = box(d, "ci", "CI, IDEs", 0, 2.6, "terminal")
        with d.group("game-factory-gateway (gw)", padding=30, header_height=44):
            pol = box(d, "pol", "policy\nrisk class, cost caps, approvals", 1, 0, "policy", w=250, dx=20)
            norm = box(d, "norm", "normalise\n{ok,data,error,next}, exit 0-4", 1, 1.3, "gateway", w=250, dx=20)
            emit = box(d, "emit", "emit FLX events\nevery call, job and denial", 1, 2.6, "queue", w=250, dx=20)
        with d.group("Services (four dialects)", padding=30, header_height=44):
            gf = box(d, "gf", "game-factory\ncapabilities", 2, 0, "cluster", dx=80)
            gp = box(d, "gp", "game-pipeline\nYAML stages", 2, 1, "workflow", dx=80)
            ab = box(d, "ab", "audio-build-subsys\nbare JSON", 2, 2, "broker", dx=80)
            aa = box(d, "aa", "ai-audio-pipeline\nexit code only", 2, 3, "broker", dx=80)
        flx = box(d, "flx", ".flx/events\nin the game repo", 1, 4.3, "queue", w=250, dx=20)
        for c in (ag, hu, ci):
            c >> d.edge("call") >> pol
        pol >> d.edge("allowed") >> norm
        norm >> d.edge("result") >> emit
        norm >> d.edge("dispatch") >> gf
        norm >> d.edge("dispatch") >> gp
        norm >> d.edge("dispatch") >> ab
        norm >> d.edge("dispatch") >> aa
        emit >> d.edge("append", style="dashed") >> flx
        d.caption("**Figure 3:** the gateway fronts four differently-behaved services. It enforces policy, "
                  "normalises every answer to the factory envelope and writes an FLX event for each call.")
    return d
