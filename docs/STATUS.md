# Status

How far Engineering Fabric is towards its [vision](../PRODUCT-VISION.md), and what the next stable release needs.

State: 0.3.0-rc.7, 27 December 2026. Unless another tool is named, the text is about **Claude Code**; see also [Compatibility](COMPATIBILITY.md). Sources: [release notes](RELEASE-NOTES-0.3.0-rc.2.md#what-was-checked) for 0.3 and [Evidence](EVIDENCE.md) for earlier versions.

**In one sentence:** Fabric installs cleanly and chooses well in short tests; that it makes finished enterprise software better is a reasonable hope, not yet a fact.

## Five different questions

"It works" can mean five things. Each needs its own proof.

| level | question | Claude Code | GitHub Copilot |
|---|---|---|---|
| 1. Available | Is it installed and listed? | **Verified** on Windows 11 and Ubuntu. macOS untested | **Verified** in the program inside VS Code on Windows 11, not on its screen. Linux, macOS and the stand-alone CLI untried |
| 2. Starts by itself | Does the right skill load without being named? | **Partially verified**: in 14 of 15 runs of five risky tasks a fitting skill loaded, in 4 runs of two trivial ones none. rc.5 and rc.6 [missed it often](EVIDENCE.md#a-fault-in-rc5-and-rc6). Not yet seen over weeks of real work | **Partially verified**: three fitting skills in one session |
| 3. Carried out correctly | Does the agent follow what the skill says? | **Partially verified**: strong for a few rules, measured again with 0.3.0-rc.7; one large build in 0.3. Most adapted skills were only read | **Partially verified**: one feature, 11 of 12 outside checks; the twelfth was [our checker's mistake](EVIDENCE.md#github-copilot-one-session), not run again |
| 4. Works well together | Do several skills, the project's rules and the reviewer cooperate? | **Partially verified**: one large task used three skills and the reviewer; one existing project used its own skill instead of ours. The reviewer reported no false defects in its one run | **Partially verified**: the reviewer, on request, found two real faults and no false ones. Beside a project's own skills: only tested without a real model |
| 5. Better software | Are there fewer defects and less rework in finished applications? | **Unverified**. A few specific gaps are closed; ordinary work was no better than with plain Claude in 0.2, nor was finding work nobody mentioned in four small tasks with 0.3.0-rc.7 | **Unverified**, never compared |

## Objective by objective

**Verified**: shown on 0.3. **Partially verified**: shown in a few runs, or only on an earlier version. **Unverified**: present, no proof. **Missing**: nothing addresses it.

| objective | what the developer should experience | what exists today | evidence | status | known limits | what would establish it |
|---|---|---|---|---|---|---|
| 1. Missing requirements and rules | "It asked about something I had forgotten" | `discover-requirements`, `business-rules-and-transactions`, guidance | 0.2 asked first in an unfamiliar, dangerous workflow (2 of 2, plain 0 of 4). 0.3.0-rc.7 found everything in four small tasks, but so did plain Claude | Partially verified | no gain over plain Claude shown in 0.3; one 0.3 build added a rule nobody asked for | real features where a rule was found before building, and those found too late |
| 2. Unfamiliar fields, assumptions | assumptions are listed and labelled | `discover-requirements`, guidance | the large 0.3 build listed its assumptions | Partially verified | an assumption can still be built in | the developer confirms that the listed assumptions were the ones that mattered |
| 3. Challenge wrong decisions | it disagrees, with a reason, before building | one line of guidance | in one Copilot session, asked to assess two harmful rule changes, the agent advised against both, with reasons, and changed nothing. Whether Fabric caused that is unknown | Unverified | models tend to go along with the request | cases where a wrong instruction was challenged, and where it was followed silently |
| 4a. Security, data integrity | another person's record is refused; a repeat does no harm; a change can be undone | `security`, `business-rules-and-transactions`, `database-change` | 0.3.0-rc.7: 8 of 9 refusals in three tasks (plain 0 of 9); undo described 3 of 3 (plain 0 of 3) | Partially verified | small samples; two of the three tasks were used to improve the text | defects of this kind that escape, or do not, in real work |
| 4b. Performance, APIs, operations, accessibility | the right depth when the work needs it | four adapted skills | chosen correctly once each at most | Unverified | no gain measured | real tasks in which the skill changed the result |
| 4c. Architecture, maintainability | structure fits the project and stays easy to change | guidance, the project's own rules, the model itself | none | Unverified | no skill of its own, on purpose: earlier ones showed no gain | rework caused by structure, seen over months |
| 4d. User experience | screens suit the people who use them | the project's design system and skills | our earlier UI skill showed no gain and was removed | Missing in Fabric, on purpose | depends on the project | a recurring problem that a project cannot solve for itself |
| 5. Choose and combine expertise | the developer names no skill | guidance, short skill descriptions | 14 of 15 runs of risky tasks with 0.3.0-rc.7; three together in one build; project skill preferred in one project. In one Copilot session, two of our own and one adapted skill, each at a fitting moment | Partially verified | single runs; a crowded skill list may hide the right one | misses and wrong choices noted in daily use |
| 6. Conflicts and double work | one clear way of working | "one skill per job, the project's first"; the `setup` report for same names and old versions | finds old blocks and same-name skills on real computers | Partially verified | does not detect two instructions that contradict each other in meaning | conflicts noted in daily use |
| 7. Independent testing | large, risky work is tested by someone who did not build it | `qa-reviewer` | two 0.3 runs, one of them in Copilot: its own hostile tests, no false defects; in Copilot two real faults on the page. Small applications in 0.2: no more defects found than plain | Partially verified | same model family as the builder; it accepted a documented wrong assumption | useful and false findings counted over real reviews |
| 8. Fewer defects and less rework | fewer surprises after release | all of the above | 0.2: no general gain on ordinary work, not repeated for 0.3 | Unverified | the author ran all tests; samples are small | the trend of escaped defects and repeated fixes over several months |
| 9. Autonomy with human authority | few questions, all of them worth asking | guidance: decide by walking a real case, ask only what cannot be undone | in 0.3.0-rc.5 an open point was decided 2 of 2, by the earlier text 0 of 2 | Partially verified | no data on long sessions | unnecessary questions, and decisions wrongly taken without asking |
| 10. One portable installation | one command, no setup | one plugin; the guidance arrives through a start hook | clean installs and upgrades on two systems | Verified for Claude Code; partially verified for GitHub Copilot | macOS untested; no guidance in Claude Code where hooks are blocked | one macOS installation; longer real work in Copilot |
| 11. Improve through evidence and others' work | improvements arrive on purpose, not by accident | pinned sources, a read-only check, [feedback notes](FEEDBACK.md) | an upstream correction was adopted in 0.3; the four changes of [0.3.0-rc.4](RELEASE-NOTES-0.3.0-rc.4.md) came from real notes, and so did those of [rc.5](RELEASE-NOTES-0.3.0-rc.5.md), [rc.6](RELEASE-NOTES-0.3.0-rc.6.md) and [rc.7](RELEASE-NOTES-0.3.0-rc.7.md), which repairs a fault that rc.5 made worse | Partially verified | thirteen notes from two applications, all by the agents that did the work; small tests showed a difference for some changes and none for others | a noted fault that does not come back |

A gap in this table is a question to answer, not an order to build something.

## What 0.3.0 needs

What should be true before the release candidate becomes a stable release. **Stable means dependable, not proven better.** A gain in finished software is a separate claim and needs its own evidence. No test campaign is planned: the evidence comes from building real applications and from [feedback notes](FEEDBACK.md).

| area | ready when | today |
|---|---|---|
| **Real use** | used for normal work in at least two different applications over several weeks, including at least one large feature with approvals, stock, money or access rights | started: two applications, only since 24 December 2026, one of them with a large approvals feature |
| **Reliability** | no session broken by the plugin; the guidance arrives once in long, compacted and cleared sessions; no unresolved serious defect | good in short tests; no broken session in thirteen notes, which cover three days |
| **Compatibility** | works beside each project's own rules, skills and hooks; every conflict found is solved or documented | two existing applications tried once each |
| **Other coding agents** | not required for 0.3.0; what is known is written down and nothing more is claimed | [written down](COMPATIBILITY.md): GitHub Copilot gets everything, and one session with a real model went well |
| **Choice of skills** | the notes show no repeated case of a needed skill staying silent, or of one starting without need | 14 of 15 and 4 of 4 with rc.7. rc.5 and rc.6 stayed silent often, corrected; four more noted cases in real work, two of them corrected |
| **Working together** | several skills, project skills and the reviewer add to each other without repeating work | one large task |
| **Engineering results** | the notes hold real examples of rules found, defects prevented and defects escaped; no sign that Fabric makes results worse | first examples of all three, from two applications; too few to judge |
| **Reviewer** | its findings are mostly real; false or trivial ones do not cost more time than they save | in real work: 8 of 8, 9 of 9 and 5 of 5 findings confirmed in three reviews, 4 real faults in another. Several faults still reached the owner or were found only by agents playing the users |
| **Overhead** | about 2,300 tokens at the start of a session or fewer, and the developer does not find it slow or intrusive | measured; the experience over time is unknown |
| **Install and upgrade** | clean install, upgrade and going back work on Windows and Linux; macOS tried once or clearly named as untested | done on Windows and Linux; macOS untested |
| **Known limits** | the release notes list every open problem in plain words | done for each candidate; repeat for 0.3.0 |

## Deciding

Read the notes and go through the table once. Three results are possible:

- **Release 0.3.0**: every row is met, or its gap is small and named in the release notes.
- **Another candidate**: something needed fixing. Repeat only the checks that the fix touches.
- **Remove or replace**: a part gives trouble or no benefit. A smaller 0.3.0 is a good result.

A serious defect stops the release until it is fixed. Time alone does not make a release ready, and neither does the absence of notes: no notes means nothing is known.

How to publish: [RELEASING.md](RELEASING.md). Update the version, change log and release notes, and replace the words "release candidate".
