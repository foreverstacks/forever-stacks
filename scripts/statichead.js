// Gives the static pages (farm spots, zones, item prices, about...) the app's own header: wordmark, auction house chip,
// search and the 12 icon tabs, so the whole site looks like one thing (owner, Dec 10).
// Usage: node scripts/statichead.js <public dir>. Run by scripts/assemble.sh after app/mkroutes.js.
// It opens the built app's Farm atlas page in headless Chrome, copies its slim header (HTML, the icons as files under
// /assets/hdr/, and only the CSS rules that style the header, scoped to header.top), then swaps that header into every
// static page. If anything fails, the static pages keep their own simple header.
const fs=require("fs"),path=require("path"),http=require("http"),crypto=require("crypto");
const OUT=path.resolve(process.argv[2]||"public");
const MIME={".html":"text/html",".js":"text/javascript",".css":"text/css",".json":"application/json",".webp":"image/webp",".png":"image/png",".jpg":"image/jpeg",".svg":"image/svg+xml",".ico":"image/x-icon"};
function serve(){return new Promise(res=>{const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split("?")[0]);if(p.endsWith("/"))p+="index.html";const f=path.join(OUT,p);
 if(f.startsWith(OUT)&&fs.existsSync(f)&&fs.statSync(f).isFile()){r.writeHead(200,{"Content-Type":MIME[path.extname(f)]||"application/octet-stream"});fs.createReadStream(f).pipe(r);return}
 r.writeHead(404);r.end()});srv.listen(0,"127.0.0.1",()=>res(srv))})}
