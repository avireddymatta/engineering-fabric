# engineering-fabric-specialists

Part of [Engineering Fabric](../../README.md). Optional. Install: `/plugin install engineering-fabric-specialists@engineering-fabric`. Each skill has a `SOURCES.md` with origins and licences.

## What this pack contains and runs

- **14 skills found from the request:** longer guides for APIs, exploring code, delegation, decisions, finishing work, performance, design of modules, releases, research, review, debugging, skill writing, planning, and the worker contract.
- **4 skills that run only when you name them:** the version 0.1 coordinator (`engineering-workflow`), `implement-change`, `question-policy`, `verify-and-report`.
- **One agent**, `worker`, for delegated work with a written brief.
- **Two hooks**, active only while the pack is enabled: the worker guard (on; `FABRIC_WORKER_GUARD=off` turns it off) and the pre-edit gate (off; `FABRIC_GATE=on` turns it on).

In testing these guides did not improve results over the plain model, and enabling the pack adds 14 descriptions to every session. Enable it for a job that needs it. Full list: [docs/CAPABILITIES.md](../../docs/CAPABILITIES.md).
