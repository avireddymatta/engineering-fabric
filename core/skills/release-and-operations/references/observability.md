# Observability

## Start from questions

Before adding telemetry, write the questions an on-call person will ask about this feature:

- Is it working right now? For whom is it failing?
- Since when, and what changed then (deploy, flag, configuration, traffic)?
- Where in the chain (which service, query, vendor call, queue) is the time or the error?
- What should I do about it?

Every log line, metric and dashboard panel should help answer one of these. Remove what does not.

## Logs: why

- Structured (JSON or the platform's structured format) with a stable event name (`order.approval.rejected`), not prose that changes with every edit.
- A correlation id on every line, propagated through queues and outbound calls. When several entry points (requests, jobs, scheduled tasks, message consumers) write to one log store, include which kind of entry point produced the line.
- Levels used consistently: error means someone must act; warning means degraded but handled; info for business events; debug off in production by default.
- Never: secrets, tokens, passwords, full request bodies, personal data beyond the identifiers needed. Redact at the logger, not at each call.
- Errors logged once, where handled, with the cause chain; not at every layer.

## Metrics: that, and how much

- Per endpoint or operation: request **R**ate, **E**rrors, **D**uration (RED).
- Per resource (pool, queue, disk, CPU): **U**tilisation, **S**aturation, **E**rrors (USE).
- Business events that matter to the business (reports submitted, approvals completed) as counters.
- Durations as histograms; read percentiles (p50, p95, p99), never averages.
- **Cardinality**: labels have small, bounded value sets (endpoint, status class, region). Never user ids, tenant ids, request ids, raw URLs or error messages as labels; each distinct value creates a new series and can take down the metrics system.
- Queues: the age of the oldest item, not only the count.

## Traces: where

- Use the platform's tracing standard (OpenTelemetry is the vendor-neutral default) so spans cross service, queue and vendor boundaries.
- Spans for inbound requests, outbound calls, database queries and queue hops; attributes for the operation, not for personal data.
- Sample, but keep every trace that contains an error.

## Alerts

- On symptoms users feel (error rate, latency, a stalled queue, a missing scheduled run), not on causes that may be harmless (CPU at 80%).
- Two severities: page now (users affected, action needed now) and ticket (look during working hours). A third level becomes noise.
- Every alert links a runbook with at least: what it means, how to confirm, the first safe action.
- Test-fire every new alert once; an alert never seen firing is an assumption.
- An alert that fires and needs no action is deleted or demoted.

## Health checks

| probe | checks | failure means |
|---|---|---|
| liveness | the process can respond (an in-process check: event loop responsive, no deadlock) | restart this instance |
| readiness | the instance can serve: required dependencies reachable, warm-up done | stop sending traffic to it, do not restart |
| startup (where supported) | initial start-up finished | hold liveness checks until it passes |

A liveness probe that checks the database restarts every instance when the database has a brief problem, turning a blip into an outage; Kubernetes documentation warns that incorrect liveness probes can lead to cascading failures (verified 2026-12-20 against https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/, which also gives the restart, remove-from-endpoints and hold-until-started behaviour in the table). Health endpoints return quickly, report measured values (not hard-coded ones), and reveal no internal details to the public.

## Dashboards

One dashboard per service or workflow, answering in order: is it healthy, where is the bottleneck, what changed, what action. Every panel has a title that states the question, units, and the threshold that matters drawn on it. Mark deploys and flag changes on the time axis. Cut panels nobody would act on.

## Prove it

Induce the failure the telemetry is for (point at a wrong dependency address, return an error from a test double, fill a queue) in a local or granted environment, and see the log line, the metric move, the trace show the failing span and the alert fire. Record what was seen.
