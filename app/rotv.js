// ===== Rotations & Talents tab (injected inside app.js's block, after bisv.js) =====
// Data: rotd/index.json (classes, specs, which guides exist) and rotd/<class>.json (talent trees, spell tooltips, guides),
// both written by app/mkrot.js from app/rot/ (talents.json from Wowhead's WoW Forever data + the guide files), which also
// checks every build. Icons: rotd/<class>.webp (56 px game icons, 12 per row; ix = position on the sheet).
// Routes: rot (all guides), rot/<class>, rot/<class>/<spec>/<activity> (a spec without activity opens its first guide).
let ROTI=null,ROTIL=null;const ROTC={},ROTCL={};
const ROT_TAG={core:["Core","core","Take it in every version of this build."],flex:["Flexible","flex","Good, but these points can move to the alternative."],situational:["Situational","sit","Only worth it for some fights or play styles."]};
const ROT_FMT={dps:"DPS rotation",heal:"Healing guide",tank:"Tank guide",farm:"Farming guide",level:"Leveling guide"};
const ROT_DIFF=["","Easy to play","Medium difficulty","Hard to play well"];
const rotS=()=>state.rot||(state.rot={c:"",s:"",a:""});
const rotV=()=>typeof ROT_V!=="undefined"?ROT_V:"1";
function rotLoad(c){
 if(!ROTIL)ROTIL=fetch("rotd/index.json?v="+rotV()).then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{ROTI=d;if(state.tab==="rot")vRot()}).catch(()=>{ROTIL=null;rotErr()});
 if(c&&!ROTCL[c])ROTCL[c]=fetch("rotd/"+c+".json?v="+rotV()).then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{rotPrep(d);ROTC[c]=d;if(state.tab==="rot")vRot()}).catch(()=>{delete ROTCL[c];rotErr()})}
function rotErr(){const el=$("#v-rot");if(el&&state.tab==="rot")el.innerHTML=`<div class="card bis-err"><p>The guides could not load. Check your connection and <button type="button" class="rbtn" data-rretry="1">try again</button>.</p></div>`}
/* name -> [tree, index] for talents, so a guide can point at a talent the same way it points at a spell */
function rotPrep(C){C.tn={};C.trees.forEach((T,ti)=>T.t.forEach((t,k)=>{C.tn[t.n]=[ti,k]}))}
function rotRoute(h){const [,a,b,c]=String(h).split("/");const R=rotS();R.c=a&&typeof ROT_LIVE!=="undefined"&&Object.keys(ROT_LIVE).some(k=>k.startsWith(a+"/"))?a:"";R.s=R.c&&b?b:"";R.a=R.s&&c?c:"";if(R.c)store.set("rcls",R.c)}
function rotH(){const R=rotS();if(!R.c)return "rot";if(!R.s)return "rot/"+R.c;const k=typeof rotKey==="function"?rotKey("rot/"+R.c+"/"+R.s+"/"+(R.a||"")):null;
 if(k)return "rot/"+k;const d=typeof ROT_LIVE!=="undefined"&&Object.keys(ROT_LIVE).find(x=>x.startsWith(R.c+"/"+R.s+"/"));return d?"rot/"+d:"rot/"+R.c}
/* the guides of one spec, for links from BiS Gear and other tabs */
function rotFor(c,s){if(typeof ROT_LIVE==="undefined")return [];return Object.keys(ROT_LIVE).filter(k=>k.startsWith(c+"/"+s+"/")).map(k=>["rot/"+k,ROT_LIVE[k][5]])}
const rotCol=c=>{const x=CCLS.find(y=>y[0]===c);const v=x?x[2]:"#f5c542";return v==="#FFFFFF"?"#f3f3f3":v};
const rotSpIco=(c,n)=>spIco(c,n==="Feral"?"Feral (cat)":n);
function rotIco(c,x,cls){x=+x||0;return `<span class="rico ${cls||""}" style="--x:${x%12};--y:${Math.floor(x/12)};background-image:url(rotd/${c}.webp?v=${rotV()})" aria-hidden="true"></span>`}
/* a spell or talent by name: {n,x,h,d,lvl,tal:[ti,k]} */
function rotFind(C,n){const a=C.ab[n];if(a)return Object.assign({n},a);const t=C.tn[n];if(t){const T=C.trees[t[0]].t[t[1]];return {n,x:T.x,h:T.h,d:T.d[T.d.length-1],tal:t}}return null}
function rotAb(c,n,cls){const C=ROTC[c];const a=C&&rotFind(C,n);if(!a)return `<b>${esc(n)}</b>`;return `<button type="button" class="rab ${cls||""}" data-rab="${esc(n)}">${rotIco(c,a.x)}<span>${esc(n)}</span></button>`}
function rotAbs(c,a,cls){if(!a)return "";return (Array.isArray(a)?a:[a]).map(n=>rotAb(c,n,cls)).join("")}
/* text with [[Spell Name]] or [[Spell Name|label]] links */
function rotTxt(c,s){const out=[];let last=0;String(s||"").replace(/\[\[([^\]|]+)(?:\|([^\]]*))?\]\]/g,(m,n,l,i)=>{out.push(esc(s.slice(last,i)));const C=ROTC[c];const a=C&&rotFind(C,n);
  out.push(a?`<button type="button" class="rref" data-rab="${esc(n)}">${rotIco(c,a.x)}${esc(l||n)}</button>`:esc(l||n));last=i+m.length;return m});out.push(esc(String(s||"").slice(last)));return out.join("")}
