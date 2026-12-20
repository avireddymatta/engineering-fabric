# Design vocabulary

Use these words with these meanings when designing or comparing structures. A project's own glossary wins for domain words; these are for structure.

## Structure

| term | meaning | not the same as |
|---|---|---|
| module | anything with an interface and an implementation: a function, a class, a package, a service, a slice through several layers | "component" or "service" when those carry a framework meaning in the project |
| interface | everything a caller must know to use the module correctly: types and signatures, and also invariants, ordering constraints, error modes, required configuration, performance characteristics | a language's `interface` keyword, which covers only the type surface |
| implementation | the code inside the module | the adapter (a role, below) |
| depth | behaviour a caller or a test can use per unit of interface they must learn | lines of code inside versus outside |
| deep / shallow | deep: a small interface over a lot of behaviour; shallow: an interface almost as complex as its body (a pass-through) | small / large |
| seam | a place where behaviour can be changed without editing that place; where an interface lives | a deployment boundary |
| port | the interface at a seam, defined by the side that uses it | the implementation behind it |
| adapter | a concrete thing that satisfies a port at a seam: a database repository, an HTTP client, an in-memory fake | a wrapper with no seam behind it |
| leverage | what callers gain from depth: more capability per thing learned; one implementation pays back across many callers and tests | |
| locality | what maintainers gain from depth: change, defects and knowledge concentrate in one place | |
| composition root | the one place where concrete adapters are created and wired into the code that uses them | a service locator called from anywhere |

On "depth": some write it as a ratio of implementation size to interface size. Line counts reward padding; the measure here is leverage. The idea of deep modules and of designing an interface twice comes from John Ousterhout's *A Philosophy of Software Design*; the definition of a seam from Michael Feathers' *Working Effectively with Legacy Code*. The wording here is this library's.

## Tests that follow the design

- **Accept dependencies; do not create them inside.** A function that constructs its own gateway cannot be tested without the real one.
- **Return results rather than mutate shared state** where the language allows; a returned value is checkable, a side effect must be observed.
- **Small surface, fewer tests.** Each entry point and parameter multiplies the cases.
- **The interface is the test surface.** Tests assert on what callers can observe, so they survive internal rewrites. A test that has to change when the implementation changes is testing past the interface.
- **Internal seams stay internal.** A deep module may use small replaceable parts inside, tested on their own; they are not exposed through the interface just because a test uses them.

## The deletion test

Imagine removing the module and pasting its body into every caller.

- Complexity disappears (callers barely change): it was a pass-through. Merge it.
- Complexity reappears in many callers: it earns its place. Consider whether more of what callers repeat should move into it.

## Domain words

Structure words describe shapes; domain words describe the business. Keep them separate and precise.

| term | meaning |
|---|---|
| shared language | the words the people who do the work use, used unchanged in code, tests, specs and conversation; one word per concept, with the rejected synonyms listed |
| context boundary | the area within which one word has one meaning; across a boundary the same word may mean something else ("account" for billing and for sign-in) and the translation is explicit |
| entity | something with an identity that persists while its attributes change (an order, a person) |
| value | something defined only by its attributes, replaceable by an equal one (an amount with its currency, a date range) |
| invariant | a rule that must hold whenever the data is visible (an order's total equals the sum of its lines); enforced in one place |
| aggregate | a cluster of entities and values changed together through one root, so its invariants hold after every change |
| domain event | a fact that happened, named in the past tense (an order was approved), that other parts may react to |

Habits that keep the domain model sharp:

- When a term is used two ways, pick one word, list the others to avoid, and make the code match.
- Test the model with awkward scenarios: a partial cancellation, a person in two roles, an approval by the requester. Each one either fits the model or shows a missing concept.
- Name modules after domain concepts ("order intake") rather than after patterns ("order manager", "order helper").
- When the code and a description disagree, show both and ask which is right; do not silently pick one.

Recording terms in a glossary file is a project decision: use the project's glossary location from the card, or the reply when it is silent.
