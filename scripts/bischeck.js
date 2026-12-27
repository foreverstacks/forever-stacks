// Stops the build when a gear list has a pick that doesn't belong on it.
// 1. Every pick must be in app/bis-reviewed.json for that spec: "g" = a current guide for the spec names it,
//    "s" = no guide names it today, but its stats were checked by hand, "o" = looks odd for the spec, but a guide for it lists it (mostly for Hit Chance).
//    Reading a guide for a different spec doesn't count. That is how Fel Cape (Shadow damage) got on the Protection Paladin list.
// 2. Its stats must fit the spec: no damage type the spec doesn't use, no attack power gear on casters, no spell gear on
//    fighters, no pure tank gear on damage specs. Only "o" skips this.
// 3. "Also used" (rank A) on a pre-raid list needs "g" or "o".
// 4. The first pick in every Tier 1 slot (first two for rings and trinkets) must be the one most guides put first.
//    app/bis-guides.json holds each guide's first picks and the slots that differ on purpose, with the reason.
//    "Best in slot" on several items is not enough: that is how Ironfoe got to the top of the Protection Warrior list.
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
const bad=[];let n=0;
for(const s of D.specs)for(const [f,ph] of [["s","pre-raid"],["t1","Tier 1"]])for(const x of s[f]||[]){
 const seen=new Set();
 for(const [id0,rank] of x[1]){n++;
  const id=String(id0),it=D.items[id],w=`${s.k} ${ph} ${x[0]}: ${it?it[0]:"?"} (${id})`,ok=(R[s.k]||{})[id];
  if(!it){bad.push(w+" has no item data");continue}
  if(seen.has(id))bad.push(w+" is listed twice");seen.add(id);
  if(!ok)bad.push(w+" was never reviewed for this spec. Check a guide for this exact spec, then add it to app/bis-reviewed.json");
  if(ok!=="o")for(const m of misfit(s.k,it))bad.push(w+" "+m);
  if(rank==="A"&&f==="s"&&ok==="s")bad.push(w+' is "Also used", but no guide for this spec lists it');
 }}
const G=JSON.parse(fs.readFileSync(path.join(APP,"bis-guides.json"),"utf8"));
for(const s of D.specs)for(const x of s.t1||[]){
 const g=(G.picks[s.k]||{})[x[0]];if(!g||!Object.keys(g).length||G.ok[s.k+" "+x[0]])continue;
 const votes={};for(const l of Object.values(g))for(const n of l)votes[n]=(votes[n]||0)+1;
 const top=x[1].slice(0,/^(Rings|Trinkets)$/.test(x[0])?2:1).map(r=>(D.items[r[0]]||["?"])[0]);
 const low=top.reduce((a,b)=>(votes[b]||0)<(votes[a]||0)?b:a);
 for(const [n,v] of Object.entries(votes))if(!top.includes(n)&&v>=2&&v>(votes[low]||0))
  bad.push(`${s.k} Tier 1 ${x[0]}: "${low}" is first with ${votes[low]||0} guide(s), but ${v} put "${n}" first. Move it up, or give the reason under "ok" in app/bis-guides.json`);
 if(!votes[low])bad.push(`${s.k} Tier 1 ${x[0]}: no guide puts "${low}" first`);
}
if(bad.length){console.error("Gear list check failed:\n  "+bad.join("\n  "));process.exit(1)}
console.log(`Gear list check: ${n} picks on ${D.specs.length} specs OK`);