const rotFd=d=>{const m=/^(\d{4})-(\d\d)(?:-(\d\d))?/.exec(d||"");if(!m)return esc(d||"");const M=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][+m[2]-1];return m[3]?`${M} ${+m[3]}, ${m[1]}`:`${M} ${m[1]}`};

/* ---------- UI state per guide: build, level, Talented perk, tree shown on phones ---------- */
const ROTU={};
function rotU(key,A){if(!ROTU[key]){const b=store.get("rbuild:"+key,"");ROTU[key]={b:A.builds.some(x=>x.id===b)?b:(A.builds.find(x=>x.def)||A.builds[0]).id,lvl:60,ti:null}}return ROTU[key]}
const rotMode=()=>store.get("rmode","full");
const rotPerk=()=>Math.max(0,Math.min(5,+store.get("rperk",0)||0));
const rotFirst=()=>10-rotPerk(); /* level of the first talent point */
/* ranks per tree at a level (builds without a level order always show the full build) */
function rotAlloc(B,lvl){const full=B.tal.map(s=>[...s].map(Number));if(!B.seq||lvl==null)return full;
 const n=Math.max(0,Math.min(B.seq.length,lvl-rotFirst()+1));const r=B.tal.map(s=>new Array(s.length).fill(0));for(let i=0;i<n;i++){const v=B.seq[i];r[v>>5][v&31]++}return r}
const rotMax=B=>Math.min(60,rotFirst()+B.seq.length-1);

/* ---------- talent trees ---------- */
function rotTree(c,C,B,ti,ranks,newV){const T=C.trees[ti],tal=T.t,rk=ranks[ti];const rows=Math.max(...tal.map(t=>t.r))+1;const spent=rk.reduce((a,b)=>a+b,0);
 const cells=tal.map((t,k)=>{const r=rk[k];const pre=!t.q||t.q.every(([i,n])=>rk[i]>=n);const st=r>=t.m?"max":r>0?"on":spent>=t.p&&pre?"avail":"off";const w=B.why[ti+"."+k];const tag=w&&ROT_TAG[w[0]];
  return `<button type="button" class="rt ${st}${tag?" g-"+tag[1]:""}${newV===ti*32+k?" new":""}" style="--r:${t.r};--c:${t.c}" data-rtal="${ti}.${k}" aria-label="${esc(t.n)}: ${r} of ${t.m} points${tag?", "+tag[0]:""}">${rotIco(c,t.x)}<span class="rtk">${r}/${t.m}</span></button>`}).join("");
 const arrows=[];tal.forEach((t,k)=>(t.q||[]).forEach(([i,n])=>{const s=tal[i];if(!s)return;const on=rk[i]>=n?" on":"";
  if(s.c===t.c)arrows.push(`<i class="ra v${on}" style="--c:${t.c};--r1:${s.r};--r2:${t.r}"></i>`);
  else if(s.r===t.r)arrows.push(`<i class="ra h${t.c<s.c?" l":""}${on}" style="--r:${t.r};--c1:${Math.min(s.c,t.c)};--c2:${Math.max(s.c,t.c)}"></i>`);
  else arrows.push(`<i class="ra h n${t.c<s.c?" l":""}${on}" style="--r:${s.r};--c1:${Math.min(s.c,t.c)};--c2:${Math.max(s.c,t.c)}"></i><i class="ra v e${on}" style="--c:${t.c};--r1:${s.r};--r2:${t.r}"></i>`)}));
 return `<div class="rtw" data-ti="${ti}"><div class="rth">${rotSpIco(c,T.n)}<b>${esc(T.n)}</b><span class="rtp">${spent}</span></div><div class="rtree" style="--rows:${rows}">${arrows.join("")}${cells}</div></div>`}
function rotTrees(c,C,B,lvl){const ranks=rotAlloc(B,lvl);const n=B.seq?Math.max(0,Math.min(B.seq.length,lvl-rotFirst()+1)):0;const newV=B.seq&&n>0&&lvl>=rotFirst()?B.seq[n-1]:-1;
 return {ranks,n,newV,html:C.trees.map((T,ti)=>rotTree(c,C,B,ti,ranks,newV)).join("")}}
function rotPoints(B,ranks){return ranks.map(r=>r.reduce((a,b)=>a+b,0))}

