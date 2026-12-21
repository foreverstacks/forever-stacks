/* ---------- Forever Stacks: My characters, Today, Farm finder, gold goals, cooldown timers, Raids, sharing ----------
   Injected inside app.js's block (after pas.js), so it sees state, store, FARMS, CLASSES and the price helpers.
   Nothing here runs at load except constants; growInit() is called from app.js once state exists. */
TABIMG.today=GIMG.today;TABIMG.raids=GIMG.raids;
const ART_URL="https://claude.ai/artifact/BkA6sPDUJ6DHA6V1V8asDZ";
const baseUrl=()=>/(^|\.)foreverstacks\.com$/.test(location.hostname)?location.origin+"/":ART_URL;
const RAIDOPEN=Date.parse("2026-12-09T23:00:00Z"); // Dec 9, 3:00 PM Pacific
const HOMEZ={alliance:["Elwynn Forest","Dun Morogh","Teldrassil","Darkshore","Loch Modan","Westfall"],horde:["Durotar","Mulgore","Tirisfal Glades","The Barrens","Silverpine Forest"]};
const PRIM=["mining","herbalism","skinning","alchemy","blacksmithing","enchanting","engineering","leatherworking","tailoring"],SECP=["cooking","fishing","firstaid"];
const pname=id=>(PROF.find(p=>p.id===id)||{name:id}).name;
const slug=s=>String(s).toLowerCase().replace(/\([^)]*\)/g,m=>m.replace(/[()]/g,"")).replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const G={scrollTo:null,dc:{},sess:1,opt:{group:false,craft:false,enemy:false},more:false,rlvl:1};
const SHI=`<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><circle cx="18" cy="5" r="3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="6" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="18" cy="19" r="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4" stroke="currentColor" stroke-width="2"/></svg>`;
const DCI=`<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M19.3 5.3A16.6 16.6 0 0 0 15.2 4l-.5 1a15.3 15.3 0 0 0-5.4 0l-.5-1a16.5 16.5 0 0 0-4.1 1.3C2.1 9.2 1.4 13 1.7 16.8a16.7 16.7 0 0 0 5 2.5l1.1-1.7a10.7 10.7 0 0 1-1.7-.8l.4-.3a11.9 11.9 0 0 0 10.2 0l.4.3c-.5.3-1.1.6-1.7.8l1.1 1.7a16.6 16.6 0 0 0 5-2.5c.4-4.4-.7-8.2-2.9-11.5zM8.7 14.5c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2zm6.6 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2z"/></svg>`;
const gimg=(k,c)=>`<span class="slot wi ${c||""}"><img src="${GIMG[k]}" alt="" width="48" height="48" decoding="async"></span>`;
const shareBtn=(hash,title,cls)=>`<button type="button" class="g-shr ${cls||""}" data-share="${esc(hash)}" data-stitle="${esc(title)}" title="Share a link to this" aria-label="Share a link: ${esc(title)}">${SHI}<span>Share</span></button>`;
const dcBtn=(key,text,label)=>{G.dc[key]=text;return `<button type="button" class="g-dc" data-dcopy="${esc(key)}" title="Copy as text to paste in Discord">${DCI}<span>${esc(label||"Copy for Discord")}</span></button>`};
const fmtWhen=ts=>new Date(ts).toLocaleString([],{weekday:"short",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"});
function dur(ms,short){if(ms<=0)return "now";const m=Math.round(ms/6e4),d=Math.floor(m/1440),h=Math.floor(m%1440/60),mm=m%60;
 if(short)return d?`${d}d ${h}h`:h?`${h}h ${mm}m`:`${mm}m`;return d?`${d} day${d>1?"s":""} ${h} h`:h?`${h} h ${mm} min`:`${mm} min`}
const until=(ts,short)=>`<span data-until="${ts}"${short?' data-short="1"':""}>${dur(ts-Date.now(),short)}</span>`;
function tzOff(tz,d){const p=x=>Date.parse(d.toLocaleString("en-US",{timeZone:x}));return (p(tz)-p("UTC"))/36e5}
function nextReset(reg){const now=new Date(),[wd,h,tz]=reg==="eu"?[3,5,"Europe/Paris"]:[2,7,"America/Los_Angeles"];
 const d=new Date(now);d.setUTCHours(h-tzOff(tz,now),0,0,0);d.setUTCDate(d.getUTCDate()+((wd-d.getUTCDay()+7)%7));if(d<=now)d.setUTCDate(d.getUTCDate()+7);return +d}

/* ---------- My characters ---------- */
const chars=()=>store.get("chars",[]);
const saveChars=L=>store.set("chars",L);
function curChar(){const L=chars(),id=store.get("char",null);return L.find(c=>c.id===id)||L[0]||null}
function putChar(c){const L=chars();const i=L.findIndex(x=>x.id===c.id);if(i<0)L.push(c);else L[i]=c;saveChars(L);store.set("char",c.id)}
function newChar(){const cls=state.cls&&state.cls!=="all"?state.cls:"warrior";return{id:"c"+Date.now().toString(36),name:"",lvl:60,cls,spec:(CLASSES.find(c=>c.id===cls)||CLASSES[0]).specs[0].name,fac:state.fac,rule:state.rule,reg:state.reg,profs:[],sec:[],goal:null,cds:{}}}
const clsObj=id=>CLASSES.find(c=>c.id===id)||CLASSES[0];
const specOf=c=>{const C=clsObj(c.cls);return C.specs.some(s=>s.name===c.spec)?c.spec:C.specs[0].name};
const bisKey=(cls,sp)=>cls+"/"+(sp==="Feral"?"feral-cat":slug(sp));
function pspecIdx(cls,sp){const L=CSPEC.filter(s=>s.c===cls);const i=L.findIndex(s=>s.s.split(/, | and /).includes(sp)||s.s===sp);return i<0?0:i}
const lvlBr=l=>l>=60?"60":l>=50?"50":l>=40?"40":l>=30?"30":l>=20?"20":"10";
const ccolor=id=>{const c=CCLS.find(x=>x[0]===id);return c?(c[2]==="#FFFFFF"?"#f3f3f3":c[2]):"var(--gold)"};
function applyChar(c){if(!c)return;const sp=specOf(c);
 Object.assign(state,{fac:c.fac,rule:c.rule,reg:c.reg,cls:c.cls,cspec:sp,type:"all",ccls:c.cls,ecls:c.cls,bcls:c.cls,pcls:c.cls,pspec:pspecIdx(c.cls,sp),atype:lvlBr(c.lvl)});
 ["fac","rule","reg","cls","ccls","ecls","bcls","pcls","pspec"].forEach(k=>store.set(k,state[k]));store.set("bspec:"+c.cls,bisKey(c.cls,sp));
 const p=c.profs.find(x=>!["mining","herbalism","skinning"].includes(x))||c.profs[0];if(p){state.prof=p;store.set("prof",p)}}
const charLine=c=>`${c.lvl} ${specOf(c)} ${clsObj(c.cls).name}`;
const houseLine=c=>`${RL[c.rule]} ${c.fac==="horde"?"Horde":"Alliance"} ${c.reg==="eu"?"EU":"US"}`;
/* The character chip and switcher live on the Today page (Dec 7: Jared moved setup out of the header controls). */
function chipHtml(){const c=curChar();if(!c)return "";const others=chars().filter(x=>x.id!==c.id);
 return `<button type="button" id="charChip" class="g-chip" data-gchar style="--cc:${ccolor(c.cls)}" aria-label="Edit your character">${cic(c.cls)}<span class="g-chipt"><b>${esc(c.name||"My character")}</b><small>${esc(charLine(c))} · ${esc(c.profs.map(pname).join(" and ")||"no professions set")}</small></span><span class="g-chipe">Edit</span></button>
 <div id="charQuick" class="g-quick" role="group" aria-label="Switch character">${others.slice(0,6).map(x=>`<button type="button" data-gswitch="${x.id}" style="--cc:${ccolor(x.cls)}" title="Switch to ${esc(x.name||"Unnamed")} (${esc(charLine(x))})" aria-label="Switch to ${esc(x.name||"Unnamed")}">${cic(x.cls)}<span>${esc((x.name||"?").slice(0,12))}</span></button>`).join("")}<button type="button" class="g-qadd" data-gnew title="Add another character" aria-label="Add another character">+</button><button type="button" class="g-qall" data-gall>View all characters${chars().length>1?` (${chars().length})`:""}</button></div>`}
function renderChip(){const s=$("#charSlot");if(s)s.innerHTML=chipHtml();renderBar()}
/* Market bar character button (Dec 7: Jared, every character owns its ruleset, region and faction). */
function renderBar(){const b=$("#barChar");if(!b)return;setbarSync();const c=curChar(),n=chars().length;
 b.style.setProperty("--cc",c?ccolor(c.cls):"var(--gold)");
 b.innerHTML=c?`${cic(c.cls)}<span><b>${esc(c.name||"My character")}</b><small>${n>1?`View all ${n} characters`:"View characters"}</small></span>`:`<span><b>No character yet</b><small>Set one up</small></span>`;
 b.setAttribute("aria-label",c?`Characters: playing ${c.name||"my character"}. View all characters`:"Set up your character")}
/* The bar's ruleset, region or faction moved: the active character moves with it so it stays the source of truth. */
function charHouse(){const c=curChar();if(!c||(c.fac===state.fac&&c.rule===state.rule&&c.reg===state.reg))return;
 c.fac=state.fac;c.rule=state.rule;c.reg=state.reg;putChar(c);renderChip();toast(`${c.name||"Your character"} is now on ${houseLine(c)}`)}
function openAll(){if(!chars().length){openChar(false);return}let m=$("#gallchars");
 if(!m){m=document.createElement("div");m.id="gallchars";m.setAttribute("role","dialog");m.setAttribute("aria-modal","true");m.setAttribute("aria-label","All your characters");document.body.appendChild(m);
  m.addEventListener("click",e=>{if(e.target===m){closeAll();return}const t=e.target.closest("button");if(!t)return;const d=t.dataset;
   if("gaclose" in d){closeAll();return}
   if(d.gaedit){closeAll();store.set("char",d.gaedit);applyChar(curChar());openChar(false);return}
   if("gaadd" in d){closeAll();openChar(true);return}
   if(d.gapick){closeAll();if(d.gapick!==(curChar()||{}).id)switchChar(d.gapick);return}})}
 drawAll();m.hidden=false;document.body.classList.add("g-noscroll");G.allFrom=document.activeElement;const f=m.querySelector(".ga-card.on")||m.querySelector(".ga-card");if(f)f.focus()}
function closeAll(){const m=$("#gallchars");if(m)m.hidden=true;document.body.classList.remove("g-noscroll");if(G.allFrom&&G.allFrom.isConnected)G.allFrom.focus()}
function drawAll(){const m=$("#gallchars");if(!m)return;const cur=curChar(),L=chars();
 m.innerHTML=`<div class="ga-box"><div class="ga-h"><div><h3 class="g-title">Your characters</h3><p>Pick one and every tab switches to its ruleset, region and faction.</p></div><button type="button" class="btclose" data-gaclose aria-label="Close">✕</button></div>
 <div class="ga-list">${L.map(x=>{const on=cur&&x.id===cur.id;return `<div class="ga-item${on?" on":""}" style="--cc:${ccolor(x.cls)}"><button type="button" class="ga-card${on?" on":""}" data-gapick="${x.id}" aria-pressed="${on}" aria-label="${on?"Playing now":"Switch to"} ${esc(x.name||"Unnamed")}, ${esc(charLine(x))}, ${esc(houseLine(x))}">${cic(x.cls)}<span class="ga-t"><b>${esc(x.name||"Unnamed")}</b><small>${esc(charLine(x))}</small><em class="ga-house ${x.fac==="horde"?"h":"a"}">${esc(houseLine(x))}</em><i>${esc(x.profs.map(pname).join(" and ")||"No professions set")}</i></span>${on?`<span class="ga-now">Playing now</span>`:""}</button><button type="button" class="ga-edit" data-gaedit="${x.id}" aria-label="Edit ${esc(x.name||"Unnamed")}">Edit</button></div>`}).join("")}</div>
 <div class="ga-f"><button type="button" class="rbtn" data-gaadd>+ Add a character</button><span>Saved in this browser · no account</span></div></div>`}
function switchChar(id){store.set("char",id);const c=curChar();applyChar(c);renderChip();render();toast(`Switched to ${c.name||"Unnamed"}`)}
function openChar(add){let box=$("#charbox");if(!box){box=document.createElement("div");box.id="charbox";box.setAttribute("role","dialog");box.setAttribute("aria-modal","true");box.setAttribute("aria-label","Your characters");document.body.appendChild(box);
  box.addEventListener("click",charClick);box.addEventListener("input",charInput);box.addEventListener("change",charInput)}
 let c=add?null:curChar();if(!c){c=newChar();putChar(c);applyChar(c)}G.edit=c.id;drawChar();box.hidden=false;document.body.classList.add("g-noscroll");const f=box.querySelector("#gcName");if(f&&!c.name)f.focus()}
function closeChar(){const box=$("#charbox");if(box)box.hidden=true;document.body.classList.remove("g-noscroll");renderChip();render()}
function editC(){return chars().find(x=>x.id===G.edit)||curChar()}
function drawChar(){const box=$("#charbox"),c=editC();if(!box||!c)return;const L=chars(),C=clsObj(c.cls),sp=specOf(c);const ok=c.profs.length;
 box.innerHTML=`<div class="g-sheet" style="--cc:${ccolor(c.cls)}">
 <div class="g-sh"><div><h3 class="g-title">Your characters</h3></div><button type="button" class="g-x" data-gclose aria-label="Close">✕</button></div>
 ${`<div class="g-roster" role="tablist" aria-label="Characters">${L.map(x=>`<button type="button" role="tab" data-gpick="${x.id}" aria-selected="${x.id===c.id}" style="--cc:${ccolor(x.cls)}">${cic(x.cls)}<span><b>${esc(x.name||"Unnamed")}</b><small>${esc(charLine(x))}</small></span></button>`).join("")}<button type="button" class="g-add" data-gadd>+ Add ${L.length>1||c.name?"another":"a"} character</button></div>`}
 <div class="g-form">
  <div class="g-row2"><label class="g-fl">Name <input id="gcName" type="text" maxlength="24" placeholder="e.g. Jaina" value="${esc(c.name)}" autocomplete="off"></label>
  <label class="g-fl">Level <span class="g-lv"><input id="gcLvl" type="range" min="1" max="60" step="1" value="${c.lvl}" aria-label="Level slider"><input id="gcLvlN" class="g-lvn" type="number" inputmode="numeric" pattern="[0-9]*" min="1" max="60" step="1" value="${c.lvl}" aria-label="Type a level from 1 to 60" title="Type a level from 1 to 60" enterkeyhint="done"></span></label></div>
  <div class="g-fl">Class</div><div class="g-cls" role="group" aria-label="Class">${CLASSES.map(x=>`<button type="button" data-gcls="${x.id}" aria-pressed="${x.id===c.cls}" style="--cc:${ccolor(x.id)}">${cic(x.id)}<span>${esc(x.name)}</span></button>`).join("")}</div>
  <div class="g-fl">Specialization</div><div class="g-spec" role="group" aria-label="Specialization">${C.specs.map(s=>`<button type="button" data-gspec="${esc(s.name)}" aria-pressed="${s.name===sp}">${spIco(c.cls,s.name)}<span>${esc(s.name)}</span></button>`).join("")}</div>
  <div class="g-row3"><div><div class="g-fl">Faction</div><div class="seg g-seg"><button type="button" data-gfac="alliance" aria-pressed="${c.fac==="alliance"}">Alliance</button><button type="button" data-gfac="horde" aria-pressed="${c.fac==="horde"}">Horde</button></div></div>
  <label class="g-fl">Ruleset <select id="gcRule">${Object.entries(RL).map(([k,v])=>`<option value="${k}"${k===c.rule?" selected":""}>${v}</option>`).join("")}</select></label>
  <label class="g-fl">Region <select id="gcReg"><option value="us"${c.reg==="us"?" selected":""}>Americas</option><option value="eu"${c.reg==="eu"?" selected":""}>Europe</option></select></label></div>
  <div class="g-fl">Professions <small>pick up to two</small></div><div class="g-prof" role="group" aria-label="Professions">${PRIM.map(p=>`<button type="button" data-gprof="${p}" aria-pressed="${c.profs.includes(p)}">${kimg("_p_"+p,"sm")}<span>${esc(pname(p))}</span></button>`).join("")}</div>
  <div class="g-fl">Secondary skills</div><div class="g-prof sec" role="group" aria-label="Secondary skills">${SECP.map(p=>`<button type="button" data-gsec="${p}" aria-pressed="${(c.sec||[]).includes(p)}">${kimg("_p_"+p,"sm")}<span>${esc(pname(p))}</span></button>`).join("")}</div>
 </div>
 <div class="g-sf"><p><b>Saved in this browser only.</b> Add as many characters as you like and switch between them from the header. Each one keeps its own goal and cooldown timers. They stay until you clear this browser's data. Every tab opens on the character you pick, and the header switches to its auction house.</p>
 <div class="g-sfb"><button type="button" class="g-del${G.delArm===c.id?" arm":""}" data-gdel>${G.delArm===c.id?"Tap again to delete":"Delete this character"}</button><button type="button" class="rbtn g-done" data-gclose>${ok?"Done":"Save"}</button></div></div></div>`}
function charSet(fn){const c=editC();fn(c);putChar(c);applyChar(c);renderChip();drawChar()}
function charClick(e){const box=$("#charbox");if(e.target===box){closeChar();return}const t=e.target.closest("button");if(!t)return;const d=t.dataset;
 if("gclose" in d){closeChar();return}
 if(d.gpick){G.edit=d.gpick;store.set("char",d.gpick);applyChar(editC());renderChip();drawChar();return}
 if("gadd" in d){const c=newChar();c.name="";putChar(c);G.edit=c.id;applyChar(c);renderChip();drawChar();return}
 if("gdel" in d){if(G.delArm!==G.edit){G.delArm=G.edit;drawChar();return}G.delArm=null;const L=chars().filter(x=>x.id!==G.edit);saveChars(L);if(!L.length){store.set("char",null);G.edit=null;closeChar();return}G.edit=L[0].id;store.set("char",G.edit);applyChar(L[0]);renderChip();drawChar();return}
 G.delArm=null;
 if(d.gcls){charSet(c=>{if(c.cls!==d.gcls){c.cls=d.gcls;c.spec=clsObj(d.gcls).specs[0].name}});return}
 if(d.gspec){charSet(c=>c.spec=d.gspec);return}
 if(d.gfac){charSet(c=>c.fac=d.gfac);return}
 if(d.gprof){charSet(c=>{const p=d.gprof;c.profs=c.profs.includes(p)?c.profs.filter(x=>x!==p):[...c.profs,p].slice(-2)});return}
 if(d.gsec){charSet(c=>{const p=d.gsec,s=c.sec||[];c.sec=s.includes(p)?s.filter(x=>x!==p):[...s,p]});return}}
const rosterLine=c=>{const s=document.querySelector(`#charbox [data-gpick="${c.id}"] small`);if(s)s.textContent=charLine(c)};
function charInput(e){const t=e.target,c=editC();if(!c)return;
 if(t.id==="gcName"){c.name=t.value.trim();putChar(c);renderChip();return}
 if(t.id==="gcLvl"){c.lvl=+t.value;const n=document.getElementById("gcLvlN");if(n)n.value=t.value;n&&n.classList.remove("bad");putChar(c);applyChar(c);renderChip();rosterLine(c);return}
 if(t.id==="gcLvlN"){const r=document.getElementById("gcLvl"),raw=t.value.replace(/\D/g,"").slice(0,2);let v=raw===""?NaN:+raw;
  if(v>60){v=60;t.value=60}else if(raw!==t.value)t.value=raw;
  if(e.type==="change"){if(!(v>=1)){v=c.lvl;}t.value=v}
  const ok=v>=1&&v<=60;t.classList.toggle("bad",!ok&&t.value!=="");if(!ok)return;
  if(r)r.value=v;if(v!==c.lvl){c.lvl=v;putChar(c);applyChar(c);renderChip();rosterLine(c)}return}
 if(t.id==="gcRule"&&e.type==="change"){charSet(x=>x.rule=t.value);return}
 if(t.id==="gcReg"&&e.type==="change"){charSet(x=>x.reg=t.value)}}

/* ---------- Farm finder ---------- */
const lvRange=s=>{const m=String(s||"").match(/\d+/g);if(!m)return[1,60];const a=+m[0];return[a,m[1]?+m[1]:a]};
const gmid=s=>{const m=String(s||"").match(/(\d+(?:\.\d+)?)\s*(?:[-–]\s*(\d+(?:\.\d+)?))?\s*g/);return m?(m[2]?(+m[1]+ +m[2])/2:+m[1]):null};
const needProfs=txt=>PROF.filter(p=>new RegExp("\\b"+p.name+"\\b","i").test(txt)).map(p=>p.id);
const SESS=[[0.5,"30 minutes","Short trips"],[1,"1 hour","A normal session"],[3,"3 hours","A long grind"]];
function finderPool(c){const L=c.lvl,sp=specOf(c),have=new Set([...c.profs,...(c.sec||[])]),O=G.opt,enemy=HOMEZ[c.fac==="horde"?"alliance":"horde"];
 const out=[],linked=new Set();
 for(const m of clsObj(c.cls).methods){if(!(m.spec.includes("Any")||m.spec.includes(sp)))continue;const t=tkey(m);if(t==="ah")continue;if(t==="group"&&!O.group)continue;if(t==="craft"&&!O.craft)continue;
  if(lvRange(m.lvl)[0]>L+1)continue;
  if(["gather","craft"].includes(t)){const nd=needProfs(m.req+" "+m.n);if(nd.some(p=>!have.has(p))||(m.t!=="craft"&&!nd.length&&t==="gather"&&!m.farm))continue}
  const md=m.g?mDrift(m):1,rep=m.g?(m.g[0]+m.g[1])/2*md:null,P=pjFor(mPids(m),m.t==="skin"||have.has("skinning")&&m.t!=="craft",m.kh),pj=P?P.hi:null;let v=withGx(blendG(m.g?m.g[0]*md:null,P,rep),mGx(m))||0;if(!v)continue;if(m.unv)v*=.85;
  const f=m.farm?FARMS.find(x=>x.id===[].concat(m.farm)[0]):null;if(f)[].concat(m.farm).forEach(id=>linked.add(id));
  const mf=f||mLocIds(m).map(locById).filter(Boolean)[0]||null;
  out.push({key:"m",n:m.n,zone:f?f.zone:m.where,where:m.where,lvl:m.lvl,rep,repT:m.g?gScale(m.g[0],m.g[1],md)||gtx(m.g):null,pj,v,t,m,f,mf,why:m.how,cls:true})}
 for(const f of FARMS){if(f.br==="dng"||linked.has(f.id))continue;const [a]=lvRange(f.lvl);if(a>L+1)continue;if(/Fishing/.test(f.lvl)&&!have.has("fishing"))continue;
  const ez=enemy.includes(f.zone);if(ez&&!O.enemy)continue;
  const fd=fDrift(f),rep=f.gph?gmid(f.gph)*fd:null,P=pjFor([f.id],have.has("skinning")),pj=P?P.hi:null;let v=withGx(blendG(f.gph?repLo(f.gph)*fd:null,P,rep),gxMid(f.gx))||0;if(!v&&f.pk&&P)v=f.pk*P.rs[0].k;if(!v)continue;
  out.push({key:"f",n:f.n,zone:f.zone,where:f.zone,lvl:f.lvl,rep,repT:f.gph?gScale(repLo(f.gph),gHi(f.gph),fd)||String(f.gph).replace(/\s*\(.*\)/,"").replace(/\s*an hour.*$/,""):null,pj,v,t:"grind",f,mf:f,why:f.why,ez})}
 for(const s of GATHER){const nd=needProfs(s.skill);if(!nd.length||nd.some(p=>!have.has(p)))continue;const sk=+(s.skill.match(/\d+/)||[0])[0];if(L<sk/5-5||s.zl&&L<s.zl[0])continue;
  const P=s.gm&&pjFor(["g_"+s.gm],false),sd=gDrift(s.gk);const rep=s.g?(s.g[0]+s.g[1])/2*sd:null,pj=P?P.hi:null;
  out.push({key:"r",n:s.n,zone:s.zone,where:s.zone,lvl:s.skill,rep,repT:s.g?gScale(s.g[0],s.g[1],sd)||gtx(s.g):null,pj,v:sGold(s,P),t:"gather",r:s,mf:s.loc?locById(s.loc[0]):null,why:s.note})}
 const short=G.sess<1;out.forEach(x=>{x.s=x.v*(short&&["dungeon","group"].includes(x.t)?.8:1)*(x.ez?.9:1)});
 return out.sort((a,b)=>b.s-a.s)}
function finderPicks(c){const all=finderPool(c),top=[];for(const x of all){if(top.length>=3)break;if(top.some(y=>y.zone===x.zone||y.n===x.n))continue;top.push(x)}
 return{top,rest:all.filter(x=>!top.includes(x)).slice(0,9),n:all.length}}
const firstSent=s=>{s=String(s||"");const m=s.match(/^.{40,220}?[.!?](\s|$)/);return m?m[0].trim():s.slice(0,200)};
function pickWay(x){const f=x.f||x.mf;return f?wayList(f)[0]:null}
function pickGo(x){return x.f?`<button type="button" class="g-go" data-goto="${x.f.id}">Open in Farm Spots →</button>`:x.cls?`<button type="button" class="g-go" data-tab="classes">Open the ${esc(clsObj(curChar().cls).name)} guide →</button>`:`<button type="button" class="g-go" data-tab="atlas">See gathering routes →</button>`}
/* One gold "Estimated" box per pick (Dec 11/12). The 30 min / 3 hours session total lives inside the same box,
   and is left out at 1 hour, where it would only repeat the hourly figure. */
function pickBadges(x){const h=SESS.find(s=>s[0]===G.sess)||SESS[1];
 return `<div class="g-bs g-ex"><div class="fg ex"><span class="pjl">Estimated</span><b>≈ ${pjg(x.v)} <span>an hour</span></b>${h[0]!==1?`<small class="g-sess">≈ ${pjg(x.v*h[0])} in ${esc(h[1])}</small>`:""}</div></div>`}
function pickCard(x,i,big){const w=pickWay(x);
 const tl=x.t==="grind"&&x.key==="f"?"Mob farm":MTN[x.t]||"Farm";
 return `<article class="g-pick${big?" big":""}${i===0?" first":""}">
 ${x.f||x.mf?`<button class="fmap g-map" data-zoom="${(x.f||x.mf).id}" aria-label="Enlarge the ${esc((x.f||x.mf).zone)} map">${zoneMap(x.f||x.mf)}</button>`:`<div class="g-noimg">${kimg(tIco(x.t,curChar()&&curChar().cls),"xl")}</div>`}
 <div class="g-pb"><div class="g-ph"><span class="g-rank">${i===0?"Best pick":"Option "+(i+1)}</span><h4>${esc(x.n)}</h4>
 <div class="g-tags"><span class="pill">${esc(tl)}</span>${x.cls?`<span class="pill g-cp">${cic(curChar().cls)}Class method</span>`:""}<span class="pill">${esc(x.zone)}</span><span class="pill">${/^\d/.test(x.lvl)?"Level ":""}${esc(x.lvl)}</span>${x.ez?`<span class="pill g-ez">Other faction's land</span>`:""}</div></div>
 <div class="g-pv">${pickBadges(x)}</div>
 <p class="g-why">${esc(firstSent(x.why))}</p>
 <div class="g-pa">${w?`<button class="way" data-way="${esc(w.cmd)}" title="Copy this /way command for TomTom"><code>${esc(w.cmd)}</code><span class="cp">${CPI}Copy</span></button>`:""}${pickGo(x)}</div></div></article>`}
function finderHtml(compact){const c=curChar();
 if(!c)return `<section class="card g-finder g-empty" id="finder"><div class="g-fh">${gimg("finder","lg")}<div><h3 class="g-title">Farm finder: what should I farm right now?</h3><p>Tell us your level, class, spec and professions once. The finder ranks every farm spot, class method and gathering route for that character, priced on your own auction house.</p></div></div><button type="button" class="rbtn g-big" data-gchar>Set up your character</button></section>`;
 const {top,rest,n}=finderPicks(c);const hs=houseLine(c);
 const txt=`Farm picks for my ${charLine(c)} (${hs}), from Forever Stacks:\n`+top.map((x,i)=>{const w=pickWay(x);return `${i+1}. ${x.n} (${x.zone}): about ${pjg(x.v)} an hour${w?"\n   "+w.cmd:""}`}).join("\n")+"\n"+rUrl("atlas/finder");
 return `<section class="card g-finder" id="finder" style="--cc:${ccolor(c.cls)}">
 <div class="g-fh">${gimg("finder","lg")}<div class="g-fht"><h3 class="g-title">Best gold per hour for your ${esc(charLine(c))}</h3><p>${n} farms fit this character on ${esc(hs)}. Ranked by gold an hour at today's prices, three different zones so you're not all on one camp.</p></div>
 <button type="button" class="g-edit" data-gchar>${cic(c.cls)}Change character</button></div>
 <div class="g-ctl"><div class="g-seg2" role="group" aria-label="Time you have">${SESS.map(([h,l,d])=>`<button type="button" data-gsess="${h}" aria-pressed="${G.sess===h}"><b>${l}</b><small>${d}</small></button>`).join("")}</div>
 <div class="g-tog">${[["group","Group runs"],["craft","Crafting"],["enemy","Other faction's zones"]].map(([k,l])=>`<label><input type="checkbox" data-gopt="${k}"${G.opt[k]?" checked":""}><span>${l}</span></label>`).join("")}</div></div>
 ${top.length?`<div class="g-picks">${top.map((x,i)=>pickCard(x,i,!compact&&i===0)).join("")}</div>
 ${rest.length&&!compact?`<details class="g-more"${G.more?" open":""}><summary>${rest.length} more options for this character</summary><ol class="g-list">${rest.map(x=>{const w=pickWay(x);return `<li><div><b>${esc(x.n)}</b><small>${esc(x.zone)} · ${/^\d/.test(x.lvl)?"level ":""}${esc(x.lvl)}${x.cls?" · class method":""}</small></div><span class="g-lg">${pjg(x.v)}<small>an hour</small></span>${x.f?`<button type="button" class="g-go sm" data-goto="${x.f.id}">Map →</button>`:x.cls?`<button type="button" class="g-go sm" data-tab="classes">Guide →</button>`:""}${w?`<button class="way sm" data-way="${esc(w.cmd)}" title="Copy /way">${CPI}</button>`:""}</li>`}).join("")}</ol></details>`:""}`
 :`<div class="g-none"><b>No farms fit this character yet.</b> Farms start at level 10. Raise the level, add a gathering profession, or turn on group runs.</div>`}
 <div class="g-ff">${dcBtn("finder",txt)}${compact?`<button type="button" class="g-go" data-goatlas="finder">All picks and options →</button>`:""}<span class="g-fn">Estimated is what most players should make at today's prices, not the best hour anyone posted. Time one hour yourself before you commit.</span></div></section>`}

/* ---------- Gold goals ---------- */
function goalList(c){const P=PONCE.flatMap(g=>g.items);const cost=n=>{const r=P.find(x=>x[0].startsWith(n));const m=r&&String(r[1]).match(/\d[\d,]*/);return m?+m[0].replace(/,/g,""):null};
 return [["ride","Apprentice riding","Level 40",cost("Apprentice Riding")||100,1],["epic","Epic riding","Level 60",cost("Journeyman Riding")||1000,1],
  ["pvpm",c.fac==="horde"?"Frostwolf Howler":"Stormpike Battle Charger","Alterac Valley mount",cost("Frostwolf Howler")||800,0],["saber","Winterspring Frostsaber","Wintersaber Trainers mount",cost("Winterspring Frostsaber")||1125,0],
  ["bank","All bank bag slots","8 slots",cost("Bank bag slots")||786,0],["custom","My own goal","Any amount",null,0]]}
function goalHtml(){const c=curChar();if(!c)return `<section class="card g-goal g-empty">${gimg("goal","lg")}<div><h3 class="g-title">Gold goal: saving for a mount?</h3><p>Set up your character and pick a goal. We'll show how far you are and how many hours of your best farm it takes.</p><button type="button" class="rbtn" data-gchar>Set up your character</button></div></section>`;
 const L=goalList(c),g=c.goal||{k:c.lvl>=60?"epic":"ride",hon:false,gold:null,amt:null};const def=L.find(x=>x[0]===g.k)||L[1];
 const target=def[0]==="custom"?(g.amt||0):Math.round(def[3]*(def[4]&&g.hon?.9:1));const have=g.gold||0,left=Math.max(0,target-have),pct=target?Math.min(100,have/target*100):0;
 const top=finderPicks(c).top[0];const hrs=top&&top.v?left/top.v:null;
 return `<section class="card g-goal" style="--cc:${ccolor(c.cls)}"><div class="g-gh">${gimg("goal","lg")}<div><h3 class="g-title">Gold goal: ${esc(def[1])}${target?` · ${target.toLocaleString()}g`:""}</h3></div></div>
 <div class="g-gch" role="group" aria-label="Goal">${L.map(x=>`<button type="button" data-ggoal="${x[0]}" aria-pressed="${x[0]===def[0]}"><b>${esc(x[1])}</b><small>${x[3]?x[3].toLocaleString()+"g":esc(x[2])}</small></button>`).join("")}</div>
 <div class="g-gin"><label class="g-fl">Gold you have now <input id="gGold" type="text" inputmode="decimal" placeholder="e.g. 412 or 412g 30s" value="${g.gold!=null?esc(String(+g.gold.toFixed(2))):""}"></label>
 ${def[0]==="custom"?`<label class="g-fl">Target <input id="gAmt" type="text" inputmode="decimal" placeholder="e.g. 2500" value="${g.amt?esc(String(g.amt)):""}"></label>`:def[4]?`<label class="g-chk"><input type="checkbox" id="gHon"${g.hon?" checked":""}><span>Honored with my race's faction (10% off)</span></label>`:""}</div>
 <div class="g-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pct)}"><span style="width:${pct.toFixed(1)}%"></span><em>${Math.round(pct)}%</em></div>
 <div class="g-gs"><div><small>Saved</small><b>${have?Math.floor(have).toLocaleString()+"g":"–"}</b></div><div><small>Still needed</small><b>${target?Math.ceil(left).toLocaleString()+"g":"–"}</b></div><div><small>Farming time</small><b>${!target?"–":left<=0?"Done!":hrs!=null?(hrs<1?Math.max(5,Math.round(hrs*60/5)*5)+" min":hrs.toFixed(hrs<10?1:0)+" h"):"–"}</b></div></div>
 <p class="g-gn">${!target?"Enter a target to see your progress.":left<=0?"You have enough. Go buy it.":top?`At <b>${esc(top.n)}</b> (about ${pjg(top.v)} an hour)${g.gold==null?". Enter your gold to see what's left.":g.at?`. Updated ${esc(Date.now()-g.at<6e4?"just now":dur(Date.now()-g.at)+" ago")}.`:"."}`:"Add a level or profession to get a farm estimate."}</p></section>`}
function goalSet(fn){const c=curChar();if(!c)return;c.goal=c.goal||{k:c.lvl>=60?"epic":"ride",hon:false,gold:null,amt:null};fn(c.goal);putChar(c)}

/* ---------- Cooldown timers ---------- */
const cdProf=d=>d.prof.split(" ")[0].toLowerCase();
function cdHtml(){const c=curChar();const mine=c?PCD.filter(d=>c.profs.includes(cdProf(d))):[];const list=mine.length?mine:PCD;const now=Date.now();
 const row=d=>{const used=c&&c.cds&&c.cds[d.n],ready=used?used+d.h*36e5:0,isR=!used||ready<=now;const sale=pv_p(d.id),costs=d.inp.map(x=>pv_p(x[0])),miss=sale==null||costs.some(v=>v==null);const net=miss?null:sale*.95-d.inp.reduce((s,x,k)=>s+costs[k]*x[1],0);
  return `<li class="g-cd${isR?" ready":""}">${islot(d.item,"bag")}<div class="g-cdt"><b>${esc(d.n)}</b><small>${esc(d.prof)} · every ${d.h>=48?Math.round(d.h/24)+" days":d.h+" h"}${net!=null?` · <span class="${net>=0?"up":"down"}">${net>=0?"+":"−"}${pjg(Math.abs(net))} a use</span>`:""}</small></div>
  <div class="g-cds">${!c?`<span class="g-st">Set up a character to track it</span>`:isR?`<span class="g-st ok">Ready${used?"":" (not tracked yet)"}</span>`:`<span class="g-st">Ready in ${until(ready,1)}<small>${esc(fmtWhen(ready))}</small></span>`}
  ${c?`<div class="g-cdb"><button type="button" class="g-use" data-gcd="${esc(d.n)}">${isR?"I used it now":"Used again"}</button>${used&&!isR?`<button type="button" class="g-ics" data-gics="${esc(d.n)}" title="Download a calendar reminder for when it's ready">Remind me</button><button type="button" class="g-clr" data-gclr="${esc(d.n)}" aria-label="Clear ${esc(d.n)} timer">✕</button>`:""}</div>`:""}</div></li>`};
 return `<section class="card g-cdc">${`<div class="g-gh">${gimg("cd","lg")}<div><h3 class="g-title">${mine.length?"Your profession cooldowns":"Profession cooldowns"}</h3></div></div>`}
 ${c&&!mine.length?`<p class="g-gn">None of your professions have a gold cooldown. Alchemy, Tailoring and Leatherworking do. All of them are shown below.</p>`:""}
 <ul class="g-cdl">${list.map(row).join("")}</ul><p class="g-gn">Tap “I used it now” after you craft. Profit is the sale price after the 5% cut minus materials, on ${esc(hname(hk()))}.</p></section>`}
function icsFor(d,c){const ready=c.cds[d.n]+d.h*36e5,f=t=>new Date(t).toISOString().replace(/[-:]/g,"").replace(/\.\d+Z$/,"Z");
 const s=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Forever Stacks//Cooldowns//EN","BEGIN:VEVENT","UID:"+c.id+"-"+slug(d.n)+"-"+ready+"@foreverstacks.com","DTSTAMP:"+f(Date.now()),"DTSTART:"+f(ready),"DTEND:"+f(ready+9e5),
  "SUMMARY:"+d.n+" is ready"+(c.name?" ("+c.name+")":""),"DESCRIPTION:Your "+d.n+" cooldown is ready again in WoW Forever.","BEGIN:VALARM","TRIGGER:PT0M","ACTION:DISPLAY","DESCRIPTION:"+d.n+" is ready","END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n");
 const fn=slug(d.n)+"-ready.ics";
 const blobSave=()=>{try{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([s],{type:"text/calendar"}));a.download=fn;document.body.appendChild(a);a.click();a.remove();toast("Calendar reminder downloaded. Open it to add it.")}catch(_){toast("Downloads are blocked here.")}};
 if(G.dl){G.dl.save({filename:fn,data:s}).then(()=>toast("Calendar reminder saved. Open it to add it."),()=>toast("The reminder wasn't saved."));return}blobSave()}

/* ---------- Raids ---------- */
const TRAIDS={
 bd:{n:"Barrow Deeps",sz:10,ic:"bd",zone:"Mount Hyjal",blurb:"A new Forever raid under Mount Hyjal with three entrances that each lead to a different wing. Every wing can reach every other.",
  att:"None",bosses:["Chillhowl","Elder Tangleclaw","Khalith the Dreadspinner","Well of Sorrow","Amethrax","Ravus and Darlissa","Del'lynar Songwood","Sonya Darkhallow","Umbrinoth (hidden)"],
  bnote:"The first five are open from the start. Ravus and Darlissa, Del'lynar Songwood and Sonya Darkhallow wait behind the Vord'anaar Prison door, which needs the Brooch of the Wardens. Bring Sonya back to life after her kill and she opens the way to Umbrinoth, a hidden ninth boss.",
  ent:[["Mount Hyjal","On a ramp in the Tainted Foothills, in the north of Mount Hyjal.",70,62,"Mount Hyjal","MountHyjal","medium"],["Blackmaw Hold, Azshara","Enter the furbolg tunnel, clear through the dungeon and take the cave behind its last boss, Varrox Bleakhoof.",38.7,33.4,"Azshara","Azshara","medium"],["Winterspring","In the night elf ruins of Kel'Theril, south of the lake, beside the owl statues.",49.8,47.2,"Winterspring","Winterspring","medium"]],
  loot:[["Malleable Essence of Nature","Epic reagent from disenchanting Barrow Deeps and Hyjal Summit drops (crafted raid items stopped giving it on Dec 11). It's used in 97 crafting recipes, so enchanters with raid access hold a valuable trade good."],["Corrupted shards","Five unique shards named after Chillhowl, Elder Tangleclaw, Khalith, Well of Sorrow and Amethrax. Bind on pickup."],["Brooch of the Wardens","Forged from the five Corrupted Shards; the Intricate Filigree it needs requires Honored with the Watchers. It opens the Vord'anaar Prison door every week."]],
  prep:["No attunement: any level 60 can walk in.","Bring your Tier 1 crafted piece if your profession makes one: each raid drops only part of the set.","One player should loot all five Corrupted Shards: they're unique and bind on pickup, and the Brooch needs all of them.","Bring a disenchanter: Malleable Essence of Nature sells for tens of gold. Check today's price on the Prices tab."]},
 hs:{n:"Hyjal Summit",sz:20,ic:"hs",zone:"Mount Hyjal",blurb:"A new 20-player Forever raid at the top of Mount Hyjal, near the World Tree. After its first guardian, three wings open.",
  att:"None",bosses:["Bandalar, Summit Guardian","Old Gloomlurker","Gharalis the Abyssal","Kathris the Haunted","Ancient of Decay","Time-Lost Battalion","Sylvestris Dusksong","Anara Chillwind","Elder Minderel","Tracker Stillwind","Council of Thorns","Nythus the Dreambound","The Wild King"],
  bnote:"Bandalar comes first. Then three wings of three bosses open, in any order: the Undergrove (Gloomlurker, Gharalis, Kathris), the Verdant Labyrinth (Ancient of Decay, Time-Lost Battalion, Sylvestris) and the Southern Peaks (Anara, Minderel, Stillwind). The Rootspire ends with Council of Thorns, Nythus and The Wild King.",
  ent:[["Hyjal Summit gate","At the east end of the Summit of Eternity. Ride the summit road east from the flight point and take the portal.",89.8,32.7,"Mount Hyjal","MountHyjal","medium"],["Summit of Eternity flight point","The closest flight point for both factions.",68.6,44.1,"Mount Hyjal","MountHyjal","medium"],["On foot from Everlook","From Everlook in Winterspring, go through Darkwhisper Gorge and up the mountain.",null,null,"Winterspring","Winterspring","low"]],
  loot:[["Taldramir, the Whispering Wood","The raid's legendary: a healer staff."],["Malleable Essence of Nature","Disenchanted from Hyjal Summit and Barrow Deeps gear, and needed for 97 crafting recipes."],["Conqueror of the Wilds","Achievement for defeating all 13 bosses. It grants one Legacy Point."]],
  prep:["No attunement.","Fly to the Summit of Eternity first so the flight point is learned before raid night.","The Guardians of Hyjal, who sell the crafted Tier 1 patterns, are based on this mountain."]},
 ony:{n:"Onyxia's Lair",sz:40,ic:"ony",zone:"Dustwallow Marsh",blurb:"The 40-player dragon fight in Dustwallow Marsh. Three phases and heavy fire damage, so it's the one raid that needs an attunement and fire resistance.",
  att:"Drakefire Amulet",bosses:["Onyxia"],bnote:"One boss in three phases with heavy fire damage.",
  ent:[["The Wyrmbog, Dustwallow Marsh","The lair entrance in the south of the marsh.",52.6,76.8,"Dustwallow Marsh","DustwallowMarsh","low"]],
  loot:[["Tier 1 pieces","The Tier 1 set is split across all three raids, so Onyxia drops only part of it."]],
  prep:["Every player needs the Drakefire Amulet in their bags (it doesn't need to be worn).","Alliance chain starts at level 48 with “Dragonkin Menace” in Burning Steppes. Horde starts at level 55 with “Blood and Thunder” in Badlands. Both end by killing General Drakkisath in Upper Blackrock Spire for the Blood of the Black Dragon Champion.","Bring fire resistance gear and Greater Fire Protection Potions."]}};
function raidMap(k){const R=TRAIDS[k];const e=R.ent.filter(x=>x[2]!=null);const m=e[0];if(!m)return "";
 return zoneMap({zone:m[4],map:m[5],pins:m[6]==="low"?[]:[[m[2],m[3],R.n]],area:m[6]==="low"?[[m[2],m[3],5]]:[],conf:m[6]})}
function raidShop(){const c=curChar();const cls=c?c.cls:(state.pcls||state.ccls||"warrior");const sp=c?specOf(c):null;const L=CSPEC.filter(s=>s.c===cls);const s=L[sp?pspecIdx(cls,sp):Math.min(state.pspec||0,L.length-1)]||L[0];
 const t=CTIER[s.c+"|"+s.s];if(!t)return "";const raids=state.praids||["bd","hs","ony"],st=state.pst==null?1:state.pst,lvl=G.rlvl;
 const P=pv_plan(t,lvl,raids,st);const rows=P.rows.filter(r=>r.q>0).sort((a,b)=>b.cost-a.cost);const cl=CCLS.find(x=>x[0]===cls);
 const txt=`Raid night shopping list: ${s.s} ${cl[1]}, ${PSTYLE[st][0]} (${raids.map(r=>PRAIDS.find(x=>x[0]===r)[1]).join(", ")})\n`+rows.map(r=>`${r.q}× ${r.n}${r.p!=null?" ("+fgt(r.cost)+")":""}`).join("\n")+`\nTotal about ${fgt(P.tot)} on ${hname(hk())}\n${rUrl("raids/"+(state.raid||"bd"))}`;
 return `<section class="card g-shop" style="--cc:${ccolor(cls)}"><div class="g-gh">${gimg("goal","lg")}<div><h3 class="g-title">Raid week shopping list: ${esc(s.s)} ${esc(cl[1])} · ${esc(PSTYLE[st][0])}</h3></div><div class="g-shtot"><small>A week</small><b>${coin(P.tot)}</b></div></div>
 <div class="g-shc"><div class="g-seg2 sm" role="group" aria-label="How much to bring">${[[1,"Must have"],[2,"+ Recommended"],[3,"+ Luxury"]].map(([v,l])=>`<button type="button" data-grlvl="${v}" aria-pressed="${lvl===v}"><b>${l}</b></button>`).join("")}</div>
 <div class="g-seg2 sm" role="group" aria-label="Raid style">${PSTYLE.map((x,i)=>`<button type="button" data-pst="${i}" aria-pressed="${i===st}"><b>${x[0]}</b></button>`).join("")}</div></div>
 <ul class="g-shl">${rows.map(r=>`<li>${islot(r.n,"sm")}<span class="g-shn"><b>${r.q}×</b> ${esc(r.n)}${r.est?` <small>priced like ${esc(r.est)}</small>`:""}</span><span class="g-shp">${r.p!=null?coin(r.cost):'<span class="mut">no price yet</span>'}</span></li>`).join("")}</ul>
 <div class="g-ff">${dcBtn("shop",txt)}<button type="button" class="g-go" data-tab="passive">Full planner in the Spending Guide →</button><span class="g-fn">Live prices on ${esc(hname(hk()))}. Raids: ${raids.map(r=>PRAIDS.find(x=>x[0]===r)[1]).join(", ")} (change them in the Spending guide).</span></div></section>`}
function raidClock(){const open=Date.now()<RAIDOPEN,rs=nextReset(state.reg);
 return `<div class="g-clock"><div class="g-ck">${open?`<small>Raids open in</small><b>${until(RAIDOPEN)}</b><span>${esc(fmtWhen(RAIDOPEN))} your time · 3:00 PM Pacific, Dec 9</span>`:`<small>Weekly raid reset in</small><b>${until(rs)}</b><span>${esc(fmtWhen(rs))} your time</span>`}</div>
 <div class="g-ck2"><div><small>Americas reset</small><b>Tuesday 7:00 AM Pacific</b></div><div><small>Europe reset</small><b>Wednesday 5:00 AM CET</b></div><div><small>${state.reg==="eu"?"Your next (Europe)":"Your next (Americas)"}</small><b>${esc(fmtWhen(rs))}</b></div></div></div>`}
function vRaids(){const el=$("#v-raids");const k=TRAIDS[state.raid]?state.raid:"bd",R=TRAIDS[k];
 const ways=R.ent.map(e=>{const w=e[2]!=null?`/way ${e[4]} ${(+e[2]).toFixed(1)} ${(+e[3]).toFixed(1)} ${e[0].includes("flight")?e[0]:R.n+" entrance"}`:"";return `<li><div><b>${esc(e[0])}</b><span>${esc(e[1])}</span></div>${w?`<button class="way" data-way="${esc(w)}" title="Copy this /way command for TomTom"><code>${esc(w)}</code><span class="cp">${CPI}Copy</span></button>`:""}<span class="conf ${e[6]}">${CONF[e[6]]}</span></li>`}).join("");
 el.innerHTML=`<div class="chero"><h1>${esc(R.n)} raid guide for WoW Forever</h1><p class="chsub">Barrow Deeps, Hyjal Summit and Onyxia's Lair opened together on December 9 and share one weekly reset. Bosses, entrances with waypoints, notable drops, how to get in, and what your raid week costs.</p></div>
 ${raidClock()}
 <div class="g-rtabs" role="tablist" aria-label="Raid">${Object.entries(TRAIDS).map(([id,r])=>`<a data-nav href="${rHref("raids/"+id)}" role="tab" data-graid="${id}" aria-selected="${id===k}">${gimg(r.ic)}<span><b>${esc(r.n)}</b><small>${r.sz} players · ${r.bosses.length} boss${r.bosses.length>1?"es":""}</small></span></a>`).join("")}</div>
 <section class="card g-raid"><div class="g-rh">${gimg(R.ic,"xl")}<div class="g-rht"><h3 class="g-title">${esc(R.n)} · ${esc(R.zone)}</h3><p>${esc(R.blurb)}</p></div>${shareBtn("raids/"+k,R.n+": bosses, entrances and prep")}</div>
 <div class="g-facts"><div><small>Players</small><b>${R.sz}</b></div><div><small>Bosses</small><b>${R.bosses.length}</b></div><div><small>Attunement</small><b>${esc(R.att)}</b></div><div><small>Lockout</small><b>Weekly</b></div></div>
 <div class="g-rgrid"><div class="g-rmap">${raidMap(k)}</div><div><h4 class="g-h4">Entrances</h4><ul class="g-ent">${ways}</ul></div></div></section>
 <div class="g-r2"><section class="card"><h4 class="g-h4">Bosses</h4><ol class="g-boss">${R.bosses.map((b,i)=>`<li><span class="g-bn">${i+1}</span><b>${esc(b)}</b></li>`).join("")}</ol><p class="g-gn">${esc(R.bnote)}</p></section>
 <section class="card"><h4 class="g-h4">Notable drops</h4><ul class="g-loot">${R.loot.map(([n,d])=>`<li><b>${esc(n)}</b><span>${esc(d)}</span></li>`).join("")}</ul><p class="g-gn">The best raid drops for your class and spec, and which boss drops each one, are on <button type="button" class="g-link" data-gotobis="t1">BiS Gear, Raid tier 1</button>.</p></section></div>
 <section class="card g-prep"><h4 class="g-h4">Before raid night</h4><ul>${R.prep.map(p=>`<li>${esc(p)}</li>`).join("")}</ul></section>
 ${raidShop()}`}

/* ---------- Today ---------- */
/* The front page. It has to be useful before anyone sets up a character: live market board, raid week, best farms by level,
   cooldown profits and a map of the site. A saved character swaps the generic farms for the personal Farm finder and adds a goal. */
const TRAIDCONS=["Flask of the Titans","Flask of Supreme Power","Elixir of the Mongoose","Greater Arcane Elixir","Major Healing Potion","Major Mana Potion","Greater Fire Protection Potion","Greater Stoneshield Potion","Smoked Desert Dumplings","Major Rejuvenation Potion"];
const TEXPL=[["flip","Flips","Items listed under what they resell for, with a buy-under price for each."],["prices","Prices","Hourly prices and history for the items you care about."],["atlas","Farm Spots","Every farm spot on a map, with /way points and gold an hour."],["classes","Class Gold Guides","The best ways each class and spec makes gold, level 10 to 60."],["rot","Rotations & Talents","Interactive talent trees and what to press, by spec and activity."],["bis","BiS Gear","Pre-raid and Tier 1 gear for all 28 specs."],["ench","Enchants","Every enchant your spec wants, with live material costs."],["cons","Consumables","What your spec brings to a raid and what it costs today."],["prof","Profession Leveling","Trainers, steps and a shopping list from 1 to 300."],["profit","Crafting Profits","Level a profession cheaply, then see which crafts sell."],["raids","Raids","Tier 1 bosses, entrances, loot and your raid week cost."],["passive","Spending Guide","Plan mounts, raid costs and one-time spends."],["blog","Blog","WoW Forever guides, class comparisons and gold articles, fact-checked against Forever's own notes."]];
function tMarket(){const k=hk();if(typeof FL==="undefined"||!FL||FL.v!==2||!flHouse(k))return null;
 if(G.tmk&&G.tmk.k===k&&G.tmk.made===FL.made&&G.tmk.n===(FL.h[k]||[]).length)return G.tmk;
 const rows=(FL.h[k]||[]).map(r=>{try{return fcalc(r,k)}catch(_){return null}}).filter(Boolean);
 const com=c=>FM&&FM.items[c.id]&&c.m.stk>1&&["Material","Consumable","Food"].includes(c.m.cat)&&!c.m.slot&&!/Writ|Crate|Pattern|Recipe|Formula|Plans|Schematic/.test(c.m.n);
 const flips=rows.filter(c=>com(c)&&c.profit>0.05&&c.real>=3&&c.risk!=="High");
 const now=flips.filter(c=>c.now).sort((a,b)=>b.gday-a.gday);
 const watch=flips.filter(c=>!c.now&&c.L>0).map(c=>Object.assign(c,{gap:(c.L-c.bMax)/c.L})).filter(c=>c.gap<0.25).sort((a,b)=>a.gap-b.gap);
 const mv=rows.filter(c=>com(c)&&c.hv.length>=3&&c.S>=15&&c.M>=0.2).map(c=>{const prev=fmed(c.hv.slice(0,-1));return{c,d:prev?(c.M-prev)/prev*100:0}}).filter(x=>Math.abs(x.d)>=8);
 const byName={};rows.forEach(c=>{byName[c.m.n]=c});
 const sold=rows.reduce((s,c)=>s+c.real*c.M,0);
 return G.tmk={k,made:FL.made,n:(FL.h[k]||[]).length,rows,now,watch,byName,sold,count:rows.length,
  up:mv.filter(x=>x.d>0).sort((a,b)=>b.d-a.d),dn:mv.filter(x=>x.d<0).sort((a,b)=>a.d-b.d)}}
function tSpark(c,w,h){w=w||64;h=h||22;const v=[...c.hv],H=FL.hist&&FL.hist[hk()]&&FL.hist[hk()][c.id],T=H?H[1].map((x,i)=>x>0?BASEMS+(H[0]+i)*864e5:0).filter(Boolean):[];if(!v.length||Math.abs(v[v.length-1]-c.M)>1e-6){v.push(c.M);T.push(Date.now())}if(v.length<2)return "";
 const lo=Math.min(...v),hi=Math.max(...v),sp=hi-lo||1,up=v[v.length-1]>=v[0];
 const pts=v.map((x,i)=>`${(i/(v.length-1)*(w-4)+2).toFixed(1)},${(h-3-(x-lo)/sp*(h-6)).toFixed(1)}`);
 return `<svg class="t-sp ${up?"up":"down"}" data-hs="${v.map((x,i)=>T[i]+":"+Math.round(x*1e4)).join(",")}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><polyline points="${pts.join(" ")}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${pts[pts.length-1].split(",")[0]}" cy="${pts[pts.length-1].split(",")[1]}" r="2.4" fill="currentColor"/></svg>`}
function tHero(c,M){
 const open=Date.now()<RAIDOPEN,rs=nextReset(state.reg),at=FL&&FL.at&&FL.at[state.reg];const top=M&&M.up[0];
 const tile=(cls,ico,lab,val,sub,attr)=>{const bt=/data-tab/.test(attr||"");return `<${bt?"button type=\"button\"":"div"} class="t-stat ${cls}"${attr||""}>${ico}<span class="t-stx"><small>${lab}</small><b>${val}</b><em>${sub}</em></span></${bt?"button":"div"}>`};
 return `<section class="t-hero${c?"":" nochar"}">
 <div class="t-hl">
  <h1>${c?`Hello${c.name?", "+esc(c.name):"!"}`:`Hello! <span class="t-h2s">Make more gold in WoW Forever today</span>`}</h1>
  <p>${c?`Here's your best farm, gold goal, cooldowns and auction house movers for your level ${esc(charLine(c))} on ${esc(houseLine(c))}.`:"Live flips, auction house movers, the best farms for your level and raid week prep. Set up your character first and all of it is tuned to you."}</p>
  ${c?`<div id="charSlot" class="t-chars">${chipHtml()}</div><div class="t-cta"><button type="button" class="rbtn" data-goatlas="finder">My best farms</button><button type="button" class="g-go" data-tab="flip">Today's flips →</button></div>`
  :`<div class="t-start" role="group" aria-labelledby="tStartH"><div class="t-sth"><span class="t-step">1</span><div><b id="tStartH">Start here: pick your class</b><small>Then your level, spec and professions. Every farm, flip, gold goal and guide on the site follows your character.</small></div></div>
  <div class="t-cls">${CLASSES.map(x=>`<button type="button" data-gstart="${x.id}" style="--cc:${ccolor(x.id)}" aria-label="Set up a ${esc(x.name)}">${cic(x.id)}<span>${esc(x.name)}</span></button>`).join("")}</div>
  <div class="t-stf"><button type="button" class="rbtn t-stbtn" data-gchar>Set up your character</button><span>Takes 30 seconds · no account · saved in this browser</span></div></div>`}</div>
 <div class="t-stats">
  ${tile("t-raid",gimg("raids","lg"),open?"Raids open in":"Weekly reset in",until(open?RAIDOPEN:rs,1),open?"Tier 1 · Dec 9, 3 PM Pacific":esc(fmtWhen(rs)),' data-tab="raids"')}
  ${tile("t-flips",gimg("today","lg"),M&&!M.now.length?"Close to a flip":"Flips to buy now",M?String(M.now.length||M.watch.length):"…",M?(M.now.length?"listed under their buy price":"within 25% of the buy price"):"loading",' data-tab="flip"')}
  ${tile("t-rise",top?`<span class="t-fic">${ficon(top.c.m)}</span>`:gimg("finder","lg"),"Biggest riser",top?esc(top.c.m.n):M?"Steady market":"…",top?`<span class="up">+${top.d>=100?Math.round(top.d):top.d.toFixed(1)}%</span> · ${fgt(top.c.M)}`:"no big moves today",top?` data-flip="${top.c.id}" tabindex="0"`:"")}
  ${tile("t-live",gimg("cd","lg"),"Items on this house",M?M.count.toLocaleString():"…",at?"updated "+esc(ago(at)):"prices refresh hourly")}
 </div></section>`}
function tRows(L,kind){return `<ul class="t-ml">${L.map(x=>{const c=x.c||x;
 const right=kind==="flip"?`<span class="t-mv"><b class="up">+${cn(c.profit)}</b><small>a flip</small></span>`:kind==="watch"?`<span class="t-mv"><b>${Math.round(c.gap*100)}%</b><small>above buy</small></span>`:`<span class="t-mv">${pct(x.d)}<small>${cn(c.M)}</small></span>`;
 const sub=kind==="flip"||kind==="watch"?`buy under ${cn(c.bMax)} · sells ~${cn(c.sLo)}`:`${Math.round(c.real).toLocaleString()} sold a day`;
 return `<li data-flip="${c.id}" tabindex="0">${ficon(c.m)}<span class="t-mn"><b>${esc(c.m.n)}</b><small>${sub}</small></span>${kind==="flip"||kind==="watch"?"":tSpark(c)}${right}</li>`}).join("")}</ul>`}
function tBoard(M){const hd=(ic,t,s)=>`<div class="t-ch"><span class="t-dot ${ic}"></span><div><h4>${t}</h4><small>${s}</small></div></div>`;
 if(!M)return `<section class="card t-board"><div class="g-gh">${gimg("today","lg")}<div><h3 class="g-title">Market board: ${esc(hname(hk()))}</h3></div></div><div class="loading">Loading your auction house…</div></section>`;
 const fl=M.now.length?M.now.slice(0,5):M.watch.slice(0,5),fk=M.now.length?"flip":"watch";
 return `<section class="card t-board"><div class="g-gh">${gimg("today","lg")}<div><h3 class="g-title">Market board: ${esc(hname(hk()))}</h3></div><button type="button" class="g-go" data-tab="flip">All flips →</button></div>
 <div class="t-cols">
  <div class="t-col">${hd("gold",M.now.length?"Flip right now":"Almost a flip",M.now.length?"Listed under the buy price":"Nothing under its buy price this hour. These are closest.")}${fl.length?tRows(fl,fk):`<p class="g-gn">Nothing close this hour. Check back after the next refresh.</p>`}</div>
  <div class="t-col">${hd("up","Rising","Market price vs the past few days")}${M.up.length?tRows(M.up.slice(0,5),"mv"):`<p class="g-gn">No big risers today.</p>`}</div>
  <div class="t-col">${hd("down","Falling","Cheaper than usual: buy what you need")}${M.dn.length?tRows(M.dn.slice(0,5),"mv"):`<p class="g-gn">No big drops today.</p>`}</div>
 </div>
 <p class="g-fn t-fn">Rising and falling compare today's market price with the past few days' median, for materials, consumables and food selling 15+ a day. Flip prices leave room for the 5% cut and the deposit.</p></section>`}
const TBR=[["60","60"],["50","50–59"],["40","40–49"],["30","30–39"],["20","20–29"],["10","10–19"]];
function tFarmVal(f){const d=typeof fDrift==="function"?fDrift(f):1,rep=f.gph?gmid(f.gph)*d:null,P=pjFor([f.id],false),pj=P?P.hi:null;const v=typeof blendG==="function"?withGx(blendG(f.gph&&typeof repLo==="function"?repLo(f.gph)*d:rep,P,rep),gxMid(f.gx))||0:Math.max(rep||0,pj||0);return{rep,pj,v}}
function tFarms(){const br=TBR.some(b=>b[0]===G.tbr)?G.tbr:"60";
 const L=FARMS.filter(f=>f.br===br).map(f=>Object.assign({f},tFarmVal(f))).filter(x=>x.v>0).sort((a,b)=>b.v-a.v);const top=[];
 for(const x of L){if(top.length>=6)break;if(top.filter(y=>y.f.zone===x.f.zone).length>=2)continue;top.push(x)}
 const card=(x,i)=>{const f=x.f,w=wayList(f)[0];return `<article class="t-farm">
  ${f.map?`<button class="fmap t-fmap" data-zoom="${f.id}" aria-label="Enlarge the ${esc(f.zone)} map">${zoneMap(f)}</button>`:`<div class="t-fmap t-nomap">${gimg("finder","xl")}<span>${esc(f.zone)}</span></div>`}
  <span class="t-rk">${i+1}</span>
  <div class="t-fb"><h4>${esc(f.n)}</h4><div class="g-tags"><span class="pill">${esc(f.zone)}</span><span class="pill">Level ${esc(f.lvl)}</span></div>
  <div class="t-fv"><small>Estimated</small><b>≈ ${pjg(x.v)}</b><small>an hour</small></div>
  <div class="t-fa">${w?`<button class="way sm" data-way="${esc(w.cmd)}" title="Copy this /way command for TomTom"><code>${esc(w.cmd.replace(/^\/way /,"/way "))}</code><span class="cp">${CPI}</span></button>`:""}<button type="button" class="g-go sm" data-goto="${f.id}">Details →</button></div></div></article>`};
 return `<section class="card t-farms" id="finder"><div class="g-gh">${gimg("finder","lg")}<div><h3 class="g-title">Best Current Gold Per Hour Farms by Level</h3></div><button type="button" class="g-go" data-tab="atlas">Farm Spots →</button></div>
 <div class="t-pick"><span class="t-plab">Your level</span><div class="t-seg" role="group" aria-label="Level range">${TBR.map(([k,l])=>`<button type="button" data-tbr="${k}" aria-pressed="${k===br}">${l}</button>`).join("")}</div></div>
 ${top.length?`<div class="t-fgrid">${top.map(card).join("")}</div>`:`<div class="loading">Pricing the farms…</div>`}
 <div class="g-ff"><button type="button" class="rbtn" data-gchar>Rank them for my class and professions</button><span class="g-fn">Estimated is what most players should make at today's prices on your auction house, not the best hour anyone posted. Time one hour yourself before you commit.</span></div></section>`}
function tRaidWeek(c,M){const open=Date.now()<RAIDOPEN;
 const cons=TRAIDCONS.map(n=>M&&M.byName[n]).filter(Boolean).slice(0,8);
 const crow=x=>{const prev=x.hv.length>=2?fmed(x.hv.slice(0,-1)):null,d=prev?(x.M-prev)/prev*100:null;return `<li data-flip="${x.id}" tabindex="0">${ficon(x.m)}<span class="t-mn"><b>${esc(x.m.n)}</b><small>${Math.round(x.real).toLocaleString()} sold a day</small></span><span class="t-mv"><b>${cn(x.M)}</b><small>${d==null?"":pct(d)}</small></span></li>`};
 return `<section class="card t-raidw"><div class="g-gh">${gimg("raids","lg")}<div><h3 class="g-title">Tier 1 raid week</h3></div><button type="button" class="g-go" data-tab="raids">Raids →</button></div>
 <div class="t-rcards">${Object.entries(TRAIDS).map(([id,r])=>`<a data-nav href="${rHref("raids/"+id)}" class="t-rc" data-graid="${id}">${gimg(r.ic,"lg")}<span><b>${esc(r.n)}</b><small>${r.sz} players · ${r.bosses.length} boss${r.bosses.length>1?"es":""}${r.att!=="None"?" · attunement":""}</small></span></a>`).join("")}</div>
 <div class="t-rclock">${open?`<div><small>Opens in</small><b>${until(RAIDOPEN)}</b></div>`:""}<div><small>${state.reg==="eu"?"Europe":"Americas"} reset</small><b>${until(nextReset(state.reg),1)}</b></div><div><small>Resets</small><b>${state.reg==="eu"?"Wed 5 AM CET":"Tue 7 AM Pacific"}</b></div></div>
 <h5 class="t-h5">Raid consumables on your auction house</h5>${cons.length?`<ul class="t-ml t-cons">${cons.map(crow).join("")}</ul>`:M?`<p class="g-gn">No raid consumables listed on this house yet.</p>`:`<div class="loading">Loading prices…</div>`}
 <p class="g-fn t-fn">Raiders stock up in the days before the weekly reset, so buy dips early in the week and post in the evenings before it.</p></section>`}
function tSetup(){return `<section class="card t-setup"><div class="g-gh">${gimg("goal","lg")}<div><h3 class="g-title">Make this page yours</h3></div></div>
 <ul class="t-ben">${[["finder","Farm picks for your character","Ranked for your level, class, spec and professions, with the map and /way."],["goal","A gold goal","Track your mount savings and how many hours of farming are left."],["cd","Cooldown timers","Know when your transmutes and Mooncloth are ready, with reminders."],["raids","Every tab follows you","Consumables, enchants, BiS and guides open on your spec."]].map(([i,b,s])=>`<li>${gimg(i)}<span><b>${b}</b><small>${s}</small></span></li>`).join("")}</ul>
 <button type="button" class="rbtn g-big" data-gchar>Set up your character</button><p class="g-gn">Saved in this browser only. Add as many characters as you like.</p></section>`}
function tExplore(){return `<section class="t-explore"><div class="t-xh"><h3 class="g-title">Explore the tools</h3></div>
 <div class="t-xgrid">${TEXPL.map(([t,n,s])=>`<a data-nav ${t==="blog"?'data-ext href="/blog/"':`href="${rHref(tabH(t))}"`} class="t-x" data-tab="${t}">${TABIMG[t]?`<img src="${TABIMG[t]}" alt="" width="40" height="40" decoding="async">`:""}<span><b>${esc(n)}</b><small>${esc(s)}</small></span></a>`).join("")}</div></section>`}
function quickLinks(c){if(!c)return "";const sp=specOf(c),C=clsObj(c.cls);const p=c.profs;
 const L=[["classes",`${C.name} gold guide`,`Every way a ${sp} ${C.name} makes gold`,cic(c.cls)],["bis",`${sp} BiS list`,"Pre-raid and Tier 1",spIco(c.cls,sp)||cic(c.cls)],["cons",`${sp} consumables`,"What to bring and what it costs",kimg("Major Healing Potion","sm")||ic("flask")],...p.map(x=>["prof",`${pname(x)} 1-300`,"Trainers, steps and shopping list",kimg("_p_"+x,"sm"),x])];
 return `<div class="g-gh">${cic(c.cls)}<div><h3 class="g-title">Shortcuts for your ${esc(sp)} ${esc(C.name)}</h3></div></div><div class="g-ql">${L.map(([t,h,s,i,arg])=>`<button type="button" class="g-q" data-tab="${t}"${arg?` data-gprofgo="${arg}"`:""}>${i}<span><b>${esc(h)}</b><small>${esc(s)}</small></span></button>`).join("")}</div>`}
/* Two-column Today sections: items are written in reading order into the first column (that's the phone and tablet order);
   when two columns show, each item goes to whichever column is shorter so neither side ends in a big empty gap. */
function tBalance(){const box=document.querySelector("#v-today .t-bal");if(!box)return;const c1=box.querySelector(".t-c1"),c2=box.querySelector(".t-c2");
 const items=[...(G.tbItems&&G.tbBox===box?G.tbItems:[...c1.children,...c2.children])];G.tbItems=items;G.tbBox=box;
 const two=getComputedStyle(box).gridTemplateColumns.split(" ").length>1;items.forEach(x=>c1.appendChild(x));if(!two)return;
 let h1=0,h2=0;const gap=16;items.forEach((x,i)=>{const h=x.getBoundingClientRect().height+gap;if(i===0||h1<=h2){c1.appendChild(x);h1+=h}else{c2.appendChild(x);h2+=h}})}
let tBalT;addEventListener("resize",()=>{clearTimeout(tBalT);tBalT=setTimeout(()=>{if(state.tab==="today")tBalance()},120)});
/* Weekly market report link (Jared picked A on desktop, A1 on phones): a thin strip above the Hello box for the week
   after each report comes out. market-report/latest.json is written at deploy by mkreports.js. */
let WRL=null,WRLL=false;
function tReport(){if(!WRLL){WRLL=true;fetch("/market-report/latest.json",{cache:"no-store"}).then(r=>r.ok?r.json():null).then(d=>{if(!d)return;WRL=d;const el=document.querySelector("#v-today .t-hero");if(el&&!document.querySelector("#v-today .wrA"))el.insertAdjacentHTML("beforebegin",tReport())}).catch(()=>{})}
 if(!WRL||Date.now()>Date.parse(WRL.end+"T00:00:00Z")+8*864e5)return"";
 const mv=WRL.movers.map(([n,c])=>`${esc(n)} ${c>0?"up":"down"} ${Math.abs(c)}%`);
 return`<a class="wrA" href="${esc(WRL.url)}"><b>Weekly market report</b><span class="wr-d">${esc(WRL.label)}</span><span class="wr-t">${mv.join(", ")}${mv.length?", and the rest of the week's biggest movers":"The week's biggest risers and fallers"}</span><span class="wr-go">Read it →</span></a>`}
function vToday(){const el=$("#v-today");const c=curChar();loadFP();const M=tMarket();
 el.innerHTML=`${tReport()}${tHero(c,M)}
 ${tBoard(M)}
 ${c?`${finderHtml(true)}<div class="t-two t-bal eq"><div class="t-stack t-c1">${goalHtml()}${tRaidWeek(c,M)}${cdHtml()}<section class="card t-qlc">${quickLinks(c)}</section></div><div class="t-stack t-c2"></div></div>`
  :`<div class="t-two t-bal"><div class="t-stack t-c1">${tFarms()}${tRaidWeek(c,M)}${cdHtml()}</div><div class="t-stack t-c2"></div></div>`}
 ${tExplore()}${c?"":tAbout()}`;tBalance()}
/* Dec 11 (SEO): a short plain-language intro to the site at the bottom of Today for visitors without a character,
   so the home page says in words what Forever Stacks is and links the most searched guides. */
function tAbout(){const L=[["atlas","Best gold farms by level"],["flip","AH flips"],["prices","Auction house prices"],["classes/mage","Mage gold guide"],["prof/alchemy","Alchemy 1-300"],["bis/warrior/fury","Fury Warrior BiS"],["raids/ony","Onyxia's Lair guide"],["passive","Mount and raid costs"]];
 return `<section class="t-about"><h2 class="g-title">A WoW Forever gold guide built on live prices</h2>
 <p>Forever Stacks is a free gold-making site for World of Warcraft: Forever. Every price here comes from Blizzard's own auction house data for all 24 WoW Forever auction houses (Normal, PvP, RP and RP-PvP, each with Alliance, Horde and Blackwater, in the US and EU), refreshed every hour. That is why the gold per hour on each farm, the flips and the crafting profits match what you will see in game.</p>
 <p>Pick the farm that fits your level, check what your loot is worth before you sell it, and plan your professions, BiS gear and raid consumables around what they cost on your own auction house.</p>
 <nav class="t-alinks" aria-label="Popular guides">${L.map(([h,n])=>`<a href="${rHref(h)}">${esc(n)}</a>`).join("")}<a href="/farms/">All farms by zone</a><a href="/items/">Item price lookup</a></nav></section>`}

/* ---------- Routing, sharing and wiring ---------- */
function growRoute(h){h=decodeURIComponent(h||"");if(h==="watch")h="prices";if(h==="gear")h="profit";const [t,a,b]=h.split("/");if(!VIEWS[t])return;state.tab=t;
 if(t==="atlas"&&a){state.atype="all";G.scrollTo=a==="finder"?"finder":"farm-"+a}
 if(t==="classes"&&a&&CLASSES.some(c=>c.id===a)){state.cls=a;const C=clsObj(a);const s=b&&C.specs.find(x=>slug(x.name)===b);state.cspec=s?s.name:"all";state.type="all"}
 if(t==="bis"&&a&&CCLS.some(c=>c[0]===a)){state.bcls=a;if(b)store.set("bspec:"+a,a+"/"+b)}
 if(t==="prof"&&a&&PROF.some(p=>p.id===a))state.prof=a;
 if(t==="rot")rotRoute(h);
 if(t==="raids"&&a&&TRAIDS[a])state.raid=a;
 if(t==="profit"&&a&&PA_ORDER.includes(a)){const c=paCfg();c.prof=a;const m=/^(\d+)-(\d+)$/.exec(b||"");if(m){c.from=Math.max(1,Math.min(299,+m[1]));c.to=Math.max(c.from+1,Math.min(300,+m[2]))}paSave(c)}
 if((t==="cons"||t==="ench")&&a&&CCLS.some(c=>c[0]===a))state[t==="cons"?"ccls":"ecls"]=a;
 if(t==="ench"&&a&&b&&ESPK.some(x=>x.c===a&&x.k===b))store.set("espec:"+a,b)}
function curHash(){const t=state.tab;
 if(t==="classes"&&state.cls&&state.cls!=="all")return "classes/"+state.cls+(state.cspec&&state.cspec!=="all"?"/"+slug(state.cspec):"");
 if(t==="rot")return rotH();
 if(t==="bis")return bisH(state.bcls||store.get("bcls",state.ccls||"warrior"));
 if(t==="prof")return "prof/"+state.prof;if(t==="raids")return "raids/"+(state.raid||"bd");
 if(t==="profit"){const c=paCfg();return "profit/"+c.prof+"/"+c.from+"-"+c.to}
 if(t==="cons")return "cons/"+state.ccls;if(t==="ench")return enchH(state.ecls);return t}
function growAfter(){const id=G.scrollTo;if(!id)return;const x=document.getElementById(id);if(!x)return;G.scrollTo=null;setTimeout(()=>{x.scrollIntoView({behavior:"auto",block:"start"});x.classList.remove("flash");void x.offsetWidth;x.classList.add("flash")},30)}
function doShare(btn){const url=rUrl(btn.dataset.share),t=btn.dataset.stitle;
 if(navigator.share&&matchMedia("(pointer:coarse)").matches){navigator.share({title:t+" · Forever Stacks",url}).catch(()=>{})}else copyText(t+" · Forever Stacks\n"+url,btn)}
function growInit(){try{const u=window.claude&&window.claude.use;if(u)window.claude.use("downloads").then(x=>{G.dl=x}).catch(()=>{})}catch(_){}G.sess=store.get("gsess",1);G.opt=store.get("gopt",G.opt);G.rlvl=store.get("rlvl",1);G.tbr=store.get("tbr","60");{const c=curChar();if(c){state.fac=c.fac;state.rule=c.rule;state.reg=c.reg;["fac","rule","reg"].forEach(k=>store.set(k,state[k]))}}renderChip();
 document.addEventListener("click",e=>{const t=e.target.closest("button,a[data-nav],[data-flip]");if(!t)return;const d=t.dataset;
  if(d.share){doShare(t);return}
  if(d.dcopy){copyText(G.dc[d.dcopy]||"",t);return}
  if("gchar" in d){openChar(false);return}
  if(d.gswitch){switchChar(d.gswitch);return}
  if("gnew" in d){openChar(true);return}
  if("gall" in d){openAll();return}
  if(d.gstart){state.cls=d.gstart;openChar(false);return}
  if(d.gsess){G.sess=+d.gsess;store.set("gsess",G.sess);VIEWS[state.tab]();return}
  if(d.goatlas){state.tab="atlas";state.atype="all";G.scrollTo="finder";render();return}
  if(d.gprofgo){state.prof=d.gprofgo;store.set("prof",state.prof);render();syncHash();return}
  if(d.tbr){G.tbr=d.tbr;store.set("tbr",G.tbr);const y=scrollY;VIEWS[state.tab]();scrollTo(0,y);return}
  if(d.graid){state.raid=d.graid;if(state.tab!=="raids"){state.tab="raids";render();syncHash();scrollTo(0,0);return}vRaids();syncHash();return}
  if(d.grlvl){G.rlvl=+d.grlvl;store.set("rlvl",G.rlvl);const y=scrollY;VIEWS[state.tab]();scrollTo(0,y);return}
  if(d.pst&&state.tab==="raids"){setTimeout(()=>{const y=scrollY;vRaids();scrollTo(0,y)},0);return}
  if(d.gotobis){state.tab="bis";state.bph=d.gotobis;render();syncHash();scrollTo(0,0);return}
  if(d.ggoal){goalSet(g=>g.k=d.ggoal);const y=scrollY;VIEWS[state.tab]();scrollTo(0,y);return}
  if(d.gcd){const c=curChar();if(c){c.cds=c.cds||{};c.cds[d.gcd]=Date.now();putChar(c);const y=scrollY;VIEWS[state.tab]();scrollTo(0,y);toast(d.gcd+" timer started.")}return}
  if(d.gclr){const c=curChar();if(c){delete c.cds[d.gclr];putChar(c);const y=scrollY;VIEWS[state.tab]();scrollTo(0,y)}return}
  if(d.gics){const c=curChar(),cd=PCD.find(x=>x.n===d.gics);if(c&&cd)icsFor(cd,c);return}
  setTimeout(syncHash,0)});
 document.addEventListener("change",e=>{const t=e.target;
  if(t.dataset&&t.dataset.gopt){G.opt[t.dataset.gopt]=t.checked;store.set("gopt",G.opt);VIEWS[state.tab]();return}
  if(t.id==="gGold"){const v=parseGold(t.value);goalSet(g=>{g.gold=v;g.at=Date.now()});const y=scrollY;VIEWS[state.tab]();scrollTo(0,y);return}
  if(t.id==="gAmt"){const v=parseGold(t.value);goalSet(g=>g.amt=v);const y=scrollY;VIEWS[state.tab]();scrollTo(0,y);return}
  if(t.id==="gHon"){goalSet(g=>g.hon=t.checked);const y=scrollY;VIEWS[state.tab]();scrollTo(0,y)}});
 document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target&&e.target.id==="gcLvlN"){e.preventDefault();e.target.blur();return}if(e.key==="Escape"){const a=$("#gallchars");if(a&&!a.hidden){closeAll();return}const b=$("#charbox");if(b&&!b.hidden)closeChar()}
  if(e.key==="Enter"&&(e.target.id==="gGold"||e.target.id==="gAmt"))e.target.blur()});
 document.addEventListener("toggle",e=>{if(e.target.classList&&e.target.classList.contains("g-more"))G.more=e.target.open},true);
 setInterval(()=>{document.querySelectorAll("[data-until]").forEach(s=>{const ms=+s.dataset.until-Date.now();s.textContent=dur(ms,!!s.dataset.short)})},30000)}
function syncHash(){navSync()}
