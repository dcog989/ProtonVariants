#!/usr/bin/env bash
# Sync the version into every manifest this project has, or with --check verify
# that they already match. Missing files are skipped.
# Called by cog's pre_bump_hooks with the target version, and by the release
# workflow to reject a tag that disagrees with the project version.
set -euo pipefail

usage="usage: sync_version.sh [--check] <version>"
mode=sync
if [ "${1:-}" = "--check" ]; then
    mode=check
    shift
fi
version="${1:?$usage}"

json_version() {
    grep -m1 -oE '"version"[[:space:]]*:[[:space:]]*"[^"]*"' "$1" | sed -E 's/.*"([^"]*)"$/\1/' || true
}

set_version_json() {
    sed -i -E '0,/"version"[[:space:]]*:[[:space:]]*"[^"]*"/s//"version": "'"$version"'"/' "$1"
}

if [ -f package.json ]; then
    if [ "$mode" = check ]; then
        current="$(json_version package.json)"
        if [ "$current" != "$version" ]; then
            printf 'version mismatch: package.json has "%s", expected "%s"\n' "$current" "$version" >&2
            exit 1
        fi
    else
        set_version_json package.json
    fi
fi

if [ "$mode" = check ]; then
    echo "versions match $version"
else
    echo "synced version $version"
fi
