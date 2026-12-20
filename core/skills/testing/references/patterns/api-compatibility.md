# API contracts and backward compatibility

Read when a change alters a request, response, error, status, enum, event payload or default that a deployed client or another service already relies on.

**Invariant.** Every request an existing client sends today still succeeds with the same meaning, and every field it reads is still there with the same type, unit and optionality; new things are additive and safe to ignore.

## Scenarios

| input state | expected observable | wrong implementation it catches |
|---|---|---|
| a recorded request from the current client, replayed | same status; every field the client reads present, same type and unit | field renamed or retyped "because nothing uses it" |
| old client omits the new field | the server applies the documented default; old behaviour unchanged | new field required, or defaulted to a value that changes meaning |
| response gains a field | old client's parser still passes (unknown fields tolerated) | strict client schema, or server-side `additionalProperties: false` echoed into clients |
| enum gains a value | old client shows a safe fallback; server never sends the new value to clients that cannot handle it, where versioned | exhaustive switch that throws on unknown |
| error shape and codes | same status, same stable `code`, same problem-details members | error body reshaped; validation moved from 400 to 422 mid-version |
| refusal pair after the change | missing and foreign still identical (`tenant-isolation-and-refusals.md`) | new handler written with 403/404 split |
| field removed | only after usage shown to be zero, through a deprecation window | removal in the same release that adds the replacement |
| dates and decimals on the wire | serialise then parse in the test; same string form | shared type passes, wire format differs |

## Check skeleton

```
fixtures = recorded requests and responses from the previous version (or the consumer's contract)
for f in fixtures:
  r = call(new_server, f.request)
  assert r.status == f.status
  for path in fields_the_consumer_reads(f): assert type(r[path]) == type(f.response[path])
mutate one field in the server on purpose once -> the contract test goes red
```

No script here: a contract test belongs in the project's own test runner, against real producer output.

## False passes

- Validating against a hand-written copy of the response instead of the producer's real output.
- A shared type that compiles on both sides while the JSON differs (dates, big decimals, enums as numbers).
- Replaying only requests the new client sends.
- A schema diff tool that reports "no breaking change" for a changed default or a narrowed enum: defaults and meanings are behaviour, not schema.

## Checklist

- [ ] Classify each change: additive, behavioural (same shape, new meaning) or breaking. Behavioural counts as breaking.
- [ ] Old-client replay passes against the new server.
- [ ] Error shape and status per code unchanged, or versioned.
- [ ] Enum growth handled by the oldest supported client.
- [ ] The contract test was seen red once.

Deeper: the `api-and-integration` skill: `references/contract-tests.md` (which kind of contract test), `references/http-contract.md` (status and error defaults); the `database-change` skill's `references/expand-contract.md` for the matching schema sequence.
