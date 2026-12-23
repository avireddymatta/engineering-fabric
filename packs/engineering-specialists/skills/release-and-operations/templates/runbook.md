# Runbook: ______ (alert or failure name)

Owner: ______  Last reviewed: ______  Last walked by someone other than the author: ______

## What it means
One or two sentences: what users experience and what usually causes it.

## Confirm
1. Check ______ (dashboard, query or command). Healthy looks like ______; this failure looks like ______.
2. Check what changed recently: deploys, flags, configuration, traffic.

## First safe action
The action that reduces harm without losing data, who may take it, and how to confirm it worked:
- Action: ______
- Authority needed: ______
- Confirm: ______

## Diagnose
| symptom | likely cause | check | fix (who may run it) |
|---|---|---|---|
| | | | |

## Escalate
When: ______. To: ______. Include: the incident log, the versions running, what was tried.

## Do not
Actions that look helpful but make it worse (for example: restarting instances that are still processing, deleting a queue, clearing a cache that protects the database).
