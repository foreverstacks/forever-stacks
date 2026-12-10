// Adds ?v=<content hash> to every /assets/*.js and *.css link in the built pages, so browsers load a changed
// script or stylesheet right away instead of a cached older copy (.htaccess caches CSS a day, JS an hour).
const fs=require("fs"),path=require("path"),crypto=require("crypto");
const OUT=process.argv[2];if(!OUT){console.error("usage: node scripts/assetver.js <dir>");process.exit(1)}
const H={},hash=f=>{if(!(f in H)){const p=path.join(OUT,"assets",f);H[f]=fs.existsSync(p)?crypto.createHash("md5").update(fs.readFileSync(p)).digest("hex").slice(0,8):""}return H[f]};
let n=0;(function walk(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);
 if(e.isDirectory())walk(p);else if(e.name.endsWith(".html")){const s=fs.readFileSync(p,"utf8");
  const t=s.replace(/((?:href|src)=["'])\/assets\/([\w.\-\/]+\.(?:js|css))(["'])/g,(m,a,f,b)=>{const h=hash(f);return h?`${a}/assets/${f}?v=${h}${b}`:m});
  if(t!==s){fs.writeFileSync(p,t);n++}}}})(OUT);
console.log(`assetver: versioned asset links in ${n} pages`);
