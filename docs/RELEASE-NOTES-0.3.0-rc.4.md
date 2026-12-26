# Engineering Fabric 0.3.0-rc.4

The first corrections that come from daily work on two real applications. Small on purpose: four texts changed, no new skill, the same guidance.

## What changed since 0.3.0-rc.3

- **`qa-reviewer`** uses a screen like a person before it tests the rules: it finishes a real job and in the middle reloads, goes Back, opens a second tab, lets somebody else act first and lets the second of two steps fail. It also reports missing steps, and names for each defect the two nearest cases a narrow repair would miss.
- **`business-rules-and-transactions`**: when an act has two steps and the second can fail, such as make then send, the half-done state is stored and shown everywhere, also after a reload.
- **`observability-and-instrumentation`**: an alert is now tested until its end. It must stay on through retries and through giving up, and clear only when something succeeds. The text is shorter; the tracing sample moved to the checklist.
- **`accessibility-engineering`**: after each action, check where the keyboard focus is, above all when the pressed button or its row disappears. Arrow keys are expected inside menus and tabs, no longer in every list.

## What was checked

On 26 December 2026, with Sonnet 5.6 in Claude Code on Windows 11. Old text against new text on small invented tasks, two runs per side unless noted. **This is a very small sample, made and judged by the author's side.**

| change | old text | new text |
|---|---|---|
| Make then send, the sending fails | the page never said "sent" wrongly (2 of 2), but after a restart the failed attempt was forgotten (2 of 2) | the row says "not sent" after a restart too (2 of 2) |
| Alarm on a queue with retries | correct until something succeeded (2 of 2) | the same (2 of 2) |
| Reviewer on a page with four planted faults and one odd but documented behaviour, four runs with the old text, two with the new | all four found, the documented one not reported as a defect (4 of 4) | the same (2 of 2); besides, neighbouring cases for each repair (2 of 2) |
| Keyboard focus | not compared | not compared |

- A longer draft of the reviewer ran four times first. The old text found the planted faults just as well, so the draft was cut to its core, and that published wording was run twice.
- The alarm runs used a draft with one more rule. The rule made no difference and was left out.
- Three other proposed rules made no difference in the same kind of test and were not added.

## Upgrade

Claude Code: the normal [update](INSTALL.md#check-update-switch-off-remove). From 0.1 or 0.2: [upgrade steps](MIGRATION.md). To go back, pin `#v0.3.0-rc.3`.

## Known limits

- No gain in finished software is shown. The faults behind these changes were found in real work; that the new texts prevent them there is a hope.
- The planted faults were easy: both texts found them all, so the test says little about hard ones.
- The limits of [0.3.0-rc.3](RELEASE-NOTES-0.3.0-rc.3.md#known-limits) still apply.
