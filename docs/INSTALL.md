# Install, update, uninstall

For version 0.3.0-rc.7, a release candidate. It is ready to try; a stable release waits for more real use ([status](STATUS.md)).

| your tool | go to |
|---|---|
| Claude Code | [Claude Code](#claude-code) |
| GitHub Copilot in VS Code | [GitHub Copilot in VS Code](#github-copilot-in-vs-code) |
| GitHub Copilot in the terminal | [GitHub Copilot CLI](#github-copilot-cli) |

OpenAI Codex is not supported; notes for those who want to try it: [Compatibility](COMPATIBILITY.md#openai-codex).

Words such as *tested* and *documented* have a fixed meaning on this page: [how to read them](COMPATIBILITY.md#how-to-read-this-page).

## Installing and enabling are two things

- **Installing** puts the plugin on your computer. You do it once per computer and tool.
- **Enabling** decides where it is active: in every project, in one repository for everybody, or in one repository only for you.

A normal installation does both, for every project of yours. Each tool has its own installation: a plugin installed in Claude Code is not thereby installed in Copilot.

| your situation | what to do |
|---|---|
| New computer | Install once. Nothing is needed per project |
| New, empty project | Nothing more. Fabric needs no file in the project |
| Existing project with its own rules and skills | Nothing more. They stay as they are and win over Fabric. Two skills with the same job: keep the project's |
| Only some projects should use it | Enable it per repository, see your tool below |
| The whole team should use it | Commit the shared setting, see your tool below. **Each person still installs once** |

## What you need

| | Windows | Linux | macOS |
|---|---|---|---|
| All tools | Git, and access to github.com | the same | the same |
| Claude Code 2.1.292 or later | 10 (1809) or later | for example Ubuntu 20.04, Debian 10 or later | 13 or later |
| GitHub Copilot in VS Code | VS Code (we tested 1.151); a Copilot plan | the same | the same |
| GitHub Copilot CLI | PowerShell; a Copilot plan | OpenSSL libraries | 14 or later |
| **Fabric was tried here** | **yes, Windows 11, all three** (the CLI as the program inside VS Code) | **Claude Code only**, Ubuntu 26.04 | **no** |

The system versions come from the makers' documentation. The skills need nothing else. A few optional scripts need Node 18, Bash or PostgreSQL: [what each skill needs](CAPABILITIES.md).

## Claude Code

### Install for all your projects

```
claude plugin install engineering-fabric --marketplace avireddymatta/engineering-fabric
```

Inside a session, or with an older version, in two steps: `/plugin marketplace add avireddymatta/engineering-fabric`, then `/plugin install engineering-fabric@engineering-fabric`.

That is all. Start a new session. There is no setup command, and installing does not touch your `CLAUDE.md`. When you later work on a screen, flow or assistant, the agent may add a page about the people who use it (`docs/crew.md`) and a few lines in the project's own `CLAUDE.md`, and says so. `/engineering-fabric:setup project` offers the same.

### Enable it for some projects only

Run these in the project's folder. All were tested.

| you want | command | written to |
|---|---|---|
| on for the team in this repository | the two commands [below](#share-it-with-a-team) | `.claude/settings.json`, commit it |
| on only for you in this repository | `claude plugin install engineering-fabric@engineering-fabric --scope local` | `.claude/settings.local.json`, do not commit |
| installed everywhere, off in this repository for you | `claude plugin disable engineering-fabric@engineering-fabric --scope local` | `.claude/settings.local.json` |
| installed everywhere, off in this repository for everybody | `claude plugin disable engineering-fabric@engineering-fabric --scope project` | `.claude/settings.json` |

The local file wins over the project's file, and the project's file wins over your personal settings. The commands with `--scope local` need the marketplace first: `claude plugin marketplace add avireddymatta/engineering-fabric`.

### Share it with a team

One person runs this in the repository and commits `.claude/settings.json`:

```
claude plugin marketplace add avireddymatta/engineering-fabric --scope project
claude plugin install engineering-fabric@engineering-fabric --scope project
```

Everybody else pulls, trusts the folder when asked, and runs the second command once per clone. Committing the file does not download the plugin for them.

### Check, update, switch off, remove

| you want | command |
|---|---|
| see it | `claude plugin list` shows the version and "enabled". Then ask in a **new** session: "What does your Engineering Fabric guidance say is the objective?" It should name quality, reliability and correctness |
| update | `claude plugin marketplace update engineering-fabric`, then `claude plugin update engineering-fabric@engineering-fabric`, then a new session. It does not update by itself unless you turn that on in the Marketplaces tab of `/plugin` |
| switch off and on | `claude plugin disable engineering-fabric@engineering-fabric`, and `enable` |
| uninstall | `claude plugin uninstall engineering-fabric@engineering-fabric`, then `claude plugin marketplace remove engineering-fabric`. For a project installation add `--scope project` to the first |
| go back to an earlier version | uninstall as above, `claude plugin marketplace add avireddymatta/engineering-fabric#v0.3.0-rc.3`, then install again. You stay on that version until you change it |

Coming from 0.1 or 0.2? They left a block in your `CLAUDE.md`. Follow [Upgrade and go back](MIGRATION.md).

### Other ways

| you want | how |
|---|---|
| only try it, without installing | `claude --plugin-dir ./core` from a clone of this repository |
| install from a folder | `claude plugin marketplace add <folder>`, then install as in the two steps. Keep the folder, Claude Code reads from it |
| a single skill | copy `core/skills/<name>` to `~/.claude/skills/` or `<project>/.claude/skills/`. You get neither the guidance nor the reviewer |

**File prompts.** Skills read their own `references/` folder, which is outside your project, so Claude Code may ask. To avoid that, add one read rule for the plugin's folder yourself; `/engineering-fabric:setup` prints the exact line. Fabric never edits your permissions.

**Conflicts.** `/engineering-fabric:setup` looks for skills with the same name, old Fabric parts and competing plugins. It changes nothing without your yes, and is not needed for a new installation.

## GitHub Copilot in VS Code

### Install in VS Code for all your projects

Open a chat with the **Copilot** agent (not "Local") and type these, one after the other:

```
/plugin marketplace add avireddymatta/engineering-fabric
/plugin install engineering-fabric@engineering-fabric
```

Then start a **new** chat. Open a folder that is a Git repository; in other folders Copilot also reads the skills of all folders above it, and they can push ours out.

> **"No plugin.json found in repository"?** You used **Install Plugin from Source**. Do not use it for Fabric. It expects the plugin at the top of the repository, but ours is in the folder `core`, and only the marketplace commands above know that. GitHub is also ending that way of installing. Nothing is broken: just run the two commands.

*Tested* in the program that VS Code uses for Copilot. We have not yet watched these two commands on the VS Code screen itself.

**VS Code keeps two lists.** Plugins installed with `/plugin` and those installed on the page **Chat: Open Customizations** are managed separately (*documented*). Manage Fabric with `/plugin`, where you installed it.

### Enable it in some repositories only

Install as above. Then use one of these files in the repository. **Copilot follows them only in a folder you trust.**

| file | who it is for |
|---|---|
| `.github/copilot/settings.json` | everybody, commit it |
| `.github/copilot/settings.local.json` | only you. Put it in `.gitignore`. It wins over the shared file |

```json
{
  "enabledPlugins": {
    "engineering-fabric@engineering-fabric": true
  }
}
```

- **Off everywhere, on here:** `/plugin disable engineering-fabric@engineering-fabric`, and `true` in the repository's file.
- **On everywhere, off here:** `false` in the repository's file.

All four combinations were *tested*. Copilot also reads `enabledPlugins` in `.claude/settings.json` (*tested*), so a repository that already shares Fabric for Claude Code needs no second file.

### Share it with a team in Copilot

Commit this as `.github/copilot/settings.json`:

```json
{
  "extraKnownMarketplaces": {
    "engineering-fabric": {
      "source": { "source": "github", "repo": "avireddymatta/engineering-fabric" }
    }
  },
  "enabledPlugins": {
    "engineering-fabric@engineering-fabric": true
  }
}
```

**Ask each person to install once** with the two commands. GitHub documents that Copilot CLI installs such plugins by itself. In our test of the program inside VS Code that did not happen; the file only switched an installed plugin on or off.

### Check, update, switch off, remove in VS Code

| you want | how |
|---|---|
| see it | `/plugin list`. Then ask in a new chat: "What does your Engineering Fabric guidance say is the objective?" It should name quality, reliability and correctness. Type `/` to see the skills |
| see whether a skill was used | a line such as **Read skill security** in the chat |
| update | `/plugin marketplace update engineering-fabric`, then `/plugin update engineering-fabric@engineering-fabric` |
| switch off and on | `/plugin disable engineering-fabric@engineering-fabric`, and `enable` |
| uninstall | `/plugin uninstall engineering-fabric@engineering-fabric`, then `/plugin marketplace remove engineering-fabric` |
| go back to an earlier version | uninstall as above, `/plugin marketplace add avireddymatta/engineering-fabric#v0.3.0-rc.3`, then install again. **Versions before 0.3.0-rc.3 have no guidance for Copilot** |

There is nothing to migrate from earlier versions: they left no files in Copilot.

## GitHub Copilot CLI

**We have not used the stand-alone command line program.** We tested the same program as it comes inside VS Code. The commands follow GitHub's documentation.

```
copilot plugin marketplace add avireddymatta/engineering-fabric
copilot plugin install engineering-fabric@engineering-fabric
```

| you want | command | state |
|---|---|---|
| see it | `copilot plugin list` | same operation tested |
| update | `copilot plugin update engineering-fabric@engineering-fabric` | same operation tested |
| switch off and on | `copilot plugin disable engineering-fabric@engineering-fabric`, and `enable` | same operation tested |
| uninstall | `copilot plugin uninstall engineering-fabric@engineering-fabric`, then `copilot plugin marketplace remove engineering-fabric` | same operation tested |
| one repository, or a team | the same files as [in VS Code](#enable-it-in-some-repositories-only) | tested as above; the automatic installation for a team is only documented |
| update by itself | `"autoUpdate": true` for the marketplace in your own `~/.copilot/settings.json` | documented |
| go back | as in VS Code, with `copilot plugin` instead of `/plugin` | same operation tested |

VS Code also finds plugins that you installed with the CLI (*documented*). Install Fabric in one of the two, not in both.

## Computers managed by an organisation

A company can restrict each of these. Fabric cannot get around it and should not. Ask your administrator.

| what the company may restrict | what you see |
|---|---|
| which marketplaces are allowed, or this plugin | the installation is refused, or the plugin stays off. The administrator has to allow `avireddymatta/engineering-fabric` |
| hooks, in Claude Code (`allowManagedHooksOnly`, `disableAllHooks`) | skills and reviewer work, **the guidance is missing**. `/engineering-fabric:setup` can put the text into a `CLAUDE.md` after your yes |
| hooks, in Copilot | the guidance should still arrive, because it does not come through a hook there (not tried) |
| plugins in VS Code (`chat.plugins.enabled`), or Copilot CLI itself | no `/plugin` commands, or no CLI |
| github.com | the download fails. An administrator can offer a copy of this repository as an internal marketplace |

An administrator can also install Fabric for everybody through managed settings: [Claude Code](https://code.claude.com/docs/en/plugins/org), [GitHub Copilot](https://docs.github.com/en/copilot/reference/enterprise-managed-settings-reference).

## Troubleshooting

| you see | cause and answer |
|---|---|
| "No plugin.json found in repository" in VS Code | "Install Plugin from Source" does not work with this repository. Use the [two commands](#install-in-vs-code-for-all-your-projects) |
| No skill is ever loaded | often right, small work needs none. On a risky change, check that the plugin is listed and enabled and that you started a new session |
| The guidance is not known | Claude Code: hooks are switched off, see above. Copilot: version older than 0.3.0-rc.3, or the chat uses the "Local" agent |
| In Copilot some skills are missing | there is limited space for all descriptions, and plugins come last: [what to do](COMPATIBILITY.md#github-copilot) |
| A repository's setting has no effect | trust the folder, then start a new session |
| The model looks for `engineering-workflow`, `testing` or `ui-engineering` | an older block is still in a `CLAUDE.md`. Run `/engineering-fabric:setup`; check the project's file too |
| "Permission denied" for a `references/` file | see "File prompts" above. The skill still works from its short text |
| Every message in one large repository starts slowly | probably a hook of another tool; Fabric has none that runs per message |
| Two skills with the same job | keep one. The project's own skill wins |
| Setup says the block is damaged or doubled | it changes nothing then. Repair the two marker lines by hand and run it again |
