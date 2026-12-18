// Blog pages (app/mkblog.js): search and filters on /blog/, the "On this page" highlight and share buttons on articles.
// Everything here is an extra: the article lists and articles are complete HTML without it.
(function(){
"use strict";
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=d=>new Date(d+"T12:00:00Z").toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"UTC"});

/* ---------- /blog/: search + filters over every published article (blog/posts.json) ---------- */
function landing(){
 const grid=$("blGrid");if(!grid)return;
 const q=$("blQ"),cat=$("blCat"),cls=$("blCls"),role=$("blRole"),type=$("blType"),sort=$("blSort"),none=$("blNone"),count=$("blCount");
 const first=grid.innerHTML;let posts=null;
 const card=p=>`<article class="bl-card"><a class="bl-link" href="/blog/${esc(p.s)}/"><div class="bl-thumb c-${esc(p.c)}" aria-hidden="true"><img class="bl-ci" src="/assets/bi/${esc(p.c)}.webp" alt="" width="56" height="56" loading="lazy">${p.cl.length?`<span class="bl-cls">${p.cl.slice(0,5).map(c=>`<img src="/assets/bi/cls-${esc(c)}.webp" alt="" width="22" height="22" loading="lazy">`).join("")}</span>`:""}</div><div class="bl-txt"><span class="bl-cat">${esc(p.cn)}</span><h3>${esc(p.t)}</h3><p>${esc(p.e)}</p><div class="bl-meta"><time datetime="${p.p}">${fmt(p.p)}</time>${p.u>p.p?` · <span class="bl-upd">Updated <time datetime="${p.u}">${fmt(p.u)}</time></span>`:""} · ${p.m} min read</div></div></a></article>`;
 // read filters from the address (?cat=gold-making&q=hunter), so a filtered list can be linked and Back works
 const P=new URLSearchParams(location.search);
 const setSel=(el,v)=>{if(el&&v&&[...el.options].some(o=>o.value===v))el.value=v};
 if(q&&P.get("q"))q.value=P.get("q");setSel(cat,P.get("cat"));setSel(cls,P.get("class"));setSel(role,P.get("role"));setSel(type,P.get("type"));setSel(sort,P.get("sort"));
 const active=()=>!!((q&&q.value.trim())||(cat&&cat.value)||(cls&&cls.value)||(role&&role.value)||(type&&type.value)||(sort&&sort.value!=="new"));
 function sync(){const u=new URLSearchParams();if(q&&q.value.trim())u.set("q",q.value.trim());if(cat&&cat.value)u.set("cat",cat.value);if(cls&&cls.value)u.set("class",cls.value);
  if(role&&role.value)u.set("role",role.value);if(type&&type.value)u.set("type",type.value);if(sort&&sort.value!=="new")u.set("sort",sort.value);
  const s=u.toString();history.replaceState(history.state,"",location.pathname+(s?"?"+s:"")+location.hash)}
 function apply(){sync();
  if(!active()){grid.innerHTML=first;none.hidden=true;count.textContent="";return}
  if(!posts){load();return}
  const words=(q&&q.value||"").toLowerCase().split(/\s+/).filter(Boolean);
  let list=posts.filter(p=>(!cat.value||p.c===cat.value)&&(!cls||!cls.value||p.cl.includes(cls.value))&&(!role||!role.value||p.r.includes(role.value))&&(!type||!type.value||p.ty===type.value));
  if(words.length){list=list.map(p=>{const t=p.t.toLowerCase(),body=(p.e+" "+p.tg.join(" ")+" "+p.cn+" "+p.x).toLowerCase();let sc=0;
   for(const w of words){if(t.includes(w))sc+=5;else if(body.includes(w))sc+=1;else return null}return[p,sc]}).filter(Boolean).sort((a,b)=>b[1]-a[1]).map(x=>x[0])}
  else list.sort(sort.value==="upd"?(a,b)=>b.u.localeCompare(a.u)||b.p.localeCompare(a.p):(a,b)=>b.p.localeCompare(a.p));
  grid.innerHTML=list.map(card).join("");none.hidden=list.length>0;
  count.textContent=list.length+" "+(list.length===1?"article matches":"articles match")}
 let loading=false;
 function load(){if(loading)return;loading=true;count.textContent="Loading…";
  fetch("/blog/posts.json").then(r=>r.json()).then(d=>{posts=d.posts;apply()}).catch(()=>{count.textContent="Search couldn't load. Refresh the page to try again."})}
 let t=0;q&&q.addEventListener("input",()=>{clearTimeout(t);t=setTimeout(apply,140)});
 [cat,cls,role,type,sort].forEach(el=>el&&el.addEventListener("change",apply));
 const clear=()=>{if(q)q.value="";[cat,cls,role,type].forEach(el=>{if(el)el.value=""});if(sort)sort.value="new";apply();q&&q.focus()};
 $("blClear")&&$("blClear").addEventListener("click",clear);
 // topic tiles for categories without their own page filter the list in place
 document.querySelectorAll("[data-filter-cat]").forEach(a=>{if(!/\?cat=/.test(a.getAttribute("href")))return;a.addEventListener("click",e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.button)return;e.preventDefault();
  cat.value=a.dataset.filterCat;apply();document.getElementById("all-h").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})})});
 if(active())apply()}

