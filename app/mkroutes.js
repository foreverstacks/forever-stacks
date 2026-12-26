// mkroutes.js: gives every tab, class, spec, profession and raid of the app its own crawlable page.
// Usage (from scripts/assemble.sh, after the app is built and the public folder is filled): node app/mkroutes.js public
// 1. Splits app/dist/index.html into a small page shell plus /assets/app.<hash>.css and /assets/app.<hash>.js
//    (cached once by the browser instead of 1.6 MB inline on every page).
// 2. Opens every route of the app in headless Chrome, takes the rendered tab content, and writes it into
//    public/<route>/index.html with that page's own title, description, canonical address and breadcrumbs.
//    The app then starts on top of it exactly as before, so the page looks the same; search engines get real HTML.
// 3. Adds the routes to sitemap.xml and writes the redirects for old addresses into .htaccess.
// Chrome: Playwright's own if installed (require("playwright")), else playwright-core with CHROME_PATH or /usr/bin/google-chrome.
const SAMEAS=require("./social.js").sameAs;
const {GAME,webPage}=require("./game.js");
const fs=require("fs"),vm=require("vm"),path=require("path"),http=require("http"),crypto=require("crypto");
const D=__dirname,OUT=path.resolve(process.argv[2]||"public"),SITE="https://foreverstacks.com",TODAY=new Date().toISOString().slice(0,10);
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* ---------- data and the route helpers shared with the app (route.js) ---------- */
const ctx={IIMG:{},INAME:{},TABIMG:{},SPIMG:{},CLSIMG:{},GIMG:{}};vm.createContext(ctx);
for(const f of ["guides.js","farms.js","cons.js","ench.js","prof.js"])vm.runInContext(fs.readFileSync(path.join(D,f),"utf8").replace(/^(const|let) /gm,"var "),ctx);
const grab=(file,name)=>{const s=fs.readFileSync(path.join(D,file),"utf8");const i=s.indexOf("const "+name+"=");if(i<0)throw new Error(name);let j=s.indexOf("=",i)+1,depth=0,k=j;for(;k<s.length;k++){const ch=s[k];if("[{(".includes(ch))depth++;else if("]})".includes(ch))depth--;else if(ch===";"&&depth===0)break;else if(ch==='"'){k++;while(s[k]!=='"'){if(s[k]==="\\")k++;k++}}}return vm.runInContext("("+s.slice(j,k)+")",ctx)};
ctx.TRAIDS=grab("grow.js","TRAIDS");ctx.PA_ORDER=grab("pa.js","PA_ORDER");
vm.runInContext(fs.readFileSync(path.join(D,"rot","live.js"),"utf8").replace(/^(const|let) /gm,"var "),ctx);
vm.runInContext(fs.readFileSync(path.join(D,"route.js"),"utf8").replace(/^(const|let) /gm,"var "),ctx);
const {CLASSES,CCLS,PROF,TRAIDS,PA_ORDER,RSEG,rslug,R_BDEF,rMeta,hToPath,ESPK}=ctx;
const BIS=JSON.parse(fs.readFileSync(path.join(D,"bis.json"),"utf8"));
const meta=h=>rMeta(h,{CLASSES,CCLS,PROF,TRAIDS});

/* ---------- every page ---------- */
const ROUTES=["today","flip","prices",...CCLS.map(c=>"cons/"+c[0]),...ESPK.map(x=>"ench/"+x.c+"/"+x.k),...BIS.specs.map(s=>"bis/"+s.k),"rot",...[...new Set(Object.keys(ctx.ROT_LIVE).map(k=>k.split("/")[0]))].map(c=>"rot/"+c),...Object.keys(ctx.ROT_LIVE).map(k=>"rot/"+k),
 ...Object.keys(TRAIDS).map(k=>"raids/"+k),...PA_ORDER.map(p=>"profit/"+p),"classes",...CLASSES.flatMap(C=>["classes/"+C.id,...C.specs.map(s=>"classes/"+C.id+"/"+rslug(s.name))]),
 ...PROF.map(p=>"prof/"+p.id),"atlas","passive"];
