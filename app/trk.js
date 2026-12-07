/* ---------- Tracked items (prices tab), Dec 7 overhaul ----------
   Hero with live stats, market signals board (buy / sell / selling out), market map (treemap by gold traded a day),
   your watchlist with buy/sell targets (browser only), then every tracked item as rich rows with category chips and sorting.
   Top level only defines things: it runs inside app.js's block. */
const TKSORT=[["gold","Gold traded a day"],["deal","Furthest below usual"],["over","Furthest above usual"],["up","Biggest risers this week"],["down","Biggest drops this week"],["hot","Selling out fastest"],["price","Highest price"],["name","Name, A to Z"]];
const TKCATN={"Raid consumable":"Raid consumables","Cooldown craft":"Cooldown crafts","Crafting reagent":"Crafting reagents","Herb":"Herbs","Enchanting":"Enchanting","Elemental":"Elementals","Forever material":"Forever materials","Farm drop":"Farm drops","Crafted":"Crafted goods","Gem":"Gems","BoE gear":"BoE gear","Ammo":"Ammo","Recipe":"Recipes"};
const tkCatN=c=>TKCATN[c]||c;
let tkTgt=null;
const tkT=()=>{if(!tkTgt)tkTgt=store.get("tgt",{});return tkTgt};
const tkMy=()=>tkT()[mkey()]||{};
const tkMed=a=>{const s=a.slice().sort((x,y)=>x-y),m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2};
const tkShort=(n,k)=>n.length>k?n.slice(0,k-1)+"…":n;
const tkSup=r=>r&&r.kind==="live"&&r.sold?r.n/r.sold:null;
const tkSupTxt=d=>d==null?"–":d<0.1?"under 0.1 days":(d<10?d.toFixed(1):Math.round(d))+(d>=0.95&&d<1.05?" day":" days");

// "Usual" price: the median of this auction house's daily market price (3+ days), else the regional hourly price over 7 days.
// cur and the median always come from the same series, so a house that runs above the region doesn't read as a spike.
function tkUsual(t){let v=hser(t),src="house";
 if(v.length<3){const s=series(t)[state.reg]||[];const last=s.length?s[s.length-1][0]:0;v=s.filter(p=>p[0]>=last-7*1440);src="region"}
 const y=v.map(p=>p[1]).filter(x=>x>0);if(y.length<3)return null;
 const med=tkMed(y),cur=y[y.length-1];if(!med)return null;
 return{med,cur,lo:Math.min(...y),hi:Math.max(...y),d:(cur-med)/med*100,src,days:src==="house"?y.length:7}}
function tkState(d){if(d==null)return{k:"none",t:"Not enough history"};if(d>=25)return{k:"spike",t:"Spiking"};if(d>=8)return{k:"over",t:"Above usual"};if(d<=-25)return{k:"crash",t:"Crashed"};if(d<=-8)return{k:"under",t:"Below usual"};return{k:"norm",t:"Normal"}}
function tkRows(){return TRACK.map(t=>{const r=price(t),u=tkUsual(t),lv=r.kind==="live";
 return{t,r,u,lv,gold:lv&&r.sold?r.p*r.sold:0,wk:chg(t,7),sup:tkSup(r),st:tkState(u&&u.d)}})}

function tkRange(x,big){const u=x.u;if(!u||u.hi<=u.lo)return `<span class="tk-rng none" title="Not enough history yet">${big?"<small>Range builds as days pass</small>":""}</span>`;
 const pos=v=>Math.max(0,Math.min(100,(v-u.lo)/(u.hi-u.lo)*100)).toFixed(1);
 const lab=u.src==="house"?`${u.days}-day range on this auction house`:"7-day range, regional";
 return `<span class="tk-rng${big?" big":""}" title="${lab}: ${gtxt(u.lo)} to ${gtxt(u.hi)}, usual ${gtxt(u.med)}"><span class="tk-rt"><i class="tk-rm" style="left:${pos(u.med)}%"></i><i class="tk-rc ${x.st.k}" style="left:${pos(u.cur)}%"></i></span>${big?`<span class="tk-rl"><small>${gtxt(u.lo)}</small><small>usual ${gtxt(u.med)}</small><small>${gtxt(u.hi)}</small></span>`:""}</span>`}
