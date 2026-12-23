# Contract tests

A contract test proves that the producer still returns what the consumer relies on. It is cheaper than an end-to-end test and catches the most common break: one side changed a field, a status or an error code and the other side never heard.

## Choose by who you deploy

| situation | approach |
|---|---|
| producer and consumer in one repository | a shared type or schema both compile against, plus a producer test that validates real responses against that schema |
| consumers in other repositories or teams | consumer-driven contracts: each consumer publishes the requests it makes and the fields it reads; the producer's build replays them |
| an external system you consume | record its documented responses as fixtures, validate your adapter against them, and re-check against the sandbox when granted |
| several adapters behind one port (a real and a fake store, two vendors) | one shared test suite at the port, run against every adapter, so the fake cannot drift from the real one |

## What a contract test asserts

- Every field the consumer reads: present, typed, with the documented optionality and units.
- Every error and refusal code the consumer branches on, with its status.
- The refusal pair: missing and out-of-scope responses identical.
- Paging fields and ordering guarantees.
- Unknown fields are tolerated by the consumer (add a field in the fixture and expect no failure).

## Rules

- Validate **real** producer output, not a hand-written copy of it.
- A type shared across the wire is a claim; the wire is the truth. Serialise and parse in the test (dates and decimals change shape on the wire).
- A fake used in other tests passes the port's shared suite, or it is not trusted.
- A contract test that cannot fail proves nothing: break one field on purpose once and see it go red.
