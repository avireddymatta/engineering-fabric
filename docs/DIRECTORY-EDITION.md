# Directory edition

Two editions come from one source. The **full GitHub edition** (`core/`, plus the packs) is the primary distribution and is unchanged. The **directory edition** (`directory/engineering-fabric-skills/`) is generated from `core/` for the Anthropic plugin directory, which accepts hooks and executable files only from Verified organizations. Status: **built, not submitted.** Submitting needs the owner's approval.

## Why a second edition

The portal's validation of `core` on 2026-12-20 (branch `main`, commit `635ceaa`) reported 3 blocking issues, 22 items refused after submit and 10 warnings. The blocking and refused items are the command hooks (`core/hooks/hooks.json`) and every file that is not Markdown, text, JSON, YAML or an allowed image: the two hook scripts and the skills' `scripts/` folders. The portal says an organization that is not Verified cannot ship these, and that changing a hook's type does not help. Nothing here works around that.

## What the directory edition keeps and loses

| | Directory edition | Full GitHub edition |
|---|---|---|
| 25 skills, the worker agent, references, templates | kept, generated from `core/` | yes |
| Automatic skill choice | from each skill's description; optional written block via the `setup` skill | same, plus the optional block |
| Context-aware sizing, discovery, requirements, security, testing guidance, delegation guidance, intelligence-native engineering | kept in full | yes |
| Levels line before the first edit | **instruction only** | instruction plus a pre-edit hook that can block |
| Worker may not start agents | **instruction only** (worker contract) | instruction plus a guard hook (a tripwire, not a sandbox) |
| Runnable checks: money, concurrency, refusal, transition matrix, forecast backtest, metric lint, doc drift, accessibility audit, polluter search, review package | **replaced by written checks** to put in the project's own tests, or by plain `git` steps | scripts |
| SQL health queries and lock proofs | kept as fenced text in `references/sql/` | runnable `.sql` files |
| Setup doctor and block installer | the `setup` skill reads, then makes one edit with a yes | scripts with dry run and backup |
| Optional packs | not part of this edition | separate plugins |

Written alternatives do not enforce anything and are not equivalent to the hooks or the scripts. Guarantees about tenants, money and access still need real tests and review.

## How it is built

`node tools/build-directory.mjs` copies `core/`, drops `hooks/` and every `scripts/` folder, writes each `.sql` file as fenced Markdown, applies `directory/rewrites.json`, adds `directory/overrides/setup/SKILL.md` (the one skill that cannot work without its scripts), writes the manifest and README, and then checks its own output: allowed file types, no `#!` file, no text outside code fences naming a removed script, no dangling `references/` pointer.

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
- Hook-free does not mean warning-free: expect the 10 warnings seen for `core` to include listing items that this edition inherits.
- Whether the portal can read a plugin from a subfolder of a branch it tracks is stated in its documentation (one submission per plugin folder). Confirm when selecting the folder.

## Verified organization (investigated separately)

Documented path: on the Submissions page of the developer portal choose Help and appeals, then Request verified. A request needs a paid plan and a proven domain, and a person at Anthropic decides. How domain proof works is not described. The documentation says Verified lifts the refusal of hooks and restricted executable files, and also unlocks pinned package installs. If Verified is granted, the full `core` can be submitted as it is and the directory edition becomes optional. Nothing has been requested.

## Pointing the listing at the GitHub edition

The directory has no field for an alternative install or a second repository; the listing text comes from `plugin.json` and the README. The generated README therefore carries the comparison table and the GitHub install commands. The checklist itself tells publishers to ask people in the README to install what the directory cannot run. Read the Software Directory Policy once more before relying on this; it was summarised, not read in full, on 2026-12-20.
