// Builds the static, search-friendly pages for the foreverstacks.com launch into ./site
// Usage: node mkpages.js   (run from gold-app/). Reads the same data files as the app.
// Output: site/<type>/<slug>/index.html, hubs, about/privacy/contact/how-we-calculate, sitemap.xml, robots.txt, og-list.json
const fs=require("fs"),vm=require("vm"),path=require("path");
const {GAME,webPage}=require("./game.js");
const D=__dirname,OUT=path.join(D,"site"),SITE="https://foreverstacks.com",TODAY=new Date().toISOString().slice(0,10);
const ctx={IIMG:{},INAME:{},TABIMG:{},SPIMG:{},CLSIMG:{},GIMG:{}};vm.createContext(ctx);
for(const f of ["guides.js","farms.js","mlocs.js","cons.js","ench.js","prof.js","proj.js"]){vm.runInContext(fs.readFileSync(path.join(D,f),"utf8").replace(/^(const|let) /gm,"var "),ctx)}
// grow.js and pas.js hold the raid and cooldown tables; pull only their top-level data
const grab=(file,name)=>{const s=fs.readFileSync(path.join(D,file),"utf8");const i=s.indexOf("const "+name+"=");if(i<0)throw name;let j=s.indexOf("=",i)+1,depth=0,k=j;for(;k<s.length;k++){const ch=s[k];if("[{(".includes(ch))depth++;else if("]})".includes(ch))depth--;else if(ch===";"&&depth===0)break;else if(ch==='"'){k++;while(s[k]!=='"'){if(s[k]==="\\")k++;k++}}}return vm.runInContext("("+s.slice(j,k)+")",ctx)};
const TRAIDS=grab("grow.js","TRAIDS"),PONCE=grab("pas.js","PONCE");
const {FARMS,CLASSES,PROF,GATHER,CCLS}=ctx;const BIS=JSON.parse(fs.readFileSync(path.join(D,"bis.json"),"utf8"));
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const slug=s=>String(s).toLowerCase().replace(/'/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const BRL={"10":"Levels 10-19","20":"Levels 20-29","30":"Levels 30-39","40":"Levels 40-49","50":"Levels 50-59","60":"Level 60","dng":"Dungeons"};
const CONF={high:"Forever source",medium:"Checked on Forever map",low:"Approximate area"};
const TYPE={aoe:"AoE farm",dungeon:"Solo dungeon",grind:"Mob grind",skin:"Skinning",gather:"Gathering",pick:"Pickpocketing",craft:"Crafting",group:"Group runs",ah:"Auction house"};
const ccol=id=>{const c=CCLS.find(x=>x[0]===id);return c?(c[2]==="#FFFFFF"?"#f3f3f3":c[2]):"#f5c542"};
const WZ={"Hinterlands":"The Hinterlands"};
const way=(z,x,y,n)=>`/way ${WZ[z]||z} ${(+x).toFixed(1)} ${(+y).toFixed(1)} ${n}`;
const farmWays=f=>(f.pins||[]).length?f.pins.map(p=>way(f.zone,p[0],p[1],p[2]||f.n)):(f.area||[]).map(a=>way(f.zone,a[0],a[1],f.n));
const urls=[],ogs=[];
function write(rel,html){const hide=/<meta name="robots" content="noindex/.test(html); // hidden from Google = not in the sitemap either
 const p=path.join(OUT,rel,"index.html");fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,html);if(!hide)urls.push(SITE+"/"+rel+(rel?"/":""))}
