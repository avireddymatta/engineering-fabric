# States, forms and interface copy

Read when designing a screen's states, building a form, or writing any text the user will see.

## States

**Loading.** Show a placeholder shaped like the content (rows, cards) when the layout is known, a progress indicator when it is not. On a refresh, keep the previous data on screen and mark it as refreshing; replacing data with a spinner loses the person's place. Mark the region busy for assistive technology.

**Empty.** Three different empties need three different messages:
- nothing exists yet: say what will appear here and offer the action that creates the first one;
- the filter matches nothing: name the filter and offer to clear or change it;
- nothing exists for this person (scope, permission, date): say so in their terms ("No orders match 'overdue'. Clear the filter to see all orders.").

**Error.** Say what happened, whether the person's input was kept or saved, and the next move. Different failures get different messages: a validation error names the field; a conflict says someone else changed the record and offers to reload; a permission refusal names who can act; a network failure offers retry and keeps the input. Never show raw exception text or a status code alone. Never a generic message that is true of every failure.

**Partial.** When one panel's request fails, that panel shows its error and retry; the rest of the screen keeps working.

**Refused.** Follow the product's one convention: hidden (the person never sees actions they cannot take) or disabled with the reason on hover and focus. Mixing the two on one screen confuses people. A refusal that blocks someone's job names the person or role who can act.

**Pending, stale, offline.** A save in flight disables a second submit and shows progress on the control that started it. Data that may be old says when it was last updated. An optimistic update rolls back visibly on failure and says so.

**Success.** Echo the action's verb ("Published", "3 rows imported"), say where the result is, and move the person on (to the record, back to the list). Toasts disappear; anything the person must act on belongs in the page.

## Forms

- **Labels** are visible and above or beside the field; placeholder text is an example, never the label. Mark required fields consistently and say what the marker means, or mark the optional ones instead when most are required.
- **Types and autocomplete.** Use the input type and `autocomplete` token that match the data (email, tel, one-time code, address parts), so phones show the right keyboard and browsers can fill.
- **Validation.** The server validates every submission; the client validates for speed only. Validate a field on blur or on submit, not on every keystroke of a half-typed value. Show the error beside the field, keep the input, and on submit move focus to an error summary that links to each field.
- **Do not lose work.** Keep input on error, on a refused submit and on accidental navigation (warn before leaving with unsaved changes). Long forms save drafts or are split into steps that each save.
- **Double submit.** Disable the submit control while the request is in flight, and make the server action idempotent where duplicates would cost something.
- **Defaults** pre-fill what the system already knows (WCAG 3.3.7 Redundant Entry asks for this within one process).
- **Destructive actions** state their cost before confirming: what will change, how many records, whether it can be undone. The confirm button names the action and the count ("Archive 42 records"), not "OK".

## Copy

- Name things by what the person controls and recognises, not by how the system is built ("notifications", not "webhook config").
- A control says what happens when it is used: "Save changes", not "Submit". The same action keeps the same word through the whole flow: the "Publish" button produces a "Published" message.
- Errors are specific, do not apologise, and do not blame. They say what to do next.
- Sentence case, plain verbs, no filler. Each element does one job: a label labels, help text helps, an example demonstrates.
- Numbers carry their unit and their period ("12 open, last 7 days"). A count that names a set lets the person open that set.
- Read every user-facing sentence against the code that produces it: a message that is true in general but wrong for this case is a defect.
