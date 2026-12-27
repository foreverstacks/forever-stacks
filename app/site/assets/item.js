// Item price pages and the /items/ hub: loads /ip.json (rewritten every hour) and shows prices for the player's
// own auction house. The same money(), num() and chart() also run at build time (app/mkitems.js) so pages work without JS.
(function(){
const DAY0=Date.UTC(2026,10,1);
const money=c=>{c=Math.round(c||0);if(c<=0)return"–";const g=Math.floor(c/1e4),s=Math.floor(c%1e4/100),k=c%100;return g?`${g.toLocaleString("en-US")}g${g<100&&s?" "+s+"s":""}`:s?`${s}s${k?" "+k+"c":""}`:`${k}c`};
const num=n=>n>=100?Math.round(n).toLocaleString("en-US"):n>=10?String(Math.round(n)):n>0?(+n).toFixed(1).replace(/\.0$/,""):"0";
const dlabel=d=>new Date(DAY0+d*864e5).toLocaleDateString("en-US",{month:"short",day:"numeric",timeZone:"UTC"});
// x: one price a day in copper (0 = no data), ending on day `end`. `lab` names the range ("Last 7 days").
// This is the picture in the page source; hchart.js replaces it with the hourly chart once the page loads.
function chart(x,end,lab){const pts=x?x.map((v,i)=>[i,v]).filter(p=>p[1]>0):[];
 if(pts.length<2)return`<p class="note">Not enough price history on this auction house yet.</p>`;
 const W=600,H=100,lo0=Math.min(...pts.map(p=>p[1])),hi0=Math.max(...pts.map(p=>p[1])),pad=(hi0-lo0||hi0*.1||1)*.12,lo=lo0-pad,hi=hi0+pad,sp=hi-lo,n=x.length-1||1;
 const X=i=>i/n*W,Y=v=>(1-(v-lo)/sp)*H;
 const d=pts.map((p,i)=>(i?"L":"M")+X(p[0]).toFixed(1)+" "+Y(p[1]).toFixed(1)).join("");
 const last=pts[pts.length-1],first=pts[0],ch=(last[1]-first[1])/first[1]*100;
 const day0=end-x.length+1,dl=i=>dlabel(day0+i);
 // date labels: every day for a week, otherwise about six spread along the bottom
 let days;if(x.length<=10)days=`<div class="ichd">${x.map((v,i)=>`<span>${dl(i).replace(/^[A-Z][a-z]+ /,i===0||dl(i).endsWith(" 1")?"$&":"")}</span>`).join("")}</div>`;
 else{const k=6,ix=[...new Set(Array.from({length:k},(_,j)=>Math.round(j*n/(k-1))))];
  days=`<div class="ichd abs">${ix.map((i,j)=>`<span style="left:${(i/n*100).toFixed(2)}%"${j===0?' class="a0"':j===ix.length-1?' class="a1"':""}>${dl(i)}</span>`).join("")}</div>`}
 return`<div class="ichh"><span>${lab||`Last ${x.length} days`}</span><b class="${ch>=0?"up":"dn"}">${ch>=0?"▲":"▼"} ${Math.abs(ch).toFixed(Math.abs(ch)<10?1:0)}%</b><span>High ${money(hi0)} · Low ${money(lo0)}</span></div><div class="ichbox"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" class="ich" role="img" aria-label="Daily price over ${x.length} days, from ${money(first[1])} to ${money(last[1])}">
<defs><linearGradient id="ichg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f5c542" stop-opacity=".3"/><stop offset="1" stop-color="#f5c542" stop-opacity="0"/></linearGradient></defs>
<path d="${d}L${X(last[0]).toFixed(1)} ${H}L${X(first[0]).toFixed(1)} ${H}Z" fill="url(#ichg)"/><path d="${d}" fill="none" stroke="#f5c542" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg></div>${days}`}
// "Worth knowing" (item-pages.json level 2): today's price against the item's own week. ip = ip.json, h = index of the auction house.
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const hname=h=>{const [r,f,g]=h.split("-");return`${{normal:"Normal",pvp:"PvP",rp:"RP",rppvp:"RP-PvP"}[r]} ${f[0].toUpperCase()+f.slice(1)} ${g.toUpperCase()}`};
// The long-term archive (/ph/<id>.json: {s: first day, e: last day, h: {house: [one price a day]}}) knows more days than ip.json,
// so the week on improved pages comes from it when it is there: the 7 days up to today.
function week(ip,id,ph){if(!ph||!ph.h)return ip;const d=ip.houses.map((h,i)=>{const a=ph.h[h];if(!a)return(ip.d[id]||[])[i]||0;const o=[];for(let k=ip.day-ip.days+1;k<=ip.day;k++)o.push(a[k-ph.s]>0?a[k-ph.s]:0);return o});return Object.assign({},ip,{d:Object.assign({},ip.d,{[id]:d})})}
function today(ip,id,h,n){const r=ip.p[id]&&ip.p[id][h],nm=hname(ip.houses[h]);if(!r||!(r[0]>0))return`Nobody is selling ${esc(n)} on ${nm} right now.`;
 const d=((ip.d[id]&&ip.d[id][h])||[]).slice(0,-1).filter(v=>v>0).sort((a,b)=>a-b);
 let s;if(d.length<3)s=`${esc(n)} sells for about <b>${money(r[0])}</b> on ${nm}. There aren't enough days of prices yet to say if that is high or low.`;
 else{const k=d.length>>1,mid=d.length%2?d[k]:(d[k-1]+d[k])/2,p=Math.round((r[0]-mid)/mid*100);
  s=`${esc(n)} sells for about <b>${money(r[0])}</b> on ${nm}. `+(Math.abs(p)<5?`That is close to its usual price this week, ${money(mid)}.`:p<0?`That is <b class="up">${-p}% below</b> its usual price this week, ${money(mid)}, so it is a better day to buy than to sell.`:`That is <b class="dn">${p}% above</b> its usual price this week, ${money(mid)}, so it is a better day to sell than to buy.`)}
 return s+` About ${num(r[2])} sell a day and ${num(r[3])} ${r[3]===1?"is":"are"} listed now.`}
// Shared by the crafting parts below. re = [[id, count, vendor price or 0, name, 1 if it can't be traded]].
// Uses the cheaper of the vendor and the auction house. `own` = materials you have to collect yourself, `miss` = not for sale right now.
function cost(ip,h,re){const o={sum:0,miss:[],own:[],rows:[]};
 for(const [rid,q,v,rn,bop] of re){if(bop){o.own.push(`${q}× ${rn}`);o.rows.push([q,rn,0,0,1]);continue}
  const p=ip.p[rid]&&ip.p[rid][h],ah=p&&p[0]>0?p[0]:0,u=v&&(!ah||v<=ah)?v:ah;if(!u)o.miss.push(rn);o.sum+=u*q;o.rows.push([q,rn,u,u&&u===v,0])}
 return o}
const price=(ip,id,h)=>{const r=ip.p[id]&&ip.p[id][h];return r&&r[0]>0?r[0]:0};
// What one craft costs and pays. cr = {q: how many it makes, re}
function craft(ip,id,h,cr,n){const c=cost(ip,h,cr.re);const rows=c.rows.map(([q,rn,u,vend,bop])=>`<tr><td>${q}× ${esc(rn)}</td><td>${bop?"Can't be bought":u?money(u)+(vend?" <small>vendor</small>":""):"Not listed"}</td><td>${u?money(u*q):"–"}</td></tr>`);
 const sell=price(ip,id,h)*cr.q,net=sell*.95,gain=net-c.sum,own=c.own.length?` You also need ${esc(c.own.join(" and "))}, which can't be traded, so you have to collect ${c.own.length>1||!c.own[0].startsWith("1×")?"them":"it"} yourself.`:"";
 const say=c.miss.length?`We can't price this craft on ${hname(ip.houses[h])} right now, because nobody is selling ${esc(c.miss.join(" or "))}.`:!sell?`The materials cost <b>${money(c.sum)}</b>, but nobody is selling ${esc(n)} there right now, so there is no price to compare.`:`The materials cost <b>${money(c.sum)}</b> and the finished item brings <b>${money(net)}</b> after the 5% auction cut. That is a <b class="${gain>=0?"up":"dn"}">${gain>=0?"profit":"loss"} of ${money(Math.abs(gain))}</b> if you already know the recipe.`;
 return`<p class="iw-t">${say}${own}</p><div class="tbl"><table class="iwc"><thead><tr><th>Material</th><th>Each</th><th>Total</th></tr></thead><tbody>${rows.join("")}</tbody></table></div>`}
// Names such as Mithril Spurs are already plural
const one=n=>(/[^s]s( of |$)/.test(n)?"craft of ":"")+esc(n);
// Does buying the recipe pay? x = {rid: recipe item, rn: its name, id: what it makes, n, cr}
function payback(ip,h,x){const nm=hname(ip.houses[h]),r=price(ip,x.rid,h),c=cost(ip,h,x.cr.re),sell=price(ip,x.id,h)*x.cr.q,gain=sell*.95-c.sum,own=c.own.length?`, not counting ${esc(c.own.join(" and "))}, which you have to collect yourself`:"";
 if(!r)return`Nobody is selling ${esc(x.rn)} on ${nm} right now.`;
 if(c.miss.length||!sell)return`${esc(x.rn)} costs <b>${money(r)}</b> on ${nm}. We can't say how fast it pays for itself, because nobody is selling ${esc(c.miss.length?c.miss.join(" or "):x.n)} there right now.`;
 if(gain<1)return`${esc(x.rn)} costs <b>${money(r)}</b> on ${nm}. At today's prices each ${one(x.n)} <b class="dn">loses ${money(Math.max(1,-gain))}</b>${own}, so the recipe would not pay for itself.`;
 const k=Math.ceil(r/gain);
 return`${esc(x.rn)} costs <b>${money(r)}</b> on ${nm}. At today's prices each ${one(x.n)} makes about <b class="up">${money(gain)}</b> after materials and the 5% auction cut${own}. ${k===1?"Selling one covers the cost of the recipe.":`You would need to sell <b>${k.toLocaleString("en-US")}</b> to earn back the recipe.`}`}
// What a material goes into, best profit first. list = [{id, n, l: page or "", q, re}]
function uses(ip,h,list){const R=list.map(x=>{const c=cost(ip,h,x.re),s=price(ip,x.id,h)*x.q;return{x,c,s,g:c.miss.length||!s?null:s*.95-c.sum}}).sort((a,b)=>(b.g==null?-1e15:b.g)-(a.g==null?-1e15:a.g));
 return`<div class="tbl"><table class="iwc iwu"><thead><tr><th>Item</th><th>Materials</th><th>Sells for</th><th>Profit</th></tr></thead><tbody>${R.map(({x,c,s,g})=>`<tr><td>${x.l?`<a href="${x.l}">${esc(x.n)}</a>`:esc(x.n)}</td><td>${c.miss.length?"Not all listed":money(c.sum)}</td><td>${s?money(s):"Not listed"}</td><td${g==null?"":` class="${g>=0?"up":"dn"}"`}>${g==null?"–":(g<0?"-":"")+money(Math.abs(g))}</td></tr>`).join("")}</tbody></table></div>`}
// A finished Darkmoon deck against its eight cards. cards = [[id, name, page or ""]]
function deck(ip,id,h,cards,n){const nm=hname(ip.houses[h]),D=price(ip,id,h),P=cards.map(c=>price(ip,c[0],h)),miss=cards.filter((c,i)=>!P[i]).map(c=>c[1]),sum=P.reduce((a,b)=>a+b,0),d=D-sum;
 const say=miss.length?`You can't build the deck from the auction house on ${nm} right now, because nobody is selling ${esc(miss.join(" or "))}.`:!D?`The eight cards cost <b>${money(sum)}</b> together on ${nm}. Nobody is selling the finished deck there right now.`:`The eight cards cost <b>${money(sum)}</b> together on ${nm} and the finished deck costs <b>${money(D)}</b>. `+(Math.abs(d)<D*.02?`That is about the same, so buy whichever is easier.`:d>0?`Buying the cards and combining them yourself <b class="up">saves ${money(d)}</b>.`:`The finished deck is <b class="up">${money(-d)} cheaper</b> than the eight cards.`);
 return`<p class="iw-t">${say}</p><div class="tbl"><table class="iwc"><thead><tr><th>Card</th><th>Price</th></tr></thead><tbody>${cards.map((c,i)=>`<tr><td>${c[2]?`<a href="${c[2]}">${esc(c[1])}</a>`:esc(c[1])}</td><td>${P[i]?money(P[i]):"Not listed"}</td></tr>`).join("")}</tbody></table></div>`}
const api={money,num,chart,today,craft,week,payback,uses,deck};
if(typeof module!=="undefined"){module.exports=api;return}
const live=document.querySelector(".ilive");if(!live)return;
const RUL={normal:"Normal",pvp:"PvP",rp:"RP",rppvp:"RP-PvP"},FAC={alliance:"Alliance",horde:"Horde",blackwater:"Blackwater"};
const get=k=>{try{const v=localStorage.getItem("fgl:"+k);return v==null?null:JSON.parse(v)}catch(e){return null}};
const set=(k,v)=>{try{localStorage.setItem("fgl:"+k,JSON.stringify(v))}catch(e){}};
const sel={r:RUL[get("rule")]?get("rule"):"normal",f:get("ipbw")?"blackwater":get("fac")==="horde"?"horde":"alliance",g:get("reg")==="eu"?"eu":"us"};
const $=(s,el=document)=>el.querySelector(s),$$=(s,el=document)=>[...el.querySelectorAll(s)];
let IP=null,PH=null;
function cell(el,r){if(el)el.textContent=r}
function draw(){if(!IP)return;const h=`${sel.r}-${sel.f}-${sel.g}`,hi=IP.houses.indexOf(h);
 const name=`${RUL[sel.r]} ${FAC[sel.f]} ${sel.g.toUpperCase()}`;
 $$(".ihn").forEach(e=>e.textContent=name);
 const id=live.dataset.id;
 if(id&&IP.p[id]){const r=IP.p[id][hi];cell($(".fp-m",live),r?money(r[0]):"–");cell($(".fp-l",live),r?money(r[1]):"–");cell($(".fp-s",live),r?num(r[2]):"–");cell($(".fp-u",live),r?num(r[3]):"–");
  const w=$(".ichw",live);if(w&&typeof HC!=="undefined"){const x=IP.d[id]&&IP.d[id][hi],s=IP.day-(x?x.length:0)+1;HC.mount(w,{id:+id,house:h,name,daily:x?x.map((v,i)=>[DAY0+(s+i)*864e5+432e5,v,1]).filter(p=>p[0]<Date.now()):[]})}
  // every-house table
  const all=IP.p[id].filter(r=>r&&r[0]>0).map(r=>r[0]),lo=Math.min(...all),mx=Math.max(...all);
  $$("td[data-h]").forEach(td=>{const r=IP.p[id][IP.houses.indexOf(td.dataset.h)];td.className=(r&&r[0]===lo?"lo":r&&r[0]===mx&&mx>lo?"hi":"")+(td.dataset.h===h?" me":"");
   td.innerHTML=r&&r[0]>0?`<b>${money(r[0])}</b><small>${num(r[2])} sold a day</small>`:`<span class="na">Not listed</span>`})}
 const w2=$(".iworth");if(w2&&id&&IP.p[id]){const x=JSON.parse(w2.dataset.x);$(".iw-t",w2).innerHTML=today(week(IP,id,PH),id,hi,x.n);const put=(c,f)=>{const e=$(c,w2);if(e)e.innerHTML=f()};
  put(".iw-c",()=>craft(IP,x.mk?x.mk.id:id,hi,x.cr,x.mk?x.mk.n:x.n));put(".iw-p",()=>payback(IP,hi,x.pay));put(".iw-u",()=>uses(IP,hi,x.uses));put(".iw-d",()=>deck(IP,x.deckId||id,hi,x.deck,x.n))}
 $$(".irel a[data-id]").forEach(a=>{const r=IP.p[a.dataset.id]&&IP.p[a.dataset.id][hi];cell($(".rp",a),r?money(r[0]):"–")});
 $$("tr[data-id]").forEach(tr=>{const r=IP.p[tr.dataset.id]&&IP.p[tr.dataset.id][hi];cell($(".c-m",tr),r?money(r[0]):"–");cell($(".c-s",tr),r?num(r[2]):"–");cell($(".c-u",tr),r?num(r[3]):"–")});
 const u=$(".iupd");if(u&&IP.made){const m=Math.max(0,Math.round((Date.now()/1e3-IP.made)/60));u.textContent=`Prices from Blizzard's auction house data, updated ${m<2?"just now":m<90?m+" minutes ago":Math.round(m/60)+" hours ago"}.`}}
const pick=$(".ipick",live);
if(pick){pick.hidden=false;const R=$(".ip-r",pick),F=$(".ip-f",pick),G=$(".ip-g",pick);R.value=sel.r;F.value=sel.f;G.value=sel.g;
 pick.addEventListener("change",()=>{sel.r=R.value;sel.f=F.value;sel.g=G.value;set("rule",sel.r);set("reg",sel.g);if(sel.f==="blackwater")set("ipbw",true);else{set("ipbw",false);set("fac",sel.f)}draw()})}
const find=$(".ifind");
if(find)find.addEventListener("input",()=>{const q=find.value.trim().toLowerCase();$$("tr[data-id]").forEach(tr=>tr.hidden=q&&!tr.dataset.n.includes(q));$$(".tbl",live).forEach(t=>{const any=$$("tr[data-id]",t).some(tr=>!tr.hidden);t.hidden=!any;const h=t.previousElementSibling;if(h&&h.tagName==="H2")h.hidden=!any})});
if($(".iworth"))fetch(`/ph/${live.dataset.id}.json?h=${Math.floor(Date.now()/36e5)}`).then(r=>r.ok?r.json():null).then(d=>{PH=d;draw()}).catch(()=>{});
fetch("/ip.json?h="+Math.floor(Date.now()/36e5)).then(r=>r.json()).then(d=>{IP=d;draw()}).catch(()=>{});
})();
