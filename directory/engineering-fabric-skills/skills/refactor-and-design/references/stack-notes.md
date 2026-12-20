# Stack notes: the same boundaries in common languages

Facts as of 2026-12, written from general knowledge of each ecosystem and not re-checked against current documentation in this library. Treat each line as a lead: confirm against the version the project uses before relying on it. The project's own layout always wins.

## TypeScript (5.x)

- Types are structural: a test fake satisfies a port if it has the right shape, with no `implements` needed. Declare ports as `interface` or `type` next to the use case that consumes them.
- A domain rule enforced in several places can become a branded type that only one checking function can construct (`type CheckedId = string & { readonly __brand: 'CheckedId' }`); the compiler then finds every unchecked call site. Brand the port's parameter, not the request input.
- Keep framework objects (request, response, ORM models) out of use-case signatures; map at the adapter.
- Import cycles fail at run time in surprising ways under some bundlers and module systems; a cycle checker in the build catches them.

## Java and Kotlin (Java 17+, Kotlin 1.9+ or 2.x)

- Packages per layer inside each feature: `domain`, `application.port.in`, `application.port.out`, `application.usecase`, `adapter.in`, `adapter.out`.
- Use cases are plain classes with constructor injection; a framework's annotations are optional on them and belong in configuration.
- Architecture tests (for example ArchUnit for Java) can turn "domain imports nothing from adapters" into a failing test.

## C# and .NET (.NET 8+)

- Separate projects (assemblies) per layer make the dependency direction a compile-time fact: the domain project references nothing else.
- The composition root is the host's start-up code, registering adapters against port interfaces in the service collection.
- Keep data-access entity types out of the domain if their mapping attributes or lazy-loading leak persistence concerns.

## Go (1.21+)

- Interfaces are satisfied implicitly and are best defined by the consuming package, small (often one or two methods). Common advice: accept interfaces, return concrete types.
- Wiring happens explicitly in `main` (or a wiring package) with `New...` constructors; no container needed.
- `internal/` directories restrict imports to the parent tree, which enforces some boundaries by the compiler.

## Python (3.11+)

- `typing.Protocol` gives structural ports that fakes satisfy without inheritance.
- Import-linting tools can enforce layer contracts in continuous integration.

When a project uses a stack not listed here, apply the same three checks: where ports are declared (with their user), where wiring happens (one place), and what makes the dependency direction a compile-time or test-time fact rather than a convention.
