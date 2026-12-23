# Probes

Maintenance and development tools. They are **not** part of the installed plugin: no skill or agent needs them. They have no dependencies and talk only to your own machine unless you name another host.

| script | question it answers |
|---|---|
| `refusal-compare.mjs` | is somebody else's record refused exactly like a missing one? |
| `transition-matrix.mjs` | is every status change that is not allowed refused, for each role? |
| `concurrency-probe.mjs` | do parallel or repeated requests have one effect? |
| `money-check.mjs` | do rounding and splitting keep every cent? |

`node tools/probes/<script> --help` explains each. Use them from a clone against a running local application, or copy one into a project as a regression check. `node tools/probes/selftest/run-selftest.mjs` proves that each one flags a flawed demo server and passes a fixed one.

Original work, Apache-2.0.
