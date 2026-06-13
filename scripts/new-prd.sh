#!/usr/bin/env bash
# Usage: scripts/new-prd.sh <short-slug>
# Copies the PRD template into output/<date>-<slug>/prd.md.
set -euo pipefail

if [ $# -lt 1 ]; then
  echo "usage: $0 <short-slug>" >&2
  exit 1
fi

slug="$1"
date="$(date +%Y-%m-%d)"
dir="output/${date}-${slug}"
template=".claude/resources/templates/prd.md"

if [ ! -f "$template" ]; then
  echo "template not found: $template" >&2
  exit 1
fi

mkdir -p "$dir"
sed -e "s/{{title}}/${slug}/" -e "s/{{author}}/Anit/" -e "s/{{date}}/${date}/" "$template" > "$dir/prd.md"
echo "Created $dir/prd.md"
