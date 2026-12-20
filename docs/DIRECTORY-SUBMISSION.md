# Anthropic plugin directory: eligibility and submission materials

Status: **not submitted, not listed, not endorsed by Anthropic.** This GitHub marketplace is the primary distribution and stays regardless of the outcome. Nothing is submitted without the owner's approval. Do not describe the project as official or approved until a listing exists.

Source: Claude Code's "publish" documentation and the directory submission pages, read on 2026-12-20. Details can change; check them before submitting.

## Process
1. Submit through the developer portal (`claude.ai/directory/manage`, "Submit new", "Plugin bundle"). It needs a paid claude.ai plan (an Owner on Team/Enterprise), a connected GitHub account with push access, and a contact email.
2. The portal reads the repository and the plugin folder, validates, scans and then reviews. A private repository can be validated, but it must be public before a listing goes live.
3. Updates: the portal watches the tracked branch or tag (schedule, optional push webhook), scans each new version, and publishes by the plugin's publish setting. Turn auto-publish off if you want to approve each version. Raise `version` in `plugin.json` every release.
4. `claude-plugins-official` itself takes no submissions through the portal.

## One submission per plugin folder
The portal takes one plugin folder per submission, so five plugins means five submissions (a limit of 10 per day). A `marketplace.json` is not needed for it. Recommendation: submit **core** first; submit the packs later, only if people ask. The GitHub marketplace keeps serving all five.

## Readiness check (measured 2026-12-20)
| requirement | state |
|---|---|
| `.claude-plugin/plugin.json` with name, description, version, author, license, homepage, repository | present in all five |
| `claude plugin validate <plugin> --strict` | passes for all five (the only warning: no listing icon; add a square PNG, 512 to 2048 px, before the first submission)
| README of at least 40 words, in each plugin folder | present in all five |
| `LICENSE` in the plugin folder, or `license` field | done: `license: Apache-2.0` in every plugin.json and a LICENSE copy in each plugin folder |
| Name unique, not "official"-sounding, no look-alike of another brand | `engineering-fabric` is not a reserved word; Microsoft Fabric is a different product: the README says so |
| Fewer than 512 files, no file over 256 KiB, no binaries, readable source | core: 198 files, none large. **design-studio: 238 files and three large files** (a 1.1 MB font index, a 584 KB browser script, an 857 KB icon list); these would be held for human review |
| No credentials; pinned `npx`/`uvx`; hooks and commands stay inside the plugin folder; https only | hooks are local Node scripts, no network, nothing outside the plugin folder |
| README states everything the plugin runs, sends or fetches | the README and ORCHESTRATION say: two local hooks, no network calls, no telemetry. Add a short "What this plugin runs" section to core's README before submitting |
| Data handling answers | reads and stores no personal data, sends nothing anywhere, retains nothing, not for under-18s: confirm on the form |
| Anthropic Software Directory Terms and Policy | **not yet read by the maintainer; read both before submitting** |

## Changes needed before submitting core
1. (Done) LICENSE copied into each plugin folder.
2. (Done) "What this plugin runs" added to `core/README.md`.
3. Run `claude plugin validate core --strict` and fix warnings.
4. Make the repository public (already planned), then submit.
Open questions the documentation does not answer: whether a privacy-policy document is required, and what identity checks apply to the publisher.

## After listing
Users who add it on claude.ai receive it in Claude Code through account sync. Future versions flow from the tracked branch or tag as described above. Keep the install instructions for the GitHub marketplace in the README either way.