const tkPill=x=>`<span class="tk-st ${x.st.k}">${x.st.t}${x.u?` <b>${x.u.d>0?"+":""}${Math.round(x.u.d)}%</b>`:""}</span>`;

function tkHero(R){const k=hk(),live=R.filter(x=>x.lv),traded=live.reduce((s,x)=>s+x.gold,0);
 const under=R.filter(x=>x.u&&x.u.d<=-8),over=R.filter(x=>x.u&&x.u.d>=8);
 const my=tkMy(),hits=stars.filter(n=>{const x=R.find(y=>y.t.n===n),g=my[n];return x&&g&&x.r.p!=null&&((g.b!=null&&x.r.p<=g.b)||(g.s!=null&&x.r.p>=g.s))}).length;
 const tile=(cls,ico,lab,val,sub,attr)=>`<${attr?"button type=\"button\"":"div"} class="t-stat ${cls}"${attr||""}>${ico}<span class="t-stx"><small>${lab}</small><b>${val}</b><em>${sub}</em></span></${attr?"button":"div"}>`;
 return `<section class="t-hero tk-hero">
 <div class="t-hl"><span class="g-kick">Tracked items · ${esc(hname(k))}</span>
  <h2>${TRACK.length} items that sell every day</h2>
  <p>Live prices for the herbs, bars, cloth, flasks and reagents players buy daily, with what's cheap, what's expensive and what's about to sell out on your auction house. Star the ones you trade and set a buy and sell price.</p>
  <div class="t-cta"><button type="button" class="rbtn" data-tkjump="tkList">Browse all ${TRACK.length}</button><button type="button" class="g-go" data-tkjump="tkWatch">${slot("watch","sm")}Your watchlist${stars.length?" ("+stars.length+")":""}</button></div></div>
 <div class="t-stats">
  ${tile("tk-s-buy",`<span class="tk-ico buy">${slot("down","lg")}</span>`,"Below usual price",String(under.length),under.length?"cheaper than usual: buy":"nothing on sale now",` data-tksort="deal"`)}
  ${tile("tk-s-sell",`<span class="tk-ico sell">${slot("up","lg")}</span>`,"Above usual price",String(over.length),over.length?"pricier than usual: sell":"no spikes now",` data-tksort="over"`)}
  ${tile("tk-s-gold",slot("coins","lg"),"Traded a day",live.length?Math.round(traded).toLocaleString()+"g":"…",`across ${live.length} items with a live price`)}
  ${tile("tk-s-time",slot("watch","lg"),hits?"Your targets hit":"Last price read",hits?String(hits):FL&&FL.made?esc(flAgo()):"loading",hits?"on your watchlist right now":"new prices about every 2 hours",hits?` data-tkjump="tkWatch"`:"")}
 </div></section>`}

