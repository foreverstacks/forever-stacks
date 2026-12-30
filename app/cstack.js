/* ---------- Consumables: what overlaps with what ----------
 Forever rule (tested in game Dec 4 2026 by the Forever sim project; same in Wowhead's and Icy Veins' Forever guides):
 elixirs, jujus and scrolls all stay active, but each stat counts only its strongest one, and the +2% crit
 on the five crit elixirs counts once. Flasks, food, drinks, oils and stones, staff imbues and Blasted Lands buffs are one at a time.
 CSG: stat group -> [label, short note]. CSV: item -> {group: amount}. CSX: one-at-a-time and shared-cooldown groups. */
const CSG={str:["Strength"],agi:["Agility"],int:["Intellect","A Mage's Arcane Intellect is stronger. With one in your group, elixirs give you no extra Intellect."],spi:["Spirit","A Priest's Divine Spirit is stronger. With it up, elixirs give you no extra Spirit."],crit:["2% Crit","The other stat on each elixir still counts."],ap:["Attack Power"],sp:["Spell Damage","Shadow, Nature, Fire and Holy elixirs are separate: they do add to these."],heal:["Healing"],hp:["Maximum Health"],ar:["Armor"],mp5:["Mana Regen"],hp5:["Health Regen"]};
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
const csNm=n=>/Sages$/.test(n)?n:n.replace(/^Elixir of (the )?/,"");/* Elixir of Sages and Elixir of the Sages are different items */
/* the line under an item */
function csLine(n,s){const L=csItems(s).filter(x=>x!==n),bad=[],part={};L.forEach(x=>{const p=csPair(n,x);if(!p)return;if(p.t==="same")bad.push(x);else if(p.t==="part"){const k=p.g.map(csG).join(" and ");(part[k]=part[k]||[]).push(x)}});
 const o=csSolo(n),x=csx(n),one=o?CSONE[o]:x?(x==="rune"?"Runes, healthstones and gems share a 2 min cooldown":x==="bl"?"One Blasted Lands buff at a time":x==="imb"?"One staff imbue at a time":"One oil or stone per weapon"):"";
 return `${bad.length?`<span class="csl bad"><b>Don't mix with</b> ${esc(csAnd(bad.map(csNm)))}</span>`:""}${Object.entries(part).map(([k,v])=>`<span class="csl part"><b>${esc(k)} counts once</b> with ${esc(csAnd(v.map(csNm)))}</span>`).join("")}${one?`<span class="csl one">${esc(one)}</span>`:""}`}
/* the panel: one card per stat where this spec's list has two or more (one is enough for Intellect and Spirit, where a class buff wins) */
function csPanel(s){const L=csItems(s);const card=(h,r,items,note,vf)=>`<div class="cso"><div class="csoh"><b>${esc(h)}</b><span>${esc(r)}</span></div><ul>${items.map((n,i)=>`<li${vf&&vf(n)===vf(items[0])?' class="top"':""}>${islot(n,"sm")}<span>${esc(n)}</span>${vf?`<i>${vf(n)}</i>`:""}</li>`).join("")}</ul>${note?`<p>${esc(note)}</p>`:""}</div>`;
 const st=Object.keys(CSG).map(g=>{const I=L.filter(n=>CSV[n]&&CSV[n][g]).sort((a,b)=>CSV[b][g]-CSV[a][g]);return I.length<(/^(int|spi)$/.test(g)?1:2)?"":card(CSG[g][0],g==="crit"?"Counts once":I.length<2?"Class buff beats it":"Only the highest counts",I,CSG[g][1],n=>"+"+CSV[n][g].toLocaleString()+(CSU[g]||""))}).join("");
 const ex=Object.keys(CSX).map(k=>{const I=L.filter(n=>CSX[k][2].includes(n));return I.length<2?"":card(CSX[k][0],CSX[k][1],I)}).join("");
 return `<div class="csp"><h4 class="cfull">What Overlaps</h4><p class="cspi">Elixirs stack in Forever, but the same stat only counts once.</p><div class="csog">${st}${ex}</div><p class="cspi end">Always one at a time: one flask and one food buff. All potions share a 2 min cooldown. Everything else adds up.</p></div>`}
/* ---------- One consumable row (priority tiers, full list, budget) ----------
 Name and price on the first line, what it does in green, then how long it lasts, then warnings.
 csEff splits the tooltip text: main effect, how long it lasts, anything extra. */
function csEff(e){let dur="",S=String(e||"").replace(/^(Well fed|Weapon oil|Staff imbue|Rogue poison): /,"").split(/(?<=\.) (?=[A-Z0-9])/).map(x=>x.replace(/\.$/,"")).filter(Boolean);
 S=S.filter((x,i)=>{if(i&&/^\d+ (hours?|min|sec)$/.test(x)){dur=x;return false}return true});
 let m=S[0]||"";const d=m.match(/, (?:lasts )?(\d+ (?:hours?|min|sec))$/);if(d&&!dur){dur=d[1];m=m.slice(0,d.index)}
 return{m:m.charAt(0).toUpperCase()+m.slice(1),dur,x:S.slice(1).map(x=>x+".").join(" ")}}
function csRow(n,note,s){const V=window.COV||"a";const i=CI[n]||{},E=csEff(i.e),r=cprice(n),st=CSTK[n],click=TBY[n]||CID[n];
 const price=r&&r.p!=null?coin(r.p)+ptag(r):`<span class="crn">${/^(Mana Ruby|Major Healthstone)$/.test(n)?"Conjured":"None listed"}</span>`;
 const meta=[E.dur?"Lasts "+E.dur:"",st?"Stacks to "+st:""].filter(Boolean);
 const warn=s?csLine(n,s):"",bad=/csl bad/.test(warn),part=/csl part/.test(warn);
 const more=(x=>x?`<p class="crx">${esc(x)}</p>`:"")([note,E.x].filter(Boolean).join(" "));
 const head=`<div class="crh"><b>${esc(n)}</b><span class="crp"${r&&r.src?` title="${esc(r.src)}"`:""}>${price}</span></div>`;
 const eff=E.m?`<p class="cre">${esc(E.m)}</p>`:"";
 const mt=meta.length?`<p class="crm">${meta.map(x=>`<span>${x}</span>`).join("")}</p>`:"";
 const body=V==="c"?`${head}${eff}<details class="crd"${window.COPEN===n?" open":""}><summary class="${bad?"bad":part?"part":""}">${bad?"Don't mix":part?"Partly overlaps":"Details"}</summary>${warn}${more}${mt}</details>`:`${head}${eff}${V==="b"?more+mt:mt+more}${warn?`<div class="crw">${warn}</div>`:""}`;
 if(V==="d")return `<li class="crow v-d${click?" click":""}"${click?` data-item="${esc(n)}"`:""}>${islot(n,"bag")}<div class="crb"><div class="crh"><b>${esc(n)}</b></div>${eff}${more}${warn?`<div class="crw">${warn}</div>`:""}</div><div class="crs"><span class="crp">${price}</span>${E.dur?`<span>${E.dur}</span>`:""}${st?`<span>Stack ${st}</span>`:""}</div></li>`;
 return `<li class="crow v-${V}${click?" click":""}"${click?` data-item="${esc(n)}"`:""}>${islot(n,"bag")}<div class="crb">${body}</div></li>`}
