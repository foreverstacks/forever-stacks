/* ---------- What makes each spec's page its own (gold guides and enchants) ----------
   Every spec keeps its own page. It opens with what is different for that spec. Farms and enchants only that spec uses get full cards;
   the ones it shares are short rows, and a row builds its full card when it is opened. */
const sdList=a=>a.length<2?a.join(""):a.slice(0,-1).join(", ")+" and "+a[a.length-1];
/* Enchant picks that differ inside a shared ESPEC list. t: slot -> picks (null removes the slot), lead: what is different for this spec, wep: what the weapon enchant goes on.
   Checked December 26 against the spec's own enchant guide and our BiS lists. */
const ESPX={
"mage/arcane":{lead:"Arcane is the only Mage spec with a gloves enchant of its own. Arcane Power adds up to 20 damage to Arcane Blast and your other Arcane spells. The Fire and Frost versions come from Ahn'Qiraj, which isn't open.",wep:"Before raids, that's Spellblasting on an Ironbark Staff, or Revelation on a Sageblade with Wisdom on your off hand.",
 first:[["2h","+65 spell damage on a staff is the largest single gain."],["wrist","+16 spell damage."],["hands","+20 Arcane damage. It costs far more than an armor kit, so do it last of the three."]],t:{hands:["Arcane Power","Mystic Rugged Armor Kit","The armor kit gives you 14 less, for a small part of the price. Start with the kit if gold is tight."]}},
"mage/fire":{lead:"Fire has no gloves enchant of its own yet. The Fire Power formula comes from Ahn'Qiraj, which isn't open, so an armor kit is the best you can do on your hands. Don't buy Arcane Power: it does nothing for Fireball.",wep:"Before raids, put Spellblasting on an Elemental Mage Staff. If you carry a Sageblade and an off hand instead, use Revelation and Wisdom.",
 t:{hands:["Mystic Rugged Armor Kit","none:The armor kit is already the cheap option.","Swap to Fire Power when Ahn'Qiraj opens."]}},
"mage/frost":{lead:"Frost wears the same enchants as Fire for now. Its own gloves enchant, Frost Power, comes from Ahn'Qiraj, which isn't open, and Arcane Power does nothing for Frostbolt.",wep:"Before raids, a Sageblade with a strong off hand is close to the Elemental Mage Staff. Enchant whichever one you get first: Spellblasting for the staff, Revelation and Wisdom for the pair.",
 t:{hands:["Mystic Rugged Armor Kit","none:The armor kit is already the cheap option.","Swap to Frost Power when Ahn'Qiraj opens."]}},
"warrior/arms":{lead:"Arms fights with one two-handed weapon, so you pay for one weapon enchant. Fury with two weapons pays for two.",wep:"Before raids, that Crusader goes on Destiny or Blackblade of Shahram.",
 first:[["2h","Crusader's +100 Strength procs are the largest single gain."],["hands","+15 Strength from one enchant."],["chest","+4 to every stat."]],t:{mh:null}},
"warrior/fury":{lead:"Fury usually fights with two weapons, so plan for two Crusader enchants. That doubles your weapon bill. If you play two-handed Fury, you need only one.",wep:"Before raids, the pair is Ironfoe or Dal'Rend's Sacred Charge with a Flurry Axe.",
 t:{mh:["Crusader","Fiery Weapon","Buy it twice, once for each weapon. Strength (+15) is the steady alternative."],"2h":["Crusader","2H Lesser Strength","Only for two-handed Fury. 2H Strength (+25) is the steady alternative."]}},
"hunter/beast-mastery":{lead:"Beast Mastery stays at range, so your melee weapon only carries stats. One +25 Agility enchant on a two-hander does that job.",wep:"Before raids, put it on Legionite Glaive or Beastslayer's Trident. One-handers fall well short of both.",
 t:{"2h":["2H Agility","2H Lesser Agility"]}},
"hunter/marksmanship":{lead:"Marksmanship can carry a two-hander or two one-handers, because either way the weapon is only there for its stats. Count the cost: one +25 Agility enchant, or two +15 ones.",wep:"Before raids, the choices are Legionite Glaive, or a Shadowblade with a second one-hander.",
 t:{"2h":["2H Agility","2H Lesser Agility","With two one-handers, put Agility (+15) on each."]}},
"hunter/survival":{lead:"Survival is the Hunter spec that swings its melee weapons between shots, so it enchants them like a melee class: Crusader on one, Agility on the other. It also takes attack speed on the head and legs, where the other two specs take Agility.",wep:"Before raids, the pair is Teebu's Blazing Longsword or Sword of Zeal with a Distracting Dagger.",
 first:[["mh","Crusader works because you're in melee range."],["head","+1% attack speed, on two slots."],["ranged","A scope adds damage to every shot."]],
 t:{head:["Arcanum of Rapidity","Voracity Agility"],legs:["Arcanum of Rapidity","Voracity Agility"],mh:["Crusader","none:Compare the two totals before you buy. Some days the materials for Crusader cost less than the ones for Agility.","For the main hand of a melee build. Agility (+15) on both weapons is the steady alternative."],oh:["Agility (1H)","none:No cheaper weapon enchant is worth it for Survival."],"2h":["2H Agility","2H Lesser Agility","Only if you use a two-hander, such as The Blackrock Slicer."]}},
"rogue/assassination":{lead:"All three Rogue specs use the same enchants. What changes is the weapon you put them on, and Assassination wants daggers in both hands.",wep:"Before raids, Crusader goes on Felstriker and Agility on Distracting Dagger."},
"rogue/combat":{lead:"All three Rogue specs use the same enchants. Combat can swap its main-hand dagger for a slow sword, mace or axe, so don't enchant a dagger you plan to replace.",wep:"Before raids, Crusader goes on Teebu's Blazing Longsword or Ironfoe, and Agility on a Flurry Axe."},
"rogue/subtlety":{lead:"All three Rogue specs use the same enchants. Subtlety prefers a slow main hand, and Felstriker is the exception because of its proc. Settle on your main hand before you pay for Crusader.",wep:"Before raids, pair Felstriker with a Distracting Dagger, or a slow main hand with a Flurry Axe."},
"warlock/affliction":{lead:"All three Warlock specs use the same enchants today. Affliction gets the most from raw spell damage, and haste does nothing for its DoTs.",wep:"With Spellblasting on it, a staff beats any one-hander and off hand. Before raids, that staff is Headmaster's Charge.",
 t:{hands:["Mystic Rugged Armor Kit","none:The armor kit is already the cheap option.","Shadow Power is Affliction's gloves enchant, but it comes from Ahn'Qiraj, which is not open."]}},
"warlock/demonology":{lead:"All three Warlock specs use the same enchants today. Demonology will split later: the Shadow build wants Shadow Power on its gloves and the Fire build wants Fire Power, and both formulas come from Ahn'Qiraj, which isn't open.",wep:"Before raids, put Spellblasting on Headmaster's Charge or Staff of Sorrow.",
 t:{hands:["Mystic Rugged Armor Kit","none:The armor kit is already the cheap option.","It adds spell damage to Shadow and Fire alike, so it suits either build."]}},
"warlock/destruction":{lead:"All three Warlock specs use the same enchants today. Spell damage works for both your Shadow and your Fire spells, so nothing here depends on which one you cast more.",wep:"Before raids, put Spellblasting on Headmaster's Charge or Staff of Sorrow. With a Sageblade, use Spell Power and put Wisdom on the off hand.",
 t:{hands:["Mystic Rugged Armor Kit","none:The armor kit is already the cheap option.","The Shadow Power and Fire Power gloves come from Ahn'Qiraj, which is not open."]}},
"priest/holy":{lead:"Holy wants Spirit more than Discipline does, because Spiritual Guidance turns 25% of it into healing. That's why your off hand takes Excellent Spirit (+12 Spirit), not Wisdom.",wep:"Before raids, that means Gift of the Elven Magi with Penelope's Rose, or Mighty Healing Power on a Glowing Brightwood Staff."},
"priest/discipline":{lead:"Discipline shares nearly everything with Holy, but the off hand is different. You take Wisdom (+6 Intellect and +5 Spirit), because you don't have Holy's talent that turns Spirit into healing.",wep:"Before raids, that means Gift of the Elven Magi with Penelope's Rose, or Mighty Healing Power on a Glowing Brightwood Staff.",
 t:{oh:["Wisdom","none:Superior Intellect (+9) and Excellent Spirit (+12) are close, so use whichever is cheapest today."]}}
};
/* The enchant list for one spec: the shared ESPEC entry with that spec's own picks on top. */
function esx(sp){const X=ESPX[sp.c+"/"+sp.k];if(!X)return sp.e;const t={...sp.e.t};for(const k in X.t||{}){if(X.t[k])t[k]=X.t[k];else delete t[k]}return {...sp.e,t,first:X.first||sp.e.first}}
const sdE=k=>{const x=EN[k];return x?(x.n||k)+(x.v?" ("+x.v+")":""):"–"};
/* Slots where no other spec of the class wants the same enchant. */
function sdOwn(c,sp){const L=ESPK.filter(x=>x.c===c),me=esx(sp);return new Set(ESLOT.map(x=>x[0]).filter(k=>me.t[k]&&!L.some(x=>{if(x.k===sp.k)return false;const o=esx(x).t[k];return o&&o[0]===me.t[k][0]})))}
function sdEnchTop(c,cn,sp){const X=ESPX[sp.c+"/"+sp.k],L=ESPK.filter(x=>x.c===c),E=L.map(esx);
 const rows=ESLOT.filter(([k])=>{const v=E.map(e=>e.t[k]?e.t[k][0]:"");return new Set(v).size>1});
 const mine=x=>x.k===sp.k?' class="me"':"";
 return `<section class="card cgc sdx"><h2 class="sdh">What's Different for ${esc(sp.n)}</h2>${X?`<p>${esc(X.lead)}</p><p>${esc(X.wep)}</p>`:`<p>${esc(sp.n)} has its own list. These are the slots where the ${esc(cn)} specs part ways.</p>`}
 ${rows.length?`<h3>${esc(cn)} Specs Side by Side</h3><div class="sdw"><table class="cgt sdt" style="--n:${L.length}"><thead><tr><th>Slot</th>${L.map(x=>`<th${mine(x)}>${esc(x.n)}</th>`).join("")}</tr></thead><tbody>${rows.map(([k,label])=>`<tr><td class="cgw">${esc(label)}</td>${L.map((x,i)=>`<td${mine(x)}>${E[i].t[k]?esc(sdE(E[i].t[k][0])):"–"}</td>`).join("")}</tr>`).join("")}</tbody></table></div><p class="cgs">Slots that aren't in the table are the same for every ${esc(cn)}.</p>`:""}</section>`}
/* Rows the reader opened stay open when prices refresh. */
const SDOPEN=new Set();
const sdRow=(id,key,attr,cls,sum,inner)=>{const o=SDOPEN.has(key);return `<details class="sdr${cls}" id="${id}" data-sdk="${key}" ${attr}${o?" open":""}><summary>${sum}</summary><div class="sdi">${o?inner():""}</div></details>`};
/* A slot another spec of the class shares is one row. */
function sdRows(sl,s,c,i){return `<h3 class="sdsh">Shared With Other ${esc(CCLS.find(x=>x[0]===c)[1])} Specs</h3><p class="cgs sdsp">Open a slot for the materials, where the enchant comes from and a cheaper pick.</p>${sl.map(([k,label,img])=>{const v=s.t[k],x=EN[v[0]];return sdRow(`es-${c}-${i}-${k}`,`e/${c}/${k}`,`data-sde="${k}"`,"",`<img src="${EIMG[img]}" alt="" width="30" height="30"><span class="sl">${esc(label)}</span><span class="sn"><b>${esc(sdE(v[0]))}</b><small>${esc(x.e)}</small></span>`,()=>eslot(k,v))}).join("")}`}
document.addEventListener("toggle",e=>{const d=e.target;if(!d.dataset||!d.dataset.sdk)return;SDOPEN[d.open?"add":"delete"](d.dataset.sdk);const b=d.querySelector(".sdi");if(!d.open||b.firstChild)return;
 if(d.dataset.sde){const c=state.ecls||"paladin",sp=ESPK.find(x=>x.c===c&&x.k===enchH(c).split("/")[2]);b.innerHTML=eslot(d.dataset.sde,esx(sp).t[d.dataset.sde])}
 else b.innerHTML=sdCard(+d.dataset.sdm)},true);
/* A link or slot button that jumps to a folded row opens it too. */
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-jump],[data-mjump]");if(!b)return;const d=document.getElementById(b.dataset.jump||b.dataset.mjump);if(d&&d.matches("details.sdr"))d.open=true});
let sdCard=()=>"";/* set by vClasses: the full card of one method */
/* Gold guide, spec page: this spec's farms ranked at today's prices, and the farms another spec does better. */
const sdWho=(m,spec)=>m.spec.includes("Any")?"Any spec":m.spec.length===1?"Only "+spec:"Also "+sdList(m.spec.filter(x=>x!==spec));
function sdGoldTop(sel,spec){const g=m=>mGold(m)||0,solo=m=>!["group","craft"].includes(tkey(m));
 const mine=sel.methods.filter(m=>(m.spec.includes(spec)||m.spec.includes("Any"))&&solo(m)&&g(m)>0).sort((a,b)=>g(b)-g(a)).slice(0,6);
 const not=sel.methods.filter(m=>!m.spec.includes(spec)&&!m.spec.includes("Any")&&solo(m)&&g(m)>0).sort((a,b)=>g(b)-g(a)).slice(0,4);
 const grp=sel.methods.filter(m=>m.spec.includes(spec)&&tkey(m)==="group");
 const row=(m,w)=>`<tr><td class="cgn"><button class="lnk" data-mjump="${cgId(m)}">${esc(m.n)}</button><small>${esc(m.sum||"")}</small></td><td class="cgg">${cgG(g(m))}</td><td class="sdl">${esc(m.lvl)}</td><td class="sdwho">${esc(w)}</td></tr>`;
 return `${mine.length?`${cgH("best",`Best Farms for ${spec} Today`)}<div class="card cgc"><table class="cgt sdg"><thead><tr><th>Farm</th><th>Gold an hour</th><th>Level</th><th>Who can run it</th></tr></thead><tbody>${mine.map(m=>row(m,sdWho(m,spec))).join("")}</tbody></table>
 ${grp.length?`<p><b>With a group:</b> ${esc(grp.map(m=>m.n).join(", "))}. ${esc(grp[0].sum||"")}</p>`:""}
 <p class="cgs">Estimates for ${esc(hname(hk()))}, updated every hour. <a href="/how-we-calculate/">How we calculate</a></p></div>`:""}
 ${not.length?`${cgH("not",`Farms That Need Another Spec`)}<div class="card cgc"><p>These ${esc(sel.name)} farms don't suit ${esc(spec)}. If one pays much more than your best farm above, it may be worth changing spec for it.</p><table class="cgt sdg"><thead><tr><th>Farm</th><th>Gold an hour</th><th>Level</th><th>Spec you need</th></tr></thead><tbody>${not.map(m=>`<tr><td class="cgn"><a href="${rHref("classes/"+sel.id+"/"+slug(m.spec[0]))}">${esc(m.n)}</a><small>${esc(m.sum||"")}</small></td><td class="cgg">${cgG(g(m))}</td><td class="sdl">${esc(m.lvl)}</td><td class="sdwho">${esc(sdList(m.spec))}</td></tr>`).join("")}</tbody></table></div>`:""}`}
function sdGoldRows(sel,spec,ms){return ms.map(m=>{const i=sel.methods.indexOf(m);return sdRow(cgId(m),`g/${sel.id}/${i}`,`data-sdm="${i}"`," sdm",`${kimg(mIco(m,sel.id),"sm")}<span class="sn"><b>${esc(m.n)}</b><small>${esc(m.sum||"")}</small></span><span class="sg">${mGold(m)?cgG(mGold(m)):"No estimate"}</span><span class="sw">${esc(sdWho(m,spec))}</span>`,()=>sdCard(i))}).join("")}
/* The top of a spec page speaks about that spec, not the class. */
const sdSub=(sel,spec)=>{const n=sel.methods.filter(m=>m.spec.includes(spec)||m.spec.includes("Any")).length;return `The ${n} ways ${/^[AEIOU]/.test(spec)?"an":"a"} ${spec} ${sel.name} can make gold in WoW Forever, ranked by what they pay today, plus the farms that work better in another spec.`};
