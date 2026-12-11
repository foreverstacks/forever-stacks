/* ---------- Profit Assistant: the cheapest (or most profitable) way to level a profession, and what to craft for gold after ----------
   Data: pa-data.json (every WoW Forever recipe with its skill-up colors, reagents and how it is learned, plus item vendor prices)
   and pa/<house>.json (auction house market price, sales a day and listings for every reagent and craft, per auction house).
   Top level only defines things; nothing runs until the tab opens. */
const PA_TABIMG="data:image/webp;base64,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"; // recipe scroll (INV_Scroll_04, in-game icon)
const PAX={d:null,h:{},load:{},err:"",fl:{}};
const PA_ORDER=["alchemy","blacksmithing","enchanting","engineering","leatherworking","tailoring","cooking","firstaid","mining"];
const PA_SHORT={mining:"Smelting",firstaid:"First Aid"};
const PA_LEARN={T:["Trainer","tr"],V:["Recipe vendor","vd"],F:["Merchant's Favor","mf"],Q:["Quest","qs"],D:["Drop","dr"]};
const PA_PAT={fast:[2,"Sell fast"],normal:[5,"Normal"],patient:[10,"Patient"]};
const PA_RANKS=[[75,"Journeyman",50,"5s"],[150,"Expert",125,"50s"],[225,"Artisan",200,"5g"]];
const paCfg=()=>{const d={prof:"alchemy",from:1,to:300,src:{V:1,F:0,Q:0,D:0},sell:"best",pat:"normal",wo:0,bart:0,chef:0};const c=Object.assign(d,store.get("pa",{}));c.src=Object.assign({V:1,F:0,Q:0,D:0},c.src||{});return c};
const paSave=c=>store.set("pa",c);

function paLoad(){if(PAX.d||PAX.load.d)return;PAX.load.d=fetch("pa-data.json").then(r=>r.json()).then(d=>{PAX.d=d;if(state.tab==="profit")vProfit()}).catch(()=>{PAX.load.d=null;PAX.err="The recipe data could not load. Check your connection and open the tab again.";if(state.tab==="profit")vProfit()})}
function paHouse(k){if(PAX.h[k])return PAX.h[k];if(!PAX.load[k])PAX.load[k]=fetch("pa/"+k+".json").then(r=>r.json()).then(d=>{PAX.h[k]=d;PAX.C=null;if(state.tab==="profit")vProfit()}).catch(()=>{PAX.h[k]={p:{},r:{},at:null,own:0};if(state.tab==="profit")vProfit()});return null}
/* Newer prices from the flips feed win when they are fresher than the profit price file. */
function paFl(k){const H=FL&&FL.v===2&&FL.h&&FL.h[k];if(!H||!H.length)return null;const c=PAX.fl[k];if(c&&c.made===FL.made)return c;const m=new Map();H.forEach(r=>m.set(r[0],[r[1],r[3],r[4]]));const C=FL.c&&FL.c[k]||{};for(const id in C){const v=C[id];m.set(+id,[v[0],v[2],v[3]])}
 return PAX.fl[k]={made:FL.made,at:FL.at&&FL.at[k.split("-").pop()],m}}
function paPrice(id){const k=hk(),H=PAX.h[k];let o=null;
 if(H&&H.p[id]){const v=H.p[id];o={g:v[0]/1e4,sold:v[1],n:v[2],src:"house",at:H.at}}
 const F=paFl(k);if(F&&F.at&&(!o||!o.at||Date.parse(F.at)>Date.parse(o.at))){const v=F.m.get(+id);if(v&&v[0])o={g:v[0]/1e4,sold:v[1],n:v[2],src:"house",at:F.at}}
 if(!o&&H&&H.r[id])o={g:H.r[id]/1e4,sold:null,n:null,src:"region",at:H.at};
 return o}
const paItem=id=>(PAX.d.items[id]||["Item "+id,-1,1,0,0]);
function paIcon(id,big){const it=paItem(id),s=big?40:30,S=PAX.d.sprite,ix=it[1];const col=QCOL[it[2]]||"#555";
 if(ix<0)return `<span class="pai${big?" big":""}" style="border-color:${col}"><i>${esc(it[0].slice(0,1))}</i></span>`;
 const x=(ix%S.cols)*s,y=Math.floor(ix/S.cols)*s;return `<span class="pai${big?" big":""}" style="border-color:${col};background-position:-${x}px -${y}px;background-size:${S.cols*s}px auto"></span>`}
