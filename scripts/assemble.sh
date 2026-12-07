#!/bin/sh
# Builds the public site into $1 (default: public): the app at /, the search pages, static assets and price data.
set -e
cd "$(dirname "$0")/.."
OUT="${1:-public}"
rm -rf "$OUT"; mkdir -p "$OUT"
# 1. The app (app/build.sh writes app/dist/index.html)
mkdir -p app/dist
sh app/build.sh
{ printf '%s\n' '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="canonical" href="https://foreverstacks.com/">'
  cat app/dist/index.html
  # The Refresh button starts a Claude task and only works inside claude.ai; on the public site prices refresh on their own.
  printf '%s\n' '<script>(function(){var b=document.getElementById("refreshBtn");if(b&&!/claude/.test(location.hostname))b.hidden=true})()</script>'
} > "$OUT/index.html"
# 2. Search pages, sitemap, share images, maps (app/mkpages.js rebuilds app/site from the same data)
node app/mkpages.js
cp -r app/site/. "$OUT/"
rm -f "$OUT/og-tpl.html" "$OUT/og-list.json"
# 3. Static assets the app loads by relative path
cp app/bis.json app/pa-data.json app/pa-icons.webp app/bis-icons.webp app/emb-alliance.webp app/emb-horde.webp "$OUT/"
cp -r app/pa "$OUT/pa"
# 4. Price data (data/ in main; the hourly collector will keep these fresh)
cp -r data/. "$OUT/"
# 5. Server config and error page
cp static/.htaccess static/404.html "$OUT/"
# Search engine verification files (google*.html, BingSiteAuth.xml) go in static/ too
for f in static/google*.html static/BingSiteAuth.xml; do [ -f "$f" ] && cp "$f" "$OUT/"; done
true
# 6. Analytics, ads, ads.txt and community links from site.config.json (each off while its value is empty)
node scripts/integrations.js "$OUT"
echo "assembled $(find "$OUT" -type f | wc -l) files into $OUT"
