// Site search index: node scripts/searchindex.js <public dir>
// Run by scripts/assemble.sh after app/mkroutes.js. Reads <dir>/search-src.json (items, recipes and farm spots, written by app/mkpages.js)
// plus every other page's heading, and writes <dir>/search.json for assets/search.js.
const fs=require("fs"),path=require("path");
const OUT=process.argv[2]||"public";
const src=JSON.parse(fs.readFileSync(path.join(OUT,"search-src.json"),"utf8"));
const SEC={blog:"Blog",classes:"Class gold guide",bis:"BiS list",rotations:"Rotation guide",zone:"Zone",professions:"Profession guide","crafting-profits":"Crafting Profits",consumables:"Consumables",enchants:"Enchants",raids:"Raid",flips:"App","tracked-items":"App","farm-atlas":"App","spending-guide":"App",farms:"Farm spots",items:"Item prices"};
const SKIP=new Set(["item","farm","about","privacy","contact"]);
const dec=s=>s.replace(/&amp;/g,"&").replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/&lt;/g,"<").replace(/&gt;/g,">");
const pg=[];
(function walk(dir,rel){for(const e of fs.readdirSync(dir,{withFileTypes:true})){
 if(e.isDirectory()){if(!rel&&SKIP.has(e.name))continue;walk(path.join(dir,e.name),rel+e.name+"/");continue}
 if(e.name!=="index.html"||!rel)continue;
 const h=fs.readFileSync(path.join(dir,e.name),"utf8");
 let t=(/<body[^>]* data-ph="([^"]*)"/.exec(h)||[])[1];
 if(!t){const m=/<h1[^>]*>([\s\S]*?)<\/h1>/.exec(h);if(m)t=m[1].replace(/<[^>]*>/g,"")}
 if(!t){const m=/<title>([^<]*)/.exec(h);if(m)t=m[1].split(/ [–|] /)[0]}
 t=dec((t||"").replace(/\s*·\s*$/,"").replace(/ (in|for) WoW Forever$/i,"").trim());if(!t)continue;
 const top=rel.split("/")[0];pg.push([t.charAt(0).toUpperCase()+t.slice(1),SEC[top]||"Guide","/"+rel])}})(OUT,"");
pg.sort((a,b)=>a[2].localeCompare(b[2]));
const out={v:1,it:src.it,rc:src.rc,fm:src.fm,pg};
fs.writeFileSync(path.join(OUT,"search.json"),JSON.stringify(out));fs.rmSync(path.join(OUT,"search-src.json"));
console.log(`search: ${out.it.length} items, ${out.rc.length} recipes, ${out.fm.length} farms, ${pg.length} pages, ${Math.round(fs.statSync(path.join(OUT,"search.json")).size/1024)} KB`);