/* ---------- pages ---------- */
function vRot(){const el=$("#v-rot");const R=rotS();if(!ROTI){rotLoad(R.c);if(!el.innerHTML||!ROTCL[R.c])el.innerHTML=`<div class="loading">Loading the guides…</div>`;return}
 if(R.c&&!ROTC[R.c]){rotLoad(R.c);el.innerHTML=`<div class="loading">Loading the ${esc(R.c)} guides…</div>`;return}
 if(!R.c){el.innerHTML=rotLanding();return}
 const CI=ROTI.classes.find(x=>x.k===R.c);const C=ROTC[R.c];
 const sp=R.s&&C.specs.find(s=>s.k===R.s);const A=sp&&(sp.acts.find(a=>a.k===R.a)||sp.acts[0]);
 if(sp&&A){R.a=A.k;el.innerHTML=rotGuide(R.c,C,CI,sp,A);rotWire(R.c,C,sp,A);return}
 R.s="";R.a="";el.innerHTML=rotClass(R.c,C,CI)}
function rotCrumb(L){return `<nav class="rcrumb" aria-label="Breadcrumb">${L.map(([h,n],i)=>i<L.length-1?`<a data-nav data-rgo="${h}" href="${rHref(h)}">${esc(n)}</a><span aria-hidden="true">›</span>`:`<span aria-current="page">${esc(n)}</span>`).join("")}</nav>`}
function rotPick(c,s,a){const R=rotS();
 const cb=ROTI.classes.map(x=>x.has?`<a data-nav href="${rHref("rot/"+x.k)}" data-rcls="${x.k}" aria-pressed="${x.k===c}" style="--cc:${rotCol(x.k)}">${cic(x.k)}${esc(x.n)}</a>`:`<span class="rspx rclx" aria-disabled="true" title="${esc(x.n)} guides are being written">${cic(x.k)}${esc(x.n)}<small>Soon</small></span>`).join("");
 let sb="";const CI=c&&ROTI.classes.find(x=>x.k===c);
 if(CI)sb=CI.specs.map(x=>x.acts.length?`<a data-nav href="${rHref("rot/"+c+"/"+x.k+"/"+x.acts[0].k)}" data-rspec="${x.k}" aria-pressed="${x.k===s}">${rotSpIco(c,x.n)}<span class="spn">${esc(x.n)}<small>${esc(x.role)}</small></span></a>`:`<span class="rspx" aria-disabled="true">${rotSpIco(c,x.n)}<span class="spn">${esc(x.n)}<small>Guide coming soon</small></span></span>`).join("");
 const SI=CI&&s&&CI.specs.find(x=>x.k===s);
 const ab=SI&&SI.acts.length>0?SI.acts.map(x=>`<a data-nav href="${rHref("rot/"+c+"/"+s+"/"+x.k)}" data-ract="${x.k}" aria-pressed="${x.k===a}" class="live"><b>${esc(x.n)}</b><small>Level ${esc(x.lv)}</small></a>`).join(""):"";
 return `<div class="pick"><div class="pkl"><span>Class</span></div><div class="chips ctr" role="group" aria-label="Class">${cb}</div>
 ${CI?`<div class="pkl"><span>Specialization</span></div><div class="chips ctr spk" role="group" aria-label="Specialization">${sb}</div>`:""}
 ${ab?`<div class="pkl"><span>Activity</span></div><div class="bphase ract" style="--n:${Math.min(4,SI.acts.length)}" role="group" aria-label="Activity">${ab}</div>`:""}</div>`}
function rotCards(){const L=typeof ROT_LIVE!=="undefined"?ROT_LIVE:{};
 return `<div class="rgcards">${Object.keys(L).map(k=>{const [ti,de,fm,sn,cn,an]=L[k];const c=k.split("/")[0];return `<a data-nav data-rgo="rot/${k}" class="card rgc" href="${rHref("rot/"+k)}" style="--cc:${rotCol(c)}">${rotSpIco(c,sn)}<span class="rgct"><b style="color:${rotCol(c)}">${esc(sn+" "+cn)}</b><span class="rgca">${esc(an)}</span><small>${esc(ROT_FMT[fm]||"Guide")}</small></span></a>`}).join("")}</div>`}
