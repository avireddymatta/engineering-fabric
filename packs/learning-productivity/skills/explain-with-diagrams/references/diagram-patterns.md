# Text diagram patterns

Pick the one that answers the question being asked. Keep under 70 characters wide.

## Structure: what talks to what

```
+---------+   HTTP request    +---------+   SQL query   +----------+
| Browser | ----------------> |   API   | ------------> | Database |
+---------+ <---------------- +---------+ <------------ +----------+
              JSON response                 rows
```

## Sequence: what happens in order

```
User          App            Auth server
 |  log in     |                  |
 |-----------> |  check password  |
 |             |----------------> |
 |             |  token           |
 |             |<---------------- |
 |  home page  |                  |
 |<----------- |                  |
```

## States: how a thing changes

```
 [Draft] --submit--> [Submitted] --approve--> [Approved]
                          |
                          +--reject--> [Rejected] --edit--> [Draft]
```

## Layers: what sits on what

```
+--------------------------------------+
| Screens (what the user sees)         |
+--------------------------------------+
| Application rules (what is allowed)  |
+--------------------------------------+
| Storage (where data lives)           |
+--------------------------------------+
```

## Tree: parts of a whole

```
Project
 +-- Frontend
 |    +-- Pages
 |    +-- Components
 +-- Backend
      +-- Routes
      +-- Database access
```

## Timeline: how long things take

```
Day  1     5     10    15    20
     |-----|-----|-----|-----|
     [ basics ]
           [ core model    ]
                       [ practice ]
```

## Comparison: two options side by side

Use a table, not a drawing:

| | option A | option B |
|---|---|---|
| speed | fast | slower |
| cost | higher | lower |

## Legend line

```
-->  data moves      ==>  control passes      [ ]  state      ( )  external system
```
