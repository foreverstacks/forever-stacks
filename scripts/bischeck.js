// Stops the build when a gear list has a pick that doesn't belong on it.
// 1. Every pick must be in app/bis-reviewed.json for that spec: "g" = a current guide for the spec names it,
//    "s" = no guide names it today, but its stats were checked by hand, "o" = looks odd for the spec, but a guide for it lists it (mostly for Hit Chance).
//    Reading a guide for a different spec doesn't count. That is how Fel Cape (Shadow damage) got on the Protection Paladin list.
// 2. Its stats must fit the spec: no damage type the spec doesn't use, no attack power gear on casters, no spell gear on
//    fighters, no pure tank gear on damage specs. Only "o" skips this.
// 3. Every slot shows 4 or 5 good options (up to 6 for rings and trinkets, where you wear two), for both factions. No filler:
//    an "s" pick is only allowed in a slot the guides leave short of 4, and items nobody can get yet (rank X) stay off.
//    A slot that really has fewer than 4 good options needs an entry under "few" in app/bis-guides.json that says why.
// 4. Every slot, before raids and in Tier 1, starts with the item in Icy Veins' own set for that spec (two for rings and trinkets).
//    app/bis-guides.json holds those sets by item id. Nothing else in the slot may say "Best in slot", except the other faction's
//    version of the same item. A slot that differs on purpose needs an entry under "ok" with the item we use and why.
//    This is here because Ironfoe reached the top of the Protection Warrior list by sharing "Best in slot" with two other weapons.
// 5. The set card (tv and pv in bis.json) must say the same number of pieces as the list really wears.
// 6. PvP gear (rank vendors, battleground marks and battleground reputations) is never ranked. It only goes in a spec's "pvp" lists,
//    which the page shows as a bonus under the slot, at most two per faction.
// 7. Tanks only wear the heaviest armor their class can: plate for warriors and paladins, leather for druids. Nothing skips this,
//    not even a guide. Rule 2 only looks at stats, so leather gloves with Strength and Defense got onto the Protection lists.
//    The warrior tank also gets nothing with Intellect, spell power or healing on it, because a warrior can't use those.
//    Paladin tanks can: spell power is part of their threat.
// Run: node scripts/bischeck.js [bis.json] [bis-reviewed.json]
const fs=require("fs"),path=require("path");
const APP=path.join(__dirname,"..","app");
const D=JSON.parse(fs.readFileSync(process.argv[2]||path.join(APP,"bis.json"),"utf8"));
const R=JSON.parse(fs.readFileSync(process.argv[3]||path.join(APP,"bis-reviewed.json"),"utf8"));
const SCHOOL={"mage/arcane":["arcane"],"mage/fire":["fire"],"mage/frost":["frost"],"warlock/affliction":["shadow"],"warlock/demonology":["shadow","fire"],"warlock/destruction":["shadow","fire"],"priest/shadow":["shadow"],"priest/holy":["holy"],"priest/discipline":["holy"],"druid/balance":["arcane","nature"],"shaman/elemental":["nature","fire","frost"],"shaman/enhancement":["nature","fire","frost"],"paladin/holy":["holy"],"paladin/protection":["holy"],"paladin/retribution":["holy"]};
const CASTER=/^(mage|warlock|priest)\/|^(druid\/(balance|restoration)|shaman\/(elemental|restoration)|paladin\/holy)$/;
// These melee specs use spell damage too, so spell gear is fine on them
const HYBRID=/^(paladin\/(retribution|protection)|shaman\/enhancement)$/;
const TANK=/^(warrior\/protection|paladin\/protection|druid\/feral)$/;
const ARMOR={"warrior/protection":"Plate","paladin/protection":"Plate","druid/feral":"Leather"};
const WORN=/^(Head|Shoulder|Chest|Wrist|Hands|Waist|Legs|Feet)$/;
function light(k,sl,it){
 if(!ARMOR[k]||!WORN.test(sl))return "";
 const type=(it[5]||[]).filter(l=>l[0]==="p").map(l=>l[2]).find(Boolean);
 return type===ARMOR[k]?"":`is ${type?type.toLowerCase():"an unknown armor type"}. This tank only wears ${ARMOR[k].toLowerCase()}`;
}
function wasted(k,it){
 if(k!=="warrior/protection")return "";
 const t=(it[5]||[]).filter(l=>!["s","sn","fl"].includes(l[0])).map(l=>l.slice(1).join(" ")).join("\n");
 return /\+\d+ Intellect|magical spells|healing done|spells and effects/i.test(t)?"has caster or healer stats a warrior can't use":"";
}
function misfit(k,it){
 const t=(it[5]||[]).filter(l=>!["s","sn","fl"].includes(l[0])).map(l=>l.slice(1).join(" ")).join("\n");
 const phys=/\+\d+ (Strength|Agility)|Attack Power|Dodged or Parried/.test(t);
 const spell=/magical spells|healing/i.test(t);
 const mind=spell||/\+\d+ (Intellect|Spirit)|mana per 5/i.test(t);
 const types=[...t.matchAll(/done by (\w+) spells and effects/g)].map(m=>m[1].toLowerCase());
 const tank=TANK.test(k)&&/Increased Defense|Block Value/.test(t);
 const out=[];
 if(types.length&&!spell&&!phys&&!types.some(x=>(SCHOOL[k]||[]).includes(x)))out.push("only adds "+types.join(" and ")+" damage");
 if(CASTER.test(k)&&phys&&!mind&&!types.length)out.push("attack stats on a caster");
 if(!CASTER.test(k)&&!HYBRID.test(k)&&mind&&!phys&&!tank)out.push("caster stats on a fighter");
 if(!TANK.test(k)&&/Increased Defense/.test(t)&&!phys&&!mind&&!/chance to (hit|get a critical)/i.test(t))out.push("tank gear on a damage spec");
 return out;
}
const PVP=/PvP|Alterac Valley|Arathi|Warsong|Stormpike|Frostwolf|Silverwing|League of Arathor|Defilers|Theramore Expeditionary|Darkspear Raiders/;
const bad=[];let n=0;
for(const s of D.specs)for(const [f,ph] of [["s","pre-raid"],["t1","Tier 1"]])for(const x of s[f]||[]){
 const seen=new Set();
 for(const [id0,rank] of x[1]){n++;
  const id=String(id0),it=D.items[id],w=`${s.k} ${ph} ${x[0]}: ${it?it[0]:"?"} (${id})`,ok=(R[s.k]||{})[id];
  if(!it){bad.push(w+" has no item data");continue}
  if(seen.has(id))bad.push(w+" is listed twice");seen.add(id);
  if(!ok)bad.push(w+" was never reviewed for this spec. Check a guide for this exact spec, then add it to app/bis-reviewed.json");
  if(ok!=="o")for(const m of misfit(s.k,it))bad.push(w+" "+m);
  if(light(s.k,x[0],it))bad.push(w+" "+light(s.k,x[0],it));
  if(wasted(s.k,it))bad.push(w+" "+wasted(s.k,it));
  if(PVP.test(it[3]))bad.push(w+' is PvP gear. Move it to the "pvp" list of this spec');
  if(rank==="X")bad.push(w+" can't be bought or found yet");
 }}
