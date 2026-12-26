# Day-to-day use

**Work normally and do not name skills.** Small requests load nothing, and that is correct.

## When to say something extra

| you want | say |
|---|---|
| ordinary work | just the request |
| a careful start in a new business area | "Ask me what only I can decide before you build" |
| an independent test | "Have this independently tested" |
| a skill the model did not load | "Use the security skill", or in Claude Code `/engineering-fabric:security` |
| no Fabric this time | "Just do it, no skills" |

## Examples

| situation | what to write | what should happen |
|---|---|---|
| **New application, rough idea** | "We need an app for tool hire between branches. Ask first." | A page about the people who will use it, the few questions only you can answer, then the smallest whole path |
| **Application from a BRD** | "Build phase 1 of docs/BRD.md. List contradictions and missing decisions first." | Conflicts and owner's decisions listed before code; work in slices. For a written plan, use plan mode |
| **Change in a mature application** | "Add a cost centre to purchase orders." | The repository's own rules lead; `database-change` for the column; every reader of it updated |
| **Approvals and permissions** | "Orders above 5,000 need a second approver." | `security` and `business-rules-and-transactions`; the model asks or states who may not both request and approve |
| **Database change** | "Make supplier tax numbers unique." | Existing duplicates, locks and the way back are written down; not run on a shared database without a yes |
| **AI or analytics** | "Add an assistant that answers questions about stock." | Figures come from code, the model only proposes, a time limit and a plain error message |
| **Try it as your users** | "Let agents play our storekeeper and a careless newcomer on the new screen." | Each plays one real job from the crew page; faults with steps, and opinions kept apart |
| **Independent test** | "The permit module is finished. Have it independently tested against docs/permits.md." | `qa-reviewer` runs its own cases and returns defects with steps |
| **Difficult defect** | "Totals are sometimes wrong after a cancel. Find the cause before changing anything." | `diagnosing-bugs`: a way to reproduce it first, then the cause, then the fix |
| **Screens or documents** | "Build the dispatch screen in our design system." | Works without Fabric: your design system and the project's rules lead |

## With a repository that has its own rules

The project's own instructions (`CLAUDE.md`, `AGENTS.md`) and skills win. Fabric adds a risk rule only where the project says nothing. If both have a skill for the same thing, use the project's. Put a rule that must never be broken in a test or a project hook, not in a skill.

## Did it load?

- `claude plugin list` or `copilot plugin list` shows what is installed.
- In a Claude Code session, a loaded skill appears as a Skill call, for example `engineering-fabric:security`. In Copilot in VS Code it is a line such as **Read skill security**. Or ask: "Which skills did you load, and what did each change?"
- No Skill call means it was not used. The model's word that it "followed Fabric" is not evidence.
- Loaded is not the same as followed. Look for the result: the two refusals are identical, the migration has a way back, the test failed before the fix.

## Independent testing: when, and was it worth it?

It starts once by itself after large work that moves money or stock, decides access, deletes data or lets a model act; ask for it at any other time, or say "no independent review". On small changes it found nothing in our tests. Give it the rules (a document or a few sentences), not your opinion of the code. Afterwards count real defects, false ones and the time it took. Try the plain request "test this" on similar work now and then, and compare.

## Learn from it

When a rule was missed, a defect got through or Fabric was in the way, write one short note. How, and what to do with the notes: [Feedback from real work](FEEDBACK.md).