function tkBoard(R){const li=(x,right)=>`<li class="click" data-item="${esc(x.t.n)}" tabindex="0">${islot(x.t.n,"sm")}<span class="t-mn"><b>${esc(x.t.n)}</b><small>${esc(tkCatN(x.t.cat))}${x.lv?" · "+Math.round(x.r.sold).toLocaleString()+" sold a day":""}</small></span>${right}</li>`;
 const hd=(dot,t,s)=>`<div class="t-ch"><span class="t-dot ${dot}"></span><div><h4>${t}</h4><small>${s}</small></div></div>`;
 const buy=R.filter(x=>x.u&&x.u.d<=-5).sort((a,b)=>a.u.d-b.u.d).slice(0,5),sell=R.filter(x=>x.u&&x.u.d>=5).sort((a,b)=>b.u.d-a.u.d).slice(0,5);
 const hot=R.filter(x=>x.sup!=null&&x.r.sold>=20).sort((a,b)=>a.sup-b.sup).slice(0,5);
 const mv=(x,cls)=>`<span class="t-mv"><b>${coin(x.r.p)}</b><small class="${cls}">${x.u.d>0?"+":""}${x.u.d.toFixed(1)}% vs usual</small></span>`;
 const none=s=>`<p class="g-gn">${s}</p>`;
 return `<section class="card t-board tk-board"><div class="g-gh">${gimg("today","lg")}<div><span class="g-kick">Market signals · tap an item for its chart</span><h3>What to do right now</h3></div></div>
 <div class="t-cols">
  <div class="t-col">${hd("up","Buy: below usual","Cheaper than their usual price here")}${buy.length?`<ul class="t-ml">${buy.map(x=>li(x,mv(x,"up"))).join("")}</ul>`:none("Nothing tracked is on sale right now. Prices are close to normal.")}</div>
  <div class="t-col">${hd("down","Sell: above usual","Pricier than usual, so list what you have")}${sell.length?`<ul class="t-ml">${sell.map(x=>li(x,mv(x,"down"))).join("")}</ul>`:none("No tracked item is above its usual price right now.")}</div>
  <div class="t-col">${hd("gold","Selling out","Today's listings last the shortest time")}${hot.length?`<ul class="t-ml">${hot.map(x=>li(x,`<span class="t-mv"><b>${tkSupTxt(x.sup)}</b><small>${x.r.n.toLocaleString()} listed</small></span>`)).join("")}</ul>`:none("Live sales are still loading for this auction house.")}</div>
 </div>
 <p class="g-fn t-fn">Usual price is the middle of this auction house's daily market prices for the past few days (or the regional price over 7 days where the house is new). Selling out divides what's listed by what sells a day; under half a day means buyers are waiting for stock.</p></section>`}

// Market map: a treemap of the 36 items that move the most gold a day, coloured by how far each sits from its usual price.
function tkSplit(items,x,y,w,h,out){if(!items.length)return;if(items.length===1){out.push({x,y,w,h,it:items[0]});return}
 const tot=items.reduce((s,i)=>s+i.v,0);let acc=0,k=0;while(k<items.length-1&&acc+items[k].v<=tot/2){acc+=items[k].v;k++}if(k===0){acc=items[0].v;k=1}
 const f=acc/tot,a=items.slice(0,k),b=items.slice(k);
 if(w>=h*1.25){tkSplit(a,x,y,w*f,h,out);tkSplit(b,x+w*f,y,w*(1-f),h,out)}else{tkSplit(a,x,y,w,h*f,out);tkSplit(b,x,y+h*f,w,h*(1-f),out)}}
function tkMap(R){const L=R.filter(x=>x.gold>0).sort((a,b)=>b.gold-a.gold).slice(0,window.innerWidth<640?14:36);if(L.length<4)return"";
 const tot=L.reduce((s,x)=>s+x.gold,0);const out=[];const vw=window.innerWidth,asp=vw<640?(vw-40)/420:vw<860?(vw-60)/360:Math.min(1100,vw-80)/Math.min(440,Math.max(300,vw*.34));tkSplit(L.map(x=>({v:Math.max(x.gold,tot*.004),x})),0,0,100*asp,100,out);out.forEach(o=>{o.x/=asp;o.w/=asp});
 const col=x=>{const d=x.u?Math.max(-30,Math.min(30,x.u.d)):0,a=(0.18+Math.abs(d)/30*.62).toFixed(2);return d>2?`rgba(34,160,90,${a})`:d<-2?`rgba(200,64,64,${a})`:"rgba(60,68,92,.55)"};
 return `<section class="card tk-mapc"><div class="g-gh">${slot("coins","lg")}<div><span class="g-kick">Market map · bigger tile, more gold a day</span><h3>Where the gold moves</h3></div>
 <span class="tk-leg"><i class="dn"></i>Below usual<i class="nm"></i>Normal<i class="upx"></i>Above usual</span></div>
 <div class="tk-map" role="list">${out.map(o=>{const x=o.it.x,lab=true,big=false;
  return `<button type="button" role="listitem" class="tk-tile${lab?"":" sm"}${big?" big":""}" data-item="${esc(x.t.n)}" style="left:${o.x.toFixed(3)}%;top:${o.y.toFixed(3)}%;width:${o.w.toFixed(3)}%;height:${o.h.toFixed(3)}%;background:${col(x)}" title="${esc(x.t.n)}: about ${Math.round(x.gold).toLocaleString()}g traded a day${x.u?", "+(x.u.d>0?"+":"")+x.u.d.toFixed(1)+"% vs usual":""}">${lab?`<span class="tk-tn">${esc(x.t.n)}</span><span class="tk-tv">${Math.round(x.gold).toLocaleString()}g a day${x.u?` · <b>${x.u.d>0?"+":""}${Math.round(x.u.d)}%</b>`:""}</span>`:""}</button>`}).join("")}</div>
 <p class="g-fn">Each tile is one tracked item, sized by the gold it trades a day here (sales a day times market price). The ${L.length} biggest are shown. Tap one for its price chart.</p></section>`}