for(const s of D.specs)for(const [f,ph] of [["s","pre-raid"],["t1","Tier 1"]]){
 if(s[f==="t1"?"tv":"pv"]&&/PvP/.test(s[f==="t1"?"tv":"pv"].w))bad.push(`${s.k} ${ph}: the set card talks about PvP gear`);
 for(const [sl,,note] of s[f])if(/PvP|Premier/.test(note||""))bad.push(`${s.k} ${ph} ${sl}: the tip talks about PvP gear`);
 for(const [sl,ids] of (s.pvp||{})[f]||[]){
  if(!s[f].some(x=>x[0]===sl))bad.push(`${s.k} ${ph} ${sl}: PvP bonus on a slot the list doesn't have`);
  for(const me of ["a","h"])if(ids.filter(id=>D.items[id]&&(!D.items[id][4]||D.items[id][4]===me)).length>2)bad.push(`${s.k} ${ph} ${sl}: more than two PvP bonus items`);
  for(const id of ids){const it=D.items[id],w=`${s.k} ${ph} ${sl} PvP bonus: ${it?it[0]:"?"} (${id})`;
   if(!it){bad.push(w+" has no item data");continue}
   if(light(s.k,sl,it))bad.push(w+" "+light(s.k,sl,it));
   if(wasted(s.k,it))bad.push(w+" "+wasted(s.k,it));
   if(!PVP.test(it[3]))bad.push(w+" isn't PvP gear");
   if(!(R[s.k]||{})[id])bad.push(w+" was never reviewed for this spec");else if(R[s.k][id]!=="o")for(const m of misfit(s.k,it))bad.push(w+" "+m)}}}
