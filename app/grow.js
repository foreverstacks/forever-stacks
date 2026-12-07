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
function renderChip(){let b=$("#charChip");if(!b){$(".controls").insertAdjacentHTML("afterbegin",`<button type="button" id="charChip" class="g-chip"></button>`);b=$("#charChip")}
 const c=curChar();b.style.setProperty("--cc",c?ccolor(c.cls):"var(--gold)");
 b.innerHTML=c?`${cic(c.cls)}<span class="g-chipt"><b>${esc(c.name||"My character")}</b><small>${esc(charLine(c))} · ${esc(c.profs.map(pname).join(" and ")||"no professions set")}</small></span><span class="g-chipe">Edit</span>`
  :`<span class="g-chipplus">+</span><span class="g-chipt"><b>Set up your character</b><small>Level, class, spec and professions. Every tab follows it.</small></span>`;
 b.setAttribute("aria-label",c?"Edit your character":"Set up your character");
 let q=$("#charQuick");const others=chars().filter(x=>!c||x.id!==c.id);
 if(!q){b.insertAdjacentHTML("afterend",`<div id="charQuick" class="g-quick" role="group" aria-label="Switch character"></div>`);q=$("#charQuick")}
 q.innerHTML=c?others.slice(0,6).map(x=>`<button type="button" data-gswitch="${x.id}" style="--cc:${ccolor(x.cls)}" title="Switch to ${esc(x.name||"Unnamed")} (${esc(charLine(x))})" aria-label="Switch to ${esc(x.name||"Unnamed")}">${cic(x.cls)}<span>${esc((x.name||"?").slice(0,12))}</span></button>`).join("")+`<button type="button" class="g-qadd" data-gnew title="Add another character" aria-label="Add another character">+</button>`:"";
 q.hidden=!c}
function switchChar(id){store.set("char",id);const c=curChar();applyChar(c);renderChip();render();toast(`Switched to ${c.name||"Unnamed"}`)}
function openChar(add){let box=$("#charbox");if(!box){box=document.createElement("div");box.id="charbox";box.setAttribute("role","dialog");box.setAttribute("aria-modal","true");box.setAttribute("aria-label","Your characters");document.body.appendChild(box);
  box.addEventListener("click",charClick);box.addEventListener("input",charInput);box.addEventListener("change",charInput)}
 let c=add?null:curChar();if(!c){c=newChar();putChar(c);applyChar(c)}G.edit=c.id;drawChar();box.hidden=false;document.body.classList.add("g-noscroll");const f=box.querySelector("#gcName");if(f&&!c.name)f.focus()}
