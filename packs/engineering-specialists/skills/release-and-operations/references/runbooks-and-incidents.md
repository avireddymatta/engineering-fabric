# Runbooks and incidents

## Runbooks

A runbook is for a tired person at night who did not build the system. Template: `../templates/runbook.md`. Rules:

- One runbook per alert or per known failure, linked from the alert.
- Commands are exact and copy-ready, with the environment named; each destructive or shared-environment step marks who may run it.
- Every step says how to confirm it worked.
- Tested: someone other than the author walks it once on a non-production environment.
- Dated, with an owner; reviewed when the system changes.

## During an incident

1. **Declare it** when users are affected or likely to be; name one incident lead.
2. **Mitigate before diagnosing**: roll back the last deploy, turn off the last flag, fail over, shed load. Each of these is a shared-environment action and needs the incident lead's or the user's authority as the runbook defines.
3. **Keep a timestamped log**: what was seen, what was done, by whom. It becomes the review timeline.
4. **Communicate** on a fixed cadence to the people affected, with what is known, what is being done and when the next update comes. Facts only.
5. **Preserve evidence**: logs, metrics snapshots, the exact versions running. Do not restart or clean up what you may need to examine, unless mitigation requires it.
6. **Declare resolved** when the symptom is gone and stays gone for an agreed period.

Severity levels, paging and communication channels are the user's policy; the runbook template has places for them.

## Agents in an incident

An agent may read logs, metrics and code, form and test hypotheses on non-production copies, and draft mitigations and communications. Every action on a shared environment, including restarts, rollbacks, flag changes and data fixes, waits for a human with authority to approve that specific action.

## After an incident

A blameless review within a few days:

- Timeline from first signal to resolution.
- Impact: who, how many, for how long, data affected.
- Cause: the technical chain, and the conditions that allowed it.
- Detection: how it was found, and why not sooner.
- What went well, what was hard.
- Actions, each with an owner and a date, preferring ones that make the failure impossible or loudly detected over ones that ask people to be careful.

The review asks how the system allowed the error, not who made it.
