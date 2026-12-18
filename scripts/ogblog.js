// Share preview cards for the blog: node scripts/ogblog.js <public dir>
// Run by scripts/assemble.sh after scripts/ogitems.js. Draws a 1200x630 card for every published article listed in
// <dir>/blog/og.json (wordmark, category icon and name, title, class icons, last update) into <dir>/og/blog-<slug>.jpg,
// with the article's in-game image (front matter image) behind it when it has one,
// plus <dir>/og/blog.jpg for the blog landing and category pages. If drawing fails, every card falls back to the site card.
const fs=require("fs"),path=require("path");
const OUT=path.resolve(process.argv[2]||"public"),F=path.join(__dirname,"og-fonts");
const b64=f=>fs.readFileSync(f).toString("base64");
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
async function launch(){let pw;try{pw=require("playwright");return await pw.chromium.launch()}catch(e){pw=require("playwright-core");return await pw.chromium.launch({executablePath:process.env.CHROME_PATH||"/usr/bin/google-chrome",args:["--no-sandbox"]})}}
const font=(fam,w,f)=>`@font-face{font-family:${fam};font-weight:${w};src:url(data:font/woff2;base64,${b64(path.join(F,f))}) format("woff2")}`;
const img=f=>{const p=path.join(OUT,"assets","bi",f+".webp");return fs.existsSync(p)?"data:image/webp;base64,"+b64(p):""};
const day=d=>new Date(d+"T12:00:00Z").toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"UTC"});
const css=`${font("Cinzel",800,"cinzel-latin-800-normal.woff2")}${font("Inter",500,"inter-latin-500-normal.woff2")}${font("Inter",700,"inter-latin-700-normal.woff2")}
*{box-sizing:border-box;margin:0}html,body{width:1200px;height:630px;overflow:hidden;background:#0b0d14}
.c{position:relative;width:1200px;height:630px;padding:46px 64px 0;font-family:Inter,sans-serif;color:#ece6d6;
 background:radial-gradient(700px 420px at 1040px -60px,rgba(245,197,66,.22),transparent 70%),radial-gradient(900px 500px at 120px 760px,rgba(80,110,200,.16),transparent 70%),repeating-linear-gradient(45deg,rgba(255,255,255,.014) 0 2px,transparent 2px 9px),linear-gradient(180deg,#10131d,#0b0d14)}
.c::after{content:"";position:absolute;left:0;right:0;bottom:0;height:12px;background:linear-gradient(90deg,#8a6a1f,#f5c542 50%,#8a6a1f)}
.top{display:flex;align-items:center;justify-content:space-between}.wm{height:52px;display:block}
.tag{display:flex;align-items:center;gap:14px;font:700 24px Inter;color:#f5c542;letter-spacing:.06em;text-transform:uppercase}
.tag img{width:56px;height:56px;border-radius:10px;border:2px solid #6b5420;box-shadow:0 0 0 2px #000}
.t{margin-top:96px;font:800 72px/1.12 Cinzel,serif;color:#ffe7a6;text-shadow:0 3px 12px rgba(0,0,0,.6);max-width:1072px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.c.ph{background-size:cover;background-position:center}
.c.ph::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,9,14,.78) 0%,rgba(8,9,14,.35) 38%,rgba(8,9,14,.55) 62%,rgba(8,9,14,.94) 100%)}
.c.ph>*{position:relative}.c.ph .ft{position:absolute;color:#d6d0bf}
.t.s{font-size:62px}.t.xs{font-size:52px}
.ft{position:absolute;left:64px;right:64px;bottom:44px;display:flex;align-items:center;justify-content:space-between;font:500 24px Inter;color:#a59f8e}
.ft b{color:#ece6d6;font-weight:700}.cls{display:flex;gap:8px}.cls img{width:46px;height:46px;border-radius:8px;border:2px solid #3a3322}`;
const bg=n=>{const p=n&&path.join(OUT,"assets","blog-img",n+"-1200.webp");return p&&fs.existsSync(p)?"data:image/webp;base64,"+b64(p):""};
const card=(cat,catImg,title,foot,cls,ph)=>`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="c${ph?" ph":""}"${ph?` style="background-image:url(${ph})"`:""}>
<div class="top"><img class="wm" src="data:image/webp;base64,${b64(path.join(OUT,"wordmark.webp"))}"><div class="tag">${catImg?`<img src="${catImg}">`:""}${esc(cat)}</div></div>
<div class="t${title.length>70?" xs":title.length>48?" s":""}">${esc(title)}</div>
<div class="ft"><span>${foot}</span><span class="cls">${(cls||[]).slice(0,9).map(c=>img("cls-"+c)).filter(Boolean).map(s=>`<img src="${s}">`).join("")}</span></div></div></body></html>`;
(async()=>{
 const L=JSON.parse(fs.readFileSync(path.join(OUT,"blog","og.json"),"utf8"));
 fs.mkdirSync(path.join(OUT,"og"),{recursive:true});
 const jobs=[["blog",card("Blog",img("blog"),"WoW Forever Guides, Comparisons and Gold Making","<b>foreverstacks.com/blog</b> · Fact-checked against Forever's patch notes",[])]];
 for(const A of L)jobs.push(["blog-"+A.s,card(A.cn,img(A.c),A.t,`<b>WoW Forever</b> · Updated ${day(A.u)}`,A.cl,bg(A.i))]);
 try{
  const b=await launch(),p=await b.newPage({viewport:{width:1200,height:630}});
  for(const [id,html] of jobs){await p.setContent(html,{waitUntil:"load"});await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:path.join(OUT,"og",id+".jpg"),type:"jpeg",quality:86})}
  await b.close();console.log(`ogblog: ${jobs.length} share cards`);
 }catch(e){
  console.log("ogblog: drawing failed, using the site card:",e.message);
  const home=path.join(OUT,"og","home.jpg");if(fs.existsSync(home))for(const [id] of jobs)fs.copyFileSync(home,path.join(OUT,"og",id+".jpg"));
 }
 fs.rmSync(path.join(OUT,"blog","og.json"),{force:true});
})();
