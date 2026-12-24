# Using Engineering Fabric day to day

**Work normally and do not name skills.** Small requests load nothing, and that is correct.

## When to say something extra

| you want | say |
|---|---|
| ordinary work | just the request |
| a careful start in a new business area | "Ask me what only I can decide before you build" |
| an independent test | "Have this independently tested" |
| a skill the model did not load | "Use the security skill" or `/engineering-fabric:security` |
| no Fabric this time | "Just do it, no skills" |

## Examples

| situation | what to write | what should happen |
|---|---|---|
| **New application, rough idea** | "We need an app for tool hire between branches. Ask first." | One short round of questions with recommendations, then the smallest whole path |
| **Application from a BRD** | "Build phase 1 of docs/BRD.md. List contradictions and missing decisions first." | Conflicts and owner's decisions listed before code; work in slices. For a written plan, use plan mode |
| **Change in a mature application** | "Add a cost centre to purchase orders." | The repository's own rules lead; `database-change` for the column; every reader of it updated |
| **Approvals and permissions** | "Orders above 5,000 need a second approver." | `security` and `business-rules-and-transactions`; the model asks or states who may not both request and approve |
| **Database change** | "Make supplier tax numbers unique." | Existing duplicates, locks and the way back are written down; not run on a shared database without a yes |
| **AI or analytics** | "Add an assistant that answers questions about stock." | Figures come from code, the model only proposes, a time limit and a plain error message |
| **Independent test** | "The permit module is finished. Have it independently tested against docs/permits.md." | `qa-reviewer` runs its own cases and returns defects with steps |
| **Difficult defect** | "Totals are sometimes wrong after a cancel. Find the cause before changing anything." | `diagnosing-bugs`: a way to reproduce it first, then the cause, then the fix |
| **Screens or documents** | "Build the dispatch screen in our design system." | Works without Fabric: your design system and the project's rules lead |

## What we did with it ourselves

Upkeep around Fabric in December 2026, on a Windows laptop and an Ubuntu server with two large existing applications. These are examples of the work, not measurements of Fabric.

| situation | what we did | what we learned |
|---|---|---|
| **Two computers on different old versions** | Backed up, removed the old plugins and the block in `CLAUDE.md`, installed the published version, compared every file with the release | Rehearse going back before you need it, and not from your home folder: that changed the live settings ([steps](MIGRATION.md)) |
| **Messages took 4 to 30 seconds to start in one repository** | Timed every hook. A code index tool searched the whole folder on each message because the repository had no index. We made the index | About 1 second afterwards. A longer time limit would have hidden the cause |
| **Skills and guides named folders on one laptop** | Replaced them with paths that start at the repository, then checked each reference on both computers | An agent on another computer follows a wrong path without complaint |
| **The same project in several coding agents** | Read each tool's rules and tried what could be tried without a model | One full instruction file and a short pointer to it; two copies had already drifted ([details](COMPATIBILITY.md)) |
| **"Is it committed?"** | A command ended without error although the commit inside it had been refused | Look at the commit itself, not at the last line of a script |

## With a repository that has its own rules

The project's `CLAUDE.md` and skills win. Fabric adds a risk rule only where the project says nothing. If both have a skill for the same thing, use the project's. Put a rule that must never be broken in a test or a project hook, not in a skill.

## Did it load?

- `claude plugin list` shows what is installed and on.
- In a session, a loaded skill appears as a Skill call, for example `engineering-fabric:security`. Or ask: "Which skills did you load, and what did each change?"
- No Skill call means it was not used. The model's word that it "followed Fabric" is not evidence.
- Loaded is not the same as followed. Look for the result: the two refusals are identical, the migration has a way back, the test failed before the fix.

## Independent testing: when, and was it worth it?

It starts once by itself after large work that moves money or stock, decides access, deletes data or lets a model act; ask for it at any other time, or say "no independent review". On small changes it found nothing in our tests. Give it the rules (a document or a few sentences), not your opinion of the code. Afterwards count real defects, false ones and the time it took. Try the plain request "test this" on similar work now and then, and compare.

## Keep a short log

One file per project, `FABRIC-LOG.md`. A line only when something happened; ask Claude to add it.

```
| Date | Task | Type | What happened | Skill loaded | Cost |
|------|------|------|---------------|--------------|------|
```

| type | meaning |
|---|---|
| CAUGHT | a real defect prevented; add the rework saved if you know it |
| ESCAPED | a defect in its area got through |
| QUESTION | a question or business insight that changed the result |
| INTERRUPTED | an unneeded question or check |
| FALSE CLAIM | "done" or "tested" that was not true |
| WASTE | time or tokens for nothing |

**When to act**

- **At once, after one confirmed case:** security, data loss, wrong money, or anything else with serious consequences.
- Routine wording and upkeep: when the same entry appears **three times**. This only orders maintenance work.
- A clearly better outside skill or tool: adopt it when you see it. Nothing has to fail first.
- Then: real failure, root cause, smallest correction, one targeted test that failed before, watch it in real use.
- First question for ESCAPED: was the skill loaded? If not, the description or the place of the rule is wrong. If it was, make the rule shorter and more concrete.
- For each line added, try to remove one.
