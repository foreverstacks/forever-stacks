{
const $=s=>document.querySelector(s);
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store={get(k,d){try{const v=localStorage.getItem("fgl:"+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem("fgl:"+k,JSON.stringify(v))}catch(e){}}};
const coin=g=>{if(g==null||isNaN(g))return '<span class="mut">–</span>';const neg=g<0;let c=Math.round(Math.abs(g)*10000);const G=Math.floor(c/10000),S=Math.floor(c%10000/100),C=c%100;let h="";if(G)h+=G.toLocaleString()+'<i class="g"></i>';if(S||G&&C)h+=S+'<i class="s"></i>';if(C||(!G&&!S))h+=C+'<i class="c"></i>';return '<span class="coin">'+(neg?"−":"")+h+"</span>"};
const pct=v=>v==null?'<span class="mut">–</span>':'<span class="'+(v>0?"up":v<0?"down":"mut")+'">'+(v>0?"+":"")+(Math.abs(v)>=100?Math.round(v):v.toFixed(1))+"%</span>";
const parseGold=s=>{s=String(s||"").trim().toLowerCase();if(!s)return null;if(/^[\d.]+$/.test(s))return parseFloat(s);let g=0,ok=false;s.replace(/([\d.]+)\s*([gsc])/g,(_,v,u)=>{ok=true;g+=u==="g"?+v:u==="s"?v/100:v/10000});return ok?g:null};
const CUT=0.05,BW=0.15;
const RL={normal:"Normal",pvp:"PvP",rp:"Roleplay",rppvp:"Roleplay PvP"},RG={us:"Americas",eu:"Europe"};

const TYPES={aoe:"AoE farm",dungeon:"Solo dungeon",grind:"Mob grind",skin:"Skinning",gather:"Gathering",pick:"Pickpocket",craft:"Crafting",group:"Group runs"};

let state={armor:store.get("armor","cloth"),rule:store.get("rule","normal"),fac:store.get("fac","alliance"),reg:store.get("reg","us"),tab:"today",fside:"own",cls:store.get("cls","paladin"),cspec:"all",prof:store.get("prof","mining"),ccls:store.get("ccls","paladin"),ecls:store.get("ecls","paladin"),pcls:store.get("pcls",null),pspec:store.get("pspec",0),praids:store.get("praids",null),pst:store.get("pst",1),gtype:store.get("gtype","leather"),glvl:"all",type:"all",sort:{k:"profit",d:-1},q:"",pmode:"one"};
let stars=store.get("stars",[]),mine=store.get("mine",{});

const mkey=()=>[state.rule,state.fac,state.reg].join("-");
const islot=(n,c)=>INAME[n]?`<span class="slot wi ${c||""}"><img src="${IIMG[INAME[n]]}" alt="" width="48" height="48" loading="lazy" decoding="async"></span>`:slot(itemIcon(n),c);
const itm=n=>`<span class="it">${islot(n,"sm")}<span class="nm">${esc(n)}</span></span>`;
const cic=(k,c)=>CLSIMG[k]?`<span class="cico ${c||""}"><img src="${CLSIMG[k]}" alt="" width="64" height="64" decoding="async"></span>`:ic(k);
const H=(k,t)=>`<h3>${ic(k)}${t}</h3>`;



/* ---------- tracked items, sellers, history ---------- */
let DATA={items:{},sellers:{}},HIST={items:{},sold:{}};
const TBY={};TRACK.forEach(t=>TBY[t.n]=t);
const BASEMS=Date.parse("2026-11-01T00:00:00Z"),tms=m=>BASEMS+m*60000;
const RAID=Date.parse("2026-12-09T00:00:00Z");
const hk=()=>mkey();
const hname=k=>{const[r,f,g]=k.split("-");return RL[r]+" "+f[0].toUpperCase()+f.slice(1)+" "+g.toUpperCase()};
const sellers=()=>(DATA.sellers[hk()]||{rows:[]});
const sold=n=>sellers().rows.find(r=>r.n===n);
const itemOf=t=>DATA.items[String(t.id)]||{};
// ForeverDB's "average sale" is not reliable on its own (stacks and odd sales inflate it: Dense Sharpening Stone shows 14g).
// Use it only for a tracked item, and only when it sits close to that item's market price.
const mkt=t=>{const it=itemOf(t);return state.reg==="us"?it.us:it.eu};
const avgOk=(r,t)=>{if(!r||r.avg==null||!t)return false;const m=mkt(t);return m!=null&&r.avg>=m*0.6&&r.avg<=m*1.5};
const flAgo=()=>{if(!FL||!FL.made)return"";const m=Math.max(0,Math.round((Date.now()/1e3-FL.made)/60));return m<60?m+" min ago":Math.round(m/60)+" h ago"};
function price(t){const L=livePrice(t.id);if(L)return L;
 const it=itemOf(t),p=state.reg==="us"?it.us:it.eu;
 if(p!=null&&it.t&&Date.now()-Date.parse(it.t)<36*36e5)return{p,src:(state.reg==="us"?"US":"EU")+" middle market price, "+it.t.slice(0,10),kind:"region"};
 return{p:null,src:"None listed this hour"}}
function hser(t){const H=FL&&FL.hist&&FL.hist[hk()];const h=H&&H[String(t.id)];if(!h)return[];return h[1].map((v,i)=>[h[0]+i,v/1e4]).filter(p=>p[1]>0)}
function series(t){const h=HIST.items[String(t.id)]||{us:[],eu:[],h:{}};return h}
function chg(t,days){const d=hser(t);if(d.length>=2){const last=d[d.length-1],first=d.find(p=>p[0]>=last[0]-days)||d[0];return first===last||!first[1]?null:(last[1]-first[1])/first[1]*100}const s=series(t)[state.reg]||[];if(s.length<2)return null;const last=s[s.length-1],cut=last[0]-days*1440;const first=s.find(p=>p[0]>=cut)||s[0];if(first===last||!first[1])return null;return(last[1]-first[1])/first[1]*100}
function spark(t){const d=hser(t);const s=d.length>=3?d:(series(t)[state.reg]||[]).slice(-48);if(s.length<2)return '<span class="note">building</span>';const v=s.map(p=>p[1]),lo=Math.min(...v),hi=Math.max(...v),w=80,h=22;const pts=s.map((p,i)=>`${(i/(s.length-1)*w).toFixed(1)},${(h-2-(hi===lo?.5:(p[1]-lo)/(hi-lo))*(h-4)).toFixed(1)}`).join(" ");const up=v[v.length-1]>=v[0];return `<svg class="spark" data-hs="${s.map(p=>Math.round(d.length>=3?BASEMS+p[0]*864e5:tms(p[0]))+":"+Math.round(p[1]*1e4)).join(",")}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="${up?"var(--up)":"var(--down)"}" stroke-width="1.6"/></svg>`}
const gtxt=g=>g==null?"–":g>=100?Math.round(g)+"g":g>=1?g.toFixed(2).replace(/\.?0+$/,"")+"g":Math.round(g*100)+"s";
const dshort=ms=>new Date(ms).toLocaleDateString(undefined,{month:"short",day:"numeric"});

/* ---------- What sells (flips) ---------- */
function vFlips(){const el=$("#v-flips");const S=sellers(),k=hk();
 const ready=typeof FL!=="undefined"&&FL&&FL.v===2&&flHouse(k);
 const rows=(ready?FL.h[k]||[]:[]).map(r=>{const m=fmeta(r[0]),M=r[1]/1e4,sd=r[3]*.85;return{id:r[0],m,n:m.n,M,sold:sd,U:r[4],gold:sd*M}}).filter(r=>r.sold>=1&&r.m.stk>1&&!/^(Gear|Recipe)$/.test(r.m.cat)).sort((a,b)=>b.gold-a.gold);
 const fast=rows.filter(r=>r.sold>=10).length;
 const top=rows[0];
 const vs=TRACK.map(t=>{const it=itemOf(t),reg=state.reg==="us"?it.us:it.eu,s=sold(t.n);return avgOk(s,t)&&reg?{t,reg,avg:s.avg,d:(s.avg-reg)/reg*100,s}:null}).filter(Boolean).sort((a,b)=>b.d-a.d);
 const raid=TRACK.filter(t=>t.cat==="Raid consumable").map(t=>({t,r:price(t),s:sold(t.n),c:chg(t,7)}));
 const movers=TRACK.map(t=>({t,c:chg(t,7)})).filter(x=>x.c!=null).sort((a,b)=>Math.abs(b.c)-Math.abs(a.c)).slice(0,8);
 const days=Math.ceil((RAID-Date.now())/864e5);
 el.innerHTML=`<h2>What actually sells on ${esc(hname(k))}</h2><p class="lead">What players on your auction house are actually buying, and where your market sits against the rest of the region. Pick your ruleset, region and faction at the top; everything here follows it.</p>
 <div class="kpis"><div class="kpi">${slot("flips","lg")}<div class="t"><b>${ready?fast.toLocaleString():"–"}</b><span>items selling 10 or more a day here</span></div></div><div class="kpi">${slot("coins","lg")}<div class="t"><b>${top&&top.gold!=null?esc(top.n.length>24?top.n.slice(0,23)+"…":top.n):"–"}</b><span>most gold traded a day here${top?" (about "+Math.round(top.gold).toLocaleString()+"g)":""}</span></div></div><div class="kpi">${slot("watch","lg")}<div class="t"><b>${TRACK.length}</b><span>researched items tracked</span></div></div><div class="kpi">${slot("flask","lg")}<div class="t"><b>${days>0?days+" days":"Open"}</b><span>until raids open (Dec 9)</span></div></div></div>
 <div class="grid2"><div class="card">${H("deal","Biggest sellers on "+hname(k))}<p class="note">The 15 items that move the most gold a day on your auction house, from Blizzard's auction house API, read every hour${FL&&FL.at?" (last read "+esc(ago(FL.at[state.reg]||FL.at.us))+")":""}. Gold a day is sales a day times the market price. Sales are auctions that disappeared before they expired, less 15% for cancels. Gear and recipes are left out: they sell one at a time and get cancelled and relisted a lot, so their counts aren't reliable. Find each item's buy and sell prices on the Flips tab.</p><div class="scroll"><table class="stack"><thead><tr><th>Item</th><th class="n">Sold a day</th><th class="n">Listed now</th><th class="n">Market price</th><th class="n">Gold a day</th></tr></thead><tbody>${!ready?'<tr><td colspan="5" class="empty">Loading live sales for this auction house…</td></tr>':rows.length?rows.slice(0,15).map(r=>`<tr><td><span class="fnl">${ficon(r.m)}<b>${esc(r.n)}</b><button class="fcp" data-way="${esc(r.n)}" title="Copy &quot;${esc(r.n)}&quot; to paste in the auction house search" aria-label="Copy ${esc(r.n)}">${CPI}</button></span></td><td class="n" data-l="Sold a day">${Math.round(r.sold).toLocaleString()}</td><td class="n" data-l="Listed now">${r.U.toLocaleString()}</td><td class="n" data-l="Market price">${coin(r.M)}</td><td class="n" data-l="Gold a day"><b>${Math.round(r.gold).toLocaleString()}g</b></td></tr>`).join(""):'<tr><td colspan="5" class="empty">No sales data for this auction house yet.</td></tr>'}</tbody></table></div></div>
 <div><div class="card">${H("flips","Sell here or buy here")}<p class="note">Your auction house's average sale against the ${state.reg==="us"?"US":"EU"} market price. Above the market: craft or farm and sell it here. Below: buy here and hold.</p><div class="bars">${vs.length?vs.slice(0,10).map(x=>{const w=Math.min(50,Math.abs(x.d));return `<div class="row click" data-item="${esc(x.t.n)}"><span>${itm(x.t.n)}</span><div class="bar"><span style="left:${x.d>=0?50:50-w}%;width:${w}%;background:${x.d>=0?"var(--up)":"var(--down)"}"></span></div><span class="n">${pct(x.d)}</span></div>`}).join(""):'<div class="empty">Needs both a market price and a sale average for this auction house.</div>'}</div></div>
 <div class="card" style="margin-top:18px">${H("flask","Raid prep: consumables before Dec 9")}<div class="scroll"><table><tbody>${raid.map(x=>`<tr class="click" data-item="${esc(x.t.n)}"><td>${itm(x.t.n)}</td><td class="n">${coin(x.r.p)}</td><td class="n">${x.s?Math.round(x.s.sold)+"/day":'<span class="mut">–</span>'}</td><td class="n">${pct(x.c)}</td></tr>`).join("")}</tbody></table></div><p class="note">Stock up on herbs now (Black Lotus, Gromsblood, Dreamfoil, Mountain Silversage) and list flasks the weekend before raids open.</p></div></div></div>
 <div class="card" style="margin-top:20px">${H("up","Biggest moves this week, tracked items")}${movers.length?`<div class="bars">${movers.map(x=>{const w=Math.min(100,Math.abs(x.c));return `<div class="row click" data-item="${esc(x.t.n)}"><span>${itm(x.t.n)}</span><div class="bar"><span style="left:0;width:${w}%;background:${x.c>=0?"var(--up)":"var(--down)"}"></span></div><span class="n">${pct(x.c)}</span></div>`}).join("")}</div>`:'<p class="empty">Price history started Dec 3. Moves show here after a few hourly reads.</p>'}</div>`}

/* Tracked items (prices tab) and the watchlist live in trk.js */

/* ---------- item drawer with price chart ---------- */
// The other lines on an item's chart (hchart.js): both regions' market prices and every other auction house (one price a day, off until picked)
function hextra(id,k){const h=HIST.items[String(id)];if(!h)return[];const P=a=>(a||[]).map(p=>[tms(p[0]),p[1]*1e4]).filter(p=>p[1]>0).sort((a,b)=>a[0]-b[0]);
 return[{k:"us",name:"US market price",c:"#5b8cff",pts:P(h.us)},{k:"eu",name:"EU market price",c:"#b9a9d9",dash:1,pts:P(h.eu)},
  {k:"dots",name:"Every other auction house",short:"Other houses that day",c:"#7a8095",dots:1,pts:P(Object.entries(h.h||{}).filter(([x])=>x!==k).flatMap(([,v])=>v))}]}
// One price a day on this house, shown until the hourly prices load
function hdaily(k,id){const h=FL&&FL.hist&&FL.hist[k]&&FL.hist[k][String(id)];return h?h[1].map((v,i)=>[BASEMS+(h[0]+i)*864e5+432e5,v,1]).filter(p=>p[0]<Date.now()):[]}
function openItem(n){const d=$("#drawer");const t=TBY[n]||(typeof CID!=="undefined"&&CID[n]?{id:CID[n],n,why:"Raid consumable from the class guides. Its price refreshes every hour.",cat:"Consumable"}:null);const k=hk();
const it=t?itemOf(t):{};
 const s=sold(n),r=t?price(t):null,c=t?chg(t,7):null;
 d.innerHTML=`<button class="x" id="dx">Close</button><h3>${islot(n,"lg")}${esc(n)}</h3>${t?`<p class="note">${esc(t.why)} <span class="pill">${esc(t.cat)}</span></p>`:'<p class="note">Not on the tracked list, shown because it is a top seller on a house.</p>'}
 <div class="kpis" style="margin:10px 0">${r?`<div class="kpi"><div class="t"><b>${gtxt(r.p)}</b><span>${esc(r.src)}</span></div></div>`:""}${s?`<div class="kpi"><div class="t"><b>${Math.round(s.sold).toLocaleString()}</b><span>sold a day on ${esc(hname(k))}, ${s.st}% sell</span></div></div>`:""}${t?`<div class="kpi" id="dRange" hidden><div class="t"><b></b><span></span></div></div>`:""}${c!=null?`<div class="kpi"><div class="t"><b>${pct(c)}</b><span>this week</span></div></div>`:""}</div>
 <div id="chartBox"></div>
 <p class="note">Market prices from Blizzard's auction house data, read every hour since Dec 9. ${it.usList?`${Math.round(it.usList).toLocaleString()} listed across ${it.usHouses||"the"} US auction houses at the last read.`:""}</p>
 ${TBY[n]?`<button class="btn" id="dstar">${stars.includes(n)?"Remove from watchlist":"Add to watchlist"}</button>`:""}`;
 d.hidden=false;const cb=$("#chartBox");if(t)HC.mount(cb,{id:t.id,house:k,name:hname(k),daily:hdaily(k,t.id),extra:hextra(t.id,k),onrange:x=>{const q=$("#dRange");if(!q)return;q.hidden=!(x.hi>0);q.querySelector("b").textContent=x.lo===x.hi?gtxt(x.lo/1e4):gtxt(x.lo/1e4)+" to "+gtxt(x.hi/1e4);q.querySelector("span").textContent="low to high here, "+x.label.toLowerCase()}});$("#dx").onclick=()=>d.hidden=true;const b=$("#dstar");if(b)b.onclick=()=>{toggleStar(n);openItem(n)}}

/* Class gold guides (Dec 5 redesign) + Professions tab. Spliced into app.js by build.sh (replaces old gbar/vClasses). */
const MTYPE=[["dungeon","Solo dungeons"],["aoe","AoE farms"],["grind","Mob grinds"],["pick","Pickpocketing"],["group","Group runs"],["gather","Gathering"],["craft","Crafting"],["ah","Auction house"]];
const MTN=Object.fromEntries(MTYPE);
const tkey=m=>m.t==="skin"?"gather":m.t;
const PICO=[["tailor","_p_tailoring"],["alchem","_p_alchemy"],["blacksmith","_p_blacksmithing"],["leatherwork","_p_leatherworking"],["engineer","_p_engineering"],["enchant","_p_enchanting"],["cooking","_p_cooking"],["first aid","_p_firstaid"],["fishing","_p_fishing"]];
function mIco(m,cid){const s=(m.n+" "+m.req).toLowerCase();
 if(m.t==="aoe"&&cid&&INAME["_a_"+cid])return "_a_"+cid;
 if(m.t==="skin")return "_p_skinning";
 if(m.t==="gather")return /herb/.test(s)?"_p_herbalism":/mining|miner|\bore\b|thorium/.test(s)?"_p_mining":/skin/.test(s)?"_p_skinning":"_t_gather";
 if(m.t==="craft"){const n=m.n.toLowerCase();const h=PICO.find(([k])=>n.includes(k))||PICO.find(([k])=>s.includes(k));return h?h[1]:"_t_craft"}
 return "_t_"+m.t}
const kimg=(k,c)=>INAME[k]&&IIMG[INAME[k]]?`<span class="slot wi ${c||""}"><img src="${IIMG[INAME[k]]}" alt="" width="48" height="48" loading="lazy" decoding="async"></span>`:"";
const gtx=g=>g[0]===g[1]?g[0]+"g":g[0]+"–"+g[1]+"g";
const ccol=c=>c.color==="#FFFFFF"?"#f3f3f3":c.color;
function srcLabel(u){try{const h=new URL(u).hostname.replace(/^www\./,"");return /(^|\.)google\./.test(h)?"Google":({"ahledger.com":"AHledger","foreverdb.net":"ForeverDB","warcraft.wiki.gg":"Warcraft Wiki","wowhead.com":"Wowhead","icy-veins.com":"Icy Veins","method.gg":"Method","destructoid.com":"Destructoid","warcrafttavern.com":"Warcraft Tavern","wow-professions.com":"WoW-Professions","mobalytics.gg":"Mobalytics","gameleap.com":"GameLeap","worldofwarcraft.blizzard.com":"Blizzard","blizzardwatch.com":"Blizzard Watch","kami-labs.fr":"Kami Labs"})[h]||h}catch(_){return "Google"}}
function srcCard(urls,lead){const m=new Map();urls.forEach(u=>{if(!u)return;const l=srcLabel(u);const k=l==="Google"?"Google":u;if(!m.has(k))m.set(k,[l,l==="Google"?"https://www.google.com/search?q=WoW+Forever+gold+guide":u])});
 const seen=new Set();const list=[...m.values()].filter(([l,u])=>{const k=l+"|"+(l==="Google"?"":new URL(u).pathname);if(seen.has(k))return false;seen.add(k);return true});
 return srcPairs(list)}
function srcPairs(list){return `<details class="card srcs"><summary>Sources <small>${list.length}</small></summary><div class="srcl">${list.map(([l,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(l)}</a>`).join("")}</div></details>`}

/* ---------- Projected gold an hour ----------
   PJ (proj.js): kills or nodes an hour x Classic loot-table drop chances. fp.json: market price per item on every auction house
   (only items that sell at least once a day). Value per item = max(vendor price, market price after the auction house cut). */
let FPD=null,FPL=null;
function loadFP(){if(!FPL)FPL=fetch("fp.json",{cache:"no-store"}).then(r=>r.json()).then(d=>{FPD=d;if(["atlas","classes","today"].includes(state.tab))VIEWS[state.tab]()}).catch(()=>{FPD={h:{},at:{}}});return FPL}
const fpKey=()=>state.reg+"|"+state.rule+"|"+(state.fac==="horde"?"H":"A");
function pjSum(b,P){let t=b.v,parts=[];for(const[i,q,v]of b.it){const m=P[i]?P[i]*(1-CUT):0;const u=Math.max(v,m);t+=q*u;parts.push([i,q*u])}return[t,parts]}
/* Live prices: the 2-hourly flips refresh also reads these items (fl/<house>.json "c": [market, lowest, sold a day, listed]); use them when newer than fp.json. */
function pjPrices(){const base=Object.assign({},FPD.h[fpKey()]||{});let at=FPD.at&&FPD.at[state.reg];
 if(typeof FL!=="undefined"&&FL&&FL.v===2){flHouse(hk(),true);const c=FL.c&&FL.c[hk()];if(c&&+FL.made>+(FPD.made||0)){let n=0;for(const id in PJN){const r=c[id];if(r){n++;if(r[2]>=1)base[id]=r[0];else delete base[id]}}if(n)at=(FL.at&&FL.at[state.reg])||new Date(+FL.made*1000).toISOString()}}
 pjSane(base);return[base,at]}
/* Thin-market guard: an item listed on fewer than 4 of the 24 auction houses gets its vendor price, and no house's price may exceed 1.5 times the median across houses.
   One odd listing on a small house (a grey item posted at 8g) can't inflate a farm. */
function pjCaps(){if(FPD._cap)return FPD._cap;const all={};for(const k in FPD.h)for(const id in FPD.h[k]){const v=FPD.h[k][id];if(v>0)(all[id]=all[id]||[]).push(v)}
 const cap={};for(const id in all){const a=all[id].sort((x,y)=>x-y);cap[id]=a.length<4?0:1.5*a[a.length>>1]}return FPD._cap=cap}
function pjSane(base){const cap=pjCaps();for(const id in base){const c=cap[id];if(c===undefined)continue;if(!c)delete base[id];else if(base[id]>c)base[id]=c}}
/* Rare drops are kept out of the headline: a drop you would see in fewer than half your hours (at this kill rate) shows as a separate "luck" figure. */
/* Recipes, patterns, plans, formulas and schematics always count as rare: each sells to only a few buyers, so a farm can't bank on selling one an hour. */
const PJBOOK=/^(Recipe|Pattern|Plans|Formula|Schematic):/;
const isRare=(q,k,i)=>q<1&&(1-Math.pow(1-q,k)<0.5||PJBOOK.test(PJN[i]||""));
function proj(id,kh){id=PJMAP[id]||id;let m=PJ[id];if(!m||!FPD)return null;if(kh&&kh<m.k)m=Object.assign({},m,{k:kh});const P=pjPrices()[0];
 const com={v:m.v,it:m.it.filter(x=>!isRare(x[1],m.k,x[0]))},rar={v:0,it:m.it.filter(x=>isRare(x[1],m.k,x[0]))};
 const[b,bp]=pjSum(com,P),[lb,lp]=pjSum(rar,P);const K=m.k/1e4;const r={id,g:K*(m.c+b),luck:K*lb,k:m.k,u:m.u||(id.startsWith("g_")?"node":"kill"),skin:null,top:[]};
 const parts=bp.map(([i,c])=>[PJN[i]||"item "+i,K*c]);if(m.c)parts.push(["coin",K*m.c]);if(m.v)parts.push(["vendor items",K*m.v]);
 if(m.s){const[s,sp]=pjSum(m.s,P);r.skin=K*s;r.stop=sp.map(([i,c])=>[PJN[i]||"item "+i,K*c]).sort((a,b)=>b[1]-a[1]).slice(0,2)}
 r.top=parts.sort((a,b)=>b[1]-a[1]).filter(x=>x[1]>0).slice(0,3);r.ltop=lp.map(([i,c])=>[PJN[i]||"item "+i,K*c]).sort((a,b)=>b[1]-a[1]).filter(x=>x[1]>=0.05).slice(0,2);
 const big=rar.it.map(([i,q,v])=>({n:PJN[i]||"item "+i,q,u:Math.max(v,P[i]?P[i]*(1-CUT):0)})).sort((a,b)=>b.q*b.u-a.q*a.u)[0];
 if(big&&big.u>=1e4)r.lbig={n:big.n,g:big.u/1e4,hrs:1/(1-Math.pow(1-big.q,m.k))};return r}
const pjg=g=>g>=10?Math.round(g)+"g":g>=1?g.toFixed(1).replace(/\.0$/,"")+"g":Math.round(g*100)+"s";
const pjRange=(a,b)=>Math.abs(a-b)<0.05*Math.max(a,b)?pjg(Math.max(a,b)):pjg(Math.min(a,b))+"–"+pjg(Math.max(a,b));
/* Projection for an atlas spot id or a gathering model ("g_mine60"); withSkin folds the skinning value into the main figure; kh caps kills an hour (a class method that kills one at a time on a spot timed with AoE). */
function pjFor(ids,withSkin,kh){if(!FPD){loadFP();return null}const rs=ids.map(id=>proj(id,kh)).filter(Boolean);if(!rs.length)return null;
 const tot=r=>r.g+(withSkin&&r.skin?r.skin:0);const v=rs.map(tot);return{lo:Math.min(...v),hi:Math.max(...v),rs,withSkin}}
const pjShare=(t,x)=>t>0?Math.round(x/t*100)+"%":"";
function pjText(P){const r=P.rs.slice().sort((a,b)=>b.g-a.g)[0];const tot=r.g+(P.withSkin&&r.skin?r.skin:0);
 const L=r.top.slice();if(P.withSkin&&r.skin)L.push(["skinning",r.skin]);const tops=L.sort((a,b)=>b[1]-a[1]).slice(0,4).map(([n,v])=>`${esc(n)} ${pjShare(tot,v)}`);
 return `About ${r.k} ${r.u==='run'?'runs':r.u==='node'?(r.id==='g_wreck'?'catches':'nodes'):'kills'} an hour at today's prices${r.u==='run'?' (bosses and the main trash packs; the 5-entry hourly limit applies)':''}. Most of it: ${tops.join(", ")}.${r.luck>=0.5?` Rare drops (seen in fewer than half your hours${r.ltop.length?", such as "+r.ltop.map(x=>esc(x[0])).join(" or "):""}) are left out of the figure, because most hours see none. Over many hours they average about ${pjg(r.luck)} an hour.${r.lbig?` Lucky drop: ${esc(r.lbig.n)} (${pjg(r.lbig.g)}), ${pjHrs(r.lbig.hrs)}.`:""}`:""}`}
function pjBadge(P,cls){if(!P)return "";const r=P.rs[0];const sk=!P.withSkin&&P.rs.some(x=>x.skin>0.05)?Math.max(...P.rs.map(x=>x.skin||0)):0;
 return `<div class="pjb ${cls||""}" title="Projected from drop chances and today's prices on ${esc(hname(hk()))}"><span class="pjl">Projected</span><b>${pjRange(P.lo,P.hi)}</b><span>an hour</span>${sk?`<small>+${pjg(sk)} with Skinning</small>`:""}${P.withSkin?`<small>with Skinning</small>`:""}</div>`}
const mPids=m=>m.pj?[m.pj]:m.gm?["g_"+m.gm]:(m.farm?[].concat(m.farm):[]);
const PJMAP={v4:"r_dmntrib",z15:"g_mine60",d1:"r_mara",d3:"r_brd",d4:"r_mastiff",d5:"r_strat",d6:"r_st",w2:"r_smaoe",y10:"g_clam",y19:"g_wreck"};
const WHOL={any:"Any class",best:"Any class, some faster",cls:"Class specific"};
const NOPJF={v3:"Boss route, not modeled yet",v1:"New Forever dungeon, no loot data yet",v2:"New Forever raid, no loot data yet",v5:"No loot model for this dungeon yet",w1:"No loot model for this dungeon yet",d2:"New Forever dungeon, no loot data yet",y39:"New Forever dungeon, no loot data yet",y13:"Forever-only mobs, no loot data yet",y14:"Forever-only mobs, no loot data yet",y35:"New Forever zone, no loot data yet",y36:"New Forever zone, no loot data yet",y37:"New Forever zone, no loot data yet",y40:"New Forever zone, no loot data yet",z1:"No loot model for this spot yet",z2:"No loot model for this spot yet",z3:"No loot model for this spot yet",z4:"Mining loop, no loot model yet",z5:"No loot model for this spot yet",z7:"Boss route with disenchanting, not modeled yet",z8:"Back-door route, not modeled yet",z9:"No loot model for this dungeon yet",z10:"Mining loop, no loot model yet",z11:"No loot model for this spot yet",z12:"Forever-only mobs, no loot data yet",z13:"No loot model for this spot yet",z14:"No loot model for this spot yet",z16:"Gathering spot, no loot model yet",z17:"No loot model for this spot yet",z18:"Mining spot, no loot model yet"};
const NOPJT={craft:"Crafting margins move with prices",group:"Loot is split with your group",ah:"Auction profit varies by market",pick:"Pickpocket coin isn't in the loot data"};
const noPj=m=>m.nopj||NOPJT[m.t]||"No loot data to model this yet";
/* Realistic gold an hour ("Typical hour"), used by the gold filter, the sort and the Farm finder.
   - Player tests are repriced to today: gk on a farm or method lists the test's key items as [item id, price in gold on the test day, share of the test's gold],
     and each share scales by today's price over the test-day price (capped at 1.25x). Coin and vendor loot don't move.
   - With a projection: the repriced low end averaged with today's projection, but never above 1.25x what the loot tables explain (drops plus skins),
     because one player's best hour with a specialist build, consumables or lucky drops is not what most players get.
   - Without a projection: the repriced low end less a quarter (selling, travel, repairs, competition and a player who isn't the tester). */
const repLo=x=>{if(x==null)return null;if(Array.isArray(x))return x[0];const m=String(x).match(/\d+(?:\.\d+)?/);return m?+m[0]:null};
const pjLuck=P=>P?Math.max(0,...P.rs.map(r=>r.luck||0)):0;
const pjSkin=P=>P?Math.max(0,...P.rs.map(r=>r.skin||0)):0;
const UNMOD=0.75;
const TYPT="Typical hour: what most players should expect today. The player test, repriced to today's auction prices, averaged with the projection and capped at 1.25x what the loot explains; with no projection, the repriced test less a quarter. Where many players' sessions were measured, it is averaged with that too.";
const blendG=(rep,P,cap)=>{const pj=P?P.hi:null;if(rep==null)return pj;if(pj==null)return rep*UNMOD;return Math.min((rep+pj)/2,1.25*(pj+(P.withSkin?0:pjSkin(P))),cap==null?Infinity:cap)};
function gDrift(gk){if(!gk||!gk.length||!FPD)return 1;const P=pjPrices()[0];let d=1;for(const[i,t,sh]of gk){const n=P[i];if(!n||!t)continue;d-=sh*(1-Math.min(1.25,n/1e4/t))}return Math.max(0.2,d)}
const fDrift=f=>gDrift(f.gk);
const mDrift=m=>{if(m.gk)return gDrift(m.gk);const id=m.farm?[].concat(m.farm)[0]:null;const f=id&&FARMS.find(x=>x.id===id);return f&&m.g&&f.gph&&repLo(f.gph)===m.g[0]?fDrift(f):1};
/* "50-85g" repriced by d (0.87 -> "43-74g"); null when prices haven't moved enough to matter. */
const gScale=(lo,hi,d)=>d>0.93&&d<1.07?null:(Math.round(lo*d)===Math.round(hi*d)?Math.round(lo*d)+"g":Math.round(lo*d)+"–"+Math.round(hi*d)+"g");
const gHi=x=>{if(Array.isArray(x))return x[1];const m=String(x||"").match(/(\d+(?:\.\d+)?)\s*(?:[-–]\s*(\d+(?:\.\d+)?))?/);return m?+(m[2]||m[1]):null};
/* The player-test box: today's repriced figure big, the tested figure and date small. */
/* One headline number per card (owner, Dec 11): "Estimated ≈ Xg an hour" in gold, nothing else.
   o: {v: expected gold an hour, t: [lo, hi, raw text, price drift, date] player test, P: projection, sk: show "+Xg with Skinning", gx: players' average, why: reason when there is no estimate, pk: per-kill fallback text} */
function expectBox(o,cls){const v=o.v;return `<div class="hgx${cls?" "+cls:""}"><span class="pjl">Estimated</span>${v!=null?`<b>≈ ${pjg(v)}</b><span class="hgu">an hour</span>`:`<b class="hgn">Not enough data yet</b>`}</div>`}
function testBox(cls,lo,hi,raw,d,date,P){const now=gScale(lo,hi,d),hc=hiClaim(lo*d,P);
 return `<div class="${cls}${hc?" hic":""}"><span class="pjl">Player test</span><b>${esc(now||raw)} <span>an hour</span></b>${now?`<small>Tested ${esc(raw)}${date?", "+esc(date):""}; ${d<1?"prices have fallen since":"prices have risen since"}</small>`:date?`<small>One player, ${esc(date)}</small>`:`<small>One player's report</small>`}${hc?`<small class="warn" title="${CLAIMW}">Far above today's estimate</small>`:""}</div>`}
const fRep=(f,P)=>f.gph?repLo(f.gph)*fDrift(f):f.pk&&P?f.pk*P.rs[0].k:null;
/* Third check: gx is what many players' farming sessions on this spot actually made (an independent multi-player measurement, loot only, no Skinning,
   US Normal Alliance prices, Dec 10), [low, high] gold an active hour. Where it exists the typical hour is the average of it and the figure above. */
const GXD="Dec 10";
const gxMid=x=>x?(x[0]+x[x.length-1])/2:null;
const withGx=(v,gx)=>gx==null?v:v==null?gx:(v+gx)/2;
const fGold=f=>{const P=pjFor([f.id],false);return withGx(blendG(fRep(f,P),P,f.gph?(repLo(f.gph)+gHi(f.gph))/2*fDrift(f):null),gxMid(f.gx))};
const mGx=m=>{if(m.gx)return gxMid(m.gx);if(["aoe","dungeon","pick","craft","group","ah"].includes(m.t))return null;const id=m.farm&&!Array.isArray(m.farm)?m.farm:null;const f=id&&FARMS.find(x=>x.id===id);return f?gxMid(f.gx):null};
const mGold=m=>{if(m.ff){const f=FARMS.find(x=>x.id===m.farm);return f?fGold(f):null}const P=pjFor(mPids(m),m.t==="skin",m.kh);return withGx(blendG(m.g?m.g[0]*mDrift(m):null,P,m.g?(m.g[0]+m.g[1])/2*mDrift(m):null),mGx(m))}
const sGold=(s,P)=>{const d=gDrift(s.gk);return withGx(blendG(s.g?s.g[0]*d:null,P,s.g?(s.g[0]+s.g[1])/2*d:null),gxMid(s.gx))};;
/* A player claim more than twice everything the loot tables can explain (drops, rare drops and skins at today's prices) gets a warning. */
const hiClaim=(lo,P)=>lo!=null&&P&&lo>=20&&lo>2*(P.hi+pjLuck(P)+(P.withSkin?0:pjSkin(P)));
const CLAIMW="Far above what today's prices and drop rates explain: likely a lucky hour, launch-week prices or chests and BoE drops the loot tables don't cover.";
/* Rare drops are shown as odds in the card details (never in the gold boxes, per owner): "+50g an hour" from a 190g formula that drops once in 4 hours would mislead. */
const pjHrs=h=>h<1.5?"most hours":h<10?"about 1 hour in "+Math.round(h):h<100?"about 1 hour in "+Math.round(h/5)*5:"under 1 hour in 100";
const luckLine=P=>{const l=pjLuck(P);if(l<0.5)return "";const r=P.rs.filter(x=>x.lbig).sort((a,b)=>b.lbig.g/b.lbig.hrs-a.lbig.g/a.lbig.hrs)[0];
 return `<small class="luck" title="Drops you would see in fewer than half your hours. They are not in the main figure; over many hours they average about ${pjg(l)} an hour.">${r?`Lucky drop: ${esc(r.lbig.n)} (${pjg(r.lbig.g)}), ${pjHrs(r.lbig.hrs)}`:`+${pjg(l)} rare-drop luck`}</small>`};
const GBANDS=[["all","Any amount","Every farm"],["u5","Under 5g","Early levelling"],["5","5–15g","Levelling farms"],["15","15–30g","Solid earners"],["30","30g and up","Best farms at 60"]];
const inBand=(v,b)=>b==="all"||(v!=null&&(b==="u5"?v<5:b==="5"?v>=5&&v<15:b==="15"?v>=15&&v<30:v>=30));
const pjSlot=(P,why)=>P?pjBadge(P):`<div class="pjb none"><span class="pjl">Projected</span><b>${FPD?"Not modeled":"Loading"}</b>${FPD?`<small>${esc(why)}</small>`:""}</div>`;

const tIco=(k,cid)=>k==="gather"?"_p_herbalism":k==="aoe"&&cid&&INAME["_a_"+cid]?"_a_"+cid:"_t_"+k;
/* "m_cap" is the player's own capital: Stormwind for Alliance, Orgrimmar for Horde. */
const locById=id=>{if(id==="m_cap")id=state.fac==="horde"?"m_cap_h":"m_cap_a";return FARMS.find(f=>f.id===id)||(typeof MLOC!=="undefined"?MLOC.find(f=>f.id===id):null)};
const mLocIds=m=>[...new Set([...(m.farm?[].concat(m.farm):[]),...(m.loc?[].concat(m.loc):[])])];
function mLoc(m){const all=mLocIds(m).map(locById).filter(Boolean);if(!all.length)return "";const fs=all.slice(0,2),more=all.slice(2);
 return `<div class="mloc">${fs.map(f=>{const W=wayList(f);return `<div class="mlr"><button class="fmap" data-zoom="${f.id}" aria-label="Enlarge the ${esc(f.zone)} map">${zoneMap(f)}</button><div class="mlw"><span class="k">${fs.length>1||!FARMS.includes(f)?esc(f.n):"Spot on the map"}</span>${f.at?`<p class="mlat">${esc(f.at)}</p>`:""}<div class="coords">${W.map((w,i)=>`<button class="way" data-way="${esc(w.cmd)}" title="Copy this /way command for TomTom">${W.length>1?`<i>${i+1}</i>`:""}<code>${esc(w.cmd)}</code><span class="cp">${CPI}Copy</span></button>`).join("")}</div>${FARMS.includes(f)?`<button class="mlgo" data-goto="${f.id}">Open in Farm Spots →</button>`:`<span class="conf ${f.conf}">${CONF[f.conf]}</span>`}</div></div>`}).join("")}${more.length?`<p class="note mlmore">Also: ${more.map(x=>`<button class="lnk" data-zoom="${x.id}">${esc(x.n)} (${esc(x.zone)}) map</button>`).join(", ")}</p>`:""}</div>`}
function vClasses(){const el=$("#v-classes");
 const sel=state.cls==="all"?null:CLASSES.find(c=>c.id===state.cls);
 const spec=sel&&state.cspec&&sel.specs.some(s=>s.name===state.cspec)?state.cspec:"all";
 const ctile=c=>`<a data-nav href="${rHref("classes/"+c.id)}" class="ctile${state.cls===c.id?" on":""}" data-cls="${c.id}" aria-pressed="${state.cls===c.id}" style="--cc:${ccol(c)}">${cic(c.id,"lg")}<span>${esc(c.name)}</span></a>`;
 const head=`<div class="chero"><h1>${sel?(spec!=="all"?esc(spec)+" ":"")+esc(sel.name)+": Gold Guide for WoW Forever":"WoW Forever class gold guides"}</h1><p class="chsub">${sel?`Every way a ${esc(sel.name)} makes gold on WoW Forever: solo farms for each spec, gathering routes and the crafts that pay, with where to go, what you need and what it earns.`:`How every class and spec makes gold on WoW Forever, from levelling farms to level 60 dungeon routes, gathering and crafting. Pick your class.`}</p></div>
 <div class="pick"><div class="pkl"><span>Class</span></div><div class="cgrid" role="group" aria-label="Class"><a data-nav href="${rHref("classes")}" class="ctile all${!sel?" on":""}" data-cls="all" aria-pressed="${!sel}" style="--cc:var(--gold)"><span class="cico lg allc">${ic("classes")}</span><span>All classes</span></a>${CLASSES.map(ctile).join("")}</div></div>`;
 if(!sel){
  el.innerHTML=head+`<div class="covw">${CLASSES.map(c=>{const r=c.methods.filter(m=>!m.unv&&tkey(m)!=="group").map(m=>[m,mGold(m)]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1])[0];const n=t=>c.methods.filter(m=>tkey(m)===t).length;
   return `<a data-nav href="${rHref("classes/"+c.id)}" class="card cov" data-cls="${c.id}" style="--cc:${ccol(c)}"><div class="covh">${cic(c.id,"lg")}<h3 style="color:${ccol(c)}">${esc(c.name)}</h3><span class="covn">${c.methods.length} methods</span></div>
   <div class="covs">${c.specs.map(s=>`<span>${spIco(c.id,s.name)}${esc(s.name)}</span>`).join("")}</div>
   ${r?`<div class="covb"><span class="lbl">Best solo farm</span><b>${esc(r[0].n)}</b><em>Estimated ≈ ${pjg(r[1])} an hour</em></div>`:""}
   <div class="covt">${n("gather")?`<span>${kimg("_p_herbalism","sm")}${n("gather")} gathering</span>`:""}${n("craft")?`<span>${kimg("_t_craft","sm")}${n("craft")} crafting</span>`:""}${n("dungeon")?`<span>${kimg("_t_dungeon","sm")}${n("dungeon")} dungeon</span>`:""}</div></a>`}).join("")}</div>`;
  return}
 const inSpec=m=>spec==="all"||m.spec.includes(spec)||m.spec.includes("Any");
 const pool=sel.methods.filter(inSpec);
 const typesHere=MTYPE.filter(([k])=>pool.some(m=>tkey(m)===k));
 const T=state.type!=="all"&&typesHere.some(([k])=>k===state.type)?state.type:"all";
 const list=pool.filter(m=>T==="all"||tkey(m)===T);
 const EV=new Map(pool.map(m=>[m,mGold(m)||0]));const byG=(a,b)=>EV.get(b)-EV.get(a);
 const top=pool.filter(m=>EV.get(m)>0&&!m.unv&&tkey(m)!=="group").sort(byG)[0];
 const card=m=>`<article class="card mc2" id="${cgId(m)}"><header class="mh2">${kimg(mIco(m,sel.id),"lg")}<div class="mt2"><h4>${esc(m.n)}</h4><div class="mm2"><span class="pill">${MTN[tkey(m)]||m.t}</span>${m.spec.map(s=>s==="Any"?`<span class="stag any">Any spec</span>`:`<span class="stag">${spIco(sel.id,s)}${esc(s)}</span>`).join("")}${m.unv?'<span class="badge-unv">unconfirmed</span>':""}</div></div></header>${(()=>{const P=pjFor(mPids(m),m.t==="skin",m.kh);return expectBox({v:mGold(m),t:m.g?[m.g[0],m.g[1],gtx(m.g),mDrift(m),null]:null,P,sk:false,gx:m.gx||(mGx(m)!=null?(()=>{const f=FARMS.find(x=>x.id===m.farm);return f&&f.gx})():null),why:noPj(m)},"mx")})()}
  <div class="mwhere"><div><span class="k">Where</span><span class="v">${esc(m.where)}</span></div><div><span class="k">Level</span><span class="v">${esc(m.lvl)}</span></div></div>
  ${cgWrap(sel,m,m.sum,`${mLoc(m)}
  <dl class="mcf2"><dt>What you need</dt><dd>${cgT(esc(m.req))}</dd><dt>How to run it</dt><dd>${cgT(esc(m.how))}</dd><dt>What it earns</dt><dd>${cgT(esc(m.drops))}</dd></dl>
  ${m.gn?`<p class="gnote"><span class="fv rp">Player tests</span>${cgT(esc(m.gn))}</p>`:""}
  ${(()=>{const P=pjFor(mPids(m),m.t==="skin",m.kh);return P?`<p class="pjx"><span class="fv pj">Drop-rate math</span>${pjText(P)}</p>`:""})()}
  ${m.forever?`<p class="fvn"><span class="fv">Forever</span>${esc(m.forever)}</p>`:""}`)}</article>`;
 const groups=T==="all"?typesHere.map(([k,n])=>[k,n,pool.filter(m=>tkey(m)===k).sort(byG)]):[[T,MTN[T],list.slice().sort(byG)]];
 const sdS=spec!=="all"?sel.specs.find(x=>x.name===spec):null;
 sdCard=i=>card(sel.methods[i]).replace(/ id="[^"]*"/,"");
 const sdB=()=>{const own=pool.filter(m=>m.spec.length===1&&m.spec[0]===spec).sort(byG),sh=pool.filter(m=>!own.includes(m)&&!m.spec.includes("Any")).sort(byG),any=pool.filter(m=>m.spec.includes("Any")).sort(byG);
  return `${own.length?`<h3 class="sech out">Only ${esc(spec)} <small>${own.length}</small></h3><div class="mlist">${own.map(card).join("")}</div>`:""}${sh.length?`<h3 class="sech out">Shared With Another Spec <small>${sh.length}</small></h3>${sdGoldRows(sel,spec,sh)}`:""}${any.length?`<h3 class="sech out">Any ${esc(sel.name)} Can Do These <small>${any.length}</small></h3>${sdGoldRows(sel,spec,any)}`:""}`};
 el.innerHTML=head+`<section class="card chero2" style="--cc:${ccol(sel)}"><div class="ch2top">${cic(sel.id,"xl")}<div class="ch2t"><h3 style="color:${ccol(sel)}">${esc(sdS?spec+" "+sel.name:sel.name)}</h3><p>${esc(sdS?sdS.line:sel.blurb)}</p>${shareBtn(curHash(),sel.name+(spec!=="all"?" ("+spec+")":"")+" gold guide")}</div>${top?`<div class="topm"><span class="lbl">Best solo farm</span><b>${esc(top.n)}</b><span class="gp">Estimated <b>≈ ${pjg(EV.get(top))}</b> an hour</span></div>`:""}</div>
  <div class="pkl sm"><span>Specialization</span></div>
  <div class="specc" role="group" aria-label="Specialization"><a data-nav href="${rHref("classes/"+sel.id)}" class="spc${spec==="all"?" on":""}" data-cspec="all" aria-pressed="${spec==="all"}"><span class="spn"><b>All specs</b><small>Every ${esc(sel.name)} method, ${sel.methods.length} in all.</small></span></a>${sel.specs.map(s=>`<a data-nav href="${rHref("classes/"+sel.id+"/"+slug(s.name))}" class="spc${spec===s.name?" on":""}" data-cspec="${esc(s.name)}" aria-pressed="${spec===s.name}">${spIco(sel.id,s.name)}<span class="spn"><b>${esc(s.name)}</b><small>${esc(s.line)}</small></span></a>`).join("")}</div>
  </section>
 ${cgTop(sel,spec)}${sdS?sdGoldTop(sel,spec):""}
 ${CGUIDE[sel.id]?cgH("all",spec==="all"?`All ${sel.methods.length} ${sel.name} Gold Methods`:`${spec} Gold Methods`):`<div class="pkl"><span>Method type</span></div>`}
 <div class="chips ctr mtyp" role="group" aria-label="Method type"><button data-type="all" aria-pressed="${T==="all"}">All methods <small>${pool.length}</small></button>${typesHere.map(([k,n])=>`<button data-type="${k}" aria-pressed="${T===k}">${kimg(tIco(k,sel.id),"sm")}${n} <small>${pool.filter(m=>tkey(m)===k).length}</small></button>`).join("")}</div>
 ${sdS&&T==="all"?sdB():groups.map(([k,n,ms])=>`<h3 class="sech out">${kimg(tIco(k,sel.id),"sm")}${esc(n)} <small>${ms.length}</small></h3><div class="mlist">${ms.map(card).join("")}</div>`).join("")}
 ${cgEnd(sel,spec)}
 ${srcCard(sel.methods.map(m=>m.src),"Where these figures come from")}
 ${sdS?"":`<p class="note gnote"><b>Estimated</b> is the gold an hour most players should make today on ${esc(hname(hk()))}, not the best hour anyone posted. It combines three checks. The <b>best player test</b> is what one skilled player timed, repriced to today's auction prices where we know what made up the hour, because many farm items sell for far less than in the launch weeks. The <b>drop-rate math</b> is kills or herb and ore nodes an hour, times each drop's chance in the Classic loot tables, times its live market price after the auction house cut (or its vendor price when that is higher)${FPD&&pjPrices()[1]?`, last read ${esc(pjPrices()[1].slice(0,16).replace("T"," "))} UTC`:""}. The estimate averages the two but never goes above the middle of the test, or above 1.25 times what the loot explains; with only a test, it takes off a quarter for selling, travel and competition. The <b>players' average</b>, where many players' real sessions were measured, is averaged in as a third check. Crafting, group runs, pickpocketing and brand-new Forever content have no loot table to work from. Luck swings any single hour a lot, so time one hour yourself before you commit.</p>`}`;
 if(sdS){const x=el.querySelector(".chsub");if(x)x.textContent=sdSub(sel,spec)}
}

/* ---------- Professions ---------- */
const PGRP=[["Crafting",["alchemy","blacksmithing","enchanting","engineering","leatherworking","tailoring"]],["Gathering",["mining","herbalism","skinning"]],["Secondary",["cooking","firstaid","fishing"]]];
const PRK=[["Apprentice",1,75],["Journeyman",75,150],["Expert",150,225],["Artisan",225,300]];
const pico=(id,c)=>kimg("_p_"+id,c);
const nm=s=>String(s).replace(/\s*\((?:optional|crafted at)[^)]*\)/i,"");
const PVEND=(()=>{const o={},T={"Tailoring or Trade Supplies vendors":["Coarse Thread","Fine Thread","Silken Thread","Heavy Silken Thread","Rune Thread"],"Tailoring, Leatherworking or Trade Supplies vendors":["Blue Dye","Red Dye","Gray Dye","Green Dye","Black Dye"],"Alchemy or Trade Supplies vendors":["Empty Vial","Leaded Vial","Crystal Vial"],"Blacksmithing or Engineering Supplies vendors":["Weak Flux"],"Leatherworking Supplies vendors":["Salt"],"Enchanting Supplies vendors":["Copper Rod","Mote of Magic"],"Cooking Supplies vendors":["Hot Spices","Soothing Spices"],"cheese and inn vendors":["Alterac Swiss"]};for(const k in T)T[k].forEach(n=>o[n]=k);return o})();
/* Material prices: the same hourly auction house prices as Flips (livePrice), or the vendor price when a vendor sells it for less. */
const matP=n=>{const P=typeof PMID!=="undefined"&&PMID[nm(n)];return P?livePrice(P[0],P[1]):null};
function matChip([n,q],all){const r=matP(n);return `<span class="mat"${r&&r.src?` title="${esc(r.src)}"`:""}>${INAME[n]?kimg(n,"sm"):""}<b>${q}×</b> ${esc(nm(n))}${r&&r.p?`<em class="mpr">${coin(all?r.p*q:r.p)}${all||q==1?"":'<small class="ea">each</small>'}${ptag(r)}</em>`:""}</span>`}
function shopTot(L){let t=0,miss=0;L.forEach(([n,q])=>{const r=matP(n);if(r&&r.p)t+=r.p*q;else miss++});return{t,miss}}
const tbase=n=>String(n).replace(/\s*\([^)]*\)\s*$/,"").split(" + ")[0];
const tchip=t=>{const k=INAME[t]?t:tbase(t);return `<span class="mat">${INAME[k]?kimg(k,"sm"):""}${esc(t)}</span>`};
function toolsHtml(ts){const one=ts.filter(t=>typeof t==="string"),grp=ts.filter(t=>typeof t!=="string");
 return (one.length?`<div class="pmats">${one.map(tchip).join("")}</div>`:"")+grp.map(g=>`<div class="tgrp"><span class="tgl">${esc(g.label)}</span><div class="pmats tor">${g.any.map((t,i)=>(i?'<span class="or">or</span>':"")+tchip(t)).join("")}</div></div>`).join("")}
