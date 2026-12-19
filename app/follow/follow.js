// Follow Forever Stacks (Dec 18): header Follow (A) and the floating Follow button (C) on every page.
// scripts/sitefollow.js puts the profiles from site.config.json in front of this file as FZ_SOC and saves it as /assets/follow.js.
// The banner above the footer (D) is plain HTML that sitefollow.js writes into each page.
(function(){
 if(!window.FZ_SOC||!FZ_SOC.length)return;
 var PERSON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="9" cy="8" r="3.6"/><path d="M2.5 20c.6-3.6 3.3-5.6 6.5-5.6s5.9 2 6.5 5.6"/><path d="M19 8v6M16 11h6"/></svg>';
 function ic(s){return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="'+s.d+'"/></svg>'}
 function esc(t){return String(t).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
 function attrs(s,where){return 'href="'+esc(s.url)+'" target="_blank" rel="noopener me" data-fz="'+where+'" data-net="'+esc(s.key)+'"'}
 function menu(id,where,title,sub){
  return '<div class="fzm" id="'+id+'" role="menu" hidden>'+(title?'<b class="fzm-h">'+title+'</b>':'')+FZ_SOC.map(function(s){
   return '<a role="menuitem" class="fz-'+esc(s.key)+'" '+attrs(s,where)+'><span class="fz-b">'+ic(s)+'</span><span>'+esc(s.name)+'<small>'+esc(sub==="blurb"?s.blurb:s.handle)+'</small></span></a>'}).join("")+'</div>'}
 var open=null;
 function close(focus){if(!open)return;var m=document.getElementById(open.getAttribute("aria-controls"));if(m)m.hidden=true;open.setAttribute("aria-expanded","false");if(focus)open.focus();open=null}
 function toggle(btn){var was=open===btn;close(false);if(was)return;var m=document.getElementById(btn.getAttribute("aria-controls"));if(!m)return;
  m.hidden=false;btn.setAttribute("aria-expanded","true");open=btn;var a=m.querySelector("a");if(a&&btn._kb)a.focus({preventScroll:true})}
 function wire(btn){btn.addEventListener("click",function(e){e.stopPropagation();toggle(btn)});btn.addEventListener("keydown",function(e){btn._kb=(e.key==="Enter"||e.key===" ")})}
 document.addEventListener("click",function(e){if(open&&!(e.target.closest&&e.target.closest(".fzm")))close(false)});
 // a tap on plain page content fires no click on iPhones, so close on touchstart too (not on the menu or its button)
 document.addEventListener("touchstart",function(e){var t=e.target;if(open&&t.closest&&!t.closest(".fzm")&&!open.contains(t))close(false)},{passive:true});
 document.addEventListener("keydown",function(e){if(e.key==="Escape")close(true)});
 // Count follow clicks in Google Analytics (event follow_click, with where and which network)
 document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[data-fz]");if(a&&window.gtag)gtag("event","follow_click",{fz_where:a.getAttribute("data-fz"),fz_net:a.getAttribute("data-net")})});

 // A. Header: an icon row on wide screens, a Follow button that opens the menu on smaller ones. Hidden in the slim bar by CSS.
 function header(){
  var row=document.querySelector("header.top .toprow");if(!row||row.querySelector(".fzh"))return;
  var h=document.createElement("div");h.className="fzh";
  h.innerHTML='<div class="fzh-row"><span>Follow us</span>'+FZ_SOC.map(function(s){
    return '<a '+attrs(s,"header")+' aria-label="Forever Stacks on '+esc(s.name)+' ('+esc(s.handle)+')" title="'+esc(s.name)+' '+esc(s.handle)+'">'+ic(s)+'</a>'}).join("")+'</div>'+
   '<button type="button" class="fzh-btn" aria-haspopup="menu" aria-expanded="false" aria-controls="fzhMenu" aria-label="Follow Forever Stacks">'+PERSON+'<span class="fzh-t">Follow</span></button>'+menu("fzhMenu","header","","handle");
  row.insertBefore(h,row.firstChild);wire(h.querySelector(".fzh-btn"))}

 // A2. Slim tab bar (Dec 19, Jared picked A): the four circles to the left of Search, where the house chip was.
 // It goes before #hdrSearch, or at the end of the row when the app adds #hdrSearch later (then it lands after this).
 function slim(){
  var row=document.querySelector("header.top .toprow");if(!row||row.querySelector(".fzs"))return;
  var d=document.createElement("div");d.className="fzs";
  d.innerHTML=FZ_SOC.map(function(s){
   return '<a '+attrs(s,"slim")+' aria-label="Forever Stacks on '+esc(s.name)+' ('+esc(s.handle)+')" title="'+esc(s.name)+' '+esc(s.handle)+'">'+ic(s)+'</a>'}).join("")+
   // phones (Dec 19, Jared picked A): one Follow circle that opens the list of profiles, so the title can be bigger
   '<button type="button" class="fzs-btn" aria-haspopup="menu" aria-expanded="false" aria-controls="fzsMenu" aria-label="Follow Forever Stacks">'+PERSON+'</button>'+menu("fzsMenu","slim","Follow Forever Stacks","handle");
  wire(d.querySelector(".fzs-btn"));
  var q=document.getElementById("hdrSearch");if(q&&q.parentNode===row)row.insertBefore(d,q);else row.appendChild(d)}

 // C. Floating Follow button: in front of Share in the app's .fabs, or in its own corner group on the static pages
 function fab(){
  if(document.querySelector(".fzf"))return;
  var f=document.createElement("div");f.className="fzf";
  f.innerHTML='<button type="button" class="fzf-btn" aria-haspopup="menu" aria-expanded="false" aria-controls="fzfMenu" aria-label="Follow Forever Stacks">'+PERSON+'<span>Follow</span></button>'+menu("fzfMenu","float","Follow Forever Stacks","blurb");
  var fabs=document.querySelector(".fabs");
  if(fabs)fabs.insertBefore(f,fabs.firstChild);else{var g=document.createElement("div");g.className="fzfabs";g.appendChild(f);document.body.appendChild(g)}
  wire(f.querySelector(".fzf-btn"))}

 // Slim tab bar on computers (Dec 19, Jared picked B): Search is a short gold "Search" pill like Today's that widens
 // when clicked; the placeholder reads "Search" while it is short and the full hint while it is open.
 var MQ=window.matchMedia&&matchMedia("(min-width:761px)"),FULL="Search items, farms, guides",
  MQ2=window.matchMedia&&matchMedia("(min-width:1280px),(min-width:761px) and (hover:hover) and (pointer:fine)");
 function ph(){var i=document.querySelector("#hdrSearch .fss-in");if(!i)return;var slim=document.body.classList.contains("slim"),on=document.activeElement!==i&&(slim?MQ&&MQ.matches:MQ2&&MQ2.matches);i.placeholder=on?"Search":FULL}
 document.addEventListener("focusin",function(e){if(e.target.classList&&e.target.classList.contains("fss-in"))ph()});
 document.addEventListener("focusout",function(e){if(e.target.classList&&e.target.classList.contains("fss-in"))setTimeout(ph,0)});
 if(MQ&&MQ.addEventListener){MQ.addEventListener("change",ph);MQ2.addEventListener("change",ph)}
 if(window.MutationObserver)new MutationObserver(ph).observe(document.body,{attributes:true,attributeFilter:["class"]});

 function init(){header();slim();fab();ph();setTimeout(ph,600);setTimeout(ph,2000)}
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