function closeChar(){const box=$("#charbox");if(box)box.hidden=true;document.body.classList.remove("g-noscroll");renderChip();render()}
function editC(){return chars().find(x=>x.id===G.edit)||curChar()}
function drawChar(){const box=$("#charbox"),c=editC();if(!box||!c)return;const L=chars(),C=clsObj(c.cls),sp=specOf(c);const ok=c.profs.length;
 box.innerHTML=`<div class="g-sheet" style="--cc:${ccolor(c.cls)}">
 <div class="g-sh"><div><span class="g-kick">Your characters</span><h3>Save every character you play</h3></div><button type="button" class="g-x" data-gclose aria-label="Close">✕</button></div>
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
  const rep=m.g?(m.g[0]+m.g[1])/2:null,P=pjFor(mPids(m),m.t==="skin"||have.has("skinning")&&m.t!=="craft"),pj=P?P.hi:null;let v=blendG(m.g?m.g[0]:null,P)||0;if(!v)continue;if(m.unv)v*=.85;
  const f=m.farm?FARMS.find(x=>x.id===[].concat(m.farm)[0]):null;if(f)[].concat(m.farm).forEach(id=>linked.add(id));
  out.push({key:"m",n:m.n,zone:f?f.zone:m.where,where:m.where,lvl:m.lvl,rep,pj,v,t,m,f,why:m.how,cls:true})}
 for(const f of FARMS){if(f.br==="dng"||linked.has(f.id))continue;const [a]=lvRange(f.lvl);if(a>L+1)continue;if(/Fishing/.test(f.lvl)&&!have.has("fishing"))continue;
  const ez=enemy.includes(f.zone);if(ez&&!O.enemy)continue;
  const rep=f.gph?gmid(f.gph):null,P=pjFor([f.id],have.has("skinning")),pj=P?P.hi:null;let v=blendG(f.gph?repLo(f.gph):null,P)||0;if(!v&&f.pk&&P)v=f.pk*P.rs[0].k;if(!v)continue;
  out.push({key:"f",n:f.n,zone:f.zone,where:f.zone,lvl:f.lvl,rep,pj,v,t:"grind",f,why:f.why,ez})}
 for(const s of GATHER){const nd=needProfs(s.skill);if(!nd.length||nd.some(p=>!have.has(p)))continue;const sk=+(s.skill.match(/\d+/)||[0])[0];if(L<sk/5-5)continue;
  const P=s.gm&&pjFor(["g_"+s.gm],false);const rep=(s.g[0]+s.g[1])/2,pj=P?P.hi:null;
  out.push({key:"r",n:s.n,zone:s.zone,where:s.zone,lvl:s.skill,rep,pj,v:blendG(s.g[0],P),t:"gather",r:s,why:s.note})}
 const short=G.sess<1;out.forEach(x=>{x.s=x.v*(short&&["dungeon","group"].includes(x.t)?.8:1)*(x.ez?.9:1)});
 return out.sort((a,b)=>b.s-a.s)}
function finderPicks(c){const all=finderPool(c),top=[];for(const x of all){if(top.length>=3)break;if(top.some(y=>y.zone===x.zone||y.n===x.n))continue;top.push(x)}
 return{top,rest:all.filter(x=>!top.includes(x)).slice(0,9),n:all.length}}
const firstSent=s=>{s=String(s||"");const m=s.match(/^.{40,220}?[.!?](\s|$)/);return m?m[0].trim():s.slice(0,200)};
function pickWay(x){const f=x.f;return f?wayList(f)[0]:null}
function pickGo(x){return x.f?`<button type="button" class="g-go" data-goto="${x.f.id}">Open in Farm atlas →</button>`:x.cls?`<button type="button" class="g-go" data-tab="classes">Open the ${esc(clsObj(curChar().cls).name)} guide →</button>`:`<button type="button" class="g-go" data-tab="atlas">See gathering routes →</button>`}
function pickBadges(x){return `<div class="g-bs"><div class="fg rep${x.rep?"":" none"}"><span class="pjl">Reported</span><b>${x.rep?pjg(x.rep)+" <span>an hour</span>":"No test yet"}</b></div><div class="fg pj${x.pj?"":" none"}"><span class="pjl">Projected</span><b>${x.pj?pjg(x.pj)+" <span>an hour</span>":"Not modelled"}</b></div></div>`}
function pickCard(x,i,big){const w=pickWay(x),hrs=SESS.find(s=>s[0]===G.sess)||SESS[1];const tot=x.v*G.sess;
 const tl=x.t==="grind"&&x.key==="f"?"Mob farm":MTN[x.t]||"Farm";
 return `<article class="g-pick${big?" big":""}${i===0?" first":""}">
 ${x.f?`<button class="fmap g-map" data-zoom="${x.f.id}" aria-label="Enlarge the ${esc(x.f.zone)} map">${zoneMap(x.f)}</button>`:`<div class="g-noimg">${kimg(tIco(x.t,curChar()&&curChar().cls),"xl")}</div>`}
 <div class="g-pb"><div class="g-ph"><span class="g-rank">${i===0?"Best pick":"Option "+(i+1)}</span><h4>${esc(x.n)}</h4>
 <div class="g-tags"><span class="pill">${esc(tl)}</span>${x.cls?`<span class="pill g-cp">${cic(curChar().cls)}Class method</span>`:""}<span class="pill">${esc(x.zone)}</span><span class="pill">${/^\d/.test(x.lvl)?"Level ":""}${esc(x.lvl)}</span>${x.ez?`<span class="pill g-ez">Other faction's land</span>`:""}</div></div>
 <div class="g-pv"><div class="g-tot"><small>In ${esc(hrs[1])}</small><b>≈ ${pjg(tot)}</b></div>${pickBadges(x)}</div>
 <p class="g-why">${esc(firstSent(x.why))}</p>
 <div class="g-pa">${w?`<button class="way" data-way="${esc(w.cmd)}" title="Copy this /way command for TomTom"><code>${esc(w.cmd)}</code><span class="cp">${CPI}Copy</span></button>`:""}${pickGo(x)}</div></div></article>`}
function finderHtml(compact){const c=curChar();
 if(!c)return `<section class="card g-finder g-empty" id="finder"><div class="g-fh">${gimg("finder","lg")}<div><span class="g-kick">Farm finder</span><h3>What should I farm right now?</h3><p>Tell us your level, class, spec and professions once. The finder ranks every farm spot, class method and gathering route for that character, priced on your own auction house.</p></div></div><button type="button" class="rbtn g-big" data-gchar>Set up your character</button></section>`;
 const {top,rest,n}=finderPicks(c);const hs=houseLine(c);
 const txt=`Farm picks for my ${charLine(c)} (${hs}), from Forever Stacks:\n`+top.map((x,i)=>{const w=pickWay(x);return `${i+1}. ${x.n} (${x.zone}): about ${pjg(x.v)} an hour${w?"\n   "+w.cmd:""}`}).join("\n")+"\n"+baseUrl()+"#atlas/finder";
 return `<section class="card g-finder" id="finder" style="--cc:${ccolor(c.cls)}">
 <div class="g-fh">${gimg("finder","lg")}<div class="g-fht"><span class="g-kick">Farm finder</span><h3>Best gold for your ${esc(charLine(c))}</h3><p>${n} farms fit this character on ${esc(hs)}. Ranked by gold an hour at today's prices, three different zones so you're not all on one camp.</p></div>
 <button type="button" class="g-edit" data-gchar>${cic(c.cls)}Change character</button></div>
 <div class="g-ctl"><div class="g-seg2" role="group" aria-label="Time you have">${SESS.map(([h,l,d])=>`<button type="button" data-gsess="${h}" aria-pressed="${G.sess===h}"><b>${l}</b><small>${d}</small></button>`).join("")}</div>
 <div class="g-tog">${[["group","Group runs"],["craft","Crafting"],["enemy","Other faction's zones"]].map(([k,l])=>`<label><input type="checkbox" data-gopt="${k}"${G.opt[k]?" checked":""}><span>${l}</span></label>`).join("")}</div></div>
 ${top.length?`<div class="g-picks">${top.map((x,i)=>pickCard(x,i,!compact&&i===0)).join("")}</div>
 ${rest.length&&!compact?`<details class="g-more"${G.more?" open":""}><summary>${rest.length} more options for this character</summary><ol class="g-list">${rest.map(x=>{const w=pickWay(x);return `<li><div><b>${esc(x.n)}</b><small>${esc(x.zone)} · ${/^\d/.test(x.lvl)?"level ":""}${esc(x.lvl)}${x.cls?" · class method":""}</small></div><span class="g-lg">${pjg(x.v)}<small>an hour</small></span>${x.f?`<button type="button" class="g-go sm" data-goto="${x.f.id}">Map →</button>`:x.cls?`<button type="button" class="g-go sm" data-tab="classes">Guide →</button>`:""}${w?`<button class="way sm" data-way="${esc(w.cmd)}" title="Copy /way">${CPI}</button>`:""}</li>`}).join("")}</ol></details>`:""}`
 :`<div class="g-none"><b>No farms fit this character yet.</b> Farms start at level 10. Raise the level, add a gathering profession, or turn on group runs.</div>`}
 <div class="g-ff">${dcBtn("finder",txt)}${compact?`<button type="button" class="g-go" data-goatlas="finder">All picks and options →</button>`:""}<span class="g-fn">Reported is what players measured; Projected is drop chances times today's prices. Time one hour yourself before you commit.</span></div></section>`}

/* ---------- Gold goals ---------- */
function goalList(c){const P=PONCE.flatMap(g=>g.items);const cost=n=>{const r=P.find(x=>x[0].startsWith(n));const m=r&&String(r[1]).match(/\d[\d,]*/);return m?+m[0].replace(/,/g,""):null};
 return [["ride","Apprentice riding","Level 40",cost("Apprentice Riding")||100,1],["epic","Epic riding","Level 60",cost("Journeyman Riding")||1000,1],
  ["pvpm",c.fac==="horde"?"Frostwolf Howler":"Stormpike Battle Charger","Alterac Valley mount",cost("Frostwolf Howler")||800,0],["saber","Winterspring Frostsaber","Wintersaber Trainers mount",cost("Winterspring Frostsaber")||1125,0],
  ["bank","All bank bag slots","8 slots",cost("Bank bag slots")||786,0],["custom","My own goal","Any amount",null,0]]}
function goalHtml(){const c=curChar();if(!c)return `<section class="card g-goal g-empty">${gimg("goal","lg")}<div><span class="g-kick">Gold goal</span><h3>Saving for a mount?</h3><p>Set up your character and pick a goal. We'll show how far you are and how many hours of your best farm it takes.</p><button type="button" class="rbtn" data-gchar>Set up your character</button></div></section>`;
 const L=goalList(c),g=c.goal||{k:c.lvl>=60?"epic":"ride",hon:false,gold:null,amt:null};const def=L.find(x=>x[0]===g.k)||L[1];
 const target=def[0]==="custom"?(g.amt||0):Math.round(def[3]*(def[4]&&g.hon?.9:1));const have=g.gold||0,left=Math.max(0,target-have),pct=target?Math.min(100,have/target*100):0;
 const top=finderPicks(c).top[0];const hrs=top&&top.v?left/top.v:null;
 return `<section class="card g-goal" style="--cc:${ccolor(c.cls)}"><div class="g-gh">${gimg("goal","lg")}<div><span class="g-kick">Gold goal</span><h3>${esc(def[1])}${target?` · ${target.toLocaleString()}g`:""}</h3></div></div>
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
 return `<section class="card g-cdc">${`<div class="g-gh">${gimg("cd","lg")}<div><span class="g-kick">Cooldown timers</span><h3>${mine.length?"Your profession cooldowns":"Profession cooldowns"}</h3></div></div>`}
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
  att:"None",bosses:["Chillhowl","Elder Tangleclaw","Khalith the Dreadspinner","Well of Sorrow","Amethrax","Del'lynar Songwood","Ravus and Darlissa","Sonya Darkhallow"],
  bnote:"8 bosses. The kill order may differ from this list. Sonya Darkhallow is most likely the last boss.",
  ent:[["Mount Hyjal","Halfway up the mountain. The exact spot may shift once the raid opens.",70,62,"Mount Hyjal","MountHyjal","low"],["Blackmaw Hold, Azshara","Enter the furbolg tunnel, clear through the dungeon and take the cave behind its last boss, Varrox Bleakhoof.",38.7,33.4,"Azshara","Azshara","medium"],["Winterspring","A second Barrow Deeps entrance is in Winterspring. The exact spot is added once the raid opens.",null,null,"Winterspring","Winterspring","low"]],
  loot:[["Malleable Essence of Nature","Epic reagent from disenchanting Barrow Deeps and Hyjal Summit gear. It's used in 97 crafting recipes, so enchanters with raid access hold a new trade good."],["Corrupted shards","Five unique shards named after Chillhowl, Elder Tangleclaw, Khalith, Well of Sorrow and Amethrax. Bind on pickup."],["Brooch of the Wardens","Unique, bind on pickup. Opens a prison area tied to the raid."]],
  prep:["No attunement: any level 60 can walk in.","Bring your Tier 1 crafted piece if your profession makes one: each raid drops only part of the set.","Bring a disenchanter: Malleable Essence of Nature is new, so there's no price history to lean on yet."]},
 hs:{n:"Hyjal Summit",sz:20,ic:"hs",zone:"Mount Hyjal",blurb:"A new 20-player Forever raid at the top of Mount Hyjal, near the World Tree. After its first guardian, three wings open.",
  att:"None",bosses:["Bandalar","Ancient of Decay","Time-Lost Battalion","Sylvestris Dusksong","Old Gloomlurker","Gharalis the Abyssal","Kathris the Haunted","Anara Chillwind","Elder Minderel","Tracker Stillwind","Council of Thorns","Nythus the Dreambound","The Wild King"],
  bnote:"13 bosses. The kill order may differ from this list. The Wild King is most likely the final boss.",
  ent:[["Summit of Eternity flight point","The closest flight point for both factions. The raid is at the summit near Nordrassil.",68.6,44.1,"Mount Hyjal","MountHyjal","medium"],["On foot from Everlook","From Everlook in Winterspring, go through Darkwhisper Gorge and up the mountain.",null,null,"Winterspring","Winterspring","low"]],
  loot:[["Taldramir, the Whispering Wood","The raid's legendary: a healer staff."],["Malleable Essence of Nature","Disenchanted from Hyjal Summit and Barrow Deeps gear, and needed for 97 crafting recipes."],["Conqueror of the Wilds","Achievement for defeating all 13 bosses. It grants one Legacy Point."]],
  prep:["No attunement.","Fly to the Summit of Eternity first so the flight point is learned before raid night.","The Guardians of Hyjal, who sell the crafted Tier 1 patterns, are based on this mountain."]},
 ony:{n:"Onyxia's Lair",sz:40,ic:"ony",zone:"Dustwallow Marsh",blurb:"The 40-player dragon fight in Dustwallow Marsh. Three phases and heavy fire damage, so it's the one raid that needs an attunement and fire resistance.",
  att:"Drakefire Amulet",bosses:["Onyxia"],bnote:"One boss in three phases with heavy fire damage.",
  ent:[["The Wyrmbog, Dustwallow Marsh","The lair entrance in the south of the marsh. The exact spot may shift once the raid opens.",52.6,76.8,"Dustwallow Marsh","DustwallowMarsh","low"]],
  loot:[["Tier 1 pieces","The Tier 1 set is split across all three raids, so Onyxia drops only part of it."]],
  prep:["Every player needs the Drakefire Amulet in their bags (it doesn't need to be worn).","Alliance chain starts at level 48 with “Dragonkin Menace” in Burning Steppes. Horde starts at level 55 with “Blood and Thunder” in Badlands. Both end by killing General Drakkisath in Upper Blackrock Spire for the Blood of the Black Dragon Champion.","Bring fire resistance gear and Greater Fire Protection Potions."]}};
