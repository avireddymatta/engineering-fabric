# Extending Engineering Fabric

Add your own skills in your own plugin or repository; do not edit Engineering Fabric's files. A private extension is just another plugin: its own `.claude-plugin/plugin.json`, a `skills/` folder, and (optionally) its own marketplace.

Project rules belong in the project's own `CLAUDE.md`; they win over Fabric.

To add a skill to Engineering Fabric itself, see `CONTRIBUTING.md`. Look first whether an outside skill already does the job: [UPSTREAM.md](UPSTREAM.md). Run `node tools/lint-skills.mjs` before opening a pull request.