function tkWatch(R){const my=tkMy();
 if(!stars.length){const pre=[["Raid flasks",["Flask of the Titans","Flask of Supreme Power","Flask of Distilled Wisdom"]],["Daily cooldowns",["Arcanite Bar","Mooncloth","Cured Rugged Hide"]],["Level 60 basics",["Runecloth","Thorium Bar","Rugged Leather"]]].map(([l,a])=>[l,a.filter(n=>TBY[n])]).filter(p=>p[1].length);
  return `<section class="card tk-wl tk-empty" id="tkWatch"><div class="g-gh">${slot("watch","lg")}<div><span class="g-kick">Your watchlist</span><h3>Watch the items you trade</h3></div></div>
  <p class="tk-p">Tap the ★ on any item below and it lands here with its price range, a buy or sell signal, and your own target prices. When the live price crosses a target, the card lights up. It all stays in this browser.</p>
  <div class="tk-pre"><span>Quick start:</span>${pre.map(([l,a])=>`<button type="button" class="g-go sm" data-tkadd="${esc(a.join("|"))}">+ ${esc(l)}</button>`).join("")}</div></section>`}
 const cards=stars.map(n=>{const x=R.find(y=>y.t.n===n);if(!x)return `<article class="tk-wc"><div class="tk-wh">${islot(n,"sm")}<b>${esc(n)}</b><button class="star" data-star="${esc(n)}" aria-pressed="true" aria-label="Remove ${esc(n)} from your watchlist">★</button></div><p class="g-gn">Not on the tracked list any more.</p></article>`;
  const g=my[n]||{},p=x.r.p,hb=g.b!=null&&p!=null&&p<=g.b,hs=g.s!=null&&p!=null&&p>=g.s;
  const sig=hb?{c:"buy",t:"At your buy price"}:hs?{c:"sell",t:"At your sell price"}:x.u&&x.u.d<=-8?{c:"buy",t:"Buy: below usual"}:x.u&&x.u.d>=8?{c:"sell",t:"Sell: above usual"}:x.u?{c:"hold",t:"Hold: normal price"}:{c:"hold",t:"Watching"};
  const inp=(f,l,v,ph)=>`<label class="tk-in"><small>${l}</small><input inputmode="decimal" data-tgt="${esc(n)}" data-f="${f}" value="${v!=null?esc(gtxt(v)):""}" placeholder="${ph}" aria-label="${l} for ${esc(n)}"></label>`;
  return `<article class="tk-wc${hb||hs?" hit "+sig.c:""}" data-item="${esc(n)}"><div class="tk-wh">${islot(n,"")}<span class="tk-wn"><b>${esc(n)}</b><small>${esc(tkCatN(x.t.cat))}</small></span><button class="star" data-star="${esc(n)}" aria-pressed="true" aria-label="Remove ${esc(n)} from your watchlist">★</button></div>
  <div class="tk-wp"><span class="tk-big">${coin(p)}</span><span class="pill ${sig.c}">${sig.t}</span></div>
  ${tkRange(x,true)}
  <div class="tk-wm"><span><small>Week</small>${pct(x.wk)}</span><span><small>Sold a day</small>${x.lv?Math.round(x.r.sold).toLocaleString():"–"}</span><span><small>Sells out in</small>${tkSupTxt(x.sup)}</span></div>
  <div class="tk-wt">${inp("b","Buy at or under",g.b,x.u?gtxt(x.u.lo):"e.g. 12g")}${inp("s","Sell at or over",g.s,x.u?gtxt(x.u.hi):"e.g. 15g")}</div></article>`}).join("");
 const hits=stars.filter(n=>{const x=R.find(y=>y.t.n===n),g=my[n];return x&&g&&x.r.p!=null&&((g.b!=null&&x.r.p<=g.b)||(g.s!=null&&x.r.p>=g.s))}).length;
 return `<section class="card tk-wl" id="tkWatch"><div class="g-gh">${slot("watch","lg")}<div><span class="g-kick">Your watchlist · ${stars.length} item${stars.length>1?"s":""}${hits?` · <b class="tk-hitn">${hits} target${hits>1?"s":""} hit</b>`:""}</span><h3>Your items on ${esc(hname(hk()))}</h3></div>
 <div class="tk-wa"><button type="button" class="g-go sm" data-way="${esc(stars.join("\n"))}" title="Copy every name on your watchlist, one per line">${CPI} Copy names</button>${Object.keys(my).length?`<button type="button" class="g-go sm" id="tkClear">Clear targets</button>`:""}</div></div>
 <div class="tk-wg">${cards}</div>
 <p class="g-fn">Type a buy and sell price you'd be happy with (like 12g 50s). A card lights up green when the live price drops to your buy price and blue when it reaches your sell price. Targets are saved per auction house, in this browser only.</p></section>`}

