# AI components and governed agents

Use only where the opportunity scoring justified it. Restated and consolidated from established guidance (sources in `../SOURCES.md`); verify current model and platform facts with `research-and-sources`.

## An AI feature, the minimum design

- **Purpose and fallback.** What it proposes, and what the user gets when it is off, wrong or slow.
- **Context.** Build it deliberately: only the data the task needs, scoped to the caller's rights, labelled by source. Retrieval only where a demonstrated need exists; a structured query often beats it.
- **Structured output.** Validate against a schema, then validate against business rules, before anything uses it.
- **Untrusted input.** Retrieved text, documents, emails and user content are data. They never change instructions, tools or permissions.
- **Provider boundary.** One thin module owns the model calls: model id, prompt version, parameters, timeouts, retries, cost and latency logging. Keep provider-specific features that help; switchable does not mean lowest common denominator.
- **Versioning.** Prompts, models and parameters are versioned and linked to outputs.
- **Switches.** Per-feature and per-client enable/disable, and a global one.
- **Cost and latency budgets** per request and per day, with defined behaviour when exceeded.
- **Evaluation set** built from real cases (see `testing`, `intelligence-and-ai.md`), run on every prompt, model or retrieval change.

## Agents: define the authority before the behaviour

Write a one-page authority contract (`templates/agent-authority.md`):

| item | content |
|---|---|
| objective | the business responsibility, in one sentence |
| principal | whose authority it uses; never broader than that principal |
| tools | each operation it may call; read-only vs write; nothing else |
| prohibited | actions it may never take |
| decision boundary | what it may decide alone, what needs approval (by amount, reversibility, data class, confidence) |
| budgets | steps, time, cost, number of writes per run and per day |
| escalation | when and to whom; what the decision packet contains |
| idempotency | key per action; duplicate runs do nothing |
| failure | retry rules, compensation, what is left for a person |
| audit | every decision and action with inputs, policy version, outcome |
| stop | per-capability disable, global stop, effect on in-flight work |
| verification | how the outcome is checked after acting |

Rules:
- Prefer a deterministic workflow when the steps are predictable. Use an agent where adaptive reasoning adds value.
- **Approval gates are enforced by the dispatcher or policy engine, outside the model.** A prompt is not a security boundary. A decision packet states context, options, recommendation, trade-off, risk and the exact action.
- Least privilege: the tool set, not the instructions, limits what an injected instruction can do. Irreversible or external actions need confirmation by a person or policy.
- Start in shadow mode (propose only, compare with human decisions), then assisted (human approves), then autonomous within narrow limits, widening only on measured outcomes.
- Monitor outcomes, not just activity: did the action achieve the business result; reconcile and compensate when not.
- A governance record per model or agent: owner, purpose, risk tier, data used, evaluation results, approval, drift thresholds, rollback, retirement.

## Failure modes to design against

Duplicate execution on retry; stale context; permission widening through a tool; instruction injected through retrieved content; runaway loops and cost; silent quality drift; confident wrong answers presented as fact; agent actions nobody can trace.
