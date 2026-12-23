"""Regression (D11): the config generator prints a path outside cp1252 to a pipe without crashing.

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
SCRIPT = ROOT / "packs/design-studio/skills/ui-styling/scripts/tailwind_config_gen.py"


class TailwindStdoutTest(unittest.TestCase):
    def test_piped_output_with_a_non_cp1252_path(self):
        tmp = Path(tempfile.mkdtemp())
        self.addCleanup(shutil.rmtree, tmp, ignore_errors=True)
        (tmp / "日").mkdir()
        env = dict(os.environ, PYTHONIOENCODING="cp1252", PYTHONUTF8="0", PYTHONDONTWRITEBYTECODE="1")
        result = subprocess.run([sys.executable, str(SCRIPT), "--output", str(tmp / "日" / "tailwind.config.ts")],
                                cwd=tmp, env=env, capture_output=True, timeout=30)
        self.assertEqual(result.returncode, 0, result.stderr)


if __name__ == "__main__":
    unittest.main()
