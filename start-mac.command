#!/bin/sh
cd "$(dirname "$0")"
command -v node >/dev/null || { echo "Install Node.js 22 LTS from https://nodejs.org"; exit 1; }
[ -x node_modules/.bin/vite ] || npm ci || exit 1
(sleep 6; open http://localhost:3016 2>/dev/null || xdg-open http://localhost:3016) &
npm run dev
