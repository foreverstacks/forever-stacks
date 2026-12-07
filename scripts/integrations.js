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
if (pubRaw) {
  head += `<meta name="google-adsense-account" content="ca-pub-${pubDigits}">\n` +
    `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-${pubDigits}" crossorigin="anonymous"></script>\n`;
}

// The app switches tabs with #hash links; count each tab change as a pageview.
const appTail = ga ? `<script>(function(){var last=location.hash;addEventListener('hashchange',function(){if(location.hash===last)return;last=location.hash;var tab=(location.hash.slice(1).split('/')[0])||'today';gtag('event','page_view',{page_location:location.href,page_title:'Forever Stacks - '+tab})})})()</script>\n` : '';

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

let n = 0;
for (const file of walk(out, [])) {
  let h = fs.readFileSync(file, 'utf8');
  const before = h;
  const isApp = path.resolve(file) === path.resolve(out, 'index.html');
  if (head) h = h.replace(/<\/head>/i, head + '</head>');
  if (isApp && !/<\/head>/i.test(before) && head) h = h.replace(/(<link rel="canonical"[^>]*>)/, '$1\n' + head);
  if (isApp) {
    // App footer: Blizzard credit line, plus community links when set.
    h = h.replace(/(<footer class="wrap">[\s\S]*?)(<\/footer>)/, (m, a, b) =>
      a + ` ${credit}` + (links.length ? ` <span class="fs-links">${links.join(' · ')}</span>` : '') + b);
    if (appTail) h = h.replace(/<\/body>/i, appTail + '</body>');
    if (appTail && !/<\/body>/i.test(h)) h += appTail;
  } else if (links.length) {
    // Static pages: add links to the footer nav.
    h = h.replace(/(<footer class="wrap"><nav>[\s\S]*?)(<\/nav>)/, (m, a, b) => a + links.join('') + b);
  }
  if (h !== before) { fs.writeFileSync(file, h); n++; }
}

if (pubRaw) fs.writeFileSync(path.join(out, 'ads.txt'), `google.com, pub-${pubDigits}, DIRECT, f08c47fec0942fa0\n`);

console.log(`integrations: ${n} pages updated; analytics ${ga ? 'on' : 'off'}, ads ${pubRaw ? 'on' : 'off'}, Ko-fi ${kofi ? 'on' : 'off'}, Discord ${discord ? 'on' : 'off'}`);