const paName=id=>{const it=paItem(id);return `<b class="pan" style="color:${QCOL[it[2]]||"#fff"}">${esc(it[0])}</b>`};

/* Recipes as objects for the profession picked. */
function paRecs(pid){const P=PAX.d.profs[pid];return P.r.map(a=>({id:a[0],n:a[1],o:a[2],y:a[3],g:a[4],gr:a[5],out:a[6],q:a[6]?(a[7]+a[8])/2:0,rg:a[9],learn:a[10],info:a[11],cost:a[12]/1e4,cd:a[13],fnew:a[14],nsk:a[15]||1}))}
function paChance(r,s,wo){if(s<r.o||s>=r.gr)return 0;if(s<r.y)return 1;const p=(r.gr-s)/(r.gr-r.y);return Math.min(1,p+wo)}

/* Cost to get one unit of a reagent: vendor, auction house, or make it yourself when that is cheaper. */
function paCostFn(cfg,recs){const memo=new Map(),bart=1-.05*cfg.bart;const makers=new Map();
 recs.forEach(r=>{if(r.out&&r.cd===0&&r.o<=cfg.to&&(r.learn==="T"||cfg.src[r.learn])){if(!makers.has(r.out))makers.set(r.out,[]);makers.get(r.out).push(r)}});
 const cost=(id,depth,seen)=>{if(memo.has(id))return memo.get(id);const it=paItem(id);let best=null;
  if(it[3]>0)best={g:it[3]/1e4*bart,how:"vendor"};
  const p=paPrice(id);if(p&&(!best||p.g<best.g))best={g:p.g,how:p.src==="house"?"ah":"region",sold:p.sold};
  if(depth<3&&makers.has(id)&&!seen.has(id)){seen.add(id);for(const r of makers.get(id)){let c=0,ok=true;for(let i=0;i<r.rg.length;i+=2){const x=cost(r.rg[i],depth+1,seen);if(!x){ok=false;break}c+=x.g*r.rg[i+1]}
    if(ok&&r.q>0){c/=r.q;if(!best||c<best.g*0.97)best={g:c,how:"make",r}}}seen.delete(id)}
  memo.set(id,best);return best};
 return id=>cost(id,0,new Set())}

/* What one craft gives back: auction house sales up to what the market can absorb, the rest to a vendor. */
function paValueFn(cfg){const cut=/-blackwater-/.test(hk())?BW:CUT,days=PA_PAT[cfg.pat][0];
 return (id,q,Q)=>{if(!id||!q)return{v:0,ah:0,vend:0,unit:0,vu:0,au:0,cap:0};const it=paItem(id),vu=it[4]/1e4;const p=paPrice(id);
  const au=p&&p.g?p.g*.95*(1-cut):0;if(cfg.sell==="vendor"||au<=vu*1.02)return{v:q*vu,ah:0,vend:Q,unit:vu,vu,au,cap:0};
  const cap=p.sold==null?Math.max(2,Q*.5):p.sold*.2*days;const k=Math.min(Q,cap),share=Q>0?k/Q:1;
  return{v:q*(share*au+(1-share)*vu),ah:k,vend:Math.max(0,Q-k),unit:share*au+(1-share)*vu,vu,au,cap,p}}}