const addr=h=>hToPath(h).replace(/[?#].*$/,"");
const TABN={today:"Today",flip:"Flips",prices:"Prices",cons:"Consumables",ench:"Enchants",bis:"BiS Gear",rot:"Rotations & Talents",raids:"Raids",profit:"Crafting Profits",classes:"Class Gold Guides",prof:"Profession Leveling",atlas:"Farm Spots",passive:"Spending Guide"};
function crumbs(h){const [t,a,b]=h.split("/");if(t==="today")return [["Forever Stacks","/"]];const L=[["Forever Stacks","/"]];
 if(t==="classes"){L.push(["Class Gold Guides","/classes/"]);if(a){const C=CLASSES.find(c=>c.id===a);L.push([C.name,"/classes/"+a+"/"]);if(b)L.push([C.specs.find(s=>rslug(s.name)===b).name,addr(h)])}return L}
 if(t==="rot"){L.push(["Rotations & Talents","/rotations/"]);if(a){L.push([CCLS.find(c=>c[0]===a)[1],"/rotations/"+a+"/"]);const k=h.split("/").slice(1).join("/");if(b&&ctx.ROT_LIVE[k])L.push([ctx.ROT_LIVE[k][3]+" "+ctx.ROT_LIVE[k][5],addr(h)])}return L}
 L.push([meta(h).h1,addr(h)]);return L}

/* ---------- 1. shell + external assets ---------- */
const built=fs.readFileSync(path.join(D,"dist","index.html"),"utf8");
const cut=built.indexOf('<header class="top">');if(cut<0)throw new Error("no <header class=top> in dist/index.html");
let head=built.slice(0,cut),body=built.slice(cut);
const css=[];head=head.replace(/<style>([\s\S]*?)<\/style>/g,(m,c)=>{css.push(c);return ""});body=body.replace(/<style>([\s\S]*?)<\/style>/g,(m,c)=>{css.push(c);return ""});
const sm=/<script>([\s\S]*)<\/script>/.exec(body);if(!sm)throw new Error("no app script");const js=sm[1];body=body.slice(0,sm.index)+"@@APPJS@@"+body.slice(sm.index+sm[0].length);
// url(...) inside the CSS file resolves from /assets/, so point relative images (bis-icons.webp, pa-icons.webp) at the site root
for(let i=0;i<css.length;i++)css[i]=css[i].replace(/url\((["']?)(?!data:|https?:|\/|#)([^"')]+)\1\)/g,(m,q,u)=>`url(${q}/${u}${q})`);
const hash=s=>crypto.createHash("sha1").update(s).digest("hex").slice(0,10);
const cssName=`assets/app.${hash(css.join("\n"))}.css`,jsName=`assets/app.${hash(js)}.js`;
fs.mkdirSync(path.join(OUT,"assets"),{recursive:true});
fs.writeFileSync(path.join(OUT,cssName),css.join("\n"));fs.writeFileSync(path.join(OUT,jsName),js);
// Keep the script and CSS of the last few deploys. A browser or the CDN can hold a page for 5 minutes (and phones restore
// old tabs for longer); if that page's /assets/app.<old>.js were gone, the app would not start and tabs would do nothing.
// PREV_ASSETS = the assets folder of the site being replaced (the deploy workflow fetches it from the `live` branch).
// scrub: older copies had a personal name in their code comments; it is matched by hash so the name is not written here.
const scrub=t=>t.replace(/[A-Z][a-z]{4}(?![a-z])/g,w=>require("crypto").createHash("sha256").update(w.toLowerCase()).digest("hex").startsWith("27d300fe53b3b94f")?"owner":w);
{const KEEP=8,prev=process.env.PREV_ASSETS,histF=path.join(OUT,"assets","app-history.json");let hist=[];
 if(prev&&fs.existsSync(path.join(prev,"app-history.json"))){try{hist=JSON.parse(fs.readFileSync(path.join(prev,"app-history.json"),"utf8"))}catch(_){hist=[]}}
 else if(prev&&fs.existsSync(prev))hist=[fs.readdirSync(prev).filter(f=>/^app\.[0-9a-f]+\.(css|js)$/.test(f)).map(f=>"assets/"+f)]; // first deploy with this list
 hist=hist.filter(x=>Array.isArray(x)&&!(x[0]===cssName&&x[1]===jsName)).slice(-(KEEP-1));
 for(const pair of hist)for(const f of pair){const src=path.join(prev,path.basename(f)),dst=path.join(OUT,f);if(/^assets\/app\.[0-9a-f]+\.(css|js)$/.test(f)&&fs.existsSync(src)&&!fs.existsSync(dst))fs.writeFileSync(dst,scrub(fs.readFileSync(src,"utf8")))}
 hist.push([cssName,jsName]);fs.writeFileSync(histF,JSON.stringify(hist))}
// the per-page tags are written fresh for every page
head=head.replace(/<title>[\s\S]*?<\/title>\s*/,"").replace(/<meta name="description"[^>]*>\s*/,"").replace(/<link rel="canonical"[^>]*>\s*/,"")
 .replace(/<meta property="og:(title|description|url|type)"[^>]*>\s*/g,"").replace(/<meta name="claude:[^>]*>\s*/g,"");
// in-page links and fetches are relative ("data.json", "emb-horde.webp"): resolve them from the site root on every page
const HIDE_REFRESH='<script>(function(){var b=document.getElementById("refreshBtn");if(b&&!/claude/.test(location.hostname))b.hidden=true})()</script>';
function pageHtml(h,view){const M=meta(h),u=SITE+addr(h),[t]=h.split("/");const tab=t;
 const ld=[{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:crumbs(h).map(([n,p],i)=>({"@type":"ListItem",position:i+1,name:n,item:SITE+p}))},webPage(M.title,M.desc,u,t==="today"?"WebPage":t==="atlas"||t==="flip"||t==="prices"?"CollectionPage":"WebPage")];
 if(t==="today")ld.push({"@context":"https://schema.org","@type":"WebSite",name:"Forever Stacks",alternateName:"Forever Stacks WoW Forever gold making and class guides",description:"The best WoW Forever gold farming resources, class tools and tips, profession guides, and live AH prices on all 24 auction houses, plus AH flips, BiS gear, consumables and enchants.",url:SITE+"/",about:GAME},{"@context":"https://schema.org","@type":"Organization",name:"Forever Stacks",url:SITE+"/",logo:SITE+"/brand/fs-icon-512.png",...(SAMEAS.length?{sameAs:SAMEAS}:{})});
 let b=body;
 // the right tab selected and its view shown before the script runs
 b=b.replace(/(<a role="tab" data-nav data-tab="(\w+)" href="[^"]*" aria-selected=")(true|false)"/g,(m,pre,tt)=>pre+(tt===tab)+'"');
 b=b.replace(/<section id="v-(\w+)" class="view"( hidden)?>([\s\S]*?)<\/section>/g,(m,v,hid,inner)=>v===tab?`<section id="v-${v}" class="view">${view}</section>`:`<section id="v-${v}" class="view" hidden>${v===tab?"":inner}</section>`);
 b=b.replace("@@APPJS@@",`<script>window.FS_PATHS=true</script><script src="/${jsName}" onerror="try{var t=+sessionStorage.fsr||0;if(Date.now()-t>60000){sessionStorage.fsr=Date.now();location.reload()}}catch(e){}"></script>${HIDE_REFRESH}`);
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><base href="/">
<title>${esc(M.title)}</title><meta name="description" content="${esc(M.desc)}"><link rel="canonical" href="${u}">
<meta property="og:type" content="${t==="today"?"website":"article"}"><meta property="og:title" content="${esc(M.title)}"><meta property="og:description" content="${esc(M.desc)}"><meta property="og:url" content="${u}">
${head.trim()}
<link rel="stylesheet" href="/${cssName}">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g,"\\u003c")}</script>
</head><body${tab!=="today"?' class="slim"':""} data-ph="${esc(M.h1)}">
${b}
</body></html>
`}

/* ---------- 2. prerender ---------- */
const MIME={".html":"text/html",".js":"application/javascript",".css":"text/css",".json":"application/json",".webp":"image/webp",".png":"image/png",".jpg":"image/jpeg",".svg":"image/svg+xml",".xml":"application/xml",".txt":"text/plain"};
const SHELL=pageHtml("today","");
function serve(){return new Promise(res=>{const srv=http.createServer((q,r)=>{const p=decodeURIComponent(q.url.split("?")[0]);const f=path.join(OUT,p);
 if(f.startsWith(OUT)&&fs.existsSync(f)&&fs.statSync(f).isFile()){r.writeHead(200,{"Content-Type":MIME[path.extname(f)]||"application/octet-stream"});fs.createReadStream(f).pipe(r);return}
 r.writeHead(200,{"Content-Type":"text/html"});r.end(SHELL)});srv.listen(0,"127.0.0.1",()=>res(srv))})}
async function launch(){let pw;try{pw=require("playwright");return await pw.chromium.launch()}catch(e){pw=require("playwright-core");return await pw.chromium.launch({executablePath:process.env.CHROME_PATH||"/usr/bin/google-chrome",args:["--no-sandbox"]})}}
// Images the app draws from inline data (icons) stay as they are; a page is only checked for size here.
(async()=>{const srv=await serve(),port=srv.address().port;const br=await launch();const ctxb=await br.newContext({viewport:{width:1280,height:900}});
 await ctxb.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort()); // no fonts/analytics from the outside world while building
 const pg=await ctxb.newPage();const errs=[];pg.on("pageerror",e=>errs.push(e.message));
 let n=0,bytes=0;const fail=[];
 for(const h of ROUTES){const [t]=h.split("/");const url=`http://127.0.0.1:${port}${hToPath(h)}`;
  await pg.goto(url,{waitUntil:"networkidle"});
  try{await pg.waitForFunction(t=>{const v=document.getElementById("v-"+t);return v&&!v.hidden&&v.innerHTML.length>200&&!v.querySelector(".loading")},t,{timeout:20000})}catch(e){fail.push(h+": view did not finish rendering")}
  await pg.waitForTimeout(150);
  const got=await pg.evaluate(()=>({h:(window.FS_ROUTE_CHECK=1,document.querySelector(".view:not([hidden])")?.id||""),html:document.querySelector(".view:not([hidden])")?.innerHTML||"",loc:location.pathname}));
  if(got.h!=="v-"+t)fail.push(`${h}: opened ${got.h} at ${got.loc}`);
  if(got.loc!==addr(h))fail.push(`${h}: the app moved to ${got.loc} instead of ${addr(h)}`);
  const html=pageHtml(h,got.html);const file=path.join(OUT,addr(h),"index.html");fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,html);
  n++;bytes+=html.length;await pg.evaluate(()=>localStorage.clear())}
 await br.close();srv.close();
 if(errs.length)fail.push("script errors: "+[...new Set(errs)].slice(0,5).join(" | "));
 if(fail.length){console.error("mkroutes: "+fail.length+" problem(s):\n "+fail.join("\n "));process.exit(1)}

 /* ---------- 3. sitemap + redirects ---------- */
 const sm=path.join(OUT,"sitemap-pages.xml");const old=fs.existsSync(sm)?[...fs.readFileSync(sm,"utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]):[];
 const all=[...new Set([...ROUTES.map(h=>SITE+addr(h)),...old.filter(u=>!/\/(farm-atlas|tracked-items|profit-assistant)\//.test(u)&&!/\/enchants\/[a-z]+\/$/.test(u))])];
 fs.writeFileSync(sm,`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${all.map(u=>`<url><loc>${u}</loc><lastmod>${TODAY}</lastmod></url>`).join("\n")}\n</urlset>\n`);
 // sitemap.xml = the index: sitemap-pages.xml (app, farm, zone, item and trust pages) and sitemap-blog.xml (blog, with each article's real date)
 const blogSm=path.join(OUT,"sitemap-blog.xml");const blogLast=fs.existsSync(blogSm)?[...fs.readFileSync(blogSm,"utf8").matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map(m=>m[1]).sort().pop():null;
 const blogHas=fs.existsSync(blogSm)&&/<url>/.test(fs.readFileSync(blogSm,"utf8"));if(fs.existsSync(blogSm)&&!blogHas)fs.rmSync(blogSm);
 fs.writeFileSync(path.join(OUT,"sitemap.xml"),`<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n<sitemap><loc>${SITE}/sitemap-pages.xml</loc><lastmod>${TODAY}</lastmod></sitemap>\n${blogHas?`<sitemap><loc>${SITE}/sitemap-blog.xml</loc><lastmod>${blogLast}</lastmod></sitemap>\n`:""}</sitemapindex>\n`);
 const R=[];const rr=(from,to)=>R.push(`RewriteRule ^${from}$ ${to} [L,R=301]`);
 // tab roots that always show one class/profession/raid go to the default one
 rr("consumables/?","/consumables/paladin/");rr("enchants/?","/enchants/paladin/holy/");rr("bis/?","/bis/paladin/holy/");rr("raids/?","/raids/barrow-deeps/");rr("crafting-profits/?","/crafting-profits/alchemy/");rr("professions/?","/professions/mining/");
 for(const c of CCLS)rr(`bis/${c[0]}/?`,`/bis/${c[0]}/${R_BDEF[c[0]]}/`);
 // Enchants got one page per spec on Dec 21: the old class pages go to that class's default spec
 // Rotations & Talents: a spec address opens its first guide; classes without a guide yet go to the guide list
 {const RL=Object.keys(ctx.ROT_LIVE),seen=new Set();for(const k of RL){const [c,sp]=k.split("/");if(!seen.has(c+"/"+sp)){seen.add(c+"/"+sp);rr(`rotations/${c}/${sp}/?`,`/rotations/${k}/`)}}
  for(const c of CCLS)if(!RL.some(k=>k.startsWith(c[0]+"/")))rr(`rotations/${c[0]}(/.*)?`,"/rotations/")}
 for(const c of CCLS)rr(`enchants/${c[0]}/?`,`/enchants/${c[0]}/${R_BDEF[c[0]]}/`);
 // tab addresses renamed Dec 10 (owner): Tracked items -> Prices, Profit Assistant -> Crafting Profits, Farm atlas -> Farm Spots
 rr("tracked-items/?","/prices/");rr("profit-assistant/?","/crafting-profits/alchemy/");rr("profit-assistant/(.+)","/crafting-profits/$1");rr("farm-atlas(/.*)?","/farm-spots/");
 // addresses of the old static pages (before Dec 7) go to the app page that replaced them
 rr("class/?","/classes/");rr("profession/?","/professions/mining/");rr("raid/?","/raids/barrow-deeps/");
 for(const C of CLASSES)rr(`class/${C.id}/?`,`/classes/${C.id}/`);
 for(const P of PROF)rr(`profession/${P.id}/?`,`/professions/${P.id}/`);
 for(const s of BIS.specs){const [c,k]=s.k.split("/");rr(`bis/${c}-${k}/?`,`/bis/${c}/${k}/`)}
 for(const [k,Rd] of Object.entries(TRAIDS))rr(`raid/${rslug(Rd.n)}/?`,`/raids/${rslug(Rd.n)}/`);
 const ht=path.join(OUT,".htaccess");let H=fs.readFileSync(ht,"utf8");
 // blog articles whose address changed (app/mkblog.js writes them)
 const br2=path.join(OUT,"blog-redirects.txt");if(fs.existsSync(br2)){R.push(...fs.readFileSync(br2,"utf8").split("\n").filter(Boolean));fs.rmSync(br2)}
 H=H.replace("# @@ROUTES@@","# Generated by app/mkroutes.js\n"+R.join("\n"));fs.writeFileSync(ht,H);
 console.log(`mkroutes: ${n} app pages (${Math.round(bytes/n/1024)} KB each on average), ${all.length} URLs in sitemap-pages.xml, ${R.length} redirects`)})().catch(e=>{console.error(e);process.exit(1)});
