#!/bin/sh
# Forever Stacks build. fl.js goes inside app.js's block scope (after its first line).
# cssnav.js then lets the in-app links (<a data-nav>: tabs and pickers) share the <button> styles.
cd "$(dirname "$0")"
{ cat head.html; echo "<style>"; cat bis.css pas.css grow.css pa.css tabs.css farmgold.css trk.css share.css hero.css slimhead.css setbar.css blognav.css jumpbar.css rot.css; echo "</style>"; cat body.html; echo "<script>"; cat guides.js icons.js track.js farms.js mlocs.js cons.js ench.js iconimg.js specimg.js bisicon.js roticon.js rot/live.js gimg.js prof.js liveids.js proj.js; head -n 1 app.js; cat fl.js trk.js bisv.js rotv.js bisbp.js pas.js grow.js pa.js route.js share.js hdr.js setbar.js tcase.js blognav.js jumpbar.js pickrow.js; tail -n +2 app.js; echo "</script>"; } > dist/index.html && node cssnav.js dist/index.html && (echo '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'; cat dist/index.html) > dist/test.html
