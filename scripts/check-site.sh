#!/usr/bin/env bash
set -eu
url=$1
attempts=$2
page=$(mktemp)
trap 'rm -- "$page" "$page.headers"' EXIT
touch "$page.headers"
check_source() {
  [[ "$url" != "https://easy-series.zkf15138.workers.dev/" ]] ||
    grep -Eiq '^x-easy-series-source: kv[[:space:]]*$' "$page.headers"
}
for ((i=1; i<=attempts; ++i)); do
  if curl -fsS --max-time 12 -D "$page.headers" -o "$page" "$url?sync=$REV-$GITHUB_RUN_ID-$i" &&
     check_source && cmp -s docs/index.html "$page"; then
    echo "$url matches $REV"
    if (( attempts > 1 )); then echo "- $url matches $REV" >> "$GITHUB_STEP_SUMMARY"; fi
    exit 0
  fi
  if (( i < attempts )); then sleep 10; fi
done
echo "$url does not match $REV" >&2
exit 1
