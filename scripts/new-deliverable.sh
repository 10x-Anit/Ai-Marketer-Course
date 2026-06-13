#!/usr/bin/env bash
# Usage: scripts/new-deliverable.sh <short-slug>
# Creates output/<yyyy-mm-dd>-<slug>/ with a README stub.
set -euo pipefail

if [ $# -lt 1 ]; then
  echo "usage: $0 <short-slug>" >&2
  exit 1
fi

slug="$1"
date="$(date +%Y-%m-%d)"
dir="output/${date}-${slug}"

mkdir -p "$dir"
cat > "$dir/README.md" <<EOF
# ${slug}

**Date:** ${date}

## What this is
(One-line description of the deliverable.)

## Inputs
- (List files from input/ or external sources used.)

## How to reproduce
(Commands / prompts used, in order.)
EOF

echo "Created $dir"
