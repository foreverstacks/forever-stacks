/* ---------- Flips: every item worth flipping on every auction house ----------
   Data: flips.json (built hourly from Blizzard's auction house API by collector/forever_prices.py)
   and flipmeta.json (item facts from the WoW Forever tooltips on Wowhead, and ForeverDB's item data). */
let FL=null,FM=null,FLERR="";
const FCAT=[["all","All"],["Material","Materials"],["Consumable","Consumables"],["Food","Food"],["Gear","Gear"],["Recipe","Recipes"],["Bag","Bags"],["other","Pets, cards & more"]];
const FSORT=[["rank","Flip score"],["profit","Profit per flip"],["gday","Gold a day (10% share)"],["speed","Sells fastest"],["risk","Lowest risk"],["disc","Cheapest right now"]];
const FBUD=[["any","Any price"],["1","Up to 1g"],["10","Up to 10g"],["50","Up to 50g"],["200","Up to 200g"],["big","200g and up"]];
const QCOL=["#9d9d9d","#ffffff","#1eff00","#0070dd","#a335ee","#ff8000"];
const cg=c=>c==null?null:c/1e4;
const fmed=a=>{const s=[...a].sort((x,y)=>x-y),m=s.length>>1;return s.length?(s.length%2?s[m]:(s[m-1]+s[m])/2):null};
const fclamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const rnd=(v,up)=>{if(v==null||!isFinite(v))return v;const st=v>=100?1:v>=10?.1:v>=1?.01:.0001,f=up?Math.ceil:Math.floor;return Math.max(st>=.01?st:0,f(v/st)*st)};
const cn=(v,up)=>coin(rnd(v,up));
const fdur=h=>h<1/60?"under a minute":h<1?Math.round(h*60)+" min":h<48?(h<10?h.toFixed(1):Math.round(h))+" h":Math.round(h/24)+" days";
/* flips.json is a small index (v2); each house's list, history and consumable prices are in fl/<house>.json, loaded when needed. */
const FLOAD={};
function flRedraw(){if(state.tab==="flip")vFlip();if(state.tab==="today")vToday();if(state.tab==="raids")vRaids();if(state.tab==="prices")vPrices();if(state.tab==="passive")vPassive();if(state.tab==="cons")vCons();if(state.tab==="ench")vEnch();if(state.tab==="profit")vProfit();if(state.tab==="atlas")vAtlas();if(state.tab==="classes")vClasses();if(state.tab==="prof")vProf()}
function loadFlips(){return Promise.all([fetch("flips.json",{cache:"no-store"}).then(r=>r.json()),FM?Promise.resolve(FM):fetch("flipmeta.json").then(r=>r.json())]).then(([f,m])=>{FM=m;
  if(f.v===2){if(FL&&FL.made===f.made)return;const keep=FL&&FL.v===2?Object.keys(FL.h):[];FL=Object.assign(f,{h:{},hist:{},c:{},r:{},g:{},names:{}});for(const k in FLOAD)delete FLOAD[k];
   [...new Set([fkey(),hk(),...keep])].forEach(k=>flHouse(k,true))}else FL=f;flRedraw()}).catch(e=>{if(!FL){FLERR="The flip data could not load. Try again in a minute.";if(state.tab==="flip")vFlip()}})}
function flHouse(k,quiet){if(!FL||FL.v!==2||FL.h[k]||FLOAD[k])return!!(FL&&FL.h[k]);if(FL.houses&&FL.houses[k]==null){FL.h[k]=[];return true}
 FLOAD[k]=fetch("fl/"+k+".json?m="+FL.made).then(r=>r.json()).then(d=>{if(!FL||d.made!==FL.made){delete FLOAD[k];return}FL.h[k]=d.rows||[];FL.hist[k]=d.hist||{};FL.c[k]=d.c||{};FL.r[k]=d.r||{};FL.g[k]=d.g||{};Object.assign(FL.names,d.names||{});flRedraw()}).catch(()=>{delete FLOAD[k];FL.h[k]=[];flRedraw()});return false}
