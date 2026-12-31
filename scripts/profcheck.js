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
if(bad.length){console.error("Profession guide check failed:\n"+bad.join("\n"));process.exit(1)}
console.log(`Profession guides: ${n} crafting steps match the game files`);
