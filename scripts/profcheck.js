// Checks every crafting step of the profession guides (app/prof.js) against app/prof-facts.json,
// which was read from the WoW Forever client files: auto = known without a trainer,
// skill = lowest skill that can learn it, grey = skill where it stops giving points, mats = [item, count per craft].
const fs=require("fs"),path=require("path"),A=path.join(__dirname,"..","app");
const line=fs.readFileSync(path.join(A,"prof.js"),"utf8").split("\n").find(l=>l.startsWith("const PROF="));
const PROF=JSON.parse(line.replace(/^const PROF=/,"").replace(/;$/,""));
const FACTS=JSON.parse(fs.readFileSync(path.join(A,"prof-facts.json"),"utf8"));
const bad=[];let n=0;
for(const p of PROF){
  let at=null;
  for(const s of p.steps||[]){
    if(!s.src)continue;
    n++;
    const f=(FACTS[p.id]||{})[s.item],no=t=>bad.push(`${p.name} ${s.from}-${s.to} ${s.item}: ${t}`);
    if(!f){no("not in app/prof-facts.json, check it against the game first");continue}
    if(f.auto&&s.src.k!=="known")no("players start with this recipe, but the step sends them to get it");
    if(!f.auto&&s.src.k==="known")no("players do not start with this recipe, but the step says they do");
    if(s.from<f.skill)no(`needs skill ${f.skill}`);
    if(s.to>f.grey)no(`stops giving points at ${f.grey}`);
    if(s.src.lv&&s.src.lv!==f.skill)no(`trainer skill should be ${f.skill}`);
    if(at!==null&&s.from!==at)no(`the step before ends at ${at}`);
    at=s.to;
    const per=(s.mats||[]).map(([m,q])=>[m,q/(s.qty||1)]);
    if(s.qty&&(per.length!==f.mats.length||f.mats.some(([m,q])=>!per.some(x=>x[0]===m&&x[1]===q))))no(`materials should be ${f.mats.map(m=>m[1]+" "+m[0]).join(", ")} per craft`);
  }
}
// Training stops: every guide needs Journeyman, Expert and Artisan, for both factions, after a step that reaches the needed
// skill and before any step runs past the old cap, with a route (PWAY in prof.js) to every trainer.
const PWAY=JSON.parse(fs.readFileSync(path.join(A,"prof.js"),"utf8").split("\n").find(l=>l.startsWith("const PWAY=")).replace(/^const PWAY=/,"").replace(/;$/,""));
const PNPC=JSON.parse(fs.readFileSync(path.join(A,"prof.js"),"utf8").split("\n").find(l=>l.startsWith("const PNPC=")).replace(/^const PNPC=/,"").replace(/;$/,""));
const CAP={Journeyman:75,Expert:150,Artisan:225};let stops=0;
for(const p of PROF){
  const seen={};
  p.steps.forEach((s,i)=>{
    const no=t=>bad.push(`${p.name} ${s.from}-${s.to}: ${t}`);
    for(const k in CAP)if(!seen[k]&&s.to>CAP[k])no(`goes past ${CAP[k]} before the ${k} training stop`);
    if(s.src&&s.src.k==="trainer"&&s.src.rank!=="Journeyman"&&!seen[s.src.rank])no(`uses the ${s.src.rank} trainer before the ${s.src.rank} training stop`);
    if(!s.tr)return;
    const r=p.ranks.find(x=>x.rank===s.tr.rank);seen[s.tr.rank]=1;stops++;
    if(s.to<r.skill_needed)no(`${r.rank} needs skill ${r.skill_needed}`);
    for(const k of ["A","H"]){
      if(!(s.tr[k]||[]).length)no(`no ${k==="A"?"Alliance":"Horde"} ${r.rank} trainer`);
      for(const a of s.tr[k]||[])if(!(PWAY[a[1]+"|"+(a[2]||"")]||{})[k])no(`no ${k==="A"?"Alliance":"Horde"} route to ${a[0]} (${a[1]}, ${a[2]})`);
    }
  });
  // Every trainer and vendor needs a map pin, because the page shows a copyable /way for each
  for(const s of p.steps)for(const o of [s.tr,s.src])if(o)for(const k of ["A","H"])for(const a of o[k]||[])if(a[3]==null||a[4]==null)bad.push(`${p.name} ${s.from}-${s.to}: no map pin for ${a[0]}`);
  for(const r of p.ranks)for(const k of ["A","H"]){if(!(r[k]||[]).length)bad.push(`${p.name} ${r.rank}: no trainers listed (${k})`);for(const n of r[k]||[])if(!PNPC[n]||PNPC[n][3]==null)bad.push(`${p.name} ${r.rank}: ${n} is not in PNPC (map pins in app/prof.js)`)}
  for(const k in CAP)if(!seen[k])bad.push(`${p.name}: no ${k} training stop`);
}
if(bad.length){console.error("Profession guide check failed:\n"+bad.join("\n"));process.exit(1)}
console.log(`Profession guides: ${n} crafting steps match the game files, ${stops} training stops have a trainer and a route for both factions`);
