"""Installs local Git hooks so validation and tests run locally at zero cost."""

from __future__ import annotations

from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
HOOKS_DIR = ROOT / ".git" / "hooks"

PRE_PUSH_CONTENT = """#!/bin/sh
echo "[pre-push] Running local validation and unit tests..."
python scripts/validate.py || exit 1
python -m unittest discover -s tests -v || exit 1
echo "[pre-push] All checks passed!"
"""


def main() -> int:
    if not HOOKS_DIR.exists():
        print("Error: .git/hooks directory not found. Are you in a Git repository?")
        return 1

    pre_push = HOOKS_DIR / "pre-push"
    pre_push.write_text(PRE_PUSH_CONTENT, encoding="utf-8", newline="\n")
    print(f"[OK] Installed local pre-push hook at {pre_push}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
