/* ---------- Consumables: what overlaps with what ----------
 Forever rule (tested in game Dec 4 2026 by the Forever sim team; same in Wowhead's and Icy Veins' Forever guides):
 elixirs, jujus and scrolls all stay active, but each stat counts only its strongest one, and the +2% crit
 on the five crit elixirs counts once. Flasks, food, drinks, oils and stones, staff imbues and Blasted Lands buffs are one at a time.
 CSG: stat group -> [label, short note]. CSV: item -> {group: amount}. CSX: one-at-a-time and shared-cooldown groups. */
const CSG={str:["Strength"],agi:["Agility"],int:["Intellect","A Mage's Arcane Intellect is stronger than all of these, so with one in your group only the other stats on them count."],spi:["Spirit","A Priest's Divine Spirit is stronger than all of these, so with it up only the other stats on them count."],crit:["2% Crit","The other stat on each elixir still counts."],ap:["Attack Power"],sp:["Spell Damage","Shadow, Nature, Fire and Holy elixirs are separate: they do add to these."],heal:["Healing"],hp:["Maximum Health"],ar:["Armor"],mp5:["Mana Regen"],hp5:["Health Regen"]};
const CSU={crit:"%",sp:"",mp5:" per 5 sec",hp5:" per 5 sec"};
const CSV={"Elixir of the Grizzly":{str:25,crit:2},"Elixir of Greater Strength":{str:25},"Elixir of Ferocity":{str:18,agi:18},"Elixir of Brute Force":{str:18,sta:18},"Juju Power":{str:30},"Scroll of Strength IV":{str:17},
"Elixir of the Mongoose":{agi:25,crit:2},"Elixir of Greater Agility":{agi:25},"Elixir of Cunning":{agi:25,int:25},"Scroll of Agility IV":{agi:17},
"Elixir of the Owl":{int:25,crit:2},"Elixir of Greater Intellect":{int:25},"Elixir of the Sages":{int:18,spi:18},"Elixir of Sages":{spi:25,crit:2},"Elixir of the Whale":{spi:25,crit:2},"Elixir of Greater Spirit":{spi:18},
"Juju Might":{ap:40},"Distilled Firewater":{ap:35},"Winterfall Firewater":{ap:35},"Greater Arcane Elixir":{sp:35},"Arcane Elixir":{sp:20},"Greater Cleric's Elixir":{heal:40},"Cleric's Elixir":{heal:30},
"Elixir of the Phalanx":{hp:400,ar:500},"Elixir of Greater Fortitude":{hp:400},"Elixir of Fortitude":{hp:200},"Elixir of Greater Defense":{ar:450},"Scroll of Protection IV":{ar:240},
"Greater Mageblood Elixir":{mp5:20},"Mageblood Elixir":{mp5:12},"Elixir of Wicked Regeneration":{mp5:10,hp5:9},"Major Troll's Blood Elixir":{hp5:20}};
const CSX={bl:["Blasted Lands Buffs","One at a time",["R.O.I.D.S.","Ground Scorpok Assay","Lung Juice Cocktail","Cerebral Cortex Compound"]],imb:["Staff Imbue Scrolls","One at a time",["Scroll of Imbue Greater Frost","Scroll of Imbue Greater Flame","Scroll of Imbue Precision"]],
oil:["Oils and Stones","One per weapon",["Dense Sharpening Stone","Dense Weightstone","Elemental Sharpening Stone","Solid Sharpening Stone","Solid Weightstone","Brilliant Wizard Oil","Wizard Oil","Lesser Wizard Oil","Brilliant Mana Oil","Lesser Mana Oil","Frost Oil","Shadow Oil"]],
rune:["Runes and Healthstones","Share a cooldown",["Dark Rune","Demonic Rune","Major Healthstone","Mana Ruby","Thistle Tea"]]};
const csx=n=>Object.keys(CSX).find(k=>CSX[k][2].includes(n));
const csSolo=n=>{const k=(CI[n]||{}).k,e=(CI[n]||{}).e||"";return /^Flask/.test(n)?"flask":/^Well fed|^Feast/.test(e)?"food":/ Potion$/.test(n)?"pot":null};
const CSONE={flask:"One flask at a time",food:"One food buff at a time",pot:"All potions share a 2 min cooldown"};
/* every item named for a spec: tiers, full list, budget */
function csItems(s){const S=new Set(),add=x=>S.add(Array.isArray(x)?x[0]:x);const k=s.c+"|"+s.s;(CTIER[k]||[]).slice(0,3).forEach(t=>t.forEach(add));s.g.forEach(g=>g[1].forEach(add));Object.values(BUDGET[k]||{}).forEach(b=>b.forEach(add));S.delete("none");return[...S].filter(n=>CI[n])}
const csCov=(a,b)=>{const A=CSV[a],B=CSV[b];return Object.keys(A).every(g=>B[g]>=A[g])};/* b gives everything a gives */
/* how two items get on: null (they add up), same (one is wasted), part (only the shared stat is lost), one (one at a time), cd */
function csPair(a,b){if(csSolo(a)&&csSolo(a)===csSolo(b))return{t:csSolo(a)==="pot"?"cd":"one",k:csSolo(a)};const x=csx(a);if(x&&x===csx(b))return{t:x==="rune"?"cd":"one",k:x};
 const A=CSV[a],B=CSV[b];if(!A||!B)return null;const g=Object.keys(A).filter(k=>B[k]);if(!g.length)return null;
 if(csCov(a,b))return{t:"same",lose:a,win:b,g};if(csCov(b,a))return{t:"same",lose:b,win:a,g};return{t:"part",g}}