async function launch(){let pw;try{pw=require("playwright");return await pw.chromium.launch()}catch(e){pw=require("playwright-core");return await pw.chromium.launch({executablePath:process.env.CHROME_PATH||"/usr/bin/google-chrome",args:["--no-sandbox"]})}}
const TABFOR=rel=>/^(farm|farms|zone)\//.test(rel)?"atlas":/^blog\//.test(rel)?"blog":"";
(async()=>{const srv=await serve(),port=srv.address().port;const br=await launch();
 try{
 const ctx=await br.newContext({viewport:{width:1366,height:900}});await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());
 const pg=await ctx.newPage();await pg.goto(`http://127.0.0.1:${port}/farm-spots/`,{waitUntil:"networkidle"});
 await pg.waitForFunction(()=>document.getElementById("hdrHouse")&&document.querySelectorAll("#tabs img.ticon").length>=10,null,{timeout:20000});
 const got=await pg.evaluate(()=>{
  const H=document.querySelector("header.top"),out=[],vars={};
  const test=sel=>{const s=sel.replace(/::?(before|after|placeholder|selection|marker|-webkit-[a-z-]+)(\([^)]*\))?/g,"").replace(/:(hover|focus|focus-visible|focus-within|active|visited)/g,"").trim();
   try{let i=0,o=0;for(const e of document.querySelectorAll(s||"*")){if(H.contains(e))i++;else o++}return i}catch(e){return 0}};
  const scope=p=>{if(/header/.test(p))return p;const m=/^(?:(?:html|:root)\S*\s+)?(?:body\S*\s+)?/.exec(p)[0];return m+"header.top "+p.slice(m.length)};
  const walk=(rules,media)=>{for(const r of rules){
   if(r.type===1){const parts=r.selectorText.split(/,(?![^(]*\))/).map(s=>s.trim());
    for(const p of parts)if(/^(:root|html)$/.test(p))for(const n of r.style)if(n.startsWith("--"))vars[n]=r.style.getPropertyValue(n).trim();
    const keep=parts.filter(p=>!/^(:root|html|body)$/.test(p)&&!/(^|\s)(main|\.view|\.controls)\b/.test(p)&&test(p)).map(scope).map(p=>p.replace(/h1\.title/g,".title"));
    if(keep.length){const rule=keep.join(",")+"{"+r.style.cssText+"}";out.push(media?`@media ${media}{${rule}}`:rule)}}
   else if(r.type===4)walk(r.cssRules,r.media.mediaText)}};
  for(const sh of document.styleSheets){if(!sh.href||!/\/assets\/app\./.test(sh.href))continue;try{walk(sh.cssRules,null)}catch(e){}}
  const bs=getComputedStyle(document.body);
  const base=`header.top{${Object.entries(vars).map(([k,v])=>k+":"+v).join(";")};font-family:${bs.fontFamily};color:${bs.color};line-height:${bs.lineHeight};font-size:${bs.fontSize}}`;
  const c=H.cloneNode(true);
  const s=c.querySelector("#hdrSearch");if(s){s.innerHTML="";s.removeAttribute("data-fss-on");s.className=""}
  c.querySelectorAll("#tabs a").forEach(a=>a.setAttribute("aria-selected","false"));
  const pH=c.querySelector("#pageH");if(pH)pH.remove();
  // the app's logo is its own link to Today; here the whole .brand becomes the home link (links can't nest), so the logo goes back to a div
  const tl=c.querySelector(".brand .title");if(tl){const d=document.createElement("div");d.className="title";while(tl.firstChild)d.appendChild(tl.firstChild);tl.replaceWith(d)}
  const b=c.querySelector(".brand");if(b){const a=document.createElement("a");a.className=b.className;a.href="/";a.setAttribute("aria-label","Forever Stacks home");while(b.firstChild)a.appendChild(b.firstChild);b.replaceWith(a)}
  c.querySelectorAll("img").forEach(i=>{const v=i.getAttribute("src")||"";if(v&&!/^(data:|\/|https?:)/.test(v))i.setAttribute("src","/"+v);i.removeAttribute("fetchpriority")});
  // tabs here really load a new page, so Google's vignette ads may use them (the app opts its own in-page links out, app/route.js rLinks)
  c.querySelectorAll("[data-google-vignette]").forEach(a=>a.removeAttribute("data-google-vignette"));
  const hh=c.querySelector("#hdrHouse");if(hh){hh.querySelector("b").textContent="Normal · Alliance · US";hh.querySelector("small").textContent="live prices"}
  return{css:base+"\n"+out.join("\n"),html:c.outerHTML}});
 // icons and the logo become files, so each page doesn't carry them inline
 fs.mkdirSync(path.join(OUT,"assets","hdr"),{recursive:true});
 let html=got.html.replace(/src="data:image\/(webp|png|jpeg);base64,([^"]+)"/g,(m,t,b64)=>{const buf=Buffer.from(b64,"base64");const n=crypto.createHash("md5").update(buf).digest("hex").slice(0,10)+"."+(t==="jpeg"?"jpg":t);
  fs.writeFileSync(path.join(OUT,"assets","hdr",n),buf);return`src="/assets/hdr/${n}"`});
 const css=got.css+"\nheader.top a.brand{text-decoration:none;color:inherit}header.top a.brand:hover{text-decoration:none}\n";
 const ver=crypto.createHash("md5").update(css+html).digest("hex").slice(0,8);
 fs.writeFileSync(path.join(OUT,"assets","shead.css"),css);
 // the static pages' own header rules (.top ...) would fight the app header
 const pcss=path.join(OUT,"assets","page.css");fs.writeFileSync(pcss,fs.readFileSync(pcss,"utf8").replace(/\.top[^{}]*\{[^}]*\}/g,""));
 let n=0;
 (function walk(dir,rel){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const f=path.join(dir,e.name);
  if(e.isDirectory()){if(e.name!=="assets")walk(f,rel+e.name+"/");continue}
  if(e.name!=="index.html")continue;let s=fs.readFileSync(f,"utf8");
  const i=s.indexOf('<header class="top"><div class="wrap"><a class="brand" href="/">');if(i<0)continue;const j=s.indexOf("</header>",i);if(j<0)continue;
  const tab=TABFOR(rel);let h=html;if(tab)h=h.replace(new RegExp(`(data-tab="${tab}"[^>]*aria-selected=")false"`),'$1true"');
  s=s.slice(0,i)+h+s.slice(j+9);
  s=s.replace("<body>",'<body class="slim">').replace("</head>",`<link rel="stylesheet" href="/assets/shead.css?v=${ver}"><script src="/assets/shead.js" defer></script></head>`);
  fs.writeFileSync(f,s);n++}})(OUT,"");
 console.log(`statichead: app header on ${n} static pages, ${Math.round(css.length/1024)} KB of header CSS, ${fs.readdirSync(path.join(OUT,"assets","hdr")).length} icons`);
 }catch(e){console.log("statichead: skipped, static pages keep their own header:",e.message)}
 await br.close();srv.close()})();
