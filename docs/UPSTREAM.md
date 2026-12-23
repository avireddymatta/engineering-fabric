# Keeping up with upstream sources

`upstream/sources.json` pins every source repository by commit, with the licence files and their first lines.

| task | command |
|---|---|
| see which sources have moved (needs network, read-only git) | `node tools/upstream-check.mjs` |
| the same without network, from the pins only | `node tools/upstream-check.mjs --no-network` |
| accept a reviewed new commit for one source | `node tools/upstream-accept.mjs <source-id> [--to <sha>] --apply` (dry run without `--apply`; updates the pin only) |
| rebuild the provenance table | `node tools/build-provenance.mjs` |

Once the directory edition is unfrozen (see [DIRECTORY-EDITION](DIRECTORY-EDITION.md)): after any change to a core skill, run `node tools/build-directory.mjs`; if it names a rewrite rule that no longer matches, update `directory/rewrites.json`. 

Process: run the check, read the upstream diff for the files we restated or copied, update the skill and its `SOURCES.md` by hand, then accept the pin. A licence change in an upstream repository is a release blocker until reviewed. Sources marked reference-only are never copied from.