/* ---------- article: "On this page" follows the reading position ---------- */
function toc(){
 const nav=document.querySelector(".bp-toc");if(!nav)return;
 const d=nav.querySelector("details");if(d&&matchMedia("(max-width:1000px)").matches)d.open=false;
 const links=[...nav.querySelectorAll("a[href^='#']")];const heads=links.map(a=>document.getElementById(a.getAttribute("href").slice(1))).filter(Boolean);
 if(!heads.length||!("IntersectionObserver" in window))return;
 const vis=new Set();
 const io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?vis.add(e.target):vis.delete(e.target));
  let cur=null;for(const h of heads){if(h.getBoundingClientRect().top<innerHeight*0.35)cur=h}if(!cur)cur=heads[0];
  links.forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+cur.id))},{rootMargin:"-140px 0px -55% 0px",threshold:[0,1]});
 heads.forEach(h=>io.observe(h));
 links.forEach(a=>a.addEventListener("click",()=>{if(d&&matchMedia("(max-width:1000px)").matches)d.open=false}))}

/* ---------- article: share ---------- */
function share(){
 const box=document.querySelector(".bp-share");if(!box)return;const url=box.dataset.url,title=box.dataset.title;
 const nat=box.querySelector('[data-share="native"]');if(nat&&navigator.share){nat.hidden=false;nat.addEventListener("click",()=>navigator.share({title,url}).catch(()=>{}))}
 const cp=box.querySelector('[data-share="copy"]');cp&&cp.addEventListener("click",()=>{const done=()=>{cp.classList.add("ok");cp.textContent="Link copied";setTimeout(()=>{cp.classList.remove("ok");cp.textContent="Copy link"},1600)};
  (navigator.clipboard?navigator.clipboard.writeText(url):Promise.reject()).then(done).catch(()=>{prompt("Copy this link:",url)})})}

/* ---------- live prices: refresh [[price:]] figures from the hourly /ip.json ---------- */
function prices(){const els=[...document.querySelectorAll("a.bc-price[data-ipid]")];if(!els.length)return;
 const money=c=>{c=Math.round(c);const g=Math.floor(c/1e4),s=Math.floor(c%1e4/100),k=c%100;return g?(g>=100?g.toLocaleString("en-US")+"g":g+"g"+(s?" "+s+"s":"")):s?s+"s"+(k&&s<10?" "+k+"c":""):k+"c"};
 fetch("/ip.json").then(r=>r.json()).then(ip=>{for(const a of els){const p=ip.p[a.dataset.ipid];if(!p)continue;
  const v=ip.houses.map((h,i)=>/blackwater/.test(h)?0:(p[i]&&p[i][0])||0).filter(x=>x>0).sort((x,y)=>x-y);if(!v.length)continue;
  const med=v.length%2?v[(v.length-1)/2]:(v[v.length/2-1]+v[v.length/2])/2;a.textContent=money(med)}}).catch(()=>{})}

landing();toc();share();prices();
})();
