#!/usr/bin/env bash
set -eu
url=$1
attempts=$2
page=$(mktemp)
trap 'rm -f "$page"' EXIT
for ((i=1; i<=attempts; ++i)); do
  if curl -fsS --max-time 12 -o "$page" "$url?sync=$REV-$GITHUB_RUN_ID-$i" &&
     cmp -s docs/index.html "$page"; then
    echo "$url matches $REV"
    if (( attempts > 1 )); then echo "- $url matches $REV" >> "$GITHUB_STEP_SUMMARY"; fi
    exit 0
  fi
  if (( i < attempts )); then sleep 10; fi
done
echo "$url does not match $REV" >&2
exit 1