function raidMap(k){const R=TRAIDS[k];const e=R.ent.filter(x=>x[2]!=null);const m=e[0];if(!m)return "";
 return zoneMap({zone:m[4],map:m[5],pins:m[6]==="low"?[]:[[m[2],m[3],R.n]],area:m[6]==="low"?[[m[2],m[3],5]]:[],conf:m[6]})}
function raidShop(){const c=curChar();const cls=c?c.cls:(state.pcls||state.ccls||"warrior");const sp=c?specOf(c):null;const L=CSPEC.filter(s=>s.c===cls);const s=L[sp?pspecIdx(cls,sp):Math.min(state.pspec||0,L.length-1)]||L[0];
 const t=CTIER[s.c+"|"+s.s];if(!t)return "";const raids=state.praids||["bd","hs","ony"],st=state.pst==null?1:state.pst,lvl=G.rlvl;
 const P=pv_plan(t,lvl,raids,st);const rows=P.rows.filter(r=>r.q>0).sort((a,b)=>b.cost-a.cost);const cl=CCLS.find(x=>x[0]===cls);
 const txt=`Raid night shopping list: ${s.s} ${cl[1]}, ${PSTYLE[st][0]} (${raids.map(r=>PRAIDS.find(x=>x[0]===r)[1]).join(", ")})\n`+rows.map(r=>`${r.q}× ${r.n}${r.p!=null?" ("+fgt(r.cost)+")":""}`).join("\n")+`\nTotal about ${fgt(P.tot)} on ${hname(hk())}\n${baseUrl()}#raids`;
 return `<section class="card g-shop" style="--cc:${ccolor(cls)}"><div class="g-gh">${gimg("goal","lg")}<div><span class="g-kick">Your raid week shopping list</span><h3>${esc(s.s)} ${esc(cl[1])} · ${esc(PSTYLE[st][0])}</h3></div><div class="g-shtot"><small>A week</small><b>${coin(P.tot)}</b></div></div>
 <div class="g-shc"><div class="g-seg2 sm" role="group" aria-label="How much to bring">${[[1,"Must have"],[2,"+ Recommended"],[3,"+ Luxury"]].map(([v,l])=>`<button type="button" data-grlvl="${v}" aria-pressed="${lvl===v}"><b>${l}</b></button>`).join("")}</div>
 <div class="g-seg2 sm" role="group" aria-label="Raid style">${PSTYLE.map((x,i)=>`<button type="button" data-pst="${i}" aria-pressed="${i===st}"><b>${x[0]}</b></button>`).join("")}</div></div>
 <ul class="g-shl">${rows.map(r=>`<li>${islot(r.n,"sm")}<span class="g-shn"><b>${r.q}×</b> ${esc(r.n)}${r.est?` <small>priced like ${esc(r.est)}</small>`:""}</span><span class="g-shp">${r.p!=null?coin(r.cost):'<span class="mut">no price yet</span>'}</span></li>`).join("")}</ul>
 <div class="g-ff">${dcBtn("shop",txt)}<button type="button" class="g-go" data-tab="passive">Full planner in the Spending guide →</button><span class="g-fn">Live prices on ${esc(hname(hk()))}. Raids: ${raids.map(r=>PRAIDS.find(x=>x[0]===r)[1]).join(", ")} (change them in the Spending guide).</span></div></section>`}
