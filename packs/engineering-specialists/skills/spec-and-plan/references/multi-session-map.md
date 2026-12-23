# Multi-session map: when the decisions are not known yet

For work too large for one session whose route is still unclear: several decisions must be made, in an order, before a buildable spec exists. A plan lists tasks to build; a map lists decisions to make. When every decision is made, the map turns into a spec and a plan, and is closed.

If charting surfaces no open decisions (the route is already clear), you do not need a map: write the spec and plan.

## The map (one file in the card's plan home, or the reply when it fits one session)

```
# Map: <effort>                      (<date>; status: open | resolved)

Destination: <what exists when this map is done: a spec to build from, a locked decision, a finished migration>

Notes: <standing preferences for this effort; skills each session should use>

Decisions so far (index only; detail lives in each item):
- <item title> - <one-line answer> - <date>

Open items:
| item | kind | blocked by | claimed by |
|---|---|---|---|
| Which store holds attachments? | research | - | - |
| How approval reverts after edit | decide with the user | Which store ... | - |

Not yet specified: <questions you can see coming but cannot phrase precisely yet>

Out of scope: <work beyond the destination, with why; never graduates>
```

## Item kinds

| kind | resolved by | user needed |
|---|---|---|
| research | reading code, docs, vendor material; a worker can do it | no |
| prototype | a throwaway build that answers one question (the `refactor-and-design` skill) | to judge the result |
| decide with the user | one discovery round (the `discover-requirements` skill) | yes |
| task | work that must happen before a decision can be made (get access, move sample data) | sometimes |

## Rules

- **Name the destination first.** It fixes the scope; everything beyond it is out of scope, not fog.
- **Ticket only what you can phrase precisely.** Vaguer questions stay under "Not yet specified" until earlier answers sharpen them.
- **One decision per session**, except research items, which can run in parallel. Claim an item before starting it, so a parallel session skips it.
- **Each answer lives in one place**: the item's own record. The map's index gives one line and a pointer, never a second copy.
- **Refer to items by title** in anything a person reads, never by a bare number.
- After each answer: add newly visible items, graduate fog that is now precise, move anything found to lie beyond the destination to out of scope, and update items the answer invalidated.
- Research findings are written to a file or the item record and are not merged into the product.
- An issue tracker replaces the file only when the card names one and the user asks; creating issues is an external posting.
