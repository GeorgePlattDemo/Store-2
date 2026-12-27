#!/usr/bin/env bash
# From sibling checkouts with Node 24, Python 3.12 and the pinned Program validators
# openapi-spec-validator==0.9.0 PyYAML==6.0.3 jsonschema==4.26.0
# Run npm ci --ignore-scripts in new-system for the separate System bridge.
set -euo pipefail
cd "$(dirname "$0")/.."
export STORE_ROOT="$PWD/store-one"
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
export STB_CAPTURES="$work/traffic.ndjson"
python3 3d-solutions-program/tools/check_program.py
python3 3d-solutions-program/tools/storeport.py --store store-one
(
 cd store-one
 node --test 20-runtime/tests/*.test.mjs
 SYSTEM_ROOT="$PWD/../new-system" node --test 20-manufacturing-verification/check.test.mjs 38-integration/*.test.mjs
 python3 -B 13-verification/check.py
)
(
 cd user-1
 npm test
 for script in alcove-e2e scope-e2e wood-e2e wood-http guest-http cluster-http; do
 node "05-verification/integration/$script.mjs"
 done
)
node store-one/20-runtime/scripts/build-wood.mjs "$work/wood"
STORE_ROOT="$work/wood" node user-1/05-verification/integration/wood-http.mjs
node Store-2/verify.mjs
python3 3d-solutions-program/tools/storeport.py --captures "$STB_CAPTURES"
sed -n '/^```python$/,/^```$/p' Store-2/DECK-CASE.md | sed '1d;$d' | python3
