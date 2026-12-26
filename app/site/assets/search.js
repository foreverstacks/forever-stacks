// Site search: one box in the header that finds items (with today's price on your auction house), recipes, farm spots and guides.
// Index: /search.json (scripts/searchindex.js, built at deploy). Prices: /ip.json (rewritten hourly by the price job).
// Mounts into every [data-fss] element; the app's header (app/hdr.js) adds one and calls FSS.mount.
(function(){
if(window.FSS)return;
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const get=k=>{try{const v=localStorage.getItem("fgl:"+k);return v==null?null:JSON.parse(v)}catch(e){return null}};
const money=c=>{c=Math.round(c||0);if(c<=0)return"";const g=Math.floor(c/1e4),s=Math.floor(c%1e4/100),k=c%100;return g?`${g.toLocaleString("en-US")}g${g<100&&s?" "+s+"s":""}`:s?`${s}s${k?" "+k+"c":""}`:`${k}c`};
const num=n=>Math.round(n).toLocaleString("en-US");
const QC=["#9d9d9d","#ffffff","#1eff00","#0070dd","#a335ee","#ff8000"];
const SVG={q:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M16.5 16.5L21 21" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
 pin:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" fill="currentColor"/></svg>',
 doc:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2h9l5 5v15H6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 12h8M9 16h8M9 8h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'};
let IDX=null,IP=null,LOAD=null;
const norm=s=>String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[’']/g,"").replace(/[^a-z0-9]+/g," ").trim();
function load(){if(!LOAD)LOAD=Promise.all([fetch("/search.json").then(r=>r.json()),fetch("/ip.json?h="+Math.floor(Date.now()/36e5)).then(r=>r.json()).catch(()=>null)]).then(([a,b])=>{
 IDX={it:a.it.map((r,i)=>({k:"it",n:r[1],h:norm(r[1]),u:"/item/"+r[2]+"/",id:r[0],q:r[3],ic:r[4],rank:i})),
  rc:a.rc.map(r=>({k:"rc",n:r[0],h:norm(r[0]),sub:`${r[1]} ${r[2]}`,u:r[3],ic:r[4],q:r[5]})),
  fm:a.fm.map(r=>({k:"fm",n:r[0],h:norm(r[0]),x:norm(r[3]||""),sub:r[1],u:r[2]})),
  pg:a.pg.map(r=>({k:"pg",n:r[0],h:norm(r[0]),sub:r[1],u:r[2]}))};IP=b}).catch(()=>{LOAD=null});return LOAD}
// every word must appear; whole-name and word-start matches rank first
function score(e,ws,q){let s=0;const h=e.h;
 for(const w of ws){const i=h.indexOf(w);if(i<0){if(e.x&&e.x.indexOf(w)>=0){s+=2;continue}return 0}s+=i===0?6:h[i-1]===" "?4:1}
 if(h===q)s+=40;else if(h.startsWith(q))s+=14;return s-h.length/60}
function find(qs){const q=norm(qs),ws=q.split(" ").filter(Boolean);if(!ws.length)return null;
 const top=(L,n,bonus)=>L.map(e=>[e,score(e,ws,q)]).filter(x=>x[1]>0).map(x=>[x[0],x[1]+(bonus?bonus(x[0]):0)]).sort((a,b)=>b[1]-a[1]).slice(0,n).map(x=>x[0]);
 return[["Items",top(IDX.it,5,e=>4*(1-e.rank/500))],["Crafting",top(IDX.rc,3)],["Farm spots",top(IDX.fm,3)],["Guides and pages",top(IDX.pg,4)]].filter(g=>g[1].length)}
function house(){const r=get("rule")||"normal",f=["horde","blackwater"].includes(get("fac"))?get("fac"):"alliance",g=get("reg")==="eu"?"eu":"us";return`${r}-${f}-${g}`}
function hname(){const [r,f,g]=house().split("-");return`${{normal:"Normal",pvp:"PvP",rp:"RP",rppvp:"RP-PvP"}[r]||"Normal"} ${f[0].toUpperCase()+f.slice(1)} ${g.toUpperCase()}`}
function icon(ic){if(!ic)return'<span class="fss-i none"></span>';const pa=ic[0]==="p",n=+ic.slice(1),c=pa?32:24;return`<span class="fss-i${pa?" pa":""}" style="--x:${n%c};--y:${Math.floor(n/c)}"></span>`}
function row(e,i){let ic,sub=esc(e.sub||""),right="";
 if(e.k==="it"){ic=icon(e.ic);const hx=IP&&IP.houses?IP.houses.indexOf(house()):-1,p=hx>=0&&IP.p[e.id]&&IP.p[e.id][hx];sub=p&&p[2]?num(p[2])+" sold a day":"Auction house price";right=p&&p[0]?`<b class="fss-p">${money(p[0])}</b>`:""}
 else if(e.k==="rc")ic=icon(e.ic);else if(e.k==="fm")ic=`<span class="fss-i g">${SVG.pin}</span>`;else ic=`<span class="fss-i g">${SVG.doc}</span>`;
 const col=e.k==="it"||e.k==="rc"?` style="color:${QC[e.q??1]||"#fff"}"`:"";
 return`<a class="fss-r" role="option" id="fss-o${i}" href="${esc(e.u)}">${ic}<span class="fss-t"><b${col}>${esc(e.n)}</b><small>${sub}</small></span>${right}</a>`}
const TRY=["Arcanite Bar","Devilsaur","Black Lotus","Fire Mage","Stratholme","Mooncloth"];
function mount(root){if(root.dataset.fssOn)return;root.dataset.fssOn=1;root.classList.add("fss");if(root.dataset.fss==="compact")root.classList.add("compact");
 root.innerHTML=`<button type="button" class="fss-btn" aria-label="Search">${SVG.q}<span class="fss-bl">Search</span><kbd class="fss-bk">/</kbd></button><div class="fss-box"><span class="fss-ic">${SVG.q}</span><input type="search" class="fss-in" placeholder="Search items, farms, guides" aria-label="Search the site" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="false" aria-autocomplete="list"><kbd class="fss-k">/</kbd><button type="button" class="fss-x" aria-label="Close search">✕</button><div class="fss-dd" role="listbox" hidden></div></div>`;
 const inp=root.querySelector(".fss-in"),dd=root.querySelector(".fss-dd");let sel=-1,last="",tm=0;
 const box=root.querySelector(".fss-box");let sheet=null;
 // phones, and headers too narrow for a box (data-fss="compact"): the box opens in a sheet at the top of the screen,
 // moved under <body> so no header filter or transform can trap its fixed position
 const close=()=>{dd.hidden=true;inp.setAttribute("aria-expanded","false");if(sheet){root.appendChild(box);sheet.remove();sheet=null;root.classList.remove("open");document.documentElement.classList.remove("fss-lock","fss-open")}};
 // Dec 19 (owner picked A): the gold bar grows across the header row at the button's height, with the drop-down card under it; no blackout
 const open=()=>{if(sheet)return;const r=btn.getBoundingClientRect(),y=Math.max(6,Math.round(r.top+r.height/2-22));sheet=document.createElement("div");sheet.className="fss fss-sheet";sheet.style.setProperty("--fss-y",y+"px");sheet.appendChild(box);document.body.appendChild(sheet);root.classList.add("open");document.documentElement.classList.add("fss-lock","fss-open");
  sheet.addEventListener("click",e=>{if(e.target===sheet){inp.value="";close()}});inp.focus();load();draw()};
 const opts=()=>[...dd.querySelectorAll(".fss-r")];
 const mark=i=>{const L=opts();if(!L.length)return;sel=(i+L.length)%L.length;L.forEach((a,j)=>a.classList.toggle("on",j===sel));L[sel].scrollIntoView({block:"nearest"});inp.setAttribute("aria-activedescendant",L[sel].id)};
 function draw(){const v=inp.value.trim();sel=-1;
  if(!IDX){dd.innerHTML='<p class="fss-m">Loading…</p>';dd.hidden=false;load().then(draw);return}
  if(!v){dd.innerHTML=`<p class="fss-m">Try ${TRY.map(t=>`<button type="button" class="fss-try">${t}</button>`).join(" ")}</p>`;dd.hidden=false;inp.setAttribute("aria-expanded","true");return}
  const G=find(v);let i=0;
  dd.innerHTML=G&&G.length?G.map(([h,L])=>`<div class="fss-g">${h}</div>${L.map(e=>row(e,i++)).join("")}`).join("")+`<p class="fss-h"><span>↑↓ to move · Enter to open</span><span>Prices on ${esc(hname())}</span></p>`:`<p class="fss-m">Nothing found for “${esc(v)}”. Try an item, a zone, a class or a profession.</p>`;
  dd.hidden=false;inp.setAttribute("aria-expanded","true");if(G&&G.length)mark(0);
  clearTimeout(tm);if(v.length>2&&v!==last)tm=setTimeout(()=>{last=v;try{window.gtag&&gtag("event","search",{search_term:v})}catch(e){}},1500)}
 inp.addEventListener("focus",()=>{load();draw()});inp.addEventListener("input",draw);
 inp.addEventListener("keydown",e=>{if(e.key==="ArrowDown"){e.preventDefault();mark(sel+1)}else if(e.key==="ArrowUp"){e.preventDefault();mark(sel-1)}
  else if(e.key==="Enter"){const a=opts()[sel<0?0:sel];if(a){e.preventDefault();location.href=a.href}}else if(e.key==="Escape"){inp.blur();close()}});
 dd.addEventListener("mousedown",e=>{if(e.target.closest(".fss-try"))e.preventDefault()});
 dd.addEventListener("click",e=>{const t=e.target.closest(".fss-try");if(t){inp.value=t.textContent;draw();inp.focus()}});
 // iPhone (Dec 19): open on touchend too, so a tap always opens the search even if Safari swallows the click;
 // open() ignores the second call when the click follows
 const btn=root.querySelector(".fss-btn");btn.addEventListener("click",open);
 btn.addEventListener("touchend",e=>{if(getComputedStyle(btn).display==="none")return;e.preventDefault();open()},{passive:false});
 root.querySelector(".fss-x").addEventListener("click",()=>{inp.value="";close()});
 document.addEventListener("click",e=>{if(!sheet&&!root.contains(e.target))close()})}
function all(){document.querySelectorAll("[data-fss]").forEach(mount)}
document.addEventListener("keydown",e=>{if(e.key!=="/"||e.ctrlKey||e.metaKey||e.altKey)return;const t=e.target;if(t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)))return;
 const i=[...document.querySelectorAll(".fss-in")].find(x=>x.offsetParent);if(i){e.preventDefault();i.focus();return}
 const b=[...document.querySelectorAll(".fss-btn")].find(x=>x.offsetParent);if(b){e.preventDefault();b.click()}});
window.FSS={mount,all};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",all);else all();
})();
