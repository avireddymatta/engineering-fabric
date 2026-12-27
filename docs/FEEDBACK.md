# Feedback from real work

For anyone who uses Fabric on real projects. A light habit, entirely optional. No hook, no telemetry, no background process: nothing happens unless you paste the prompt.

```mermaid
flowchart TD
    A[Real work on an application] --> B[A fault or an obstacle]
    B --> C[Find the cause]
    C --> D{{Could it happen<br>in any project?}}
    D -->|no| E[Improve the project:<br>its rules, tests or skills]
    D -->|yes| F[Improve Fabric:<br>one small change]
    E --> G[Check that it helps]
    F --> G
    G --> A
```

You decide at every step. Nothing is sent anywhere, and no business information moves between repositories.

## When

After a task that taught you something: a rule that was missed, a defect that got through, a skill that helped or got in the way. Skip it when there is nothing to say. An ordinary good day needs no note.

## The prompt

Paste it at the end of a session. Replace the folder with a private one of your own, outside any repository.

```
Write a short Fabric feedback note about this session, from what you already know. Do not run tests, start agents or read more files for it.

Include only what really happened, one line each, and leave out empty headings:
- requirement or business rule: found in time / overlooked
- defect: prevented / found before release / escaped
- skill or reviewer: helped / did not start when it should have / started without need (name it)
- instructions that conflicted or were unnecessary (name the file)
- wrong assumption, and who noticed it
- too many questions, too slow or too many tokens
- a better outside tool or method you came across

For each line add the evidence in a few words, and one of: serious / recurring / minor / positive.
Say whether it belongs to this project only or could matter to any project.
No customer names, personal data, secrets, code or business figures: describe the kind of thing, not the thing.

Save it as <private folder>/YYYY-MM-DD-<project code>-<topic>.md, at most 20 lines. If there is nothing worth noting, write nothing and say so.
```

Shorter, when one thing went wrong: *"Add a Fabric feedback note to `<private folder>`: `security` did not start for the export change. Serious."*

The agent judges its own work here. Your own view matters more: correct the note, above all where a defect escaped.

## Where it is kept

In one private folder on your computer, one small file per note, so several sessions cannot overwrite each other. Not in the application's repository, and not in this public one. On a second computer keep a folder there and copy the notes over when you review.

Give projects a short code if their names are confidential.

## How it is reviewed

When about ten notes have gathered, or before a release, ask your agent:

```
Read the notes in <private folder>. Group them by cause and count how often each occurs and in how many projects. Separate what belongs to one project from what is general. Suggest at most three changes, removals included, with the notes that support each. Change nothing.
```

| what the notes show | what to do |
|---|---|
| a **serious** defect: data loss, someone sees what they may not, wrong money or stock, a safety risk, Fabric breaking a session | look into it now; one case is enough |
| the same minor thing in three notes or more | consider a change |
| a single minor remark | keep the note, do nothing |
| a pattern of one application | put it into that project's own skill or `CLAUDE.md` |
| a pattern in two or more unrelated projects | a candidate for Fabric |
| an outside tool that is clearly better | follow [when to adopt something](UPSTREAM.md#when-to-adopt-something-from-outside) |
| a part that never helps | a candidate for removal |
| a skill was loaded and the defect still got through | make its rule shorter and more concrete |
| the skill was not loaded | correct its description, or the place of the rule |

Three and two are rules of thumb, not measurements. For each line added, try to remove one.

## Telling others

A public issue may contain the general lesson only. Write it fresh, without names, code or figures from the application.
