# Compatibility

What works in Claude Code, GitHub Copilot and OpenAI Codex with version 0.3.0-rc.2. Checked on 24 December 2026; these tools change quickly.

**In short:** Claude Code is supported. GitHub Copilot gets the skills and the reviewer, but the guidance needs one manual step. Codex is not supported, although the plugin installs there. Real work has been done with Claude Code only.

## How to read this page

| word | meaning |
|---|---|
| **Used** | tested with real models: [evidence](EVIDENCE.md) |
| **Tested** | the tool's own program, an empty profile and a stand-in model on the same computer. We read what the program would send. This shows that a part arrives, **not** how well a real model follows it |
| **Read in code** | found in the program's own code, not tried |
| **Documented** | the maker's documentation says so, not tried |

Tested versions, all on Windows 11: Copilot's program 1.0.125, the one inside VS Code 1.151, and Codex CLI 0.180.0-alpha.5.1. The stand-alone Copilot CLI was not installed; its column rests on that same program.

## What works

| | Claude Code | Copilot CLI | Copilot in VS Code | Codex |
|---|---|---|---|---|
| Install from this repository | yes, used | yes, tested | yes, documented | yes, tested |
| 14 skills found | yes, used | yes, tested | yes, read in code | yes, tested |
| The model sees each skill's description | yes, used | yes, tested | yes, read in code | **no**, names only by default; tested |
| `setup` only when you type it | yes, used | yes, tested | yes, read in code | **no**, listed like the others; tested |
| Guidance at session start | yes, used | **no**, tested | **no**, read in code | after you approve the hook, tested |
| `qa-reviewer` agent | yes, used | yes, tested | yes, read in code | **no**, tested |
| Update, switch off, uninstall | yes, used | yes, tested | yes, documented | not checked |

**Copilot coding agent on github.com:** GitHub documents that it takes plugins from a file in the repository, `.github/copilot/settings.json`. Which parts of a plugin it uses is not documented, and we have not tried it.

**Systems:** Claude Code was used on Windows 11 and Ubuntu, the others tested on Windows only. macOS is untested everywhere.

## GitHub Copilot

**Copilot CLI**

```
copilot plugin marketplace add avireddymatta/engineering-fabric
copilot plugin install engineering-fabric@engineering-fabric
```

To stay on one version, add the tag to the first command: `avireddymatta/engineering-fabric#v0.3.0-rc.2`.

**VS Code:** command palette, **Chat: Install Plugin from Source**. VS Code also finds plugins that you installed with Copilot CLI.

**Then add the guidance by hand.** Copilot ignores the plain text that our start-up hook prints. Copy the text of [`core/hooks/guidance.md`](../core/hooks/guidance.md) into the project's `AGENTS.md`, and copy it again after an update.

Good to know:

- **A skill of the same name in your project replaces ours.** If both `.agents/skills` and `.claude/skills` hold one, Copilot takes the one in `.agents/skills`. Watch for old copies there.
- **Copilot CLI does not update Fabric by itself.** Use `copilot plugin update engineering-fabric@engineering-fabric`.
- **`setup` is for Claude Code.** It looks only at Claude Code's files.
- **A company can restrict plugins and hooks** for its members through managed settings.

## OpenAI Codex

Not supported, and no work on it is planned at present. If you want to try it:

```
codex plugin marketplace add avireddymatta/engineering-fabric
codex plugin add engineering-fabric@engineering-fabric
```

- Approve the start-up hook with `/hooks`. Codex asks again when the hook changes.
- The model has only names to choose skills from. Set `omit_skill_descriptions = false` under `[features]` in Codex's `config.toml`, or name the skill.
- For an independent review, start a separate agent and give it the text of [`core/agents/qa-reviewer.md`](../core/agents/qa-reviewer.md).

Codex plugins work in its command line and desktop app, not in its editor extension (documented).

## Your project's own files

| | Claude Code | GitHub Copilot | Codex |
|---|---|---|---|
| `CLAUDE.md` | read | read | not read, unless set as a fallback name |
| `AGENTS.md` | not relied on here | read | read, up to 32 KiB by default |
| `.claude/skills` | read | read | **not read** |
| `.agents/skills` | not relied on here | read, and wins over `.claude/skills` | read |

For a project used with several tools:

- **Keep one full instruction file.** Copilot loads both, so two copies cost double and drift apart. Write the rules in `CLAUDE.md` and let `AGENTS.md` be a few lines that say to read it.
- **Keep one copy of your skills.** If a tool needs a second folder, make it from the first with a script.
- **Use paths that start at the repository,** not at one computer's drive.
- **MCP servers** are set up separately in each tool. Fabric needs none.

## Parts with their own needs

The skills adapted from other projects are plain text and read the same everywhere. `claude-cookbooks` is about the Claude API, whichever agent reads it. The CrewAI and cookbook examples need Python, their own packages and API keys if you run them. The accessibility script needs Bash and Node and downloads two npm tools. Nothing of this is needed to use the skills.

## Sources

- Copilot: [plugins](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-plugin-reference), [commands](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference), [hooks](https://docs.github.com/en/copilot/reference/hooks-reference), [agents](https://docs.github.com/en/copilot/reference/custom-agents-configuration), [coding agent settings](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/configuring-agent-settings), [managed settings](https://docs.github.com/en/copilot/reference/enterprise-managed-settings-reference)
- VS Code: [plugins](https://code.visualstudio.com/docs/agent-customization/agent-plugins), [plugin reference](https://code.visualstudio.com/docs/agents/reference/agent-plugin-reference), [hooks](https://code.visualstudio.com/docs/agent-customization/hooks)
- Codex: [plugins](https://learn.chatgpt.com/docs/plugins.md), [skills](https://learn.chatgpt.com/docs/build-skills.md), [hooks](https://learn.chatgpt.com/docs/hooks.md), [AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md.md), [agents](https://learn.chatgpt.com/docs/agent-configuration/subagents.md)
