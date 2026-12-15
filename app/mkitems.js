// Item price pages: /item/<slug>/ for the most traded items on the 24 WoW Forever auction houses, plus the /items/ hub.
// Called from mkpages.js. Prices on the pages are filled in at build time and refreshed in the browser from /ip.json,
// which scripts/itemprices.js rewrites every hour from fl/*.json (see .github/workflows/prices.yml).
const fs=require("fs"),path=require("path");
const IP=require("../scripts/itemprices.js");
module.exports=function({D,OUT,SITE,page,write,esc,slug,FARMS,PJ,ogs}){
 const DATA=path.join(D,"..","data"),N_PAGES=500,DEF="normal-alliance-us";
 const meta=JSON.parse(fs.readFileSync(path.join(DATA,"flipmeta.json"),"utf8")).items;
 const pa=JSON.parse(fs.readFileSync(path.join(D,"pa-data.json"),"utf8"));
 const fl=IP.readHouses(path.join(DATA,"fl"));
 if(!Object.keys(fl).length){console.log("items: no fl/*.json, skipped");return{S:{},names:{},icon:()=>`<span class="ii none"></span>`,qc:()=>"#fff",srch:{it:[],rc:[]}}}
 const names={};for(const h of Object.values(fl))Object.assign(names,h.names||{});
 for(const [id,m] of Object.entries(meta))names[id]=m[0];
 // Rank by gold traded a day across every house (market price x sold a day)
 const vol={},seenIn={};
 for(const h of Object.values(fl))for(const r of h.rows||[]){if(!(r[1]>0))continue;vol[r[0]]=(vol[r[0]]||0)+r[1]*(r[3]||0);seenIn[r[0]]=(seenIn[r[0]]||0)+1}
 const pick=Object.keys(vol).filter(id=>names[id]&&seenIn[id]>=6&&vol[id]>0).sort((a,b)=>vol[b]-vol[a]).slice(0,N_PAGES);
 // Unique slugs
 const S={},taken={};for(const id of pick){let s=slug(names[id]);if(taken[s])s+="-"+id;taken[s]=1;S[id]=s}
 fs.writeFileSync(path.join(OUT,"item-ids.json"),JSON.stringify(pick.map(Number)));
 const snap=IP.build(fl,pick);fs.writeFileSync(path.join(OUT,"ip.json"),JSON.stringify(snap));
 const HOUSES=snap.houses,hix=Object.fromEntries(HOUSES.map((h,i)=>[h,i]));
 const RUL={normal:"Normal",pvp:"PvP",rp:"RP",rppvp:"RP-PvP"},FAC={alliance:"Alliance",horde:"Horde",blackwater:"Blackwater"};
 const QCOL=["#9d9d9d","#ffffff","#1eff00","#0070dd","#a335ee","#ff8000"];
 const {money,num,chart:drawChart}=require("./site/assets/item.js");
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
 const cur=(id,h)=>{const r=snap.p[id]&&snap.p[id][hix[h]];return r||null};
 const hist=(id,h)=>{const x=snap.d[id]&&snap.d[id][hix[h]];return x||null};
 const chart=(id,h)=>drawChart(hist(id,h),snap.day);
 const houseTable=id=>{const rows=Object.keys(RUL).flatMap(ru=>["us","eu"].map(rg=>[ru,rg]));
  const all=HOUSES.map(h=>cur(id,h)).filter(r=>r&&r[0]>0).map(r=>r[0]);const lo=Math.min(...all),hi=Math.max(...all);
  return`<div class="tbl"><table class="iht"><thead><tr><th>Auction house</th>${Object.values(FAC).map(f=>`<th>${f}</th>`).join("")}</tr></thead><tbody>${rows.map(([ru,rg])=>`<tr><th>${RUL[ru]} <small>${rg.toUpperCase()}</small></th>${Object.keys(FAC).map(fa=>{const h=`${ru}-${fa}-${rg}`,r=cur(id,h);return`<td data-h="${h}"${r&&r[0]===lo?' class="lo"':r&&r[0]===hi&&hi>lo?' class="hi"':""}>${r&&r[0]>0?`<b>${money(r[0])}</b><small>${num(r[2])} sold a day</small>`:`<span class="na">Not listed</span>`}</td>`}).join("")}</tr>`).join("")}</tbody></table></div>`};
 const avg=(id,rg)=>{const v=HOUSES.filter(h=>h.endsWith(rg)).map(h=>cur(id,h)).filter(r=>r&&r[0]>0).map(r=>r[0]);return v.length?v.reduce((a,b)=>a+b,0)/v.length:0};
 const recipeRow=(r,focus)=>`<li class="rec"><div class="rh">${r.out&&r.out!==+focus?ilink(r.out):""}<b>${esc(r.name)}</b><small>${esc(r.prof)} ${r.learn}${r.min>1||r.max>1?` · makes ${r.min===r.max?r.min:r.min+"-"+r.max}`:""} · ${SRC[r.src]||"Trainer"}</small></div><div class="rr">${r.re.map(([rid,q])=>`<span class="rq">${q}× ${ilink(rid)}</span>`).join("")}</div></li>`;
 const catOf=id=>{const m=meta[id];return m?m[5]:"Other"};
 const CATN={Material:"Materials",Consumable:"Consumables",Gear:"Gear",Recipe:"Recipes",Usable:"Usable items",Bag:"Bags",Food:"Food and drink",Pet:"Pets","Darkmoon card":"Darkmoon cards",Other:"Other"};
 const CSS='<link rel="stylesheet" href="/assets/item.css">';
 const JS=`<script src="/assets/item.js" defer></script>`;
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
  const body=`${CSS}<div class="ihero">${icon(id,true)}<p class="isub"><b style="color:${qc(id)}">${esc(n)}</b>${kick?`<span>${esc(kick)}</span>`:""}</p><a class="wh" href="https://www.wowhead.com/forever/item=${id}" rel="noopener" target="_blank">Wowhead ↗</a></div>
<section class="card ilive" data-id="${id}" data-made="${made}"><div class="ihead"><h2>Price on <span class="ihn">Normal Alliance US</span></h2><div class="ipick" hidden><select class="ip-r" aria-label="Ruleset">${Object.entries(RUL).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select><select class="ip-f" aria-label="Faction">${Object.entries(FAC).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select><select class="ip-g" aria-label="Region"><option value="us">US</option><option value="eu">EU</option></select></div></div>
<div class="facts">${facts.map(([l,k,v])=>`<div><small>${l}</small><b class="${k}">${v}</b></div>`).join("")}</div>
<div class="ichw">${chart(id,DEF)}</div><p class="note iupd">Prices from Blizzard's auction house data, ${made.slice(0,16).replace("T"," ")} UTC. Each point on the chart is one day's market price. Point at the line, or touch it, to see the price that day.</p></section>
<div class="two"><div><h2 class="sec">Price on every auction house</h2>${houseTable(id)}<p class="note">Cheapest house in green, most expensive in red. Americas average ${money(us)}, Europe average ${money(eu)}.</p></div>
<div><h2 class="sec">Item facts</h2><div class="card"><dl class="idl">${[["Category",CATN[cat]?CATN[cat].replace(/s$/,"").replace(/Food and drin$/,"Food and drink"):cat],m[12]?["Slot",m[12]]:0,m[6]?["Binds",m[6]==="BoE"?"When equipped":"When picked up"]:0,m[3]?["Stack size",m[3]]:0,vendor?["Sells to a vendor for",money(vendor)]:0,m[7]&&!mb.length?["Made with",m[7]]:0].filter(Boolean).map(([a,b])=>`<dt>${a}</dt><dd>${esc(b)}</dd>`).join("")}</dl></div>
${sources.length?`<h2 class="sec">How to get it</h2><div class="card">${sources.join("")}</div>`:""}</div></div>
${ui.length?`<h2 class="sec">Used to make <small>${ui.length} recipe${ui.length>1?"s":""}</small></h2><ul class="recs grid2">${ui.slice(0,6).map(r=>recipeRow(r,id)).join("")}</ul>${ui.length>6?`<details class="more"><summary>Show ${ui.length-6} more recipe${ui.length>7?"s":""}</summary><ul class="recs grid2">${ui.slice(6).map(r=>recipeRow(r,id)).join("")}</ul></details>`:""}`:""}
${rel2.length?`<h2 class="sec">Other ${esc((CATN[cat]||cat).toLowerCase())} people trade most</h2><div class="irel">${rel2.map(x=>{const r=cur(x,DEF);return`<a href="/item/${S[x]}/" data-id="${x}">${icon(x)}<span><b style="color:${qc(x)}">${esc(names[x])}</b><small class="rp">${r?money(r[0]):"–"}</small></span></a>`}).join("")}</div>`:""}
<a class="cta" href="/flips/"><b>Find flips and price everything in the live app</b><span>Buy-low sell-high flips, crafting profit with live costs, and a watchlist with price targets for your own auction house.</span></a>${JS}`;
  write(rel,page({rel,title:`${n} Price – WoW Forever Auction House`,desc,h1:`${n} price in WoW Forever`,kick:"",crumbs:[["Item prices","/items/"],[CATN[cat]||cat,"/items/#"+slug(cat)],[n,"/"+rel+"/"]],body,og:"item-"+S[id]}))}
 // Hub
 const groups={};for(const id of pick)(groups[catOf(id)]=groups[catOf(id)]||[]).push(id);
 const order=["Material","Consumable","Food","Gear","Recipe","Usable","Bag","Pet","Darkmoon card","Other"].filter(k=>groups[k]);
 write("items",page({rel:"items",title:`WoW Forever Auction House Prices: ${pick.length} Most Traded Items`,desc:`Live WoW Forever auction house prices for the ${pick.length} most traded items: materials, consumables, gear and recipes on all 24 auction houses, updated every hour.`,h1:"WoW Forever item prices",kick:`${pick.length} most traded items · updated hourly`,crumbs:[["Item prices","/items/"]],
  body:`${CSS}<p class="intro">The ${pick.length} items that trade the most gold on the WoW Forever auction houses. Pick your auction house and every price below updates. Open an item for its price on all 24 houses, the week's trend, how to craft it and where it drops.</p>
<div class="ilive hub" data-made="${made}"><div class="ihead"><div class="ipick" hidden><select class="ip-r" aria-label="Ruleset">${Object.entries(RUL).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select><select class="ip-f" aria-label="Faction">${Object.entries(FAC).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select><select class="ip-g" aria-label="Region"><option value="us">US</option><option value="eu">EU</option></select></div><input class="ifind" type="search" placeholder="Find an item" aria-label="Find an item"></div>
<nav class="icats">${order.map(k=>`<a href="#${slug(k)}">${CATN[k]} <small>${groups[k].length}</small></a>`).join("")}</nav>
${order.map(k=>`<h2 class="sec" id="${slug(k)}">${CATN[k]} <small>${groups[k].length}</small></h2><div class="tbl"><table class="ihub"><thead><tr><th>Item</th><th>Price</th><th>Sold a day</th><th>Listed</th></tr></thead><tbody>${groups[k].map(id=>{const r=cur(id,DEF);return`<tr data-id="${id}" data-n="${esc(names[id].toLowerCase())}"><td>${ilink(id)}</td><td class="c-m">${r?money(r[0]):"–"}</td><td class="c-s">${r?num(r[2]):"–"}</td><td class="c-u">${r?num(r[3]):"–"}</td></tr>`}).join("")}</tbody></table></div>`).join("")}</div>${JS}`}));
 console.log("items",pick.length);
 // Site search source (scripts/searchindex.js adds the page titles and writes /search.json)
 const ic=id=>{const m=meta[id],q=pa.items&&pa.items[id];return m&&m[2]!=null?"f"+m[2]:q&&q[1]!=null?"p"+q[1]:""};
 const srch={it:pick.map(id=>[+id,names[id],S[id],(meta[id]||[])[1]??1,ic(id)]),rc:[]};
 const seenR={};for(const [pk,pr] of Object.entries(pa.profs))for(const r of pr.r){const k=pk+"|"+r[1];if(seenR[k])continue;seenR[k]=1;
  srch.rc.push([r[1],pr.n,r[2],S[r[6]]?"/item/"+S[r[6]]+"/":"/crafting-profits/"+pk+"/",ic(r[6]),r[6]&&(meta[r[6]]||[])[1]!=null?meta[r[6]][1]:1])}
 return{S,names,icon,qc,srch};
};
