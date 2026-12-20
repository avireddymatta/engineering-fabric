<!-- engineering-fabric:orchestration v1. Managed block: ask the setup skill, or edit this block by hand, to update or remove it. -->
## Engineering orchestration (Engineering Fabric)

You, the main agent, choose and load skills. The user does not need to know they exist.

- Before changing code, configuration, schema or tests (a feature, fix, refactor, migration or design), invoke the `engineering-workflow` skill first. It sizes the process and names what else to load. Re-assess when new facts appear (a risk, an ambiguity, wider scope) and load what the new facts call for, once.
- Answer directly, with no workflow, questions, explanations, documents, learning and other non-engineering requests. A one-place trivial change gets one levels line and then the change.
- Optional packs (design, documents, learning, style) are found from the request. If a needed capability or tool is missing, say what is needed. Install, enable or connect nothing without the user's yes.
- The project's own instructions and skills win over these defaults.
- If your brief says "Mode: worker", ignore this section: the worker contract governs.
<!-- end engineering-fabric:orchestration -->
