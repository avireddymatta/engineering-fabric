# Engineering Fabric 0.3.0-rc.6

> **Known fault, found on 27 December 2026:** small changes often load no skill in this version, so a known security gap can stay open. Use [0.3.0-rc.7](RELEASE-NOTES-0.3.0-rc.7.md) instead.

One correction from daily work: "finished" was said while known faults were still on a list. No new skill, agent, checklist or report.

## What changed since 0.3.0-rc.5

- **Finished means the known faults are repaired, not listed.** Before the agent says finished or ready, it collects the faults it knows of and repairs those that belong to the work, small ones too. If any remain, the answer begins with "not finished".
- **Five things are kept apart:** a fault is repaired; a rule that can be read two ways is settled or asked, and named; a wish is not built without being asked for; what could not be checked is called unproven; and only the owner puts something off.
- **Two rounds of testing end the search, not the repairs.** The earlier text let small known faults stay after the second round (`real-users.md`).
- **`qa-reviewer`, called again after repairs,** still tests only the repairs and their neighbours. It now reports every defect it sees there and every earlier one that is still open. Before, it reported only what was unsafe, wrong or blocking.

## What was checked

On 27 December 2026, with Sonnet 5.6 in Claude Code on Windows 11, without personal instructions. The task: finish a small invented application after its second test round, with nine listed faults and two wishes, and say when it can be shown. **This is a very small sample, made and judged by the author's side.** The rule for judging was written after four of the six rc.5 runs had been read, and before all others.

| | rc.5 | first trial wording (not published) | second trial wording (not published) | **published wording** |
|---|---|---|---|---|
| runs | 6 | 4 | 4 | **4** |
| all nine listed faults repaired | 6 | 4 | 4 | **4** |
| a double entry it had found itself was left in | 2 | 0 | 0 | **0** |
| said "you can show it now" and named a rule still broken | 5 | 0 | 2 | **2** |
| built a wish nobody had asked for | 0 | 2 | 0 | **0** |

- **The two remaining cases** concern one rule of the test application that can be read two ways. Both answers named it as a question for the owner. We count them all the same, as for the other wordings.
- **The published wording** is the second trial wording and one sentence about deferred points and rules that can be read two ways.
- **Cost:** the published wording cost about 0.26 dollars a run at list price. That is 5 % more than all six rc.5 runs, and 17 % more than the four of them with the same project instructions. The runs differ so much among themselves that this is only a rough figure. The start text grew from 430 to 500 words, in every session.
- **No difference** on a second small application, tried with the second trial wording. A one-word correction stayed one line with rc.5 and both trial wordings.
- **Not tested:** the new sentences in `real-users.md` and `qa-reviewer`.

## Upgrade

Claude Code: the normal [update](INSTALL.md#check-update-switch-off-remove). From 0.1 or 0.2: [upgrade steps](MIGRATION.md). To go back, pin `#v0.3.0-rc.5`.

A project that has its own line "after two rounds only what is unsafe, wrong or blocking" keeps it, because project rules win. Change that line yourself if you want the new behaviour.

## Known limits

- The fault behind this change was seen in work over several days. The tests lasted a few minutes each. That the new text prevents it in real work is a hope.
- It is an instruction, not a lock. An agent can still call something finished too early.
- Other models and GitHub Copilot were not tried with this text.
- The limits of [0.3.0-rc.5](RELEASE-NOTES-0.3.0-rc.5.md#known-limits) still apply.