function paPlan(cfg){const recs=paRecs(cfg.prof),cost=paCostFn(cfg,recs),val=paValueFn(cfg),wo=.04*cfg.wo,chef=cfg.prof==="cooking"?.1*cfg.chef:0;
 const allow=r=>(r.learn==="T"||cfg.src[r.learn])&&r.cd===0&&r.gr>cfg.from&&r.o<cfg.to;
 const L=recs.filter(allow);let skipped=0;
 L.forEach(r=>{let m=0,ok=true;r.mats=[];for(let i=0;i<r.rg.length;i+=2){const c=cost(r.rg[i]);if(!c){ok=false;break}m+=c.g*r.rg[i+1];r.mats.push([r.rg[i],r.rg[i+1],c])}r.ok=ok;r.m=ok?m:null;if(!ok)skipped++;r.qo=r.q*(1+chef)});
 const use=L.filter(r=>r.ok);let Q=new Map(),pts=[];
 for(let it=0;it<4;it++){const V=new Map();use.forEach(r=>{const tot=Q.get(r.out)||0;V.set(r,val(r.out,r.qo,tot))});
  pts=[];let prev=null;const nQ=new Map();
  for(let s=cfg.from;s<cfg.to;s++){let best=null,bestE=Infinity,fb=null,fbE=Infinity;
   for(const r of use){const p=paChance(r,s,wo);if(!p)continue;const c=r.m-V.get(r).v,e=c/(p*r.nsk);
    if(p>=.25){if(e<bestE){bestE=e;best=r}}else if(e<fbE){fbE=e;fb=r}}
   if(!best){best=fb;bestE=fbE}
   if(prev&&best&&prev!==best){const p=paChance(prev,s,wo);if(p>=.25){const e=(prev.m-V.get(prev).v)/(p*prev.nsk);if(e<=bestE+Math.max(Math.abs(bestE)*.08,.002)){best=prev;bestE=e}}}
   if(!best){pts.push({s,r:null});prev=null;continue}
   const p=paChance(best,s,wo),n=1/(p*best.nsk);pts.push({s,r:best,n,p});prev=best;if(best.out)nQ.set(best.out,(nQ.get(best.out)||0)+n*best.qo)}
  Q=nQ}
 const V=new Map();use.forEach(r=>V.set(r,val(r.out,r.qo,Q.get(r.out)||0)));
 const steps=[];pts.forEach(x=>{const l=steps[steps.length-1];if(l&&l.r===x.r){l.to=x.s+1;l.n+=x.n||0;l.pmin=Math.min(l.pmin,x.p||0)}else steps.push({from:x.s,to:x.s+1,r:x.r,n:x.n||0,pmin:x.p||0})});
 const tot={mats:0,back:0,train:0,crafts:0,gaps:0},shop=new Map(),seenR=new Set(),made=new Map();
 const addMat=(id,n,c)=>{if(c&&c.how==="make"&&c.r){made.set(id,(made.get(id)||0)+n);for(let i=0;i<c.r.rg.length;i+=2){const cc=cost(c.r.rg[i]);addMat(c.r.rg[i],n/c.r.q*c.r.rg[i+1],cc)}return}
  const o=shop.get(id)||{n:0,c};o.n+=n;shop.set(id,o)};
 steps.forEach(st=>{if(!st.r){tot.gaps+=st.to-st.from;return}const r=st.r,n=Math.ceil(st.n-1e-9);st.crafts=n;st.mc=r.m*n;
  const out=r.out?n*r.qo:0,vv=V.get(r),q=Q.get(r.out)||0,share=q>0?out/q:0;st.out=out;st.back=r.out?n*vv.v:0;st.ah=Math.round(vv.ah*share);st.vend=Math.max(0,Math.round(out)-st.ah);st.vv=vv;
  st.net=st.mc-st.back;tot.mats+=st.mc;tot.back+=st.back;tot.crafts+=n;if(!seenR.has(r.id)){seenR.add(r.id);if(r.learn==="T")tot.train+=r.cost}
  r.mats.forEach(([id,k,c])=>addMat(id,k*n,c))});
 const ranks=PA_RANKS.filter(([cap])=>cfg.from<cap&&cfg.to>cap);tot.net=tot.mats-tot.back+tot.train;
 return{steps,tot,shop,made,ranks,skipped,Q}}

/* Best crafts once you reach a skill: profit per craft at this auction house and how much the market takes a day. */
function paBest(cfg,skill){const recs=paRecs(cfg.prof),cost=paCostFn(Object.assign({},cfg,{to:skill}),recs),cut=/-blackwater-/.test(hk())?BW:CUT,chef=cfg.prof==="cooking"?.1*cfg.chef:0;const o=[];
 recs.forEach(r=>{if(!r.out||r.o>skill)return;const p=paPrice(r.out);if(!p||p.src!=="house"||!p.sold||p.sold<1)return;let m=0;for(let i=0;i<r.rg.length;i+=2){const c=cost(r.rg[i]);if(!c)return;m+=c.g*r.rg[i+1]}
  const q=r.q*(1+chef),sale=p.g*(1-cut)*q,profit=sale-m;if(profit<=0.005)return;const cdu=!r.cd&&r.fnew&&/^Transmute/.test(r.n);const cd=cdu?24:r.cd;const perDay=cd?Math.min(24/cd,p.sold*.1/Math.max(q,1)):Math.min(20,p.sold*.1/Math.max(q,1));
  o.push({r,cdu,m,sale,profit,margin:m>0?profit/m*100:999,sold:p.sold,n:p.n,gday:profit*perDay,p})});
 return o.sort((a,b)=>b.gday-a.gday)}

