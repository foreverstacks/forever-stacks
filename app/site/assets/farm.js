// Farm spot pages: gold an hour at today's prices on the player's own auction house, and the drops table.
// Same model as the app's Farm atlas (app.js proj/pjSum/pjSane): kills an hour x Classic loot tables x market price after the
// 5% auction cut, or the vendor price when that is higher. Prices from /fp.json (rewritten every hour by the price job).
// calc() also runs at build time (app/mkpages.js), so the page shows Normal Alliance US prices without JavaScript.
(function(){
const CUT=0.05,BOOK=/^(Recipe|Pattern|Plans|Formula|Schematic):/;
const money=c=>{c=Math.round(c||0);if(c<=0)return"–";const g=Math.floor(c/1e4),s=Math.floor(c%1e4/100),k=c%100;return g?`${g.toLocaleString("en-US")}g${g<100&&s?" "+s+"s":""}`:s?`${s}s${k?" "+k+"c":""}`:`${k}c`};
const gph=g=>g>=10?Math.round(g)+"g":g>=1?g.toFixed(1).replace(/\.0$/,"")+"g":Math.round(g*100)+"s";
// caps: an item listed on fewer than 4 of the 24 houses gets its vendor price; no house's price may pass 1.5x the median
function caps(h){const all={};for(const k in h)for(const id in h[k]){const v=h[k][id];if(v>0)(all[id]=all[id]||[]).push(v)}
 const cap={};for(const id in all){const a=all[id].sort((x,y)=>x-y);cap[id]=a.length<4?0:1.5*a[a.length>>1]}return cap}
function prices(fp,key,cap){const b=Object.assign({},fp.h[key]||{});for(const id in b){const c=cap[id];if(c===undefined)continue;if(!c)delete b[id];else if(b[id]>c)b[id]=c}return b}
// m: {k,u,c,v,it:[[id,chance,vendor]],s?:{v,it}}, n: id -> name, P: id -> market copper
function calc(m,n,P){const K=m.k/1e4,rare=(q,i)=>q<1&&(1-Math.pow(1-q,m.k)<0.5||BOOK.test(n[i]||""));
 const val=(i,v)=>Math.max(v,P[i]?P[i]*(1-CUT):0);
 let g=m.c+m.v,luck=0;const rows=[];
 for(const [i,q,v] of m.it){const u=val(i,v);const r={id:i,q,u,mkt:P[i]||0,ven:u===v&&v>0,hr:K*q*u,rare:rare(q,i),skin:false};rows.push(r);if(r.rare)luck+=q*u;else g+=q*u}
 let skin=0;if(m.s){skin=m.s.v;for(const [i,q,v] of m.s.it){const u=val(i,v);rows.push({id:i,q,u,mkt:P[i]||0,ven:u===v&&v>0,hr:K*q*u,rare:false,skin:true});skin+=q*u}}
 rows.sort((a,b)=>b.hr-a.hr);return{g:K*g,luck:K*luck,skin:m.s?K*skin:null,k:m.k,u:m.u,coin:K*m.c,vend:K*m.v,rows}}
// one plain sentence: kills an hour, where the gold comes from, and the rare drops left out of the figure
function text(r,N){const U=r.u==="node"?"nodes":r.u==="run"?"runs":"kills";const L=r.rows.filter(x=>!x.rare&&!x.skin&&x.hr>0).map(x=>[N[x.id]||"item",x.hr]);if(r.coin>0.01)L.push(["coin",r.coin]);if(r.vend>0.01)L.push(["vendor trash",r.vend]);
 const top=L.sort((a,b)=>b[1]-a[1]).slice(0,3).filter(x=>r.g>0&&x[1]/r.g>=0.03).map(x=>`${x[0]} ${Math.round(x[1]/r.g*100)}%`);
 const rare=r.rows.filter(x=>x.rare&&x.hr>0).slice(0,2).map(x=>N[x.id]||"item");
 return `About ${r.k} ${U} an hour.${top.length?" Most of it: "+top.join(", ")+".":""}${r.luck>=0.5?` Rare drops${rare.length?" such as "+rare.join(" or "):""} are left out, because most hours see none. Over many hours they add about ${gph(r.luck)} an hour.`:""}`}
// headline: when skinning pays more than the loot (a skinning farm), show both together
function head(r){const sk=r.skin||0;return sk>r.g?[gph(r.g+sk),"with Skinning ("+gph(r.g)+" without)"]:[gph(r.g),sk>0.05?"+"+gph(sk)+" with Skinning":""]}
// Expect: the one number most players should make (same rule as the app's fGold): the best player test repriced with today's prices (gk),
// averaged with the drop-rate math but never above 1.25x (loot + skins); with no loot model, the test less a quarter; then averaged with
// many players' measured average (gx) where there is one. x: {t: test low end in gold, h: test high end (Expect never passes the middle of the test), gk: [[id, test-day gold, share]], gx: [lo, hi]}
function expect(x,r,P){let rep=null;if(x&&x.t!=null){let d=1;for(const [i,t,sh] of x.gk||[]){const n=P[i];if(!n||!t)continue;d-=sh*(1-Math.min(1.25,n/1e4/t))}rep=x.t*Math.max(0.2,d)}
 const pj=r&&r.g>0?r.g:null;let v=rep==null?pj:pj==null?rep*0.75:Math.min((rep+pj)/2,1.25*(pj+(r.skin||0)),rep*(x.h||x.t)/x.t/2+rep/2);
 const gx=x&&x.gx?(x.gx[0]+x.gx[x.gx.length-1])/2:null;return gx==null?v:v==null?gx:(v+gx)/2}
const api={money,gph,caps,prices,calc,text,head,expect};
if(typeof module!=="undefined"){module.exports=api;return}
const box=document.querySelector(".flive");if(!box)return;
const M=JSON.parse(box.dataset.pj),N=JSON.parse(box.dataset.n);
const RUL={normal:"Normal",pvp:"PvP",rp:"RP",rppvp:"RP-PvP"};
const get=k=>{try{const v=localStorage.getItem("fgl:"+k);return v==null?null:JSON.parse(v)}catch(e){return null}};
const set=(k,v)=>{try{localStorage.setItem("fgl:"+k,JSON.stringify(v))}catch(e){}};
const sel={r:RUL[get("rule")]?get("rule"):"normal",f:get("fac")==="horde"?"horde":"alliance",g:get("reg")==="eu"?"eu":"us"};
let FP=null,CAP=null;
function draw(){if(!FP)return;const key=`${sel.g}|${sel.r}|${sel.f==="horde"?"H":"A"}`,P=prices(FP,key,CAP),r=calc(M,N,P);
 const name=`${RUL[sel.r]} ${sel.f==="horde"?"Horde":"Alliance"} ${sel.g.toUpperCase()}`;
 const H=head(r);const X=box.dataset.x?JSON.parse(box.dataset.x):null,ev=expect(X,r,P);box.querySelector(".fl-g").textContent="≈ "+gph(ev);const pv=box.querySelector(".fl-pj");if(pv)pv.textContent=H[0]+(H[1]?" ("+H[1]+")":"");
 const t=box.querySelector(".fl-t");if(t)t.textContent=text(r,N);
 document.querySelectorAll(".fl-hn").forEach(e=>e.textContent=name);
 document.querySelectorAll("tr[data-fid]").forEach(tr=>{const x=r.rows.find(y=>y.id==tr.dataset.fid);if(!x)return;tr.querySelector(".c-p").textContent=x.ven||!x.mkt?"vendor "+money(x.u):money(x.mkt);tr.querySelector(".c-h").textContent=gph(x.hr)});
 const u=box.querySelector(".fl-upd");if(u&&FP.at&&FP.at[sel.g]){const m=Math.max(0,Math.round((Date.now()-Date.parse(FP.at[sel.g]))/6e4));u.textContent=m<2?"Prices just updated.":m<90?`Prices updated ${m} min ago.`:`Prices updated ${Math.round(m/60)} h ago.`}}
const pick=box.querySelector(".ipick");
if(pick){pick.hidden=false;const R=pick.querySelector(".ip-r"),F=pick.querySelector(".ip-f"),G=pick.querySelector(".ip-g");R.value=sel.r;F.value=sel.f;G.value=sel.g;
 pick.addEventListener("change",()=>{sel.r=R.value;sel.f=F.value;sel.g=G.value;set("rule",sel.r);set("reg",sel.g);set("fac",sel.f);draw()})}
fetch("/fp.json?h="+Math.floor(Date.now()/36e5)).then(r=>r.json()).then(d=>{FP=d;CAP=caps(d.h);draw()}).catch(()=>{});
})();
