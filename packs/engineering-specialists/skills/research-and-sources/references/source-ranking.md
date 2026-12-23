# Where primary sources live

Read when you need the primary source for a version-sensitive fact and do not know where to look. Tool and site details change; treat paths and URL shapes as examples.

## Finding the version that runs

| ecosystem | declared (a range) | installed (what runs) |
|---|---|---|
| JavaScript and TypeScript | `package.json` | the lock file (`package-lock.json`, `pnpm-lock.yaml`, `yarn.lock`, `bun.lock`), or `node_modules/<pkg>/package.json` |
| Python | `pyproject.toml`, `requirements*.txt` | the lock file (`uv.lock`, `poetry.lock`) or the environment's installed metadata |
| .NET | `*.csproj` package references, `Directory.Packages.props` | `packages.lock.json` if enabled, else the restore output (`obj/project.assets.json`) |
| Java and Kotlin | `pom.xml`, `build.gradle*` | the resolved dependency tree from the build tool |
| Go | `go.mod` | `go.mod` plus `go.sum` (minimal version selection) |
| Rust | `Cargo.toml` | `Cargo.lock` |
| Ruby, PHP | `Gemfile`, `composer.json` | `Gemfile.lock`, `composer.lock` |
| runtimes and tools | `engines`, `.nvmrc`, `global.json`, `rust-toolchain`, container base images | `<tool> --version` in the environment that runs it |

The environment that runs the code (a container, a CI image, a production server) can differ from the laptop. When the question is about production behaviour, find that environment's version.

## Reading the installed source (rank 1)

- The installed package is on disk: its source or compiled output, type definitions and often its README and changelog. Reading `node_modules/<pkg>/`, the site-packages folder or the decompiled assembly answers "what does this version do" without the network.
- Type definitions state signatures and option names for exactly the installed version.
- A minimal probe (a ten-line script in a scratch folder) settles default values and edge behaviour. It must not touch shared environments, send network requests with side effects, or write into the repository.

## Official documentation (rank 2)

- Prefer documentation that is versioned in its URL or has a version selector set to your version. "Latest" pages describe the newest release, which may not be yours.
- Use the API reference for signatures and defaults; guides for intent; both for the same version.
- For standards: the W3C (HTML-adjacent, accessibility, CSS through the CSS working group), WHATWG living standards (HTML, DOM, Fetch, URL), IETF RFCs (HTTP, OAuth, JSON formats), ECMA (JavaScript), ISO and national standards bodies. Cite the section number.
- For cloud and enterprise systems: the vendor's official documentation for the product and the release or API version in use; service limits and quotas are dated facts and change.

## Change history (rank 3)

The changelog, release notes and migration guide explain why two sources disagree and from which version a behaviour holds. A deprecation notice matters even when the old API still works: it tells you not to build on it.

## Maintainer statements (rank 4)

An issue or discussion answered by a maintainer, a pinned issue, or an official example repository. An unanswered issue is a report, not a fact; a user's workaround is rank 6.

## Compatibility data (rank 5)

Browser and runtime support tables maintained for that purpose, checked against the product's support policy (which browsers and versions it promises).

## Secondary sources (rank 6)

Useful to discover the name of an API or a primary page. Before relying on one, follow it to the primary source it should have cited. Popularity is not correctness; the date of a post matters more than its votes.

## Dates and decay

Record the date checked. Facts decay at different speeds: a standard's text is stable for years; a framework's recommended pattern changes with each major version; prices, quotas, model names and legal thresholds change within months. Re-check a dated fact before reusing it in a new decision.