const zmap=(map,zone,pins,area,big)=>`<div class="zmap${big?" big":""}" role="img" aria-label="${esc(zone)} map"><img src="/maps/${esc(map)}.webp" alt="${esc(zone)} zone map" width="750" height="500" loading="lazy">${(area||[]).map(a=>`<span class="zarea" style="left:${a[0]}%;top:${a[1]}%;width:${a[2]*2}%"></span>`).join("")}${(pins||[]).map((p,i)=>`<span class="zpin" style="left:${p[0]}%;top:${p[1]}%"><i>${pins.length>1?i+1:""}</i></span>`).join("")}<span class="zname">${esc(zone)}</span></div>`;
const wayBtns=ws=>ws.length?`<div class="ways">${ws.map(w=>`<button class="way" data-copy="${esc(w)}"><code>${esc(w)}</code><span>Copy</span></button>`).join("")}${ws.length>1?`<button class="way all" data-copy="${esc(ws.join("\n"))}"><span>Copy all ${ws.length}</span></button>`:""}</div>`:"";
const NAV=[["Item prices","/items/"],["Farm spots","/farms/"],["Class gold guides","/classes/"],["Professions","/professions/mining/"],["BiS lists","/bis/paladin/holy/"],["Raids","/raids/barrow-deeps/"]];
function page({rel,title,desc,h1,kick,crumbs,body,app,og,schema,head,noindex}){
 const canon=SITE+"/"+rel+(rel?"/":"");const ogi=SITE+"/og/"+(og||"home")+".jpg";
 const own=[].concat(schema||[]);const hasPage=own.some(x=>/Page$/.test(x["@type"]||""));
 const ld=[{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[["Forever Stacks",SITE+"/"],...crumbs].map(([n,u],i)=>({"@type":"ListItem",position:i+1,name:n,item:u.startsWith("http")?u:SITE+u}))}].concat(hasPage||/^(contact|privacy|about)(\/|$)/.test(rel)?own:[webPage(title,desc,canon),...own]);
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>${noindex?'<meta name="robots" content="noindex,follow">':""}<meta name="description" content="${esc(desc)}"><link rel="canonical" href="${canon}">
<meta property="og:type" content="article"><meta property="og:site_name" content="Forever Stacks"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${canon}"><meta property="og:image" content="${ogi}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${ogi}"><meta name="theme-color" content="#0b0d14">
<link rel="icon" href="/brand/fs.ico" sizes="48x48"><link rel="icon" type="image/png" sizes="192x192" href="/brand/fs-icon-192.png"><link rel="icon" type="image/png" sizes="32x32" href="/brand/fs-32.png"><link rel="icon" type="image/png" sizes="16x16" href="/brand/fs-16.png"><link rel="apple-touch-icon" sizes="180x180" href="/brand/fs-touch-180.png"><link rel="manifest" href="/brand/fs.webmanifest"><link rel="stylesheet" href="/assets/page.css"><link rel="stylesheet" href="/assets/search.css"><script src="/assets/search.js" defer></script>${head||""}
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g,"\\u003c")}</script></head><body>
<header class="top"><div class="wrap"><a class="brand" href="/"><img src="/wordmark.webp" alt="Forever Stacks" width="1200" height="235"></a><div data-fss="compact"></div><nav>${NAV.map(([n,u])=>`<a href="${u}">${n}</a>`).join("")}<a class="app" href="/">Open the app</a></nav></div></header>
<main class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a>${crumbs.map(([n,u],i)=>i<crumbs.length-1?` › <a href="${u}">${esc(n)}</a>`:` › <span>${esc(n)}</span>`).join("")}</nav>
<div class="hero">${kick?`<span class="kick">${esc(kick)}</span>`:""}<h1>${esc(h1)}</h1></div>
${body}
${app?`<a class="cta" href="${app}"><b>Open this in the live app</b><span>Estimated gold an hour at today's prices on your auction house, the Farm finder for your character, and live flips.</span></a>`:""}
</main><footer class="wrap"><nav><a href="/about/">About</a><a href="/how-we-calculate/">How we calculate</a><a href="/privacy/">Privacy</a><a href="/contact/">Contact</a></nav><p>Forever Stacks is a fan-made guide to World of Warcraft: Forever, updated ${TODAY}. Not affiliated with or endorsed by Blizzard Entertainment. World of Warcraft is a trademark of Blizzard Entertainment, Inc.</p></footer>
<script>document.addEventListener("click",e=>{const b=e.target.closest("[data-copy]");if(!b)return;const t=b.dataset.copy;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>{b.classList.add("ok");setTimeout(()=>b.classList.remove("ok"),1200)}).catch(()=>{prompt("Copy this:",t)})})</script></body></html>`}
const srcList=src=>src&&src.length?`<details class="src"><summary>Sources</summary>${src.filter(s=>/^https:/.test(s[1])).map(s=>`<a href="${esc(s[1])}" rel="noopener nofollow" target="_blank">${esc(s[0])}</a>`).join(" · ")}</details>`:"";
const lvRange=s=>{const t=String(s||"").replace(/\(.*?\)/g,"");const m=t.match(/\d+/g);if(!m)return [1,60];const a=Math.min(+m[0],60);return [a,m[1]?Math.min(+m[1],60):/\+/.test(t)?60:a]};

/* ---------- farm spots ---------- */
const fslug=f=>slug(f.n);const seen={};FARMS.forEach(f=>{let s=fslug(f);if(seen[s])s+="-"+f.id;seen[s]=1;f._s=s});
const zones={};FARMS.forEach(f=>(zones[f.zone]=zones[f.zone]||[]).push(f));
/* item price pages (/item/<slug>/ and the /items/ hub); built first so farm drops can link to them */
for(const d of ["item","items"])fs.rmSync(path.join(OUT,d),{recursive:true,force:true});
const IT=require("./mkitems.js")({D,OUT,SITE,page,write,esc,slug,FARMS,PJ:ctx.PJ,ogs});
/* Live gold an hour on farm pages: same model as the app's atlas (app.js proj), priced at build on Normal Alliance US and
   repriced in the browser from /fp.json for the visitor's own auction house (assets/farm.js) */
const FM=require("./site/assets/farm.js");
const PJMAP={v4:"r_dmntrib",z15:"g_mine60",d1:"r_mara",d3:"r_brd",d4:"r_mastiff",d5:"r_strat",d6:"r_st",w2:"r_smaoe",y10:"g_clam",y19:"g_wreck"};
const FP=(()=>{try{return JSON.parse(fs.readFileSync(path.join(D,"..","data","fp.json"),"utf8"))}catch(e){return null}})();
const FPCAP=FP?FM.caps(FP.h):{};const FPDEF=FP?FM.prices(FP,"us|normal|A",FPCAP):{};
const RULN={normal:"Normal",pvp:"PvP",rp:"RP",rppvp:"RP-PvP"};
const fLo=x=>{const m=String(x||"").match(/\d+(?:\.\d+)?/);return m?+m[0]:null};
const fHi=x=>{const m=String(x||"").match(/(\d+(?:\.\d+)?)\s*(?:[-–]\s*(\d+(?:\.\d+)?))?/);return m?+(m[2]||m[1]):null};
const fx=f=>({t:f.gph?fLo(f.gph):null,h:f.gph?fHi(f.gph):null,gk:f.gk||null,gx:f.gx||null});
function fCalc(f){const id=PJMAP[f.id]||f.id,m0=ctx.PJ[id];if(!m0||!FP)return null;const m=Object.assign({},m0,{u:m0.u||(id.startsWith("g_")?"node":"kill")});const N={};for(const x of [...m.it,...(m.s?m.s.it:[])])N[x[0]]=ctx.PJN[x[0]]||"";const r=FM.calc(m,N,FPDEF);return r.g>0?r:null}
const fExp=f=>{const e=FM.expect(fx(f),fCalc(f),FPDEF);return e?"about "+FM.gph(e)+" an hour":null};
function farmLive(f){const id=PJMAP[f.id]||f.id,m0=ctx.PJ[id];if(!m0||!FP)return"";
 const m=Object.assign({},m0,{u:m0.u||(id.startsWith("g_")?"node":"kill")});
 const ids=[...m.it.map(x=>x[0]),...(m.s?m.s.it.map(x=>x[0]):[])];const N={};for(const i of ids)N[i]=ctx.PJN[i]||IT.names[i]||"Item "+i;
 const r=FM.calc(m,N,FPDEF);if(!(r.g>0))return"";
 const per=m.u==="node"?"node":m.u==="run"?"run":"kill";
 const ch=q=>q>=1?"× "+(q>=10?Math.round(q):q.toFixed(1).replace(/\.0$/,"")):q>=0.1?Math.round(q*100)+"%":q>=0.01?(q*100).toFixed(1).replace(/\.0$/,"")+"%":(q*100).toFixed(2)+"%";
 const nm=i=>IT.S[i]?`<a class="il" href="/item/${IT.S[i]}/">${IT.icon(i)}<span style="color:${IT.qc(i)}">${esc(N[i])}</span></a>`:`<span class="il">${IT.icon(i)}<span style="color:${IT.qc(i)}">${esc(N[i])}</span></span>`;
 const show=r.rows.filter(x=>x.hr>=0.005||x.q>=0.05);
 const row=x=>`<tr data-fid="${x.id}"${x.rare?' class="rare"':""}><td><div class="ic">${nm(x.id)}${x.rare?'<span class="tag">rare</span>':""}${x.skin?'<span class="tag sk">skinning</span>':""}</div><small class="mq">${ch(x.q)} per ${x.skin?"skin":per}</small></td><td class="c-q">${ch(x.q)} <small>per ${x.skin?"skin":per}</small></td><td class="c-p">${x.ven||!x.mkt?"vendor "+FM.money(x.u):FM.money(x.mkt)}</td><td class="c-h">${FM.gph(x.hr)}</td></tr>`;
 const extra=[r.coin>0.005?["Coin from kills",r.coin]:0,r.vend>0.005?["Gray items, sold to a vendor",r.vend]:0].filter(Boolean);
 const pick=`<div class="ipick" hidden><select class="ip-r" aria-label="Ruleset">${Object.entries(RULN).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select><select class="ip-f" aria-label="Faction"><option value="alliance">Alliance</option><option value="horde">Horde</option></select><select class="ip-g" aria-label="Region"><option value="us">US</option><option value="eu">EU</option></select></div>`;
 return `<link rel="stylesheet" href="/assets/item.css"><section class="card flive" data-pj="${esc(JSON.stringify(m))}" data-n="${esc(JSON.stringify(N))}" data-x="${esc(JSON.stringify(fx(f)))}"><div class="ihead"><h2>Estimated gold an hour at today's prices on <span class="ihn fl-hn">Normal Alliance US</span></h2>${pick}</div>
 <div class="flg"><b class="fl-g">≈ ${FM.gph(FM.expect(fx(f),r,FPDEF))}</b><span>an hour, estimated</span></div>
 <p class="fl-t">${esc(FM.text(r,N))}</p>
 <h3>What drops here, priced on your auction house</h3><div class="tbl"><table class="fdt"><thead><tr><th>Item</th><th>Chance</th><th>Price</th><th>Gold an hour</th></tr></thead><tbody>${show.slice(0,10).map(row).join("")}${extra.map(([n,v])=>`<tr class="misc"><td>${n}</td><td></td><td></td><td>${FM.gph(v)}</td></tr>`).join("")}</tbody></table></div>
 ${show.length>10?`<details class="more"><summary>Show ${show.length-10} more drops</summary><div class="tbl"><table class="fdt"><tbody>${show.slice(10).map(row).join("")}</tbody></table></div></details>`:""}
 <p class="note">Worked out from the Classic loot tables (Forever mostly kept them) and Blizzard's auction house prices after the 5% auction cut, or the vendor price when that pays more. <span class="fl-upd"></span> The drop-rate math is one of the three checks behind the estimate above.</p></section><script src="/assets/farm.js" defer></script>`}
for(const f of FARMS){const ws=farmWays(f);const rel="farm/"+f._s;const g=f.gph?String(f.gph).replace(/\s*\(.*\)/,""):f.pk?`about ${Math.round(f.pk*100)} silver a kill`:null;
 const lvl=f.br==="dng"?"Dungeon, level "+f.lvl:"Level "+f.lvl;
 const rel2=FARMS.filter(x=>x!==f&&(x.zone===f.zone||x.br===f.br)).sort((a,b)=>(b.zone===f.zone)-(a.zone===f.zone)).slice(0,6);
 const desc=`${f.n} in ${f.zone}, WoW Forever: ${lvl.toLowerCase()}${fExp(f)?", "+fExp(f)+" for most players":""}. Map, /way coordinates, mobs, drops and tips.`;
 const body=`<div class="lead"><div class="facts"><div><small>Zone</small><b><a href="/zone/${slug(f.zone)}/">${esc(f.zone)}</a></b></div><div><small>${f.br==="dng"?"Dungeon level":"Mob level"}</small><b>${esc(f.lvl)}</b></div>${(()=>{const e=FM.expect(fx(f),null,FPDEF);return farmLive(f)?"":`<div><small>Estimated</small><b>${e?"≈ "+FM.gph(e)+" an hour":"Not enough data yet"}</b></div>`})()}<div><small>Best player test</small><b>${esc(g?g+(f.gd?" ("+f.gd+")":""):"No timed test yet")}</b></div><div><small>Map accuracy</small><b>${CONF[f.conf]||"–"}</b></div></div></div>${farmLive(f)}
 <div class="two"><div>${zmap(f.map,f.zone,f.pins,f.area,true)}${wayBtns(ws)}<p class="note">Paste the /way line into chat in game. It needs the TomTom addon.</p></div>
 <div class="card"><h2>Why farm here</h2>${f.at?`<p class="at">${esc(f.at)}</p>`:""}<p>${esc(f.why)}</p>
 ${f.who?`<h3>Who can farm it</h3><p>${esc({any:"Any class",best:"Any class, some faster",cls:"Class specific"}[f.who[0]])}. ${esc(f.who[1])}</p>`:""}
 ${f.mobs.length?`<h3>Mobs</h3><ul class="chips">${f.mobs.map(m=>`<li><a href="${m.id?`https://www.wowhead.com/forever/npc=${m.id}`:`https://www.wowhead.com/forever/search?q=${encodeURIComponent(m.n)}`}" rel="noopener" target="_blank">${esc(m.n)}${m.lvl?` <small>${esc(m.lvl)}</small>`:""}</a></li>`).join("")}</ul>`:""}
 ${f.drops.length?`<h3>Farm for</h3><ul>${f.drops.map(d=>`<li>${esc(d)}</li>`).join("")}</ul>`:""}
 ${f.also.length?`<h3>Also worth looting</h3><ul>${f.also.map(d=>`<li>${esc(d)}</li>`).join("")}</ul>`:""}
 ${f.tips?`<p class="tip"><b>Tip.</b> ${esc(f.tips)}</p>`:""}</div></div>${srcList(f.src)}
 ${rel2.length?`<h2 class="sec">More farm spots nearby and at this level</h2><div class="grid">${rel2.map(card).join("")}</div>`:""}`;
 write(rel,page({rel,title:(f.n+f.zone).length>40?`${f.n} – WoW Forever Gold Farm`:`${f.n} – WoW Forever Gold Farm (${f.zone})`,desc,h1:f.n,kick:`${f.zone} · ${lvl}`,crumbs:[["Farm spots","/farms/"],[f.zone,"/zone/"+slug(f.zone)+"/"],[f.n,"/"+rel+"/"]],body,app:"/farm-spots/#"+f.id,og:"farm-"+f.id}));
 ogs.push({id:"farm-"+f.id,title:f.n,sub:`${f.zone} · ${lvl}${g?" · "+g:""}`,map:f.map,pins:f.pins,area:f.area})}
function card(f){const g=fExp(f)||"";return `<a class="fc" href="/farm/${f._s}/">${zmap(f.map,f.zone,f.pins,f.area)}<span class="fcb"><b>${esc(f.n)}</b><small>${esc(f.zone)} · ${f.br==="dng"?"dungeon":"level"} ${esc(f.lvl)}${g?" · "+esc(g):""}</small></span></a>`}
// hub
write("farms",page({rel:"farms",title:`All ${FARMS.length} WoW Forever Gold Farms, by Level and Zone`,desc:`Every WoW Forever gold farm in one list: ${FARMS.length} spots from level 10 to 60 plus dungeons, sorted by level and zone, with maps, /way coordinates, drops and gold an hour.`,h1:"WoW Forever gold farms by level and zone",kick:`${FARMS.length} farms on real zone maps`,crumbs:[["Farm spots","/farms/"]],
 body:`<p class="intro">Every farm we track, sorted by level. Each one has a zone map, /way coordinates, the mobs to kill, what drops, and the gold an hour players measured. Open the live app for gold an hour priced on your own auction house.</p>${Object.keys(BRL).map(k=>{const L=FARMS.filter(f=>f.br===k);return L.length?`<h2 class="sec">${BRL[k]} <small>${L.length}</small></h2><div class="grid">${L.map(card).join("")}</div>`:""}).join("")}
 <h2 class="sec">Gathering routes</h2><div class="tbl"><table><thead><tr><th>Route</th><th>Zone</th><th>Skill</th><th>Best player test</th></tr></thead><tbody>${GATHER.map(s=>`<tr><td><b>${esc(s.n)}</b><br><small>${esc(s.note)}</small></td><td>${esc(s.zone)}</td><td>${esc(s.skill)}</td><td>${!s.g?"Not timed (see the app's projection)":s.g[0]===s.g[1]?s.g[0]+"g an hour":s.g[0]+"-"+s.g[1]+"g an hour"}</td></tr>`).join("")}</tbody></table></div>
 <h2 class="sec">By zone</h2><ul class="zl">${Object.keys(zones).sort().map(z=>`<li><a href="/zone/${slug(z)}/">${esc(z)} <small>${zones[z].length}</small></a></li>`).join("")}</ul>`,app:"/farm-spots/"}));
const ZG=require("./zoneguide.js"); // the written guide for each zone
const IDN={};for(const src of [ctx.PJN,IT.names])for(const id in src)if(src[id])IDN[String(src[id]).toLowerCase()]=id; // item name -> id, for the price table
for(const [z,L] of Object.entries(zones)){const rel="zone/"+slug(z);const m=L[0].map;const [lo,hi]=[Math.min(...L.map(f=>lvRange(f.lvl)[0])),Math.max(...L.map(f=>lvRange(f.lvl)[1]))];
 const LV=lo===hi?`Level ${lo}`:`Levels ${lo}-${hi}`;const pins=L.flatMap(f=>(f.pins||[]).map(p=>[p[0],p[1]])),area=L.flatMap(f=>f.area||[]);
 // A short written intro from the zone's own data (thin pages rank poorly), and links to zones at the same levels
 const gTop=x=>{const m=String(x.gph||"").match(/\d+/g);return m?+m[m.length-1]:0};
 const eNum=x=>FM.expect(fx(x),fCalc(x),FPDEF)||0;const best=L.filter(x=>eNum(x)>0).sort((a,b)=>eNum(b)-eNum(a))[0];
 const dropN={},dropS={};L.forEach(x=>x.drops.forEach(d=>{const k=d.replace(/\s*\(.*\)/,"").trim(),n=k.toLowerCase().replace(/[^a-z]/g,"");if(k&&k.length<40&&!/^(coin|gold|money|blues and greens|greens)$/i.test(k)){dropN[n]=(dropN[n]||0)+1;dropS[n]=dropS[n]||k}}));
 const topDrops=Object.keys(dropN).sort((a,b)=>dropN[b]-dropN[a]).slice(0,5).map(n=>dropS[n]);
 const nDng=L.filter(x=>x.br==="dng").length;
 const ZGD=ZG[z];if(!ZGD)throw new Error("zoneguide.js has no entry for "+z);
 const zl=t=>t.replace(/\[\[(\w+)\|([^\]]+)\]\]/g,(m,id,x)=>{const f=FARMS.find(f=>f.id===id);if(!f)throw new Error("zoneguide.js: no farm "+id);return `<a href="/farm/${f._s}/">${x}</a>`}).replace(/\{\{([^|]+)\|([^}]+)\}\}/g,(m,n,x)=>{if(!zones[n])throw new Error("zoneguide.js: no zone "+n);return `<a href="/zone/${slug(n)}/">${x}</a>`});
 const intro=`<p class="intro">${zl(ZGD.lead)}</p>`;
 // every farm side by side, then what its drops sell for today (Normal Alliance US at build time, like the farm pages)
 const byE=[...L].sort((a,b)=>eNum(b)-eNum(a));
 const cmp=`<h2 class="sec">${L.length>1?`The ${L.length} Farms in ${esc(z)}, Compared`:`The Farm in ${esc(z)} at a Glance`}</h2><div class="tbl zcmp"><table><thead><tr><th>Farm</th><th>Level</th><th>Who it suits</th><th>Estimated</th></tr></thead><tbody>${byE.map(f=>`<tr><td><a href="/farm/${f._s}/"><b>${esc(f.n)}</b></a></td><td data-l="Level">${f.br==="dng"?"Dungeon, ":""}${esc(f.lvl)}</td><td data-l="Suits">${esc((f.who||[])[1]||"Any class.")}</td><td data-l="Estimated">${fExp(f)?esc(fExp(f)):"Not enough data yet"}</td></tr>`).join("")}</tbody></table></div>`;
 const sold={};for(const f of L)for(const d of [...f.drops,...f.also]){if(/very rare/i.test(d))continue;const n=d.replace(/\s*\(.*\)/,"").trim().replace("Iron Web Spider Silk","Ironweb Spider Silk"),id=IDN[n.toLowerCase()],rare=/\brare\b|\b[1-5]%|^(Formula|Pattern|Recipe|Plans|Schematic|Manual):/i.test(d);if(id&&FPDEF[id]&&FPDEF[id]>0)(sold[id]=sold[id]||{n,rare,f:[]}).f.includes(f)||sold[id].f.push(f)}
 const sellRows=Object.entries(sold).sort((a,b)=>FPDEF[b[0]]-FPDEF[a[0]]).slice(0,10);
 const sells=sellRows.length>1?`<h2 class="sec">What Sells From ${esc(z)}</h2><div class="tbl zsell"><table><thead><tr><th>Item</th><th>Price each</th><th>Where it drops</th></tr></thead><tbody>${sellRows.map(([id,x])=>`<tr><td>${IT.S[id]?`<a class="il" href="/item/${IT.S[id]}/">${IT.icon(id)}<span style="color:${IT.qc(id)}">${esc(x.n)}</span></a>`:`<span class="il">${IT.icon(id)}<span style="color:${IT.qc(id)}">${esc(x.n)}</span></span>`}${x.rare?'<span class="tag">rare</span>':""}</td><td data-l="Price each">${FM.money(FPDEF[id])}</td><td data-l="Drops at">${x.f.map(f=>`<a href="/farm/${f._s}/">${esc(f.n)}</a>`).join(", ")}</td></tr>`).join("")}</tbody></table></div><p class="note">Auction house prices on Normal Alliance US when this page was last built. Click an item for its live price on your own auction house.</p>`:"";
 const guide=`<div class="zguide">${ZGD.s.map(([h,t])=>`<section class="card prose"><h2>${esc(h)}</h2>${zl(t)}</section>`).join("")}</div>`;
 const near=Object.entries(zones).filter(([z2])=>z2!==z).map(([z2,L2])=>{const a=Math.min(...L2.map(f=>lvRange(f.lvl)[0])),b=Math.max(...L2.map(f=>lvRange(f.lvl)[1]));return [z2,a,b,L2.length,Math.abs(a-lo)+Math.abs(b-hi)]}).filter(x=>x[1]<=hi&&x[2]>=lo).sort((a,b)=>a[4]-b[4]).slice(0,8);
 const nearHtml=near.length?`<h2 class="sec">Other zones to farm at ${LV.toLowerCase()}</h2><ul class="zl">${near.map(([z2,a,b,n])=>`<li><a href="/zone/${slug(z2)}/">${esc(z2)} <small>${n} spot${n>1?"s":""} · ${a}-${b}</small></a></li>`).join("")}</ul>`:"";
 write(rel,page({rel,title:`${z} Gold Farming in WoW Forever: ${L.length} Spot${L.length>1?"s":""}, ${LV}`,desc:`Where to farm gold in ${z} on WoW Forever: ${L.map(f=>f.n).slice(0,4).join(", ")}${L.length>4?" and more":""}. Maps, /way coordinates and gold an hour.`,h1:`${z} gold farming in WoW Forever`,kick:`${L.length} farm spot${L.length>1?"s":""} · ${LV.toLowerCase()}`,crumbs:[["Farm spots","/farms/"],[z,"/"+rel+"/"]],
  body:`${intro}<div class="two"><div>${zmap(m,z,pins,area,true)}</div><div class="card"><h2>Farms in ${esc(z)}</h2><ol class="zl2">${L.map(f=>`<li><a href="/farm/${f._s}/"><b>${esc(f.n)}</b></a><small>${f.br==="dng"?"Dungeon":"Level"} ${esc(f.lvl)}${fExp(f)?" · "+esc(fExp(f)):""}</small></li>`).join("")}</ol></div></div>${guide}${cmp}${sells}<h2 class="sec">${L.length>1?"Maps and Details for Each Farm":"Map and Details"}</h2><div class="grid">${L.map(card).join("")}</div>${nearHtml}`,head:'<link rel="stylesheet" href="/assets/item.css">',app:"/farm-spots/",og:"farm-"+L[0].id}))}

/* Class guides, professions, BiS lists and raids are pages of the app itself now (mkroutes.js prerenders them at /classes/, /professions/, /bis/, /raids/).
 Their old static pages (/class/, /profession/, /bis/<class>-<spec>/, /raid/) redirect there from .htaccess. */
for(const d of ["class","classes","profession","professions","bis","raid","raids"])fs.rmSync(path.join(OUT,d),{recursive:true,force:true});

/* ---------- trust pages: About us, Contact us, Privacy policy (mktrust.js) and How we calculate ---------- */
require("./mktrust.js")({page,write,esc,FARMS,CLASSES,IT});
/* ---------- blog (/blog/), from content/blog/*.md: its own sitemap-blog.xml, so it is not added to urls ---------- */
require("./mkblog.js")({OUT,SITE,page,esc,IT,CCLS});
const plain=(rel,title,h1,desc,html)=>write(rel,page({rel,title,desc,h1,crumbs:[[h1,"/"+rel+"/"]],body:`<div class="card prose">${html}</div>`}));
plain("how-we-calculate","How Forever Stacks Calculates Gold an Hour and Prices","How we calculate","How Forever Stacks works out the expected gold an hour on every farm, flips and prices.",`<h2>Estimated: the one number on every card</h2><p>Every farm spot, class method and gathering route shows one figure, Estimated: the gold an hour most players should make today, at today's prices on their own auction house. It is not the best hour anyone posted. Three checks go into it.</p><h2>1. Best player test</h2><p>What one player timed on Forever, in November and December 2026. Most tests come from skilled players with a strong build, the right professions and sometimes consumables, so they are a best case. We quote a normal hour, not the luckiest one, and untimed guesses are not shown as tests. Many farm items sell for far less than in the launch weeks, so where we know which items made up a test, we reprice it with today's auction prices.</p><h2>2. Drop-rate math</h2><p>Kills (or herb and ore nodes) an hour, times each item's drop chance in the Classic loot tables, times its live market price on your auction house after the 5% cut, or its vendor price when that is higher. Drops you would see in fewer than half your hours are left out, and an item listed on fewer than 4 auction houses, or priced above 1.5 times its usual price across houses, is valued at the usual price or its vendor price.</p><h2>3. Players' average</h2><p>Where many players' real farming sessions on a spot have been measured independently (loot only, active hours), we use their average as a third check.</p><h2>How they combine</h2><p>The estimate is the low end of the repriced player test averaged with the drop-rate math, never above the middle of the repriced test (a best case), and never more than 1.25 times what the loot tables explain (drops plus skins). With no drop-rate math, it is the repriced test less a quarter, for selling, travel, repairs and competition. Where there is a players' average, the estimate is averaged with it. It follows the market every time prices refresh. As a rule of thumb, most level 60 players killing one mob at a time make about 10 to 25g an hour; 40g and up takes an AoE build, a solo dungeon route or gathering professions. Crafting, group runs and brand-new Forever content have no loot table, so they rest on player tests alone.</p><h2>Prices</h2><p>Auction house prices come from Blizzard's auction data for each of the 24 Forever auction houses, read about every hour. The market price is what the cheapest listings actually sell for, not the single lowest posting.</p><h2>Farm finder</h2><p>The finder keeps farms your level can handle, your class and spec's own methods, and gathering routes for your professions, then ranks them by the estimate (see above). It shows three different zones so players spread out.</p>`);


/* ---------- weekly market reports (/market-report/), from data/reports/*.json ---------- */
require("./mkreports.js")({D,OUT,page,write,esc,IT,FARMS,PJ:ctx.PJ,PJMAP,money:FM.money});

/* ---------- site search source: items and recipes (mkitems), farm spots; page titles are added by scripts/searchindex.js ---------- */
fs.writeFileSync(path.join(OUT,"search-src.json"),JSON.stringify(Object.assign({},IT.srch,{fm:FARMS.map(f=>[f.n,`${f.zone} · ${f.br==="dng"?"dungeon, ":""}level ${f.lvl}`,"/farm/"+f._s+"/",[...f.drops,...f.also,...f.mobs.map(m=>m.n)].join(" ").replace(/\([^)]*\)/g,"")])})));
/* ---------- sitemap, robots, og list ---------- */
const all=[SITE+"/",...urls];
// sitemap-pages.xml: every page but the blog; mkroutes.js adds the app pages and writes sitemap.xml as the index of both
fs.rmSync(path.join(OUT,"sitemap.xml"),{force:true});
fs.writeFileSync(path.join(OUT,"sitemap-pages.xml"),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${all.map(u=>`<url><loc>${u}</loc><lastmod>${TODAY}</lastmod></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT,"robots.txt"),`User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
fs.writeFileSync(path.join(OUT,"og-list.json"),JSON.stringify(ogs));
console.log("pages",all.length);