function fkey(){const k=hk();return state.fside==="bw"?k.replace(/-(alliance|horde)-/,"-blackwater-"):k}
function fmeta(id){const m=FM&&FM.items[id];if(!m)return{n:(FL&&FL.names&&FL.names[id])||"Item "+id,q:1,ix:-1,stk:1,v:0,cat:"Material",bind:"",prof:"",used:0,vend:0,fnew:0,slot:""};
 return{n:m[0],q:m[1],ix:m[2],stk:m[3],v:m[4]/1e4,cat:m[5],bind:m[6],prof:m[7],used:m[8],vend:m[9],fnew:m[10],slot:m[12]}}
function ficon(m,big){const s=big?44:32;if(m.ix<0)return `<span class="fic${big?" big":""}" style="width:${s}px;height:${s}px"></span>`;
 const C=24,x=(m.ix%C)*s,y=Math.floor(m.ix/C)*s;return `<span class="fic${big?" big":""}" style="width:${s}px;height:${s}px;background-position:-${x}px -${y}px;background-size:${C*s}px auto;border-color:${QCOL[m.q]||"#555"}"></span>`}

/* The model. Every number below comes from this auction house's row or the item's facts; the method card explains it. */
function fcalc(r,key){const [id,Mc,Lc,S,U,Medc,aMc,aS]=r,m=fmeta(id),M=cg(Mc),L=cg(Lc),Med=cg(Medc);
 const bw=/-blackwater-/.test(key),cut=bw?.15:.05;
 const H=FL.hist&&FL.hist[key]&&FL.hist[key][id];let hv=[];if(H)hv=H[1].filter(v=>v>0).map(cg);
 const hasH=hv.length>=3;
 const F=hasH?fmed(hv):fclamp(M*.6+Med*.4,M*.85,M*1.25);           // fair price on this auction house
 const real=S*.85;                                                // the feed counts cancels as sales
 const q=m.cat==="Gear"||m.stk<=1?1:Math.max(1,Math.min(m.stk,Math.round(real/6)));  // one post: about 4 hours of sales, at most a stack
 const p=fclamp(real/(real+U*.5+q),.03,.97);                         // chance a post at the lowest price sells within a day
 // Vendor floor only when the vendor value is plausible: a vendor value above the market price means the item data is wrong (or players would vendor them all), so never promise a sell price above the market from it.
 const vFloor=m.v>0&&m.v<=M?m.v*1.1:0;
 const sLo=Math.max(Math.min(M,F)*.98,vFloor),sHi=Math.max(M,F)*(U/Math.max(S,.1)<.5?1.12:1.05);
 const dep=m.v*.20,net=sLo*(1-cut)-dep*(1-p);
 const bMax=Math.max(0,net/1.15),bGreat=net/1.35;
 const profit=net-bMax,pct=bMax>0?profit/bMax:0;
 const days=U/Math.max(S,.1),every=1440/Math.max(real,.01);
 const vol=hasH?(Math.max(...hv)-Math.min(...hv))/F:Math.abs(M-Med)/Math.max(Med,1e-6);
 let rk=0;if(days>3)rk+=2;else if(days>1.5)rk+=1;if(M>=100)rk++;if(m.cat==="Recipe"||m.cat==="Gear")rk++;if(vol>.25)rk++;if(S<10)rk++;if(p<.5)rk++;
 const risk=rk<=1?"Low":rk<=3?"Medium":"High";
 const now=L<=bMax&&bMax>0,disc=F>0?(F-L)/F:0;
 let arb=null;if(aMc&&aS>=3){const aM=cg(aMc),acut=bw?.05:.15,ap=aM*(1-acut)-L-dep*.5;if(ap>L*.12)arb={aM,aS,ap,to:bw?"your faction house":"Blackwater"}}
 return{id,m,M,L,S,U,Med,F,hasH,hv,real,q,p,sLo,sHi,dep,net,bMax,bGreat,profit,pct,days,every,vol,risk,rk,now,disc,arb,gday:profit*real*.1,cut,bw}}
