// Long-term price history: one file per item, ph/<item id>.json, kept for as long as the site runs.
// Each file holds one price a day per auction house: the average of that day's hourly market prices.
//   {"s": first day, "e": last day, "h": {"normal-alliance-us": [copper per day from day s, 0 = no listing], ...}}
// Days count from Nov 1 2026 (UTC), the same day numbers as fl/*.json.
// The hourly price job runs this on the live branch after writing fl/*.json:
//   node scripts/pricearchive.js <site dir>
// Today's hours are summed in ph/_acc.json; when the first hour of a new day arrives, yesterday's average is written
// into every item file (so item files change once a day, which keeps the git history small).
// Days that were missed (a deploy overwrote _acc.json, or the job didn't run) are filled from the last 10 days
// that fl/*.json keep (their price from the last hour of that day).
const fs=require("fs"),path=require("path");
const {HOUSES,readHouses}=require("./itemprices.js");

function run(dir){
 const fl=readHouses(path.join(dir,"fl"));let day=0;
 for(const h of HOUSES){const f=fl[h];if(f&&f.day>day)day=f.day}
 if(!day){console.log("pricearchive: no fl/*.json, skipped");return}
 const PH=path.join(dir,"ph");fs.mkdirSync(PH,{recursive:true});
 const rd=(p,d)=>{try{return JSON.parse(fs.readFileSync(p,"utf8"))}catch(e){return d}};
 // which items: every item with an item page, plus every item the site prices (fl "c")
 const ids=new Set((rd(path.join(dir,"item-ids.json"),[])).map(String));
 const cur={};// house -> id -> market price this hour
 for(const h of HOUSES){const f=fl[h];cur[h]={};if(!f)continue;
  for(const r of f.rows||[])if(r[1]>0)cur[h][String(r[0])]=r[1];
  for(const [k,v] of Object.entries(f.c||{})){ids.add(k);if(!cur[h][k]&&v&&v[0]>0)cur[h][k]=v[0]}}
 const AF=path.join(PH,"_acc.json");let acc=rd(AF,null);
 const files={},dirty=new Set();
 const load=id=>files[id]||(files[id]=rd(path.join(PH,id+".json"),null)||{s:0,e:-1,h:{}});
 const put=(id,h,d,v)=>{const F=load(id);if(!(v>0))return false;v=Math.round(v);
  if(F.e<F.s){F.s=d;F.e=d;F.h={}}
  if(d<F.s){const pad=F.s-d;for(const k in F.h)F.h[k]=Array(pad).fill(0).concat(F.h[k]);F.s=d}
  if(d>F.e)F.e=d;
  const a=F.h[h]||(F.h[h]=[]);const i=d-F.s;while(a.length<=i)a.push(0);
  if(a[i]===v)return false;a[i]=v;dirty.add(id);return true};
 const has=(id,h,d)=>{const F=load(id),a=F.h[h];return F.e>=F.s&&a&&d>=F.s&&a[d-F.s]>0};
 // 1. a new day: write yesterday's (or an older day's) averages
 if(acc&&acc.day<day){for(const [id,row] of Object.entries(acc.s||{}))row.forEach((x,i)=>{if(x&&x[1])put(id,HOUSES[i],acc.day,x[0]/x[1])});acc=null}
 if(!acc||acc.day!==day)acc={day,m:{},s:{}};
 // 2. this hour's prices, once per snapshot of each house (the :52 backup run can publish the same snapshot again)
 HOUSES.forEach((h,i)=>{const f=fl[h];if(!f||!f.made||(acc.m[h]||0)>=f.made)return;acc.m[h]=f.made;
  for(const id of ids){const v=cur[h][id];if(!(v>0))continue;const row=acc.s[id]||(acc.s[id]=HOUSES.map(()=>0));
   const x=row[i]||(row[i]=[0,0]);x[0]+=v;x[1]++}});
 // 3. fill missed finished days from fl/*.json's 10-day window
 for(const h of HOUSES){const f=fl[h];if(!f||!f.hist)continue;
  for(const [id,[d0,arr]] of Object.entries(f.hist)){if(!ids.has(id))continue;
   arr.forEach((v,j)=>{const d=d0+j;if(d<day&&v>0&&!has(id,h,d))put(id,h,d,v)})}}
 // keep every series the same length (to the item's last day), so the browser can line them up by index
 for(const id of dirty){const F=files[id];for(const k in F.h){const a=F.h[k];while(a.length<F.e-F.s+1)a.push(0)}
  fs.writeFileSync(path.join(PH,id+".json"),JSON.stringify(F))}
 // round the sums a little so the hourly file stays small
 for(const row of Object.values(acc.s))row.forEach(x=>{if(x)x[0]=Math.round(x[0])});
 fs.writeFileSync(AF,JSON.stringify(acc));
 console.log(`pricearchive: day ${day}, ${ids.size} items, ${dirty.size} item files written`)}
module.exports={run};
if(require.main===module)run(process.argv[2]||".");
