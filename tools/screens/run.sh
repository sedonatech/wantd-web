#!/bin/sh
# Screenshot tests of the web app (wantd.sedonatech.uk/feed/): the guard
# first (nothing laid over the page outside the blocks, every presentation
# site photographed or explained), then every presented screen at every size
# (phone 390x844, tablet 820x1180, desktop 1440x900), light and dark, in
# English, French and Arabic, through the installed Google Chrome, headless.
#
#   tools/screens/run.sh                    everything
#   tools/screens/run.sh --only add-want    one screen (ids: screens.list.mjs)
#   tools/screens/run.sh --sizes tablet --themes dark --langs ar --jobs 4
#
# Writes ${SCREENS_OUT:-tools/screens/out}/web/: the pictures, manifest.json,
# inventory.json, run.json. Serves this worktree on a free port of 127.0.0.1
# for the run only, answers every network call with made-up data
# (fixtures.mjs) and refuses the rest: nothing reaches production, nothing
# keeps running after. Local tooling: node_modules and out are never in git,
# so never on the site.
set -eu
cd "$(dirname "$0")"
if [ ! -d "/Applications/Google Chrome.app" ] && ! command -v google-chrome >/dev/null 2>&1; then
  echo "run.sh: Google Chrome is needed (the run drives the installed Chrome, it downloads no browser)." >&2
  exit 2
fi
if [ ! -d node_modules/playwright-core ]; then
  PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm ci --no-audit --no-fund --silent
fi
node guard.mjs
exec node screens.mjs "$@"
