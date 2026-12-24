# Security

Engineering Fabric ships text, a few small scripts and one hook. At session start the hook prints a text file from the plugin, `hooks/guidance.md`, so that the agent reads it. It runs no other code, calls no model and uses no network; `tools/check-package.mjs` fails if that changes. GitHub Copilot runs the same hook but ignores what it prints; it reads the same text from `rules/engineering-fabric.mdc`. Treat it like any code you let run in your editor.

## What it can do

- The skills are text; the scripts run only when you or the model starts them, under the normal permissions of your coding agent.
- The probes in `tools/probes` are not installed. They refuse hosts other than your own machine unless you name one.
- One script, `accessibility-engineering/scripts/audit-a11y.sh`, downloads two pinned npm tools when started. The skill tells the agent to ask you first; if your permissions allow `npx` without asking, nothing else stops it.
- The `setup` skill's scripts edit a `CLAUDE.md` only when you pass `--apply`, and write a backup beside it. They never edit your permission settings.

## What it is not

Skills are instructions: a model can miss or ignore them. Use your coding agent's permissions, project hooks and tests for anything that must never happen.

## Reporting a vulnerability

Use GitHub's **private vulnerability reporting**: the "Report a vulnerability" button under this repository's Security tab. Please do not open a public issue with exploit details. We aim to acknowledge within a week.

## Supported versions

Only the latest release.
