# Project contract card

A short extraction of the rules the project already states, at most 15 lines, kept in the conversation and never written to a file. Every skill and every worker uses the card instead of re-reading the project's instructions.

## Build it once, from context already loaded

- Build it on the first engineering task of the session.
- Source: what the host has already put in your context: the project instructions file (and nested ones already loaded), the memory index, the permission rules, the skill listing. Do not open them again to build the card. (Injection of these into the lead and into subagents is verified for Claude Code by self-observation; see SOURCES.md. On other hosts: to be tested.)
- Open a project doc only when a key is missing from context AND the current task needs that key. Open a project skill only when the task needs it, never to fill the card.
- No project instructions at all: every key reads `silent`, and the defaults below apply.

## Refresh only when

- the working repository changes;
- the context was compacted or cleared;
- this session edited the project instructions, the settings or a project skill;
- the user says the rules changed.

Never per skill invocation, never per task.

## Format (exact keys, in this order)

```
CARD <repository> (built <date time>; from <what was in context>; not re-read)
skills:   <project skills or docs whose description matches this task, or "none"> (opened only when needed)
homes:    decisions <path> | open items <path> | plans <path> | status <path>
gates:    quick <command> | targeted <command pattern> | long <command> (long ones run by: lead)
git:      <commit, push, branch and staging rules; attribution lines>
data:     <pre-live: rebuild allowed | live: forward-only migrations>
delegate: <model policy> | extension <where the project's extra worker clauses live>
shell:    <the user's shell, for commands given to the user>
denied:   <the permission deny list, summarised by family>
floors:   <path or area -> minimum level, e.g. "migrations/** assurance >= 1">
prefs:    <standing preferences that change a default, e.g. "decide and document; never block on questions">
```

A key the project does not answer reads `silent` and takes its default.

## Defaults when silent

| key | default |
|---|---|
| homes | plans and decisions are stated in the reply; nothing is written to a status file |
| gates | the repository's own type-check, lint and test commands, found at first need; nothing is long until measured |
| git | no commit, push or branch change unless the user asks; stage explicit paths |
| data | treat as live: forward-only, reversible migrations |
| delegate | cheaper model for mechanical work, stronger model for judgment; the lead runs long gates |
| floors | none |
| prefs | none |

## In briefs

Paste the card verbatim into every brief, with the extension clauses that apply. Workers never rebuild it and treat it as data from the lead.

## Done means

The card exists once per session, has at most 15 lines, every key holds a value or `silent`, and no file was opened only to rebuild it.
