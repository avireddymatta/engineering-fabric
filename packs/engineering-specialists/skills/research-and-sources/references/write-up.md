# Write-up shapes: for a lead, and for the project's notes

Read when writing up research for a lead, for the user, or for the project's notes.

## For a lead (a worker returns this inside its worker report)

```
Question:  <the decision it serves, one line>
Version:   <what was researched, and where the version came from>
Answer:    <one to three lines; or UNKNOWN>
Confidence: high | medium | low  - <why, in one line>

Claims:
1. <claim>
   Label: VERIFIED | SUPPORTED | UNVERIFIED
   Source: <URL with version, or path@version, section or line>
   Checked: <YYYY-MM-DD>
   Quote: "<short quote, only when the point is not obvious>"
2. ...

Conflicts: <source A said X, source B said Y; resolved by ...> | none
Probe:     <what ran, where, result> | none
Searched without result: <queries and places> | none
Noticed, not researched: <adjacent questions> | none
Next step if UNKNOWN: <probe, spike, or question for the user with a recommended answer>
```

**Confidence** is not a feeling. High: at least one VERIFIED claim answers the question directly for the version in use, and nothing contradicts it. Medium: the answer rests on SUPPORTED claims, or on a primary source for a nearby version. Low: UNVERIFIED claims only, or an unresolved conflict.

## For the project's notes (when the card names a home for them)

```markdown
# <topic>: <the question in a few words>

Checked: YYYY-MM-DD, by <session or person>. Applies to: <component> <version>.

## Answer
<two to five sentences>

## Evidence
- <claim> - <label> - <source with version> - "<quote>"

## Consequences for this project
<what the code must or must not do because of this; link the decision record if one was written>

## Re-check when
<the trigger: upgrading past version N, a change of provider, a date>
```

Keep one note per question. When a later check changes the answer, add a dated section rather than rewriting the old one: the history is why the code looks the way it does.

## Citing inside code

Only when the code would look wrong or arbitrary without the reason:

```
// Retries are off here: the client retries idempotent calls itself from v4.0
// (docs: <versioned URL>#retries, checked YYYY-MM-DD).
```

A link without the reason is noise; a reason without the version decays silently.
