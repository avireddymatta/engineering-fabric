# Security

Engineering Fabric ships text, small scripts and, in the optional specialists pack, two hooks that run on your machine. Treat it like any code you let run in your editor.

## What it can do

- The pre-edit gate (off unless `FABRIC_GATE=on`) and the worker guard read the hook input (the gate also the session transcript) and may deny a tool call. They make no network calls and start no processes. They write only a small state file (and an optional log you request) in the system temp folder.
- The core plugin has no hooks. Its skills are text; its scripts run only when you or the model starts them, under your normal Claude Code permissions. The test probes refuse hosts other than your own machine unless you name one.
- The `setup` skill's scripts edit a `CLAUDE.md` only when you pass `--apply`, and write a backup beside it. They never edit your permission settings.
- Some design-pack scripts download an engine or call external services **only after you approve** (the skill says so). Read `packs/design-studio` before enabling it.

## What it is not

Skills are instructions: a model can miss or ignore them. Use Claude Code permissions, project hooks and tests for anything that must never happen.

The worker guard is a tripwire. It is not a sandbox and does not contain a determined agent.

## Reporting a vulnerability

Use GitHub's **private vulnerability reporting**: the "Report a vulnerability" button under this repository's Security tab. Please do not open a public issue with exploit details. We aim to acknowledge within a week.

Repository setting required before the first public release: enable "Private vulnerability reporting" under Settings, Code security.

## Supported versions

Only the latest release.
