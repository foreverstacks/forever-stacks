// Adds analytics, ads, ads.txt and community links to every built page, from site.config.json.
// Each feature stays off while its value is empty, so this script is safe to run with a blank config.
// Usage: node scripts/integrations.js <built site folder>
const fs = require('fs');
const path = require('path');

const out = process.argv[2] || 'public';
const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'site.config.json'), 'utf8'));

const ga = (cfg.ga4MeasurementId || '').trim();
const pubRaw = (cfg.adsensePublisherId || '').trim();
const kofi = (cfg.kofiUrl || '').trim();
const discord = (cfg.discordInviteUrl || '').trim();

// Validate so a typo can't break the site or inject markup.
if (ga && !/^G-[A-Z0-9]{4,16}$/.test(ga)) throw new Error('ga4MeasurementId should look like G-XXXXXXXXXX');
const pubDigits = pubRaw.replace(/^(ca-)?pub-/, '');
if (pubRaw && !/^\d{10,20}$/.test(pubDigits)) throw new Error('adsensePublisherId should look like pub-1234567890123456');
if (kofi && !/^https:\/\/ko-fi\.com\/[A-Za-z0-9_]+\/?$/.test(kofi)) throw new Error('kofiUrl should look like https://ko-fi.com/yourpage');
if (discord && !/^https:\/\/(discord\.gg|discord\.com\/invite)\/[A-Za-z0-9-]+\/?$/.test(discord)) throw new Error('discordInviteUrl should look like https://discord.gg/abc123');

// Countries where ads and analytics cookies need consent first (EEA, UK, Switzerland).
const CONSENT_REGIONS = ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH'];

let head = '';
if (ga || pubRaw) {
  // Google Consent Mode v2: denied by default in consent regions until the Google consent banner (AdSense Privacy & messaging) records a choice.
  head += `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}` +
    `gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',region:${JSON.stringify(CONSENT_REGIONS)}});` +
    `gtag('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});</script>\n`;
}
if (ga) {
  head += `<script async src="https://www.googletagmanager.com/gtag/js?id=${ga}"></script>\n` +
    `<script>gtag('js',new Date());gtag('config','${ga}');</script>\n`;
}
// The account tag proves site ownership, so it goes on every page. The ad script is left off pages hidden from search (noindex).
let ads = '';
if (pubRaw) {
  head += `<meta name="google-adsense-account" content="ca-pub-${pubDigits}">\n`;
  ads = `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-${pubDigits}" crossorigin="anonymous"></script>\n`;
}

// The app changes pages with the History API; GA4's enhanced measurement counts those as pageviews on its own.

const links = [];
if (discord) links.push(`<a href="${discord}" rel="noopener" target="_blank">Join our Discord</a>`);
if (kofi) links.push(`<a href="${kofi}" rel="noopener" target="_blank">Support the site</a>`);
const credit = 'World of Warcraft and Blizzard Entertainment are trademarks or registered trademarks of Blizzard Entertainment, Inc.';

function walk(dir, list) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, list); else if (e.name.endsWith('.html')) list.push(p);
  }
  return list;
}

const HIDDEN = /<meta name="robots" content="[^"]*noindex/i;

let n = 0, adFree = 0;
for (const file of walk(out, [])) {
  let h = fs.readFileSync(file, 'utf8');
  const before = h;
  if (head) {
    const hidden = HIDDEN.test(h);
    if (ads && hidden) adFree++;
    const tags = head + (hidden ? '' : ads);
    if (/<\/head>/i.test(h)) h = h.replace(/<\/head>/i, tags + '</head>');
    else h = h.replace(/(<link rel="canonical"[^>]*>)/, '$1\n' + tags);
  }
  if (h.includes('<nav class="fsf-site"')) {
    // Site footer (scripts/sitefooter.js): community links join the Forever Stacks column; the Blizzard credit is already there.
    if (links.length) h = h.replace(/(<nav class="fsf-site"[\s\S]*?)(<\/nav>)/, (m, x, y) => x + links.join('') + y);
  } else if (/<footer class="wrap"><nav>/.test(h)) {
    // Static pages: links go in the footer nav (they already carry the Blizzard credit).
    if (links.length) h = h.replace(/(<footer class="wrap"><nav>[\s\S]*?)(<\/nav>)/, (m, x, y) => x + links.join('') + y);
  } else {
    // App pages: Blizzard credit line, plus community links when set.
    h = h.replace(/(<footer class="wrap">[\s\S]*?)(<\/footer>)/, (m, x, y) =>
      x + (x.includes('registered trademarks of Blizzard') ? '' : ` ${credit}`) + (links.length ? ` <span class="fs-links">${links.join(' · ')}</span>` : '') + y);
  }
  if (h !== before) { fs.writeFileSync(file, h); n++; }
}

if (pubRaw) fs.writeFileSync(path.join(out, 'ads.txt'), `google.com, pub-${pubDigits}, DIRECT, f08c47fec0942fa0\n`);

console.log(`integrations: ${n} pages updated; analytics ${ga ? 'on' : 'off'}, ads ${pubRaw ? `on (off on ${adFree} hidden pages)` : 'off'}, Ko-fi ${kofi ? 'on' : 'off'}, Discord ${discord ? 'on' : 'off'}`);
