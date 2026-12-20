# Sources: impeccable

| upstream path | commit | license | what was taken | what was changed and why |
|---|---|---|---|---|
| `pbakaus-impeccable / plugin/skills/impeccable/` | 0c75515e949244d9e1f6b5e4f0ef8cf8b3a8e19d | Apache-2.0; `LICENSE` and `NOTICE.md` copied from the upstream root into this folder | everything: `SKILL.md` body, `reference/` (44 playbooks plus 5 in `reference/degraded/`), `scripts/` (launchers `impeccable` and `impeccable.cmd`, `engine-checksums.txt`, `command-metadata.json`, `VERSION`, four live-browser scripts, `modern-screenshot.umd.js`, `data/font-index*.json`) | frontmatter only: description reworded to say when the user types it, `disable-model-invocation: true` added. A comment under the frontmatter records the change, as Apache-2.0 section 4(b) asks. Body and every other file unchanged |

Notes for use, from reading the files (nothing was run):
- The native engine binary is NOT in this folder or the upstream repository. On first use the launcher downloads it with curl or wget and checks it against `engine-checksums.txt`. That is a network download: it needs the user's yes.
- `impeccable` needs a POSIX shell (Git Bash on Windows); `impeccable.cmd` is the Windows launcher.
- Optional features write project files (`PRODUCT.md`, `DESIGN.md`, `.impeccable/`) and can add hooks or dev-only CSP patches after asking for consent; the playbooks describe each.
- `NOTICE.md` credits ehmo's platform-design-skills (MIT) for `reference/ios.md` and `reference/android.md`; it also lists fonts and an MPL-2.0 file that belong to the upstream browser extension, which is not included here.
- Conflicts with other skills in this pack (question rounds, target sizes) are settled in `../design-studio/references/precedence.md`.

## Validation 2026-12-20

Syntax, whole design-studio pack: 12 of 12 Node scripts pass `node --check`; 66 of 66 Python files compile (`compile()` without writing bytecode, Python 3.14.7); no CRLF in any script. Runs used a throwaway copy of the pack, so nothing was written to the pack. The `live-browser*.js` and `modern-screenshot.umd.js` scripts were syntax-checked only; not run, because they start a browser session.

**Bundled third-party script.** `scripts/modern-screenshot.umd.js` is the `modern-screenshot` library (MIT, Copyright (c) 2021-present wxm). Checked 2026-12-20 against the published npm package version 4.7.0: the bundle is byte-identical to its `dist/index.js` (the earlier copy differed only by Windows CRLF line endings, 14 bytes; replaced with the npm artifact), and the package declares MIT. The licence text is shipped as `scripts/LICENSE-modern-screenshot` and in the root `licenses/`.
