"""Regressions: project-relative tokens and output (D10, D21), piped printing (D11), no silent overwrite (D12).

Runs with plain `python -m unittest` or directly. FABRIC_ROOT points it at another checkout.
"""

import json
import os
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from urllib.parse import unquote

ROOT = Path(os.environ.get("FABRIC_ROOT") or Path(__file__).resolve().parents[6])


class GenerateSlideTest(unittest.TestCase):
    def setUp(self):
        self.tmp = Path(tempfile.mkdtemp())
        self.addCleanup(shutil.rmtree, self.tmp, ignore_errors=True)
        # installed like a plugin: a copy far from the project
        skill = self.tmp / "cache" / "mp" / "design" / "1.0" / "skills" / "design-system"
        shutil.copytree(ROOT / "packs/design-studio/skills/design-system", skill, ignore=shutil.ignore_patterns("tests", "__pycache__"))
        self.script = skill / "scripts" / "generate-slide.py"
        self.project = self.tmp / "proj"
        (self.project / "assets").mkdir(parents=True)
        (self.project / "assets" / "design-tokens.css").write_text(":root{}", encoding="utf-8")
        (self.project / "d.json").write_text(json.dumps({"slides": [{"type": "title"}]}), encoding="utf-8")

    def run_script(self, *args):
        env = dict(os.environ, PYTHONIOENCODING="cp1252", PYTHONUTF8="0", PYTHONDONTWRITEBYTECODE="1")
        return subprocess.run([sys.executable, str(self.script), *args], cwd=self.project, env=env, capture_output=True, timeout=30)

    def href(self, deck):
        html = deck.read_text(encoding="utf-8")
        return unquote(html.split("SINGLE SOURCE OF TRUTH -->")[1].split('href="')[1].split('"')[0])

    def test_installed_plugin_links_the_project_tokens(self):
        result = self.run_script("--json", "d.json", "--output", "deck.html")
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(self.href(self.project / "deck.html"), "assets/design-tokens.css")

    def test_demo_honours_output(self):
        result = self.run_script("--demo", "--output", "mine.html")
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertTrue((self.project / "mine.html").is_file())

    def test_path_outside_cp1252_does_not_crash_when_piped(self):
        result = self.run_script("--json", "d.json", "--output", "日/deck.html")
        self.assertEqual(result.returncode, 0, result.stderr)

    def test_existing_file_is_kept_unless_forced(self):
        deck = self.project / "deck.html"
        deck.write_text("SENTINEL", encoding="utf-8")
        refused = self.run_script("--json", "d.json", "--output", "deck.html")
        self.assertNotEqual(refused.returncode, 0)
        self.assertEqual(deck.read_text(encoding="utf-8"), "SENTINEL")
        forced = self.run_script("--json", "d.json", "--output", "deck.html", "--force")
        self.assertEqual(forced.returncode, 0, forced.stderr)
        self.assertNotEqual(deck.read_text(encoding="utf-8"), "SENTINEL")


if __name__ == "__main__":
    unittest.main()
