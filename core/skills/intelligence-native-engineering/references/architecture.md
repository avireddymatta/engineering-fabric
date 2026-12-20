# Architecture: capabilities that people, workflows and agents share

Build business capabilities once, as validated operations, and let every caller use them: screens, jobs, integrations, and AI agents. The caller changes; the checks do not.

## Rules

- **One operation, one set of checks.** Authorization, tenant scope, validation, state transitions, transactions, idempotency and audit live in the operation, not in the UI and not in the AI layer. An agent calls the same operation a user's request would.
- **Separate proposing from executing.** Analysis, prediction and recommendation produce a *proposal* (data). A deterministic operation executes, under the identity and authority of a named principal. A proposal never becomes a transaction by being produced.
- **Explicit contracts.** Typed inputs and outputs, documented errors, stable ids, versioned. They serve integrators and tool interfaces alike (`api-and-integration`).
- **Events.** Meaningful business events with actor, time, entity, prior and new state; reliable delivery; replayable. Monitoring, process analysis and agents run on them.
- **Policies as data.** Thresholds, approval limits, autonomy levels and per-client variants are configuration with defaults, validated and audited, not constants and not prompts.
- **Read side.** Analytics reads from views or read models that carry the same scoping rules as writes.
- **Degrade cleanly.** If the intelligence layer is off or failing, transactions, screens and non-AI analytics continue.
- **Observability.** Log decisions: inputs, version of rule or model, output, who or what acted, outcome. Traceable end to end by one id.
- **Incremental.** Add intelligence at a seam (an event subscriber, a read model, a proposal endpoint) without rewriting the core.

## Do not

- Duplicate business logic in a prompt or an agent tool.
- Give an agent broader rights than the user it acts for.
- Create a provider abstraction before a second provider exists; keep provider-specific features behind a thin boundary where they earn their keep.
- Add a platform (warehouse, stream processor, vector store, agent framework) before a measured need.

## Boundary checklist for a significant design

Which operations exist? Who may call each, and under which identity? Which are idempotent, reversible, approval-gated? Which events do they emit? Which read models serve analytics, and are they scoped? What is the non-AI path? Where is the audit record?