function fnotes(c){const m=c.m,o=[],n=m.n,raidDays=Math.ceil((RAID-Date.now())/864e5);
 if(/Flask|Elixir|Potion|Juju|Mageblood|Wizard Oil|Mana Oil|Sharpening Stone|Weightstone|Scroll of|Rumsey|Firewater|Dragonbreath|Smoked Desert|Grilled Squid|Nightfin|Runn Tum|Dirge|Sage's Tea|Steak|Stew|Omelette/.test(n)&&raidDays>-3)
  o.push(raidDays>0?`Raid consumable. Barrow Deeps, Hyjal Summit and Onyxia's Lair open on December 9 (${raidDays} day${raidDays>1?"s":""} away), so raiders stock up the days before. Buy dips now and post in the evenings of December 6 to 9.`:"Raid consumable. Raids opened December 9, so demand peaks on raid nights; post before they start.");
 if(/^Arcanite Bar$/.test(n))o.push("Alchemists can transmute it only once a day, so supply is capped while every big blacksmithing and engineering craft needs it.");
 if(/Essence|Shard|Dust$|Nexus Crystal|Illusion Dust|Dream Dust|Vision Dust/.test(n)&&m.cat==="Material")o.push("Enchanting material. Disenchanting keeps new supply coming every hour, so buy only clear dips and sell in small lots.");
 if(/Cured Rugged Hide|Refined Deeprock Salt|Mooncloth|Black Lotus|Righteous Orb|Arcane Crystal/.test(n))o.push("Made or gathered slowly (a cooldown, a rare node or a rare drop), so the price rarely crashes.");
 if(m.cat==="Recipe")o.push("Recipes are the slowest category: across Forever's houses only 22% of recipe auctions sold from November 25 to December 1 Price near the market and use the medium length.");
 if(m.cat==="Material"&&!/Essence|Shard|Dust/.test(n))o.push("Trade goods are the best-selling category: 51% of their auctions sold from November 25 to December 1.");
 if(m.cat==="Gear")o.push((m.bind==="BoE"?"Bind on equip, so it can be resold until someone wears it. ":"")+"Gear sells one at a time to one buyer, and the deposit grows with the vendor price, so a failed post costs more.");
 if(m.prof)o.push(`Crafted with ${m.prof.replace(/ (\d+)$/," at skill $1")}. Crafters can post more at any time, so the price is capped near material cost plus their margin.`);
 if(m.used>=5)o.push(`Used in ${m.used} recipes, so crafters keep buying it.`);
 if(m.vend)o.push("A vendor sells this item too. Never pay more on the auction house than the vendor price.");
 if(m.fnew)o.push("New in WoW Forever, so there is no Classic price history to lean on.");
 if(c.days<.5)o.push("Selling out: less than half a day of stock is listed, so you can price at the top of the range.");
 else if(c.days>3)o.push(`Crowded: ${c.days.toFixed(1)} days of stock are listed, so expect to be undercut and to repost.`);
 if(c.arb)o.push(`Also worth moving to ${c.arb.to}: it sells there for about ${fgt(c.arb.aM)} (${c.arb.aS.toFixed(0)} a day), about ${fgt(c.arb.ap)} profit each after the ${c.bw?"5%":"15%"} cut.`);
 return o}
const fgt=v=>{if(v==null)return"–";const c=Math.round(v*1e4),G=Math.floor(c/1e4),S=Math.floor(c%1e4/100),C=c%100;return (G?G.toLocaleString()+"g ":"")+(S||G?S+"s ":"")+(!G&&!S||C&&!G?C+"c":"").trim()||"0c"};
function fpeak(reg){const d=new Date();d.setUTCHours(reg==="eu"?22:4,0,0,0);return d.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}

function vFlip(){const el=$("#v-flip");
 if(!FL||!flHouse(fkey())){el.innerHTML=FLERR?`<div class="empty">${FLERR}</div>`:'<div class="loading">Loading the flip list…</div>';return}
 const key=fkey(),rows=FL.h[key]||[],reg=state.reg;const cat=state.fcat||"all",sort=state.fsort||"rank",bud=state.fbud||"any",q=(state.fq||"").toLowerCase(),onlyNow=!!state.fnow;
 let L=rows.map((r,i)=>Object.assign(fcalc(r,key),{rank:i+1}));
 const all=L;
 L=L.filter(c=>(cat==="all"||(cat==="other"?!["Material","Consumable","Food","Gear","Recipe","Bag"].includes(c.m.cat):c.m.cat===cat))&&(!q||c.m.n.toLowerCase().includes(q))&&(!onlyNow||c.now)
  &&(bud==="any"||(bud==="big"?c.M>=200:c.M<=+bud)));
 const shown=Math.min(L.length,state.fshow||100);const SK={rank:c=>c.rank,profit:c=>-c.profit,gday:c=>-c.gday,speed:c=>c.every,risk:c=>c.rk*10+c.rank/1000,disc:c=>-c.disc};L.sort((a,b)=>SK[sort](a)-SK[sort](b));
 const nNow=all.filter(c=>c.now).length,gTr=all.reduce((s,c)=>s+c.M*c.real,0),fast=all.slice().sort((a,b)=>a.every-b.every)[0],best=all.slice().sort((a,b)=>b.gday-a.gday)[0];
 const at=FL.at&&FL.at[reg],side=state.fside==="bw"?"bw":"own";
 const hn=hname(key),days=FL.day!=null&&FL.hist?Math.max(...Object.values(FL.hist[key]||{}).map(h=>h[1].length),0):0;
 el.innerHTML=`<div class="chero"><h1>WoW Forever AH flips: ${rows.length.toLocaleString()} items worth flipping on ${esc(hn)}</h1><p class="chsub">Buy low, relist higher. Every item here can make a flipper at least 50 silver a day after the auction house cut.</p></div>
 <div class="chow"><div class="chc"><h4>How items are ranked</h4><p>By gold traded each day, how fast they sell, how crowded the listings are, and how cheap they are here right now. The best are at the top.</p></div>
 <div class="chc"><h4>What each row shows</h4><p>What to pay, what to sell for, your profit after fees, how often one sells, and how likely it is to sell.</p></div>
 <div class="chc bud"><h4>How to use it</h4><p>Filter by category or price to dig deeper. Tap an item for its full plan: buy price, sell price, chart and when to post.</p></div></div>
 <div class="flside"><div class="seg fside" role="group" aria-label="Which auction house"><button data-fside="own" aria-pressed="${side==="own"}">${esc(state.fac==="horde"?"Horde":"Alliance")} auction house</button><button data-fside="bw" aria-pressed="${side==="bw"}">Blackwater (both factions)</button></div></div>
 ${at?`<p class="chsrc">Prices read ${ago(at)} · refreshed about every 2 hours</p>`:""}
 ${rows.length?"":`<div class="empty">Not enough items trade on ${esc(hn)} yet to rank flips. Try your faction's auction house.</div>`}
 <div class="fkpis">
  <div class="fkpi"><span>Buy now</span><b>${nNow}</b><small>items listed under their buy price right now</small></div>
  <div class="fkpi"><span>Gold traded a day</span><b>${coin(Math.round(gTr))}</b><small>across these ${rows.length.toLocaleString()} items on this auction house</small></div>
  <div class="fkpi"><span>Fastest seller</span><b class="fkn">${fast?esc(fast.m.n):"–"}</b><small>${fast?"one sells every "+fdur(fast.every/60):""}</small></div>
  <div class="fkpi"><span>Post before</span><b>${fpeak(reg)}</b><small>your time: the busiest hour on ${reg==="eu"?"EU":"US"} auction houses</small></div>
 </div>
 <div class="flbar">
  <input type="search" id="fq" placeholder="Search ${rows.length.toLocaleString()} items" value="${esc(state.fq||"")}" aria-label="Search the flip list">
  <div class="chips" role="group" aria-label="Category">${FCAT.map(([k,l])=>{const n=k==="all"?all.length:all.filter(c=>k==="other"?!["Material","Consumable","Food","Gear","Recipe","Bag"].includes(c.m.cat):c.m.cat===k).length;return n||k==="all"?`<button data-fcat="${k}" aria-pressed="${cat===k}">${l} <small>${n}</small></button>`:""}).join("")}</div>
  <div class="flsel"><label>Sort <select id="fsort">${FSORT.map(([k,l])=>`<option value="${k}"${sort===k?" selected":""}>${l}</option>`).join("")}</select></label>
  <label>Price <select id="fbud">${FBUD.map(([k,l])=>`<option value="${k}"${bud===k?" selected":""}>${l}</option>`).join("")}</select></label>
  <label class="fnow"><input type="checkbox" id="fnow"${onlyNow?" checked":""}> Buy-now only</label></div>
 </div>
 <div class="fltable" role="table" aria-label="Flip list">
  <div class="flr flh" role="row"><span>#</span><span>Item</span><span>Buy at</span><span>Sell at</span><span>Profit each</span><span>Turnover</span><span>Sells in a day</span><span>Risk</span></div>
  ${L.length?L.slice(0,shown).map(frow).join(""):`<div class="empty">No items match. Clear the search or pick another category.</div>`}
  ${L.length>shown?`<div class="flmore"><span>Showing ${shown.toLocaleString()} of ${L.length.toLocaleString()}</span><button class="btn2" data-fmore="100">Show 100 more</button><button class="btn2" data-fmore="all">Show all ${L.length.toLocaleString()}</button></div>`:L.length>100?`<div class="flmore"><span>Showing all ${L.length.toLocaleString()}</span></div>`:""}
 </div>
 <div class="grid2 flinfo">
  <div class="card">${H("scroll","How to flip with this list")}<ol class="list">
   <li><b>Search the item</b> at the auction house. Tap any row here for the full plan, and the copy button puts the exact name on your clipboard.</li>
   <li><b>Buy only at or under "Buy at".</b> That price leaves at least 15% profit after the ${state.fside==="bw"?"15%":"5%"} cut and the deposit. Under the second number is a great deal.</li>
   <li><b>Relist inside "Sell at"</b>, a copper under the cheapest listing. Post the lot size shown in the item card, not your whole stack: a big wall gets undercut and slows down.</li>
   <li><b>Post before ${fpeak(reg)}</b> your time, the busiest hour of the day on ${reg==="eu"?"EU":"US"} auction houses.</li>
   <li><b>If it fails twice, stop.</b> Each repost costs a new deposit. Lower the price a step or sell elsewhere.</li></ol></div>
  <div class="card">${H("scroll2","How the numbers are worked out")}<ul class="list note">
   <li><b>Prices and sales</b> are Blizzard's own auction house feed for this auction house read about every hour. Market price is what the cheapest tenth of the listings cost. Sold a day is the 7-day rate of auctions that vanished early, which also counts some cancelled auctions, so we take 15% off it (about 19% of vanished auctions turn out to be cancels).</li>
   <li><b>Fair price</b> is this auction house's median of daily prices once ${days>=3?"there are":"there will be"} 3 days of our own history (${days} day${days===1?"":"s"} so far). Until then it blends this auction house's market price with the median of the other auction houses in the region.</li>
   <li><b>Sell at</b> runs from just under the lower of market and fair price to 5% over the higher (12% when less than half a day of stock is listed). <b>Buy at</b> is what still leaves 15% after the cut and deposit; the second number leaves 35%. A 5% margin is a loss once you count reposts.</li>
   <li><b>Deposit</b> is a share of the vendor price: 5%, 20% or 60% by auction length on faction houses, 25% base at Blackwater. We use the 20% length and charge it only on the share of posts that fail.</li>
   <li><b>Sells in a day</b> is our estimate that one post at the lowest price sells within a day: real sales a day against the stock ahead of you plus your post. <b>Risk</b> adds up crowding, price, category, price swings, low volume and that chance.</li>
   <li><b>Rank</b> weighs gold traded a day, speed, crowding, how many houses agree on the price, and how cheap it is here now. The list holds the top 150 by rank plus every other item where a flipper taking a tenth of the trade clears 50 silver a day after the cut (up to 2,000 per house). Items under 20s, under 3 sales a day or priced far off every other auction house (likely a mistake or a manipulated price) are left out.</li>
   <li>The list refreshes every 3 hours.</li></ul></div>
 <details class="card srcs"><summary>Sources <small>3</small></summary><div class="srcl"><a href="https://develop.battle.net/documentation/world-of-warcraft-classic/game-data-apis" target="_blank" rel="noopener">Blizzard's auction house API (read hourly)</a><a href="https://www.wowhead.com/forever" target="_blank" rel="noopener">Wowhead: WoW Forever item tooltips</a><a href="https://wowfah.com/guides/wow-forever-auction-house-guide" target="_blank" rel="noopener">wowfah: auction house guide (fees and sell-through)</a></div></details>
 </div>`;
 const f=$("#fq");if(f){f.oninput=e=>{state.fq=e.target.value;state.fshow=100;const pos=e.target.selectionStart;vFlip();const n=$("#fq");n.focus();try{n.setSelectionRange(pos,pos)}catch(_){}}}
 $("#fsort").onchange=e=>{state.fsort=e.target.value;state.fshow=100;vFlip()};$("#fbud").onchange=e=>{state.fbud=e.target.value;state.fshow=100;vFlip()};$("#fnow").onchange=e=>{state.fnow=e.target.checked;state.fshow=100;vFlip()}}
function frow(c){const m=c.m;
 return `<div class="flr${c.now?" now":""}" role="row" data-flip="${c.id}" tabindex="0">
 <span class="frk">${c.rank}</span>
 <span class="fit">${ficon(m)}<span class="fnm"><span class="fnl"><b style="color:${QCOL[m.q]||"#fff"}">${esc(m.n)}</b><button class="fcp" data-way="${esc(m.n)}" title="Copy item name to paste in the auction house search" aria-label="Copy ${esc(m.n)}">${CPI}</button></span><small>${esc(m.cat==="Gear"&&m.slot?m.slot:m.cat)}${m.prof?" · "+esc(m.prof.replace(/ \d+$/,"")):""}${c.now?' · <em class="bnow">Buy now: '+coin(c.L)+"</em>":""}</small></span></span>
 <span data-l="Buy at">${cn(c.bMax)}<small>great ${cn(c.bGreat)}</small></span>
 <span data-l="Sell at">${cn(c.sLo,1)}<small>to ${cn(c.sHi,1)}</small></span>
 <span data-l="Profit each" class="fpr">${cn(c.profit)}<small>up to ${cn(c.net-c.bGreat)}</small></span>
 <span data-l="Turnover">${Math.round(c.real).toLocaleString()}/day<small>one every ${fdur(c.every/60)}</small></span>
 <span data-l="Sells in a day"><span class="pbar" style="--p:${Math.round(c.p*100)}%"><i></i></span>${Math.round(c.p*100)}%</span>
 <span data-l="Risk"><span class="rk ${c.risk.toLowerCase()}">${c.risk}</span></span></div>`}
function openFlip(id){const key=fkey(),r=(FL.h[key]||[]).find(x=>x[0]==id);if(!r)return;const c=fcalc(r,key),m=c.m,rank=FL.h[key].indexOf(r)+1;
 let lb=$("#flipbox");if(!lb){lb=document.createElement("div");lb.id="flipbox";lb.setAttribute("role","dialog");lb.setAttribute("aria-modal","true");document.body.appendChild(lb);lb.addEventListener("click",e=>{if(e.target===lb||e.target.closest(".mbx-close"))lb.hidden=true})}
 const durH=c.q/Math.max(c.real,.01)*24,len=durH<1.5?"short":durH<10?"medium":"long",wh=`https://www.wowhead.com/forever/item=${id}`;
 const spark=(()=>{const v=c.hv;if(v.length<2)return `<p class="note">Our own price history for this auction house started on December 3 and fills in each day. Until there are 3 days, the fair price leans on the other auction houses.</p>`;
  const W=280,Hh=60,lo=Math.min(...v),hi=Math.max(...v),sx=i=>i/(v.length-1)*W,sy=x=>Hh-4-(hi>lo?(x-lo)/(hi-lo)*(Hh-8):Hh/2);
  return `<svg class="spark" viewBox="0 0 ${W} ${Hh}" width="100%" height="${Hh}" role="img" aria-label="Daily market price, last ${v.length} days"><polyline fill="none" stroke="#d4a73a" stroke-width="2" points="${v.map((x,i)=>sx(i)+","+sy(x)).join(" ")}"/></svg><p class="note">Daily market price on this auction house, last ${v.length} days: low ${fgt(lo)}, high ${fgt(hi)}.</p>`})();
 lb.innerHTML=`<div class="mbx flx"><div class="mbx-h"><div class="flxh">${ficon(m,true)}<div><b style="color:${QCOL[m.q]||"#fff"}">${esc(m.n)}</b><span>#${rank} on ${esc(hname(key))} · ${esc(m.cat==="Gear"&&m.slot?m.slot:m.cat)}${m.bind?" · "+m.bind:""}${m.stk>1?" · stacks to "+m.stk:""}</span></div></div><button class="mbx-close" aria-label="Close">✕</button></div>
 <div class="flxbtns"><button class="way" data-way="${esc(m.n)}"><code>${esc(m.n)}</code><span class="cp">${CPI}Copy name</span></button><a class="btn2" href="${wh}" target="_blank" rel="noopener">Wowhead ↗</a></div>
 <div class="flplan">
  <div class="${c.now?"go":""}"><span>Buy at or under</span><b>${cn(c.bMax)}</b><small>great deal under ${cn(c.bGreat)}${c.now?`<br><em class="bnow">Lowest listing now: ${coin(c.L)}. Buy it.</em>`:`<br>Lowest listing now: ${coin(c.L)}`}</small></div>
  <div><span>Sell at</span><b>${cn(c.sLo,1)} – ${cn(c.sHi,1)}</b><small>fair price ${cn(c.F)}${c.hasH?" (your auction house, daily median)":" (blend of this auction house and the region)"}</small></div>
  <div><span>Profit each</span><b>${cn(c.profit)}</b><small>at the max buy price · up to ${cn(c.net-c.bGreat)} at a great price</small></div>
 </div>
 <div class="flgrid">
  <div><h4>Turnover</h4><ul class="list">
   <li>About <b>${Math.round(c.real).toLocaleString()}</b> sell a day here, one every <b>${fdur(c.every/60)}</b>.</li>
   <li><b>${c.U.toLocaleString()}</b> listed, which is <b>${fdur(c.days*24)}</b> of sales.</li>
   <li>Post <b>${c.q}</b> at a time${m.stk>1?` (stacks to ${m.stk})`:""}. One post sells in about <b>${fdur(durH)}</b> if it is the cheapest, so use the <b>${len}</b> auction length.</li>
   <li>Chance that post sells within a day: <b>${Math.round(c.p*100)}%</b>. Chance it doesn't: <b>${100-Math.round(c.p*100)}%</b>.</li></ul></div>
  <div><h4>Costs</h4><ul class="list">
   <li>Auction house cut: <b>${c.bw?"15%":"5%"}</b> of the sale, ${coin(c.sLo*c.cut)} at the low sell price.</li>
   <li>Vendor price: ${coin(c.m.v)}. Deposit per unit: about ${coin(c.m.v*.05)} short, ${coin(c.m.v*.2)} medium, ${coin(c.m.v*.6)} long${c.bw?" (Blackwater's rate is higher)":""}. You get it back when it sells.</li>
   <li>Risk: <span class="rk ${c.risk.toLowerCase()}">${c.risk}</span>${c.vol>0?` · price spread ${Math.round(c.vol*100)}% ${c.hasH?"over the last days":"between this auction house and the region"}`:""}.</li></ul></div>
  <div><h4>Price picture</h4><ul class="list">
   <li>Market price here: <b>${coin(c.M)}</b> · lowest: ${coin(c.L)}</li>
   <li>Median of the other auction houses in ${state.reg==="eu"?"Europe":"the Americas"}: ${coin(c.Med)} (${c.M<c.Med?Math.round((1-c.M/c.Med)*100)+"% cheaper here":Math.round((c.M/c.Med-1)*100)+"% dearer here"})</li>
   ${c.arb?`<li>Sells at ${esc(c.arb.to)} for ${coin(c.arb.aM)}, ${c.arb.aS.toFixed(0)} a day.</li>`:""}</ul>${spark}</div>
 </div>
 <h4>What to know</h4><ul class="list fnotes">${fnotes(c).map(t=>`<li>${esc(t)}</li>`).join("")}</ul>
 <p class="note">Estimates from Blizzard's auction house feed, read ${FL.at?ago(FL.at[state.reg]):""}. Prices move hourly, so check the auction house before you buy.</p></div>`;
 lb.hidden=false;lb.querySelector(".mbx-close").focus()}
/* Consumable prices for every auction house come from the same feed. */
function fcons(id){if(!FL||!FL.c)return null;flHouse(hk());const c=FL.c[hk()];const r=c&&c[String(id)];return r?{p:r[0]/1e4,low:r[1]/1e4,sold:r[2],n:r[3]}:null}
/* One price rule for every tab (Consumables, Enchants, Profession Leveling, Prices, Spending guide): this house's market price
   from the hourly Blizzard feed; when a vendor sells the item for less, the vendor price; when nothing is listed on this house
   this hour, the vendor price, else the middle price on the region's other houses (fl/<house>.json "r"), labelled as such. */
function livePrice(id,vend){if(!FL||!FL.c)return null;const k=hk();flHouse(k);const c=FL.c[k],r=c&&c[String(id)],v=vend>0?vend/1e4:null;
 if(r&&r[0]){const p=r[0]/1e4;if(v!=null&&v<p)return{p:v,kind:"vendor",src:"Vendor price, cheaper than the "+coin(p)+" auction house price"};return{p,low:r[1]/1e4,sold:r[2],n:r[3],kind:"live",src:"Market price on "+hname(k)+", read "+flAgo()}}
 if(v!=null)return{p:v,kind:"vendor",src:"Vendor price (none on the auction house this hour)"};
 const g=FL.r&&FL.r[k]&&FL.r[k][String(id)];if(g)return{p:g/1e4,kind:"region",src:"None listed on "+hname(k)+" this hour: middle price on the other "+k.split("-").pop().toUpperCase()+" auction houses"};
 return null}
const ptag=r=>r&&r.kind==="region"?'<small class="ptag" title="None listed on your auction house this hour">region</small>':r&&r.kind==="vendor"?'<small class="ptag v">vendor</small>':"";
