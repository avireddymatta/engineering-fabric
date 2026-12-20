# Good tests

Two rules decide almost everything: **a test names the break it catches**, and **a test exercises the real thing**.

## 1. Name the break

Before writing the body, write down which production change would make this test fail, and check that the change would be a bug, not a deliberate decision.

| you cannot name a break | redesign the test around an observable behaviour |
|---|---|
| the only break is "the source text changed" | run the artifact (script, query, config) and assert its effects |
| only intentional decisions fail it (a constant's value, exact wording, private structure) | it is a change detector: test the behaviour that depends on the decision instead ("a failing call is retried 5 times and never a 6th", not "MAX_RETRIES is 5") |

**Expected values come from outside the code under test.** Literals, hand-checked fixtures, worked examples from the specification. A table of inputs with literal expected outputs is the preferred shape.

```text
bad:  expected = items.reduce(sum of price)        then expect(total(items)) == expected
good: expect(total([{price: 10}, {price: 5}])) == 15
```

An expectation computed by the same logic (or the same helper) passes whatever the code does. That is a tautological test.

**Test your contract, not the framework's.** Assert the route you register, the query you emit, the payload you produce. That a router calls a registered handler is the framework's test. When an upstream library genuinely surprised you, one narrow characterisation test naming the assumption is enough. Inside your own code, constructors, getters, constants and plain forwarding earn tests only when they validate, normalise, default, derive or cause side effects.

## 2. Exercise the real thing

- **A mock earns no assertions.** Asserting that a mocked element exists passes when the mock is present and proves nothing about the component.
- **Mock only at system boundaries:** external APIs, payment and messaging services, the clock, randomness, sometimes the file system or the database (prefer a real test database). Do not mock your own modules or internal collaborators.
- **Learn the side effects before mocking.** Mock the slow or external level below what the test depends on; a mock that swallows a write the code later reads makes the test pass while the feature breaks.
- **Mock responses mirror reality completely:** all documented fields, taken from a recorded response, the dependency's types or a contract test, not invented. A boundary mock that returns something the real service never would is mock drift.
- **Interactions are asserted only when they are the contract.** "The charge request is sent exactly once with the order total" is a contract at a boundary; "the service called its internal helper" is an implementation detail. Give each branch (success, error, malformed) its own fixture so the wrong branch cannot satisfy the test.
- **Prefer real components over complex mocks.** When mock setup outgrows the test, switch to an integration test with real parts.
- **Production code carries production methods only.** Cleanup that only tests need lives in test utilities, not as a method on the production class.

## 3. Design that makes this easy

- Pass external dependencies in (a client, a clock) instead of constructing them inside the function.
- Prefer one specific function per external operation over one generic "fetch anything" function; each is then mocked with one shape and no conditional logic in the test.
- Hard to test usually means hard to use: listen to it and simplify the interface.

## 4. The mutation check

Before finishing, mutate the production code (mentally at assurance 1, for real at assurance 2) and confirm at least one test fails for each:

- wrong constant or argument;
- wrong branch taken;
- missing state change or side effect;
- empty or default return;
- missing check for zero, empty, null, unauthorised or malformed input;
- off by one at each limit.

A mutation nothing catches marks the behaviour as unprotected, or the test as tautological. For a real run: copy the file, change one condition, run the focused tests, restore from the copy, and diff to confirm the restore.

## 5. Warning signs

- Setup and assertion share one object, so equality is guaranteed.
- The test can only fail by crashing or by a missing selector.
- It fails on every intentional change and never on an accidental one.
- Expected values hide behind loops, builders or helpers.
- It searches source text, or asserts that a removed symbol stays removed.
- It would still pass if only the framework remained.
- It exists for coverage and checks no outcome.
- An assertion targets a `*-mock` element, or fails when the mock is removed.
- Mock setup is more than half the test, or nobody can say why the mock is needed.
- A method is called only from test files.
- Removing the test's `skip` marker makes no difference to the result.