function raidClock(){const open=Date.now()<RAIDOPEN,rs=nextReset(state.reg);
 return `<div class="g-clock"><div class="g-ck">${open?`<small>Raids open in</small><b>${until(RAIDOPEN)}</b><span>${esc(fmtWhen(RAIDOPEN))} your time · 3:00 PM Pacific, Dec 9</span>`:`<small>Weekly raid reset in</small><b>${until(rs)}</b><span>${esc(fmtWhen(rs))} your time</span>`}</div>
 <div class="g-ck2"><div><small>Americas reset</small><b>Tuesday 7:00 AM Pacific</b></div><div><small>Europe reset</small><b>Wednesday 5:00 AM CET</b></div><div><small>${state.reg==="eu"?"Your next (Europe)":"Your next (Americas)"}</small><b>${esc(fmtWhen(rs))}</b></div></div></div>`}
function vRaids(){const el=$("#v-raids");const k=TRAIDS[state.raid]?state.raid:"bd",R=TRAIDS[k];
 const ways=R.ent.map(e=>{const w=e[2]!=null?`/way ${e[4]} ${(+e[2]).toFixed(1)} ${(+e[3]).toFixed(1)} ${e[0].includes("flight")?e[0]:R.n+" entrance"}`:"";return `<li><div><b>${esc(e[0])}</b><span>${esc(e[1])}</span></div>${w?`<button class="way" data-way="${esc(w)}" title="Copy this /way command for TomTom"><code>${esc(w)}</code><span class="cp">${CPI}Copy</span></button>`:""}<span class="conf ${e[6]}">${CONF[e[6]]}</span></li>`}).join("");
 el.innerHTML=`<div class="chero"><h2>Tier 1 raids</h2><p class="chsub">Barrow Deeps, Hyjal Summit and Onyxia's Lair open together on December 9. Bosses, entrances with waypoints, what's known to drop, how to get in, and what your raid week costs.</p></div>
 ${raidClock()}
 <div class="g-rtabs" role="tablist" aria-label="Raid">${Object.entries(TRAIDS).map(([id,r])=>`<button type="button" role="tab" data-graid="${id}" aria-selected="${id===k}">${gimg(r.ic)}<span><b>${esc(r.n)}</b><small>${r.sz} players · ${r.bosses.length} boss${r.bosses.length>1?"es":""}</small></span></button>`).join("")}</div>
 <section class="card g-raid"><div class="g-rh">${gimg(R.ic,"xl")}<div class="g-rht"><span class="g-kick">${R.sz}-player raid · ${esc(R.zone)}</span><h3>${esc(R.n)}</h3><p>${esc(R.blurb)}</p></div>${shareBtn("raids/"+k,R.n+": bosses, entrances and prep")}</div>
 <div class="g-facts"><div><small>Players</small><b>${R.sz}</b></div><div><small>Bosses</small><b>${R.bosses.length}</b></div><div><small>Attunement</small><b>${esc(R.att)}</b></div><div><small>Lockout</small><b>Weekly</b></div></div>
 <div class="g-rgrid"><div class="g-rmap">${raidMap(k)}</div><div><h4 class="g-h4">Entrances</h4><ul class="g-ent">${ways}</ul></div></div></section>
 <div class="g-r2"><section class="card"><h4 class="g-h4">Bosses</h4><ol class="g-boss">${R.bosses.map((b,i)=>`<li><span class="g-bn">${i+1}</span><b>${esc(b)}</b></li>`).join("")}</ol><p class="g-gn">${esc(R.bnote)}</p></section>
 <section class="card"><h4 class="g-h4">What's known to drop</h4><ul class="g-loot">${R.loot.map(([n,d])=>`<li><b>${esc(n)}</b><span>${esc(d)}</span></li>`).join("")}</ul><p class="g-gn">Boss loot tables live on Blizzard's servers until the first kills, so full drop lists by boss arrive here after December 9. Your class's Tier 1 set bonuses and crafted piece are already on <button type="button" class="g-link" data-gotobis="t1">BIS Lists, Raid tier 1</button>.</p></section></div>
 <section class="card g-prep"><h4 class="g-h4">Before raid night</h4><ul>${R.prep.map(p=>`<li>${esc(p)}</li>`).join("")}</ul></section>
 ${raidShop()}`}

