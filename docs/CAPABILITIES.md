# Capabilities: everything that is installed

One plugin, 6 skills, 1 agent, no hooks. `tools/tests/inventory.test.mjs` fails when this page and the source disagree.

| plugin | folder | skills | found from the request | only by name |
|---|---|---|---|---|
| `engineering-fabric` | `core` | 6 | 5 | 1 |

**Found from the request** means the model sees a one-line description and decides. **Only by name** means you type `/engineering-fabric:<skill>`. Evidence words: *measured* (a comparison of 0.2 with plain Claude showed a gain), *no gain shown*, *not isolated* (never tested on its own). Details: [EVIDENCE.md](EVIDENCE.md).

| skill | loads when | say, for example | limits | evidence |
|---|---|---|---|---|
| `security` | the change decides who may see or do something, or looks up somebody's record | "Let area managers see orders of their depots" | rules, not a scan or certification | measured |
| `money-and-state` | money, stock, hours, approvals, status, repeated requests | "Add partial refunds" | | measured for refusals; the rest not isolated |
| `database-change` | schema, migration, constraint, stored data rewritten | "Make the email unique" | needs a throwaway database to prove a migration | measured on one task |
| `intelligence-native-engineering` | a metric or forecast, or a model that reads or acts on application data | "Add an assistant that answers stock questions" | live answers need your own API key and test questions | measured for AI features; metrics no gain shown |
| `discover-requirements` | an unfamiliar business area, or a decision only the owner can take | "We need hot work permits" | asks; does not know your company's rules | likely, few runs |
| `setup` (by name) | `/engineering-fabric:setup` | after installing or upgrading | changes `CLAUDE.md` only after a yes | not applicable |

**Agent `qa-reviewer`:** starts only when you ask for an independent test or review. It holds its whole method: what must be true first, then good, bad, breaking, boundary and people cases, free exploration where something cracks, and only defects it can show. It has file, shell and skill tools and cannot start agents. "Change no project file" is an instruction, not a lock. In 0.2 it found real faults on two large builds; no gain shown on small ones. Its 0.3 text has not been tried on a real build.

**Scripts** (Node 18 or later, run only when asked): `intelligence-native-engineering/scripts` has a metric definition check and a forecast backtest; `setup/scripts` has the report and the block installer; `database-change/scripts` has SQL examples and health queries.

**Not installed:** the probes in `tools/probes` ([what they do](../tools/probes/README.md)).

What earlier versions had, why it went and how to get it back: [MIGRATION.md](MIGRATION.md#what-was-removed-in-03-and-how-to-get-it-back).
