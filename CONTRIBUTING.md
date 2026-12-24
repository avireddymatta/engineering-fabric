# Contributing

Thank you for helping. Engineering Fabric is small on purpose: a skill earns its place only if it changes what an agent does.

## Before you open a pull request

1. `node tools/validate-release.mjs` passes with Node 22 (lint, regression tests, document checks, provenance, privacy scan). A new, moved or removed skill also changes the README and `docs/CAPABILITIES.md`; the checks notice it.
2. `claude plugin validate .` passes.
3. For a new skill, look first whether an outside one already does the job: [sources and updates](docs/UPSTREAM.md). A new or changed skill has a `SOURCES.md`: what it is based on, at which commit, under which licence, and what you changed. "original" is a valid answer.
4. No private names, paths, credentials, customer data or real incident details. Use neutral examples.
5. Say what you checked and how. "I ran X and saw Y" beats "this should work".

## What makes a good skill

- It starts with when it applies, so it can stay out of the way when it does not.
- It is short, and its decisive rules are in `SKILL.md`: models often do not open `references/`.
- It prevents a mistake that was seen, with the case described. For each line added, try to remove one.
- It restates ideas in its own words. Do not copy text from a project unless its licence allows it and you add its licence file and a `SOURCES.md` row.
- It makes no claim it cannot support: no "guarantees", "certified", or token-saving numbers without a measurement and its limits.

## Your own skills, without changing Fabric

Put project rules in the project's own instructions and skills: they win over Fabric. For a private extension make your own plugin: its own `.claude-plugin/plugin.json`, a `skills/` folder and, if you like, its own marketplace. Do not edit the installed files of Fabric; an update replaces them.

## Licensing of contributions

By contributing you agree your work is licensed under Apache-2.0 (the project licence). Do not contribute material from a repository that has no licence, or a non-commercial or Commons Clause licence.

## Behaviour

See `CODE_OF_CONDUCT.md`. Report security problems as described in `SECURITY.md`, not in public issues.