/* ---------- Today ---------- */
function marketPulse(){const k=hk();if(typeof FL==="undefined"||!FL||FL.v!==2)return `<div class="loading">Loading your auction house…</div>`;if(!flHouse(k))return `<div class="loading">Loading ${esc(hname(k))}…</div>`;
 const rows=(FL.h[k]||[]).map(r=>{try{return fcalc(r,k)}catch(_){return null}}).filter(Boolean);
 const com=c=>FM&&FM.items[c.id]&&c.m.stk>1&&["Material","Consumable","Food"].includes(c.m.cat)&&!c.m.slot&&!/Writ|Crate|Pattern|Recipe|Formula|Plans|Schematic/.test(c.m.n);const best=rows.filter(c=>com(c)&&c.now&&c.profit>0.05&&c.real>=3&&c.risk!=="High").sort((a,b)=>b.gday-a.gday).slice(0,4);
 const mv=rows.filter(c=>com(c)&&c.hv.length>=3&&c.S>=15&&c.M>=0.2).map(c=>{const prev=fmed(c.hv.slice(0,-1));return{c,d:prev?(c.M-prev)/prev*100:0}}).filter(x=>Math.abs(x.d)>=8);
 const up=mv.filter(x=>x.d>0).sort((a,b)=>b.d-a.d).slice(0,3),dn=mv.filter(x=>x.d<0).sort((a,b)=>a.d-b.d).slice(0,3);
 const mrow=x=>`<li data-flip="${x.c.id}" tabindex="0">${ficon(x.c.m)}<span class="g-mn">${esc(x.c.m.n)}</span><span class="g-mp">${cn(x.c.M)}</span>${pct(x.d)}</li>`;
 return `<div class="g-mk"><div><h5>Flip right now</h5>${best.length?`<ul class="g-ml">${best.map(c=>`<li data-flip="${c.id}" tabindex="0">${ficon(c.m)}<span class="g-mn">${esc(c.m.n)}<small>buy under ${cn(c.bMax)} · sells ~${cn(c.sLo)}</small></span><span class="g-mp up">+${cn(c.profit)}</span></li>`).join("")}</ul>`:`<p class="g-gn">Nothing listed under its buy price right now. Check back after the next refresh.</p>`}</div>
 <div><h5>Rising</h5>${up.length?`<ul class="g-ml">${up.map(mrow).join("")}</ul>`:`<p class="g-gn">No big risers.</p>`}<h5>Falling</h5>${dn.length?`<ul class="g-ml">${dn.map(mrow).join("")}</ul>`:`<p class="g-gn">No big drops.</p>`}</div></div>
 <div class="g-ff"><button type="button" class="g-go" data-tab="flip">All flips →</button><span class="g-fn">Changes compare today's market price with the past few days' median, for materials, consumables and food selling 15+ a day.</span></div>`}
