// Honest <lastmod> dates for sitemap-pages.xml: node scripts/lastmod.js <public dir>
// Run by scripts/assemble.sh once every page is final. Search engines ignore dates that change every day on every page, so a
// page gets a new date only when its words change. Prices, gold figures and counts move every hour and don't count.
// How: each page's words are hashed and compared with the previous deploy's list (assets/lastmod.json in PREV_ASSETS, which the
// deploy workflow fetches from the `live` branch). Same words = keeps its date, new words or a new page = today.
// Pages built around live prices (LIVE below) list different items every hour, so any date on them would be noise: they get none.
// A page we have never seen change has no date at all (lastmod is optional). The blog has its own sitemap with each article's `updated` date.
const fs=require("fs"),path=require("path"),crypto=require("crypto");
const OUT=path.resolve(process.argv[2]||"public"),SITE="https://foreverstacks.com",TODAY=new Date().toISOString().slice(0,10);
const V=1; // raise when words() changes: every page then keeps its date for that deploy instead of looking new
const sm=path.join(OUT,"sitemap-pages.xml"),ix=path.join(OUT,"sitemap.xml"),rec=path.join(OUT,"assets","lastmod.json");
const prevF=process.env.PREV_ASSETS&&path.join(process.env.PREV_ASSETS,"lastmod.json");
const LIVE=/^\/($|(flips|prices|items?|crafting-profits|classes|farm-spots)\/)/;
let prev=null;if(prevF&&fs.existsSync(prevF)){try{prev=JSON.parse(fs.readFileSync(prevF,"utf8"))}catch(e){console.log("lastmod: previous list not readable, starting over")}}
// The set of words on the page, without the shared header, footer and follow boxes, and without anything that holds a number
function words(html){const t=html.replace(/<(script|style|svg|head|header|nav|footer|template)\b[\s\S]*?<\/\1>/gi," ").replace(/<section[^>]*class="view" hidden>[\s\S]*?<\/section>/g," ")
 .replace(/<[^>]+>/g," ").replace(/&[a-z#0-9]+;/gi," ").toLowerCase();
 return [...new Set(t.split(/[^a-z0-9.,%'+-]+/).map(w=>w.replace(/^[^a-z0-9]+|[^a-z0-9]+$/g,"")).filter(w=>w&&!/\d/.test(w)))].sort().join(" ")}
const urls=[...fs.readFileSync(sm,"utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
const now={v:V,pages:{}};let changed=0,dated=0,live=0;
for(const u of urls){const p=u.slice(SITE.length);if(LIVE.test(p)){live++;continue}const f=path.join(OUT,p,"index.html");if(!fs.existsSync(f))throw new Error("lastmod: sitemap lists a page that was not built: "+p);
 const h=crypto.createHash("sha1").update(words(fs.readFileSync(f,"utf8"))).digest("hex").slice(0,12);
 const old=prev&&prev.pages[p];let d=null;
 if(prev){if(!old){d=TODAY;changed++}else if(prev.v===V&&old[0]!==h){d=TODAY;changed++}else d=old[1]||null}
 if(d)dated++;now.pages[p]=[h,d]}
fs.writeFileSync(rec,JSON.stringify(now));
const tag=d=>d?`<lastmod>${d}</lastmod>`:"";
fs.writeFileSync(sm,`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u=>`<url><loc>${u}</loc>${tag((now.pages[u.slice(SITE.length)]||[])[1])}</url>`).join("\n")}\n</urlset>\n`);
const last=Object.values(now.pages).map(x=>x[1]).filter(Boolean).sort().pop();
fs.writeFileSync(ix,fs.readFileSync(ix,"utf8").replace(/(<loc>[^<]*\/sitemap-pages\.xml<\/loc>)(<lastmod>[^<]*<\/lastmod>)?/,(m,l)=>l+tag(last)));
console.log(`lastmod: ${urls.length} pages (${live} price pages without a date), ${prev?changed+" new or changed since the last deploy":"no earlier list, so no dates yet"}, ${dated} with a date`);