function vProf(){const el=$("#v-prof");const p=PROF.find(x=>x.id===state.prof)||PROF[0];const fac=state.fac==="horde"?"horde":"alliance";const F=fac==="horde"?"Horde":"Alliance",O=fac==="horde"?"Alliance":"Horde";
 const tiles=PGRP.map(([g,ids])=>`<div class="pgrp"><div class="pkl sm"><span>${g}</span></div><div class="ptiles" style="--n:${ids.length}">${ids.map(id=>{const q=PROF.find(x=>x.id===id);return q?`<a data-nav href="${rHref("prof/"+id)}" class="ptile${q===p?" on":""}" data-prof="${id}" aria-pressed="${q===p}">${pico(id,"lg")}<span>${esc(q.name)}</span></a>`:""}).join("")}</div></div>`).join("");
 const pct=v=>Math.max(0,Math.min(100,v/300*100));
 const stepAt=v=>{let k=0;p.steps.forEach((s,i)=>{if(s.from<=v)k=i});return k};
 const MK=Array.from({length:13},(_,i)=>i*25);
 const ladder=`<div class="ladder" aria-hidden="true">${PRK.map(([n,a,b])=>`<span class="lseg" style="left:${pct(a)}%;width:${pct(b)-pct(a)}%"><i>${n}</i></span>`).join("")}</div><div class="lmarks" role="group" aria-label="Jump to a skill level">${MK.map(v=>`<button class="lm${v%75===0?" lmr":""}${v%50?" odd":""}" data-jump="ps-${p.id}-${stepAt(Math.max(1,v))}" style="left:${pct(v)}%" title="Jump to skill ${Math.max(1,v)}: ${esc(p.steps[stepAt(Math.max(1,v))].title)}">${Math.max(1,v)}</button>`).join("")}</div>`;
 const zones=s=>{const z=s.zones||{};const a=[...(z[fac]||[]),...(z.both||[])];return a.length?`<div class="pz"><span class="fac ${fac}">${F}</span>${a.map(x=>`<span class="zn">${esc(x)}</span>`).join("")}</div>`:""};
 /* Copyable /way: one line per spot. Annora's pin is the dungeon's rear entrance, because maps have no pins inside. */
 const wayBtn=([n,z,pl,x,y,more])=>{if(x==null)return "";const l=n==="Annora"?"Uldaman rear entrance":n.replace(/ \(.*\)$/,""),C=[x,y,...(more||[])],W=[];for(let i=0;i<C.length;i+=2)W.push(`/way ${z} ${C[i].toFixed(1)} ${C[i+1].toFixed(1)} ${l}`);
  return `<button class="way" data-way="${esc(W.join("\n"))}" title="Copy this /way command for TomTom"><code>${esc(W.length>1?`/way ${z}: all ${W.length} spots for ${l}`:W[0])}</code><span class="cp">${CPI}Copy</span></button>`};
 const npc=n=>{const v=PNPC[n];return [n,v[0],v[1],v[3],v[4],v.slice(5)]};
 const PNL=Object.keys(PNPC).sort((a,b)=>b.length-a.length).map(n=>[n,new RegExp("(^|[^A-Za-z'])"+n+"(?![A-Za-z])","g")]);
 /* /way buttons for every trainer, vendor or quest giver named in a text, for the picked faction. skip = names that already have one next to it. */
 const waysIn=(t,skip)=>{let u=String(t||"");const h=[];for(const [n,re] of PNL){const k=u.search(re);if(k<0)continue;u=u.replace(re,(m,c)=>c+"\u0000".repeat(n.length));const f=PNPC[n][2];if((!f||f===(fac==="horde"?"H":"A"))&&!(skip||[]).includes(n))h.push([k,n])}
  return h.length?`<div class="wys">${h.sort((a,b)=>a[0]-b[0]).map(x=>wayBtn(npc(x[1]))).join("")}</div>`:""};
 const wayLi=a=>{const [n,z,pl,x]=a;const w=wayBtn(a);return `<li><div class="ptn"><b>${esc(n)}</b><span>${esc(pl?pl+", "+z:z)}</span></div>${w?w:`<span class="nway">${/inside/i.test(pl||"")?"Inside the dungeon":"No map pin yet"}</span>`}</li>`};
 /* Each step is a short numbered list: get the recipe, get the materials, craft, train. */
 const FK=fac==="horde"?"H":"A",ats=s=>`${s.from} to ${s.to}`;
 const npcs=L=>`${L.length>1?`<p class="pgn">Go to any one of these:</p>`:""}<ul class="pgw">${L.map(wayLi).join("")}</ul>`;
 const npcFold=(L,l)=>L.length>2?`<details class="psd"><summary>Show ${L.length} ${esc(l)}</summary>${npcs(L)}</details>`:npcs(L);
 const stg=(t,b)=>`<li><b class="pgt">${t}</b>${b}</li>`,ln=t=>t?`<p>${t}</p>`:"",key=(k,t)=>`<p class="pgn"><b>${k}</b> ${t}</p>`;
 const PGO={"Moonglade":"Fly there if you have the flight path. First visit: take the Timbermaw Hold tunnel in northern Felwood and use the Moonglade exit. The furbolgs inside attack you while you are Hostile with Timbermaw Hold. Druids can cast Teleport: Moonglade.",
  "Winterspring":"Fly to Everlook if you have the flight path. First visit: take the Timbermaw Hold tunnel in northern Felwood and use the Winterspring exit. The furbolgs inside attack you while you are Hostile with Timbermaw Hold.",
  "Mount Hyjal":"This is a level 60 zone. From Everlook in Winterspring, go south through Darkwhisper Gorge.",
  "Blackrock Depths":"The vendor is inside the dungeon, so bring a group."};
 const TUN=z=>z==="Moonglade"||z==="Winterspring"?`<ul class="pgw">${wayLi(["Timbermaw Hold tunnel entrance","Felwood","",65.1,8.2])}</ul>`:"";
 const same=(a,b)=>a&&b&&a.k!=="trainer"&&b.k!=="trainer"&&(a[FK]||[]).some(x=>(b[FK]||[]).some(y=>y[0]===x[0]));
 const getRecipe=(s,i)=>{const r=s.src;if(!r)return "";const T="Get the Recipe";
  const had=p.steps.slice(0,i).find(x=>x.item===s.item&&x.src);
  if(had)return stg(T,ln(`You already have it from the ${ats(had)} step.`));
  if(r.k==="known")return stg(T,ln(`Nothing to buy. You learn it with Apprentice ${esc(p.name)}.`));
  const L=r[FK]||[];
  if(r.k==="trainer"){const any=r.rank==="Journeyman";
   return stg("Learn the Recipe",ln(`Pay ${r.by?esc(r.by):`${any||L.length>1?"any":"the"} ${any?"":esc(r.rank)+" "}${esc(p.name)} trainer`} to teach you <b>${esc(s.item)}</b>${r.tc?` for about ${coin(r.tc/1e4)}`:""}.`)
    +(r.lv?key("Unlocks at:",`${esc(p.name)} ${r.lv}.${r.lv<s.from?` You may have learned it already on an earlier visit.`:""}`):"")
    +key("Not in the trainer's list?",`Trainers hide recipes you already know, so look for it in your own ${esc(p.name)} window first. If it isn't there, turn on every option in the filter at the top of the trainer window.`)
    +npcFold(L,(any?"":r.rank+" ")+p.name+" trainers"))}
  const q=r.k==="quest",prev=p.steps.slice(0,i).filter(x=>same(x.src,r)),next=p.steps.slice(i+1).filter(x=>same(x.src,r));
  const zone=(L.find(x=>PGO[x[1]])||[])[1];
  return stg(q?"Get the Recipe From a Quest":"Buy the Recipe",
   `<p class="pgr">${kimg("_r_recipe","sm")}<b>${esc(r.it)}</b>${r.cost?`<span class="pcost">${esc(r.cost)}</span>`:""}</p>`
   +(prev.length?key("Already got it?",`It comes from the same place as the ${ats(prev[prev.length-1])} recipe. If you picked it up then, skip to the next number.`):"")
   +(r.nt?ln(esc(r.nt[FK]))+waysIn(r.nt[FK],L.map(x=>x[0].replace(/ \(.*\)$/,""))):"")+npcs(L)
   +(r.sk||r.needs?key("You need:",esc([r.sk?`${p.name} ${r.sk}`:"",r.needs||""].filter(Boolean).join(", "))+"."):"")
   +(r.stock?key("Limited stock:",r.bop?"if it is sold out, wait for the restock.":"if it is sold out, wait for the restock or check the Auction House."):"")
   +(r.bop?key("Not on the Auction House:","this recipe is Bind on Pickup."):"")
   +(next.length?key(q?"Also get here:":"Also buy here:",`${next.map(x=>`${esc(x.src.it)} (for ${ats(x)}${x.src.needs&&x.src.needs!==r.needs?", needs "+esc(x.src.needs):""})`).join(", ")}. It saves you a second trip.`):"")
   +(zone&&!prev.length?`<details class="psd"><summary>First time going to ${esc(zone)}? Show the way</summary><div class="pgh">${ln(esc(PGO[zone]))}${TUN(zone)}</div></details>`:""))};
 /* What the step costs at the same live prices as the material chips (matP): all crafts, and one craft. */
 const stepCost=(s,i)=>{const M=s.mats||[];if(!M.length||!(typeof FL!=="undefined"&&FL&&FL.c&&FL.c[hk()]))return "";const T=shopTot(M);if(!T.t)return "";
  const no=M.filter(([n])=>{const r=matP(n);return !(r&&r.p)}).map(m=>nm(m[0])),pre=no.length?"over ":"about ";
  const own=M.filter(([n])=>p.steps.slice(0,i).some(x=>x.src&&x.item===n)),rest=M.filter(m=>!own.includes(m)),R=own.length&&rest.length?shopTot(rest):null;
  return `<div class="pcst"><div class="pcr"><span>Total for this step${s.qty>1?` <i>(${s.qty} ${s.on?"casts":"crafts"})</i>`:""}</span><b>${pre}${coin(T.t)}</b></div>`
   +(s.qty>1?`<div class="pcr one"><span>Cost of one ${s.on?"cast":"craft"}</span><b>${pre}${coin(T.t/s.qty)}</b></div>`:"")
   +(R&&R.t?`<p>Already have the ${esc(own.map(m=>nm(m[0])).join(" and "))}? The rest is ${R.miss?"over ":"about "}${coin(R.t)}</p>`:"")
   +(no.length?`<p>No price right now for ${esc(no.join(", "))}, so the real total is higher.</p>`:"")
   +(s.src&&s.src.cost?`<p>Materials only. The recipe is a one-time cost on top (${esc(s.src.cost)}).</p>`:"")+`</div>`};
 const mats=(s,i)=>{const M=s.mats||[],z=zones(s);if(!M.length&&!z)return "";
  const g={};M.forEach(([n])=>{if(PVEND[n])(g[PVEND[n]]=g[PVEND[n]]||[]).push(n)});
  const made=M.map(([n])=>{const x=p.steps.slice(0,i).filter(x=>x.src&&x.item===n).pop();return x?`${esc(n)} (${ats(x)} step)`:""}).filter(Boolean);
  return stg("Get the Materials",(M.length?`<div class="pmats">${M.map(m=>matChip(m)).join("")}</div>`:"")
   +Object.entries(g).map(([w,a])=>key("From a vendor:",`${esc(a.join(", "))}, sold by ${esc(w)}.`)).join("")
   +(made.length?key("You make this yourself:",made.join(", ")+"."):"")
   +(s.matn?ln(esc(s.matn)):"")+(z?`<p class="pgn"><b>${p.id==="cooking"?"Where to fish:":"Where to go:"}</b></p>${z}`:"")+stepCost(s,i))};
 const craft=s=>{const N=`<b>${esc(s.item)}</b>`,to=`${esc(p.name)} reaches <b>${s.to}</b>`;const k=s.keep?ln(esc(s.keep)):"";
  if(p.id==="cooking")return stg("Cook It",ln(`Cook ${N} until ${to}.`)+k);
  if(s.on)return stg("Cast It",ln(`Cast ${N} on ${esc(s.on)} about <b>${s.qty}</b> times, until ${to}.`)+k);
  return stg("Craft It",ln(s.qty===1?`Make <b>1</b> ${N}.`:`Make ${s.qty?`about <b>${s.qty}</b> `:""}${N}${s.qty?", ":" "}until ${to}.`)+k)};
 /* Training stop: its own card between two steps, so nobody runs into a skill cap. Best trainer first with the route; the rest are folded. */
 const tid=r=>`pt-${p.id}-${r.toLowerCase()}`,rcost=r=>{const c=String(r&&r.cost||"").replace(/\s*\(.*\)/,"");return /^(under )?\d+[gsc]$/.test(c)?c:""};
 const route=a=>{const w=(PWAY[a[1]+"|"+(a[2]||"")]||{})[FK],d=PDOOR[a[0]];return w||d?`<div class="ptw"><b>How to get there</b>${w?ln(esc(w)):""}${d?ln(esc(d)):""}</div>`:""};
 const stopNpc=a=>`<ul class="pgw">${wayLi(a)}</ul>${route(a)}`;
 const stops=p.steps.map((s,i)=>s.tr?{s,i,t:s.tr,r:(p.ranks||[]).find(x=>x.rank===s.tr.rank)||{}}:null).filter(Boolean);
 const stopCard=({s,i,t,r})=>{const L=t[FK]||[],own=s.from===s.to,cap=(PRK.find(x=>x[0]===t.rank)||[])[1],act=t.kind==="quest"?"Unlock":t.kind==="book"?"Learn":"Train",who=t.kind==="quest"?"Who gives the quest":t.kind==="book"?"Who sells the book":"Who to see",c=rcost(r);
  const nx=stops.find(x=>x.i>i),A=p.steps.slice(i+1,nx?nx.i+1:undefined).filter((x,k,Z)=>x.src&&x.src.k==="trainer"&&x.src.rank===t.rank&&(x.src[FK]||[]).some(y=>L.some(z=>z[0]===y[0]))&&!p.steps.slice(0,p.steps.indexOf(x)).some(y=>y.item===x.item)),now=A.filter(x=>x.src.lv<=s.to),later=A.filter(x=>x.src.lv>s.to).sort((a,b)=>a.src.lv-b.src.lv);
  const M=own&&s.mats&&s.mats.length?`<div class="pgz"><b>What you need</b><div class="pmats">${s.mats.map(x=>matChip(x)).join("")}</div>${stepCost(s,i)}</div>`:"";
  return `<li class="pst ptr" id="${tid(t.rank)}"><div class="psk"><b>${cap}</b><span>cap</span></div>
  <div class="psb card"><div class="psh">${kimg("_r_train","lg")}<div><h4>Training Stop: ${act} ${esc(t.rank)} ${esc(p.name)}</h4><p>${esc(p.name)} stops at <b>${cap}</b> until you do this.</p></div></div>
  <ul class="ptf"><li><span>${esc(p.name)} skill</span><b>${r.skill_needed}</b></li><li><span>Character level</span><b>${r.char_level>1?r.char_level:"Any"}</b></li>${t.kind==="book"?"":`<li><span>Cost</span><b>${t.kind==="quest"?"Quest":c||"Small fee"}</b></li>`}</ul>
  ${M}${own&&s.how?`<ol class="pgo">${how(s)}</ol>`:""}
  ${s.trt?ln(esc(s.trt)):""}
  <div class="ptn1"><b class="pgt">${who}</b>${L.length?stopNpc(L[0]):""}${L.length>1?`<details class="psd"><summary>Show ${L.length-1} other ${L.length>2?"trainers":"trainer"}</summary><div class="ptm">${L.slice(1).map(stopNpc).join("")}</div></details>`:""}</div>
  ${now.length||later.length?`<div class="pgx"><b>While you're there</b>${now.length?ln(`Learn your next ${now.length>1?"recipes":"recipe"} too: ${now.map(x=>esc(x.item)).join(", ")}.`):""}${later.length?ln(`Come back later for ${later.map(x=>`${esc(x.item)} (at ${x.src.lv})`).join(", ")}.`):""}</div>`:""}
  ${own&&s.tips?`<div class="pgx"><b>Good to know</b>${s.tips.map(x=>ln(esc(x))+waysIn(x)).join("")}</div>`:""}</div></li>`};
 const r0=(p.ranks||[])[0],startCard=r0?`<li class="pst ptr"><div class="psk"><b>1</b><span>start</span></div><div class="psb card"><div class="psh">${kimg("_r_train","lg")}<div><h4>Start Here: Learn Apprentice ${esc(p.name)}</h4><p>Any of these trainers can teach you.</p></div></div>
  <ul class="ptf"><li><span>Character level</span><b>${r0.char_level>1?r0.char_level:"Any"}</b></li><li><span>Cost</span><b>${esc(rcost(r0)||"Small fee")}</b></li></ul><ul class="pgw two">${(r0[FK]||[]).map(n=>wayLi(npc(n))).join("")}</ul>${r0.n&&r0.n[FK]?ln(esc(r0.n[FK])):""}</div></li>`:"";
 const stopBar=stops.length?`<div class="pstop" role="group" aria-label="Training stops"><b>Training stops</b>${stops.map(x=>`<button data-jump="${tid(x.t.rank)}"><b>${x.r.skill_needed}</b> ${esc(x.t.rank)}</button>`).join("")}</div>`:"";
 const how=s=>(s.how||[]).map(t=>`<li>${ln(esc(t))}${waysIn(t,s.tr?(s.tr[FK]||[]).map(x=>x[0]):[])}</li>`).join("");
 const steps=p.steps.map((s,i)=>{const g=!!s.how;if(s.tr&&s.from===s.to)return stopCard(stops.find(x=>x.i===i));const m=g&&s.mats&&s.mats.length?`<div class="pmats">${s.mats.map(x=>matChip(x)).join("")}</div>`:"",z=g?zones(s):"";
  return `<li class="pst" id="ps-${p.id}-${i}"><div class="psk"><b>${s.from}</b><span>to</span><b>${s.to}</b></div>
  <div class="psb card"><div class="psh">${INAME[s.item]?kimg(s.item,"lg"):pico(p.id,"lg")}<div><h4>${esc(s.title)}</h4>${s.char_level?`<div class="psm"><span class="pill">Character level ${esc(s.char_level)}</span></div>`:""}</div></div>
  ${z?`<div class="pgz"><b>Where to go</b>${z}</div>`:""}<ol class="pgo">${g?how(s):getRecipe(s,i)+mats(s,i)+craft(s)}</ol>${m?`<div class="pgz"><b>About what you need</b>${m}${p.kind==="gathering"?"":stepCost(s,i)}</div>`:""}
  ${s.tips?`<div class="pgx"><b>Good to know</b>${s.tips.map(t=>ln(esc(t))+waysIn(t)).join("")}</div>`:""}${s.tr?`<button class="pnx" data-jump="${tid(s.tr.rank)}">Next: training stop. ${s.tr.kind==="train"?"Train":"Unlock"} ${esc(s.tr.rank)} before you go on.</button>`:""}</div></li>${s.tr?stopCard(stops.find(x=>x.i===i)):""}`}).join("");
 const rkL=(r,k)=>{const L=(r[k]||[]).map(npc),li=X=>`<ul class="pgw two">${X.map(wayLi).join("")}</ul>`;return li(L.slice(0,4))+(L.length>4?`<details class="psd"><summary>Show ${L.length-4} more</summary>${li(L.slice(4))}</details>`:"")+(r.n&&r.n[k]?`<p class="rkn">${esc(r.n[k])}</p>`:"")};
 const ranks=(p.ranks||[]).map((r,i)=>{const b=PRK.find(x=>x[0]===r.rank)||PRK[i]||["",0,r.cap];return `<div class="rk"><div class="rkh"><b>${esc(r.rank)}</b><span class="rr">${b[1]}–${r.cap}</span></div>
  <ul class="rkf"><li><span>Needs skill</span><b>${r.skill_needed||"—"}</b></li><li><span>Character level</span><b>${r.char_level||1}</b></li><li><span>Cost</span><b>${esc(String(r.cost||"—").replace(/\s*\(.*\)/,""))}</b></li></ul>
  <div class="rkt"><span class="fac ${fac}">${F}</span>${rkL(r,FK)}</div><details class="rko"><summary>${O} trainers</summary>${rkL(r,FK==="H"?"A":"H")}</details>${i?`<button class="qj rkj" data-jump="pt-${p.id}-${r.rank.toLowerCase()}">Show me the way</button>`:""}</div>`}).join("");
 const recs=(p.recipes||[]).filter(r=>r.faction==="both"||r.faction===(fac==="horde"?"H":"A"));
 el.innerHTML=`<div class="chero"><h1>WoW Forever ${esc(p.name)} guide: <span class="nw">1–300</span></h1><p class="chsub">Step-by-step routes for every profession on WoW Forever: what to make or gather at each skill level, where to go, and where to train next. Trainers and zones follow the faction you pick at the top.</p></div>
 <div class="pick ppick">${tiles}</div>
 <section class="card phero"><div class="ph1">${pico(p.id,"xl")}<div class="pht"><h3>${esc(p.name)}</h3><span class="pill">${p.kind==="gathering"?"Gathering profession":p.kind==="crafting"?"Crafting profession":"Secondary profession"}</span><p>${esc(p.summary)}</p><p class="ppair"><b>Best paired with.</b> ${esc(p.pairs)}</p>${shareBtn("prof/"+p.id,p.name+" 1-300 guide")}</div></div>
  ${ladder}${stopBar}
  <div class="pqj"><span>${p.steps.length} steps · jump to</span><button class="qj" data-jump="pr-${p.id}">Trainers</button>${recs.length?`<button class="qj" data-jump="prc-${p.id}">Recipes</button>`:""}<button class="qj" data-jump="pg-${p.id}">Making gold</button></div></section>
 <h3 class="sech out" id="pr-${p.id}">${kimg("_r_train","sm")}Where to train <small>${F}</small></h3>
 <div class="ranks">${ranks}</div>
 ${p.specs&&p.specs.length?`<h3 class="sech out">Specializations</h3><div class="chow">${p.specs.map(s=>`<div class="chc"><h4>${esc(s.name)}</h4><p>${esc(s.how)}</p>${waysIn(s.how)}</div>`).join("")}</div>`:""}
 ${(p.tools&&p.tools.length)||(p.shopping&&p.shopping.length)?`<div class="pkit">${p.tools&&p.tools.length?`<div class="card"><h4>Tools to carry</h4>${toolsHtml(p.tools)}</div>`:""}
 ${p.shopping&&p.shopping.length?(()=>{const T=shopTot(p.shopping);return `<div class="card"><h4>Shopping list for 1–300 <small>about</small></h4><div class="pmats">${p.shopping.map(m=>matChip(m,1)).join("")}</div>${T.t?`<p class="ptot"><span>Buying all of it on ${esc(hname(hk()))} now</span><b>${T.miss?"over ":"about "}${coin(T.t)}</b></p><p class="note">Hourly auction house prices, or the vendor price where a vendor sells it for less. Gather your own to spend less.</p>`:""}</div>`})():""}</div>`:""}
 <h3 class="sech out">${pico(p.id,"sm")}Walkthrough, 1 to 300</h3>${p.steps.some(s=>s.mats&&s.mats.length&&!s.how)?`<p class="pcn">Step totals use live prices on ${esc(hname(hk()))}, or the vendor price where a vendor sells it for less. They update every hour.</p>`:""}
 <ol class="psteps">${startCard}${steps}</ol>
 ${recs.length?`<h3 class="sech out" id="prc-${p.id}">Recipes you buy along the way</h3><div class="card prt"><table><thead><tr><th>Recipe</th><th>Where to get it</th><th>Cost</th></tr></thead><tbody>${recs.map(r=>`<tr><td><b>${esc(r.name)}</b></td><td>${esc(r.from)}${waysIn(r.from)}</td><td>${esc(r.cost||"")}</td></tr>`).join("")}</tbody></table></div>`:""}
 <div class="chow two pend"><div class="chc" id="pg-${p.id}"><h4>Making gold with ${esc(p.name)}</h4><ul class="chl dots">${(p.gold||[]).map(t=>`<li>${esc(t)}${waysIn(t)}</li>`).join("")}</ul></div>
 ${p.forever&&p.forever.length?`<div class="chc fvc"><h4>What's different on Forever</h4><ul class="chl dots">${p.forever.map(t=>`<li>${esc(t)}${waysIn(t)}</li>`).join("")}</ul></div>`:""}</div>
 ${srcCard((p.sources||[]).map(s=>s[1]),"Guides and data used")}`;
}

const BRK=[["all","All levels"],["10","10–19"],["20","20–29"],["30","30–39"],["40","40–49"],["50","50–59"],["60","60"],["dng","Dungeons"]];
const BRL={"10":"Levels 10–19","20":"Levels 20–29","30":"Levels 30–39","40":"Levels 40–49","50":"Levels 50–59","60":"Level 60","dng":"Dungeons"};
const CONF={high:"Forever source",medium:"Checked on Forever map",low:"Approximate area"};
const whNpc=m=>m.id?`https://www.wowhead.com/forever/npc=${m.id}/${m.n.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}`:`https://www.wowhead.com/forever/search?q=${encodeURIComponent(m.n)}`;
function zoneMap(f,big){const pins=f.pins||[],ar=f.area||[];
 return `<div class="zmap${big?" big":""}" role="img" aria-label="${esc(f.zone)} map${pins.length?": "+pins.map(p=>p[0]+", "+p[1]).join("; "):": area marked"}"><img src="maps/${f.map}.webp" alt="" loading="lazy" decoding="async" width="750" height="500">
 ${ar.map(a=>`<span class="zarea" style="left:${a[0]}%;top:${a[1]}%;width:${a[2]*2}%"></span>`).join("")}
 ${pins.map((p,i)=>`<span class="zpin" style="left:${p[0]}%;top:${p[1]}%"><i>${pins.length>1?i+1:""}</i>${big&&p[2]?`<em>${esc(p[2])}</em>`:""}</span>`).join("")}
 <span class="zname">${esc(f.zone)}</span>${big?"":`<span class="zoom" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16"><circle cx="10" cy="10" r="6" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M15 15l5 5M7 10h6M10 7v6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></span>`}</div>`}
const WZONE={"Hinterlands":"The Hinterlands"};
const CPI=`<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" fill="none" stroke="currentColor" stroke-width="2"/></svg>`;
function wayList(f){const z=WZONE[f.zone]||f.zone,nm=s=>String(s).replace(/[\r\n]+/g," ").trim();const fx=v=>(+v).toFixed(1);
 if((f.pins||[]).length)return f.pins.map(p=>({cmd:`/way ${z} ${fx(p[0])} ${fx(p[1])} ${nm(p[2]||f.n)}`}));
 return (f.area||[]).map(a=>({cmd:`/way ${z} ${fx(a[0])} ${fx(a[1])} ${nm(f.n)}`}))}
function copyText(t,btn){const done=ok=>{toast(ok?"Copied: "+t.split("\n")[0]+(t.includes("\n")?" (+"+(t.split("\n").length-1)+" more)":""):"Copy blocked here. Select the text and press Ctrl+C.");if(btn&&ok){btn.classList.add("ok");setTimeout(()=>btn.classList.remove("ok"),1400)}};
 const fb=()=>{try{const ta=document.createElement("textarea");ta.value=t;ta.setAttribute("readonly","");ta.style.cssText="position:fixed;top:-1000px;opacity:0";document.body.appendChild(ta);ta.select();const ok=document.execCommand("copy");ta.remove();done(ok)}catch(_){done(false)}};
 try{if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(t).then(()=>done(true),fb);else fb()}catch(_){fb()}}
function toast(msg){let t=document.getElementById("toast");if(!t){t=document.createElement("div");t.id="toast";t.setAttribute("role","status");t.setAttribute("aria-live","polite");document.body.appendChild(t)}t.textContent=msg;t.classList.add("show");clearTimeout(toast._t);toast._t=setTimeout(()=>t.classList.remove("show"),2200)}
function farmCard(f){const pts=f.pins||[];const g=f.gph?String(f.gph).replace(/\s*\(.*\)/,""):f.pk?"about "+(f.pk*100).toFixed(0)+" silver a kill":null;
 const W=wayList(f);const xy=W.map((w,i)=>`<button class="way" data-way="${esc(w.cmd)}" title="Copy this /way command for TomTom">${W.length>1?`<i>${i+1}</i>`:""}<code>${esc(w.cmd)}</code><span class="cp">${CPI}Copy</span></button>`).join("")+(W.length>1?`<button class="way all" data-way="${esc(W.map(w=>w.cmd).join("\n"))}" title="Copy every waypoint, one per line">${CPI}Copy all ${W.length}</button>`:"");
 return `<article class="farm" id="farm-${f.id}"><button class="fmap" data-zoom="${f.id}" aria-label="Enlarge the ${esc(f.zone)} map">${zoneMap(f)}</button>
 <div class="fbody"><div class="fhead"><h4>${esc(f.n)}</h4>${shareBtn("atlas/"+f.id,f.n+" ("+f.zone+")","sm")}</div>${(()=>{const P=pjFor([f.id],false);return expectBox({v:fGold(f),t:f.gph?[repLo(f.gph),gHi(f.gph),String(f.gph).replace(/\s*\(.*\)/,"").replace(/\s*an hour.*$/,""),fDrift(f),f.gd]:null,pk:!f.gph&&f.pk?`about ${Math.round(f.pk*100)}s a kill`+(P?` × ${P.rs[0].k} kills`:""):null,P,sk:true,gx:f.gx,why:NOPJF[f.id]})})()}
 <div class="fmeta"><span class="lv">${f.br==="dng"?"Dungeon":"Level"} ${esc(f.lvl||"—")}</span>${esc(f.zone)}</div>
 ${f.who?`<p class="who w-${f.who[0]}"><b>${WHOL[f.who[0]]}</b>${esc(f.who[1])}</p>`:""}
 <div class="coords">${xy}<span class="conf ${f.conf}">${CONF[f.conf]}</span></div>
 ${f.at?`<p class="fat">${esc(f.at)}</p>`:""}
 <p>${esc(f.why)}</p>
 ${f.mobs.length?`<div class="mobs">${f.mobs.map(m=>`<a href="${whNpc(m)}" target="_blank" rel="noopener" title="Loot table on Wowhead (WoW Forever)">${esc(m.n)}${m.lvl?` <small>${esc(m.lvl)}</small>`:""}<span class="ext">Loot ↗</span></a>`).join("")}</div>`:""}
 ${f.drops.length?`<div class="dl"><b>Farm for</b><ul>${f.drops.map(d=>`<li>${esc(d)}</li>`).join("")}</ul></div>`:""}
 ${f.also.length?`<div class="dl also"><b>Also worth looting</b><ul>${f.also.map(d=>`<li>${esc(d)}</li>`).join("")}</ul></div>`:""}
 ${f.gn?`<p class="gnote"><span class="fv rp">Player tests</span>${esc(f.gn)}</p>`:""}
 ${(()=>{const P=pjFor([f.id],false);return P?`<p class="pjx"><span class="fv pj">Drop-rate math</span>${pjText(P)}</p>`:""})()}
 ${f.tips?`<p class="tip"><b>Tip.</b> ${esc(f.tips)}</p>`:""}</div></article>`}
function atlasSrcs(){if(atlasSrcs.c)return atlasSrcs.c;const seen=new Set(),out=[];
 const add=(l,u)=>{if(!u||seen.has(u))return;seen.add(u);out.push([l,u])};
 FARMS.forEach(f=>(f.src||[]).forEach(([l,u])=>{if(/google\.com/.test(u)){add("Google","https://www.google.com/search?q=WoW+Forever+farming+guide");return}
  let pg="";try{const q=new URL(u);pg=decodeURIComponent(q.pathname.split("/").filter(Boolean).pop()||"").replace(/[_-]+/g," ")}catch(_){}
  add(/wiki\.gg/i.test(u)&&pg?`${l.split(",")[0]}: ${pg}`:l,u)}));
 add("warcraft.wiki.gg: WoW Forever zone maps","https://warcraft.wiki.gg/wiki/World_of_Warcraft:_Forever");
 out.sort((a,b)=>a[0].localeCompare(b[0]));return atlasSrcs.c=srcPairs(out)}
function gatherCard(s){const fs=(s.loc||[]).map(locById).filter(Boolean);const f=fs[0];const P=s.gm?pjFor(["g_"+s.gm],false):null;
 return `<article class="farm gr">${f?`<button class="fmap" data-zoom="${f.id}" aria-label="Enlarge the ${esc(f.zone)} map">${zoneMap(f)}</button>`:""}
 <div class="fbody"><div class="fhead"><h4>${esc(s.n)}</h4></div>
 ${expectBox({v:sGold(s,P),t:s.g?[s.g[0],s.g[1],gtx(s.g),gDrift(s.gk),null]:null,P,gx:s.gx,why:s.gm?null:"Black Lotus spawns are too rare and contested to model"})}
 <div class="fmeta"><span class="lv">${esc(s.skill)}</span>${s.zl?`<span class="lv">Level ${s.zl[0]}-${s.zl[1]}</span>`:""}${esc(s.zone)}</div>
 ${f?`<div class="coords">${wayList(f).map((w,i,W)=>`<button class="way" data-way="${esc(w.cmd)}" title="Copy this /way command for TomTom">${W.length>1?`<i>${i+1}</i>`:""}<code>${esc(w.cmd)}</code><span class="cp">${CPI}Copy</span></button>`).join("")}<span class="conf ${f.conf}">${CONF[f.conf]}</span></div><p class="fat">${esc(f.at)}</p>`:""}
 ${fs.length>1?`<p class="note">Also runs through ${fs.slice(1).map(x=>`<button class="lnk" data-zoom="${x.id}">${esc(x.zone)} map</button>`).join(", ")}.</p>`:""}
 <p>${esc(s.note)}.</p>
 ${P?`<p class="pjx"><span class="fv pj">Drop-rate math</span>${pjText(P)}</p>`:""}</div></article>`}
function vAtlas(){const el=$("#v-atlas");const A=state.atype&&BRL[state.atype]?state.atype:"all";const sort=state.asort||"lvl";
 const GB=GBANDS.some(b=>b[0]===state.agold)?state.agold:"all";
 const GV={};for(const f of FARMS)GV[f.id]=fGold(f);
 const inLv=f=>A==="all"||f.br===A;
 let list=FARMS.filter(f=>inLv(f)&&inBand(GV[f.id],GB));
 const gv=f=>GV[f.id]==null?-1:GV[f.id];
 /* Gathering routes follow the level range: a route only shows when its zone (zl, zone levels) starts at most 5 levels into the range, and never under Dungeons. */
 const GL=GATHER.filter(r=>A==="all"||(A!=="dng"&&(!r.zl||r.zl[0]<=(A==="60"?60:+A+5)))&&inBand(sGold(r,r.gm?pjFor(["g_"+r.gm],false):null),GB));
 const groups=sort==="gold"?[["",list.slice().sort((a,b)=>gv(b)-gv(a))]]:Object.keys(BRL).map(k=>[k,list.filter(f=>f.br===k)]).filter(g=>g[1].length);
 const nPin=FARMS.filter(f=>f.pins.length).length;
 el.innerHTML=`<div class="chero"><h1>${FARMS.length} WoW Forever gold farming spots, level 10 to 60</h1><p class="chsub">Where to farm gold at every level, pinned on the real WoW Forever zone maps, with what drops there and how much it earns.</p></div>
${finderHtml(false)}
<div class="chow"><div class="chc"><h4>What it is</h4><p>Each card is one farm: the zone and camp, the mobs to kill, what they drop, and the gold an hour or silver a kill it earns. Filter by level range or sort by gold. Every mob name opens its Forever loot table on Wowhead.</p></div>
<div class="chc"><h4>How to read the maps</h4><ul class="chl"><li><span class="conf high">Forever source</span>Red pin from a WoW Forever guide.</li><li><span class="conf medium">Checked on Forever map</span>Red pin from the wiki or a guide that lands on the right camp.</li><li><span class="conf low">Approximate area</span>Dashed ring placed from the map's labels. Check it in game.</li></ul><p>Tap a map to enlarge it.</p></div>
<div class="chc bud"><h4>Waypoints</h4><p>Every spot has a <code>/way</code> command. Tap it to copy, then paste it into chat in game. It needs <a href="https://www.curseforge.com/wow/addons/tomtom" target="_blank" rel="noopener">TomTom</a>, which has a WoW Forever version. For a dashed ring it points at the centre of the area.</p></div></div>
 <div class="pick atl-pick" id="atl-pick"><div class="pkl"><span>Level range</span></div><div class="chips ctr" role="group" aria-label="Level range">${BRK.map(([k,l])=>`<button data-atype="${k}" aria-pressed="${A===k}">${l} <small>${FARMS.filter(f=>(k==="all"||f.br===k)&&inBand(GV[f.id],GB)).length}</small></button>`).join("")}</div>
 <div class="pkl"><span>Gold an hour</span></div><div class="chips ctr gbk" role="group" aria-label="Gold an hour">${GBANDS.map(([k,l,d])=>`<button data-agold="${k}" aria-pressed="${GB===k}" class="gb-${k}"><span class="gbi" aria-hidden="true"></span><span class="spn">${l}<small>${d} · ${FARMS.filter(f=>inLv(f)&&inBand(GV[f.id],k)).length}</small></span></button>`).join("")}</div>
 <div class="atl-sub"><p class="note">Every spot shows one number, <b>Estimated</b>: the gold an hour most players should make today, not the best hour anyone posted. It blends the best player test (repriced to today's auction prices) with drop rates times live prices, never more than 1.25 times what the loot explains, and averages in many players' measured sessions where we have them. Rare drops are left out. Most level 60 players killing one mob at a time make about 10 to 25g an hour; 40g and up takes an AoE build, a solo dungeon route or gathering professions.</p><label class="asort">Sort <select id="asort"><option value="lvl"${sort==="lvl"?" selected":""}>By level range</option><option value="gold"${sort==="gold"?" selected":""}>By gold an hour</option></select></label></div></div>
 ${list.length?"":`<div class="card empty-f"><p>No farms in this level range earn ${esc(GBANDS.find(b=>b[0]===GB)[1].toLowerCase())} an hour. <button class="lnk" data-agold="all">Show every amount</button></p></div>`}
 ${groups.map(([k,fs])=>`${k?`<h3 class="brh">${BRL[k]} <small>${fs.length} spot${fs.length>1?"s":""}</small></h3>`:""}<div class="farms">${fs.map(farmCard).join("")}</div>`).join("")}
 ${GL.length?`<h3 class="brh" id="gather-routes">Gathering routes <small>${GL.length} loop${GL.length>1?"s":""} across a zone</small></h3>
 <div class="farms gath">${GL.map(gatherCard).join("")}</div>`:""}
 ${atlasSrcs()}`;
 const s=$("#asort");if(s)s.onchange=e=>{state.asort=e.target.value;vAtlas()}}
function openMap(id){const f=locById(id);if(!f)return;let lb=$("#mapbox");
 if(!lb){lb=document.createElement("div");lb.id="mapbox";lb.setAttribute("role","dialog");lb.setAttribute("aria-modal","true");document.body.appendChild(lb);lb.addEventListener("click",e=>{if(e.target===lb||e.target.closest(".mbx-close"))lb.hidden=true})}
 lb.innerHTML=`<div class="mbx"><div class="mbx-h"><div><b>${esc(f.n)}</b><span>${esc(f.zone)} · ${f.pins.length?f.pins.map(p=>p[0]+", "+p[1]).join(" / "):(f.area||[]).map(a=>"around "+a[0]+", "+a[1]).join(" / ")}</span></div><button class="mbx-close" aria-label="Close">✕</button></div>${zoneMap(f,true)}<div class="coords mbx-way">${wayList(f).map(w=>`<button class="way" data-way="${esc(w.cmd)}"><code>${esc(w.cmd)}</code><span class="cp">${CPI}Copy</span></button>`).join("")}</div><p class="note">${esc(f.at)}</p></div>`;lb.hidden=false;lb.querySelector(".mbx-close").focus()}

/* ---------- Consumables by class and raid ---------- */
function citem(x,s){const [n,note]=Array.isArray(x)?x:[x,""];return csRow(n,note,s,1)}
function cprice(n){if(TBY[n])return price(TBY[n]);if(!CID[n])return{p:null};return livePrice(CID[n])||price({id:CID[n],n})}
function ctier(s){const t=CTIER[s.c+"|"+s.s];if(!t)return "";const L=[["must","Must have","Bring to every raid boss"],["high","Highly recommended","Clear gain; use on progression"],["lux","Luxury","Small gain for the gold; for speed runs and rich raiders"]];
 const row=([n,note])=>csRow(n,note,s);
 return `<div class="ctier">${L.map(([k,h,d],i)=>`<div class="ct ${k}"><h4>${h}</h4><span class="ctd">${d}</span><ul>${t[i].map(row).join("")}</ul></div>`).join("")}</div><p class="ctip"><b>Tip:</b> ${esc(t[3])}</p>`}
function cbud(s,gl){const b=(typeof BUDGET!=="undefined"&&BUDGET[s.c+"|"+s.s]||{})[gl];if(!b||!b.length)return "";
 const none=b.length===1&&b[0][0]==="none";const BL={"Weapon":"weapon buff","Weapon and other":"weapon buff and extras","Food and other":"food and extras","Food, oil and other":"food, oil and extras"};const lab="Budget "+(BL[gl]||gl.toLowerCase());const grp=(s.g.find(x=>x[0]===gl)||[,[]])[1];const tops=grp.slice(0,2).map(x=>Array.isArray(x)?x[0]:x).filter(Boolean);return `<div class="cbud"><div class="cbh"><span class="cbl">${ic("coin")}${esc(lab)}</span><span class="cbs">${none?"No cheap swap is worth it here":tops.length?"Cheaper alternatives to "+esc(tops.join(" or ")):"Cheaper picks that still help"}</span></div>${none?`<p class="cbn">${esc(b[0][1].charAt(0).toUpperCase()+b[0][1].slice(1).replace(/\.?$/,"."))}</p>`:`<ul>${b.map(x=>citem(x,s)).join("")}</ul>`}</div>`}
function spIco(c,n){const ps=n.split(/, | and /).map(p=>SPIMG[c+"|"+p]).filter(Boolean);return ps.length?`<span class="spic n${ps.length}">${ps.map(u=>`<img src="${u}" alt="" width="48" height="48" decoding="async">`).join("")}</span>`:""}
function pickers(cbtns,specs,c,pre){return `<div class="pick"><div class="pkl"><span>Class</span></div><div class="chips ctr" role="group" aria-label="Class">${cbtns}</div>
 <div class="pkl"><span>Specialization</span></div><div class="chips ctr spk" role="group" aria-label="Jump to specialization">${specs.map((s,i)=>`<button data-jump="${pre}-${c}-${i}">${spIco(c,s.s)}<span class="spn">${esc(s.s)}<small>${esc(s.role)}</small></span></button>`).join("")}</div></div>`}
function vCons(){const el=$("#v-cons");const c=state.ccls||"paladin";const cl=CCLS.find(x=>x[0]===c)||CCLS[1];const specs=CSPEC.filter(s=>s.c===c);
 el.innerHTML=`<div class="chero"><h1>${esc(cl[1])}: Best Consumables for WoW Forever Raids</h1><p class="chsub">Pick your class and spec to see what to bring, what to buy first, and cheaper swaps when gold is tight.</p></div>
 ${pickers(CCLS.map(([k,n,col])=>`<a data-nav href="${rHref("cons/"+k)}" data-ccls="${k}" aria-pressed="${k===c}" style="--cc:${col==="#FFFFFF"?"#f3f3f3":col}">${cic(k)}${n}</a>`).join(""),specs,c,"cs")}
<div class="chow"><div class="chc"><h4>Priority tiers</h4><div class="chchips"><span class="chip must">Must have</span><span class="chip high">Highly recommended</span><span class="chip lux">Luxury</span></div><p>Our advice, built from the guides' own rankings and what each item costs. Spend gold from the top down.</p></div>
<div class="chc bud"><h4>Budget picks</h4><p>Every category has cheaper swaps that experienced raiders actually use when the best item costs too much. Each one is checked against Forever's item changes.</p></div>
<div class="chc"><h4>Exact effects</h4><p>Each item shows its Forever tooltip: stat gains, duration, and potion restore ranges. <span class="fv">Forever</span> marks items that are new or changed. Tap a priced item to see its chart.</p></div></div>
 <div class="cspecs">${specs.map((s,i)=>`<section class="card cspec" id="cs-${c}-${i}"><div class="csh"><h3 style="color:${cl[2]==="#FFFFFF"?"#f3f3f3":cl[2]}">${cic(c)}${esc(s.s)}</h3><span class="pill">${esc(s.role)}</span></div>
  ${s.note?`<p class="note">${esc(s.note)}</p>`:""}
  ${ctier(s)}
  ${csPanel(s)}
  <h4 class="cfull">Full list</h4>
  <div class="cgroups">${s.g.map(([gl,items])=>`<div class="cg"><h4>${esc(gl)}</h4><ul>${items.map(x=>citem(x,s)).join("")}</ul>${cbud(s,gl)}</div>`).join("")}</div></section>`).join("")}</div>
 <div class="chero sec"><h2>Raids opening Dec 9</h2><p class="chsub">Barrow Deeps and Hyjal Summit are in Mount Hyjal, where the new Natural flasks give their bonus. Onyxia's Lair is not, so use the old flasks there.</p></div>
 <div class="card" style="margin-bottom:18px">${H("flask","Which Natural flask for the Hyjal raids")}<div class="scroll"><table class="stack"><thead><tr><th>Flask</th><th>Bonus in Hyjal</th><th>Who</th><th class="n">Price</th></tr></thead><tbody>${NATF.map(([n,who])=>{const r=cprice(n);return `<tr><td>${itm(n)}</td><td data-l="Bonus">${esc((CI[n].e.match(/also (.+?)\.$/)||[,""])[1])}</td><td data-l="Who">${esc(who)}</td><td class="n" data-l="Price"${r&&r.src?` title="${esc(r.src)}"`:""}>${r&&r.p!=null?coin(r.p)+ptag(r):'<span class="mut">none listed</span>'}</td></tr>`}).join("")}</tbody></table></div><p class="note">All four give +30 Stamina everywhere and their bonus only inside Mount Hyjal, Hyjal Summit and the Barrow Deeps. The recipes are level 55.</p></div>
 <div class="raidstack">${RAIDS.map(r=>`<div class="card raid"><div class="rhd"><h3>${ic("dungeon")}${esc(r.n)}</h3><span class="rmeta"><b>${esc(r.size)}</b> · ${esc(r.where)}</span></div><ul class="list rbring">${r.bring.map(b=>`<li><b>${esc(b[0])}</b>${b[1]?`<br><span class="note">${esc(b[1])}</span>`:""}</li>`).join("")}</ul>${r.unk?`<p class="note unk">${esc(r.unk)}</p>`:""}</div>`).join("")}</div>
 <div class="cstack" style="margin-top:18px;display:flex;flex-direction:column;gap:18px"><div class="card">${H("scroll","Stacking rules")}<ol class="list">${CRULES.map(x=>`<li>${esc(x)}</li>`).join("")}</ol><p class="note">Juju items may not be in Forever yet; skip them if you can't find them on the auction house.</p></div>
 <details class="card srcs" style="margin-top:0"><summary>Sources <small>${4+BSRC.length}</small></summary><ul class="list note"><li><a href="https://www.method.gg/wow-forever/list-of-all-consumables-and-enchants-in-wow-forever" target="_blank" rel="noopener">Method: all WoW Forever consumables and enchants</a></li><li><a href="${RBS}" target="_blank" rel="noopener">Google: best WoW Forever consumables</a></li><li><a href="https://www.icy-veins.com/wow-forever/news/weekly-reset-attunement-locations-raid-sizes-official-wow-forever-raid-preview/" target="_blank" rel="noopener">Icy Veins: official Forever raid preview</a></li><li><a href="https://warcraft.wiki.gg/wiki/Flask_of_Natural_Aggression" target="_blank" rel="noopener">warcraft.wiki.gg: Forever item pages</a></li></ul><p class="note"><b>Budget picks:</b> ${BSRC.map(x=>`<a href="${esc(x[1])}" target="_blank" rel="noopener">${esc(x[0])}</a>`).join(" · ")}</p><p class="note">Effects of older items are their Classic values.</p></details></div>`}

/* ---------- Enchants ---------- */
function fany(id){const v=typeof EMN!=="undefined"&&EMN[id]?EMN[id][1]:0;const L=livePrice(id,v);if(L)return L;
 if(!FL||!FL.h)return null;const r=(FL.h[hk()]||[]).find(x=>x[0]==id);return r?{p:r[1]/1e4,low:r[2]/1e4,sold:r[3],n:r[4],kind:"live",src:"Market price on "+hname(hk())+", read "+flAgo()}:null}
const ename=id=>EMAT[id]||(typeof EMN!=="undefined"&&EMN[id]&&EMN[id][0])||"Item "+id;
const emc=(id,q)=>{const f=fany(id);return `<span class="emc"${f&&f.src?` title="${esc(f.src)}"`:""}>${q?`<i>${q}×</i> `:""}${esc(ename(id))}<b>${f&&f.p?coin(f.p)+(q>1?'<small class="ea">each</small>':"")+ptag(f):'<span class="mut">none listed</span>'}</b></span>`};
const ESL=Object.fromEntries(ESLOT.map(x=>[x[0],x]));
function emats(x,k){const G=typeof ERG!=="undefined"&&ERG[k];
 /* WoW Forever reagents and amounts (pa-data.json via mklive.js), priced each hour on the house picked at the top */
 if(G&&G.r.length){let tot=0,miss=0;G.r.forEach(([id,q])=>{const f=fany(id);if(f&&f.p)tot+=f.p*q;else miss++});const o=G.o?fany(G.o):null;
  return `<div class="emats"><span class="eml">Mats today${tot?`<b class="etot" title="${miss?"Some mats have no price this hour, so the total is higher":"Every mat at this hour's price on "+esc(hname(hk()))}">${miss?"over ":""}${coin(tot)}</b>`:""}</span>${G.r.map(([id,q])=>emc(id,q)).join("")}${o&&o.p?`<span class="emc buy"${o.src?` title="${esc(o.src)}"`:""}>Or buy it made<b>${coin(o.p)}${ptag(o)}</b></span>`:""}</div>`}
 if(!x.m||!x.m.length)return"";return `<div class="emats"><span class="eml">Mats today</span>${x.m.map(id=>emc(id,0)).join("")}</div>`}
function eitem(k,cls){const x=EN[k];if(!x)return"";const nm=(x.n||k)+(x.v?" ("+x.v+")":"");
 return `<div class="eit ${cls||""}"><div class="eh"><b>${esc(nm)}</b>${x.f?'<span class="fv">Forever</span>':""}</div><div class="ety">${esc(x.s)}</div><p class="eeff">${esc(x.e)}</p><p class="esrc">${esc(x.src)}</p>${emats(x,k)}</div>`}
function eslot(sl,v,id){const [k,label,img]=ESL[sl];const [best,bud,note]=v;const none=bud&&bud.startsWith("none:");const bn=(EN[best]&&(EN[best].n||best))||best;
 return `<article class="eslot"${id?` id="${id}"`:""}><header><img src="${EIMG[img]}" alt="" width="34" height="34"><h4>${esc(label)}</h4><span class="etag">Best</span></header>${eitem(best)}${note?`<p class="enote">${esc(note)}</p>`:""}
 <div class="cbud ebud"><div class="cbh"><span class="cbl">${ic("coin")}Budget ${esc(label.toLowerCase())}</span><span class="cbs">${none?"No cheaper pick is worth it":"Cheaper alternative to "+esc(bn)}</span></div>${none?`<p class="cbn">${esc(bud.slice(5))}</p>`:eitem(bud,"bud")}</div></article>`}
function vEnch(){const el=$("#v-ench");flHouse(hk());const c=state.ecls||"paladin";const cl=CCLS.find(x=>x[0]===c)||CCLS[1];
 /* One page per spec (Dec 21): /enchants/<class>/<spec>/ shows that spec only. Specs that want the same enchants share one ESPEC list. */
 const L=ESPK.filter(x=>x.c===c);const sk=enchH(c).split("/")[2];const sp=L.find(x=>x.k===sk)||L[0];const s=esx(sp),i=sp.i;const own=sdOwn(c,sp);
 const col=cl[2]==="#FFFFFF"?"#f3f3f3":cl[2];
 const KM=[14344,16203,16204,12811,14343,16202,11176,7076];
 el.innerHTML=`<div class="chero"><h1>${esc(rMeta("ench/"+c+"/"+sp.k,{CLASSES,CCLS,PROF,TRAIDS}).h1)} for WoW Forever</h1><p class="chsub">The best enchant for every slot on your ${esc(sp.n)} ${esc(cl[1])}, what it costs today, and what your spec does differently.</p></div>
 <div class="pick"><div class="pkl"><span>Class</span></div><div class="chips ctr" role="group" aria-label="Class">${CCLS.map(([k,n,cc])=>`<a data-nav href="${rHref(enchH(k))}" data-ecls="${k}" aria-pressed="${k===c}" style="--cc:${cc==="#FFFFFF"?"#f3f3f3":cc}">${cic(k)}${n}</a>`).join("")}</div>
 <div class="pkl"><span>Specialization</span></div><div class="chips ctr spk" role="group" aria-label="Specialization">${L.map(x=>`<a data-nav href="${rHref("ench/"+c+"/"+x.k)}" data-espec="${c}/${x.k}" aria-pressed="${x.k===sp.k}">${spIco(c,x.n)}<span class="spn">${esc(x.n)}<small>${esc(x.e.role)}</small></span></a>`).join("")}</div></div>
<div class="card einfo"><p class="eil"><b>Best and budget.</b> Each slot shows the strongest enchant and a cheaper one that still helps, and the three slots to enchant first come right under the slot icons. <span class="fv">Forever</span> marks new or changed enchants.</p>
<details class="eid"><summary>Where enchants come from</summary><ul><li>Most enchants: an Enchanter applies them through the trade window. You bring the mats and a tip.</li><li>Head and legs: Arcanums. Dire Maul librams (Rapidity, Focus, Protection) go to Lorekeeper Lydros in Dire Maul West after the Elven Legends quest. Lesser librams (Voracity, Constitution and others) drop from level 42 to 58 humanoids and go to Mathredis Firestar at Flame Crest, Burning Steppes, plus 30g.</li><li>Armor kits: made by Leatherworkers and sold on the auction house.</li></ul></details>
<div class="ekm2"><span class="ekl">Mat prices · ${esc(hname(hk()))}</span>${KM.map(id=>emc(id,0)).join("")}</div></div>
 ${sdEnchTop(c,cl[1],sp)}<div class="especs"><section class="card cspec espec" id="es-${c}-${i}"><div class="csh"><h2 class="esh" style="color:${col}">${cic(c)}${esc(sp.n)} ${esc(cl[1])}</h2><span class="pill">${esc(s.role)}</span>${shareBtn("ench/"+c+"/"+sp.k,sp.n+" "+cl[1]+" enchants")}</div>
  ${edoll(c,i,s)}<div class="efirst"><h4>Enchant these first</h4><ol>${s.first.map(([sl,why])=>`<li><img src="${EIMG[ESL[sl][2]]}" alt="" width="26" height="26"><div><b>${esc(ESL[sl][1])}: ${esc((EN[s.t[sl][0]].n||s.t[sl][0]))}</b><span>${esc(why)}</span></div></li>`).join("")}</ol></div>
  ${own.size?`<h3 class="sdsh">Only ${esc(sp.n)}</h3><div class="eslots">${ESLOT.filter(x=>s.t[x[0]]&&own.has(x[0])).map(x=>eslot(x[0],s.t[x[0]],`es-${c}-${i}-${x[0]}`)).join("")}</div>`:""}${sdRows(ESLOT.filter(x=>s.t[x[0]]&&!own.has(x[0])),s,c,i)}</section></div>`}
// Slot jump bar under each spec's name (like the BiS Gear slot row): tap a slot to scroll to its enchant card
function edoll(c,i,s){const sl=ESLOT.filter(x=>s.t[x[0]]);if(!sl.length)return"";
 return `<div class="bdoll edoll" style="--ec:${Math.ceil(sl.length/Math.ceil(sl.length/6))}" role="navigation" aria-label="Jump to a slot">${sl.map(([k,label,img])=>{const b=EN[s.t[k][0]];return `<button type="button" data-jump="es-${c}-${i}-${k}" title="${esc(label+(b?": "+(b.n||s.t[k][0]):""))}"><img src="${EIMG[img]}" alt="" width="36" height="36"><span>${esc(label)}</span></button>`}).join("")}</div>`}

function toggleStar(n){stars=stars.includes(n)?stars.filter(s=>s!==n):[...stars,n];store.set("stars",stars);render()}

ICONS.cons=ICONS.flask;ICONS.flip=ICONS.deal;
if(!TABIMG.prof)TABIMG.prof=IIMG["trade_blacksmithing"];TABIMG.profit=PA_TABIMG;
TABIMG.passive="data:image/webp;base64,UklGRjQHAABXRUJQVlA4WAoAAAAQAAAAPwAAPwAAQUxQSCsAAAABDzD/ERFCUSSpkQQkIAVpWOZJ7msM5BfR/wmIhZKknWySr+87yTtZkgYJAFZQOCDiBgAAMB0AnQEqQABAAD4xFIdDIiELhSccEAGCWgAwrM0QQyBKu/V/v7wMBWe0achtsvMj+s37Ee8b6Lv9B6gH9V/s3WU+gB+t3Wh/u76i/9PzSvsD/ufgb30fO3t7uYWoj2b/m/Jzvh2uf8N+WHnx7M/Ln3M8yfbSchnIB/yPUVzrvTf/k9wz+a/1T/X/mV/ffAT6HX6wNzV1x2TVnS5Sa7guN3T+XuW8MuF9ZTC/138OYLp/wLdESXRd2IsL9d4IH9SyNuf1bWwXA3e3KE8liYSKgsoAelxlSgzYC+L+IMgIFg7Fp9pAVOLiujq7jK4xKotpioAA/v74bWqsLNBtX6xdzqmF9R8xL/h+bLe/+LsUftrkJdJ58TkSfHXTgXxX/V/wxuxCd2AOb/n/0VAri5sxKSVoSqFpaA++aM7GofG3FTxeBSH8stbayhCDAnzRl8+9M82zP7j4huRGsQo886OticN5/n7aV6gwvsAuYutTJP7XuZAmu/tCWxmx+FcQGnj9/YEcYGZk9BQyUEWjhXH8AR/cQ5+DVOqgmI+k9KJ1R9njWOP1FN0m7FoGu7f/1+KltZxv9bN8l54jl8+7xRUqEHEHQIeMsogYj4SKUerMgDRLp8A0H0DjiRe2oe9ueZYcF/1ZO/Pv+O/jEgJyrDHMP3n8oYDFMffiiX7q4ffXMxoTQB5P0Nf3usMrSscgg/zpm6qpMtDPifeKTtZsYMagh9BzqU/T6JhQxo0rcIuoC+9AuDhfOdOLvg58e2h3hwOxEjH43e+99PWV/PxrQyokxzX4kAnNhyKUXeqCvZtSWcavZtZ40TNXsDXvWkY9t6rbCtufeNFo44R1FKjzD0xNY7JnRRlNpAOx3z2BaWDR0tnzvNNzSefbTzwnZ5o58EJOH3rY0Nh+caZc8+hlvM0Gzlk/JucF07GguhJD4SJhekZ679X2OTdcqsN6LVHVMF9o9J/kt/kdpXt86K7WslXxXL2Hm8328Bq8L+AoFIFvxGGe/CP1rMtb9s4WyY+yV/bYzBuF8Wvde+S3whybZ7A9AV3fBk151ThVTiVIi6HMihVqM9htH+jHHdeIBZ37mvD3sQWnfaCx5yQZUM6o6Xro9lPBmRmw/YiX6UNZWB59OYgK+lkdHf7Gt70Ni0ZRlSyPcFZAq61LyBKCAg+u997a/GCZxlt+t+Z0iWYYUAwlNph2r38VOnZlXfPpQ+CPwNkavePETo7fiMa6UGKHpUyZsCHGyIWTITDAFzLptN/RZSoRIGj2WwSLmSDkUVHk7BeWuQttsWsHVinbrzcVfy7vGxkbWZqfG8KunEFRU1/ERsjdwE4TXpuq5cx8fT645rJZGKjLaJaFa9Q5qaD4VetNVqKg+OfSyVXBX4fZuMLEn+cYHkE1iQoPRl502FLwxkHDf6u1JeaZ1Fgu1403UtnSZuKwak6zKga3O6ii3hweP1s8mZwDOGpxarkZZgKvGhPG22NFnIEhFV7QEXr4QnDUF0fis2BZ1Q9aNQgnTQ6OxlQvFKNKjwSMzPez34iL6Z/huefMovdBvJO53jiTHsMDvvV2W1cvB15V+Fng5uSlOzp//oXMf1Zt+gPVyk+AtAO/2vMDqJ7uzhtxR3zuVabgxyqm3aTGYNsmOxmTLnVnoSKIL2+nWa6vbhVpdHr6fKkl5uMsgAsUbzFsrhioSHfsevcHUMFcMviu/2Fi5LOI1vjYbGhIFGyiMgFx/+YIf2VYP33nZusawA7U8fsKxsYU/0CUuA1V54Gvd9pDc3os8yMBduM69HAUv8VdPGepTiQrEyAKT38bJMi4qVJUu4dc8LzuSABVPTPhu97MMTPfp8qzg4zd7NH5bSqmgb9S0kF8YmSqA9GYFMxAG9yz5YNUVsVqUcOruoQ/qfJQH/B8IWipqQzY/isXW5vl9i77Seljm1RnlExfm7Zy1f50Og4Lml2vmfO0R3Z3UUxKTWvdmEULp3T/A7sxJBdvhrf+0tWjI+wk4TPQ0PAaqbTqrZd+BBUYy2TLeJpfQIpKv/o7sABdXzUu920bupCHKg6NZpDqGwsJYQgLh7r/PQVmmaJPM6EjCfEd3HK0JOyEEVtZT1YtdRKQHoH7kcgwjC4v7QOQMLw6mFsRpWgHA4QURD0DqWRFB3sPRBoasccO/IOCV6Fhe3JvaIRMk1lCP+QpwYrPhM2DniMhmS7GFnkLXFhEm4ilxK6qeR7BWu1X3vXgIyzMueB5DVYXdrUu9+FIAUB1qdWYDifej/FSlYRoeNphZxpDvzyj4+jvQm5m9xbNxy8mY+w4oDzwOtigFEab3nIVPpNQSQZJvl44QAz3vI0uPVDgKH32eQTHxiO8MS2tgIAAAA=="; // coin purse (INV_Misc_Bag_10, warcraft.wiki.gg)
document.querySelectorAll("#tabs [data-tab]").forEach(b=>b.insertAdjacentHTML("afterbegin",TABIMG[b.dataset.tab]?`<img class="ticon" src="${TABIMG[b.dataset.tab]}" alt="" width="24" height="24">`:ic(b.dataset.tab)));
$(".brand .title").insertAdjacentHTML("afterbegin",`<img class="logo" alt="Forever Stacks logo" width="86" height="91" src="/logo.webp?v=51fabaa7">`);
const VIEWS={today:vToday,raids:vRaids,flip:vFlip,prices:vPrices,ench:vEnch,profit:vProfit,classes:vClasses,prof:vProf,cons:vCons,bis:vBis,rot:vRot,atlas:vAtlas,passive:vPassive};
function render(){const S=DATA.sellers[mkey()];$("#scanLine").textContent=hname(mkey())+(S&&S.read?" · sales read "+S.read:DATA.refreshed?" · prices read "+DATA.refreshed.slice(0,16).replace("T"," ")+" UTC":"");
 document.querySelectorAll("#tabs [data-tab]").forEach(b=>{b.setAttribute("aria-selected",b.dataset.tab===state.tab);if(!b.hasAttribute("data-ext"))b.setAttribute("href",rHref(tabH(b.dataset.tab)))});
 $(".brand .title").setAttribute("href",rHref("today")); /* the logo opens Today */
 document.querySelectorAll(".view").forEach(v=>v.hidden=v.id!=="v-"+state.tab);
 document.querySelectorAll("#segFaction button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.f===state.fac));
 $("#selRule").value=state.rule;$("#selRegion").value=state.reg;setbarSync();
 VIEWS[state.tab]();growAfter();hdrSync();try{blogRecs()}catch(e){}}

document.addEventListener("click",e=>{const fr=e.target.closest("[data-flip]");if(fr&&!e.target.closest("button,a,input")){openFlip(fr.dataset.flip);return}
 const t=e.target.closest("button,a[data-nav],tr,th,#v-cons li[data-item]");if(!t)return;
 if(t.dataset.way){copyText(t.dataset.way,t);return}
 if(t.dataset.fside){state.fside=t.dataset.fside;state.fshow=100;vFlip();return}
 if(t.dataset.fcat){state.fcat=t.dataset.fcat;state.fshow=100;vFlip();return}
 if(t.dataset.fmore){const y=window.scrollY;state.fshow=t.dataset.fmore==="all"?1e5:(state.fshow||100)+100;vFlip();window.scrollTo(0,y);return}
 if(t.dataset.zoom){openMap(t.dataset.zoom);return}
 if(t.dataset.goto){const f=FARMS.find(x=>x.id===t.dataset.goto);state.tab="atlas";state.atype="all";state.agold="all";render();const x=document.getElementById("farm-"+t.dataset.goto);if(x){x.scrollIntoView({behavior:"auto",block:"start"});x.classList.remove("flash");void x.offsetWidth;x.classList.add("flash")}return}
 if(t.dataset.tab&&!t.hasAttribute("data-ext")){state.tab=t.dataset.tab;render();rTop();return}
 if(t.dataset.f){state.fac=t.dataset.f;store.set("fac",state.fac);charHouse();render();return}
 if(t.dataset.cls){if(t.dataset.cls!==state.cls)state.cspec="all";state.cls=t.dataset.cls;state.type="all";store.set("cls",state.cls);render();return}
 if(t.dataset.cspec){state.cspec=t.dataset.cspec;state.type="all";render();return}
 if(t.dataset.prof){state.prof=t.dataset.prof;store.set("prof",state.prof);render();return}
 if(t.id==="toTop"){window.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});return}
 if(t.dataset.jump){const x=document.getElementById(t.dataset.jump);if(x){x.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});x.classList.remove("flash");void x.offsetWidth;x.classList.add("flash")}return}
 if(t.dataset.pcls){state.pcls=t.dataset.pcls;state.pspec=0;store.set("pcls",state.pcls);store.set("pspec",0);vPassive();return}
 if(t.dataset.pspec){state.pspec=+t.dataset.pspec;store.set("pspec",state.pspec);vPassive();return}
 if(t.dataset.pst){state.pst=+t.dataset.pst;store.set("pst",state.pst);const y=window.scrollY;vPassive();window.scrollTo(0,y);return}
 if(t.dataset.pview){state.pview=t.dataset.pview;const y=window.scrollY;vPassive();window.scrollTo(0,y);return}
 if(t.dataset.praid){const r=state.praids||["bd","hs","ony"];state.praids=r.includes(t.dataset.praid)?r.filter(x=>x!==t.dataset.praid):[...r,t.dataset.praid];store.set("praids",state.praids);const y=window.scrollY;vPassive();window.scrollTo(0,y);return}
 if(t.dataset.ccls){state.ccls=t.dataset.ccls;store.set("ccls",state.ccls);vCons();return}
 if(t.dataset.ecls){state.ecls=t.dataset.ecls;store.set("ecls",state.ecls);vEnch();return}
 if(t.dataset.espec){const [c,k]=t.dataset.espec.split("/");state.ecls=c;store.set("ecls",c);store.set("espec:"+c,k);vEnch();return}
 if(t.dataset.atype){state.atype=t.dataset.atype;vAtlas();return}
 if(t.dataset.agold){state.agold=t.dataset.agold;vAtlas();return}
  if(t.dataset.type){state.type=t.dataset.type;render();return}
 if(t.dataset.star){e.stopPropagation();toggleStar(t.dataset.star);return}
 if(t.dataset.item&&!e.target.closest("input")){openItem(t.dataset.item)}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){$("#drawer").hidden=true;const m=$("#mapbox");if(m)m.hidden=true;const fb=$("#flipbox");if(fb)fb.hidden=true}
 if(e.key==="Enter"&&e.target.dataset&&e.target.dataset.flip)openFlip(e.target.dataset.flip)});
$("#selRule").onchange=e=>{state.rule=e.target.value;store.set("rule",state.rule);charHouse();render()};
$("#selRegion").onchange=e=>{state.reg=e.target.value;store.set("reg",state.reg);charHouse();render()};
const rStart=routeStart();routeGo(rStart);
if(rStart==="today"){const c=curChar();if(c)applyChar(c)}
growInit();paInit();render();routeInit();
const TRIG="trig_01GMSnBZddQKZCtp7PqVHtnC",FTRIG="trig_018SjCa3Vi5KKoKwHrRKoLTx";let lastRef=null;
const ago=iso=>{const m=Math.round((Date.now()-Date.parse(iso))/60000);return m<1?"just now":m<60?m+" min ago":m<1440?Math.round(m/60)+" h ago":(Math.round(m/1440)===1?"1 day ago":Math.round(m/1440)+" days ago")};
function showFresh(){$("#freshLine").textContent=lastRef?"Prices refreshed "+ago(lastRef)+" · auto-refresh every hour.":"Auto-refresh every hour.";if(typeof hdrSync==="function")hdrSync()}
function loadMeta(){return fetch("meta.json",{cache:"no-store"}).then(r=>r.json()).then(m=>{const changed=lastRef&&m.refreshed!==lastRef;lastRef=m.refreshed;showFresh();if(changed){const rm=$("#refreshMsg");rm.textContent="New prices loaded.";setTimeout(()=>{if(rm.textContent==="New prices loaded.")rm.textContent=""},8000);return loadData()}}).catch(()=>{})}
loadMeta();const metaTimer=setInterval(()=>{loadMeta();showFresh()},60000);
const btn=$("#refreshBtn"),msg=$("#refreshMsg");
btn.onclick=async()=>{btn.disabled=true;msg.textContent="Starting a refresh…";let mcp=null;try{mcp=await window.claude?.use?.("mcp")}catch(e){}
 if(!mcp){msg.textContent="Refreshing needs this page open on claude.ai. Prices still update every hour on their own.";btn.disabled=false;return}
 try{await mcp.callTool("Claude Code Remote","fire_trigger",{trigger_id:TRIG});let both=true;try{await mcp.callTool("Claude Code Remote","fire_trigger",{trigger_id:FTRIG})}catch(_){both=false}
  msg.textContent=both?"Refresh started for every price on the site: tracked items, flips and consumables on all 24 auction houses. It takes about 10 minutes, and this page loads the new prices by itself when they land. Flip and consumable prices can only be as new as ForeverDB's latest auction house read, which it rebuilds about every 2 hours.":"Refresh started for tracked items. Flip and consumable prices still update every 2 hours on their own.";
  setTimeout(()=>{btn.disabled=false},600000);let n=0;const poll=setInterval(()=>{loadFlips();if(++n>=30)clearInterval(poll)},60000)}
 catch(e){const c=e&&e.code;btn.disabled=false;
  msg.textContent=c==="server_not_connected"?"Add the Claude Code Remote connector in claude.ai Settings, Connectors, then try again.":c==="needs_reauth"?"Reconnect Claude Code Remote in claude.ai Settings, Connectors.":c==="not_in_manifest"||c==="approval_required"||c==="consent_required"?"The refresh needs your OK. Press the button again and allow it when claude.ai asks.":c==="blocked_by_policy"?"Your organization blocks starting refreshes from a page. Prices still update every hour.":c==="tool_error"?"The refresh couldn't start: "+String(e.message||"").slice(0,160):"The refresh couldn't start right now. Try again in a minute."}};
function loadData(){return Promise.all([fetch("data.json",{cache:"no-store"}).then(r=>r.json()),fetch("history.json",{cache:"no-store"}).then(r=>r.json()).catch(()=>({items:{},sold:{}}))]).then(([d,h])=>{DATA=d;HIST=h;render()})}
loadFlips();setInterval(loadFlips,15*60000);
loadData().catch(()=>{($("#v-flip")||{}).innerHTML='<div class="empty">The price data could not load. Class guides, professions and the farm spots still work.</div>'});
}