function quickLinks(c){if(!c)return "";const sp=specOf(c),C=clsObj(c.cls);const p=c.profs;
 const L=[["classes",`${C.name} gold guide`,`Every way a ${sp} ${C.name} makes gold`,cic(c.cls)],["bis",`${sp} BiS list`,"Pre-raid and Tier 1",spIco(c.cls,sp)||cic(c.cls)],["cons",`${sp} consumables`,"What to bring and what it costs",kimg("Major Healing Potion","sm")||ic("flask")],...p.map(x=>["prof",`${pname(x)} 1-300`,"Trainers, steps and shopping list",kimg("_p_"+x,"sm"),x])];
 return `<div class="g-ql">${L.map(([t,h,s,i,arg])=>`<button type="button" class="g-q" data-tab="${t}"${arg?` data-gprofgo="${arg}"`:""}>${i}<span><b>${esc(h)}</b><small>${esc(s)}</small></span></button>`).join("")}</div>`}
function vToday(){const el=$("#v-today");const c=curChar();const hr=new Date().getHours();const hi=hr<5?"Late night":hr<12?"Good morning":hr<18?"Good afternoon":"Good evening";loadFP();
 el.innerHTML=`<div class="chero g-hero"><h2>${c?`${hi}${c.name?", "+esc(c.name):""}`:"Your WoW Forever gold plan for today"}</h2><p class="chsub">${c?`Your ${esc(charLine(c))} on ${esc(houseLine(c))}: today's best farm, your goal, your cooldowns and what's moving on your auction house.`:"Set up your character once and this page shows your best farm, your gold goal, your cooldowns and what's moving on your auction house, every time you come back."}</p></div>
 ${raidClock().replace('class="g-clock"','class="g-clock g-tclock"')}
 ${finderHtml(true)}
 <div class="g-tg">${goalHtml()}${cdHtml()}</div>
 <section class="card g-pulse"><div class="g-gh">${gimg("today","lg")}<div><span class="g-kick">Your auction house</span><h3>${esc(hname(hk()))}</h3></div></div>${marketPulse()}</section>
 ${c?`<section class="card g-qls"><div class="g-gh">${gimg("raids","lg")}<div><span class="g-kick">Raid week</span><h3>Tier 1 opens Dec 9</h3></div><button type="button" class="g-go" data-tab="raids">Raids →</button></div>${quickLinks(c)}</section>`:""}`}

