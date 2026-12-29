"""Automated unit tests for Diet Tracker V2 structure and configuration."""

from __future__ import annotations

import re
import unittest
from pathlib import Path

from scripts.validate import (
    validate_manifest,
    validate_no_secrets,
    validate_required_paths,
    validate_version,
)

ROOT = Path(__file__).resolve().parent.parent


class ProjectStructureTests(unittest.TestCase):
    def test_required_paths_exist(self) -> None:
        self.assertEqual(validate_required_paths(), [])

    def test_version_is_valid_semver(self) -> None:
        self.assertEqual(validate_version(), [])

    def test_pwa_manifest_is_valid(self) -> None:
        self.assertEqual(validate_manifest(), [])

    def test_no_leaked_tokens_in_repo(self) -> None:
        self.assertEqual(validate_no_secrets(), [])

    def test_index_html_links_pwa_assets(self) -> None:
        html = (ROOT / "src/index.html").read_text(encoding="utf-8")
        self.assertIn('rel="manifest"', html)
        self.assertIn("manifest.webmanifest", html)
        self.assertIn("./js/app.js", html)

    def test_service_worker_caches_all_phase1_assets(self) -> None:
        sw = (ROOT / "src/sw.js").read_text(encoding="utf-8")
        for asset in (
            "./css/tokens.css",
            "./css/main.css",
            "./js/storage/indexeddb-adapter.js",
            "./js/services/auth-service.js",
            "./js/components/features/auth-view.js",
            "./js/components/features/profile-view.js",
        ):
            self.assertIn(asset, sw)

    def test_sql_schema_enables_rls(self) -> None:
        sql = (ROOT / "docs/technical/schema-phase1.sql").read_text(encoding="utf-8")
        self.assertIn("ENABLE ROW LEVEL SECURITY", sql)
        self.assertIn("CREATE POLICY", sql)

    def test_src_memory_matches_root_memory(self) -> None:
        root_memory = (ROOT / "memory.md").read_text(encoding="utf-8")
        src_memory = (ROOT / "src/assets/memory.md").read_text(encoding="utf-8")
        self.assertEqual(root_memory, src_memory)

    def test_all_js_relative_imports_resolve(self) -> None:
        import_re = re.compile(r"""from\s+['"](\.[^'"]+)['"]""")
        for js_file in (ROOT / "src/js").rglob("*.js"):
            content = js_file.read_text(encoding="utf-8")
            for rel_import in import_re.findall(content):
                target = (js_file.parent / rel_import).resolve()
                self.assertTrue(
                    target.exists(),
                    f"Broken JS import {rel_import!r} in {js_file.relative_to(ROOT)}",
                )


if __name__ == "__main__":
    unittest.main()
