// Item price pages and the /items/ hub: loads /ip.json (rewritten every hour) and shows prices for the player's
// own auction house. The same money(), num() and chart() also run at build time (app/mkitems.js) so pages work without JS.
(function(){
const DAY0=Date.UTC(2026,10,1);
const money=c=>{c=Math.round(c||0);if(c<=0)return"–";const g=Math.floor(c/1e4),s=Math.floor(c%1e4/100),k=c%100;return g?`${g.toLocaleString("en-US")}g${g<100&&s?" "+s+"s":""}`:s?`${s}s${k?" "+k+"c":""}`:`${k}c`};
const num=n=>n>=100?Math.round(n).toLocaleString("en-US"):n>=10?String(Math.round(n)):n>0?(+n).toFixed(1).replace(/\.0$/,""):"0";
const dlabel=d=>new Date(DAY0+d*864e5).toLocaleDateString("en-US",{month:"short",day:"numeric",timeZone:"UTC"});
// x: one price a day in copper (0 = no data), ending on day `end`. `lab` names the range ("Last 7 days").
// The data-* values on .ichbox let hover() show the price under the pointer.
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
 return`<div class="ichh"><span>${lab||`Last ${x.length} days`}</span><b class="${ch>=0?"up":"dn"}">${ch>=0?"▲":"▼"} ${Math.abs(ch).toFixed(Math.abs(ch)<10?1:0)}%</b><span>High ${money(hi0)} · Low ${money(lo0)}</span></div><div class="ichbox" tabindex="0" data-v="${x.map(v=>v>0?Math.round(v):0).join(",")}" data-d0="${day0}" data-lo="${lo}" data-hi="${hi}" aria-label="Price chart. Hover, touch or use the arrow keys to read each day's price."><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" class="ich" role="img" aria-label="Daily price over ${x.length} days, from ${money(first[1])} to ${money(last[1])}">
<defs><linearGradient id="ichg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f5c542" stop-opacity=".3"/><stop offset="1" stop-color="#f5c542" stop-opacity="0"/></linearGradient></defs>
<path d="${d}L${X(last[0]).toFixed(1)} ${H}L${X(first[0]).toFixed(1)} ${H}Z" fill="url(#ichg)"/><path d="${d}" fill="none" stroke="#f5c542" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg></div>${days}`}
// Hover, touch and arrow keys on a chart: a line, a dot and the date and price of the nearest day with data
function hover(root){let box=null,at=-1;
 const tip=()=>{let t=box.querySelector(".ichtip");if(!t){box.insertAdjacentHTML("beforeend",`<i class="ichx" aria-hidden="true"></i><i class="ichdot" aria-hidden="true"></i><span class="ichtip" role="status"></span>`);t=box.querySelector(".ichtip")}return t};
 const vals=b=>b._v||(b._v=b.dataset.v.split(",").map(Number));
 const show=(b,i)=>{box=b;const v=vals(b),n=v.length-1||1;
  if(!(v[i]>0)){let k=1;while(i-k>=0||i+k<=n){if(v[i-k]>0){i-=k;break}if(v[i+k]>0){i+=k;break}k++}}
  if(!(v[i]>0))return;at=i;const lo=+b.dataset.lo,hi=+b.dataset.hi,d=+b.dataset.d0+i,x=i/n*100,y=(1-(v[i]-lo)/(hi-lo))*100;
  const t=tip();b.classList.add("hov");b.querySelector(".ichx").style.left=x+"%";const dot=b.querySelector(".ichdot");dot.style.left=x+"%";dot.style.top=y+"%";
  const prev=v.slice(0,i).reverse().find(p=>p>0),c=prev?(v[i]-prev)/prev*100:null;
  t.innerHTML=`<small>${d===hover.today?"Today (now)":new Date(DAY0+d*864e5).toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric",timeZone:"UTC"})}</small><b>${money(v[i])}</b>${c!=null&&Math.abs(c)>=.05?`<em class="${c>=0?"up":"dn"}">${c>=0?"+":"−"}${Math.abs(c).toFixed(1)}% vs day before</em>`:""}`;
  t.style.left=x+"%";t.classList.toggle("l",x>70);t.classList.toggle("r",x<30)};
 const hide=()=>{if(box){box.classList.remove("hov");box=null;at=-1}};
 const fromEvent=e=>{const b=e.target.closest&&e.target.closest(".ichbox[data-v]");if(!b)return null;const r=b.getBoundingClientRect(),n=vals(b).length-1||1;
  return[b,Math.max(0,Math.min(n,Math.round((e.clientX-r.left)/r.width*n)))]};
 root.addEventListener("pointermove",e=>{const f=fromEvent(e);if(f)show(...f);else if(e.pointerType==="mouse")hide()});
 root.addEventListener("pointerdown",e=>{const f=fromEvent(e);if(f)show(...f)});
 root.addEventListener("pointerleave",e=>{if(e.pointerType==="mouse")hide()});
 document.addEventListener("pointerdown",e=>{if(box&&!box.contains(e.target))hide()});
 root.addEventListener("keydown",e=>{const b=e.target.closest&&e.target.closest(".ichbox[data-v]");if(!b)return;const n=vals(b).length-1;
  if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();let i=box===b&&at>=0?at:n;i+=e.key==="ArrowLeft"?-1:1;const v=vals(b);while(i>=0&&i<=n&&!(v[i]>0))i+=e.key==="ArrowLeft"?-1:1;if(i>=0&&i<=n)show(b,i)}
  else if(e.key==="Escape")hide()});
 root.addEventListener("focusout",e=>{if(box&&!root.contains(e.relatedTarget))hide()})}
