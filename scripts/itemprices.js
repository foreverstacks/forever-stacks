// Writes ip.json: the current price of every item that has an item page (/item/<slug>/), on all 24 auction houses,
// plus each house's daily median for the last week. Item pages and the /items/ hub load it in the browser.
// Usage: node scripts/itemprices.js <site dir>   (reads <dir>/fl/*.json and <dir>/item-ids.json, writes <dir>/ip.json)
// The hourly price job runs it on the live branch after writing new fl/*.json; mkitems.js uses build() at deploy.
const fs=require("fs"),path=require("path");
const RUL=["normal","pvp","rp","rppvp"],FAC=["alliance","horde","blackwater"],REG=["us","eu"];
const HOUSES=REG.flatMap(g=>RUL.flatMap(r=>FAC.map(f=>`${r}-${f}-${g}`)));
const DAYS=7;
function readHouses(dir){const out={};for(const h of HOUSES){const p=path.join(dir,h+".json");if(fs.existsSync(p))try{out[h]=JSON.parse(fs.readFileSync(p,"utf8"))}catch(e){}}return out}
function build(fl,ids){
 const p={},d={};let made=0,day=0;
 for(const h of HOUSES){const f=fl[h];if(f){made=Math.max(made,f.made||0);day=Math.max(day,f.day||0)}}
 const idx={};for(const h of HOUSES){const f=fl[h];idx[h]={};if(!f)continue;for(const r of f.rows||[])idx[h][r[0]]=[r[1],r[2],r[3],r[4]];for(const [k,v] of Object.entries(f.c||{}))if(!idx[h][k])idx[h][k]=v.slice(0,4)}
 for(const id of ids){
  p[id]=HOUSES.map(h=>{const r=idx[h][id];return r&&r[0]>0?[Math.round(r[0]),Math.round(r[1]||0),Math.round((r[2]||0)*10)/10,r[3]||0]:0});
  d[id]=HOUSES.map(h=>{const f=fl[h],x=f&&f.hist&&f.hist[id];if(!x)return 0;const [start,arr]=x,end=f.day||day;const o=[];for(let k=end-DAYS+1;k<=end;k++){const v=arr[k-start];o.push(v>0?Math.round(v):0)}
   if(o.at(-1)===0&&idx[h][id])o[o.length-1]=Math.round(idx[h][id][0]);return o.some(v=>v>0)?o:0})}
 return{made,day,days:DAYS,houses:HOUSES,p,d}}
module.exports={HOUSES,readHouses,build};
if(require.main===module){const dir=process.argv[2]||".";const idsF=path.join(dir,"item-ids.json");
 if(!fs.existsSync(idsF)){console.log("itemprices: no item-ids.json, skipped");process.exit(0)}
 const ids=JSON.parse(fs.readFileSync(idsF,"utf8")),out=build(readHouses(path.join(dir,"fl")),ids);
 fs.writeFileSync(path.join(dir,"ip.json"),JSON.stringify(out));console.log("ip.json",ids.length,"items")}
