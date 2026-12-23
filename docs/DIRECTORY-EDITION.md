# Directory edition

> **Frozen at 0.1.0.** This page describes the 0.1 architecture. Version 0.2 has a different core, so `directory/rewrites.json` no longer fits and the build must be redone after appeal CASE-4ABD730C. A 0.2 text-only edition should be simpler: the core has no hooks and only a few scripts. Do not push to `main` while the appeal is open.

Two editions come from one source. The **full GitHub edition** (`core/`, plus the packs) is the primary distribution and is unchanged. The **directory edition** (`directory/engineering-fabric-skills/`) is generated from `core/` for the Anthropic plugin directory, which accepts hooks and executable files only from Verified organizations. Status: **built, not submitted.** Submitting needs the owner's approval.

## Why a second edition

The portal's validation of `core` on 2026-12-20 (branch `main`, commit `635ceaa`) reported 3 blocking issues, 22 items refused after submit and 10 warnings. The blocking and refused items are the command hooks (`core/hooks/hooks.json`) and every file that is not Markdown, text, JSON, YAML or an allowed image: the two hook scripts and the skills' `scripts/` folders. The portal says an organization that is not Verified cannot ship these, and that changing a hook's type does not help. Nothing here works around that.

## What the directory edition keeps and loses

| | Directory edition | Full GitHub edition |
|---|---|---|
| 24 of the 25 skills, the worker agent, references, templates | kept, generated from `core/` | yes |
| Automatic skill choice | from each skill's description; optional written block via the `setup` skill | same, plus the optional block |
| Context-aware sizing, discovery, requirements, security, testing guidance, delegation guidance, intelligence-native engineering | kept in full | yes |
| Levels line before the first edit | **instruction only** | instruction plus a pre-edit hook that can block |
| Worker may not start agents | **instruction only** (worker contract) | instruction plus a guard hook (a tripwire, not a sandbox) |
| Runnable checks: money, concurrency, refusal, transition matrix, forecast backtest, metric lint, doc drift, accessibility audit, polluter search, review package | **replaced by written checks** to put in the project's own tests, or by plain `git` steps | scripts |
| Provenance tables (`SOURCES.md` per skill), the skill-writing skill (`skill-authoring`), SQL files, and the references for Prisma, SQL Server with EF Core, PostgreSQL engine facts and React/Vite/Tailwind | **left out** to stay under the directory's 500 KiB text limit; one root `SOURCES.md` points to the GitHub repository | included |
| Setup doctor and block installer | the `setup` skill is read-only: it shows the block and the user pastes it in | scripts with dry run and backup |
| Optional packs | not part of this edition | separate plugins |

Written alternatives do not enforce anything and are not equivalent to the hooks or the scripts. Guarantees about tenants, money and access still need real tests and review.

## How it is built

`node tools/build-directory.mjs` copies `core/`, drops `hooks/` and every `scripts/` folder, leaves out the paths under `exclude` in `directory/rewrites.json`, applies its rewrite rules, adds `directory/overrides/setup/SKILL.md` (the one skill that cannot work without its scripts), writes the manifest and README, and then checks its own output: allowed file types, total text under the limit with 8 KiB of room, no `#!` file, no text outside code fences naming a removed script, no dangling `references/` pointer.

- Every rewrite is a find-and-replace on a line of the source. If a source edit moves that line, the build fails and says which rule to update, so a change in `core/` either flows through unchanged or is caught.
- `node tools/build-directory.mjs --check` fails when the committed `directory/engineering-fabric-skills/` differs from a fresh build. `tools/validate-release.mjs` runs it, so CI and the release routine catch a stale copy.
- To change the directory edition, edit `core/`, `directory/rewrites.json` or `directory/overrides/`, then rebuild and commit the result. Never edit the generated folder.
- The plugin name is `engineering-fabric-skills` (a name of its own) and its version follows `core`.

## Install

- Directory edition: install `engineering-fabric-skills` from the Claude directory once listed.
- Full GitHub edition: `/plugin marketplace add avireddymatta/engineering-fabric`, then `/plugin install engineering-fabric@engineering-fabric`.

Install one, not both: the skills are the same.

## Remaining restrictions and unknowns

