# Engineering Fabric 0.3.0-rc.5

> **Known fault, found on 27 December 2026:** small changes often load no skill in this version, so a known security gap can stay open. Use [0.3.0-rc.7](RELEASE-NOTES-0.3.0-rc.7.md) instead.

Corrections from thirteen notes of daily work on two real applications. No new skill, and the text at the start of a session is a little shorter than before.

## What changed since 0.3.0-rc.4

- **It decides more and asks less.** For an open point the agent follows a real person through each answer, chooses, and tells you. It asks only what cannot be undone and only you know.
- **It knows who uses the project.** Before work on a screen, flow or assistant, the agent writes one page about the people who use it (`docs/crew.md`) and adds a line to the project's instructions. What a project already has stays and wins. This works in new and existing repositories; you can also start it with `/engineering-fabric:setup project`.
- **It offers to let agents play these people,** once and with the cost, when a new screen is ready to try: careful, careless and hostile, from beginner to expert. Two rounds, then only what is unsafe, wrong or blocking. Not after a small fix.
- **Skills corrected where real faults got through:** secrets in logs (`security`), a setup step that undoes people's changes (`database-change`), test questions for an assistant (`ai-and-analytics`), an error code that signs people out (`api-and-interface-design`), a service that runs as another user (`observability-and-instrumentation`), an answer lost on the way (`qa-reviewer`).
- **Wishes that do not arrive.** `setup` shows when the project's memory index is cut, too long or has dead links.

## What was checked

On 27 December 2026, with Sonnet 5.6 in Claude Code on Windows 11, without personal instructions. Old text against new text on small invented tasks, two runs per side. **This is a very small sample, made and judged by the author's side.**

| change | old text | new text |
|---|---|---|
| Secrets in a log, with the skill named in the request | reset link still in the log 2 of 2, passwords and headers 1 of 2 | none left, 2 of 2 |
| The same without naming the skill | the skill started in 1 of 2 | 1 of 4, over two wordings: **the trigger is not better** |
| Seed that runs again | a right that was taken away came back 2 of 2; a person's settings overwritten 1 of 2 | neither, 2 of 2; the skill started by itself 2 of 2 (old 0 of 2). Older rights that had been removed still came back in 1 of 2 |
| New tool for an assistant | question list left in the project 1 of 2; none with an open record or a false premise | 2 of 2, with both |
| Reviewer: a save whose answer is lost | not found, 2 of 2 | found, 2 of 2 |
| Finishing cancellations, with open points | left open what happens when the venue itself cancels, 2 of 2 | decided it, 2 of 2 |
| Finishing a screen in an existing project | people as testers offered 0 of 2; no crew file | offered 2 of 2; **crew file in 1 of 2** |
| New project | no crew file (one run) | crew file and offer, 2 of 2. Both runs also started the reviewer twice and took about twice as long |
| One wrong word on a button | nothing extra (one run) | nothing extra, 5 of 5 |

- An earlier wording of the new text never made the crew file in the existing project (0 of 2) and was changed. The new-project runs used that earlier wording; they were not repeated. The reviewer ran with three more sentences, which were then removed because the old text found the same faults without them.
- Three proposed rules made no difference and were left out: replacing a mechanism that was repaired before, tests that cannot fail, and following one fact through every page.
- Not compared: the meaning of 401, the service that runs as another user, the table of roles, the second look at repairs, the CrewAI sentence, and the removed parts of `observability-and-instrumentation`.
- The two reports of `setup` have regression tests.

## Upgrade

Claude Code: the normal [update](INSTALL.md#check-update-switch-off-remove). From 0.1 or 0.2: [upgrade steps](MIGRATION.md). To go back, pin `#v0.3.0-rc.4`.

## Known limits

- In an existing repository the crew file is not made reliably by itself. Once its line stands in the project's instructions, every session reads it.
- The people are characters written by an agent. They do not replace trying the software with real users.
- No gain in finished software is shown. The faults behind these changes were found in real work; that the new texts prevent them there is a hope.
- The limits of [0.3.0-rc.4](RELEASE-NOTES-0.3.0-rc.4.md#known-limits) still apply.