/* ---------- Routing, sharing and wiring ---------- */
function growRoute(h){h=decodeURIComponent(h||"");if(h==="watch")h="prices";if(h==="gear")h="profit";const [t,a,b]=h.split("/");if(!VIEWS[t])return;state.tab=t;
 if(t==="atlas"&&a){state.atype="all";G.scrollTo=a==="finder"?"finder":"farm-"+a}
 if(t==="classes"&&a&&CLASSES.some(c=>c.id===a)){state.cls=a;const C=clsObj(a);const s=b&&C.specs.find(x=>slug(x.name)===b);state.cspec=s?s.name:"all";state.type="all"}
 if(t==="bis"&&a&&CCLS.some(c=>c[0]===a)){state.bcls=a;if(b)store.set("bspec:"+a,a+"/"+b)}
 if(t==="prof"&&a&&PROF.some(p=>p.id===a))state.prof=a;
 if(t==="raids"&&a&&TRAIDS[a])state.raid=a;
 if(t==="profit"&&a&&PA_ORDER.includes(a)){const c=paCfg();c.prof=a;const m=/^(\d+)-(\d+)$/.exec(b||"");if(m){c.from=Math.max(1,Math.min(299,+m[1]));c.to=Math.max(c.from+1,Math.min(300,+m[2]))}paSave(c)}
 if((t==="cons"||t==="ench")&&a&&CCLS.some(c=>c[0]===a))state[t==="cons"?"ccls":"ecls"]=a}
