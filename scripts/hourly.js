// Hourly prices for the charts: hh/<house>/<day>-<item id % 8>.json, per auction house and UTC day, for the last 14 days.
// Split in 8 by item so that opening one item's chart downloads little.
//   {"t": [minutes since Nov 1 2026 UTC, one per price read], "p": {"<item id>": "<prices>"}}
// <prices> has one comma-separated entry per read, in copper rounded to 4 digits: the first is the price, each later one is
// the change since the last known price ("" = same price, "x" = no price that hour). app/hchart.js decodes it.
// Finished days never change again, so browsers can cache them and git stays small.
//   node scripts/hourly.js <site dir> [git repo with the live branch's history]
// Run by the hourly price job after fl/*.json are written. With a git repo, any read from the last 14 days that hh/ is missing
// (first run, or a deploy that overlapped the price job) is filled in from the fl/*.json of that "Prices" commit.
const fs=require("fs"),path=require("path"),{execFileSync,spawnSync}=require("child_process");
const {HOUSES,readHouses}=require("./itemprices.js");
const DAY0=Date.UTC(2026,10,1)/6e4,KEEP=14,PARTS=8;
const r4=v=>{v=Math.round(v);if(v<1e4)return v;const k=10**(String(v).length-4);return Math.round(v/k)*k};
const enc=a=>{let last=null;return a.map(v=>{if(!(v>0))return"x";const o=last==null?v:v-last;last=v;return o===0?"":o}).join(",")};
const dec=s=>{let last=null;return s.split(",").map(x=>{if(x==="x")return 0;last=last==null?+x:last+ +x;return last})};
function run(dir,repo){
 const HH=path.join(dir,"hh"),mem={},dirty=new Set();
 const key=(h,d)=>h+"/"+d;
 const load=(h,d)=>{const k=key(h,d);if(mem[k])return mem[k];let F={t:[],p:{}};
  for(let s=0;s<PARTS;s++)try{const j=JSON.parse(fs.readFileSync(path.join(HH,`${k}-${s}.json`),"utf8"));F.t=j.t;for(const i in j.p)F.p[i]=dec(j.p[i])}catch(e){}
  return mem[k]=F};
 const put=(h,f)=>{if(!f||!f.made)return;const t=Math.round(f.made/60-DAY0),d=Math.floor(t/1440),F=load(h,d);if(F.t.includes(t))return;
  let at=F.t.findIndex(x=>x>t);if(at<0)at=F.t.length;const cur={};
  for(const [i,v] of Object.entries(f.c||{}))if(v&&v[0]>0)cur[i]=r4(v[0]);
  for(const r of f.rows||[])if(r[1]>0)cur[r[0]]=r4(r[1]);
  const n=F.t.length;F.t.splice(at,0,t);
  for(const i of new Set([...Object.keys(F.p),...Object.keys(cur)])){const a=F.p[i]||(F.p[i]=Array(n).fill(0));a.splice(at,0,cur[i]||0)}
  dirty.add(key(h,d))};
 const fl=readHouses(path.join(dir,"fl"));let made=0;for(const h of HOUSES){if(fl[h]){made=Math.max(made,fl[h].made||0);put(h,fl[h])}}
 if(!made){console.log("hourly: no fl/*.json, skipped");return}
 const day=Math.floor((made/60-DAY0)/1440),first=day-KEEP+1;
 let filled=0;if(repo)try{filled=fill(repo,dir,put,first)}catch(e){console.log("hourly: could not fill missing hours: "+e.message)}
 for(const k of dirty){const F=mem[k],d=+k.split("/")[1];if(d<first)continue;const p=Array.from({length:PARTS},()=>({}));for(const i of Object.keys(F.p))p[i%PARTS][i]=enc(F.p[i]);
  fs.mkdirSync(path.join(HH,k.split("/")[0]),{recursive:true});p.forEach((x,s)=>fs.writeFileSync(path.join(HH,`${k}-${s}.json`),JSON.stringify({t:F.t,p:x})))}
 for(const h of HOUSES){const D=path.join(HH,h);if(fs.existsSync(D))for(const f of fs.readdirSync(D))if(parseInt(f)<first)fs.unlinkSync(path.join(D,f))}
 console.log(`hourly: day ${day}, ${dirty.size} house days written, ${filled} older reads filled in`)}
// Reads that are missing from hh/, taken from the live branch's own history. hh/_done.json lists the commits already read.
function fill(repo,dir,put,first){
 const git=(...a)=>execFileSync("git",["-C",repo,...a],{encoding:"utf8",maxBuffer:1<<28}).trim();
 const since=new Date((DAY0+first*1440)*6e4).toISOString(),DF=path.join(dir,"hh","_done.json");
 let done=[];try{done=JSON.parse(fs.readFileSync(DF,"utf8"))}catch(e){}
 const all=git("log","--format=%H","--since="+since,"--grep=^Prices 20","refs/hourly/live").split("\n").filter(Boolean);
 const bad=new Set(),todo=all.filter(c=>!done.includes(c.slice(0,10))).reverse();
 for(let i=0;i<todo.length;i+=10){const part=todo.slice(i,i+10);const files=[];
  for(const c of part)for(const l of git("ls-tree",c,"fl/").split("\n")){const m=l.match(/^\d+ blob (\w+)\tfl\/(.+)\.json$/);if(m&&HOUSES.includes(m[2]))files.push([m[1],m[2],c])}
  // the history is fetched without file contents: get these files in one request
  const ids=[...new Set(files.map(f=>f[0]))];
  spawnSync("git",["-C",repo,"-c","fetch.negotiationAlgorithm=noop","fetch","-q","origin","--no-tags","--no-write-fetch-head","--filter=blob:none","--stdin"],{input:ids.join("\n")+"\n",stdio:["pipe","ignore","inherit"]});
  const buf=execFileSync("git",["-C",repo,"cat-file","--batch"],{input:ids.join("\n")+"\n",maxBuffer:1<<29}),blob={};
  for(let o=0;o<buf.length;){const e=buf.indexOf(10,o),[id,,n]=buf.toString("utf8",o,e).split(" ");o=e+1;if(!(+n>=0))continue;blob[id]=buf.toString("utf8",o,o+ +n);o+= +n+1}
  for(const [id,h,c] of files){let f;try{f=JSON.parse(blob[id])}catch(e){bad.add(c);continue}put(h,f)}}
 fs.mkdirSync(path.join(dir,"hh"),{recursive:true});fs.writeFileSync(DF,JSON.stringify(all.filter(c=>!bad.has(c)).map(c=>c.slice(0,10))));
 return todo.length}
module.exports={run,enc,dec};
if(require.main===module)run(process.argv[2]||".",process.argv[3]);