function rotLanding(){const M=rMeta("rot",{CLASSES,CCLS,PROF,TRAIDS});
 return `<div class="chero"><h1>WoW Forever ${esc("Rotations and Talent Builds")}</h1><p class="chsub">Interactive talent trees and play guides for each class, spec and activity. Every talent, spell and number is checked against WoW Forever's own game data and the current Forever guides, and each guide shows the day it was last checked.</p></div>
 ${rotPick("","","")}
 <section class="card rsec"><h2 class="rsh">Guides You Can Read Now</h2>${rotCards()}<p class="rnote">These are the first four guides. More classes and specs are being written and checked the same way.</p></section>
 <section class="card rsec rhow"><h2 class="rsh">How These Guides Work</h2><ul class="rlist">
 <li><div><b>Talent trees you can explore</b> Tap or hover any talent to see what each rank does, why the build takes it and what to take instead.</div></li>
 <li><div><b>Level by level</b> Leveling and farming builds have a level slider: pick your level and the tree shows the points you have now, with the next ones in order.</div></li>
 <li><div><b>Quick Reference or Detailed Guide</b> Quick Reference keeps only what you need at the keyboard; the Detailed Guide explains every choice.</div></li>
 <li><div><b>Forever only</b> Spells, ranks and numbers come from WoW Forever's own data, not from old Classic guides. Anything that could not be confirmed is left out.</div></li></ul></section>
`}
function rotClass(c,C,CI){const col=rotCol(c);
 return `${rotCrumb([["rot","Rotations & Talents"],["rot/"+c,CI.n]])}<div class="chero"><h1>${esc(CI.n)} Talents and Rotations for WoW Forever</h1><p class="chsub">${esc(CI.blurb)}</p></div>
 ${rotPick(c,"","")}
 <div class="rspecs">${C.specs.map(s=>`<section class="card rspc" style="--cc:${col}"><div class="rspch">${rotSpIco(c,s.n)}<div><h2 style="color:${col}">${esc(s.n)} ${esc(CI.n)}</h2><span class="pill">${esc(s.role)}</span></div></div>
 ${s.blurb?`<p>${esc(s.blurb)}</p>`:""}
 ${s.acts.length?`<div class="rspa">${s.acts.map(a=>`<a data-nav data-rgo="rot/${c}/${s.k}/${a.k}" class="rbtnl" href="${rHref("rot/"+c+"/"+s.k+"/"+a.k)}"><b>${esc(a.n)}</b><small>${esc(ROT_FMT[a.fmt]||"Guide")} · Level ${esc(a.lv)}</small></a>`).join("")}</div>`:`<p class="rsoonp">This guide is being written and checked against the live game.</p>`}</section>`).join("")}</div>`}

