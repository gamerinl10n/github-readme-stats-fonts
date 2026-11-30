#!/usr/bin/env bash
set -euo pipefail
archive="$(mktemp)"
trap 'rm -f "$archive"' EXIT
curl --fail --silent --show-error --location --max-time 30 https://www.cookierunfont.com/static/download/CookieRunFont_TTF.zip --output "$archive"
echo "895a9d4e21cc08e2bb00a62a7e01fe8e96782518d16309dc51efc8a3707e29e2  $archive" | sha256sum --check
mkdir -p .card-fonts
unzip -p "$archive" 'CookieRunFont_TTF/CookieRun Regular.ttf' > .card-fonts/CookieRun-Regular.ttf
unzip -p "$archive" 'CookieRunFont_TTF/CookieRun Bold.ttf' > .card-fonts/CookieRun-Bold.ttf
