#!/usr/bin/env bash
# Creates the four labels that make up the factory's state machine.
#
# Run once, from inside the repo, after `gh auth login`:
#   ./scripts/bootstrap-labels.sh
#
# Safe to re-run: existing labels are updated rather than duplicated.
set -euo pipefail

create() {
  local name="$1" description="$2" color="$3"
  if gh label list --limit 200 --json name --jq '.[].name' | grep -qx "$name"; then
    gh label edit "$name" --description "$description" --color "$color"
    echo "updated  $name"
  else
    gh label create "$name" --description "$description" --color "$color"
    echo "created  $name"
  fi
}

create needs-triage \
  "New issue, awaiting triage" \
  FFF3BF

create ready-for-agent \
  "Specced, small, and verifiable; an agent can take it" \
  A5D8FF

create ready-for-human \
  "Needs human judgment or implementation" \
  FFD8A8

create spec-implemented \
  "Agent opened a draft PR, awaiting review" \
  B2F2BB

echo
echo "Done. Current labels:"
gh label list
