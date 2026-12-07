#!/bin/sh
# Forever Hoard build. fl.js goes inside app.js's block scope (after its first line).
cd "$(dirname "$0")"
{ cat head.html; echo "<style>"; cat bis.css pas.css grow.css pa.css tabs.css farmgold.css; echo "</style>"; cat body.html; echo "<script>"; cat guides.js icons.js track.js farms.js mlocs.js cons.js ench.js iconimg.js specimg.js bisicon.js gimg.js prof.js proj.js; head -n 1 app.js; cat fl.js bisv.js bisbp.js pas.js grow.js pa.js; tail -n +2 app.js; echo "</script>"; } > dist/index.html && (echo '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'; cat dist/index.html) > dist/test.html
