#!/usr/bin/env bash
# Deploy the Next.js app in frontend/ to Vercel (production).
# Prerequisites:
#   - A Vercel project linked to this repo (or create one and link).
#   - Environment variables (same as GitHub Actions secrets):
#       export VERCEL_TOKEN="..."
#       export VERCEL_ORG_ID="..."
#       export VERCEL_PROJECT_ID="..."
#
# Usage:
#   chmod +x scripts/deploy-vercel.sh
#   ./scripts/deploy-vercel.sh
#
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
cd "$ROOT/frontend"

for v in VERCEL_TOKEN VERCEL_ORG_ID VERCEL_PROJECT_ID; do
  if [[ -z "${!v:-}" ]]; then
    echo "error: $v is not set" >&2
    exit 1
  fi
done

export VERCEL_ORG_ID
export VERCEL_PROJECT_ID

exec npx vercel@latest pull --yes --environment=production --token="$VERCEL_TOKEN" &&
  npx vercel@latest build --token="$VERCEL_TOKEN" &&
  npx vercel@latest deploy --prebuilt --prod --token="$VERCEL_TOKEN"
