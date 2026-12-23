# Security

Engineering Fabric ships text and a few small scripts. It has no hooks. Treat it like any code you let run in your editor.

## What it can do

- The skills are text; the scripts run only when you or the model starts them, under your normal Claude Code permissions.
- The probes in `tools/probes` are not installed. They refuse hosts other than your own machine unless you name one.
- The `setup` skill's scripts edit a `CLAUDE.md` only when you pass `--apply`, and write a backup beside it. They never edit your permission settings.

## What it is not

Skills are instructions: a model can miss or ignore them. Use Claude Code permissions, project hooks and tests for anything that must never happen.

## Reporting a vulnerability

Use GitHub's **private vulnerability reporting**: the "Report a vulnerability" button under this repository's Security tab. Please do not open a public issue with exploit details. We aim to acknowledge within a week.

Repository setting required before the first public release: enable "Private vulnerability reporting" under Settings, Code security.

## Supported versions

Only the latest release.
