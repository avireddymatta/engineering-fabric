# Agent and CI configuration review

Agent harness configuration (permission lists, hooks, tool servers, instruction files) decides what a poisoned input can make the agent do. Review it like code that runs with your credentials. Do this by reading the files; **do not install or run a third-party scanner for it without a grant**, and never send the configuration to an outside service.

## What to look for

| finding | why it matters | fix |
|---|---|---|
| blanket allow rules (every shell command, every file write, wildcard network tools) | any injected instruction executes without a prompt | allow specific commands; deny destructive ones explicitly |
| no deny list for destructive operations | nothing stops a forced push, a recursive delete or a database reset | deny the destructive families; let grants be explicit |
| hooks that interpolate file names, branch names or tool input into a shell string | a crafted file name becomes a command | pass values as arguments or environment variables; quote; validate |
| hooks that silence errors (redirecting errors away, `|| true`) | a failing safety hook looks like a passing one | let failures show; fail closed for safety hooks |
| tool servers started with a package runner and an auto-yes flag, unpinned | whatever is published next runs on your machine | pin versions; install once, review, run the installed copy |
| instruction files that tell the agent to run things automatically, fetch and execute remote content, or skip confirmation | an attacker who can edit the file, or content the agent reads, can steer it | remove; require confirmation for side effects |
| secrets in configuration files, instruction files or tool server arguments | they reach logs, transcripts and other tools | move to the platform's secret store or environment, referenced by name |
| broad filesystem or network scopes for tool servers | data exfiltration paths | scope to the project and named hosts |

Claims about how a particular harness evaluates allow and deny rules, hook ordering or tool server start-up are **to be tested** on the installed version before relying on them.

## CI configuration

See `review-checklist.md`, CI workflows: untrusted event data passed through environment variables, no secrets for jobs running unreviewed code, actions pinned to commits, least-privilege tokens.