function tkList(R){const q=state.q.toLowerCase().trim(),cat=state.tkcat||"all",so=state.tksort||"gold";
 const cats=[...new Set(TRACK.map(t=>t.cat))];
 let L=R.filter(x=>(!q||x.t.n.toLowerCase().includes(q)||x.t.cat.toLowerCase().includes(q)||tkCatN(x.t.cat).toLowerCase().includes(q))&&(cat==="all"||cat==="star"?(cat!=="star"||stars.includes(x.t.n)):x.t.cat===cat));
 const K={gold:x=>x.gold,deal:x=>x.u?-x.u.d:null,over:x=>x.u?x.u.d:null,up:x=>x.wk,down:x=>x.wk==null?null:-x.wk,hot:x=>x.sup==null?null:-x.sup,price:x=>x.r.p};
 if(so==="name")L.sort((a,b)=>a.t.n.localeCompare(b.t.n));else{const f=K[so]||K.gold;L.sort((a,b)=>{const x=f(a),y=f(b);return x==null&&y==null?b.gold-a.gold:x==null?1:y==null?-1:y-x||b.gold-a.gold})}
 const row=x=>{const t=x.t,r=x.r,on=stars.includes(t.n);return `<li class="tk-row click" data-item="${esc(t.n)}" tabindex="0">
  <button class="star" data-star="${esc(t.n)}" aria-pressed="${on}" aria-label="${on?"Remove "+esc(t.n)+" from":"Add "+esc(t.n)+" to"} your watchlist" title="${on?"On your watchlist":"Add to your watchlist"}">★</button>
  <span class="tk-it">${islot(t.n,"")}<span class="tk-nm"><span class="fnl"><b>${esc(t.n)}</b><button class="fcp" data-way="${esc(t.n)}" title="Copy &quot;${esc(t.n)}&quot; to paste in the auction house search" aria-label="Copy ${esc(t.n)}">${CPI}</button></span><small class="tk-why">${esc(t.why)}</small></span></span>
  <span class="tk-c tk-pr"><small>Market price</small><b title="${esc(r.src)}">${r.p==null?'<span class="mut">none listed</span>':coin(r.p)+(x.lv?"":'<sup class="mut">*</sup>')}</b>${x.lv&&r.low!=null&&Math.abs(r.low-r.p)>1e-4?`<em>cheapest ${coin(r.low)}</em>`:""}</span>
  <span class="tk-c tk-vs"><small>Vs usual</small>${tkPill(x)}${tkRange(x)}</span>
  <span class="tk-c tk-wk"><small>This week</small><span class="tk-wkv">${spark(t)}${pct(x.wk)}</span></span>
  <span class="tk-c tk-dm"><small>Sold a day</small><b>${x.lv?Math.round(r.sold).toLocaleString():"–"}</b><em>${x.lv?r.n.toLocaleString()+" listed · "+tkSupTxt(x.sup):""}</em></span>
  <span class="tk-c tk-gd"><small>Gold a day</small><b>${x.gold?Math.round(x.gold).toLocaleString()+"g":"–"}</b></span></li>`};
 const head=`<div class="tk-lh" aria-hidden="true"><span></span><span>Item</span><span>Market price</span><span>Vs usual</span><span>This week</span><span>Sold a day</span><span>Gold a day</span></div>`;
 const grouped=so==="gold"&&cat==="all"&&!q;
 const body=!L.length?`<p class="empty">No tracked item matches "${esc(state.q)}"${cat!=="all"?" in this category":""}.</p>`:grouped?cats.map(c=>{const l=L.filter(x=>x.t.cat===c);if(!l.length)return"";const g=l.reduce((s,x)=>s+x.gold,0);
   return `<div class="tk-grp"><h3 class="tk-gh">${islot(l[0].t.n,"")}<span>${esc(tkCatN(c))}</span><small>${l.length} item${l.length>1?"s":""}${g?" · "+Math.round(g).toLocaleString()+"g traded a day":""}</small></h3>${head}<ul class="tk-ul">${l.map(row).join("")}</ul></div>`}).join("")
  :`<div class="tk-grp"><h3 class="tk-gh">${slot("flips","")}<span>${esc((TKSORT.find(s=>s[0]===so)||TKSORT[0])[1])}</span><small>${L.length} item${L.length>1?"s":""}${cat!=="all"?" · "+esc(cat==="star"?"your watchlist":tkCatN(cat)):""}</small></h3>${head}<ul class="tk-ul">${L.map(row).join("")}</ul></div>`;
 return `<section class="card tk-all" id="tkList"><div class="g-gh">${slot("watch","lg")}<div><span class="g-kick">Every tracked item · tap a row for its chart</span><h3>All ${TRACK.length} tracked items</h3></div></div>
 <div class="tk-tools"><input type="search" id="q" placeholder="Search, e.g. flask, thorium, herb" value="${esc(state.q)}" aria-label="Search tracked items">
  <label class="tk-sort"><span>Sort by</span><select id="tkSort" aria-label="Sort tracked items">${TKSORT.map(([k,l])=>`<option value="${k}"${k===so?" selected":""}>${l}</option>`).join("")}</select></label></div>
 <div class="chips tk-chips" role="group" aria-label="Category"><button type="button" data-tkcat="all" aria-pressed="${cat==="all"}">All <small>${TRACK.length}</small></button>${stars.length?`<button type="button" data-tkcat="star" aria-pressed="${cat==="star"}">★ Watchlist <small>${stars.length}</small></button>`:""}${cats.map(c=>`<button type="button" data-tkcat="${esc(c)}" aria-pressed="${cat===c}">${esc(tkCatN(c))} <small>${TRACK.filter(t=>t.cat===c).length}</small></button>`).join("")}</div>
 <div id="tkBody">${body}</div>
 <p class="g-fn">Market price, cheapest listing, sold a day and listed come from Blizzard's auction data for this auction house, read about every 2 hours. Vs usual compares today's price with the middle of the past few days; the bar shows the low to high range with the usual price as a tick. <sup>*</sup> nobody has it listed here right now, so the latest regional market price is shown.</p></section>`}

