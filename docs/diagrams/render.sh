#!/usr/bin/env bash
# Render (and optionally lint) the handbook diagrams.
# Usage: docs/diagrams/render.sh [dir|script ...] [--lint]
# Finds the diagrams-as-code library via $DIAGRAMS_AS_CODE (a checkout), an installed
# `diagrams-as-code` command, or an importable `diagrams_as_code` package.
set -euo pipefail
export PYTHONDONTWRITEBYTECODE=1
here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
lint=0
targets=()
for a in "$@"; do
  case "$a" in
    --lint) lint=1 ;;
    -h|--help) sed -n '2,5p' "${BASH_SOURCE[0]}"; exit 0 ;;
    *) targets+=("$a") ;;
  esac
done
[ ${#targets[@]} -eq 0 ] && targets=("$here")

if [ -n "${DIAGRAMS_AS_CODE:-}" ] && command -v uv >/dev/null 2>&1; then
  dac() { uv run --project "$DIAGRAMS_AS_CODE" diagrams-as-code "$@"; }
elif command -v diagrams-as-code >/dev/null 2>&1; then
  dac() { diagrams-as-code "$@"; }
elif python3 -c 'import diagrams_as_code' 2>/dev/null; then
  dac() { python3 -m diagrams_as_code "$@"; }
else
  echo "error: diagrams-as-code not found. Set DIAGRAMS_AS_CODE to a checkout of https://github.com/bsommers/diagrams-as-code (needs uv) or install the package." >&2
  exit 2
fi

status=0
for t in "${targets[@]}"; do
  if [ "$lint" -eq 1 ]; then
    dac lint "$t" || status=1
  else
    # scripts read catalog/repos.json relative to themselves; output lands beside each script
    dac render "$t" --format svg,png --theme cyber_slate || status=1
  fi
done
exit $status