const csG=g=>g==="crit"?"2% crit":CSG[g][0].replace(/ [A-Z]/g,m=>m.toLowerCase());
const csAnd=L=>L.length<2?L[0]||"":L.slice(0,-1).join(", ")+" or "+L[L.length-1];
const csNm=n=>n.replace(/^Elixir of (the )?/,"").replace(/ Elixir$/,"");
/* the line under an item */
function csLine(n,s){const L=csItems(s).filter(x=>x!==n),bad=[],part={};L.forEach(x=>{const p=csPair(n,x);if(!p)return;if(p.t==="same")bad.push(x);else if(p.t==="part"){const k=p.g.map(csG).join(" and ");(part[k]=part[k]||[]).push(x)}});
 const o=csSolo(n),x=csx(n),one=o?CSONE[o]:x?(x==="rune"?"Runes, healthstones and gems share a 2 min cooldown":x==="bl"?"One Blasted Lands buff at a time":x==="imb"?"One staff imbue at a time":"One oil or stone per weapon"):"";
 return `${bad.length?`<span class="csl bad"><b>Don't mix with</b> ${esc(csAnd(bad.map(csNm)))}</span>`:""}${Object.entries(part).map(([k,v])=>`<span class="csl part"><b>${esc(k)} counts once</b> with ${esc(csAnd(v.map(csNm)))}</span>`).join("")}${one?`<span class="csl one">${esc(one)}</span>`:""}`}
/* the panel: one card per stat where this spec's list has two or more */
function csPanel(s){const L=csItems(s);const card=(h,r,items,note,vf)=>`<div class="cso"><div class="csoh"><b>${esc(h)}</b><span>${esc(r)}</span></div><ul>${items.map((n,i)=>`<li${vf&&vf(n)===vf(items[0])?' class="top"':""}>${islot(n,"sm")}<span>${esc(n)}</span>${vf?`<i>${vf(n)}</i>`:""}</li>`).join("")}</ul>${note?`<p>${esc(note)}</p>`:""}</div>`;
 const st=Object.keys(CSG).map(g=>{const I=L.filter(n=>CSV[n]&&CSV[n][g]).sort((a,b)=>CSV[b][g]-CSV[a][g]);return I.length<2?"":card(CSG[g][0],g==="crit"?"Counts once":"Only the highest counts",I,CSG[g][1],n=>"+"+CSV[n][g].toLocaleString()+(CSU[g]||""))}).join("");
 const ex=Object.keys(CSX).map(k=>{const I=L.filter(n=>CSX[k][2].includes(n));return I.length<2?"":card(CSX[k][0],CSX[k][1],I)}).join("");
 return `<div class="csp"><h4 class="cfull">What Overlaps</h4><p class="cspi">Elixirs stack in Forever, but the same stat only counts once.</p><div class="csog">${st}${ex}</div><p class="cspi end">Always one at a time: one flask and one food buff. All potions share a 2 min cooldown. Everything else adds up.</p></div>`}
/* the checker: tap what you plan to use */
const CSK={};
function csCheck(s){const k=s.c+"|"+s.s,on=CSK[k]=CSK[k]||[];const L=csItems(s).filter(n=>CSV[n]||csSolo(n)==="flask"||csSolo(n)==="food"||(csx(n)&&csx(n)!=="rune"));
 const R=[];on.forEach((a,i)=>on.slice(i+1).forEach(b=>{const p=csPair(a,b);if(p)R.push([a,b,p])}));const hit=new Set(R.flatMap(r=>r[2].t==="same"?[r[2].lose]:r[2].t==="one"?[r[0],r[1]]:[])),soft=new Set(R.filter(r=>r[2].t==="part").flatMap(r=>[r[0],r[1]]));
 const msg=([a,b,p])=>p.t==="same"?`<li class="bad"><b>${esc(p.lose)}</b> is wasted: <b>${esc(p.win)}</b> already gives the same ${p.g.map(csG).join(" and ")}${CSV[p.win][p.g[0]]>CSV[p.lose][p.g[0]]?", and more of it":""}.</li>`:p.t==="one"?`<li class="bad"><b>${esc(a)}</b> and <b>${esc(b)}</b> replace each other. ${esc(CSONE[p.k]||CSX[p.k][1])}.</li>`:`<li class="part"><b>${esc(a)}</b> and <b>${esc(b)}</b> both work, but the ${p.g.map(csG).join(" and ")} counts only once.</li>`;
 return `<div class="csc" data-csc="${esc(k)}"><h4 class="cfull">Will It Stack?</h4><p class="cspi">Tap everything you plan to use on a boss. Anything you'd waste turns red.</p><div class="cscg">${L.map(n=>`<button type="button" data-cst="${esc(n)}" aria-pressed="${on.includes(n)}" class="${hit.has(n)?"bad":soft.has(n)?"part":on.includes(n)?"ok":""}">${islot(n,"sm")}<span>${esc(n)}</span></button>`).join("")}</div><div class="cscr" aria-live="polite">${on.length<2?`<p>Pick two or more to check them.</p>`:R.length?`<ul>${R.map(msg).join("")}</ul>`:`<p class="ok">All ${on.length} work together. Nothing is wasted.</p>`}</div></div>`}
document.addEventListener("click",e=>{const b=e.target.closest("[data-cst]");if(!b)return;const w=b.closest("[data-csc]"),k=w.dataset.csc,n=b.dataset.cst,on=CSK[k];const i=on.indexOf(n);i<0?on.push(n):on.splice(i,1);w.outerHTML=csCheck(CSPEC.find(s=>s.c+"|"+s.s===k));const q=[...document.querySelectorAll("[data-csc]")].find(x=>x.dataset.csc===k);const f=q&&[...q.querySelectorAll("[data-cst]")].find(x=>x.dataset.cst===n);if(f)f.focus({preventScroll:true})});
const CSO=Object.fromEntries((new URLSearchParams(location.search).get("cs")||"a").split("").map(k=>[k,1]));/* PREVIEW */
