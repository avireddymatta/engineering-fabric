# Validation scenarios

Small neutral tasks with hidden checkers, used to see whether the skills change what an agent does. Not a benchmark: one run says little, so repeat it and compare with the plain agent. Results so far: [Evidence](../../docs/EVIDENCE.md).

```
node examples/validation/run-scenario.mjs list
node examples/validation/run-scenario.mjs prepare <id>      # copies a fixture to a temp folder, prints the prompt
# run the prompt in a fresh session of your coding agent in that folder
node examples/validation/run-scenario.mjs check <id> <folder>
```

Seven scenarios have no automatic checker; read their output by hand. Running a scenario spends model usage on your account.
