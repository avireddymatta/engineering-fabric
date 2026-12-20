# Money: precision, rounding and transaction integrity

Read when a change computes, stores, compares, splits, refunds or posts an amount.

**Invariant.** Amounts are exact integers of minor units with a currency, rounded once, at a named point, by a named mode; parts always sum to their total; an operation that moves money is all-or-nothing and cannot exceed what is available; every ledger balances (debits equal credits, paid minus refunded never negative).

## Scenarios

| input state | expected observable | wrong implementation it catches |
|---|---|---|
| 1.005 to cents, half-up; 1.015 half-even; -2.5 half-up | 101; 102; -3 | `Math.round(x * 100)`, `toFixed`, rounding toward positive infinity |
| 0.1 x 3, sum of ten 0.10 | exactly 30, 100 minor units | floating point totals (30.000000000000004) compared to stored integers |
| an amount above 2^53 minor units | exact | `Number()` or a double column |
| currency with 0 or 3 decimals | correct scale | scale hard-coded to 2 |
| split 100 into 3 | parts sum to 100 (34, 33, 33 under one stated policy) | `round(total / n)` per part |
| amount 0, negative, fractional minor units, text, empty | refused with a field error | `amount > 0` on a coerced number; `Number('')` is 0 |
| refund the exact remainder; then 1 more | first succeeds; second refused | `>` vs `>=` at the limit |
| refund more than remains | refused, nothing recorded | check after the write; the failed refund still appended |
| two refunds that each fit alone but not together, sent at once | at most one succeeds; total refunded <= paid | check-then-act across an await (`concurrency-and-races.md`) |
| a multi-row posting where the last write fails | no row from it persists | writes outside one transaction |
| amounts in two currencies added | refused or converted at a named rate | currency dropped |

## Check skeleton

```
for v in literal vectors: assert impl(v.args) == v.expect     # literals worked by hand, never recomputed
assert sum(parts) == total for every split
state: paid=5997; refund(1000) ok; refund(5000) refused and refunds unchanged; refund(4997) ok; refund(1) refused
inject a failure into the last write of a posting -> assert no partial rows; ledger sums still balance
```

Runnable: `node scripts/money-check.mjs --module ./money.js` (or `--cmd`) runs `scripts/money-vectors.json`: rounding modes, scales 0/2/3, float traps, splits, amount parsing. `--demo-float` shows which vectors a plain float implementation fails. Adapt the op names to your functions with a thin wrapper module.

## False passes

- Expected values computed with the same arithmetic as the code (a tautology; `references/good-tests.md`).
- Inputs that happen to be exact in binary (0.5, 0.25): choose 1.005, 0.1, 0.285.
- Asserting "an error was thrown" for over-refund without asserting the stored state did not change.
- Rounding at display only, while comparisons use the unrounded value.
- A unit test of the calculation, but the API accepts a client-sent total.

## Checklist

- [ ] Storage type is exact (integer minor units or a fixed decimal); currency stored or fixed per column.
- [ ] Rounding mode and point named in the code and tested with an exact-half vector.
- [ ] Limits tested below, at and above; failed operations leave state unchanged.
- [ ] Concurrent double spend probed when two requests can move the same balance.
- [ ] Ledger or sum-of-parts invariant asserted after each test.

Deeper: the `database-change` skill's `references/integrity-and-concurrency.md` (exact values, atomic statements, audit trail). Currency exponents: verify against the current ISO 4217 list.
