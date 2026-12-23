---
name: refactor-and-design
description: Use when restructuring code without changing behaviour, designing or reshaping a module, interface or API boundary, choosing dependency direction, removing or replacing a subsystem, or settling a design question with a throwaway prototype. Pins behaviour first, moves in small green steps, and uses deep-module, seam and domain vocabulary. Not for a one-function tidy-up inside a change (implement-change).
---

# Refactor and design: pin the behaviour, then move in small green steps

**Gate.** A tidy-up inside the change you are making (one function, a rename in one file) follows the `implement-change` skill's behaviour-preserving rules; skip this. Use this skill when the structure itself is the work, or a design choice must be made before building.

**Mode.** Worker if this arrived as a brief: carry out the steps the brief names inside its file set. A change to a public interface, a module boundary or a dependency direction that the brief did not decide is a NEEDS-DECISION, with options and a recommendation (`worker-contract` skill, W3). "Design it twice" by spawning becomes a written comparison plus a line `REQUEST: independent design of <interface>`.

## 1. Should this be refactored at all?

Refactor when it makes the next change cheaper or a defect class impossible, in code that changes often. Do not, and say why in one line, when:

- the code is about to be deleted or replaced;
- it rarely changes and nobody is waiting on it (look at its change history before deciding it is a hot spot);
- you cannot pin its behaviour (no seam for a test and no way to add one): pin it first, or leave it;
- it lies outside the request or in an area the card marks hands-off: list it as an open item instead;
- the result would move complexity rather than remove it (same number of concepts for the reader);
- a deadline-critical release is in flight and the refactor is not needed for it.

Mixed into a bug fix or a feature, a refactor is a separate slice before the behaviour change: make the change easy, then make the easy change.

## 2. The words used here

One vocabulary, so designs can be compared. Full definitions, examples and the domain terms: `references/design-vocabulary.md`.

- **Module**: anything with an interface and an implementation, from a function to a service.
- **Interface**: everything a caller must know to use it correctly: types, and also ordering rules, error modes, invariants, configuration, performance.
- **Depth**: how much behaviour a caller gets per unit of interface learned. Deep is the goal; a shallow module's interface is nearly as complex as its body.
- **Seam**: a place where behaviour can be changed without editing that place; where an interface lives.
- **Adapter**: the concrete thing plugged into a seam. **Port**: the interface at that seam, owned by the side that uses it.
- **Leverage** for callers (capability per thing learned), **locality** for maintainers (a change lands in one place).
- **Domain language**: the project's own words for its concepts, one word per concept. Use the project's glossary when it has one; name modules after domain concepts, not after patterns.

## 3. Design a boundary

1. **Read the callers first.** What each one needs is the interface's job; what they all repeat is what the module should absorb. Use the best code tool available (a code index or language server for references, else search; see the `code-exploration` skill), and do not re-explore what the card or conversation established.
2. **Apply the deletion test.** Imagine deleting the module and inlining it. If complexity vanishes, it was a pass-through: merge it. If the same complexity reappears in many callers, it earns its place.
3. **Point dependencies inward.** Domain rules depend on nothing technical. Use cases depend on ports. Adapters depend on use cases and ports, never the reverse. No cycles: two modules that need each other are merged, or the shared part becomes a third.
4. **Add a port only where something varies.** One adapter is a hypothetical seam, which is indirection. A real second adapter (a production one plus a test fake for something slow, external or nondeterministic, such as a remote service, the clock or randomness) makes it a real seam. Categories and testing per boundary: `references/ports-and-adapters.md`; stack-specific notes: `references/stack-notes.md`.
5. **The interface is the test surface.** Tests that must reach past the interface mean the module has the wrong shape.
6. **Design it twice when the interface is hard to reverse** (public, shared by teams, persisted, or consumed by other services): sketch two or three different shapes (fewest entry points; the commonest caller made trivial; ports for each outside dependency), compare on depth, locality and seam placement, recommend one. At discovery 2 the lead may brief separate designers per the `delegate-and-gate` skill; otherwise sketch them yourself.

## 4. Refactor in safe steps

1. **Pin the behaviour.** Find the tests that cover the code at its interface. Missing: write characterisation tests that record what it does now (outputs, errors, side effects, ordering), each shown able to fail by breaking the code in place and restoring it.
2. **One structural step at a time** (extract, inline, move, rename, split, merge), each followed by the focused tests. Green: continue. Red: undo that step by editing it back; do not debug a refactor forward.
3. **Existing tests pass unmodified.** Changing a test to make it pass means behaviour changed; stop and decide whether that was intended.
4. **Large or shared changes go expand, migrate, contract**: add the new shape beside the old, move callers in batches that each stay green, remove the old shape last. Systems are replaced the same way (route one use case at a time to the new path).
5. **Tests at an old shallow seam** are deleted only after tests at the new interface cover the same behaviour, shown by breaking the behaviour and seeing the new tests fail.
6. **Keep refactor and behaviour change in separate slices**, and separate commits when commits are allowed.

Step catalogue, mechanical tools and traps: `references/safe-refactoring.md`. Line-level traps (falsy fallbacks, async wrappers, dead-code deletion) are in the `implement-change` skill's simplification reference.

## 5. Removing or replacing something

- Know why it exists before removing it: history, callers, configuration, the change that introduced it.
- Find every consumer with a parser or language server, plus what text search misses: dynamic references, configuration strings, reflection, scripts, other repositories and external clients. Report "N consumers of M sites (tool)".
- The replacement exists and covers the consumers' real use before the old one goes. Migrate consumers yourself; do not announce and wait.
- Remove the old code with its tests, documentation, configuration and flags in one slice.
- Schema and data removal follows the card's data stance and the `database-change` skill. Retiring a public contract or anything other teams consume is the user's decision (`question-policy` skill), with a deprecation period unless the card says the product is not live.

## 6. Answer design questions with throwaway prototypes

When a state model must be felt or a layout seen before it can be judged, build the smallest throwaway that answers one question, then keep the answer and discard the code: `references/prototypes.md`.

## 7. Record what a future reader would question

Record a design decision only when all three hold: hard to reverse, surprising without its context, the result of a real trade-off. It goes to the card's decision home, in the form the `docs-and-decisions` skill gives: context, the decision, the alternatives and why not, consequences. Otherwise the commit message carries it.

## Lead vs worker

| lead | worker |
|---|---|
| Decides whether to refactor, the target design, interface and dependency direction | Executes named steps in its file set; returns NEEDS-DECISION for an undecided interface change |
| Sequences expand / migrate / contract across workers, contract first | Runs focused tests after each step; reports every test it changed and why |
| Records design decisions in the card's decision home | Lists siblings and out-of-set consumers under "Noticed, not touched" |

## Done means

- [ ] The reason to refactor (or not) is stated in one line.
- [ ] Behaviour was pinned before the first structural step; every new characterisation test was shown able to fail.
- [ ] Every step ran its focused tests; existing tests pass unmodified, or each changed test is named with the behaviour change it reflects.
- [ ] Dependencies point inward with no new cycle; every new port has two real adapters.
- [ ] Removals report consumers as "N of M (tool)" with dynamic references searched; nothing removed that a consumer still uses.
- [ ] Hard-to-reverse design decisions are recorded with their alternatives.
