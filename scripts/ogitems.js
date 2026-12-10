// Share preview cards for item pages: node scripts/ogitems.js <public dir>
// Run by scripts/assemble.sh after scripts/searchindex.js. For each item page it draws a 1200x630 card (icon, name,
// today's Normal Alliance US price, sold a day, listed, the week's change and a 7-day line) into <dir>/og/item-<slug>.jpg,
// which Discord, Reddit and X show when someone pastes the link. If drawing fails, every card falls back to the site card.
const fs=require("fs"),path=require("path");
const OUT=path.resolve(process.argv[2]||"public"),F=path.join(__dirname,"og-fonts");
const b64=f=>fs.readFileSync(f).toString("base64");
async function launch(){let pw;try{pw=require("playwright");return await pw.chromium.launch()}catch(e){pw=require("playwright-core");return await pw.chromium.launch({executablePath:process.env.CHROME_PATH||"/usr/bin/google-chrome",args:["--no-sandbox"]})}}
const money=c=>{c=Math.round(c||0);if(c<=0)return"–";const g=Math.floor(c/1e4),s=Math.floor(c%1e4/100),k=c%100;return g?`${g.toLocaleString("en-US")}g${g<100&&s?" "+s+"s":""}`:s?`${s}s${k?" "+k+"c":""}`:`${k}c`};
const num=n=>Math.round(n).toLocaleString("en-US");
const QC=["#9d9d9d","#ffffff","#1eff00","#0070dd","#a335ee","#ff8000"],QN=["Poor","Common","Uncommon","Rare","Epic","Legendary"];
const font=(fam,w,f)=>`@font-face{font-family:${fam};font-weight:${w};src:url(data:font/woff2;base64,${b64(path.join(F,f))}) format("woff2")}`;
const TPL=`<!doctype html><html><head><meta charset="utf-8"><style>
${font("Cinzel",800,"cinzel-latin-800-normal.woff2")}${font("Inter",500,"inter-latin-500-normal.woff2")}${font("Inter",700,"inter-latin-700-normal.woff2")}${font("Inter",800,"inter-latin-800-normal.woff2")}
*{box-sizing:border-box;margin:0}html,body{width:1200px;height:630px;overflow:hidden;background:#0b0d14}
.c{position:relative;width:1200px;height:630px;padding:46px 64px 0;font-family:Inter,sans-serif;color:#ece6d6;
 background:radial-gradient(700px 420px at 1040px -60px,rgba(245,197,66,.22),transparent 70%),radial-gradient(900px 500px at 120px 760px,rgba(80,110,200,.16),transparent 70%),repeating-linear-gradient(45deg,rgba(255,255,255,.014) 0 2px,transparent 2px 9px),linear-gradient(180deg,#10131d,#0b0d14)}
.c::after{content:"";position:absolute;left:0;right:0;bottom:0;height:12px;background:linear-gradient(90deg,#8a6a1f,#f5c542 50%,#8a6a1f)}
.wm{height:52px;display:block}
.hd{display:flex;align-items:center;gap:28px;margin-top:38px}
.ic{width:112px;height:112px;flex:none;border-radius:16px;border:3px solid #6b5420;box-shadow:0 0 0 2px #000,0 6px 30px rgba(245,197,66,.25);background-repeat:no-repeat}
.nm{font:800 64px/1.05 Cinzel,serif;color:#ffe7a6;text-shadow:0 3px 12px rgba(0,0,0,.6);max-width:950px;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.nm.s{font-size:50px}.nm.xs{font-size:40px}
.sub{margin-top:8px;font:600 22px Inter;color:#a59f8e}.sub b{font-weight:700}
.row{display:flex;align-items:flex-end;justify-content:space-between;margin-top:34px}
.pr{font:800 112px/1 Inter;color:#fff;letter-spacing:-2px;white-space:nowrap}
.ph{font:600 24px Inter;color:#c9bf9f;margin-top:10px}
.st{display:grid;grid-template-columns:auto auto;gap:10px 22px;font:500 24px Inter;color:#a59f8e;text-align:right;margin-bottom:8px}
.st b{color:#ffe7a6;font-weight:800;text-align:left}.up{color:#4ade80!important}.dn{color:#f87171!important}
svg{position:absolute;left:64px;right:64px;bottom:34px;width:1072px;height:84px}
</style></head><body><div class="c"><img class="wm" src="data:image/webp;base64,${b64(path.join(OUT,"wordmark.webp"))}">
<div class="hd"><div class="ic" id="ic"></div><div><div class="nm" id="nm"></div><div class="sub" id="sub"></div></div></div>
<div class="row"><div><div class="pr" id="pr"></div><div class="ph" id="ph"></div></div><div class="st" id="st"></div></div><svg id="ln" viewBox="0 0 1072 84" preserveAspectRatio="none"></svg></div>
<script>const SPR={f:"data:image/webp;base64,${b64(path.join(OUT,"fsprite.webp"))}",p:"data:image/webp;base64,${b64(path.join(OUT,"pa-icons.webp"))}"};</script></body></html>`;
(async()=>{
 const S=JSON.parse(fs.readFileSync(path.join(OUT,"search.json"),"utf8")).it,ip=JSON.parse(fs.readFileSync(path.join(OUT,"ip.json"),"utf8"));
 const hx=ip.houses.indexOf("normal-alliance-us"),day=new Date(ip.made*1e3).toLocaleDateString("en-US",{month:"short",day:"numeric",timeZone:"UTC"});
 fs.mkdirSync(path.join(OUT,"og"),{recursive:true});
 // A card is only redrawn when what it shows has moved (price to 2 significant figures, sales, the week's change in 5% steps);
 // otherwise the live site's copy is reused (PREV_OG, unpacked from the live branch by deploy.yml), so a deploy doesn't
 // re-commit 500 images to the live branch.
 const PREV=process.env.PREV_OG||"";let prevKeys={};try{prevKeys=JSON.parse(fs.readFileSync(path.join(PREV,"items.json"),"utf8"))}catch(e){}
 const sig=v=>{if(!(v>0))return 0;const e=Math.pow(10,Math.max(0,Math.floor(Math.log10(v))-1));return Math.round(v/e)*e};const keys={};let reused=0;
 let n=0;const br=await launch();
 try{const pg=await br.newPage({viewport:{width:1200,height:630}});await pg.setContent(TPL,{waitUntil:"load"});await pg.evaluate(()=>document.fonts.ready);
  for(const [id,name,slug,q,ic] of S){const p=ip.p[id]&&ip.p[id][hx],d=((ip.d[id]&&ip.d[id][hx])||[]).filter(x=>x>0);
   const wk=d.length>=2?Math.round((d[d.length-1]-d[0])/d[0]*100):null;
   const key=[name,ic,q,p?sig(p[0]):0,p?sig(p[2]):0,p?sig(p[3]):0,wk==null?"x":Math.round(wk/5),d.length].join("|");keys[slug]=key;
   const out=path.join(OUT,"og","item-"+slug+".jpg"),old=PREV&&path.join(PREV,"item-"+slug+".jpg");
   if(old&&prevKeys[slug]===key&&fs.existsSync(old)){fs.copyFileSync(old,out);reused++;continue}
   await pg.evaluate(o=>{const $=i=>document.getElementById(i);
    const e=$("ic");if(o.ic){const pa=o.ic[0]==="p",k=+o.ic.slice(1),cols=pa?32:24,w=pa?1152:864,sc=112/36;e.style.backgroundImage=`url(${SPR[pa?"p":"f"]})`;e.style.backgroundSize=`${w*sc}px auto`;e.style.backgroundPosition=`${-(k%cols)*112}px ${-Math.floor(k/cols)*112}px`}else{e.style.background="#1c2335"}
    $("nm").textContent=o.name;$("nm").className="nm"+(o.name.length>34?" xs":o.name.length>22?" s":"");
    $("sub").innerHTML=`<b style="color:${o.qc}">${o.qn}</b> · Live auction house price · WoW Forever`;
    $("pr").textContent=o.price;$("ph").textContent="Normal Alliance US";
    $("st").innerHTML=(o.sold?`<span>Sold a day</span><b>${o.sold}</b>`:"")+(o.listed?`<span>Listed now</span><b>${o.listed}</b>`:"")+(o.wk!=null?(o.wk===0?`<span>This week</span><b>steady</b>`:`<span>This week</span><b class="${o.wk>0?"up":"dn"}">${o.wk>0?"▲":"▼"} ${Math.abs(o.wk)}%</b>`):"");
    const d=o.d,ln=$("ln");if(d.length>=2){const lo=Math.min(...d),hi=Math.max(...d),r=hi-lo||1;const pts=d.map((v,i)=>[i/(d.length-1)*1072,78-(v-lo)/r*70]);
     ln.innerHTML=`<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(245,197,66,.28)"/><stop offset="1" stop-color="rgba(245,197,66,0)"/></linearGradient></defs><path d="M${pts.map(p=>p.join(",")).join("L")}L1072,84L0,84Z" fill="url(#g)"/><polyline points="${pts.map(p=>p.join(",")).join(" ")}" fill="none" stroke="#f5c542" stroke-width="4" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>`}else ln.innerHTML=""},
    {ic,name,qc:QC[q]||"#fff",qn:QN[q]||"Common",price:p&&p[0]?money(p[0]):"Not listed",day,sold:p&&p[2]?num(p[2]):"",listed:p&&p[3]?num(p[3]):"",wk,d});
   await pg.screenshot({path:out,type:"jpeg",quality:80});n++}
  fs.writeFileSync(path.join(OUT,"og","items.json"),JSON.stringify(keys));console.log(`ogitems: ${n} share cards drawn, ${reused} unchanged kept`);
 }catch(e){console.log("ogitems: failed, item pages use the site card:",e.message);const home=path.join(OUT,"og","home.jpg");if(fs.existsSync(home))for(const it of S){const f=path.join(OUT,"og","item-"+it[2]+".jpg");if(!fs.existsSync(f))fs.copyFileSync(home,f)}}
 await br.close()})();
