# Releasing

For the maintainer. Versions follow SemVer; before 1.0 a release may change skill names.

A **release candidate** (`-rc.N`) is complete and passed the checks below. It is published as a GitHub pre-release. A **stable release** also needs [what Status asks for](STATUS.md#what-030-needs), above all real use.

1. **Work on a branch** and open a pull request. CI runs the release check on Windows and Ubuntu, and a scan for secrets.
2. **Version:** raise it in `core/.claude-plugin/plugin.json`. Users see an update only when it changes. Change the README badge and the pages that name the version, add a `CHANGELOG.md` entry and write `docs/RELEASE-NOTES-X.Y.Z.md`.
3. **Figures:** if a number in a README picture changed, edit `DATA` in `tools/build-readme-assets.mjs`, run it, and update `docs/EVIDENCE.md`.
4. **Check**, with Node 22:

   ```
   node tools/validate-release.mjs --terms <file> --allow-extra <file>
   node tools/scan-private.mjs --terms <file> --history
   claude plugin validate .
   claude plugin validate core
   ```

   The two files hold your private terms and exceptions. Keep them outside this repository.

   Then, on a computer with Claude Code and VS Code: `node tools/check-agents.mjs`. It installs the plugin in both programs, in temporary profiles and with a stand-in model, so it needs no account and costs nothing. CI cannot run it. **After publishing**, run it again with `--from avireddymatta/engineering-fabric`: it then installs the published version and fails if that differs from yours. After a change to `core/hooks/guidance.md`, run `node tools/sync-guidance.mjs` first.
5. **Targeted runs:** use `examples/validation/run-scenario.mjs` only for the skills you changed. **After any change to the guidance or to a skill's description,** compare with plain Claude again: `t4`, `t5` and `t27`, three new sessions each, and `t18` (does the migration say how to undo it?). Put the results into `DATA`, the README and `docs/EVIDENCE.md`, then run `node tools/check-docs.mjs --record`. The release check fails until this is done, or until the README says "not repeated for X.Y.Z". 0.3.0-rc.5 is [the reason](EVIDENCE.md#a-fault-in-rc5-and-rc6).
6. **Look at it:** open the README and changed pages as GitHub shows them, in light and dark. Read [Status](STATUS.md) before you call a release stable.
7. **Publish:** merge, tag `vX.Y.Z`, push the tag, and publish the GitHub release from the release notes.

**Going back:** users pin the previous tag; you publish a fix as a new version. Do not move or delete a published tag.

**Commit identity:** use your GitHub noreply address.

**Improvements from other projects:** [Sources and updates](UPSTREAM.md#checking-for-improvements-when-you-want-to). Never merge upstream text automatically.

**Repository page on GitHub:** the description and topics follow the README, and claims follow [Evidence](EVIDENCE.md). Private vulnerability reporting stays on (Settings, Code security).
