#!/usr/bin/env bash
# Sync the version into every manifest this project has. Missing files are skipped.
# Called by cog's pre_bump_hooks with the target version.
set -euo pipefail

version="${1:?usage: sync_version.sh <version>}"

set_version_json() {
    sed -i -E '0,/"version"[[:space:]]*:[[:space:]]*"[^"]*"/s//"version": "'"$version"'"/' "$1"
}

if [ -f package.json ]; then
    set_version_json package.json
fi

echo "synced version $version"
