# Extending Engineering Fabric

Add your own skills in your own plugin or repository; do not edit Engineering Fabric's files. A private extension is just another plugin: its own `.claude-plugin/plugin.json`, a `skills/` folder, and (optionally) its own marketplace.

Project rules belong in the project's own `CLAUDE.md`; they win over Fabric. If you use the optional coordinator from the specialists pack, write a **project contract card** (template: `packs/engineering-specialists/skills/engineering-workflow/references/project-contract-card.md`) in the project's own `CLAUDE.md` or docs. The skills read it for the project's test commands, data policy, git rules and preferences.

To add a skill to Engineering Fabric itself, see `CONTRIBUTING.md` and the `skill-authoring` skill (specialists pack). Run `node tools/lint-skills.mjs` before opening a pull request.
