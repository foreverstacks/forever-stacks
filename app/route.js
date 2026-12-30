/* route.js: one real address per tab, class, spec, profession and raid, with working Back/Forward.
   On foreverstacks.com (window.FS_PATHS, set by scripts/assemble.sh) addresses are clean paths like /bis/druid/balance/.
   Anywhere else (the claude.ai preview) they stay #hash routes, still with Back/Forward.
   The route key is the same string growRoute()/curHash() use ("bis/druid/balance").
   mkroutes.js reads RSEG, rslug, R_BSPEC and rMeta from this file to prerender every page, so keep them plain data/functions. */
const RSEG={today:"",flip:"flips",prices:"prices",cons:"consumables",ench:"enchants",bis:"bis",rot:"rotations",raids:"raids",profit:"crafting-profits",classes:"classes",prof:"professions",atlas:"farm-spots",passive:"spending-guide"};
const rslug=s=>String(s).toLowerCase().replace(/'/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const R_BSPEC={"feral-cat":"Feral (cat)","feral":"Feral (bear)"};
const R_BDEF={warrior:"arms",paladin:"holy",hunter:"beast-mastery",rogue:"assassination",priest:"discipline",shaman:"elemental",mage:"arcane",warlock:"affliction",druid:"balance"};
const R_SITE="https://foreverstacks.com";
/* Page titles, descriptions and the page heading for every route. D = {CLASSES,CCLS,PROF,TRAIDS} (globals in the app, passed in by mkroutes.js). */
function rMeta(h,D){const [t,a,b]=String(h||"").split("/");const cn=id=>{const c=D.CCLS.find(x=>x[0]===id);return c?c[1]:id};
 const tc=s=>s.split("-").map(w=>w[0].toUpperCase()+w.slice(1)).join(" ");const pn=id=>{const p=D.PROF.find(x=>x.id===id);return p?p.name:tc(id)};
 const m=(title,desc,h1)=>({title,desc,h1});
 if(t==="flip")return m("WoW Forever AH Flips: Underpriced Items to Resell, Updated Hourly","Live WoW Forever auction house flips on all 24 auction houses: items listed under what they usually sell for, with buy price, sell price, profit after the AH cut and how fast each one sells.","WoW Forever auction house flips");
 if(t==="prices")return m("WoW Forever Auction House Prices: Live Item Prices, Updated Hourly","Live WoW Forever auction house prices for herbs, ore, cloth, leather, flasks and raid materials on every realm type, region and faction, with price history and what sells fastest.","WoW Forever auction house prices");
 if(t==="cons"&&a)return m(`Best ${cn(a)} Consumables in WoW Forever: Flasks, Food and Prices`,`The consumables every ${cn(a)} spec uses in WoW Forever, from must-haves to budget picks: flasks, elixirs, potions, food and buffs, with what each one does and today's auction house price.`,`${cn(a)} consumables`);
 if(t==="cons")return m("WoW Forever Consumables by Class: Flasks, Elixirs, Food and Live Prices","The best consumables for every WoW Forever class and spec, with budget picks and live auction house prices.","Consumables by class");
 if(t==="ench"&&a&&b){const sp=R_BSPEC[b]||tc(b),nm=`${sp} ${cn(a)}`;return m(`Best ${nm} Enchants in WoW Forever: Every Slot With Live Costs`,`The best enchant for every slot on a WoW Forever ${nm}, with a cheaper pick for each slot, the three to enchant first and what each one costs in materials at today's auction house prices.`,`${nm}: Best Enchants`)}
 if(t==="ench"&&a)return m(`Best ${cn(a)} Enchants in WoW Forever: Every Slot With Live Costs`,`The best enchant for every slot on a WoW Forever ${cn(a)}, by spec, with budget options and what each one costs in materials at today's auction house prices.`,`${cn(a)} enchants`);
 if(t==="ench")return m("WoW Forever Enchants by Class: Best Enchant Every Slot With Live Costs","The best enchant for every slot for each WoW Forever class and spec, with material costs at live auction house prices.","Enchants by class");
 if(t==="bis"&&a&&b){const sp=R_BSPEC[b]||tc(b),nm=`${sp} ${cn(a)}`;return m(`${nm} BiS in WoW Forever: Pre-Raid and Tier 1 Gear`,`${nm} best in slot gear for WoW Forever: the best item and the next best choices for every slot, before raids and for Tier 1, with where each one drops.`,`${nm}: Best in Slot Gear`)}
 if(t==="bis")return m("WoW Forever BiS Lists: Best in Slot Gear for All 28 Specs","Pre-raid and Tier 1 best in slot gear for every WoW Forever class and spec, with the best item and the next best choices per slot.","Best in slot lists");
 if(t==="rot")return rotMeta(h,m,cn);
 if(t==="raids"&&a&&D.TRAIDS[a]){const R=D.TRAIDS[a];return m(`${R.n} WoW Forever Raid Guide: Bosses, Loot and Entrance`,`${R.n} in WoW Forever: ${R.sz}-player raid with ${R.bosses.length} boss${R.bosses.length>1?"es":""}. Entrances with /way coordinates, bosses, known loot, weekly reset and what to bring.`,`${R.n} raid guide`)}
 if(t==="raids")return m("WoW Forever Raids: Barrow Deeps, Hyjal Summit and Onyxia's Lair","The WoW Forever Tier 1 raids: sizes, bosses, entrances, attunement, reset times and what each one drops.","Tier 1 raids");
 if(t==="profit"&&a)return m(`WoW Forever ${pn(a)} 1-300: Cheapest Leveling and Best Profits`,`Plan ${pn(a)} in WoW Forever at live auction house prices: the cheapest recipes to level 1-300, what you can sell along the way and which crafts make a profit right now.`,`${pn(a)} profit planner`);
 if(t==="profit")return m("WoW Forever Crafting Profits: Cheapest Profession Leveling and What to Craft for Gold","Level any WoW Forever profession for the least gold and find which crafts make a profit, using live auction house prices.","Profit Assistant");
 if(t==="classes"&&a&&D.CLASSES.some(c=>c.id===a)){const C=D.CLASSES.find(c=>c.id===a);const S=b&&C.specs.find(s=>rslug(s.name)===b);
  if(S)return m(`${S.name} ${C.name} Gold Farming Guide for WoW Forever: Best Methods`,`How a ${S.name} ${C.name} makes gold in WoW Forever: the best farms and methods for ${S.name}, where to go, what you need and what each one earns an hour.`,`${S.name} ${C.name}: Gold Guide`);
  return m(`WoW Forever ${C.name} Gold Farming Guide: ${C.methods.length} Methods by Spec`,`How a ${C.name} makes gold in WoW Forever: ${C.methods.length} methods for ${C.specs.map(s=>s.name).join(", ")}, with where to go, what you need and what each one earns an hour.`,`${C.name} gold farming guide`)}
 if(t==="classes")return m("WoW Forever Class Gold Guides: Best Gold Farms for Every Class and Spec","The best way to make gold in WoW Forever for every class: Warrior, Paladin, Hunter, Rogue, Priest, Shaman, Mage, Warlock and Druid, by spec.","Class gold guides");
 if(t==="prof"&&a)return m(`WoW Forever ${pn(a)} Guide 1-300: Trainers, Route and Gold`,`Level ${pn(a)} from 1 to 300 in WoW Forever: every trainer for Alliance and Horde with /way coordinates, the fastest leveling steps, what to buy, Forever changes and how ${pn(a)} makes gold.`,`${pn(a)} 1-300 guide`);
 if(t==="prof")return m("WoW Forever Profession Guides 1-300: Every Profession, Trainers and Gold","Leveling guides for all 12 WoW Forever professions from 1 to 300, with trainers for both factions, shopping lists and how each one makes gold.","Profession guides 1-300");
 if(t==="atlas")return m("WoW Forever Gold Farming Map: Spots, /way Coordinates, Gold per Hour","An interactive map of every WoW Forever gold farming spot from level 10 to 60 and dungeons: real zone maps, /way coordinates, what drops, and gold per hour priced on your auction house. The Farm finder picks the best farm for your character.","WoW Forever farm spots");
 if(t==="passive")return m("WoW Forever Spending Guide: Raid Costs, Mount Costs and Gold Tips","What WoW Forever really costs: a raid night consumables planner at live prices, one-time costs like mounts and training, and the gold rules that save the most.","WoW Forever spending guide");
 return m("Forever Stacks: WoW Forever Gold Making, Class Guides & Live AH Prices","The best WoW Forever gold farming resources, class tools and tips, profession guides, and live AH prices on all 24 auction houses, plus AH flips, BiS gear, consumables and enchants.","WoW Forever Gold Making, Class Guides and Live AH Prices")}
/* Rotations & Talents pages (app/rot/live.js lists the guides that exist; mkroutes.js loads it next to this file) */
const ROT_SUF={dps:"Talents and Rotation",heal:"Talents and Healing Priorities",tank:"Talents and Threat Rotation",farm:"Talents and Pull Routine",level:"Talents Level by Level"};
function rotKey(h){const R=typeof ROT_LIVE!=="undefined"?ROT_LIVE:{};const [,a,b,c]=String(h||"").split("/");if(!a||!b)return null;
 if(c)return R[a+"/"+b+"/"+c]?a+"/"+b+"/"+c:null;return Object.keys(R).find(k=>k.startsWith(a+"/"+b+"/"))||null}
function rotMeta(h,m,cn){const R=typeof ROT_LIVE!=="undefined"?ROT_LIVE:{};const a=String(h).split("/")[1];const k=rotKey(h);
 if(k){const [ti,de,fm,sn,cl,an]=R[k];return m(`${sn} ${cl} ${an} Guide for WoW Forever: ${ROT_SUF[fm]||"Talents and Rotation"}`,de,`${ti.replace(`${sn} ${cl} `,`${sn} ${cl}: `)} for WoW Forever`)}
 if(a){const n=cn(a);const G=Object.keys(R).filter(x=>x.startsWith(a+"/"));
  return m(`WoW Forever ${n} Talent Builds and Rotations by Spec`,G.length?`${n} talent builds and rotation guides for WoW Forever: ${G.map(x=>R[x][3]+" "+R[x][5]).join(", ")}, with interactive talent trees, priorities, level-by-level talents and the mistakes to avoid.`:`${n} talent builds and rotation guides for WoW Forever, with interactive talent trees and priorities checked against the live game.`,`${n} talents and rotations`)}
 return m("WoW Forever Rotations and Talent Builds: Guides by Class, Spec and Activity","Interactive WoW Forever talent trees and rotation guides by class, spec and activity: raid DPS priorities, healer decisions, leveling talents level by level and AoE farming, checked against Forever's game data.","Rotations and talent builds")}
/* route key -> address */
function hToPath(h){const [t,a,b,c,d]=String(h||"").split("/");const seg=RSEG[t];if(!seg)return "/";
 if(t==="rot"&&d)return "/"+seg+"/"+[a,b,c].filter(Boolean).map(x=>x+"/").join("")+"?build="+encodeURIComponent(d);
 if(t==="raids")return "/raids/"+(a&&TRAIDS[a]?rslug(TRAIDS[a].n)+"/":"");
 if(t==="profit")return "/crafting-profits/"+(a?a+"/":"")+(b&&b!=="1-300"?"?skill="+b:"");
 if(t==="atlas")return "/farm-spots/"+(a?"#"+a:"");
 return "/"+seg+"/"+[a,b,t==="rot"?c:""].filter(Boolean).map(x=>x+"/").join("")}
/* address -> route key ("today" for /; null = not an app page) */
function pathToH(pathname,search,hash){const p=String(pathname||"/").split("/").filter(Boolean);const s=p[0]||"";
 const t=Object.keys(RSEG).find(k=>RSEG[k]===s);if(t==null)return null;if(t==="today")return "today";
 let a=p[1]||"",b=p[2]||"",c=t==="rot"?p[3]||"":"";
 if(t==="rot"&&c){const m=/[?&]build=([a-z0-9-]+)/.exec(search||"");if(m)c+="/"+m[1]}
 if(t==="raids"&&a){const id=Object.keys(TRAIDS).find(k=>rslug(TRAIDS[k].n)===a);a=id||""}
 if(t==="profit"){const m=/[?&]skill=(\d+-\d+)/.exec(search||"");b=m?m[1]:""}
 if(t==="atlas"){a=String(hash||"").slice(1);if(/^google_/.test(a))a="";b=""} /* #google_vignette is the ad's, not a farm spot */
 return [t,a,b,c].filter(Boolean).join("/")}
const PATHS=typeof window!=="undefined"&&window.FS_PATHS===true;
const rHref=h=>PATHS?hToPath(h):"#"+h;
const rUrl=h=>PATHS?location.origin+hToPath(h):baseUrl()+"#"+h;
function rHere(){return PATHS?pathToH(location.pathname,location.search,location.hash):decodeURIComponent(location.hash.slice(1))||"today"}
function rAddr(h){return PATHS?hToPath(h):"#"+h}
function rHead(h){const M=rMeta(h,{CLASSES,CCLS,PROF,TRAIDS});document.title=M.title;const q=s=>document.querySelector(s);
 const d=q('meta[name="description"]');if(d)d.content=M.desc;
 if(PATHS){const u=R_SITE+hToPath(h).replace(/[?#].*$/,"");const c=q('link[rel="canonical"]');if(c)c.href=u;const o=q('meta[property="og:url"]');if(o)o.content=u;
  const ot=q('meta[property="og:title"]');if(ot)ot.content=M.title;const od=q('meta[property="og:description"]');if(od)od.content=M.desc}}
/* Enchants page for a class: the spec picked last time, else the same default spec as BiS Gear */
const enchH=c=>{const k=store.get("espec:"+c,"");return "ench/"+c+"/"+(ESPK.some(x=>x.c===c&&x.k===k)?k:R_BDEF[c]||"")};
const bisH=c=>{const k=store.get("bspec:"+c,"");return "bis/"+c+"/"+(k&&k.split("/")[0]===c?k.split("/")[1]:R_BDEF[c]||"")};
/* The route a tab button leads to, keeping the class/spec/profession picked last time */
function tabH(t){const was=state.tab;state.tab=t;let h=t;try{h=curHash()}catch(_){}state.tab=was;return h}
/* Called after anything that may change the page (it replaces the old syncHash). A new address adds a history entry; a change of ?skill= or #spot only replaces it. */
let rLast=null,rY=0; /* rY: scroll position when the click that leaves a page happened (handlers may scroll before navSync runs) */
const rPage=h=>{const [t,a]=String(h||"").split("/");return t==="profit"?t+"/"+(a||""):t==="atlas"?t:t==="rot"?String(h||"").split("/").slice(0,4).join("/"):String(h||"")};
/* Scroll rule (Dec 15, owner): a click that opens another tab starts at the top of that tab; Back and Forward return
   to where you were on that page (rRestore). Clicks inside one tab (a class, a spec, a raid) keep the scroll, and links
   that jump to a spot on another tab (a farm card, the Farm finder) scroll there themselves. */
const rTab=h=>String(h||"").split("/")[0];
function rTop(){rStop();try{scrollTo({top:0,left:0,behavior:"instant"})}catch(_){scrollTo(0,0)}}
function navSync(){let h;try{h=curHash()}catch(_){return}if(h===rLast)return;const to=rAddr(h);
 const newTab=rLast!==null&&rTab(h)!==rTab(rLast);
 try{if(rLast!==null&&rPage(h)!==rPage(rLast)){history.replaceState({y:rY},"");history.pushState({y:0},"",to)}else history.replaceState({y:(history.state&&history.state.y)||0},"",to)}catch(_){}
 if(newTab&&Math.abs(scrollY-rY)<2)rTop();
 rLast=h;rHead(h)}
/* Back/Forward: the page may still be filling in (images, data that loads late), so keep trying for a moment until the
   page is tall enough to reach the old spot. Stops as soon as the reader scrolls or touches the page. */
let rRT=0;
function rStop(){if(rRT){cancelAnimationFrame(rRT);rRT=0}}
function rRestore(y){rStop();const t0=performance.now();
 const go=()=>{try{scrollTo({top:y,left:0,behavior:"instant"})}catch(_){scrollTo(0,y)}
  if(Math.abs(scrollY-y)<2&&performance.now()-t0>250||performance.now()-t0>2500){rRT=0;return}rRT=requestAnimationFrame(go)};
 rRT=requestAnimationFrame(go)}
if(typeof window!=="undefined")["wheel","touchstart","keydown","mousedown"].forEach(ev=>window.addEventListener(ev,rStop,{passive:true,capture:true}));
function routeStart(){let h=rHere();
 if(PATHS&&h==="today"&&location.hash.length>1){const legacy=decodeURIComponent(location.hash.slice(1));if(VIEWS[legacy.split("/")[0]])h=legacy} /* old #links shared before Dec 7 */
 if(h==null)h="today";
 try{if(PATHS)history.scrollRestoration="manual"}catch(_){}
 return h}
function routeGo(h){if(!h||h==="today"){state.tab="today";return}
 const [t,a]=h.split("/");if(t==="classes"&&!a){state.cls="all";state.cspec="all"}
 growRoute(h)}
/* Google's full-screen vignette ads (AdSense auto ads) take over clicks on same-site links, because they expect each link to load a new page.
   Our tabs and pickers only switch the view, so Chrome could swallow a tab click until the page was refreshed (Dec 12, owner).
   data-google-vignette="false" (Google's own opt-out) keeps every in-app link out of it; real page loads (farm, zone and item pages) still show vignettes. */
/* draggable=false: tabs and pickers are links with an icon inside, and in desktop browsers a click where the mouse moves a hair
   starts dragging the icon instead, so no click happens (the CSS in tabs.css does the same where JS hasn't run yet). */
function rLinks(){document.querySelectorAll('a[data-nav]:not([data-google-vignette])').forEach(a=>a.setAttribute("data-google-vignette","false"));
 document.querySelectorAll('a[data-nav]:not([draggable]),a[data-nav] img:not([draggable])').forEach(x=>x.setAttribute("draggable","false"))}
function routeInit(){rLast=null;navSync();
 rLinks();try{new MutationObserver(rLinks).observe(document.body,{childList:true,subtree:true})}catch(_){}
 window.addEventListener("popstate",e=>{if(/^#google_/.test(location.hash))return;const h=rHere();if(h==null||h===rLast)return;routeGo(h);rLast=h;render();rHead(h);rRestore((e.state&&e.state.y)||0)});
 if(!PATHS)window.addEventListener("hashchange",()=>{if(/^#google_/.test(location.hash))return;const h=rHere();if(h===rLast)return;routeGo(h);rLast=h;render();rHead(h)});
 /* Links that switch pages inside the app: keep the click in the app (Ctrl/Cmd-click still opens a new tab) */
 document.addEventListener("click",e=>{rY=scrollY;const a=e.target.closest&&e.target.closest("a[data-nav]");if(!a||a.hasAttribute("data-ext")||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault()},true)}
