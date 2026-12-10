#!/bin/sh
# Run from mpn-web with a checked-out mpn-demo (including its Mini Panel submodule).
set -eu
demo=$(realpath "$1")
: "${CHROME:?Set CHROME to Chromium or Chrome}"
export CHROME
version=$(git -C "$demo/mini-panel" describe --tags --exact-match)
MPN_VERSION=${version#v}
export MPN_VERSION
work=$(mktemp -d)
cleanup() {
    if [ -n "${demo_pid:-}" ]; then kill "$demo_pid" 2>/dev/null || true; fi
    if [ -n "${setup_pid:-}" ]; then kill "$setup_pid" 2>/dev/null || true; fi
    rm -rf "$work"
}
trap cleanup EXIT
sh "$demo/build.sh"
"$demo/mpn-demo" -listen 127.0.0.1:8790 -host localhost -secure=false >"$work/demo.log" 2>&1 &
demo_pid=$!
node --input-type=module -e '
    import { writeFileSync } from "node:fs";
    import { resolve } from "node:path";
    const [demo, out] = process.argv.slice(1);
    writeFileSync(out, JSON.stringify({ Replace: {
        [demo + "/mini-panel/cmd/setup-shot/main.go"]: resolve("scripts/setup-shot.go")
    } }));
' "$demo" "$work/overlay.json"
(cd "$demo/mini-panel" && go build -overlay "$work/overlay.json" -o "$work/setup-shot" ./cmd/setup-shot)
MPN_SETUP_KEY=$(node -e 'console.log(require("node:crypto").randomBytes(32).toString("base64url"))')
MPN_SHOT_KEY_FILE="$work/setup-key"
printf '%s\n' "$MPN_SETUP_KEY" >"$MPN_SHOT_KEY_FILE"
export MPN_SETUP_KEY MPN_SHOT_KEY_FILE
"$work/setup-shot" >"$work/setup.log" 2>&1 &
setup_pid=$!
for attempt in $(seq 1 20); do
    if curl -fsS http://127.0.0.1:8790/login >/dev/null && curl -fsS "http://127.0.0.1:8791/setup?t=$MPN_SETUP_KEY" >/dev/null; then break; fi
    if [ "$attempt" = 20 ]; then cat "$work/demo.log" "$work/setup.log"; exit 1; fi
    sleep 1
done
export MPN_BASE=http://127.0.0.1:8790 MPN_SETUP_BASE=http://127.0.0.1:8791
export MPN_USER=demo MPN_PASS=demo-mini-panel MPN_SITE=shop
capture() {
    MPN_LANGS="$1" node scripts/shoot-all.mjs &&
    MPN_LANGS="$1" node scripts/shoot-files.mjs
}
if [ -n "${MPN_LANGS:-}" ]; then
    capture "$MPN_LANGS"
else
    capture en,vi,zh,ja & a=$!
    capture ko,de,fr,es & b=$!
    capture pt,id,ru & c=$!
    capture tr,th,fil & d=$!
    rc=0
    for pid in "$a" "$b" "$c" "$d"; do wait "$pid" || rc=1; done
    test "$rc" = 0
fi
node scripts/og-images.mjs
