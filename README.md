# Forever Stacks

Source of [foreverstacks.com](https://foreverstacks.com): live auction house prices, flips and gold guides for WoW Forever.

## How it deploys

1. Changes land on `main`.
2. `.github/workflows/deploy.yml` runs `scripts/assemble.sh`, which
   - builds the app (`app/build.sh` -> one `index.html` served at `/`),
   - rebuilds the 178 search pages and `sitemap.xml` (`app/mkpages.js` -> `app/site/`),
   - copies static assets, the price data in `data/`, `static/.htaccess` and `static/404.html`.
3. The finished site is committed to the `live` branch.
4. Hostinger (hPanel, Advanced, GIT) tracks `live` with auto-deployment into `public_html`.

Never edit files on Hostinger directly; the next deploy overwrites them.

## Layout

| Path | What |
| --- | --- |
| `app/` | App source pieces, `build.sh`, `mkpages.js` (search pages), `mkog.js` (share images, needs Chrome; images are committed in `app/site/og/`) |
| `app/site/` | Generated search pages, maps, share images, `sitemap.xml`, `robots.txt` |
| `data/` | Price data the app reads: `data.json`, `history.json`, `meta.json`, `flips.json`, `fl/<house>.json`, `fp.json`, `flipmeta.json`, `fsprite.webp` |
| `static/` | `.htaccess` (https, no www, caching) and `404.html` |
| `scripts/assemble.sh` | Builds the public site into `public/` |

## Local build

```sh
sh scripts/assemble.sh public && (cd public && python3 -m http.server 8000)
```
