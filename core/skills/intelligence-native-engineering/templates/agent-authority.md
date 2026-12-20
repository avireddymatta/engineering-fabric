# Agent authority contract: <agent name>

objective: <one sentence>
principal: <whose authority it uses>
tools allowed: <operation: read | write, ...>
prohibited: <...>
decides alone: <conditions>
needs approval: <conditions: amount, reversibility, data class, confidence>
budgets: <steps, time, cost, writes per run and per day>
escalation: <when, to whom, decision packet fields>
idempotency: <key per action>
failure handling: <retries, compensation, leftover for a person>
audit: <what is recorded>
stop: <per-capability switch, global switch, effect on in-flight work>
outcome check: <how success is verified afterwards>
autonomy stage: <shadow | assisted | autonomous within limits>; promotion evidence: <...>
