# Compatibility

What works in Claude Code, GitHub Copilot and OpenAI Codex. Checked on 24 December 2026; these tools change quickly.

This page describes 0.3.0-rc.3. Earlier versions do not bring the guidance to Copilot.

**In short:** Claude Code is supported. GitHub Copilot gets the guidance, the skills and the reviewer; that is tested, and one session with a real model in VS Code went well. Longer real work with Copilot is still to come. Codex is not supported, although the plugin installs there.

## How to read this page

| word | meaning |
|---|---|
| **Used** | tested with real models: [evidence](EVIDENCE.md). For Copilot this means [one session](EVIDENCE.md#github-copilot-one-session) |
| **Tested** | the tool's own program, an empty profile and a stand-in model on the same computer. We read what the program would send. This shows that a part arrives, **not** how well a real model follows it |
| **Read in code** | found in the program's own code, not tried |
| **Documented** | the maker's documentation says so, not tried |

Tested versions, all on Windows 11: Copilot's program 1.0.125, the one inside VS Code 1.151, and Codex CLI 0.180.0-alpha.5.1. The stand-alone Copilot CLI was not installed; its column rests on that same program.

The tests for Claude Code and Copilot can be repeated without an account or cost: `node tools/check-agents.mjs`.

## What works

| | Claude Code | Copilot CLI | Copilot in VS Code | Codex |
|---|---|---|---|---|
| Install from this repository | yes, used | yes, tested | yes, tested as commands, not on screen | yes, tested |
| 14 skills found | yes, used | yes, tested | yes, tested | yes, tested |
| The model picks a fitting skill by itself | yes, used | sees all descriptions, tested | yes, used | **no**, names only by default; tested |
| `setup` only when you type it | yes, used | yes, tested | yes, read in code | **no**, listed like the others; tested |
| Guidance arrives | yes, used | yes, tested | yes, used | after you approve the hook, tested |
| `qa-reviewer` agent, when you ask | yes, used | yes, tested | yes, used |
| `qa-reviewer` starts by itself after large, risky work | yes, used once | not seen | not seen | **no**, tested |
| Update, switch off, uninstall | yes, used | yes, tested | yes, documented | not checked |

**Copilot coding agent on github.com:** GitHub documents that it takes plugins from a file in the repository, `.github/copilot/settings.json`. Which parts of a plugin it uses is not documented, and we have not tried it.

**Systems:** Claude Code was used on Windows 11 and Ubuntu, the others tested on Windows only. macOS is untested everywhere.

## GitHub Copilot

**Copilot CLI**

```
copilot plugin marketplace add avireddymatta/engineering-fabric
copilot plugin install engineering-fabric@engineering-fabric
```

To stay on one version, add its tag to the first command, for example `avireddymatta/engineering-fabric#v0.3.0-rc.3`.

**VS Code.** Type in a chat with the **Copilot** agent, one after the other, then start a new chat:

```
/plugin marketplace add avireddymatta/engineering-fabric
/plugin install engineering-fabric@engineering-fabric
```

This is the same program as Copilot CLI, and there these two steps are tested. **Do not use "Install Plugin from Source"** for this repository. Copilot then looks for `plugin.json` at the top of the repository, but the plugin is in the folder `core`, so it stops with "No plugin.json found in repository". GitHub is also phasing out that way of installing. A copy on your computer works with the same two commands: give the folder instead of `avireddymatta/engineering-fabric`.

VS Code also finds plugins that you installed with Copilot CLI.

**One text, two ways in.** Copilot ignores what our start-up hook prints, but reads rules from a plugin. So the plugin holds the same guidance as `core/hooks/guidance.md` and as `core/rules/engineering-fabric.mdc`. Each tool uses one. The second is made from the first by `tools/sync-guidance.mjs`, and `tools/check-package.mjs` fails when they differ.

To check it, ask in a new session: *"What does your Engineering Fabric guidance say comes first?"* It should name quality, reliability and correctness. If not, update Copilot, or copy the text of [`core/hooks/guidance.md`](../core/hooks/guidance.md) into the project's `AGENTS.md`.

To see whether a skill was used, look for a line such as **Read skill security** in the VS Code chat. In a new session, type `/` to list the skills or start one yourself.

Good to know:

- **Open a Git repository.** In a folder without Git, Copilot also reads the skills of every parent folder, up to your home folder (tested).
- **Many other skills can push ours out.** Copilot gives all skill descriptions together 15,000 characters and drops the rest, plugins last (tested). Ours need about 4,600. VS Code allows 30,000 (read in code). If skills are missing, remove personal ones you do not use, or raise the limit: the variable `SKILL_CHAR_BUDGET` for the CLI (tested), the setting `chat.copilot.skillCharBudget` in VS Code (read in code).
- **A skill of the same name in your project replaces ours.** If both `.agents/skills` and `.claude/skills` hold one, Copilot takes the one in `.agents/skills`. Watch for old copies there.
- **Copilot CLI does not update Fabric by itself.** Use `copilot plugin update engineering-fabric@engineering-fabric`.
- **The reviewer does not get the guidance,** only its own instructions. That is on purpose and the same in Claude Code: it should judge the work by the request and the rules, and the guidance is written for the agent that builds.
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
