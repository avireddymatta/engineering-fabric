# AI features and agents: security review

Restated from established guidance (sources in `intelligence-native-engineering/SOURCES.md`). A prompt is not a security boundary; the controls below live in code.

1. **Authority.** The AI acts with the caller's authority and no more. Scope every retrieval, tool call and cache by the caller's tenant and role. A tool the model can call is a capability an attacker who controls any text the model reads can use.
2. **Least privilege tools.** Few tools, narrow inputs, read-only by default. Writes, money, external messages and deletions are separate tools behind a gate.
3. **Gates outside the model.** Approval, limits and policy are enforced by the dispatcher or workflow engine. The model cannot waive them by wording.
4. **Untrusted content is data.** Documents, web pages, emails, tickets, tool results and user fields can carry instructions. Keep them out of the instruction channel, mark them as data, and assume a successful injection: ask what the worst action it could trigger is, and make that action impossible or gated. Delimiters alone are not a defence.
5. **Exfiltration paths.** Model output that renders links, images or markdown, or that is sent to another system, can leak context. Strip or allowlist; do not let output choose destinations.
6. **Data to providers.** State what data classes leave the boundary, under which terms, and whether the contract and settings forbid retention or training. Redact secrets and personal data that the task does not need.
7. **Secrets** never in prompts, context or logs.
8. **Resource limits.** Step, token, time, cost and write limits per run; a stop switch.
9. **Audit.** Record who or what acted, with which inputs, policy and result, without storing secrets.
10. **Supply chain.** Pin models, prompts and tool servers; review third-party tool servers like any dependency (`supply-chain.md`).

Review method: list every input that reaches the model, every tool it can call, and every place its output goes; for each pair of (untrusted input, powerful tool) write the test that shows the harm is blocked (the `intelligence-native-engineering` skill, `references/proving-ai-and-metrics.md`). A scanner finding nothing does not show a system resists injection.
