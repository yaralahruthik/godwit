#!/usr/bin/env bash
# Files the starter issues in .github/seed-issues/ as GitHub issues, each labeled
# needs-triage so the triage routine picks them up on its next run.
#
# Run from the repo root, after ./scripts/bootstrap-labels.sh:
#   ./scripts/file-seed-issues.sh
#
# Files in .github/seed-issues/spares/ are deliberately skipped.
set -euo pipefail

dir="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)/.github/seed-issues"

shopt -s nullglob
files=("$dir"/*.md)
shopt -u nullglob

if [ ${#files[@]} -eq 0 ]; then
  echo "No seed issues found in $dir" >&2
  exit 1
fi

for file in "${files[@]}"; do
  [ "$(basename "$file")" = "README.md" ] && continue

  # First line is "# Title", everything after the blank line is the body.
  title="$(head -n 1 "$file" | sed 's/^# //')"
  body="$(tail -n +2 "$file" | sed '/./,$!d')"

  url="$(gh issue create --title "$title" --body "$body" --label needs-triage)"
  echo "filed  $title"
  echo "       $url"
done

echo
echo "Waiting in needs-triage:"
gh issue list --label needs-triage
