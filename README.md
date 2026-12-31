# Forever Stacks

Source of [foreverstacks.com](https://foreverstacks.com): gold making guides, class guides and live auction house prices for WoW Forever.

## How it deploys

1. Changes land on `main`.
2. `.github/workflows/deploy.yml` runs `scripts/assemble.sh`, which
   - builds the app (`app/build.sh` -> `app/dist/index.html`),
   - rebuilds the farm spot, zone and trust pages (`app/mkpages.js` -> `app/site/`),
   - copies static assets, the price data in `data/`, `static/.htaccess` and `static/404.html`,
   - prerenders the app (`app/mkroutes.js`, headless Chrome): one real page per tab, class, spec, profession and raid
     (`/flips/`, `/bis/druid/balance/`, `/classes/mage/frost/` ...), each with its own title, description and canonical URL,
     plus `/assets/app.<hash>.css|js`, the sitemap entries and the `.htaccess` redirects from old addresses.
3. The finished site is committed to the `live` branch.
4. Hostinger (hPanel, Advanced, GIT) tracks `live` with auto-deployment into `public_html`.

Never edit files on Hostinger directly; the next deploy overwrites them.

## Layout

| Path | What |
| --- | --- |
| `app/` | App source pieces, `build.sh`, `mkpages.js` (search pages), `mkog.js` (share images, needs Chrome; images are committed in `app/site/og/`) |
| `app/cguide.js` | Extra sections for a class gold guide (farm picker, gold by level, step-by-step run, professions, changes, FAQ). Hunter is in this file; the other upgraded classes are in `app/cguides/`, one file per class. Never type today's price: `[[item id]]` shows the live price, `{m:method}` and `{f:farm id}` show the live gold an hour. Styles in `app/cguide.css` |
| `app/zoneguide.js` | The written guide on each zone page (`/zone/<zone>/`). Every zone in `farms.js` needs an entry, or the build stops. Never type prices or gold an hour in it |
| `app/specdiff.js` | What makes each spec's gold guide and enchant page its own: enchant picks that differ inside a shared list (`ESPX`), the spec comparison table, best farms per spec, and the folded rows for shared farms and enchants. Styles in `app/specdiff.css` |
| `app/item-pages.json` | Every item price page that has ever been published: `"id": [slug, name, level]`. Never delete a row (the page would become a 404). Level 0 = visitors only (noindex, not in the sitemap), 1 = in Google, 2 = in Google with the "Worth knowing" section, which needs an entry in `app/item-notes.js` |
| `app/site/` | Generated search pages, maps, share images, `sitemap.xml`, `robots.txt` |
| `data/` | Price data the app reads: `data.json`, `history.json`, `meta.json`, `flips.json`, `fl/<house>.json`, `fp.json`, `flipmeta.json`, `fsprite.webp` |
| `static/` | `.htaccess` (https, no www, caching) and `404.html` |
| `scripts/assemble.sh` | Builds the public site into `public/` |
| `scripts/profcheck.js` | Profession guide check, runs in every build. Compares each crafting step with `app/prof-facts.json` (read from the WoW Forever client): recipe exists, materials, skill range, and that recipes players start with are never sent to a trainer |
| `scripts/bischeck.js` | Gear list check, runs first in every build. Stops it if a pick doesn't fit its spec or isn't in `app/bis-reviewed.json` (add a pick there only after a guide for that exact spec names it) |

## Page addresses

The app switches tabs without reloading, but every view has its own address and Back/Forward work (`app/route.js`).
On foreverstacks.com the addresses are paths; in the claude.ai preview they stay `#hash` routes. Old `/#bis/...` links still open the right page.
Tabs and class/spec/profession/raid pickers are real `<a data-nav>` links; `app/cssnav.js` (run by `build.sh`) gives them the exact `<button>` styles,
so write CSS for `button` as usual.

## Local build

```sh
npm install --no-save --no-package-lock playwright && npx playwright install chromium
sh scripts/assemble.sh public && (cd public && python3 -m http.server 8000)
```
