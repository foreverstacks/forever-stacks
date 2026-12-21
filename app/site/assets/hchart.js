// Price chart with an exact read-out: hover, drag a finger or use the arrow keys to see the day, hour and price of every line.
// Used by the app (item drawer, flip popup; build.sh puts it in the bundle) and the static item and market report pages.
//   HC.mount(el,{id,house,name,extra,daily,now,onrange})   the full chart
//   data-hs="<ms>:<copper>,..." on a small trend line       a small read-out under the pointer
// Hourly prices come from hh/<house>/<day>-<id % 8>.json (scripts/hourly.js, last 14 days), older days from ph/<id>.json
// (one average a day). Points are [ms, copper, daily?]. Days count from Nov 1 2026 UTC.
const HC=(()=>{
const DAY=864e5,DAY0=Date.UTC(2026,10,1),PARTS=8,KEEP=14,MINE="#f5c542";
const money=c=>{c=Math.round(c||0);if(c<=0)return"–";const g=Math.floor(c/1e4),s=Math.floor(c%1e4/100),k=c%100;return g?`${g.toLocaleString("en-US")}g${g<100&&s?" "+s+"s":""}`:s?`${s}s${k?" "+k+"c":""}`:`${k}c`};
const axis=c=>{const g=c/1e4;return g>=100?Math.round(g).toLocaleString("en-US")+"g":g>=10?g.toFixed(1).replace(/\.0$/,"")+"g":g>=1?g.toFixed(2).replace(/\.?0+$/,"")+"g":c>=100?Math.round(c/100)+"s":Math.round(c)+"c"};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fmt=(ms,o)=>new Date(ms).toLocaleString("en-US",o);
const when=(p,short)=>p[2]?fmt(p[0],{weekday:short?undefined:"short",month:"short",day:"numeric",timeZone:"UTC"})+(short?"":", day average"):fmt(p[0],{weekday:short?undefined:"short",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"});
const near=(P,t)=>{let a=0,b=P.length-1;if(b<0)return-1;while(a<b){const m=(a+b)>>1;if(P[m][0]<t)a=m+1;else b=m}return a>0&&t-P[a-1][0]<=P[a][0]-t?a-1:a};
const dec=s=>{let last=null;return s.split(",").map(x=>{if(x==="x")return 0;last=last==null?+x:last+ +x;return last})};

/* ---- data ---- */
const memo={};
const get=u=>memo[u]||(memo[u]=fetch(u).then(r=>r.ok?r.json():null).catch(()=>null));
function load(id,house){const today=Math.floor((Date.now()-DAY0)/DAY),hr=Math.floor(Date.now()/9e5),jobs=[];
 for(let d=today-KEEP+1;d<=today;d++)jobs.push(get(`/hh/${house}/${d}-${id%PARTS}.json`+(d>=today-1?"?h="+hr:"")));
 return Promise.all([Promise.all(jobs),get(`/ph/${id}.json?d=${today}`)]).then(([D,ph])=>{const h=[];
  for(const j of D){if(!j||!j.p[id])continue;const v=dec(j.p[id]);j.t.forEach((t,i)=>{if(v[i]>0)h.push([DAY0+t*6e4,v[i]])})}
  const first=h.length?Math.floor((h[0][0]-DAY0)/DAY):1e9,old=[];
  if(ph&&ph.h&&ph.h[house])ph.h[house].forEach((v,i)=>{const d=ph.s+i;if(v>0&&d<first&&d<=today)old.push([DAY0+d*DAY+DAY/2,v,1])});
  return old.concat(h)})}

/* ---- full chart ---- */
const RANGES=[["24h","24H",1,"Last 24 hours"],["3d","3D",3,"Last 3 days"],["7d","7D",7,"Last 7 days"],["14d","14D",14,"Last 14 days"],["1m","1M",30,"Last 30 days"],["3m","3M",91,"Last 3 months"],["6m","6M",182,"Last 6 months"],["1y","1Y",365,"Last 12 months"],["all","All",1e5,"All prices"]];
const saved=()=>{try{return JSON.parse(localStorage.getItem("fgl:hcr"))}catch(e){return null}};
let RNG=saved()||"7d";const HID={dots:1};
function mount(el,o){
 const tok=el._hc=(el._hc||0)+1;
 const S={el,o,mine:(o.daily||[]).filter(p=>p[1]>0),at:null,busy:true};
 el.classList.add("hc");el._S=S;
 if(!el._on){el._on=1;bind(el);if(typeof ResizeObserver!=="undefined"){let w=0;new ResizeObserver(()=>{const n=el.clientWidth;if(n&&Math.abs(n-w)>1){w=n;if(el._S)draw(el._S)}}).observe(el)}}
 draw(S);
 load(o.id,o.house).then(P=>{if(el._hc!==tok)return;S.busy=false;if(P.length)S.mine=P;draw(S)})}
function lines(S){const L=[{k:"mine",name:S.o.name,c:MINE,w:2.4,pts:S.mine}];for(const x of S.o.extra||[])if(x.pts.length)L.push(x);return L}
function draw(S){const el=S.el,W=Math.round(el.clientWidth);if(!W)return;
 const L=lines(S),now=Date.now(),solid=L.filter(l=>!l.dots),first=Math.min(...solid.flatMap(l=>l.pts.length?[l.pts[0][0]]:[]));
 if(!isFinite(first)){el.innerHTML=`<div class="hc-none">${S.busy?"Loading prices…":"No price history on this auction house yet. A point is added every hour this is listed."}</div>`;return}
 const span=(now-first)/DAY,av=RANGES.filter((r,i)=>i===0||RANGES[i-1][2]<span-.5).filter(r=>r[0]!=="all"||span>KEEP+1);
 const R=av.find(r=>r[0]===RNG)||av[av.length-1];
 const x1=now,x0=Math.max(now-R[2]*DAY,R[2]>=30?first:now-R[2]*DAY);
 const vis=L.map(l=>({...l,off:!!HID[l.k],pts:l.pts.filter(p=>p[0]>=x0&&p[0]<=x1+6e4)})),on=vis.filter(l=>!l.off&&l.pts.length);
 const small=W<600,H=small?210:Math.min(320,Math.max(230,Math.round(W*.27))),l=small?46:56,r=small?10:14,t=12,b=26;
 const ys=on.flatMap(q=>q.pts.map(p=>p[1]));let y0=Math.min(...ys),y1=Math.max(...ys);if(!ys.length){y0=0;y1=1}
 const pad=(y1-y0||y1*.1||1)*.1;y0=Math.max(0,y0-pad);y1+=pad;
 const X=v=>l+(v-x0)/(x1-x0)*(W-l-r),Y=v=>t+(1-(v-y0)/(y1-y0))*(H-t-b);
 let g="";if(ys.length)for(let i=0;i<=4;i++){const v=y0+(y1-y0)*i/4,y=Y(v).toFixed(1);g+=`<line x1="${l}" x2="${W-r}" y1="${y}" y2="${y}" class="gl"/><text x="${l-7}" y="${+y+4}" text-anchor="end" class="ax">${axis(v)}</text>`}
 // time labels: round hours for a day, midnights for days, in the viewer's own time zone
 const D=(x1-x0)/DAY,most=Math.max(2,Math.floor((W-l-r)/(small?58:80))),T=[];
 if(D<=1.01){const st=[2,3,4,6,12].find(s=>24/s<=most)||12,d=new Date(x0);d.setMinutes(0,0,0);for(let i=0;i<30;i++){if(+d>x0&&+d<x1&&d.getHours()%st===0)T.push([+d,d.getHours()?fmt(d,{hour:"numeric"}):fmt(d,{month:"short",day:"numeric"})]);d.setHours(d.getHours()+1)}}
 else{const st=Math.max(1,Math.ceil(D/most)),d=new Date(x1);d.setHours(0,0,0,0);while(+d>x0){T.push([+d,fmt(d,{month:"short",day:"numeric"})]);d.setDate(d.getDate()-st)}}
 for(const [ms,s] of T){const x=X(ms);g+=`<line x1="${x.toFixed(1)}" x2="${x.toFixed(1)}" y1="${t}" y2="${H-b}" class="gv"/>`;if(x>l+14&&x<W-r-14)g+=`<text x="${x.toFixed(1)}" y="${H-8}" text-anchor="middle" class="ax">${s}</text>`}
 const body=vis.filter(q=>!q.off&&q.pts.length).slice().reverse().map(q=>{const P=q.pts.map(p=>[X(p[0]).toFixed(1),Y(p[1]).toFixed(1)]);
  if(q.dots)return P.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="2" fill="${q.c}"/>`).join("");
  const d="M"+P.map(p=>p.join(" ")).join("L");
  return(q.k==="mine"&&P.length>1?`<path d="${d}L${P[P.length-1][0]} ${H-b}L${P[0][0]} ${H-b}Z" fill="#f5c542" opacity=".09"/>`:"")+(P.length>1?`<path d="${d}" fill="none" stroke="${q.c}" stroke-width="${q.w||1.6}" stroke-linejoin="round" stroke-linecap="round"${q.dash?' stroke-dasharray="5 4"':""}/>`:"")+(P.length<=(W-l-r)/14?P.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="${q.k==="mine"?3:2.2}" fill="${q.c}"/>`).join(""):"")}).join("");
 const me=vis[0].pts,ref=me.length&&!vis[0].off?vis[0]:on.find(q=>!q.dots)||on[0],lo=me.length?Math.min(...me.map(p=>p[1])):0,hi=me.length?Math.max(...me.map(p=>p[1])):0;
 const ch=me.length>1?(me[me.length-1][1]-me[0][1])/me[0][1]*100:null;
 S.g={X,Y,x0,x1,l,r,t,b,W,H,on,ref,small};
 const foc=el.contains(document.activeElement)?document.activeElement.dataset:null;
 el.innerHTML=`<div class="hc-top"><div class="hc-rng" role="group" aria-label="Chart range">${av.map(q=>`<button type="button" data-hcr="${q[0]}" aria-pressed="${q===R}">${q[1]}</button>`).join("")}</div>
 <div class="hc-sum"><span>${R[3]}</span>${ch!=null?`<b class="${ch>=0?"up":"dn"}">${ch>=0?"▲":"▼"} ${Math.abs(ch).toFixed(Math.abs(ch)<10?1:0)}%</b>`:""}${me.length?`<span>Low <b>${money(lo)}</b> · High <b>${money(hi)}</b></span>`:""}</div></div>
 ${small?'<div class="hc-bar"></div>':""}
 <div class="hc-box" tabindex="0" role="group" aria-label="Price chart for ${esc(S.o.name)}. Use the left and right arrow keys to read the price hour by hour."><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">${g}${body}<g class="hc-mk"></g></svg>${small?"":'<div class="hc-tip"></div>'}<span class="hc-sr" role="status"></span></div>
 <div class="hc-leg">${vis.map(q=>vis.length>1?`<button type="button" data-hck="${q.k}" aria-pressed="${!q.off}" title="${q.off?"Show":"Hide"} this line"><i style="background:${q.c}"></i>${esc(q.name)}</button>`:`<span><i style="background:${q.c}"></i>${esc(q.name)}</span>`).join("")}</div>
 <p class="hc-hint">${S.busy?"Loading hourly prices…":`${small?"Drag a finger along":"Point anywhere on"} the chart for the price at that hour. Times are in your time zone.${me.some(p=>p[2])?" Older days show the day's average.":""}`}</p>`;
 if(foc){const q=foc.hcr?`[data-hcr="${foc.hcr}"]`:foc.hck?`[data-hck="${foc.hck}"]`:".hc-box";const f=el.querySelector(q);if(f)f.focus({preventScroll:true})}
 if(S.at!=null&&(S.at<x0||S.at>x1))S.at=null;
 mark(S);if(S.o.onrange)S.o.onrange({lo,hi,label:R[3]})}
// the read-out at S.at (nothing picked: phones show the newest price)
function mark(S){const G=S.g,el=S.el;if(!G)return;const tip=el.querySelector(".hc-tip"),bar=el.querySelector(".hc-bar"),mk=el.querySelector(".hc-mk"),picked=S.at!=null;
 // before this house's first price, read the line that does reach back that far
 let ref=G.ref;if(picked&&ref&&ref.pts.length&&ref.pts[0][0]-S.at>DAY/4)ref=G.on.find(q=>!q.dots&&q.pts[0][0]-S.at<=DAY/4)||ref;
 const P=ref?ref.pts:[];if(!P.length||(!picked&&!bar)){mk.innerHTML="";if(tip)tip.classList.remove("on");if(bar)bar.innerHTML="";return}
 const p=P[picked?near(P,S.at):P.length-1],ms=p[0],day=Math.floor(ms/DAY);let dots="",rows="";
 for(const q of G.on){
  if(q.dots){const v=q.pts.filter(z=>Math.floor(z[0]/DAY)===day).map(z=>z[1]);if(v.length)rows+=`<span class="hc-r"><i style="background:${q.c}"></i><em>${esc(q.short||q.name)}</em><b>${money(Math.min(...v))} to ${money(Math.max(...v))}</b></span>`;continue}
  const z=q.pts[near(q.pts,ms)];const gap=Math.abs(z[0]-ms);if(gap>DAY)continue;
  // a line without a read in that hour shows its closest one, with that read's own time
  rows+=`<span class="hc-r"><i style="background:${q.c}"></i><em>${esc(q.name)}${gap>54e5&&!z[2]?`<small>${when(z,1)}</small>`:""}</em><b>${money(z[1])}</b></span>`;
  dots+=`<circle cx="${G.X(z[0]).toFixed(1)}" cy="${G.Y(z[1]).toFixed(1)}" r="${q===ref?5.5:4}" fill="${q.c}" stroke="#0d111c" stroke-width="2"/>`}
 // change against the same line about 24 hours earlier
 const src=(lines(S).find(q=>q.k===ref.k)||{pts:P}).pts,e=src[near(src,ms-DAY)];
 const c=e&&Math.abs(ms-DAY-e[0])<108e5&&e[1]>0?(p[1]-e[1])/e[1]*100:null;
 const x=G.X(ms);mk.innerHTML=picked?`<line x1="${x.toFixed(1)}" x2="${x.toFixed(1)}" y1="${G.t}" y2="${G.H-G.b}" class="hc-x"/>${dots}`:"";
 const html=`<div class="hc-w"><b>${picked?when(p):"Latest: "+when(p)}</b>${c!=null&&Math.abs(c)>=.05?`<span class="${c>=0?"up":"dn"}">${c>=0?"+":"−"}${Math.abs(c).toFixed(1)}% in 24 h</span>`:""}</div>${rows}`;
 if(bar)bar.innerHTML=html;
 else{tip.innerHTML=html;tip.classList.add("on");const w=tip.offsetWidth,left=x+16+w<=G.W-4?x+16:Math.max(4,x-16-w);tip.style.left=left+"px"}}
const say=S=>{const s=S.el.querySelector(".hc-sr"),r=S.el.querySelector(".hc-tip,.hc-bar");if(s&&r)s.textContent=[...r.children].map(c=>c.textContent).join(", ")};
function bind(el){
 const at=e=>{const S=el._S,b=e.target.closest&&e.target.closest(".hc-box");if(!S||!S.g||!b)return false;const G=S.g,x=e.clientX-b.getBoundingClientRect().left;S.at=Math.max(G.x0,Math.min(G.x1,G.x0+(x-G.l)/(G.W-G.l-G.r)*(G.x1-G.x0)));mark(S);return true};
 const off=()=>{const S=el._S;if(S&&S.at!=null){S.at=null;mark(S)}};
 el.addEventListener("pointermove",e=>{if(!at(e)&&e.pointerType==="mouse")off()});
 el.addEventListener("pointerdown",at);
 el.addEventListener("pointerleave",e=>{if(e.pointerType==="mouse")off()});
 el.addEventListener("click",e=>{const b=e.target.closest("[data-hcr],[data-hck]");if(!b)return;e.stopPropagation();const S=el._S;
  if(b.dataset.hcr){RNG=b.dataset.hcr;S.at=null;try{localStorage.setItem("fgl:hcr",JSON.stringify(RNG))}catch(_){}}
  else{const k=b.dataset.hck;if(HID[k])delete HID[k];else HID[k]=1}
  draw(S)});
 el.addEventListener("keydown",e=>{const S=el._S;if(!S||!S.g||!S.g.ref||!e.target.closest(".hc-box"))return;const P=S.g.ref.pts,n=P.length-1;
  if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();const i=S.at==null?(e.key==="ArrowLeft"?n+1:n):near(P,S.at);S.at=P[Math.max(0,Math.min(n,i+(e.key==="ArrowLeft"?-1:1)))][0];mark(S);say(S)}
  else if(e.key==="Escape"&&S.at!=null){e.stopPropagation();off()}});
 el.addEventListener("focusout",e=>{if(!el.contains(e.relatedTarget)&&el._S&&!el._S.g.small)off()})}

/* ---- small trend lines: <svg data-hs="ms:copper,..."> with one <polyline> ---- */
let MT=null,MD=null;
const hideMini=()=>{if(MT)MT.hidden=MD.hidden=true};
const mini=e=>{const s=e.target.closest&&e.target.closest("svg[data-hs]");if(!s){hideMini();return}
 const V=s._v||(s._v=s.dataset.hs.split(",").map(q=>q.split(":").map(Number))),pl=s.querySelector("polyline"),r=s.getBoundingClientRect(),vb=s.viewBox.baseVal;
 const N=pl.points.numberOfItems,sx=r.width/vb.width,sy=r.height/vb.height;let best=0,bd=1e9,pt=null;
 for(let i=0;i<N;i++){const q=pl.points.getItem(i),d=Math.abs(r.left+q.x*sx-e.clientX);if(d<bd){bd=d;best=i;pt=q}}
 if(!pt||!V[best])return;
 if(!MT){MT=document.createElement("div");MT.className="hc-mini";MD=document.createElement("i");MD.className="hc-minid";document.body.append(MT,MD)}
 const v=V[best],p=V[best-1],c=p&&v[0]-p[0]<DAY*1.6?(v[1]-p[1])/p[1]*100:null,live=best===V.length-1&&Date.now()-v[0]<DAY*1.5&&!s.dataset.past;
 MT.innerHTML=`<small>${live?"Now":fmt(v[0],{weekday:"short",month:"short",day:"numeric",timeZone:"UTC"})}</small><b>${money(v[1])}</b>${c!=null&&Math.abs(c)>=.05?`<span class="${c>=0?"up":"dn"}">${c>=0?"+":"−"}${Math.abs(c).toFixed(1)}% vs day before</span>`:""}`;
 MT.hidden=MD.hidden=false;const x=r.left+pt.x*sx,y=r.top+pt.y*sy,w=MT.offsetWidth,h=MT.offsetHeight;
 MD.style.left=x+"px";MD.style.top=y+"px";MT.style.left=Math.max(6,Math.min(innerWidth-w-6,x-w/2))+"px";MT.style.top=(r.top-h-8<4?r.bottom+8:r.top-h-8)+"px"};
if(typeof document!=="undefined"){document.addEventListener("pointermove",mini,{passive:true});document.addEventListener("pointerdown",mini,{passive:true});addEventListener("scroll",hideMini,{passive:true,capture:true});document.addEventListener("click",()=>setTimeout(hideMini,0))}
return{mount,money}})();
