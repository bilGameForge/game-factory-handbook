"""Secrets flow: skeeper exec injection into pipeline tools."""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from _common import THEME, box  # noqa: E402

from diagrams_as_code import Diagram  # noqa: E402

OUTPUT_STEM = "04_secrets_flow"


def diagram() -> Diagram:
    d = Diagram("Secrets flow: skeeper exec injection", theme=THEME, layout="manual")
    with d:
        with d.group("Backends (one per secret)", padding=30, header_height=44):
            sd = box(d, "sd", "systemd-creds (default)\ngpg, file 0600, keyring", 0, 0, "vault", w=240)
            ex = box(d, "ex", "env, command\nread-only references", 0, 1.2, "key", w=240)
            cl = box(d, "cl", "6 cloud stubs\nreport unavailable", 0, 2.4, "cloud", w=240)
        with d.group("secret-keeper (private repo)", padding=30, header_height=44):
            man = box(d, "man", "project manifest\nnames only, no values", 1, 0, "document", dx=40)
            sk = box(d, "sk", "skeeper exec\n--only NAME -- cmd", 1, 1.2, "lock", dx=40)
            aud = box(d, "aud", "audit log\nnames, never values", 1, 2.4, "historian", dx=40)
        with d.group("Child process environment", padding=30, header_height=44):
            gw = box(d, "gw", "gw, game-factory\nMeshy key", 2, 0, "gateway", dx=80)
            ab = box(d, "ab", "audio-build, ai-audio\nGEMINI_API_KEY", 2, 1.2, "broker", dx=80)
            ps = box(d, "ps", "plane-sync\nPLANE_API_KEY", 2, 2.4, "dashboard", dx=80)
        ag = box(d, "ag", "AI agent\nsees output only, never the key", 0, 3.9, "agent", w=270)
        sd >> d.edge("value") >> sk
        man >> d.edge("which names") >> sk
        sk >> d.edge("inject env") >> ab
        sk >> d.edge("inject env", style="dashed") >> gw
        sk >> d.edge("inject env", style="dashed") >> ps
        sk >> d.edge("who, what, when") >> aud
        ag >> d.edge("runs the command", routing="direct") >> sk
        d.caption("**Figure 4:** values travel only from a backend to a child process environment. "
                  "The agent runs `skeeper exec` and receives the command output; the audit log holds names, not values.")
    return d
