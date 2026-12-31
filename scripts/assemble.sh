#!/bin/sh
# Builds the public site into $1 (default: public): the app (one prerendered page per tab, class, spec,
# profession and raid), the farm and zone pages, static assets and price data.
set -e
cd "$(dirname "$0")/.."
OUT="${1:-public}"
rm -rf "$OUT"; mkdir -p "$OUT"
# 0. Gear lists: stops the build if a pick doesn't fit its spec or was never checked against a guide for it
node scripts/bischeck.js
# 0b. Profession guides: stops the build if a step disagrees with the game files (app/prof-facts.json)
node scripts/profcheck.js
# 1. The app (app/build.sh writes app/dist/index.html)
mkdir -p app/dist
# Rotations & Talents data (app/rot/ -> app/rotd/ and app/rot/live.js); fails the build on any invalid talent build or guide
node app/mkrot.js
sh app/build.sh
# 2. Farm spot and zone pages, trust pages, sitemap, share images, maps (app/mkpages.js rebuilds app/site)
node app/mkpages.js
cp -r app/site/. "$OUT/"
rm -f "$OUT/og-tpl.html" "$OUT/og-list.json"
# 3. Static assets the app loads by relative path
cp app/bis.json app/pa-data.json app/pa-icons.webp app/bis-icons.webp app/emb-alliance.webp app/emb-horde.webp app/logo.webp "$OUT/"
cp -r app/pa "$OUT/pa"
cp -r app/rotd "$OUT/rotd"
# 4. Price data (data/ in main; the hourly collector will keep these fresh)
cp -r data/. "$OUT/"
# 5. Server config and error page
cp static/.htaccess static/404.html "$OUT/"
# Contact form handler (PHP on Hostinger): /contact/send.php
cp static/contact-send.php "$OUT/contact/send.php"
# Browser tab, home screen and app icons (favicon.ico at the root is what browsers ask for first)
cp static/apple-touch-icon-precomposed.png static/favicon.ico static/favicon.png static/favicon-16x16.png static/favicon-32x32.png static/apple-touch-icon.png static/site.webmanifest "$OUT/"
cp -r static/icons "$OUT/icons"
cp -r static/brand "$OUT/brand"
# Search engine verification files (google*.html, BingSiteAuth.xml) go in static/ too
for f in static/google*.html static/BingSiteAuth.xml; do [ -f "$f" ] && cp "$f" "$OUT/"; done
true
# 6. The app's pages: / plus /flips/, /bis/druid/balance/ ... prerendered in headless Chrome,
#    with the app's CSS and JS split into cached files under /assets/; adds them to sitemap.xml and the redirects to .htaccess
node app/mkroutes.js "$OUT"
# Site search index (/search.json) from the items, recipes and farm spots mkpages listed, plus every page heading
node scripts/searchindex.js "$OUT"
# Share preview cards (og/item-<slug>.jpg) with each item's price, for links pasted in Discord, Reddit and X
node scripts/ogitems.js "$OUT"
# Share cards for blog articles (og/blog-<slug>.jpg) and the blog landing and categories (og/blog.jpg)
node scripts/ogblog.js "$OUT"
# The app's header (wordmark, house chip, search, 12 icon tabs) on the static farm, zone and item pages
node scripts/statichead.js "$OUT"
# One footer on every page: link columns plus About us, Contact us and Privacy policy
node scripts/sitefooter.js "$OUT"
# Follow Forever Stacks: header Follow, floating Follow button and the banner above the footer (app/follow/)
node scripts/sitefollow.js "$OUT"
# Buy me a coffee: the corner pill and the card above the follow banner (app/coffee/; off while the link is empty)
node scripts/sitecoffee.js "$OUT"
# Headings in Title Case (small words like "in" and "for" stay lowercase), on every page (app/tcase.js)
node scripts/titlecase.js "$OUT"
# 7. Analytics, ads, ads.txt and community links from site.config.json (each off while its value is empty)
node scripts/integrations.js "$OUT"
# 8. Content hash on /assets/*.js and *.css links so a changed file is never served from an old cache
node scripts/assetver.js "$OUT"
# Sitemap dates: a page gets a new <lastmod> only when its words change, not when prices move
node scripts/lastmod.js "$OUT"
# 9. Fail on broken links in blog articles (other pages: warnings)
node scripts/checklinks.js "$OUT"
echo "assembled $(find "$OUT" -type f | wc -l) files into $OUT"