const api={money,num,chart,hover};
if(typeof module!=="undefined"){module.exports=api;return}
const live=document.querySelector(".ilive");if(!live)return;
const RUL={normal:"Normal",pvp:"PvP",rp:"RP",rppvp:"RP-PvP"},FAC={alliance:"Alliance",horde:"Horde",blackwater:"Blackwater"};
const get=k=>{try{const v=localStorage.getItem("fgl:"+k);return v==null?null:JSON.parse(v)}catch(e){return null}};
const set=(k,v)=>{try{localStorage.setItem("fgl:"+k,JSON.stringify(v))}catch(e){}};
const sel={r:RUL[get("rule")]?get("rule"):"normal",f:get("ipbw")?"blackwater":get("fac")==="horde"?"horde":"alliance",g:get("reg")==="eu"?"eu":"us"};
const $=(s,el=document)=>el.querySelector(s),$$=(s,el=document)=>[...el.querySelectorAll(s)];
let IP=null,PH=null,RNG=get("iprng")||"3m";
// Long price history (ph/<id>.json, one price a day per house since Dec 9 2026, kept for good) with range buttons.
// Until it loads, or if it can't, the last 7 days from ip.json are shown.
const RANGES=[["7d","7D",7],["1m","1M",30],["3m","3M",91],["6m","6M",182],["1y","1Y",365],["all","All",1e9]];
function longChart(id,h,r){let x=null,end=IP.day;
 if(PH&&PH.h&&PH.h[h]){const a=PH.h[h];x=a.slice();end=PH.s+a.length-1;
  if(IP.day>end){while(end<IP.day-1){x.push(0);end++}x.push(r?r[0]:0);end++}else if(IP.day===end&&r&&!(x[x.length-1]>0))x[x.length-1]=r[0]}
 else x=IP.d[id]&&IP.d[id][IP.houses.indexOf(h)];
 if(!x)return chart(null,end);
 const first=x.findIndex(v=>v>0);if(first>0){x=x.slice(first)}
 const len=x.length,avail=RANGES.filter(R=>R[2]<len),cur=RANGES.find(R=>R[0]===RNG)||RANGES[2],use=cur[2]>=len?RANGES[5]:cur;
 const y=use[2]>=len?x:x.slice(-use[2]);
 const lab=use[0]==="all"?(len>7?`Since ${new Date(DAY0+(end-len+1)*864e5).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"UTC"})}`:`Last ${len} days`):`Last ${y.length} days`;
 const btns=avail.length?`<div class="ichr" role="group" aria-label="Chart range">${[...avail,RANGES[5]].map(R=>`<button type="button" data-rng="${R[0]}" aria-pressed="${R===use}">${R[1]}</button>`).join("")}</div>`:"";
 return btns+chart(y,end,lab)}
