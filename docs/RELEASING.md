# Releasing

Versions follow SemVer. Pre-1.0 releases may change skill names.

1. Update `CHANGELOG.md`.
2. Set the same version in `core/.claude-plugin/plugin.json` and each pack's `plugin.json`.
3. `node tools/validate-release.mjs` (lint, gate test, provenance, privacy scan, version agreement, placeholder check).
4. `claude plugin validate .` and for each plugin folder.
5. Run the privacy scan with your private terms file kept outside this repository: `node tools/validate-release.mjs --terms <file> --allow-extra <file>` and `node tools/scan-private.mjs --terms <file> --history`.
6. Tag `vX.Y.Z` and push the tag. Users pin a tag in their marketplace entry.

Before the first release: settle the open items listed at the end of `THIRD_PARTY_NOTICES.md`, and confirm the repository name is free.