const G=JSON.parse(fs.readFileSync(path.join(APP,"bis-guides.json"),"utf8"));
const nm=id=>(D.items[id]||["item "+id])[0],WEAPON=/^(MainHand|OffHand|TwoHand|Shield)$/;
for(const s of D.specs)for(const [f,ph] of [["s","pre-raid"],["t1","Tier 1"]]){
 const g=(G.picks[s.k]||{})[f];if(!g){bad.push(`${s.k} ${ph}: no Icy Veins set in app/bis-guides.json`);continue}
 for(const sl of Object.keys(g))if(!s[f].some(x=>x[0]===sl))bad.push(`${s.k} ${ph}: the list has no ${sl} slot, but Icy Veins wears ${g[sl].map(nm).join(" and ")} there`);
 for(const [sl,list] of s[f]){
  const ex=G.ok[`${s.k} ${f} ${sl}`],want=(ex?ex.use:g[sl]||[]).map(String),fac=id=>(D.items[id]||[])[4]||"";
  if(!want.length&&!ex&&!WEAPON.test(sl)){bad.push(`${s.k} ${ph} ${sl}: no Icy Veins pick on file`);continue}
  for(const [id0,rank] of list){const id=String(id0);if(rank==="B"&&!want.includes(id)&&!(fac(id)&&want.some(w=>fac(w)&&fac(w)!==fac(id))))bad.push(`${s.k} ${ph} ${sl}: ${nm(id)} says "Best in slot", but Icy Veins doesn't wear it`)}
  const few=G.few[`${s.k} ${f} ${sl}`],max=/^(Rings|Trinkets)$/.test(sl)?6:5,hand=list.filter(([id])=>(R[s.k]||{})[id]==="s");
  for(const me of ["a","h"]){const vis=list.filter(([id])=>!fac(id)||fac(id)===me),who=`${s.k} ${ph} ${sl} (${me==="a"?"Alliance":"Horde"})`,note=(s[f].find(x=>x[0]===sl)[2]||"");
   if(vis.length<4&&!few)bad.push(`${who}: only ${vis.length} good options. Find more in a guide for this spec, or say why under "few" in app/bis-guides.json`);
   if(vis.filter(([id])=>!note.includes(nm(id))).length>max)bad.push(`${who}: ${vis.length} items. Keep the best ${max}`)}
  if(hand.length&&["a","h"].every(me=>list.filter(([id])=>!hand.some(x=>x[0]===id)&&(!fac(id)||fac(id)===me)).length>=4))bad.push(`${s.k} ${ph} ${sl}: ${hand.map(x=>nm(x[0])).join(" and ")} is filler. No guide names it and the slot already has 4 good options`);
  for(const me of ["a","h"]){const top=list.filter(([id])=>!fac(id)||fac(id)===me).slice(0,want.length).map(x=>String(x[0]));
   for(const w of want)if((!fac(w)||fac(w)===me)&&!top.includes(w))bad.push(`${s.k} ${ph} ${sl}: Icy Veins wears ${nm(w)}, but the list starts with ${top.map(nm).join(" and ")}`)}
 }
 const v=f==="t1"?s.tv:s.pv,set=f==="t1"?s.set:v&&v.set;if(!v)continue;
 const on=s[f].filter(([sl,l])=>/^(Head|Shoulder|Chest|Wrist|Hands|Waist|Legs|Feet)$/.test(sl)&&((D.items[l[0][0]]||[])[5]||[]).some(x=>x[0]==="sn"&&x[1].split(" (")[0]===set)).length;
 if(on!==v.n)bad.push(`${s.k} ${ph}: the set card says ${v.n} pieces, but the list wears ${on}`);
}
if(bad.length){console.error("Gear list check failed:\n  "+bad.join("\n  "));process.exit(1)}
console.log(`Gear list check: ${n} picks on ${D.specs.length} specs OK`);