function cell(el,r){if(el)el.textContent=r}
function draw(){if(!IP)return;const h=`${sel.r}-${sel.f}-${sel.g}`,hi=IP.houses.indexOf(h);
 const name=`${RUL[sel.r]} ${FAC[sel.f]} ${sel.g.toUpperCase()}`;
 $$(".ihn").forEach(e=>e.textContent=name);
 const id=live.dataset.id;
 if(id&&IP.p[id]){const r=IP.p[id][hi];cell($(".fp-m",live),r?money(r[0]):"–");cell($(".fp-l",live),r?money(r[1]):"–");cell($(".fp-s",live),r?num(r[2]):"–");cell($(".fp-u",live),r?num(r[3]):"–");
  const w=$(".ichw",live);if(w)w.innerHTML=r||PH?longChart(id,h,r):`<p class="note">Nobody has this listed on ${name} right now.</p>`;
  // every-house table
  const all=IP.p[id].filter(r=>r&&r[0]>0).map(r=>r[0]),lo=Math.min(...all),mx=Math.max(...all);
  $$("td[data-h]").forEach(td=>{const r=IP.p[id][IP.houses.indexOf(td.dataset.h)];td.className=(r&&r[0]===lo?"lo":r&&r[0]===mx&&mx>lo?"hi":"")+(td.dataset.h===h?" me":"");
   td.innerHTML=r&&r[0]>0?`<b>${money(r[0])}</b><small>${num(r[2])} sold a day</small>`:`<span class="na">Not listed</span>`})}
 $$(".irel a[data-id]").forEach(a=>{const r=IP.p[a.dataset.id]&&IP.p[a.dataset.id][hi];cell($(".rp",a),r?money(r[0]):"–")});
 $$("tr[data-id]").forEach(tr=>{const r=IP.p[tr.dataset.id]&&IP.p[tr.dataset.id][hi];cell($(".c-m",tr),r?money(r[0]):"–");cell($(".c-s",tr),r?num(r[2]):"–");cell($(".c-u",tr),r?num(r[3]):"–")});
 const u=$(".iupd");if(u&&IP.made){const m=Math.max(0,Math.round((Date.now()/1e3-IP.made)/60));u.textContent=`Prices from Blizzard's auction house data, updated ${m<2?"just now":m<90?m+" minutes ago":Math.round(m/60)+" hours ago"}. Each point on the chart is one day's market price (the average of that day's hourly prices). Point at the line, or touch it, to see the price that day.`}}
const pick=$(".ipick",live);
if(pick){pick.hidden=false;const R=$(".ip-r",pick),F=$(".ip-f",pick),G=$(".ip-g",pick);R.value=sel.r;F.value=sel.f;G.value=sel.g;
 pick.addEventListener("change",()=>{sel.r=R.value;sel.f=F.value;sel.g=G.value;set("rule",sel.r);set("reg",sel.g);if(sel.f==="blackwater")set("ipbw",true);else{set("ipbw",false);set("fac",sel.f)}draw()})}
const find=$(".ifind");
if(find)find.addEventListener("input",()=>{const q=find.value.trim().toLowerCase();$$("tr[data-id]").forEach(tr=>tr.hidden=q&&!tr.dataset.n.includes(q));$$(".tbl",live).forEach(t=>{const any=$$("tr[data-id]",t).some(tr=>!tr.hidden);t.hidden=!any;const h=t.previousElementSibling;if(h&&h.tagName==="H2")h.hidden=!any})});
hover(live);
live.addEventListener("click",e=>{const b=e.target.closest("[data-rng]");if(!b)return;RNG=b.dataset.rng;set("iprng",RNG);draw();const n=$(`[data-rng="${RNG}"]`,live);n&&n.focus()});
fetch("/ip.json?h="+Math.floor(Date.now()/36e5)).then(r=>r.json()).then(d=>{IP=d;hover.today=d.day;draw();
 const id=live.dataset.id;if(id)fetch(`/ph/${id}.json?d=${d.day}`).then(r=>r.ok?r.json():null).then(p=>{if(p&&p.h){PH=p;draw()}}).catch(()=>{})}).catch(()=>{});
})();
