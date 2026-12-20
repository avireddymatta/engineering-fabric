#!/usr/bin/env bash
# doc-drift.sh - is a document older than the code it describes?
# Usage: bash doc-drift.sh <code-path> <doc-path>      (run inside the git repository)
# Prints one of: "stale: ...", "current: ...", "can't tell: ..." and exits 0.
# Read-only: runs git log, rev-parse and merge-base only.
#
# Adapted from addyosmani/agent-skills, skills/documentation-and-adrs/SKILL.md
# (commit 6d9652ef3c1d), MIT License, Copyright (c) 2025 Addy Osmani; see LICENSE-addyosmani.
# Change: the two paths are arguments instead of fixed example paths, and a check that the
# current directory is inside a git repository. The decision logic is unchanged.

set -u
if [ $# -ne 2 ]; then
  echo "usage: bash doc-drift.sh <code-path> <doc-path>" >&2
  exit 2
fi
code_path=$1
doc_path=$2

if ! git rev-parse --git-dir >/dev/null 2>&1; then
  echo "can't tell: not inside a git repository"
  exit 0
fi

code=$(git log -1 --format=%H -- "$code_path")
doc=$(git log -1 --format=%H -- "$doc_path")
shallow=$(git rev-parse --git-path shallow)
if [ -z "$code" ] || [ -z "$doc" ]; then echo "can't tell: no commit touches one of the paths"
elif [ -f "$shallow" ] && grep -qx -e "$code" -e "$doc" "$shallow"; then
  echo "can't tell: shallow boundary commit, older history was not fetched"
elif [ "$code" = "$doc" ]; then echo "current: changed together"
elif git merge-base --is-ancestor "$doc" "$code"; then echo "stale: code changed after the doc"
elif git merge-base --is-ancestor "$code" "$doc"; then echo "current: doc changed after the code"
else echo "can't tell"; fi
