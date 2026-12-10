// The app header on static pages (scripts/statichead.js puts it there): fills the auction house chip from the saved
// choice, makes it jump to the page's own ruleset/faction picker (or open the app), and keeps the lit tab in view on phones.
(function(){
const get=k=>{try{const v=localStorage.getItem("fgl:"+k);return v==null?null:JSON.parse(v)}catch(e){return null}};
const R={normal:"Normal",pvp:"PvP",rp:"RP",rppvp:"RP-PvP"};
const chip=document.getElementById("hdrHouse");
function fill(){if(!chip)return;const f=get("fac");chip.querySelector("b").textContent=`${R[get("rule")]||"Normal"} · ${f==="horde"?"Horde":f==="blackwater"?"Blackwater":"Alliance"} · ${(get("reg")==="eu"?"eu":"us").toUpperCase()}`;
 chip.querySelector("small").textContent=document.querySelector(".ipick")?"change auction house":"live prices"}
if(chip){fill();chip.addEventListener("click",()=>{const p=document.querySelector(".ipick");if(!p){location.href="/";return}
 const top=p.getBoundingClientRect().top+scrollY-(document.querySelector("header.top").offsetHeight+16);
 scrollTo({top:Math.max(0,top),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
 const box=p.closest(".card")||p;box.classList.remove("hflash");void box.offsetWidth;box.classList.add("hflash");setTimeout(()=>{const s=p.querySelector("select");s&&s.focus({preventScroll:true})},450)});
 document.addEventListener("change",e=>{if(e.target.closest&&e.target.closest(".ipick"))setTimeout(fill,0)})}
const t=document.querySelector('#tabs [aria-selected="true"]'),nav=document.getElementById("tabs");
if(t&&nav&&nav.scrollWidth>nav.clientWidth+4)nav.scrollLeft=Math.max(0,t.offsetLeft-(nav.clientWidth-t.offsetWidth)/2);
})();