- The portal's checks could not be run from here. Run **Validate** on the plugin folder `directory/engineering-fabric-skills` (the Plugin path field; it is deliberately not listed in `marketplace.json`, so GitHub users are not offered it) and read the findings before submitting.
- `LICENSE` has no extension. If the validator refuses it as an unknown file type, rename it to `LICENSE.txt` in `core/` too or in the build.
- The portal's validation of `d774813` found one blocker for this folder: over 500 KiB of text (it was 674 KiB). That is why the exclusions above exist; the build now fails if text exceeds 492 KiB (it is about 487 KiB). Its remaining findings were warnings: a credential-use notice (2 findings, from security prose that names tokens and keys; not changed) and a download-and-run pattern in `skills/security/references/review-checklist.md` (location not given; one possible phrase reworded, unconfirmed).
- If more room is needed, the lowest-value remaining candidates are `testing/references/e2e.md` and `browser-verification.md`; or split the plugin in two.
- Whether the portal can read a plugin from a subfolder of a branch it tracks is stated in its documentation (one submission per plugin folder). Confirm when selecting the folder.

## Verified organization (investigated separately)

Documented path: on the Submissions page of the developer portal choose Help and appeals, then Request verified. A request needs a paid plan and a proven domain, and a person at Anthropic decides. How domain proof works is not described. The documentation says Verified lifts the refusal of hooks and restricted executable files, and also unlocks pinned package installs. If Verified is granted, the full `core` can be submitted as it is and the directory edition becomes optional. Nothing has been requested.

## Pointing the listing at the GitHub edition

The directory has no field for an alternative install or a second repository; the listing text comes from `plugin.json` and the README. The generated README therefore carries the comparison table and the GitHub install commands. The checklist itself tells publishers to ask people in the README to install what the directory cannot run. Read the Software Directory Policy once more before relying on this; it was summarised, not read in full, on 2026-12-20.

## Directory policy remediation (2026-12-21)

The edition for `engineering-fabric-skills` received an automated refusal after passing validation and the security scan. Sources read on 2026-12-21: the Anthropic Software Directory Policy (support.claude.com, article 13145358), the plugin pre-submission checklist, the submit and submission-status pages, and the plugin security page. None mentions `AUTO_REFUSED` by that name; the closest categories are "refused after you submit" and "policy hold". Findings as reported, and what was decided:

| finding | what it was | action |
|---|---|---|
| `release-and-operations/references/ci-and-containers.md`: may change package-manager settings | An advice line naming `npm install` documentation and the `--omit=dev` and `--production` flags. It was an example, not an instruction to run anything, and it set no configuration. | Reworded in the directory edition to say "use the package manager's documented way to leave out development dependencies" (`rewrites.json`). `core/` is unchanged. |
| `security/references/review-checklist.md`: download-and-run | The file has no download command. It is a list of sinks to look for. The scan's exact location was not given. The nearest matches were the lines naming shell-execution sinks, dynamic evaluation, a CDN script and "install scripts". | Those four bullets are reworded in the directory edition to describe the sink without command-like tokens. The meaning is the same. Not confirmed as the trigger. |
| general refusal: needs human approval | Unknown. The most plausible cause is that the `setup` skill told the model to edit a user's `CLAUDE.md` (persistent configuration). | `setup` is now read-only here. It shows the block and the user pastes it in. |
| credential use (waived) | Security prose that names tokens and keys. | No change. Prohibitions and review guidance, no credentials are read, stored or sent. |

Review of the whole generated edition against the policy's areas (done by pattern search plus reading the hits):

- **Credentials, external data, remote instructions, hooks, executables:** none. No hooks, scripts, MCP or LSP servers, URLs fetched at run time, or credentials. Mentions of tokens and secrets are review guidance.
- **Package installs:** no instruction to install. The remaining mentions (`supply-chain.md`, `agent-config-review.md`, `code-exploration`, `research-and-sources`, `security`) are prohibitions or review checks, such as "never install" or "pin versions". Kept, because they are the security guidance.
- **Other plugins:** none installed. The README no longer carries `/plugin` commands; it points to the source repository.
- **Persistent configuration:** the only instruction that wrote to user configuration was `setup`; removed. `setup` still describes a permission rule the user could add, and says the user adds it.

New guard: `tools/build-directory.mjs` now fails the build if the generated Markdown contains a download piped to a shell, a package install, clone or package-manager config command, a package launcher, a plugin or MCP install command, or `--omit=dev` or `--production`. Prohibitions in prose are not matched. Checked with a deliberately bad line (the build failed), then reverted.

Not verified: the portal re-run on the corrected folder. The resubmission has not been made.

### Images (2026-12-21, second and third scans)

After the policy fixes above, the "needs a person's approval" blocker no longer appeared. The portal then refused `2d13f5d` and `7447273` for "images or fonts that can't be checked". Its rule: in a new plugin, remove every image and font other than the icon, and the icon too if text names or points to it. Removing the README's "one icon" wording (`7447273`) was not enough, so the directory edition now ships no image: `.claude-plugin/icon.png` is in the `exclude` list of `directory/rewrites.json`, and the build fails on any image or font. The full GitHub edition keeps its icon. The listing icon, if wanted, is set in the portal's Listing tab, not in the repository.
