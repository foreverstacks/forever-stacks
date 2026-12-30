// ===== BIS Lists tab (injected inside app.js's block, after fl.js) =====
let BISD=null,BISL=null;
const BIS_SLOTS={Head:"Head",Neck:"Neck",Shoulder:"Shoulders",Back:"Back",Chest:"Chest",Wrist:"Wrists",Hands:"Hands",Waist:"Waist",Legs:"Legs",Feet:"Feet",Rings:"Rings",Trinkets:"Trinkets",MainHand:"Main hand",OffHand:"Off hand",TwoHand:"Two-hand",Shield:"Shield",Ranged:"Ranged",Wand:"Wand",Relic:"Relic"};
const BIS_RELIC={paladin:"Libram",shaman:"Totem",druid:"Idol"};
// The only five ratings on the site (bischeck.js stops the build on any other). F and D are for the three tank specs only.
const BIS_RANK={B:["Best in Slot","b"],N:["Close Second","n"],A:["Alternative","a"],F:["Offensive BiS","f"],D:["Defensive BiS","d"]};
function bisAv(id,full){const a=BISD&&BISD.av&&BISD.av[id];if(!a)return "";return full?`<div class="btav ${a[0]}"><b>${esc(a[1])}</b> ${esc(a[2])}</div>`:`<span class="bav ${a[0]}" title="${esc(a[2])}">${esc(a[1])}</span>`}
const BIS_Q=["#9d9d9d","#ffffff","#1eff00","#3d8bff","#b65cff","#ff8000"];
const BIS_PH=[["pre","Pre-raid","Fresh level 60"],["t1","Raid tier 1","Live now"],["spring","Spring update","Not announced"],["summer","Summer update","Not announced"]];
const BIS_RAIDS=[["Barrow Deeps","10-player","9 bosses. The last three open once you have enough Watchers reputation. Drops the Hands and Legs tier tokens."],["Hyjal Summit","20-player","13 bosses on Mount Hyjal. Drops the Shoulder, Chest and Feet tier tokens. The Guardians of Hyjal sell the crafted tier patterns."],["Onyxia's Lair","40-player","Needs the Drakefire Amulet attunement. Onyxia drops the Head tier token and the Head of Onyxia quest item."]];
const BIS_TOK={warrior:"Harbinger",shaman:"Harbinger",warlock:"Harbinger",paladin:"Sentinel",rogue:"Sentinel",priest:"Sentinel",hunter:"Warden",mage:"Warden",druid:"Warden"};
function bisLoad(){if(!BISL)BISL=fetch("bis.json?v=t1five-1230").then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{BISD=d;if(state.tab==="bis")vBis()}).catch(()=>{BISL=null;const el=$("#v-bis");if(el&&state.tab==="bis")el.innerHTML=`<div class="card bis-err"><p>The gear lists could not load. Check your connection and <button type="button" class="rbtn" data-bretry="1">try again</button>.</p></div>`});return BISL}
function bisIco(i,cls){i=+i||0;return `<span class="bico ${cls||""}" style="--x:${i%24};--y:${Math.floor(i/24)}" aria-hidden="true"></span>`}
function bisBind(it,st){if(!st||st[1]!=="craft")return "";const b=(it[5]||[]).find(l=>l[0]==="w"&&/^Binds when/.test(l[1]));if(!b)return "";const e=/equipped/.test(b[1]);return `<span class="bbind ${e?"boe":"bop"}" title="${e?"Binds when equipped: anyone can craft it, so you can buy it on the Auction House":"Binds when picked up: you need the profession to make it yourself"}">${e?"BoE · Buy on AH":"BoP · Craft it yourself"}</span>`}
function bisSrcType(s){if(/^Darkmoon Faire.*Deck$/.test(s))return["Deck turn-in","quest"];if(/^Tier token/.test(s))return["Tier set","tier"];if(/^Tier 0\.5/.test(s))return["Quest chain","quest"];if(/quest/i.test(s))return["Quest","quest"];
 if(/tier set pattern|^Crafted|^(Leatherworking|Tailoring|Blacksmithing|Enchanting|Engineering|Alchemy)|Scroll of Wit/.test(s))return["Crafted","craft"];
 if(/PvP|honor|Arathi|Alterac|Warsong|Silverwing|League of Arathor|Defilers|Stormpike|Frostwolf/i.test(s))return["PvP","pvp"];
 if(/Undermine Reals|tickets|Darkspear Islands marks|vendor/i.test(s))return["Vendor","vend"];
 if(/^(Exalted|Revered|Honored|Friendly)|rep\b|reputation/.test(s))return["Reputation","rep"];
 if(/^Trash drop|^Zone drop/.test(s))return["Trash drop","trash"];
 if(/Barrow Deeps|Hyjal Summit|Onyxia's Lair|^Raid/.test(s))return["Raid drop","raid"];
 if(/World drop|\(BoE\)|Dungeon trash|"of |^Zone drop/.test(s))return["World / BoE","boe"];
 if(/^Trash drop/.test(s))return["Trash drop","trash"];
 return["Boss drop","boss"]}
function bisStats(L){const o=[];const add=x=>{if(x&&!o.includes(x))o.push(x)};
 const AB={Strength:"Str",Agility:"Agi",Stamina:"Sta",Intellect:"Int",Spirit:"Spi"};
 for(const [t,a,b] of L){if(t==="w"){let m=a.match(/^\(([\d.]+) damage per second\)/);if(m)add((+m[1]).toFixed(1)+" DPS");m=a.match(/^([+-]\d+) (Strength|Agility|Stamina|Intellect|Spirit)$/);if(m)add(m[1]+" "+AB[m[2]]);m=a.match(/^\+(\d+) (Fire|Frost|Nature|Shadow|Arcane) Resistance$/);if(m)add("+"+m[1]+" "+m[2].toLowerCase()+" res")}
  if(t==="g"){let x=a.replace(/^Equip: /,"");let m;const P="([\\d.]+)%";
   if(m=x.match(new RegExp("critical strike with spells by "+P)))add(m[1]+"% spell crit");
   else if(m=x.match(new RegExp("chance to hit with spells by "+P)))add(m[1]+"% spell hit");
   else if(m=x.match(new RegExp("chance to get a critical strike by "+P)))add(m[1]+"% crit");
   else if(m=x.match(new RegExp("Critical Strike with Melee and Ranged attacks by "+P,"i")))add(m[1]+"% crit");
   else if(m=x.match(new RegExp("chance to hit by "+P)))add(m[1]+"% hit");
   else if(m=x.match(/^\+(\d+) ranged Attack Power/i))add("+"+m[1]+" RAP");
   else if(m=x.match(/^\+(\d+) Attack Power\.?$/))add("+"+m[1]+" AP");
   else if(m=x.match(/^\+(\d+) Attack Power in Cat, Bear/))add("+"+m[1]+" feral AP");
   else if(m=x.match(/^\+(\d+) Attack Power against (\w+)/))add("+"+m[1]+" AP vs "+m[2].toLowerCase());
   else if(m=x.match(/^\+(\d+) Attack Power\./))add("+"+m[1]+" AP");
   else if(m=x.match(/(?:damage and healing done by magical spells and effects|spell damage and healing) by up to (\d+)/))add("+"+m[1]+" spell power");
   else if(m=x.match(/healing done by (?:spells and effects by )?up to (\d+)/))add("+"+m[1]+" healing");
   else if(m=x.match(/damage done by (Fire|Frost|Shadow|Nature|Arcane|Holy) spells and effects by up to (\d+)/))add("+"+m[2]+" "+m[1].toLowerCase()+" dmg");
   else if(m=x.match(/^Increases damage done by magical spells and effects by up to (\d+)/))add("+"+m[1]+" spell dmg");
   else if(m=x.match(/Restores \+?(\d+) mana per (\d+) sec/))add(m[1]+" mp"+m[2]);
   else if(m=x.match(/Restores \+?(\d+) health per (\d+) sec/))add(m[1]+" hp"+m[2]);
   else if(m=x.match(/spells pierce (\d+) Magical Resistance/))add(m[1]+" spell pen");
   else if(m=x.match(/Increased Defense \+(\d+)/))add("+"+m[1]+" defense");
   else if(m=x.match(new RegExp("chance to dodge an attack by "+P,"i")))add(m[1]+"% dodge");
   else if(m=x.match(new RegExp("chance to parry an attack by "+P,"i")))add(m[1]+"% parry");
   else if(m=x.match(new RegExp("chance to block attacks with a shield by "+P,"i")))add(m[1]+"% block");
   else if(m=x.match(new RegExp("chance to be Dodged or Parried by "+P)))add("-"+m[1]+"% dodged/parried");
   else if(m=x.match(/block value of your shield by (\d+)|^\+(\d+) Block Value/i))add("+"+(m[1]||m[2])+" block value");
   else if(m=x.match(/^\+(\d+) Weapon Damage/))add("+"+m[1]+" weapon dmg");
   else if(m=x.match(/^Increased (Axes|Swords|Maces|Daggers|Bows|Guns|Two-handed Swords|Two-handed Axes|Two-handed Maces|Fist Weapons|Staves|Polearms|Crossbows) \+(\d+)/i))add("+"+m[2]+" "+m[1].toLowerCase());
   else if(/^<Random enchantment>/.test(x))add("Random bonus stats");
   else if(/^Use:/.test(x))add("On-use");
   else if(/^(Chance on hit|Chance to strike|Has a [\d.]+% chance|When struck|Attacks have a chance|[\d.]+% chance)/.test(x))add("Proc");}}
 return o.slice(0,6)}
// Random enchantments: which version of the item this spec wants (sfx in bis.json: item id -> [suffix, stat])
let bisSfx={};
const bisNm=id=>BISD.items[id][0]+(bisSfx[id]?" "+bisSfx[id][0]:"");
function bisRow(id,rk,hero,nt){const it=BISD.items[id];if(!it)return "";const [,q,ix,src,fac]=it,n=bisNm(id);const st=bisSrcType(src);const R=BIS_RANK[rk];const sts=bisStats(it[5]).map(x=>x==="Random bonus stats"&&bisSfx[id]?bisSfx[id][1]:x).filter(Boolean);const fv=+id>=220000;
 return `<li class="brow${hero?" hero":""}"><button type="button" class="bbtn" data-bitem="${id}" aria-label="${esc(n)}: show stats and effects">${bisIco(ix,"q"+q)}<span class="bmain"><span class="bnm" style="color:${BIS_Q[q]||"#fff"}">${esc(n)}</span>${sts.length?`<span class="bst">${sts.map(esc).join(" · ")}</span>`:""}<span class="bsrc"><span class="btype ${st[1]}">${st[0]}</span>${bisBind(it,st)}<span class="bsrcx">${esc(src)}</span>${bisAv(id)}${fac?`<span class="bfac ${fac}">${fac==="a"?"Alliance":"Horde"}</span>`:""}${fv?`<span class="bfv">Forever</span>`:""}</span>${nt?`<span class="brnt">${esc(nt)}</span>`:""}</span>${R?`<span class="brk ${R[1]}">${R[0]}</span>`:""}</button></li>`}
// The best setup uses either a two-hander or a main hand with an off hand or shield. best = names of the best weapons when this slot is not part of that setup.
function bisBackup(sl,list,slots){const W=["MainHand","OffHand","TwoHand","Shield"];if(!W.includes(sl)||list.some(x=>x[1]==="B"))return null;const fac=state.fac==="horde"?"h":"a";
 const b=slots.filter(x=>W.includes(x[0])).map(x=>x[1].find(([id,rk])=>{const it=BISD.items[id];return rk==="B"&&it&&(!it[4]||it[4]===fac)})).filter(Boolean).map(x=>BISD.items[x[0]][0]);return b.length?b:null}
// PvP gear is never ranked (bischeck.js): it only shows here, under the slot, as a bonus
function bisPvp(ids){const fac=state.fac==="horde"?"h":"a";const v=(ids||[]).filter(id=>{const it=BISD.items[id];return it&&(!it[4]||it[4]===fac)});return v.length?`<div class="bpvp"><div class="bhl">Bonus: PvP Gear</div><p class="bpvpn">Not part of the ranking. Worth a look if you also play PvP.</p><ul class="blist">${v.map(id=>bisRow(id,"P",0)).join("")}</ul></div>`:""}
// Tanks have three complete sets: the default (rank B), and tk.o and tk.d in bis.json. state.btk picks which one the page shows on top.
const BIS_TK=[["b","Default","Best in Slot"],["o","Offensive","Offensive BiS"],["d","Defensive","Defensive BiS"]];
const bisTk=sp=>state.bph&&state.bph!=="t1"||!sp.tk?"b":state.btk||"b";
const bisFac=id=>{const it=BISD.items[id];return !!it&&(!it[4]||it[4]===(state.fac==="horde"?"h":"a"))};
function bisWorn(sp,sl,list,k){const ids=k==="b"||!sp.tk?list.filter(x=>x[1]==="B").map(x=>x[0]):sp.tk[k][sl]||[];return ids.filter(bisFac)}
function bisTank(c,sp,slots){if(!sp.tk)return "";const k=bisTk(sp);const lab=sl=>sl==="Relic"?BIS_RELIC[c]||"Relic":BIS_SLOTS[sl]||sl;
 return `<section class="card btk" aria-label="Tank sets"><h3>Pick Your Tank Set</h3><div class="btkb" role="group" aria-label="Tank set">${BIS_TK.map(([v,n])=>`<button type="button" data-btk="${v}" class="${v}" aria-pressed="${v===k}">${n}</button>`).join("")}</div><p class="btkt">${esc(sp.tk.t[k])}</p>
 <ul class="btkg">${slots.flatMap(([sl,list])=>{const base=bisWorn(sp,sl,list,"b");return bisWorn(sp,sl,list,k).map(id=>{const it=BISD.items[id],ch=k!=="b"&&!base.includes(id);return `<li><button type="button" class="${ch?"ch "+k:""}" data-jump="bs-${sl}">${bisIco(it[2],"q"+it[1])}<span><small>${lab(sl)}${ch?" · swap":""}</small><b style="color:${BIS_Q[it[1]]}">${esc(bisNm(id))}</b></span></button></li>`})}).join("")}</ul></section>`}
function bisSlotCard(c,sp,sl,list,note,best,pvp){const all=list.filter(([id])=>bisFac(id));const hid=list.length-all.length;const tk=bisTk(sp);
 const multi=sl==="Rings"||sl==="Trinkets";let top=bisWorn(sp,sl,list,tk).map(id=>all.find(x=>x[0]===id)).filter(Boolean);if(!top.length)top=best?[]:all.slice(0,multi?2:1);const alts=all.filter(x=>!top.includes(x));const want=4;
 const lab=sl==="Relic"?(BIS_RELIC[c]||"Relic"):BIS_SLOTS[sl]||sl;const li=(x,h)=>bisRow(x[0],x[1],h,x[2]);
 return `<section class="card bslot" id="bs-${sl}"><div class="bsh"><h3>${lab}</h3><span class="bcount">${all.length} item${all.length===1?"":"s"}</span></div>
 ${best?`<div class="bhl">Backup Setup</div><p class="bnote">Your best setup is ${best.map(esc).join(" with ")}. Wear this slot if you don't have ${best.length>1?"them":"it"}.</p>`:`<div class="bhl">${tk!=="b"?BIS_TK.find(x=>x[0]===tk)[1]+" Set":multi?"Best in Slot Pair (Wear Both)":"Best in Slot"}</div>`}${top.length?`<ul class="blist">${top.map(x=>li(x,1)).join("")}</ul>`:""}
 ${alts.length?`${best?"":`<div class="bhl alt">Other Choices</div>`}<ol class="blist" start="${top.length+1}">${alts.map(x=>li(x,0)).join("")}</ol>`:""}
 ${all.length<want?`<p class="bfew">Only ${all.length} item${all.length===1?" is":"s are"} worth wearing here for ${esc(sp.n)}${all.length<2?"":", so the list stops there"}.</p>`:""}
 ${hid?`<p class="bhid">For ${state.fac==="horde"?"Alliance":"Horde"} players: ${list.filter(([id])=>!bisFac(id)).map(([id])=>esc(bisNm(id))).join(", ")}. Switch faction at the top to see ${hid>1?"them":"it"}.</p>`:""}
 ${note?`<p class="bnote"><b>Tip:</b> ${esc(note)}</p>`:""}${bisPvp(pvp)}</section>`}
function bisTier(c,sp,cl){const set=BISD.sets[sp.set]||{};const col=cl[2]==="#FFFFFF"?"#f3f3f3":cl[2];
 const PAT={Legs:"Reach Friendly with the Guardians of Hyjal and finish the quest “Friendly Advice”.",Hands:"Raise your Guardians of Hyjal reputation further and choose to specialize in Gloves.",Shoulder:"Raise your Guardians of Hyjal reputation further and choose to specialize in Shoulders.",Feet:"Raise your Guardians of Hyjal reputation further and choose to specialize in Boots."};
 const slotOf=id=>{const L=BISD.items[id]&&BISD.items[id][5]||[];const p=L.find(l=>l[0]==="p");const s=p?p[1]:"";return /Legs/.test(s)?"Legs":/Hands/.test(s)?"Hands":/Shoulder/.test(s)?"Shoulder":/Feet/.test(s)?"Feet":s};
 return `<div class="braids">${BIS_RAIDS.map(([n,sz,d])=>`<div class="card braid"><span class="bsz">${sz}</span><h4>${n}</h4><p>${d}</p></div>`).join("")}</div>
 <section class="card btier" style="--cc:${col}"><div class="bth"><h3>Your tier 1 set: ${esc(sp.set||"Not announced")}</h3><span class="pill">${esc(sp.n)} · ${esc(sp.r)}</span></div>
 <p class="bsub btok">Raid bosses drop <b>Corrupted</b> tier tokens. ${esc(cl[1])}s use the <b>${esc(BIS_TOK[c]||"")}</b> tokens: Head from Onyxia, Shoulders from Kathris the Haunted, Chest from the Wild King and Feet from Tracker Stillwind in Hyjal Summit, Hands from Ravus and Darlissa and Legs from Sonya Darkhallow in the Barrow Deeps. Turn a token in through its quest to get your set piece.</p>
 ${set.b&&set.b.length?`<ul class="bbon">${set.b.map(x=>{const [k,t]=x.split("|");return `<li><span class="bpc">${k}<small>pieces</small></span><span>${esc(t)}</span></li>`}).join("")}</ul>`:`<p class="bnote">Set bonuses have not been found in the game files yet.</p>`}
 ${set.p&&set.p.length?`<div class="bhl">Crafted tier pieces (wear one, two at Revered)</div>
 <p class="bsub">Four pieces of this set can be crafted with ${esc(set.prof||"a profession")} at skill 300. They are Unique-Equipped (Artisan's Tier), so you can wear one crafted piece, or two once you buy the Rousing Seed Pod at Revered with the Guardians of Hyjal. They count toward the same bonuses. The rest of the set comes from raid tokens.</p>
 <ul class="blist">${set.p.map(id=>{const it=BISD.items[id];if(!it)return "";const sl=slotOf(id);return `<li class="brow"><button type="button" class="bbtn" data-bitem="${id}" aria-label="${esc(it[0])}: show stats and effects">${bisIco(it[2],"q"+it[1])}<span class="bmain"><span class="bnm" style="color:${BIS_Q[it[1]]}">${esc(it[0])}</span><span class="bst">${esc(BIS_SLOTS[sl]||sl)} · ${esc(set.prof||"")} 300</span><span class="bsrc"><span class="btype rep">Pattern</span>${bisBind(it,["","craft"])}<span class="bsrcx">${esc(PAT[sl]||"Guardians of Hyjal reputation")}</span></span></span></button></li>`}).join("")}</ul>`:`<p class="bsub">No crafted pieces of this set have been found in the game files, so every piece will come from the raids.</p>`}
 </section>`}
// Set verdict: how many set pieces the top list wears, shown on the set slots. Tier 1 uses sp.tv, pre-raid uses sp.pv (bis.json)
function bisSet(c,sp,slots,ph){const pre=ph==="pre";const v=pre?sp.pv:sp.tv;const main=pre&&v?v.set:sp.set;if(!v)return "";const fac=state.fac==="horde"?"h":"a";const setOf=id=>{const l=(BISD.items[id][5]||[]).find(x=>x[0]==="sn");return l?l[1].split(" (")[0]:""};
 const keys=new Map(),KO=["on","alt","off"];const chips=(pre?v.s:["Head","Shoulder","Chest","Hands","Legs","Feet"]).map(k=>{const sl=slots.find(x=>x[0]===k);const f=sl&&sl[1].find(([id,rk])=>{const it=BISD.items[id];return it&&rk!=="X"&&(!it[4]||it[4]===fac)});if(!f)return "";const it=BISD.items[f[0]],sn=setOf(f[0]);const on=sn===main,alt=!on&&(pre?v.alt&&sn===v.alt:BISD.sets[sn]);
  const lab=on?(pre&&v.alt?v.t:"Set piece"):alt?(pre?v.al:"DPS set"):"Not a set piece",kc=on?"on":alt?"alt":"off";keys.set(lab,kc);
  return `<button type="button" class="bsvc ${kc}" data-jump="bs-${k}" title="${esc(it[0])}" aria-label="${BIS_SLOTS[k]}: ${esc(it[0])}, ${esc(lab)}">${bisIco(it[2],"q"+it[1])}<b>${BIS_SLOTS[k]}</b></button>`}).join("");
 return `<section class="card bbp bsv"><div class="bsvh"><h3>Is the ${pre?esc(v.t):"Tier 1"} Set Worth It?</h3><p class="bsva ${v.n?"y":"n"}">${pre?esc(v.a):v.n?`Yes, Wear ${v.n} of the 6 Pieces`:"No, Skip the Set"}</p></div><div class="bsvr">${chips}</div><div class="bsvk">${[...keys].sort((x,y)=>KO.indexOf(x[1])-KO.indexOf(y[1])).map(([l,k])=>`<span class="${k}">${esc(l)}</span>`).join("")}</div><p class="bsvt">${esc(v.w)}${v.d?` <b>Good to know:</b> ${esc(v.d)}`:""}</p></section>`}
function vBis(){const el=$("#v-bis");if(!BISD){bisLoad();if(!el.innerHTML)el.innerHTML=`<div class="loading">Loading the gear lists…</div>`;return}
 const c=state.bcls||(state.bcls=store.get("bcls",state.ccls||"warrior"));const cl=CCLS.find(x=>x[0]===c)||CCLS[0];const col=cl[2]==="#FFFFFF"?"#f3f3f3":cl[2];
 const specs=BISD.specs.filter(s=>s.k.split("/")[0]===c);const sk=store.get("bspec:"+c,specs[0].k);const sp=specs.find(s=>s.k===sk)||specs[0];const ph=state.bph||"t1";bisSfx=sp.sfx||{};
 const cbtns=CCLS.map(([k,n,cc])=>`<a data-nav href="${rHref(bisH(k))}" data-bcls="${k}" aria-pressed="${k===c}" style="--cc:${cc==="#FFFFFF"?"#f3f3f3":cc}">${cic(k)}${n}</a>`).join("");
 const sbtns=specs.map(s=>`<a data-nav href="${rHref("bis/"+s.k)}" data-bspec="${s.k}" aria-pressed="${s.k===sp.k}">${spIco(c,s.n)}<span class="spn">${esc(s.n)}<small>${esc(s.r)}</small></span></a>`).join("");
 const slots=(ph==="t1"&&sp.t1?sp.t1:sp.s).filter(x=>x[1].length);const listPh=ph==="pre"||ph==="t1";
 const fac=state.fac==="horde"?"h":"a";const first=(list,sl)=>{const w=sl&&ph==="t1"?bisWorn(sp,sl,list,bisTk(sp))[0]:0;return w&&list.find(x=>x[0]===w)||list.find(([id])=>bisFac(id))};
 const nItems=new Set(slots.flatMap(x=>x[1].map(y=>y[0]))).size;
 el.innerHTML=`<div class="chero"><h1>${esc(rMeta("bis/"+sp.k,{CLASSES,CCLS,PROF,TRAIDS}).h1)} for WoW Forever</h1><p class="chsub">Pick your class and spec. Each slot shows the best item and the next best choices, where each one drops, and its full stats when you tap it.</p></div>
 <div class="pick"><div class="pkl"><span>Class</span></div><div class="chips ctr" role="group" aria-label="Class">${cbtns}</div><div class="pkl"><span>Specialization</span></div><div class="chips ctr spk" role="group" aria-label="Specialization">${sbtns}</div></div>
 <div class="bphase" role="group" aria-label="Phase">${BIS_PH.map(([k,n,d])=>`<button type="button" data-bph="${k}" aria-pressed="${k===ph}" class="${k==="pre"||k==="t1"?"live":"tba"}"><b>${n}</b><small>${d}</small></button>`).join("")}</div>
 <section class="card bhead" style="--cc:${col}"><div class="bhm">${spIco(c,sp.n)}<div><h3 style="color:${col}">${esc(sp.n)} ${esc(cl[1])}</h3><span class="bhs">${esc(sp.r)} · ${listPh?`${ph==="t1"?"Tier 1 raids · ":""}${slots.length} slots · ${nItems} items · showing ${state.fac==="horde"?"Horde":"Alliance"} gear`:"Future phase"}</span></div><div class="g-bact">${rotFor(c,sp.k.split("/")[1]).map(([h,n])=>`<a data-nav data-rgo="${h}" class="g-shr brot" href="${rHref(h)}" title="Talents and rotation: ${esc(n)}">${TABIMG.rot?`<img src="${TABIMG.rot}" alt="" width="18" height="18">`:""}<span>${esc(n)} guide</span></a>`).join("")}${shareBtn("bis/"+c+"/"+sp.k.split("/")[1],sp.n+" "+cl[1]+" BiS list")}${listPh?dcBtn("bis",sp.n+" "+cl[1]+(ph==="t1"?" Tier 1 raid BiS (":" pre-raid BiS (")+(state.fac==="horde"?"Horde":"Alliance")+"), from Forever Stacks:\n"+slots.filter(([sl,list])=>!bisBackup(sl,list,slots)).map(([sl,list])=>{const f=first(list,sl);const it=f&&BISD.items[f[0]];return (sl==="Relic"?BIS_RELIC[c]||"Relic":BIS_SLOTS[sl])+": "+(it?bisNm(f[0]):"–")}).join("\n")+"\n"+baseUrl()+"#bis/"+sp.k,"Copy list"):""}</div></div>
 ${listPh?`<div class="bdoll" role="navigation" aria-label="Jump to a slot">${slots.map(([sl,list])=>{const f=first(list,sl);const it=f&&BISD.items[f[0]];return `<button type="button" data-jump="bs-${sl}" title="${esc((sl==="Relic"?BIS_RELIC[c]||"Relic":BIS_SLOTS[sl])+(it?": "+bisNm(f[0]):""))}">${it?bisIco(it[2],"q"+it[1]):""}<span>${sl==="Relic"?BIS_RELIC[c]||"Relic":BIS_SLOTS[sl]}</span></button>`}).join("")}</div>
 <div class="blegend">${(ph==="t1"&&sp.tk?["B","F","D","N","A"]:["B","N","A"]).map(k=>`<span class="brk ${BIS_RANK[k][1]}">${BIS_RANK[k][0]}</span>`).join("")}<span class="bfv">Forever</span><span class="blegt">new or changed in Forever</span></div>${ph==="t1"?`<p class="bver">Last verified ${esc(new Date((BISD.t1updated||BISD.updated)+"T12:00:00").toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"}))}. A Close Second is within about 1% of the best item in simulations, or a top pick in another current guide.</p>`:""}`:""}</section>
 ${ph==="t1"?bisTank(c,sp,slots):""}
 ${listPh&&(ph==="pre"||bisTk(sp)==="b")?bisSet(c,sp,slots,ph):""}
 ${ph!=="spring"&&ph!=="summer"?bisBP(sp):""}
 ${listPh?`<div class="bslots">${slots.map(([sl,list,note])=>bisSlotCard(c,sp,sl,list,note,bisBackup(sl,list,slots),(((sp.pvp||{})[ph==="t1"?"t1":"s"]||[]).find(x=>x[0]===sl)||[])[1])).join("")}</div>${ph==="t1"?bisTier(c,sp,cl):""}`:`<div class="card bsoon"><h4>${ph==="spring"?"Spring":"Summer"} update: not announced yet</h4><p>Blizzard has not shared what this update adds. When new raids or gear are announced, this phase will get its own list for every spec.</p><button type="button" class="rbtn" data-bph="pre">See my Pre-raid list</button></div>`}
 <details class="card srcs"><summary>Sources</summary><p class="bsrcn">Item stats, effects and drop sources come from Wowhead's WoW Forever database, read on ${esc(BISD.updated||"")}. The Tier 1 sets start from Icy Veins' WoW Forever page for the spec. A slot differs only where BisBeard's published simulations and other current guides (Wowhead, WoWTBC.gg, Method) agree on another item. The simulations are single-boss fights of about 3 minutes, so small gaps can change on real bosses. Resto Druid has no simulation, so its list follows the guides alone. ${sp.tk?"The Offensive set is the simulated top-threat set, and the Defensive set follows the survival sets in the guides. ":""}PvP gear (rank vendors, battleground marks and battleground reputations) is not ranked and shows as a bonus under the slot. Raid breakpoints come from Forever's own combat rules as tested by these guides; Blizzard has not published official caps, so treat them as the current best numbers. Icons from warcraft.wiki.gg.</p><div class="srcl"><a href="https://www.wowhead.com/forever" target="_blank" rel="noopener">Wowhead</a><a href="https://www.method.gg/" target="_blank" rel="noopener">Method</a><a href="https://www.icy-veins.com/wow-forever/" target="_blank" rel="noopener">Icy Veins</a><a href="https://wowtbc.gg/warcraftforever/" target="_blank" rel="noopener">WoWTBC.gg</a><a href="https://bisbeard.com/guides/${c}-phase-1-bis" target="_blank" rel="noopener">BisBeard</a><a href="https://www.method.gg/wow-forever/how-does-hit-chance-work-in-wow-forever" target="_blank" rel="noopener">Method: hit chance</a><a href="https://www.destructoid.com/wow-forever-guide-to-hit-chance/" target="_blank" rel="noopener">Destructoid: hit chance</a><a href="https://www.icy-veins.com/wow-forever/feral-druid-melee-dps-and-tank-pve-stat-priority" target="_blank" rel="noopener">Icy Veins: tank stats</a><a href="https://outputlag.com/guides/wow-forever-stats-explained/" target="_blank" rel="noopener">Outputlag: stats explained</a><a href="https://www.google.com/search?q=${encodeURIComponent("WoW Forever "+sp.n+" "+cl[1]+(ph==="t1"?" tier 1 raid best in slot":" pre-raid best in slot"))}" target="_blank" rel="noopener">Google</a></div></details>`}
function bisTip(id){const it=BISD&&BISD.items[id];if(!it)return;const [,q,ix,src,fac,L]=it,n=bisNm(id);let box=$("#bistip");
 if(!box){box=document.createElement("div");box.id="bistip";box.setAttribute("role","dialog");box.setAttribute("aria-modal","true");document.body.appendChild(box);box.addEventListener("click",e=>{if(e.target===box||e.target.closest(".btclose"))box.hidden=true})}
 let inSet=false;const lines=L.flatMap(l=>{const m=l[0]==="w"&&/^(Binds when (?:picked up|equipped|used)|Unique(?: \(\d+\))?)(Back)(\d+ Armor)$/.exec(l[1]);return m?[["w",m[1]],["p",m[2],""],["w",m[3]]]:[l]}).map(l=>{const [t,a,b]=l;if(t==="sn"){inSet=true;return `<div class="tl sn">${esc(a)}</div>`}if(t==="s"){inSet=false;return `<div class="tl s">${esc(a)}</div>`}
  if(t==="p")return `<div class="tl p"><span>${esc(a)}</span><span>${esc(b||"")}</span></div>`;
  if(t==="w"&&/^(Dropped by|Drop Chance|Sold by|Reward from|Created by)/.test(a))return `<div class="tl src">${esc(a)}</div>`;
  return `<div class="tl ${t}${inSet&&t==="w"?" si":""}">${esc(a)}</div>`}).join("");
 const st=bisSrcType(src);
 box.innerHTML=`<div class="btbox"><button type="button" class="btclose" aria-label="Close">×</button><div class="bthd">${bisIco(ix,"q"+q+" big")}<div class="tl nm" style="color:${BIS_Q[q]}">${esc(n)}</div></div><div class="btl">${lines}</div>
 <div class="btsrc"><span class="btype ${st[1]}">${st[0]}</span>${bisBind(it,st)}<span>${esc(src)}</span>${fac?`<span class="bfac ${fac}">${fac==="a"?"Alliance only":"Horde only"}</span>`:""}</div>${bisAv(id,1)}
 <a class="btwh" href="https://www.wowhead.com/forever/item=${id}" target="_blank" rel="noopener">Open on Wowhead ↗</a></div>`;box.hidden=false;const cb=box.querySelector(".btclose");if(cb)cb.focus({preventScroll:true})}
document.addEventListener("click",e=>{const t=e.target.closest("button,a[data-nav]");if(!t)return;
 if(t.dataset.bcls){state.bcls=t.dataset.bcls;store.set("bcls",state.bcls);vBis();return}
 if(t.dataset.bspec){store.set("bspec:"+t.dataset.bspec.split("/")[0],t.dataset.bspec);vBis();return}
 if(t.dataset.bph){state.bph=t.dataset.bph;const y=$(".bphase");vBis();if(y&&t.closest(".bsoon")){const p=$(".bphase");if(p)p.scrollIntoView({block:"start",behavior:"auto"})}return}
 if(t.dataset.btk){state.btk=t.dataset.btk;const y=t.closest(".btk").getBoundingClientRect().top;vBis();const n=$(".btk");if(n)scrollBy(0,n.getBoundingClientRect().top-y);const f=$(`[data-btk="${state.btk}"]`);if(f)f.focus({preventScroll:true});return}
 if(t.dataset.bitem){bisTip(t.dataset.bitem);return}
 if(t.dataset.bretry){bisLoad();return}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){const b=$("#bistip");if(b)b.hidden=true}});
