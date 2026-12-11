// Slim header (Dec 9, Jared picked desktop A + phone A): every tab but Today gets a slim sticky bar
// (small logo and wordmark, plus a chip showing the chosen auction house) above one row of all 12 tabs.
// On phones the tabs are a strip you swipe sideways. The chip jumps to the Ruleset/Region/Faction bar.
function hdrSync(){
 const slim=state.tab!=="today";if(slim)hdrUnpin();document.body.classList.toggle("slim",slim||hdrPinned);
 let c=document.getElementById("hdrHouse");
 if(!c){const row=document.querySelector("header.top .toprow");if(!row)return;
  row.insertAdjacentHTML("beforeend",`<div data-fss id="hdrSearch"></div>`);if(window.FSS)FSS.mount(document.getElementById("hdrSearch"));
  row.insertAdjacentHTML("beforeend",`<button type="button" id="hdrHouse" class="hhouse" aria-label="Change auction house"><b></b><small></small></button>`);c=document.getElementById("hdrHouse");
  c.addEventListener("click",()=>{const el=document.querySelector(".controls");if(!el)return;const top=el.getBoundingClientRect().top+scrollY-(document.querySelector("header.top").offsetHeight+10);
   scrollTo({top:Math.max(0,top),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});el.classList.remove("hflash");void el.offsetWidth;el.classList.add("hflash");setTimeout(()=>{const s=document.getElementById("selRule");s&&s.focus({preventScroll:true})},450)})}
 const R={normal:"Normal",pvp:"PvP",rp:"RP",rppvp:"RP-PvP"};
 c.querySelector("b").textContent=`${R[state.rule]||"Normal"} · ${state.fac==="horde"?"Horde":"Alliance"} · ${(state.reg||"us").toUpperCase()}`;
 let fr="live prices";try{if(lastRef)fr="prices "+ago(lastRef)}catch(e){}c.querySelector("small").textContent=fr;
 // keep the chosen tab in view in the phone strip
 const t=document.querySelector('#tabs [aria-selected="true"]'),nav=document.getElementById("tabs");
 if(t&&nav&&nav.scrollWidth>nav.clientWidth+4){const x=t.offsetLeft-(nav.clientWidth-t.offsetWidth)/2;nav.scrollLeft=Math.max(0,x)}}
setInterval(()=>{try{hdrSync()}catch(e){}},60000);
// Today keeps the big header; once it scrolls out of view the slim bar slides in (fixed), and goes away again near the top.
let hdrPinned=false,hdrBigH=0;
function hdrUnpin(){if(!hdrPinned)return;hdrPinned=false;const b=document.body;b.classList.remove("tfix","slim");b.style.paddingTop=""}
function hdrScroll(){if(state.tab!=="today"){hdrUnpin();return}const h=document.querySelector("header.top");if(!h)return;
 if(!hdrPinned){hdrBigH=h.offsetHeight;if(scrollY>hdrBigH+40){hdrPinned=true;const b=document.body;b.style.paddingTop=hdrBigH+"px";b.classList.add("slim","tfix");hdrSync()}}
 else if(scrollY<hdrBigH){hdrUnpin()}}
addEventListener("scroll",hdrScroll,{passive:true});

// Phones: a short gold bar under the swipeable tab strip shows how far along you are; the right edge fades until the end
function tabInd(){const nav=document.getElementById("tabs"),ind=document.getElementById("tabInd");if(!nav||!ind||ind._on)return;ind._on=1;const bar=ind.firstElementChild;
 const up=()=>{const max=nav.scrollWidth-nav.clientWidth,on=max>4;ind.style.visibility=on?"visible":"hidden";nav.classList.toggle("atE",!on||nav.scrollLeft>=max-4);if(!on)return;
  const tw=ind.clientWidth,th=Math.max(16,tw*nav.clientWidth/nav.scrollWidth);bar.style.width=th+"px";bar.style.transform="translateX("+Math.min(tw-th,Math.max(0,nav.scrollLeft/max*(tw-th)))+"px)"};
 nav.addEventListener("scroll",up,{passive:true});addEventListener("resize",up);up();setTimeout(up,300)}
tabInd();
