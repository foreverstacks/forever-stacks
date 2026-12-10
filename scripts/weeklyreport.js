// Weekly market report data: node scripts/weeklyreport.js <dir with fl/> <reports dir> [last day, YYYY-MM-DD]
// Reads the Normal Alliance US price history (fl/normal-alliance-us.json, daily medians) and writes
// <reports dir>/<first day>.json with the week's biggest risers and fallers. app/mkpages.js turns every file in
// data/reports/ into a page under /market-report/. Run every Monday by .github/workflows/weekly-report.yml for the
// week Monday-Sunday that just ended; the last day defaults to yesterday.
const fs=require("fs"),path=require("path");
const [SRC,OUT,END]=process.argv.slice(2);
if(!SRC||!OUT){console.error("usage: weeklyreport.js <dir with fl/> <reports dir> [YYYY-MM-DD]");process.exit(1)}
const HOUSE="normal-alliance-us",DAY0=Date.UTC(2026,10,1),DAY=864e5; // fl history day 0 is Nov 1, 2026
const h=JSON.parse(fs.readFileSync(path.join(SRC,"fl",HOUSE+".json"),"utf8"));
const iso=d=>new Date(DAY0+d*DAY).toISOString().slice(0,10);
const end=END?Math.round((Date.parse(END)-DAY0)/DAY):h.day-1,start=end-6;
let names={};try{const m=JSON.parse(fs.readFileSync(path.join(__dirname,"..","data","flipmeta.json"),"utf8")).items;for(const id in m)names[id]=m[id][0]}catch(e){}
Object.assign(names,h.names||{});
const L=[];let gold=0,items=0;
for(const r of h.rows){const [id,M,,S]=r;if(M>0&&S>0){gold+=M*S;items++}
 const H=h.hist&&h.hist[id];if(!H||!names[id])continue;const [s,a]=H;
 const ser=[];for(let d=start;d<=end;d++){const v=a[d-s];ser.push(v>0?v:0)}
 const nz=ser.map((v,i)=>[i,v]).filter(x=>x[1]>0);
 // a real move: priced on most days, seen at both ends of the week, selling at least 20 a day, worth at least 5 silver
 if(nz.length<4||nz[0][0]>2||nz[nz.length-1][0]<4||!(S>=40)||!(M>=500))continue;
 // one odd day can't make a mover: the start is the mean of the first two days seen, the end is the last day's median
 // the middle of the last two days' medians and the market price now (reports run the morning after the week ends)
 const mid=v=>v.sort((x,y)=>x-y)[v.length>>1];
 const f=nz[1][0]<=2?(nz[0][1]+nz[1][1])/2:nz[0][1],l=mid([nz[nz.length-1][1],nz[nz.length-2][1],M>0?M:nz[nz.length-1][1]]),ch=(l-f)/f;
 L.push({id,n:names[id],p:M,s:Math.round(S),ch:Math.round(ch*100),ser})}
const risers=L.filter(x=>x.ch>=10).sort((a,b)=>b.ch-a.ch).slice(0,8),fallers=L.filter(x=>x.ch<=-10).sort((a,b)=>a.ch-b.ch).slice(0,8);
const rep={house:HOUSE,start:iso(start),end:iso(end),made:new Date().toISOString(),gold:Math.round(gold),items,moved:L.filter(x=>Math.abs(x.ch)>=10).length,risers,fallers};
fs.mkdirSync(OUT,{recursive:true});fs.writeFileSync(path.join(OUT,rep.start+".json"),JSON.stringify(rep));
console.log(`weekly report ${rep.start} to ${rep.end}: ${risers.length} risers, ${fallers.length} fallers, ${L.length} items checked`);
