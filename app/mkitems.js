// Item price pages: /item/<slug>/ for every item in item-pages.json, plus the /items/ hub.
// item-pages.json is a fixed list: {"<item id>":[slug, name, level]}. A page that has been published must never disappear
// (a deleted page is a "not found" for Google and for visitors), so rows are only ever added or have their level changed:
//   0 = visitors only: noindex and not in the sitemap   1 = in Google   2 = in Google, with the "Worth knowing" section (item-notes.js)
// Called from mkpages.js. Prices on the pages are filled in at build time and refreshed in the browser from /ip.json,
// which scripts/itemprices.js rewrites every hour from fl/*.json (see .github/workflows/prices.yml).
const fs=require("fs"),path=require("path");
const IP=require("../scripts/itemprices.js");
module.exports=function({D,OUT,SITE,page,write,esc,slug,FARMS,PJ,ogs}){
 const DATA=path.join(D,"..","data"),DEF="normal-alliance-us";
 const meta=JSON.parse(fs.readFileSync(path.join(DATA,"flipmeta.json"),"utf8")).items;
 const pa=JSON.parse(fs.readFileSync(path.join(D,"pa-data.json"),"utf8"));
 const fl=IP.readHouses(path.join(DATA,"fl"));
 if(!Object.keys(fl).length){console.log("items: no fl/*.json, skipped");return{S:{},names:{},icon:()=>`<span class="ii none"></span>`,qc:()=>"#fff",srch:{it:[],rc:[]}}}
 const REG=JSON.parse(fs.readFileSync(path.join(D,"item-pages.json"),"utf8")),NOTES=require("./item-notes.js");
 // Items flipmeta.json doesn't know: their notes can give the same row, so the page has an icon, quality and category
 for(const [id,n] of Object.entries(NOTES))if(n.meta&&!meta[id])meta[id]=n.meta;
 const names={};for(const h of Object.values(fl))Object.assign(names,h.names||{});
 for(const [id,m] of Object.entries(meta))names[id]=m[0];
 // Rank by gold traded a day across every house (market price x sold a day)
 const vol={},seenIn={};
 for(const h of Object.values(fl))for(const r of h.rows||[]){if(!(r[1]>0))continue;vol[r[0]]=(vol[r[0]]||0)+r[1]*(r[3]||0);seenIn[r[0]]=(seenIn[r[0]]||0)+1}
 const S={},LV={},taken={};for(const [id,[s,n,lv]] of Object.entries(REG)){if(taken[s])throw new Error("item-pages.json: two items share the address /item/"+s+"/");taken[s]=1;S[id]=s;LV[id]=lv;if(!names[id])names[id]=n}
 const pick=Object.keys(REG).sort((a,b)=>(vol[b]||0)-(vol[a]||0));
 // Items worth a page that don't have one yet: only a hint in the build log, never added on their own
 const cand=Object.keys(vol).filter(id=>!REG[id]&&names[id]&&seenIn[id]>=6).sort((a,b)=>vol[b]-vol[a]).slice(0,10);
 if(cand.length)console.log("items: traded a lot but no page: "+cand.map(id=>names[id]).join(", "));
 // Items on "Worth knowing" pages whose prices the page compares: craft materials, what a recipe makes, what a material goes into, deck cards
 const N2=Object.keys(REG).filter(id=>LV[id]===2).map(id=>[id,NOTES[id]||{}]);
 const byOut={};for(const pr of Object.values(pa.profs))for(const r of pr.r)if(r[6]&&!byOut[r[6]])byOut[r[6]]=r;
 const recOf=(id,why)=>{const r=byOut[id];if(!r)throw new Error("item-notes.js: "+why+" "+id+" has no recipe in pa-data.json");return r};
 // A finished item that no auction house file names takes its name from the recipe
 for(const [,nt] of N2)if(nt.makes&&!names[nt.makes])names[nt.makes]=recOf(nt.makes,"makes")[1];
 const extra=new Set();const addX=id=>{if(!REG[id])extra.add(String(id))};
 const addR=r=>{addX(r[6]);for(let i=0;i<(r[9]||[]).length;i+=2)addX(r[9][i])};
 for(const [id,nt] of N2){if(byOut[id])addR(byOut[id]);if(nt.recipe)addX(nt.recipe);if(nt.makes)addR(recOf(nt.makes,"makes"));for(const u of nt.uses||[])addR(recOf(u,"uses"));for(const c of nt.deck||[])addX(c);if(nt.deckId)addX(nt.deckId)}
 // Whose place on the gear lists a page shows: the item itself, or what its recipe or deck gives you
 const gearOf=Object.fromEntries(N2.map(([id,nt])=>[id,String(nt.gear||id)])),gearIds=new Set(Object.values(gearOf));
 const BOP=NOTES.untradable;
 const priced=[...pick,...extra];
 fs.writeFileSync(path.join(OUT,"item-ids.json"),JSON.stringify(priced.map(Number)));
 const snap=IP.build(fl,priced);fs.writeFileSync(path.join(OUT,"ip.json"),JSON.stringify(snap));
 const HOUSES=snap.houses,hix=Object.fromEntries(HOUSES.map((h,i)=>[h,i]));
 const RUL={normal:"Normal",pvp:"PvP",rp:"RP",rppvp:"RP-PvP"},FAC={alliance:"Alliance",horde:"Horde",blackwater:"Blackwater"};
 const QCOL=["#9d9d9d","#ffffff","#1eff00","#0070dd","#a335ee","#ff8000"];
 const {money,num,chart:drawChart,today,craft,week,payback,uses,deck}=require("./site/assets/item.js");
 const icon=(id,big)=>{const m=meta[id],q=pa.items&&pa.items[id];const cls="ii"+(big?" big":"");if(m&&m[2]!=null)return`<span class="${cls}" style="--x:${m[2]%24};--y:${Math.floor(m[2]/24)}"></span>`;if(q&&q[1]!=null)return`<span class="${cls} pa" style="--x:${q[1]%32};--y:${Math.floor(q[1]/32)}"></span>`;return`<span class="${cls} none"></span>`};
 const qc=id=>QCOL[(meta[id]||[])[1]??1]||"#fff";
 const ilink=id=>S[id]?`<a class="il" href="/item/${S[id]}/">${icon(id)}<span style="color:${qc(id)}">${esc(names[id])}</span></a>`:`<a class="il" href="https://www.wowhead.com/forever/item=${id}" rel="noopener" target="_blank">${icon(id)}<span style="color:${qc(id)}">${esc(names[id]||"Item "+id)}</span></a>`;
 // Crafting: what makes each item, and what each item goes into
 const SRC={T:"Trainer",V:"Recipe vendor",F:"Merchant's Favor",Q:"Quest",D:"Drop"};
 const madeBy={},usedIn={};
 for(const [pk,pr] of Object.entries(pa.profs))for(const r of pr.r){const out=r[6],re=r[9]||[];
  const rec={prof:pr.n,pk,name:r[1],learn:r[2],out,min:r[7],max:r[8],re:[],src:r[10]};for(let i=0;i<re.length;i+=2)rec.re.push([re[i],re[i+1]]);
  if(out)(madeBy[out]=madeBy[out]||[]).push(rec);for(const [rid] of rec.re)(usedIn[rid]=usedIn[rid]||[]).push(rec)}
 for(const [id,n] of Object.entries(pa.items||{}))if(!names[id])names[id]=n[0];
 // Farm spots whose (Classic) loot table has the item
 const drops={};for(const f of FARMS){const p=PJ[f.id];if(!p)continue;for(const part of [p,p.s].filter(Boolean))for(const [id,rate] of part.it||[]){if(rate<.005)continue;(drops[id]=drops[id]||[]).push({f,rate,skin:part!==p,u:p.u})}}
 // Which specs' gear lists have the item (bis.json): spec -> best rank, pre-raid and Tier 1
 const BRK={B:["Best in slot",0],N:["Close second",1],G:["Great",2],g:["Good",3],O:["Solid option",4],S:["Situational",5],A:["Also used",6]};
 const BSLOT={MainHand:"main hand",OffHand:"off hand",TwoHand:"two-hander"};
 const bis=JSON.parse(fs.readFileSync(path.join(D,"bis.json"),"utf8")),wants={};
 for(const sp of bis.specs)for(const ph of ["s","t1"])for(const [slot,list] of sp[ph]||[])for(const [iid,rk] of list||[]){if(!gearIds.has(String(iid))||!BRK[rk])continue;const w=(wants[iid]=wants[iid]||{});const e=(w[sp.k]=w[sp.k]||{k:sp.k,n:sp.n,slot});if(!e[ph]||BRK[rk][1]<BRK[e[ph]][1])e[ph]=rk}
 const phOf=id=>{try{return JSON.parse(fs.readFileSync(path.join(DATA,"ph",id+".json"),"utf8"))}catch(e){return null}};
 const cap=s=>s.split("-").map(w=>w[0].toUpperCase()+w.slice(1)).join(" ");
 // "Worth knowing": what the item is, today's price against its own week, what crafting it pays, and who wants it. Only parts with real data.
 function worth(id,mb){const nt=NOTES[id];if(!nt)throw new Error("item-pages.json: item "+id+" is level 2 but has no entry in item-notes.js");
  const H=hix[DEF],n=names[id],gid=gearOf[id],gn=gid===id?n:bis.items[gid][0],tip=(bis.items[gid]||[])[5]||[];
  const link=x=>S[x]?`/item/${S[x]}/`:"";
  const mats=re=>re.map(([rid,q])=>[rid,q,((pa.items||{})[rid]||[])[3]||0,names[rid]||"Item "+rid,BOP.has(+rid)?1:0]);
  const pairs=r=>{const o=[];for(let i=0;i<r[9].length;i+=2)o.push([r[9][i],r[9][i+1]]);return o};
  const mk=nt.makes?{id:nt.makes,n:names[nt.makes]}:null;
  const cr=mk?{q:byOut[mk.id][7]||1,re:mats(pairs(byOut[mk.id]))}:mb.map(r=>({q:r.min,re:mats(r.re)}))[0];
  const pay=cr&&(mk||nt.recipe)?{rid:mk?+id:nt.recipe,rn:mk?n:names[nt.recipe],id:mk?mk.id:+id,n:mk?mk.n:n,cr}:null;
  const us=nt.uses?nt.uses.map(u=>{const r=byOut[u];return{id:u,n:names[u],l:link(u),q:r[7]||1,re:mats(pairs(r))}}):null;
  const dk=nt.deck?nt.deck.map(c=>[c,names[c],link(c)]):null;
  const L=Object.values(wants[gid]||{}).sort((a,b)=>Math.min(...["s","t1"].map(p=>a[p]?BRK[a[p]][1]:9))-Math.min(...["s","t1"].map(p=>b[p]?BRK[b[p]][1]:9))||a.k.localeCompare(b.k));
  const rk=x=>x?BRK[x][0]:"Not on the list";
  // One sentence above the table, from the same ranks, so it can never disagree with them
  const sp=e=>`${e.n} ${cap(e.k.split("/")[0])}`,and=a=>a.length<2?a.join(""):a.slice(0,-1).join(", ")+" and "+a.at(-1),best=ph=>L.filter(e=>e[ph]==="B").map(sp);
  const b0=best("s"),b1=best("t1"),sum=!b0.length&&!b1.length?`No spec on our gear lists ranks ${gn} best in slot, so compare it with the other picks on your spec's list.`:`${b0.length?`Before raids, ${gn} is best in slot for ${and(b0)}.`:`No spec ranks ${gn} best in slot before raids.`} ${b1.length?`With Tier 1 raid gear, it is best for ${and(b1)}.`:"With Tier 1 raid gear, no spec still ranks it best."}`;
  const who=L.length?`<h2 class="sec">Who wants ${esc(gn)}</h2><p class="note iw-s1">${esc(sum)}</p><div class="tbl"><table class="iwho"><thead><tr><th>Spec</th><th>Before raids</th><th>With Tier 1 raid gear</th></tr></thead><tbody>${L.map(e=>`<tr><th><a href="/bis/${e.k}/">${esc(e.n)} ${cap(e.k.split("/")[0])}</a>${BSLOT[e.slot]?` <small>${BSLOT[e.slot]}</small>`:""}</th><td${e.s==="B"?' class="b"':""}>${rk(e.s)}</td><td${e.t1==="B"?' class="b"':""}>${rk(e.t1)}</td></tr>`).join("")}</tbody></table></div>`:"";
  const stats=tip.filter(([k,a])=>k!=="il"&&k!=="fl"&&a).map(x=>x.slice(1).filter(Boolean).join(" · "));
  return{top:`<p class="intro">${nt.what}</p>`,
   now:`<section class="card iworth" data-x="${esc(JSON.stringify({n,cr,mk,pay,uses:us,deck:dk,deckId:nt.deckId}))}"><h2>Is today a good price?</h2><p class="iw-t">${today(week(snap,id,phOf(id)),id,H,n)}</p>${dk?`<h3>Buy the deck or the eight cards?</h3><div class="iw-d">${deck(snap,nt.deckId||id,H,dk,n)}</div>`:""}${cr?`<h3>${mk?`What does making ${/[^s]s( of |$)/.test(mk.n)?"":/^[AEIOU]/.test(mk.n)?"an ":"a "}${esc(mk.n)} earn?`:"Does crafting it pay?"}</h3><div class="iw-c">${craft(snap,mk?mk.id:id,H,cr,mk?mk.n:n)}</div>`:""}${pay?`<h3>Does the recipe pay for itself?</h3><p class="iw-t iw-p">${payback(snap,H,pay)}</p>`:""}${us?`<h3>${esc(nt.usesTitle||"What can you make with it?")}</h3>${nt.usesText?`<p class="iw-t">${nt.usesText}</p>`:""}<div class="iw-u">${uses(snap,H,us)}</div>`:""}</section>`,
   get:nt.get?`<h2 class="sec">${esc(nt.getTitle||"Where to get it")}</h2><div class="card"><ul class="iw-l">${nt.get.map(t=>`<li>${t}</li>`).join("")}</ul></div>${nt.quest?`<h2 class="sec">${esc(nt.questTitle)}</h2><div class="card"><ul class="iw-l">${nt.quest.map(t=>`<li>${t}</li>`).join("")}</ul></div>`:""}`:"",
   more:who+(nt.tips&&nt.tips.length?`<h2 class="sec">Before you buy or sell</h2><div class="card"><ul class="iw-l">${nt.tips.map(t=>`<li>${t}</li>`).join("")}</ul></div>`:""),
   stats:stats.length?`<h2 class="sec">${gid===id?"Stats":esc(gn)+" stats"}</h2><div class="card"><ul class="iw-s">${stats.map(s=>`<li>${esc(s)}</li>`).join("")}</ul></div>`:""}}
 const cur=(id,h)=>{const r=snap.p[id]&&snap.p[id][hix[h]];return r||null};
 const hist=(id,h)=>{const x=snap.d[id]&&snap.d[id][hix[h]];return x||null};
 const chart=(id,h)=>drawChart(hist(id,h),snap.day);
 const houseTable=id=>{const rows=Object.keys(RUL).flatMap(ru=>["us","eu"].map(rg=>[ru,rg]));
  const all=HOUSES.map(h=>cur(id,h)).filter(r=>r&&r[0]>0).map(r=>r[0]);if(!all.length)return`<p class="note">Not listed on any auction house right now.</p>`;const lo=Math.min(...all),hi=Math.max(...all);
  return`<div class="tbl"><table class="iht"><thead><tr><th>Auction house</th>${Object.values(FAC).map(f=>`<th>${f}</th>`).join("")}</tr></thead><tbody>${rows.map(([ru,rg])=>`<tr><th>${RUL[ru]} <small>${rg.toUpperCase()}</small></th>${Object.keys(FAC).map(fa=>{const h=`${ru}-${fa}-${rg}`,r=cur(id,h);return`<td data-h="${h}"${r&&r[0]===lo?' class="lo"':r&&r[0]===hi&&hi>lo?' class="hi"':""}>${r&&r[0]>0?`<b>${money(r[0])}</b><small>${num(r[2])} sold a day</small>`:`<span class="na">Not listed</span>`}</td>`}).join("")}</tr>`).join("")}</tbody></table></div>`};
 const avg=(id,rg)=>{const v=HOUSES.filter(h=>h.endsWith(rg)).map(h=>cur(id,h)).filter(r=>r&&r[0]>0).map(r=>r[0]);return v.length?v.reduce((a,b)=>a+b,0)/v.length:0};
 const recipeRow=(r,focus)=>`<li class="rec"><div class="rh">${r.out&&r.out!==+focus?ilink(r.out):""}<b>${esc(r.name)}</b><small>${esc(r.prof)} ${r.learn}${r.min>1||r.max>1?` · makes ${r.min===r.max?r.min:r.min+"-"+r.max}`:""} · ${SRC[r.src]||"Trainer"}</small></div><div class="rr">${r.re.map(([rid,q])=>`<span class="rq">${q}× ${ilink(rid)}</span>`).join("")}</div></li>`;
 const catOf=id=>{const m=meta[id];return m?m[5]:usedIn[id]?"Material":"Other"};
 const CATN={Material:"Materials",Consumable:"Consumables",Gear:"Gear",Recipe:"Recipes",Usable:"Usable items",Bag:"Bags",Food:"Food and drink",Pet:"Pets","Darkmoon card":"Darkmoon cards",Other:"Other"};
 const CSS='<link rel="stylesheet" href="/assets/item.css"><link rel="stylesheet" href="/assets/hchart.css">';
 const JS=`<script src="/assets/hchart.js" defer></script><script src="/assets/item.js" defer></script>`;
 const made=new Date(Math.max(...Object.values(fl).map(h=>h.made||0))*1e3).toISOString();
 for(const id of pick){const m=meta[id]||[],n=names[id],rel="item/"+S[id],c=cur(id,DEF);
  const us=avg(id,"us"),eu=avg(id,"eu");const cat=catOf(id);
  const kick=[m[1]!=null?["Poor","Common","Uncommon","Rare","Epic","Legendary"][m[1]]:"",m[12]||"",cat!=="Gear"?(CATN[cat]||cat).replace(/s$/,""):"",m[6]].filter(Boolean).join(" · ");
  const mb=madeBy[id]||[],ui=(usedIn[id]||[]).slice().sort((a,b)=>a.learn-b.learn),dr=(drops[id]||[]).sort((a,b)=>b.rate-a.rate).slice(0,8);
  const vendor=m[4]>0&&c&&m[4]<=c[0]?m[4]:0;
  const rel2=pick.filter(x=>x!==id&&catOf(x)===cat).slice(0,10);
  const desc=`${n} price on the WoW Forever auction house: ${c&&c[0]>0?money(c[0])+" on Normal Alliance US, ":""}live prices on all 24 auction houses, sales a day${mb.length?", how to craft it":""}${ui.length?", what it's used for":""}${dr.length?" and where it drops":""}.`;
  const facts=[["Market price","fp-m",c?money(c[0]):"–"],["Lowest buyout","fp-l",c?money(c[1]):"–"],["Sold a day","fp-s",c?num(c[2]):"–"],["Listed now","fp-u",c?num(c[3]):"–"]];
  const sources=[];
  if(mb.length)sources.push(`<h3>Crafted with ${esc([...new Set(mb.map(r=>r.prof))].join(" or "))}</h3><ul class="recs">${mb.map(r=>recipeRow(r,id)).join("")}</ul>`);
  if(dr.length)sources.push(`<h3>Farm spots where it drops</h3><ul class="drops">${dr.map(d=>`<li><a href="/farm/${d.f._s}/"><b>${esc(d.f.n)}</b></a><small>${esc(d.f.zone)} · ${d.skin?"skinning, ":""}about ${num(d.rate*100)} per 100 ${d.u==="node"?"nodes":d.skin?"skins":"kills"}</small></li>`).join("")}</ul><p class="note">Drop rates come from the Classic loot tables, which Forever mostly kept.</p>`);
  const W=LV[id]===2?worth(id,mb):null;
  const body=`${CSS}${W?W.top:""}<div class="ihero">${icon(id,true)}<p class="isub"><b style="color:${qc(id)}">${esc(n)}</b>${kick?`<span>${esc(kick)}</span>`:""}</p><a class="wh" href="https://www.wowhead.com/forever/item=${id}" rel="noopener" target="_blank">Wowhead ↗</a></div>
<section class="card ilive" data-id="${id}" data-made="${made}"><div class="ihead"><h2>Price on <span class="ihn">Normal Alliance US</span></h2><div class="ipick" hidden><select class="ip-r" aria-label="Ruleset">${Object.entries(RUL).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select><select class="ip-f" aria-label="Faction">${Object.entries(FAC).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select><select class="ip-g" aria-label="Region"><option value="us">US</option><option value="eu">EU</option></select></div></div>
<div class="facts">${facts.map(([l,k,v])=>`<div><small>${l}</small><b class="${k}">${v}</b></div>`).join("")}</div>
<div class="ichw">${chart(id,DEF)}</div><p class="note iupd">Prices from Blizzard's auction house data, ${made.slice(0,16).replace("T"," ")} UTC.</p></section>
${W?W.now+W.get+W.more:""}<div class="two"><div><h2 class="sec">Price on every auction house</h2>${houseTable(id)}<p class="note">Cheapest house in green, most expensive in red. Americas average ${money(us)}, Europe average ${money(eu)}.</p></div>
<div><h2 class="sec">Item facts</h2><div class="card"><dl class="idl">${[["Category",CATN[cat]?CATN[cat].replace(/s$/,"").replace(/Food and drin$/,"Food and drink"):cat],m[12]?["Slot",m[12]]:0,m[6]?["Binds",m[6]==="BoE"?"When equipped":"When picked up"]:0,m[3]?["Stack size",m[3]]:0,vendor?["Sells to a vendor for",money(vendor)]:0,m[7]&&!mb.length?["Made with",m[7]]:0].filter(Boolean).map(([a,b])=>`<dt>${a}</dt><dd>${esc(b)}</dd>`).join("")}</dl></div>
${W?W.stats:""}${sources.length?`<h2 class="sec">${W&&W.get?"Recipe and materials":"How to get it"}</h2><div class="card">${sources.join("")}</div>`:""}</div></div>
${ui.length?`<h2 class="sec">Used to make <small>${ui.length} recipe${ui.length>1?"s":""}</small></h2><ul class="recs grid2">${ui.slice(0,6).map(r=>recipeRow(r,id)).join("")}</ul>${ui.length>6?`<details class="more"><summary>Show ${ui.length-6} more recipe${ui.length>7?"s":""}</summary><ul class="recs grid2">${ui.slice(6).map(r=>recipeRow(r,id)).join("")}</ul></details>`:""}`:""}
${rel2.length?`<h2 class="sec">Other ${cat==="Other"?"items":esc((CATN[cat]||cat).toLowerCase())} people trade most</h2><div class="irel">${rel2.map(x=>{const r=cur(x,DEF);return`<a href="/item/${S[x]}/" data-id="${x}">${icon(x)}<span><b style="color:${qc(x)}">${esc(names[x])}</b><small class="rp">${r?money(r[0]):"–"}</small></span></a>`}).join("")}</div>`:""}
<a class="cta" href="/flips/"><b>Find flips and price everything in the live app</b><span>Buy-low sell-high flips, crafting profit with live costs, and a watchlist with price targets for your own auction house.</span></a>${JS}`;
  const nt=W&&NOTES[id];
  write(rel,page({rel,noindex:!LV[id],title:nt?nt.title:`${n} Price – WoW Forever Auction House`,desc:nt?nt.desc:desc,h1:`${n} price in WoW Forever`,kick:"",crumbs:[["Item prices","/items/"],[CATN[cat]||cat,"/items/#"+slug(cat)],[n,"/"+rel+"/"]],body,og:"item-"+S[id]}))}
 // Hub
 const groups={};for(const id of pick)(groups[catOf(id)]=groups[catOf(id)]||[]).push(id);
 const order=["Material","Consumable","Food","Gear","Recipe","Usable","Bag","Pet","Darkmoon card","Other"].filter(k=>groups[k]);
 write("items",page({rel:"items",title:`WoW Forever Auction House Prices: ${pick.length} Items`,desc:`Live WoW Forever auction house prices for ${pick.length} items: materials, consumables, gear and recipes on all 24 auction houses, updated every hour.`,h1:"WoW Forever item prices",kick:`${pick.length} items · updated hourly`,crumbs:[["Item prices","/items/"]],
  body:`${CSS}<p class="intro">${pick.length} items that trade on the WoW Forever auction houses, the biggest sellers first. Pick your auction house and every price below updates. Open an item for its price on all 24 houses, the week's trend, how to craft it and where it drops.</p>
<div class="ilive hub" data-made="${made}"><div class="ihead"><div class="ipick" hidden><select class="ip-r" aria-label="Ruleset">${Object.entries(RUL).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select><select class="ip-f" aria-label="Faction">${Object.entries(FAC).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select><select class="ip-g" aria-label="Region"><option value="us">US</option><option value="eu">EU</option></select></div><input class="ifind" type="search" placeholder="Find an item" aria-label="Find an item"></div>
<nav class="icats">${order.map(k=>`<a href="#${slug(k)}">${CATN[k]} <small>${groups[k].length}</small></a>`).join("")}</nav>
${order.map(k=>`<h2 class="sec" id="${slug(k)}">${CATN[k]} <small>${groups[k].length}</small></h2><div class="tbl"><table class="ihub"><thead><tr><th>Item</th><th>Price</th><th>Sold a day</th><th>Listed</th></tr></thead><tbody>${groups[k].map(id=>{const r=cur(id,DEF);return`<tr data-id="${id}" data-n="${esc(names[id].toLowerCase())}"><td>${ilink(id)}</td><td class="c-m">${r?money(r[0]):"–"}</td><td class="c-s">${r?num(r[2]):"–"}</td><td class="c-u">${r?num(r[3]):"–"}</td></tr>`}).join("")}</tbody></table></div>`).join("")}</div>${JS}`}));
 console.log(`items ${pick.length} pages, ${pick.filter(id=>LV[id]).length} in Google, ${pick.filter(id=>LV[id]===2).length} with "Worth knowing"`);
 // Site search source (scripts/searchindex.js adds the page titles and writes /search.json)
 const ic=id=>{const m=meta[id],q=pa.items&&pa.items[id];return m&&m[2]!=null?"f"+m[2]:q&&q[1]!=null?"p"+q[1]:""};
 const srch={it:pick.map(id=>[+id,names[id],S[id],(meta[id]||[])[1]??1,ic(id)]),rc:[]};
 const seenR={};for(const [pk,pr] of Object.entries(pa.profs))for(const r of pr.r){const k=pk+"|"+r[1];if(seenR[k])continue;seenR[k]=1;
  srch.rc.push([r[1],pr.n,r[2],S[r[6]]?"/item/"+S[r[6]]+"/":"/crafting-profits/"+pk+"/",ic(r[6]),r[6]&&(meta[r[6]]||[])[1]!=null?meta[r[6]][1]:1])}
 return{S,names,icon,qc,srch};
};
