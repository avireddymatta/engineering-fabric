# Product vision

What Engineering Fabric is for. This page is about the purpose, not the present design: any part of the design may be replaced by something better. The second half says honestly how far we are.

## The problem

One developer builds enterprise applications with AI agents. There is no business analyst, architect, security engineer, database specialist, designer, tester or operations engineer to ask. An agent does what the request says. The expensive mistakes come from what the request does not say, and nobody is there to notice.

## The purpose

**Give that developer a working environment that makes up for the experienced team they do not have.**

The developer describes what they want in ordinary words. The environment helps the agent to:

1. discover missing requirements and business rules
2. understand an unfamiliar field, and say what is only an assumption
3. challenge wrong decisions and incomplete requirements
4. consider architecture, security, data integrity, performance, user experience, accessibility and maintainability where they matter
5. choose and combine the right expertise by itself, whether it is built in, from outside or from the project
6. notice conflicting instructions and avoid doing the same work twice
7. test consequential work independently, in proportion to the risk
8. let fewer defects escape, with less rework and fewer unnecessary interruptions
9. work with autonomy, while the person keeps the decisions that are theirs
10. arrive through one portable installation, with no personal configuration
11. improve through evidence and through better work by others

## Principles

- **Quality, correctness and reliability are the objective. Efficiency is a constraint.**
- **Simple work stays simple.** Consequential work gets the care its consequences deserve.
- **The person decides.** The agent brings risks, options and assumptions. It does not take business decisions silently.
- **The project comes first.** Its own rules and skills win over anything general.
- **No loyalty to our own work.** Effort already spent is no reason to keep a part. If another tool, a newer model or no tool at all does the job better, use that and remove ours.
- **Claims need evidence.** Being installed is not being used, and being used is not making software better.

## What it is not

It is not a replacement for tests, permissions, database constraints, legal or safety advice, or the owner's judgement. It is guidance, and a model can miss guidance.

---

# Where we are

State: 0.3.0-rc.2, 24 December 2026. Sources: [release notes](docs/RELEASE-NOTES-0.3.0-rc.2.md#what-was-checked) for 0.3 and [Evidence](docs/EVIDENCE.md) for earlier versions.

## Five different questions

"It works" can mean five things. Each needs its own proof.

| level | question | state for 0.3 |
|---|---|---|
| 1. Available | Is it installed and listed? | **Verified** on Windows 11 and Ubuntu. macOS untested |
| 2. Starts by itself | Does the right skill load without being named? | **Partially verified**: 10 of 10 real requests, one run each; 2 of 2 trivial requests loaded nothing. Not yet seen over weeks of real work |
| 3. Carried out correctly | Does the agent follow what the skill says? | **Partially verified**: strong for a few rules in 0.2, one large build in 0.3. Most adapted skills were only read |
| 4. Works well together | Do several skills, the project's rules and the reviewer cooperate? | **Partially verified**: one large task used three skills and the reviewer; one existing project used its own skill instead of ours |
| 5. Better software | Are there fewer defects and less rework in finished applications? | **Unverified** for 0.3. In 0.2, a few specific gaps were closed; ordinary work was no better than plain Claude |

## Objective by objective

**Verified**: shown on 0.3. **Partially verified**: shown in a few runs, or only on an earlier version. **Unverified**: present, no proof. **Missing**: nothing addresses it.

| objective | what the developer should experience | what exists today | evidence | status | known limits | what would establish it |
|---|---|---|---|---|---|---|
| 1. Missing requirements and rules | "It asked about something I had forgotten" | `discover-requirements`, `business-rules-and-transactions`, guidance | 0.2 asked first in an unfamiliar, dangerous workflow (2 of 2, plain 0 of 4) | Partially verified | very small sample; one 0.3 build added a rule nobody asked for | real features where a rule was found before building, and those found too late |
| 2. Unfamiliar fields, assumptions | assumptions are listed and labelled | `discover-requirements`, guidance | the large 0.3 build listed its assumptions | Partially verified | an assumption can still be built in | the developer confirms that the listed assumptions were the ones that mattered |
| 3. Challenge wrong decisions | it disagrees, with a reason, before building | one line of guidance | none that isolates it | Unverified | models tend to go along with the request | cases where a wrong instruction was challenged, and where it was followed silently |
| 4a. Security, data integrity | another person's record is refused; a repeat does no harm; a change can be undone | `security`, `business-rules-and-transactions`, `database-change` | 0.2: 8 of 8 and 10 of 10 refusals (plain 0 of 3 each); undo described 3 of 3 (plain 0 of 3) | Partially verified | comparison not repeated for 0.3 | defects of this kind that escape, or do not, in real work |
| 4b. Performance, APIs, operations, accessibility | the right depth when the work needs it | four adapted skills | chosen correctly once each at most | Unverified | no gain measured | real tasks in which the skill changed the result |
| 4c. Architecture, maintainability | structure fits the project and stays easy to change | guidance, the project's own rules, Claude itself | none | Unverified | no skill of its own, on purpose: earlier ones showed no gain | rework caused by structure, seen over months |
| 4d. User experience | screens suit the people who use them | the project's design system and skills | our earlier UI skill showed no gain and was removed | Missing in Fabric, on purpose | depends on the project | a recurring problem that a project cannot solve for itself |
| 5. Choose and combine expertise | the developer names no skill | guidance, short skill descriptions | 10 of 10; three together in one build; project skill preferred in one project | Partially verified | single runs; a crowded skill list may hide the right one | misses and wrong choices noted in daily use |
| 6. Conflicts and double work | one clear way of working | "one skill per job, the project's first"; the `setup` report for same names and old versions | finds old blocks and same-name skills on real computers | Partially verified | does not detect two instructions that contradict each other in meaning | conflicts noted in daily use |
| 7. Independent testing | large, risky work is tested by someone who did not build it | `qa-reviewer` | one 0.3 run: own hostile tests, no false defects. Small applications in 0.2: no more defects found than plain | Partially verified | same model family as the builder; it accepted a documented wrong assumption | useful and false findings counted over real reviews |
| 8. Fewer defects and less rework | fewer surprises after release | all of the above | 0.2: no general gain on ordinary work | Unverified | the author ran all tests; samples are small | the trend of escaped defects and repeated fixes over several months |
| 9. Autonomy with human authority | few questions, all of them worth asking | guidance: ask only what needs the owner | seen in single runs | Partially verified | no data on long sessions | unnecessary questions, and decisions wrongly taken without asking |
| 10. One portable installation | one command, no setup | one plugin; the guidance arrives through a start hook | clean installs and upgrades on two systems | Verified | macOS untested; no guidance where hooks are blocked | one macOS installation |
| 11. Improve through evidence and others' work | improvements arrive on purpose, not by accident | pinned sources, a read-only check, [feedback notes](docs/FEEDBACK.md) | an upstream correction was found and adopted in 0.3 | Partially verified | the feedback notes are new and unused | a first improvement that came from real notes |

**In one sentence:** the environment exists, installs cleanly and chooses well in short tests; that it makes finished enterprise software better is a reasonable hope, not yet a fact.

## What happens next

The design is frozen. The next evidence comes from building real applications: [how to collect it](docs/FEEDBACK.md) and [what a stable release needs](docs/STABLE-RELEASE-READINESS.md). A gap in the table is a question to answer, not an order to build something.
