#!/bin/sh
# Run a Python script from this folder inside packages/wizard/.venv (created on first use).
set -e
cd "$(dirname "$0")/.."
if [ ! -x .venv/bin/python ]; then
  echo "Creating Python virtualenv in packages/wizard/.venv" >&2
  python3 -m venv .venv
fi
.venv/bin/python -c "import fontTools, brotli" 2>/dev/null || .venv/bin/pip install -q -r scripts/requirements.txt
exec .venv/bin/python "$@"
