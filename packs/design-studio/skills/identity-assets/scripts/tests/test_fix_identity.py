"""Regressions: render-html escaping, exit codes and overwrite (D22, D12), offline help of the icon script (D19),
and the letterhead example of SKILL.md. No network, no API key, and the home folder is a temp folder.

Runs with plain `python -m unittest` or directly. FABRIC_ROOT points it at another checkout.
"""

import os
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(os.environ.get("FABRIC_ROOT") or Path(__file__).resolve().parents[6])
SCRIPTS = ROOT / "packs/design-studio/skills/identity-assets/scripts"


class IdentityScriptsTest(unittest.TestCase):
    def setUp(self):
        self.tmp = Path(tempfile.mkdtemp())
        self.addCleanup(shutil.rmtree, self.tmp, ignore_errors=True)
        (self.tmp / "imgs").mkdir()
        (self.tmp / "imgs" / "business-card.png").write_bytes(b"png")
        # a `google` package that cannot be imported, so the SDK is "not installed" everywhere
        (self.tmp / "nosdk" / "google").mkdir(parents=True)
        (self.tmp / "nosdk" / "google" / "__init__.py").write_text("raise ImportError('no sdk')\n", encoding="utf-8")

    def run_script(self, script, *args):
        env = dict(os.environ, HOME=str(self.tmp), USERPROFILE=str(self.tmp), PYTHONPATH=str(self.tmp / "nosdk"), PYTHONDONTWRITEBYTECODE="1")
        return subprocess.run([sys.executable, str(SCRIPTS / script), *args], cwd=self.tmp, env=env,
                              capture_output=True, encoding="utf-8", errors="replace", timeout=30)

    def render(self, *args):
        return self.run_script("cip/render-html.py", "--images", "imgs", "-o", "p.html", *args)

    def test_brand_is_escaped(self):
        result = self.render("--brand", "<img src=x onerror=alert(1)>")
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertNotIn("<img src=x", (self.tmp / "p.html").read_text(encoding="utf-8"))

    def test_missing_images_is_a_failure(self):
        self.assertNotEqual(self.run_script("cip/render-html.py", "--brand", "A", "--images", "nodir").returncode, 0)

    def test_existing_file_is_kept_unless_forced(self):
        (self.tmp / "p.html").write_text("SENTINEL", encoding="utf-8")
        self.assertNotEqual(self.render("--brand", "A").returncode, 0)
        self.assertEqual((self.tmp / "p.html").read_text(encoding="utf-8"), "SENTINEL")
        self.assertEqual(self.render("--brand", "A", "--force").returncode, 0)

    def test_icon_lists_and_help_work_without_the_sdk(self):
        for flag in ("--list-styles", "--help"):
            with self.subTest(flag=flag):
                self.assertEqual(self.run_script("icon/generate.py", flag).returncode, 0)
        refused = self.run_script("icon/generate.py", "--prompt", "gear")
        self.assertEqual(refused.returncode, 1)
        self.assertIn("not installed", refused.stdout + refused.stderr)

    def test_letterhead_prompt_is_about_a_letterhead(self):
        result = self.run_script("cip/generate.py", "--brand", "Name", "--deliverable", "letterhead", "--prompt-only")
        self.assertIn("showing Letterhead", result.stdout, result.stdout + result.stderr)


if __name__ == "__main__":
    unittest.main()
