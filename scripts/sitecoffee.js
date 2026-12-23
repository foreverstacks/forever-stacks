// "Buy us a coffee" on every built page: the pill in the bottom left corner and a one-line card above the follow banner
// (styles in app/coffee/coffee.css). Off while buyMeACoffeeUrl and kofiUrl in site.config.json are both empty.
// COFFEE_URL in the environment overrides the config, for local previews.
// Usage: node scripts/sitecoffee.js <built site folder>   (after sitefollow.js, before titlecase.js and assetver.js)
const fs = require('fs');
const path = require('path');
const out = process.argv[2] || 'public';
const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'site.config.json'), 'utf8'));
const url = (process.env.COFFEE_URL || cfg.buyMeACoffeeUrl || cfg.kofiUrl || '').trim();
if (!url) { console.log('sitecoffee: no tip page in site.config.json, skipped'); process.exit(0); }
// Validate so a typo can't break the site or inject markup.
if (!/^https:\/\/((www\.)?buymeacoffee\.com|ko-fi\.com)\/[A-Za-z0-9_.-]+\/?$/.test(url)) throw new Error('buyMeACoffeeUrl should look like https://buymeacoffee.com/yourpage');

const MUG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 11.5h1.5a2.75 2.75 0 0 1 0 5.5H17"/><path d="M8 3c-1 1.3 1 2.2 0 3.7M13 3c-1 1.3 1 2.2 0 3.7"/></svg>';
const link = where => `href="${url}" target="_blank" rel="noopener" data-coffee="${where}"`;
const PILL = `<a class="cfp" ${link('corner')} aria-label="Buy us a coffee">${MUG}<span class="cf-l">Buy us a coffee</span><span class="cf-s">Coffee</span></a>`;
const CARD = `<aside class="cfc" aria-label="Support Forever Stacks">${MUG}<p>Forever Stacks is free to use. If it helped you out, you can buy us a coffee to help cover the running costs.</p><a ${link('card')}>Buy us a coffee</a></aside>`;
// Count clicks in Google Analytics (event coffee_click, with where)
const COUNT = '<script>document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[data-coffee]");if(a&&window.gtag)gtag("event","coffee_click",{coffee_where:a.getAttribute("data-coffee")})})</script>';

fs.mkdirSync(path.join(out, 'assets'), { recursive: true });
fs.copyFileSync(path.join(__dirname, '..', 'app', 'coffee', 'coffee.css'), path.join(out, 'assets', 'coffee.css'));
let n = 0;
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { walk(p); continue; }
    if (!e.name.endsWith('.html')) continue;
    let h = fs.readFileSync(p, 'utf8');
    if (!h.includes('<footer class="wrap fsf"') || h.includes('/assets/coffee.css')) continue;
    const anchor = h.includes('<section class="fzd"') ? '<section class="fzd"' : '<footer class="wrap fsf"';
    h = h.replace(anchor, () => CARD + anchor)
      .replace(/<\/head>/i, () => '<link rel="stylesheet" href="/assets/coffee.css"></head>')
      .replace(/<\/body>/i, () => PILL + COUNT + '</body>');
    fs.writeFileSync(p, h); n++;
  }
})(out);
console.log(`sitecoffee: coffee button and card on ${n} pages`);
