"""Project integrity and PWA validation script (runs locally and in CI)."""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

REQUIRED_PATHS = [
    "memory.md",
    "README.md",
    "VERSION",
    ".gitignore",
    "docs/business/README.md",
    "docs/technical/architecture.md",
    "docs/technical/database-architecture.md",
    "docs/technical/ui-design-skills.md",
    "docs/technical/schema-phase1.sql",
    "docs/devops/versioning-and-cicd.md",
    "docs/devops/shortkeys-guide.md",
    "docs/devops/changelog.md",
    "docs/plans/roadmap.md",
    "docs/icon/clear-delete-data-broom.md",
    "docs/icon/select-time-meal-reminder-clock.md",
    "docs/icon/select-date-calendar.md",
    "docs/icon/main-system-diet-health-tracker.md",
    "src/index.html",
    "src/manifest.webmanifest",
    "src/sw.js",
    "src/css/tokens.css",
    "src/css/main.css",
    "src/js/app.js",
    "src/js/utils/jalali.js",
    "src/js/storage/storage-adapter.js",
    "src/js/storage/indexeddb-adapter.js",
    "src/js/services/auth-service.js",
    "src/js/components/base/app-toast.js",
    "src/js/components/base/diet-icons.js",
    "src/js/components/base/search-select.js",
    "src/js/components/base/jalali-date-picker.js",
    "src/js/components/base/persian-four-seasons/calendar-themes.js",
    "src/js/components/base/persian-four-seasons/seasonal-motion-engine.js",
    "src/js/components/base/persian-four-seasons/persian-four-seasons-calendar.js",
    "src/js/components/base/persian-time-picker.js",
    "src/js/components/features/auth-view.js",
    "src/js/components/features/profile-view.js",
    "src/assets/icons/icon.svg",
    "src/assets/icons/main-emblem.png",
    "src/assets/icons/main-emblem-animated.webp",
]

SECRET_PATTERNS = [
    re.compile(r"ghp_[A-Za-z0-9]{20,}"),
    re.compile(r"github_pat_[A-Za-z0-9_]{20,}"),
]


def validate_required_paths() -> list[str]:
    errors: list[str] = []
    for rel_path in REQUIRED_PATHS:
        if not (ROOT / rel_path).exists():
            errors.append(f"Missing required path: {rel_path}")
    return errors


def validate_version() -> list[str]:
    version_file = ROOT / "VERSION"
    if not version_file.exists():
        return ["Missing VERSION file"]
    version = version_file.read_text(encoding="utf-8").strip()
    if not re.fullmatch(r"\d+\.\d+\.\d+", version):
        return [f"Invalid SemVer in VERSION: {version!r}"]
    return []


def validate_manifest() -> list[str]:
    manifest_path = ROOT / "src/manifest.webmanifest"
    if not manifest_path.exists():
        return ["Missing src/manifest.webmanifest"]
    try:
        data = json.loads(manifest_path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        return [f"Invalid JSON in manifest.webmanifest: {exc}"]

    errors: list[str] = []
    for field in ("name", "short_name", "start_url", "display", "icons"):
        if field not in data or not data[field]:
            errors.append(f"Manifest missing required field: {field}")
    return errors


def validate_no_secrets() -> list[str]:
    errors: list[str] = []
    for path in ROOT.rglob("*"):
        if not path.is_file() or ".git" in path.parts:
            continue
        try:
            content = path.read_text(encoding="utf-8", errors="ignore")
        except OSError:
            continue
        for pattern in SECRET_PATTERNS:
            if pattern.search(content):
                rel = path.relative_to(ROOT)
                errors.append(f"Potential secret token found in {rel}")
    return errors


def main() -> int:
    errors = [
        *validate_required_paths(),
        *validate_version(),
        *validate_manifest(),
        *validate_no_secrets(),
    ]
    if errors:
        for err in errors:
            print(f"[ERROR] {err}", file=sys.stderr)
        return 1

    print("[OK] All project structure, PWA manifest, SemVer, and security checks passed.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
