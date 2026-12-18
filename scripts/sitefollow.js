// Follow Forever Stacks on every built page (Dec 18, Jared picked A + C + D):
//  - writes /assets/follow.css and /assets/follow.js (app/follow/, with the profiles from site.config.json in front of the script)
//  - links both into every page; follow.js adds the header Follow (A) and the floating Follow button (C)
//  - puts the follow banner (D) right above the site footer
//  - static pages (no app .fabs) also get the app's floating Share and To the top buttons (/assets/fabs.css + fabs.js,
//    from app/follow/fabs-static.* and app/share.*), so the Follow / Share / To the top row is on every page
// Usage: node scripts/sitefollow.js <built site folder>   (after sitefooter.js, before titlecase.js and assetver.js)
const fs = require('fs');
const path = require('path');
const out = process.argv[2] || 'public';
const { SOCIAL, icon } = require('../app/social.js');
const src = path.join(__dirname, '..', 'app', 'follow');
if (!SOCIAL.length) { console.log('sitefollow: no social profiles in site.config.json, skipped'); process.exit(0); }

fs.mkdirSync(path.join(out, 'assets'), { recursive: true });
fs.copyFileSync(path.join(src, 'follow.css'), path.join(out, 'assets', 'follow.css'));
const data = SOCIAL.map(({ key, name, url, handle, blurb, d }) => ({ key, name, url, handle, blurb, d }));
fs.writeFileSync(path.join(out, 'assets', 'follow.js'), `var FZ_SOC=${JSON.stringify(data)};\n` + fs.readFileSync(path.join(src, 'follow.js'), 'utf8'));

const FABS_HTML = fs.readFileSync(path.join(__dirname, '..', 'app', 'body.html'), 'utf8').match(/<div class="fabs">[\s\S]*?<\/div>/)[0];
const app = path.join(__dirname, '..', 'app');
fs.writeFileSync(path.join(out, 'assets', 'fabs.css'), fs.readFileSync(path.join(src, 'fabs-static.css'), 'utf8') + '\n' + fs.readFileSync(path.join(app, 'share.css'), 'utf8'));
fs.writeFileSync(path.join(out, 'assets', 'fabs.js'), '(function(){\n' + fs.readFileSync(path.join(src, 'fabs-static.js'), 'utf8') + '\n' + fs.readFileSync(path.join(app, 'share.js'), 'utf8') + '\n})();\n');

const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const BAND = `<section class="fzd" aria-labelledby="fzdH"><img src="/logo.webp" alt="" width="150" height="150" loading="lazy">` +
  `<h2 id="fzdH">Join the Forever Stacks Crew</h2>` +
  `<p>Follow Forever Stacks for new farm spots, price spikes and quick WoW Forever gold tips the day we find them.</p>` +
  `<div class="fzd-g">${SOCIAL.map(s => `<a class="fz-${s.key}" href="${esc(s.url)}" target="_blank" rel="noopener me" data-fz="banner" data-net="${s.key}" aria-label="Follow Forever Stacks on ${esc(s.name)} (${esc(s.handle)})">${icon(s, 'fzd-ic')}${esc(s.name)} <small>${esc(s.handle)}</small></a>`).join('')}</div></section>`;

function walk(dir, list) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, list); else if (e.name.endsWith('.html')) list.push(p);
  }
  return list;
}
let n = 0, b = 0, s = 0;
for (const file of walk(out, [])) {
  let h = fs.readFileSync(file, 'utf8');
  if (!h.includes('<footer class="wrap fsf"') || h.includes('/assets/follow.js')) continue;
  h = h.replace('<footer class="wrap fsf"', () => { b++; return BAND + '<footer class="wrap fsf"'; });
  const fabs = !h.includes('class="fabs"');
  if (fabs) s++;
  h = h.replace(/<\/head>/i, () => (fabs ? '<link rel="stylesheet" href="/assets/fabs.css">' : '') + '<link rel="stylesheet" href="/assets/follow.css"></head>');
  h = h.replace(/<\/body>/i, () => (fabs ? FABS_HTML + '<script src="/assets/fabs.js" defer></script>' : '') + '<script src="/assets/follow.js" defer></script></body>');
  fs.writeFileSync(file, h); n++;
}
console.log(`sitefollow: follow buttons on ${n} pages, banner on ${b}, Share and To the top added to ${s} static pages`);