function rotGuide(c,C,CI,sp,A){const col=rotCol(c);const key=c+"/"+sp.k+"/"+A.k;const U=rotU(key,A);const B=A.builds.find(b=>b.id===U.b)||A.builds[0];const mode=rotMode();const quick=mode==="quick";
 const M=rMeta("rot/"+key,{CLASSES,CCLS,PROF,TRAIDS});const lvlOn=!!B.seq;if(lvlOn)U.lvl=Math.max(rotFirst(),Math.min(rotMax(B),U.lvl));
 const T=rotTrees(c,C,B,lvlOn?U.lvl:null);const pts=rotPoints(B,T.ranks);if(U.ti==null)U.ti=sp.tree;
 const fullPts=rotPoints(B,rotAlloc(B,null));
 const secs=A.secs.filter(s=>!quick||s.q);
 const copy=`${sp.n} ${CI.n} talents: ${B.n} (${fullPts.join("/")})\n`+C.trees.map((Tr,ti)=>{const L=Tr.t.map((t,k)=>[t.n,+B.tal[ti][k]]).filter(x=>x[1]>0);return L.length?Tr.n+": "+L.map(([n,r])=>n+" "+r).join(", "):""}).filter(Boolean).join("\n")+"\n"+rUrl("rot/"+key);
 return `${rotCrumb([["rot","Rotations & Talents"],["rot/"+c,CI.n],["rot/"+key,sp.n+" · "+A.n]])}
 <div class="chero"><h1>${esc(M.h1)}</h1><p class="chsub">${rotTxt(c,A.intro)}</p></div>
 ${rotPick(c,sp.k,A.k)}
 <section class="card rhead" style="--cc:${col}"><div class="rhm">${rotSpIco(c,sp.n)}<div class="rhmt"><span class="rhn" style="color:${col}">${esc(sp.n)} ${esc(CI.n)} · ${esc(A.n)}</span>
 <span class="rhs">${esc(sp.role)} · ${esc(ROT_FMT[A.fmt]||"Guide")} · Level ${esc(A.lv)} · ${esc(ROT_DIFF[sp.diff]||"")}</span></div>
 <div class="g-bact">${shareBtn("rot/"+key,sp.n+" "+CI.n+" "+A.n+" guide")}${dcBtn("rot",copy,"Copy talents")}</div></div>
 <p class="rver"><span class="rvb">Last checked ${rotFd(A.ver)}</span><span class="rvb">Game version ${esc(A.patch)}</span><span class="rvb">Talent data from build ${esc(C.build||ROTI.build)}</span></p>
 <div class="rmode" role="group" aria-label="Guide mode"><button type="button" data-rmode="quick" aria-pressed="${quick}"><b>Quick Reference</b><small>Only what to press</small></button><button type="button" data-rmode="full" aria-pressed="${!quick}"><b>Detailed Guide</b><small>Every choice explained</small></button></div></section>
 <section class="card rsec rbuild" id="rs-build" style="--cc:${col}"><h2 class="rsh">Talent Build</h2>
 ${A.builds.length>1?`<div class="rbsel" role="group" aria-label="Build">${A.builds.map(b=>`<button type="button" data-rbuild="${esc(b.id)}" aria-pressed="${b.id===B.id}"><b>${esc(b.n)}</b><small>${b.def?"Recommended":"Alternative"} · ${rotPoints(b,rotAlloc(b,null)).join("/")}</small></button>`).join("")}</div>`:""}
 <div class="rbh"><h3>${esc(B.n)}</h3><span class="pill rpts">${fullPts.join(" / ")}</span>${B.def?`<span class="pill rdef">Recommended</span>`:""}</div>
 <p class="rbsum">${rotTxt(c,B.sum)}</p>
 ${B.note?`<p class="rbnote">${rotTxt(c,B.note)}</p>`:""}
 ${!quick&&(B.pros.length||B.cons.length)?`<div class="rpc"><div><h4>Strengths</h4><ul>${B.pros.map(x=>`<li>${rotTxt(c,x)}</li>`).join("")}</ul></div><div><h4>Weaknesses</h4><ul>${B.cons.map(x=>`<li>${rotTxt(c,x)}</li>`).join("")}</ul></div></div>`:""}
 ${lvlOn?rotLvlBar(B,U):""}
 <div class="rttabs" role="tablist" aria-label="Talent tree">${C.trees.map((Tr,ti)=>`<button type="button" role="tab" data-rti="${ti}" aria-selected="${ti===U.ti}">${rotSpIco(c,Tr.n)}<span>${esc(Tr.n)}</span><b class="rtp" data-rtpn="${ti}">${pts[ti]}</b></button>`).join("")}</div>
 <div class="rtrees" id="rtrees" data-ti="${U.ti}">${T.html}</div>
 <div class="rleg"><span class="rlg g-core">Core</span><span class="rlg g-flex">Flexible</span><span class="rlg g-sit">Situational</span><span class="rlgt">Tap or hover a talent for every rank, why it is taken and what to take instead.</span></div>
 ${B.respec?`<p class="rbnote"><b>Respec:</b> ${rotTxt(c,B.respec)}</p>`:""}</section>
 ${!quick?rotWhy(c,C,B):""}
 ${lvlOn&&!quick?rotOrder(c,C,B,U):""}
 ${secs.map(s=>rotSec(c,s,lvlOn?U.lvl:null)).join("")}
 ${A.links.length?`<section class="card rsec rlinks"><h2 class="rsh">Related Guides</h2><div class="rlk">${A.links.map(([h,n])=>`<a data-nav data-rgo="${esc(h)}" href="${rHref(h)}">${esc(n)}</a>`).join("")}</div></section>`:""}
 <details class="card srcs"><summary>Sources <small>${A.src.length}</small></summary><p class="bsrcn">Talent ranks, spell costs, cooldowns and descriptions come from WoW Forever's own game data (client build ${esc(C.build||ROTI.build)}), read through Wowhead's Forever database. The build and the play advice were compared with the dated Forever guides below and checked against the live tooltips; where guides disagree, the guide says so. Last checked ${rotFd(A.ver)} for game version ${esc(A.patch)}.</p><div class="srcl">${A.src.map(([n,u,d])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}${d?` <small>(${rotFd(d)})</small>`:""}</a>`).join("")}</div></details>`}
function rotLvlBar(B,U){const f=rotFirst(),mx=rotMax(B),pk=rotPerk();
 return `<div class="rlvl"><div class="rlvt"><button type="button" class="rlb" data-rlv="-1" aria-label="One level down">‹</button><label for="rlvlr">Level <b id="rlvn">${U.lvl}</b></label><button type="button" class="rlb" data-rlv="1" aria-label="One level up">›</button></div>
 <input type="range" id="rlvlr" min="${f}" max="${mx}" step="1" value="${U.lvl}" aria-label="Character level">
 <div class="rlvi" id="rlvi">${rotLvInfo(B,U)}</div>
 <div class="rperk" role="group" aria-label="Talented perk rank"><span>Talented perk</span>${[0,1,2,3,4,5].map(i=>`<button type="button" data-rperk="${i}" aria-pressed="${i===pk}">${i?i:"None"}</button>`).join("")}<small>Each rank gives your first talent point one level earlier (first point at level ${f}).</small></div></div>`}
function rotLvInfo(B,U){const C=ROTC[rotS().c];const n=Math.max(0,Math.min(B.seq.length,U.lvl-rotFirst()+1));const v=n>0?B.seq[n-1]:null;
 const nm=v!=null?C.trees[v>>5].t[v&31]:null;const rk=v!=null?B.seq.slice(0,n).filter(x=>x===v).length:0;
 const nx=n<B.seq.length?C.trees[B.seq[n]>>5].t[B.seq[n]&31]:null;const ms=B.ms&&B.ms[String(n+9)];
 return `<span><b>${n}</b> of ${B.seq.length} points spent.</span>${nm?`<span>This level: <button type="button" class="rref" data-rtal="${v>>5}.${v&31}">${rotIco(rotS().c,nm.x)}${esc(nm.n)} ${rk}/${nm.m}</button></span>`:""}${nx?`<span>Next: ${esc(nx.n)}</span>`:`<span>Build complete.</span>`}${ms?`<span class="rms">${rotTxt(rotS().c,ms)}</span>`:""}`}
function rotWhy(c,C,B){const groups=C.trees.map((T,ti)=>[T,ti,T.t.map((t,k)=>[t,k,+B.tal[ti][k]]).filter(x=>x[2]>0)]).filter(g=>g[2].length);
 return `<section class="card rsec rwhy"><h2 class="rsh">Why Each Talent</h2>${groups.map(([T,ti,L])=>`<h3 class="rwt">${esc(T.n)} <span>${L.reduce((a,x)=>a+x[2],0)} points</span></h3><ul class="rwl">${L.map(([t,k,r])=>{const w=B.why[ti+"."+k]||[];const tag=ROT_TAG[w[0]]||ROT_TAG.flex;
  return `<li><button type="button" class="rwi" data-rtal="${ti}.${k}" aria-label="${esc(t.n)} details">${rotIco(c,t.x)}<span class="rtk">${r}/${t.m}</span></button><div><div class="rwn"><b>${esc(t.n)}</b><span class="rtag g-${tag[1]}">${tag[0]}</span></div><p>${rotTxt(c,w[1]||"")}</p>${w[2]?`<p class="ralt"><b>Instead:</b> ${rotTxt(c,w[2])}</p>`:""}</div></li>`}).join("")}</ul>`).join("")}</section>`}
function rotOrder(c,C,B,U){const f=rotFirst();const cnt={};const runs=[];
 B.seq.forEach((v,i)=>{cnt[v]=(cnt[v]||0)+1;const last=runs[runs.length-1];const ms=B.ms&&B.ms[String(i+10)];
  if(last&&last.v===v&&!last.ms)Object.assign(last,{b:f+i,r2:cnt[v],ms});else runs.push({v,a:f+i,b:f+i,r1:cnt[v],r2:cnt[v],ms})});
 const rows=runs.map(R=>{const t=C.trees[R.v>>5].t[R.v&31];
  return `<li class="${U.lvl>=R.a&&U.lvl<=R.b?"cur":""}${R.a>U.lvl?" later":""}" data-a="${R.a}" data-b="${R.b}"><span class="rol">${R.a===R.b?R.a:R.a+"–"+R.b}</span><button type="button" class="rref" data-rtal="${R.v>>5}.${R.v&31}">${rotIco(c,t.x)}${esc(t.n)}</button><span class="ror">${R.r1===R.r2?R.r1:R.r1+"–"+R.r2}/${t.m}</span>${R.ms?`<span class="rms">${rotTxt(c,R.ms)}</span>`:""}</li>`}).join("");
 return `<details class="card rsec rorder" open><summary><h2 class="rsh">Talent Order Level by Level</h2></summary><p class="rsx">One point per level from level ${f}. Points that go into the same talent in a row are grouped.</p><ol class="rol2" id="rorder">${rows}</ol></details>`}

/* ---------- guide sections ---------- */
function rotLvTag(it,lvl){if(!it.lv)return "";return `<span class="rlv${lvl!=null&&it.lv>lvl?" no":""}">${lvl!=null&&it.lv>lvl?"Not yet: level "+it.lv:"From level "+it.lv}</span>`}
function rotItems(c,items,cls,lvl){return items.map(it=>`<li class="${lvl!=null&&it.lv>lvl?"later":""}">${it.a?`<span class="rabs">${rotAbs(c,it.a)}</span>`:""}<div>${it.w?`<span class="rwhen">${rotTxt(c,it.w)}</span>`:""}${rotLvTag(it,lvl)}<p>${rotTxt(c,it.lv?String(it.t||"").replace(/^From (level )?\d+: ?(.)/,(m,l,ch)=>ch.toUpperCase()):it.t)}</p>${it.x?`<p class="rx">${rotTxt(c,it.x)}</p>`:""}</div></li>`).join("")}
function rotSec(c,S,lvl){const it=S.items||[];let body="";
 if(S.type==="steps")body=`<ol class="rsteps">${rotItems(c,it,"",lvl)}</ol>`;
 else if(S.type==="prio")body=`<ol class="rprio">${rotItems(c,it,"",lvl)}</ol>`;
 else if(S.type==="list")body=`<ul class="rlist">${rotItems(c,it,"",lvl)}</ul>`;
 else if(S.type==="cards")body=`<div class="rcards">${it.map(x=>`<div class="rcard"><h3>${esc(x.t)}</h3>${x.a?`<div class="rabs">${rotAbs(c,x.a)}</div>`:""}<p>${rotTxt(c,x.x||"")}</p></div>`).join("")}</div>`;
 else if(S.type==="phases")body=`<div class="rphases">${it.map(P=>{const here=lvl!=null&&lvl>=P.from&&lvl<=P.to;return `<div class="rph${here?" here":""}"><div class="rphh"><span class="rphl">Level ${P.from} to ${P.to}</span><h3>${esc(P.t)}</h3>${here?`<span class="pill rhere">Your level</span>`:""}</div>${P.x?`<p class="rx">${rotTxt(c,P.x)}</p>`:""}<ol class="rsteps">${rotItems(c,P.items||[],"",lvl)}</ol></div>`}).join("")}</div>`;
 else if(S.type==="text")body=it.map(x=>`<p class="rtext">${rotTxt(c,x.t)}</p>`).join("");
 else if(S.type==="stats")body=`<ol class="rstats">${it.map(x=>`<li><div><b>${esc(x.t)}</b><p>${rotTxt(c,x.x||"")}</p></div></li>`).join("")}</ol>`;
 else if(S.type==="mistakes")body=`<ul class="rmist">${it.map(x=>`<li><span class="rmx" aria-hidden="true">✕</span><div><b>${rotTxt(c,x.t)}</b>${x.x?`<p>${rotTxt(c,x.x)}</p>`:""}</div></li>`).join("")}</ul>`;
 return `<section class="card rsec r-${S.type}" id="rs-${esc(S.id)}"><h2 class="rsh">${esc(S.t)}</h2>${S.x?`<p class="rsx">${rotTxt(c,S.x)}</p>`:""}${body}${S.note?`<p class="rnote">${rotTxt(c,S.note)}</p>`:""}</section>`}

/* ---------- live updates while the level slider moves (no full redraw, so the slider keeps the finger) ---------- */
let ROTW=null;
function rotWire(c,C,sp,A){ROTW={c,C,sp,A}}
function rotLvSet(lvl){if(!ROTW)return;const {c,C,sp,A}=ROTW;const key=c+"/"+sp.k+"/"+A.k;const U=rotU(key,A);const B=A.builds.find(b=>b.id===U.b)||A.builds[0];if(!B.seq)return;
 U.lvl=Math.max(rotFirst(),Math.min(rotMax(B),lvl));const T=rotTrees(c,C,B,U.lvl);const box=$("#rtrees");if(box)box.innerHTML=T.html;
 rotPoints(B,T.ranks).forEach((p,ti)=>{const b=document.querySelector(`[data-rtpn="${ti}"]`);if(b)b.textContent=p});
 const r=$("#rlvlr");if(r&&+r.value!==U.lvl)r.value=U.lvl;const n=$("#rlvn");if(n)n.textContent=U.lvl;const i=$("#rlvi");if(i)i.innerHTML=rotLvInfo(B,U);
 document.querySelectorAll("#rorder li").forEach(li=>{const a=+li.dataset.a,b=+li.dataset.b;li.classList.toggle("cur",U.lvl>=a&&U.lvl<=b);li.classList.toggle("later",a>U.lvl)});
 const ph=A.secs.find(s=>s.type==="phases");const el=ph&&document.getElementById("rs-"+ph.id);if(el&&(rotMode()!=="quick"||ph.q))el.outerHTML=rotSec(c,ph,U.lvl)}

/* ---------- tooltips: hover on desktop, tap anywhere ---------- */
function rotTipHtml(d){const C=ROTC[rotS().c];if(!C||!ROTW)return "";const c=ROTW.c;let h="";
 if(d.rtal){const [ti,k]=d.rtal.split(".").map(Number);const T=C.trees[ti],t=T.t[k];const key=c+"/"+ROTW.sp.k+"/"+ROTW.A.k;const U=rotU(key,ROTW.A);const B=ROTW.A.builds.find(b=>b.id===U.b)||ROTW.A.builds[0];
  const r=rotAlloc(B,B.seq?U.lvl:null)[ti][k],full=+B.tal[ti][k];const w=B.why[ti+"."+k];const tag=w&&ROT_TAG[w[0]];
  const req=[];if(t.p)req.push(`Requires ${t.p} points in ${esc(T.n)}`);(t.q||[]).forEach(([i,n])=>req.push(`Requires ${n} point${n>1?"s":""} in ${esc(T.t[i].n)}`));
  let lv="";if(B.seq&&full){const L=[];B.seq.forEach((v,i)=>{if(v===ti*32+k)L.push(rotFirst()+i)});lv=`<div class="rtl lv">Points at level${L.length>1?"s":""} ${L.join(", ")}</div>`}
  const cur=r>0?t.d[r-1]:"",nxt=r<t.m?t.d[r]:"";
  h=`<div class="rtip-h">${rotIco(c,t.x,"big")}<div><b class="rtn">${esc(t.n)}</b><span class="rtr">Rank ${r}/${t.m}${B.seq&&r!==full?` · ${full}/${t.m} in the full build`:""}</span></div></div>
  ${t.h&&t.h.length?`<div class="rtl hd">${t.h.map(esc).join(" · ")}</div>`:""}${req.map(x=>`<div class="rtl rq">${x}</div>`).join("")}
  ${cur?`<div class="rtl">${esc(cur)}</div>`:""}${nxt?`<div class="rtl nx"><b>${r?"Next rank":"Rank 1"}:</b> ${esc(nxt)}</div>`:""}${lv}
  ${w?`<div class="rtip-w"><span class="rtag g-${tag[1]}">${tag[0]}</span> ${rotTxt(c,w[1])}${w[2]?`<div class="ralt"><b>Instead:</b> ${rotTxt(c,w[2])}</div>`:""}</div>`:full?"":`<div class="rtip-w rno">Not taken in this build.</div>`}`}
 else if(d.rab){const a=rotFind(C,d.rab);if(!a)return "";if(a.tal)return rotTipHtml({rtal:a.tal.join(".")});
  h=`<div class="rtip-h">${rotIco(c,a.x,"big")}<div><b class="rtn">${esc(a.n)}</b><span class="rtr">Learned at level ${a.lvl}${a.rk>1?` · ${a.rk} ranks`:""}</span></div></div>
  ${a.h&&a.h.length?`<div class="rtl hd">${a.h.map(esc).join(" · ")}</div>`:""}<div class="rtl">${esc(a.d)}</div>${a.rk>1?`<div class="rtl rq">Numbers shown are for the highest rank.</div>`:""}`}
 return h}
function rotTip(d){const h=rotTipHtml(d);if(!h)return;let box=$("#rottip");
 if(!box){box=document.createElement("div");box.id="rottip";box.setAttribute("role","dialog");box.setAttribute("aria-modal","true");document.body.appendChild(box);box.addEventListener("click",e=>{if(e.target===box||e.target.closest(".btclose"))box.hidden=true})}
 box.innerHTML=`<div class="btbox rtbox"><button type="button" class="btclose" aria-label="Close">×</button>${h}</div>`;box.hidden=false;rotHov(null);const cb=box.querySelector(".btclose");if(cb)cb.focus({preventScroll:true})}
let ROTHT=null;
function rotHov(t){let f=$("#rothov");if(!t){if(f)f.hidden=true;return}const h=rotTipHtml(t.dataset);if(!h)return;
 if(!f){f=document.createElement("div");f.id="rothov";f.setAttribute("aria-hidden","true");document.body.appendChild(f)}
 f.innerHTML=h;f.hidden=false;const r=t.getBoundingClientRect(),w=f.offsetWidth,hh=f.offsetHeight;let x=r.right+10,y=r.top;
 if(x+w>innerWidth-8)x=r.left-w-10;if(x<8)x=Math.max(8,Math.min(innerWidth-w-8,r.left));if(y+hh>innerHeight-8)y=Math.max(8,innerHeight-hh-8);
 f.style.left=x+"px";f.style.top=y+"px"}
if(typeof window!=="undefined"&&window.matchMedia&&matchMedia("(hover:hover) and (pointer:fine)").matches){
 document.addEventListener("mouseover",e=>{const t=e.target.closest&&e.target.closest("#v-rot [data-rtal],#v-rot [data-rab]");if(t===ROTHT)return;ROTHT=t;rotHov(t)});
 window.addEventListener("scroll",()=>{if(ROTHT){ROTHT=null;rotHov(null)}},{passive:true})}
document.addEventListener("click",e=>{const t=e.target.closest("button,a[data-nav]");if(!t)return;const d=t.dataset;
 if(d.rgo){routeGo(d.rgo);render();rTop();return}
 if(d.rretry){ROTIL=null;Object.keys(ROTCL).forEach(k=>delete ROTCL[k]);vRot();return}
 if(d.rcls&&state.tab==="rot"){const R=rotS();R.c=d.rcls;R.s="";R.a="";store.set("rcls",R.c);vRot();return}
 if(d.rspec&&state.tab==="rot"){const R=rotS();R.s=d.rspec;R.a="";vRot();return}
 if(!t.closest("#v-rot,#rottip"))return;
 if(d.ract){rotS().a=d.ract;vRot();return}
 if(d.rtal||d.rab){rotTip(d);return}
 if(d.rmode){store.set("rmode",d.rmode);const y=scrollY;vRot();scrollTo(0,y);return}
 if(d.rbuild&&ROTW){const {c,sp,A}=ROTW;const key=c+"/"+sp.k+"/"+A.k;rotU(key,A).b=d.rbuild;store.set("rbuild:"+key,d.rbuild);const y=scrollY;vRot();scrollTo(0,y);return}
 if(d.rti!=null&&ROTW){const {c,sp,A}=ROTW;rotU(c+"/"+sp.k+"/"+A.k,A).ti=+d.rti;const b=$("#rtrees");if(b)b.dataset.ti=d.rti;document.querySelectorAll(".rttabs [data-rti]").forEach(x=>x.setAttribute("aria-selected",x.dataset.rti===d.rti));return}
 if(d.rlv&&ROTW){const {c,sp,A}=ROTW;const U=rotU(c+"/"+sp.k+"/"+A.k,A);rotLvSet(U.lvl+ +d.rlv);return}
 if(d.rperk!=null){store.set("rperk",+d.rperk);const y=scrollY;vRot();scrollTo(0,y);return}});
document.addEventListener("input",e=>{if(e.target&&e.target.id==="rlvlr")rotLvSet(+e.target.value)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){const b=$("#rottip");if(b)b.hidden=true;rotHov(null)}});
