# Other coding agents

Engineering Fabric is built for and tested with **Claude Code**. This page says what to expect from version 0.3.0-rc.2 in OpenAI Codex, GitHub Copilot CLI and Copilot in VS Code. Checked on 24 December 2026; these tools change quickly.

**In short:** the skills travel well. The start-up guidance and the reviewer do not arrive everywhere. Nobody has yet done real work with Fabric outside Claude Code.

How we know:

- **Tried**: done on Windows with Codex CLI 0.180.0-alpha.5.1 in an empty profile, without asking a model anything.
- **Documented**: read in the tool's official documentation or source code, not tried. Everything about Copilot is of this kind.

## What works

| | Claude Code | Codex | Copilot CLI | Copilot in VS Code |
|---|---|---|---|---|
| Install from this repository | Yes, tested | Yes. Tried from a local copy | Yes, documented | Yes, documented |
| Skills are found | Yes, tested | Yes, all 14. Tried | Yes, documented | Yes, documented |
| Skills chosen by the model | Yes, tested | Weaker: by default the model sees names only, no descriptions. Tried | Yes, by description. Documented | Yes, by description. Documented |
| `setup` only when you type it | Yes | No, it is listed like the others. Tried | Yes, documented | Not checked |
| Guidance at session start | Yes, tested | After you approve the hook. May fail on Windows | **No** | **No** |
| `qa-reviewer` agent | Yes, tested | **No** | Probably; the file name is not covered by the documentation | Probably, same reason |

Codex plugins work in its command line and desktop app, not in its editor extension.

## Why the differences

- **Guidance.** Our hook prints plain text. Claude Code and Codex add that to the conversation. Copilot accepts only JSON with an `additionalContext` field and ignores the rest.
- **Windows and Codex.** The hook runs `cat`. That command exists in PowerShell and Git Bash, but not in `cmd.exe`, which Codex can use to run hooks. We confirmed that the command fails in `cmd.exe`; we did not see Codex itself run it.
- **Approval.** Codex runs a hook only after you approve it with `/hooks`, and asks again when the hook changes.
- **Reviewer.** Codex reads agents from its own TOML files, not from a plugin's `agents/` folder.

## Small changes that would close the gaps

Not made. Each would be a thin addition around the same skills and the same guidance text, not a second version.

| gap | change |
|---|---|
| Guidance in Copilot, and in Codex on Windows | one small script that prints the same guidance as JSON |
| Reviewer in Codex | one TOML file that points to the same instructions |
| `setup` in Codex | `agents/openai.yaml` in that skill, with `allow_implicit_invocation: false` |

They will be made when somebody needs them for real work, and tried in the tool before we say they work.

## If you want to try it now

| tool | commands |
|---|---|
| Codex | `codex plugin marketplace add avireddymatta/engineering-fabric`, then `codex plugin add engineering-fabric@engineering-fabric`. Approve the hook with `/hooks` |
| Copilot CLI | `copilot plugin marketplace add avireddymatta/engineering-fabric`, then `copilot plugin install engineering-fabric@engineering-fabric` |
| VS Code | command palette: "Chat: Install Plugin from Source" |

- **Guidance missing?** Copy the text of [`core/hooks/guidance.md`](../core/hooks/guidance.md) into the project's `AGENTS.md`.
- **Codex picks skills poorly?** Set `omit_skill_descriptions = false` under `[features]` in its `config.toml`, or name the skill.
- **Independent review?** Ask for a separate agent and give it the text of [`core/agents/qa-reviewer.md`](../core/agents/qa-reviewer.md).

## Your project's own files

| | Claude Code | Codex | Copilot CLI |
|---|---|---|---|
| `CLAUDE.md` | read | not read, unless set as a fallback name | read |
| `AGENTS.md` | not relied on here | read, up to 32 KiB by default | read |
| `.claude/skills` | read | **not read** | read |
| `.agents/skills` | not relied on here | read | read |

What follows from this, for a project used with several tools:

- **Keep one full instruction file.** Copilot CLI loads both, so two copies cost double and drift apart. Write the rules in `CLAUDE.md` and let `AGENTS.md` be a few lines that say to read it.
- **Do not keep two hand-made copies of your skills.** They drift too. Make one from the other with a script, or have `AGENTS.md` name the folder.
- **Use paths that start at the repository,** not at one computer's drive.
- **MCP servers** are set up separately in each tool. Fabric needs none.

## Parts with their own needs

The skills adapted from other projects are plain text and read the same everywhere. `claude-cookbooks` is about the Claude API whichever agent reads it. The CrewAI and cookbook examples need Python, their own packages and API keys if you run them. The accessibility script needs Node and downloads two npm tools. Nothing of this is needed to use the skills.

## Sources

- Codex: [plugins](https://learn.chatgpt.com/docs/plugins.md), [skills](https://learn.chatgpt.com/docs/build-skills.md), [hooks](https://learn.chatgpt.com/docs/hooks.md), [AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md.md), [agents](https://learn.chatgpt.com/docs/agent-configuration/subagents.md), [source code](https://github.com/openai/codex)
- Copilot CLI: [plugins](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-plugin-reference), [commands](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference), [hooks](https://docs.github.com/en/copilot/reference/hooks-reference), [agents](https://docs.github.com/en/copilot/reference/custom-agents-configuration)
- VS Code: [plugins](https://code.visualstudio.com/docs/agent-customization/agent-plugins.md), [skills](https://code.visualstudio.com/docs/agents/reference/agent-skills-reference.md), [hooks](https://code.visualstudio.com/docs/copilot/customization/hooks)