function paBestHtml(cfg,best,k){const lbl=r=>{const L=PA_LEARN[r.learn];return `<span class="pa-lrn ${L[1]}" title="${esc(r.info||L[0])}">${L[0]}${r.learn==="T"&&r.cost?" · "+coin(r.cost):""}</span>`};
return `<section class="card pa-best" id="pa-best"><h3>${ic("deal")}Best crafts once you reach ${cfg.to} <small>on ${esc(hname(k))}</small></h3>
  <p class="pa-mut">Profit per craft after the auction house cut, with materials at today's prices. Gold a day counts up to 20 crafts a day, or a tenth of the item's daily sales when that's fewer. Cooldown crafts count one craft per cooldown.</p>
  ${best.length?`<div class="pa-tw"><table class="pa-tb"><thead><tr><th>Craft</th><th>Profit each</th><th>Margin</th><th>Sold a day</th><th>Gold a day</th><th>Recipe</th></tr></thead><tbody>${best.slice(0,30).map(b=>`<tr><td><span class="pa-it">${paIcon(b.r.out)}<span>${paName(b.r.out)}${b.r.cd?`<small class="pa-cd">${b.r.cd>=40?"2 day":b.r.cd>=20?"daily":Math.round(b.r.cd)+" h"} cooldown</small>`:b.cdu?`<small class="pa-cd">counted as once a day</small>`:""}</span></span></td><td class="num">${coin(b.profit)}</td><td class="num">${b.margin>=999?"–":Math.round(b.margin)+"%"}</td><td class="num">${paN(b.sold)}</td><td class="num"><b>${coin(b.gday)}</b></td><td>${lbl(b.r)}</td></tr>`).join("")}</tbody></table></div>`:`<p class="note">No craft at ${cfg.to} shows a profit on this auction house with today's prices.</p>`}</section>`;}
function paFarm(id){const n=paItem(id)[0];if(typeof FARMS==="undefined")return null;return FARMS.find(f=>(f.drops||[]).includes(n))||null}
function paAgo(at){if(!at)return"unknown";const m=Math.round((Date.now()-Date.parse(at))/60000);return m<1?"just now":m<60?m+" min ago":m<1440?Math.round(m/60)+" h ago":Math.round(m/1440)===1?"1 day ago":Math.round(m/1440)+" days ago"}
const paN=v=>v>=10?Math.round(v).toLocaleString():String(Math.round(v*10)/10);
const paStamp=at=>{if(!at)return"";try{return new Date(at).toLocaleString(undefined,{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"})}catch(_){return at.slice(0,16)}};

function vProfit(){const el=$("#v-profit");paLoad();const cfg=paCfg();const k=hk();
 if(PAX.err&&!PAX.d){el.innerHTML=`<div class="empty">${esc(PAX.err)}</div>`;return}
 if(!PAX.d){el.innerHTML=`<div class="chero pa-hero"><h1>WoW Forever crafting profits</h1><p class="chsub">Loading every WoW Forever recipe…</p></div>`;return}
 const H=paHouse(k);if(!PAX.d.profs[cfg.prof])cfg.prof="alchemy";
 const c=typeof curChar==="function"?curChar():null;
 const P=PAX.d.profs[cfg.prof];cfg.from=Math.max(1,Math.min(299,cfg.from|0||1));cfg.to=Math.max(cfg.from+1,Math.min(300,cfg.to|0||300));
 const tiles=PA_ORDER.map(id=>{const on=id===cfg.prof,mine=c&&[...(c.profs||[]),...(c.sec||[])].includes(id);return `<a data-nav href="${rHref("profit/"+id)}" class="ptile pa-t${on?" on":""}" data-paprof="${id}" aria-pressed="${on}">${pico(id==="firstaid"?"firstaid":id,"lg")}<span>${esc(PA_SHORT[id]||PAX.d.profs[id].n)}</span>${mine?`<i class="pa-mine" title="${esc((c.name||"Your character")+" has this profession")}">★</i>`:""}</a>`}).join("");
 const quick=[[1,75],[75,150],[150,225],[225,300],[250,300],[1,300]];
 const chip=(attr,val,on,label,title)=>`<button type="button" class="pa-c" ${attr}="${val}" aria-pressed="${on}"${title?` title="${esc(title)}"`:""}>${label}</button>`;
 const srcChips=[["V","Recipe vendors","Recipes bought for gold from vendors"],["F","Merchant's Favor","Recipes bought with Merchant's Favor; some need Friendly or Honored reputation"],["Q","Quests","Recipes from quests"],["D","Drops","Recipes that drop from mobs and bosses, often rare"]];
 const sel=(id,v,opts)=>`<select class="pa-sel" id="${id}">${opts.map(([a,b])=>`<option value="${a}"${String(a)===String(v)?" selected":""}>${b}</option>`).join("")}</select>`;
 const setup=`<section class="card pa-setup">
  <div class="pa-row"><div class="pa-lab">Profession</div><div class="ptiles pa-tiles" style="--n:9">${tiles}</div></div>
  <div class="pa-row pa-range"><div class="pa-lab">Skill range</div><div class="pa-rng">
   <label><span>From</span><input type="number" id="paFrom" min="1" max="299" value="${cfg.from}" inputmode="numeric"></label><span class="pa-arrow" aria-hidden="true">→</span>
   <label><span>To</span><input type="number" id="paTo" min="2" max="300" value="${cfg.to}" inputmode="numeric"></label>
   <div class="pa-quick" role="group" aria-label="Common ranges">${quick.map(([a,b])=>chip("data-parange",a+"-"+b,cfg.from===a&&cfg.to===b,a+"–"+b)).join("")}</div></div></div>
  <div class="pa-row"><div class="pa-lab">Recipes</div><div class="pa-chips" role="group" aria-label="Recipe sources"><span class="pa-c on lock" title="Trainer recipes are always included">Trainer</span>${srcChips.map(([kk,l,t])=>chip("data-pasrc",kk,!!cfg.src[kk],l,t)).join("")}</div></div>
  <div class="pa-row pa-opts"><div class="pa-lab">Selling</div><div class="pa-chips">${chip("data-pasell","best",cfg.sell==="best","Auction house or vendor, whichever pays")}${chip("data-pasell","vendor",cfg.sell==="vendor","Vendor everything")}
   <span class="pa-gap"></span>${Object.entries(PA_PAT).map(([kk,[d,l]])=>chip("data-papat",kk,cfg.pat===kk,l,`Sell what the auction house takes in about ${d} days, then vendor the rest`)).join("")}</div></div>
  <details class="pa-legacy"${cfg.wo||cfg.bart||cfg.chef?" open":""}><summary>Legacy profession perks</summary><div class="pa-lg">
   <label>Working Overtime ${sel("paWo",cfg.wo,[0,1,2,3,4,5].map(x=>[x,x?`Rank ${x} (+${x*4}% skill-up chance)`:"None"]))}</label>
   <label>Bartering ${sel("paBart",cfg.bart,[0,1,2].map(x=>[x,x?`Rank ${x} (vendor prices −${x*5}%)`:"None"]))}</label>
   ${cfg.prof==="cooking"?`<label>Master Chef ${sel("paChef",cfg.chef,[0,1,2,3,4,5].map(x=>[x,x?`Rank ${x} (${x*10}% chance of an extra dish)`:"None"]))}</label>`:""}</div></details>
 </section>`;
 const head=`<div class="chero pa-hero"><span class="pa-badge">${pico(cfg.prof,"xl")}</span><div><h1>${esc((PAX.d.profs[cfg.prof]||{}).n||"Crafting")} crafting profits in WoW Forever</h1><p class="chsub">Pick a profession and a skill range. The assistant prices every WoW Forever recipe on your auction house and builds the cheapest way to level, with what to sell and what to vendor, then shows the crafts that make the most gold once you get there.</p>
  <p class="pa-for">${c?`Planning for <b>${esc(c.name||"your character")}</b> · `:""}<span class="fac ${state.fac}">${esc(hname(k))}</span> auction house <span class="pa-mut">(change it at the top of the page)</span></p></div></div>`;
 if(!H){el.innerHTML=head+setup+`<div class="loading">Loading ${esc(hname(k))} prices…</div>`;return}
 const sig=JSON.stringify([cfg,k,H.at,FL&&FL.made]);let R=PAX.C&&PAX.C.sig===sig?PAX.C.R:null;if(!R){R={plan:cfg.prof==="mining"?null:paPlan(cfg),best:paBest(cfg,cfg.to)};PAX.C={sig,R}}
 const {plan,best}=R;
 if(!plan){const bh=paBestHtml(cfg,best,k);el.innerHTML=head+setup+`<section class="card pa-note">${pico("mining","lg")}<div><h3>Mining levels from mining ore nodes</h3><p class="pa-mut">So this tab doesn't plan Mining. Below are the bars worth smelting at your skill, each priced against selling the ore as it is. For where to mine at each skill, open the Profession Leveling or Farm Spots tab.</p></div></section>`+bh;return}
 const T=plan.tot;
 const fresh=H.at?`Prices: ${esc(hname(k))} auction house, read ${esc(paStamp(H.at))} (${esc(paAgo(H.at))}).`:"";
 const ownNote=H.own?"":` This auction house had no file of its own in the latest read, so prices are the ${esc(RG[state.reg])} average.`;
 const netCls=T.net>0?"cost":"gain";
 const tiles2=`<div class="pa-sum">
  <div class="pa-st ${netCls}"><span>${T.net>0?"Net cost to level":"Net profit while leveling"}</span><b>${coin(Math.abs(T.net))}</b><small>${cfg.from} → ${cfg.to} ${esc(P.n)}</small></div>
  <div class="pa-st"><span>Spend on materials</span><b>${coin(T.mats)}</b><small>at today's prices</small></div>
  <div class="pa-st"><span>Get back by selling</span><b>${coin(T.back)}</b><small>after the 5% auction house cut</small></div>
  <div class="pa-st"><span>Crafts</span><b>${Math.round(T.crafts).toLocaleString()}</b><small>${T.train>0?"trainer recipes "+coin(T.train).replace(/<[^>]+>/g,m=>m):"no recipe fees"}</small></div></div>
  <p class="pa-fresh">${fresh}${ownNote} Market prices are what the cheapest tenth of listings sells for. Recipe vendor prices aren't included.</p>`;
 const rankAt=s=>plan.ranks.find(x=>x[0]===s);
 const lbl=r=>{const L=PA_LEARN[r.learn];return `<span class="pa-lrn ${L[1]}" title="${esc(r.info||L[0])}">${L[0]}${r.learn==="T"&&r.cost?" · "+coin(r.cost):""}</span>`};
 const bar=(r,a,b)=>{const lo=Math.max(1,a-5),hi=Math.max(b+5,Math.min(300,r.gr+2)),w=v=>Math.max(0,Math.min(100,(v-lo)/(hi-lo)*100));
  return `<div class="pa-bar" aria-hidden="true"><i class="o" style="left:${w(r.o)}%;width:${w(r.y)-w(r.o)}%"></i><i class="y" style="left:${w(r.y)}%;width:${w(r.g)-w(r.y)}%"></i><i class="g" style="left:${w(r.g)}%;width:${w(r.gr)-w(r.g)}%"></i><b style="left:${w(a)}%;width:${Math.max(1.5,w(b)-w(a))}%"></b></div>`};
 const stepHtml=(st,i)=>{let pre="";for(const rk of plan.ranks)if(st.from<rk[0]&&st.to>=rk[0]&&!st._rk){st._rk=1}
  if(!st.r)return `<li class="pa-step gap"><div class="pa-sk"><b>${st.from}</b><span>${st.to}</span></div><div class="card pa-sb"><h4>No priced recipe for these points</h4><p class="pa-mut">None of the recipes you allow here has every material priced on this auction house. Turn on more recipe sources above, or check the Professions tab for this stretch.</p></div></li>`;
  const r=st.r,vv=st.vv,col=st.from<r.y?"o":st.from<r.g?"y":"g";
  const sellTxt=!r.out?`<span class="pa-mut">${cfg.prof==="enchanting"?"Enchants go on gear, so nothing comes back to sell.":"Nothing to sell."}</span>`:
   st.ah>0?`<span class="pa-sell ah">Sell ${st.ah} on the AH at about ${coin(vv.au)}${vv.p&&vv.p.sold!=null?` <small>(${paN(vv.p.sold)} sell a day)</small>`:""}</span>${st.vend>0?`<span class="pa-sell vd">Vendor ${st.vend} at ${coin(vv.vu)}</span>`:""}`:
   `<span class="pa-sell vd">Vendor all ${Math.round(st.out)} at ${coin(vv.vu)} each</span>${vv.au>0&&cfg.sell!=="vendor"?`<small class="pa-mut"> the AH pays less after the cut</small>`:""}`;
  const mats=r.mats.map(([id,n,cc])=>`<span class="pa-m" title="${esc(paItem(id)[0])}">${paIcon(id)}<span><b>${Math.ceil(n*st.crafts).toLocaleString()}×</b> ${esc(paItem(id)[0])}<small>${coin(cc.g)} ${cc.how==="vendor"?"vendor":cc.how==="make"?"make it":cc.how==="region"?"region":"AH"}</small></span></span>`).join("");
  return `<li class="pa-step" id="pas-${i}"><div class="pa-sk"><b>${st.from}</b><span>${st.to}</span></div>
  <div class="card pa-sb"><div class="pa-sh">${r.out?paIcon(r.out,true):pico(cfg.prof,"lg")}<div class="pa-shm"><h4>${esc(r.n)}</h4><div class="pa-tags"><span class="pa-cnt">Craft about ${st.crafts.toLocaleString()}</span>${r.q>1?`<span>Makes ${r.q%1?r.q.toFixed(1):r.q} each</span>`:""}${lbl(r)}<span class="pa-col ${col}">${col==="o"?"Orange":col==="y"?"Yellow":"Green"} at ${st.from}</span>${r.fnew?`<span class="pa-new">New in Forever</span>`:""}</div></div>
   <div class="pa-net ${st.net>0?"cost":"gain"}"><span>${st.net>0?"Costs":"Profit"}</span><b>${coin(Math.abs(st.net))}</b></div></div>
   ${bar(r,st.from,st.to)}
   <div class="pa-mats">${mats}</div>
   <div class="pa-foot"><div class="pa-ff"><span>Materials</span>${coin(st.mc)}</div><div class="pa-ff"><span>Back from sales</span>${coin(st.back)}</div><div class="pa-sells">${sellTxt}</div></div>
   ${r.learn!=="T"&&r.info?`<p class="pa-where"><b>${esc(PA_LEARN[r.learn][0])}:</b> ${esc(r.info)}</p>`:""}</div></li>`};
 let stepsHtml="";plan.steps.forEach((st,i)=>{for(const rk of plan.ranks){if(!rk.done&&st.to>rk[2]&&st.from<rk[0]&&(st.to>=rk[0]||st.from>=rk[2])){}}stepsHtml+=stepHtml(st,i)});
 const rkHtml=plan.ranks.length?`<div class="pa-rk">${pico(cfg.prof,"sm")}<span>${plan.ranks.map(([cap,n,at,cost])=>`<b>Train ${n}</b> at ${at} skill (${["cooking","firstaid","mining"].includes(cfg.prof)?"see the Professions tab":"about "+cost}) before you pass ${cap}`).join(" · ")}.</span></div>`:"";
 const shop=[...plan.shop.entries()].map(([id,o])=>({id,n:Math.ceil(o.n),c:o.c})).sort((a,b)=>b.n*(b.c?b.c.g:0)-a.n*(a.c?a.c.g:0));
 const shopTxt=shop.map(x=>`${paItem(x.id)[0]} x${x.n}`).join("\n");
 const shopHtml=`<section class="card pa-shop"><div class="pa-shh"><h3>${ic("scroll2")}Shopping list <small>${shop.length} materials</small></h3><button type="button" class="pa-copy" data-way="${esc(shopTxt)}" title="Copy the list to paste in a note or addon">${CPI}Copy list</button></div>
  <div class="pa-tw"><table class="pa-tb"><thead><tr><th>Material</th><th>Need</th><th>Each</th><th>Total</th><th>Buy or farm</th></tr></thead><tbody>${shop.map(x=>{const p=paPrice(x.id),f=x.c&&x.c.how!=="vendor"?paFarm(x.id):null;const supply=p&&p.sold!=null?`${paN(p.sold)} sell a day here`:"";
   return `<tr><td><span class="pa-it">${paIcon(x.id)}${paName(x.id)}</span></td><td class="num">${x.n.toLocaleString()}</td><td class="num">${x.c?coin(x.c.g):"–"}</td><td class="num">${x.c?coin(x.c.g*x.n):"–"}</td>
   <td class="pa-bf">${x.c&&x.c.how==="vendor"?`<span class="pa-lrn vd">Vendor</span>`:`<span class="pa-lrn tr">Auction house</span>${supply?`<small>${supply}</small>`:""}`}${f?`<button type="button" class="pa-farm" data-goto="${esc(f.id)}" title="Open this farm in Farm Spots">Farm it: ${esc(f.n)}</button>`:""}</td></tr>`}).join("")}</tbody></table></div>
  ${plan.made.size?`<p class="pa-mut pa-madeh">Make these yourself along the way, because it's cheaper than buying them: ${[...plan.made.entries()].map(([id,n])=>`${Math.ceil(n)} ${esc(paItem(id)[0])}`).join(", ")}. Their materials are in the list above.</p>`:""}</section>`;
 const bestHtml=paBestHtml(cfg,best,k);
 const how=`<details class="card pa-how"><summary>How the plan is worked out</summary><ul class="list">
  <li>Every skill point is planned on its own: for each point the assistant takes the recipe with the lowest expected cost for that point, which is the material cost minus what the craft sells for, divided by the chance it gives a point. It sticks with the recipe you're already making when another one is only a little cheaper.</li>
  <li>Skill-up chances follow the recipe colors: orange always gives a point, yellow and green give a point with a chance that falls as the recipe nears grey. Working Overtime adds its bonus to that chance. Recipes that would give a point less than a quarter of the time are only used when nothing else is left.</li>
  <li>Materials cost the vendor price for vendor goods, otherwise the auction house market price. When you can craft a material yourself for less, the plan makes it, and its materials go on the shopping list.</li>
  <li>Selling assumes you can take about a fifth of an item's daily sales over the time you pick in Selling; anything past that goes to a vendor. Sales are priced 5% under the market price, since you'll usually undercut, and after the 5% auction house cut. Crafts go to the auction house only when that pays more than a vendor.</li>
  <li>Recipe colors, reagents and vendor prices are WoW Forever's own, including the recipes added in Forever. Trainer fees are counted; recipes from vendors, Merchant's Favor and drops cost extra and aren't counted.</li>
  ${plan.skipped?`<li>${plan.skipped} recipe${plan.skipped>1?"s were":" was"} left out because a material has no recent sales on this auction house.</li>`:""}</ul></details>`;
 el.innerHTML=head+setup+tiles2+(T.gaps&&T.gaps===cfg.to-cfg.from?`<p class="note">No recipe you allow levels ${esc(P.n)} from ${cfg.from} to ${cfg.to}. Turn on more recipe sources above.</p>`:"")+
  `<h3 class="sech out">${pico(cfg.prof,"sm")}Leveling plan, ${cfg.from} to ${cfg.to} <small>${plan.steps.filter(s=>s.r).length} steps</small></h3>${rkHtml}<ol class="pa-steps">${stepsHtml}</ol>`+shopHtml+bestHtml+how}

function paSet(fn){const c=paCfg();fn(c);paSave(c);PAX.C=null;const y=window.scrollY;vProfit();window.scrollTo(0,y);if(typeof syncHash==="function")syncHash()}
function paInit(){document.addEventListener("click",e=>{const t=e.target.closest("button,a[data-nav]");if(!t||!t.closest("#v-profit"))return;const d=t.dataset;
  if(d.paprof){paSet(c=>{c.prof=d.paprof;if(c.prof==="firstaid"||c.prof==="cooking"||c.prof==="mining"){}});return}
  if(d.parange){const [a,b]=d.parange.split("-").map(Number);paSet(c=>{c.from=a;c.to=b});return}
  if(d.pasrc){paSet(c=>{c.src[d.pasrc]=c.src[d.pasrc]?0:1});return}
  if(d.pasell){paSet(c=>{c.sell=d.pasell});return}
  if(d.papat){paSet(c=>{c.pat=d.papat});return}});
 document.addEventListener("change",e=>{const t=e.target;if(!t.closest||!t.closest("#v-profit"))return;
  if(t.id==="paFrom"||t.id==="paTo"){const a=+$("#paFrom").value||1,b=+$("#paTo").value||300;paSet(c=>{c.from=Math.max(1,Math.min(299,a));c.to=Math.max(c.from+1,Math.min(300,b))});return}
  if(t.id==="paWo")paSet(c=>{c.wo=+t.value});if(t.id==="paBart")paSet(c=>{c.bart=+t.value});if(t.id==="paChef")paSet(c=>{c.chef=+t.value})})}
