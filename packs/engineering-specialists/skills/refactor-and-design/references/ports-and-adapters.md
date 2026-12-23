# Ports and adapters: boundaries that keep rules free of technology

Business rules should not know which database, framework, queue or vendor they run on. Ports and adapters (also called hexagonal architecture) arrange code so that dependencies point toward the rules.

## Layers and direction

| layer | holds | may depend on |
|---|---|---|
| domain | entities, values, invariants, domain events | nothing technical; only its own types |
| use cases (application) | one operation each: take input, apply domain rules, call ports, return a result | domain, ports |
| ports | interfaces for what the use cases need from outside (store orders, charge a card, read the time) and, optionally, what the application offers | domain types |
| adapters | inbound (HTTP handler, command line, queue consumer, scheduled job) and outbound (database repository, vendor client, file store) | use cases, ports, frameworks |
| composition root | creates adapters and wires them into use cases | everything; nothing depends on it |

Inbound adapters translate a protocol into use-case input and the result or error back. Outbound adapters translate port calls into a technology. Mapping lives in adapters, never in use cases.

## When a port pays (and when it is indirection)

Classify each dependency before deciding:

| dependency kind | example | treatment |
|---|---|---|
| in-process | pure calculation, in-memory state | no port; test through the module's interface directly |
| local stand-in exists | an embedded database, an in-memory file system | usually no port at the module's interface; tests run the stand-in |
| remote but owned | another of your own services | a port; production adapter over the network, in-memory adapter for tests |
| external, not owned | a payment provider, a mail service, a government API | a port; a fake adapter in tests; contract tests against the real one where allowed |
| nondeterministic | the clock, random numbers, generated ids | a small port so tests can fix the value |

A port with one adapter and no test fake is indirection: remove it or do not add it. A logging port is rarely worth it; logging is configured, not swapped.

## Ports are owned by their user

The port lives with the use case that needs it and is shaped by that need (`findOpenOrdersFor(customer)`), not by the technology (`query(sql)`). Ports model capabilities. A port that mirrors a vendor's full API couples the rules to that vendor.

## Testing per boundary

| what | how |
|---|---|
| domain | plain tests, no fakes, no framework |
| use cases | fakes for outbound ports; assert results and the calls that matter |
| outbound adapters | integration tests against the real technology (a disposable database, a sandbox account) for queries, serialisation, timeouts and retries |
| port contract | one shared test suite run against every adapter of a port, so the fake and the real one behave alike |
| inbound adapters | protocol mapping: input to use-case input, results and errors to responses |
| end to end | a few critical journeys through the real wiring |

## Moving existing code toward this shape

1. Pick one operation that changes often and affects little else.
2. Pin its current behaviour with characterisation tests at its entry point.
3. Extract a use case with explicit input and output types; the old handler calls it.
4. Wrap each outside call it makes in a port; the first adapter wraps the existing code unchanged.
5. Move rules from handlers and services into the use case and domain, one step at a time, tests green after each.
6. Wire the adapters in one composition root.
7. Repeat per operation. Keep a switch or route per migrated operation until it is proven where it runs. No big-bang rewrite.

## Warning signs

- Domain types import an object-relational mapper, a web framework or a vendor client.
- A use case reads the raw request, response or message envelope.
- Database rows returned straight to callers without mapping.
- Adapters calling each other instead of going through a use case.
- Wiring scattered across files through global singletons.
- Infrastructure errors leaking upward untranslated (a driver exception reaching the HTTP response).

The project's existing layout and naming win over any layout suggested here; the direction of dependencies is the part that matters.
