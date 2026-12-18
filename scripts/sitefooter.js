// One site-wide footer on every built page (the app's prerendered pages and the static farm, zone, item and trust pages):
// brand, link columns (guides, prices, and About us / Contact us / Privacy policy), and the fan-site + Blizzard trademark line.
// The app's own data note (how prices are read) is kept as the first line. Styles: app/site/assets/footer.css.
// Usage: node scripts/sitefooter.js <built site folder>   (run before integrations.js, which adds community links to .fsf-site)
const fs = require('fs');
const path = require('path');
const out = process.argv[2] || 'public';
const YEAR = new Date().getUTCFullYear();
const { SOCIAL, icon } = require('../app/social.js');
// "Follow us" row under the brand blurb: one icon button per profile in site.config.json
const FOLLOW = SOCIAL.length ? `<div class="fsf-follow"><span>Follow us</span><div class="fsf-soc">` +
  SOCIAL.map(s => `<a href="${s.url}" rel="noopener me" target="_blank" aria-label="Forever Stacks on ${s.name} (${s.handle})" title="${s.name} ${s.handle}">${icon(s, 'fsf-ic')}</a>`).join('') + `</div></div>` : '';

const COLS = [
  ['Prices', [['Today', '/'], ['Flips', '/flips/'], ['Item prices', '/items/'], ['Prices', '/prices/'], ['Weekly market report', '/market-report/']]],
  ['Guides', [['Blog', '/blog/'], ['Farm spots', '/farm-spots/'], ['All farm spots list', '/farms/'], ['Class gold guides', '/classes/'], ['BiS gear', '/bis/paladin/holy/'], ['Profession leveling', '/professions/mining/'], ['Raids', '/raids/barrow-deeps/']]],
  ['Forever Stacks', [['About us', '/about/'], ['Contact us', '/contact/'], ['Privacy policy', '/privacy/'], ['How we calculate', '/how-we-calculate/']]],
];

function footer(note) {
  const cols = COLS.map(([h, links], i) =>
    `<nav${i === 2 ? ' class="fsf-site"' : ''} aria-label="${h}"><h2>${h}</h2>${links.map(([n, u]) => `<a href="${u}">${n}</a>`).join('')}</nav>`).join('');
  return `<footer class="wrap fsf">${note ? `<p class="fsf-note">${note}</p>` : ''}` +
    `<div class="fsf-grid"><div class="fsf-brand"><a href="/" aria-label="Forever Stacks home"><img src="/wordmark.webp" alt="Forever Stacks" width="1200" height="235" loading="lazy"></a>` +
    `<p>Forever Stacks offers free gold-making guides and live auction house prices for World of Warcraft: Forever, with prices read from Blizzard every hour.</p>` +
    `<a class="fsf-mail" href="/contact/">Have a question or a correction? Contact us.</a>${FOLLOW}</div>${cols}</div>` +
    `<div class="fsf-legal"><span>© ${YEAR} Forever Stacks. This free fan site is not affiliated with or endorsed by Blizzard Entertainment.</span>` +
    `<span>World of Warcraft and Blizzard Entertainment are trademarks or registered trademarks of Blizzard Entertainment, Inc.</span></div></footer>`;
}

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
  const m = h.match(/<footer class="wrap">([\s\S]*?)<\/footer>/);
  if (!m) continue;
  // Static pages carry <nav>…</nav><p>fan-site line</p>: replaced whole. The app's footer is a plain data note: kept.
  const note = /^\s*<nav>/.test(m[1]) ? '' : m[1].trim();
  h = h.replace(m[0], () => footer(note));
  if (!h.includes('/assets/footer.css')) h = h.replace(/<\/head>/i, '<link rel="stylesheet" href="/assets/footer.css"></head>');
  fs.writeFileSync(file, h); n++;
}
console.log(`sitefooter: footer on ${n} pages`);