function curHash(){const t=state.tab;
 if(t==="classes"&&state.cls&&state.cls!=="all")return "classes/"+state.cls+(state.cspec&&state.cspec!=="all"?"/"+slug(state.cspec):"");
 if(t==="bis"&&state.bcls){const k=store.get("bspec:"+state.bcls,"");return "bis/"+state.bcls+(k?"/"+k.split("/")[1]:"")}
 if(t==="prof")return "prof/"+state.prof;if(t==="raids")return "raids/"+(state.raid||"bd");
 if(t==="profit"){const c=paCfg();return "profit/"+c.prof+"/"+c.from+"-"+c.to}
 if(t==="cons")return "cons/"+state.ccls;if(t==="ench")return "ench/"+state.ecls;return t}
function growAfter(){const id=G.scrollTo;if(!id)return;const x=document.getElementById(id);if(!x)return;G.scrollTo=null;setTimeout(()=>{x.scrollIntoView({behavior:"auto",block:"start"});x.classList.remove("flash");void x.offsetWidth;x.classList.add("flash")},30)}
function doShare(btn){const url=baseUrl()+"#"+btn.dataset.share,t=btn.dataset.stitle;
 if(navigator.share&&matchMedia("(pointer:coarse)").matches){navigator.share({title:t+" · Forever Stacks",url}).catch(()=>{})}else copyText(t+" · Forever Stacks\n"+url,btn)}
function growInit(){try{const u=window.claude&&window.claude.use;if(u)window.claude.use("downloads").then(x=>{G.dl=x}).catch(()=>{})}catch(_){}G.sess=store.get("gsess",1);G.opt=store.get("gopt",G.opt);G.rlvl=store.get("rlvl",1);renderChip();
 $("#charChip").onclick=()=>openChar(false);$("#charQuick").onclick=e=>{const t=e.target.closest("button");if(!t)return;if(t.dataset.gswitch)switchChar(t.dataset.gswitch);else if("gnew" in t.dataset)openChar(true)};
 document.addEventListener("click",e=>{const t=e.target.closest("button,[data-flip]");if(!t)return;const d=t.dataset;
  if(d.share){doShare(t);return}
  if(d.dcopy){copyText(G.dc[d.dcopy]||"",t);return}
  if("gchar" in d){openChar(false);return}
  if(d.gsess){G.sess=+d.gsess;store.set("gsess",G.sess);VIEWS[state.tab]();return}
  if(d.goatlas){state.tab="atlas";state.atype="all";G.scrollTo="finder";render();return}
  if(d.gprofgo){state.prof=d.gprofgo;store.set("prof",state.prof);render();syncHash();return}
  if(d.graid){state.raid=d.graid;vRaids();syncHash();return}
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
 document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target&&e.target.id==="gcLvlN"){e.preventDefault();e.target.blur();return}if(e.key==="Escape"){const b=$("#charbox");if(b&&!b.hidden)closeChar()}
  if(e.key==="Enter"&&(e.target.id==="gGold"||e.target.id==="gAmt"))e.target.blur()});
 document.addEventListener("toggle",e=>{if(e.target.classList&&e.target.classList.contains("g-more"))G.more=e.target.open},true);
 setInterval(()=>{document.querySelectorAll("[data-until]").forEach(s=>{const ms=+s.dataset.until-Date.now();s.textContent=dur(ms,!!s.dataset.short)})},30000)}
function syncHash(){try{const h=curHash();if(location.hash.slice(1)!==h)history.replaceState(null,"","#"+h)}catch(_){}}
