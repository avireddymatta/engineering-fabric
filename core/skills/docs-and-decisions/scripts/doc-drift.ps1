# doc-drift.ps1 - is a document older than the code it describes? (PowerShell twin of doc-drift.sh)
# Usage: pwsh doc-drift.ps1 <code-path> <doc-path>      (run inside the git repository)
# Prints one of: "stale: ...", "current: ...", "can't tell: ..." and exits 0.
# Read-only: runs git log, rev-parse and merge-base only.
# Original to this library; same decision logic as doc-drift.sh (see that file for its source and license).

param(
  [Parameter(Mandatory = $true, Position = 0)][string]$CodePath,
  [Parameter(Mandatory = $true, Position = 1)][string]$DocPath
)

git rev-parse --git-dir 2>$null | Out-Null
if ($LASTEXITCODE -ne 0) {
  "can't tell: not inside a git repository"
  exit 0
}

$code = (git log -1 --format=%H -- $CodePath) | Select-Object -First 1
$doc = (git log -1 --format=%H -- $DocPath) | Select-Object -First 1
$shallowFile = (git rev-parse --git-path shallow) | Select-Object -First 1

function Test-Ancestor([string]$Older, [string]$Newer) {
  git merge-base --is-ancestor $Older $Newer 2>$null
  return ($LASTEXITCODE -eq 0)
}

if (-not $code -or -not $doc) {
  "can't tell: no commit touches one of the paths"
}
elseif ((Test-Path $shallowFile) -and ((Get-Content $shallowFile) | Where-Object { $_ -eq $code -or $_ -eq $doc })) {
  "can't tell: shallow boundary commit, older history was not fetched"
}
elseif ($code -eq $doc) {
  "current: changed together"
}
elseif (Test-Ancestor $doc $code) {
  "stale: code changed after the doc"
}
elseif (Test-Ancestor $code $doc) {
  "current: doc changed after the code"
}
else {
  "can't tell"
}
exit 0
