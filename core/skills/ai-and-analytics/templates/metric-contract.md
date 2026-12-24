# Metric: <name>

id: <stable-key>
business definition: <one sentence>
decision it serves: <question> -> <action>
formula: <numerator> / <denominator>, <how each is counted>
source of truth: <tables or events>
grain: <one row per ...>
dimensions: <allowed breakdowns>
time rule: <which date, boundaries, time zone, late data>
unit: <unit and scale>
currency: <code, or none; rate source and date if converted>
inclusions: <...>
exclusions: <cancelled, test, internal, duplicates, reversals>
edge cases: <zero denominator, no data, partial period>
freshness: <maximum staleness and how it is displayed>
access: <roles, tenant scope, detail level>
owner: <the business person who rules on the definition>
target: <default value and where configured>
thresholds: <warning, critical, configurable per ...>
reconciles to: <transaction total> within <tolerance>
version: <n>, since <date>; history <restated | not restated>