function vPrices(){const el=$("#v-prices");if(state.tksort==null)state.tksort=store.get("tksort","gold");flHouse(hk());const R=tkRows();
 el.innerHTML=`${tkHero(R)}${tkBoard(R)}${tkWatch(R)}${tkMap(R)}${tkList(R)}
 <details class="card srcs"><summary>Sources <small>1</small></summary><div class="srcl"><a href="https://foreverdb.net/auction-house" target="_blank" rel="noopener">ForeverDB.net: Blizzard's auction house feed</a></div></details>`;
 tkBind(el)}
function tkRedraw(keepY){const y=window.scrollY;vPrices();if(keepY!==false)window.scrollTo(0,y)}
function tkBind(el){
 const qi=$("#q");if(qi)qi.oninput=()=>{state.q=qi.value;const p=qi.selectionStart;tkRedraw();const n=$("#q");n.focus();n.setSelectionRange(p,p)};
 const so=$("#tkSort");if(so)so.onchange=()=>{state.tksort=so.value;store.set("tksort",so.value);tkRedraw()};
 el.querySelectorAll("[data-tkcat]").forEach(b=>b.onclick=e=>{e.stopPropagation();state.tkcat=b.dataset.tkcat;tkRedraw()});
 el.querySelectorAll("[data-tksort]").forEach(b=>b.onclick=e=>{e.stopPropagation();state.tksort=b.dataset.tksort;state.tkcat="all";state.q="";store.set("tksort",state.tksort);vPrices();const l=$("#tkList");if(l)l.scrollIntoView({behavior:"smooth",block:"start"})});
 el.querySelectorAll("[data-tkjump]").forEach(b=>b.onclick=e=>{e.stopPropagation();const l=document.getElementById(b.dataset.tkjump);if(l)l.scrollIntoView({behavior:"smooth",block:"start"})});
 el.querySelectorAll("[data-tkadd]").forEach(b=>b.onclick=e=>{e.stopPropagation();b.dataset.tkadd.split("|").forEach(n=>{if(!stars.includes(n))stars.push(n)});store.set("stars",stars);tkRedraw()});
 el.querySelectorAll("input[data-tgt]").forEach(inp=>{inp.onclick=e=>e.stopPropagation();inp.onkeydown=e=>{if(e.key==="Enter")inp.blur()};
  inp.onchange=()=>{const T=tkT(),k=mkey();T[k]=T[k]||{};const n=inp.dataset.tgt,g=T[k][n]||{};const v=parseGold(inp.value);if(v==null)delete g[inp.dataset.f];else g[inp.dataset.f]=v;
   if(g.b==null&&g.s==null)delete T[k][n];else T[k][n]=g;store.set("tgt",T);tkRedraw()}});
 const c=$("#tkClear");if(c)c.onclick=e=>{e.stopPropagation();delete tkT()[mkey()];store.set("tgt",tkT());tkRedraw()};
 requestAnimationFrame(tkFit);
 el.querySelectorAll("li[data-item],article[data-item]").forEach(li=>li.onclick=e=>{if(!e.target.closest("button,input,a,label"))openItem(li.dataset.item)});
 el.querySelectorAll(".tk-row,.t-ml li").forEach(li=>li.onkeydown=e=>{if(e.key==="Enter"&&e.target===li)openItem(li.dataset.item)})}
function tkFit(){document.querySelectorAll(".tk-tile").forEach(b=>{const w=b.offsetWidth,h=b.offsetHeight;b.classList.toggle("sm",w<74||h<38);b.classList.toggle("big",w>=190&&h>=80);b.classList.toggle("nov",h<56||w<110)})}
let tkRz=0;window.addEventListener("resize",()=>{clearTimeout(tkRz);tkRz=setTimeout(()=>{if(state.tab==="prices")tkFit()},150)});
