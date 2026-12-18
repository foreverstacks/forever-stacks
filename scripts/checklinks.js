// Broken internal link check: node scripts/checklinks.js <public dir>
// Run last by scripts/assemble.sh. Reads every built .html page, collects same-site links (href/src starting with "/"
// or https://foreverstacks.com) and checks each one resolves to a file or a folder with index.html.
// A broken link on a blog page fails the build (articles are hand-written, so it's a typo to fix);
// broken links elsewhere are listed as warnings.
const fs=require("fs"),path=require("path");
const OUT=path.resolve(process.argv[2]||"public");
const pages=[];(function walk(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);if(e.isDirectory())walk(p);else if(e.name.endsWith(".html"))pages.push(p)}})(OUT);
const ok=new Map();
function exists(u){if(ok.has(u))return ok.get(u);let p=decodeURIComponent(u.split(/[?#]/)[0]);let r=false;
 const f=path.join(OUT,p);try{const s=fs.statSync(f);r=s.isFile()||fs.existsSync(path.join(f,"index.html"))}catch(e){r=false}
 ok.set(u,r);return r}
let bad=0,warn=0;const seen=new Set();
for(const f of pages){const html=fs.readFileSync(f,"utf8");const rel="/"+path.relative(OUT,f).replace(/index\.html$/,"");
 const blog=rel.startsWith("/blog/");
 for(const m of html.matchAll(/\s(?:href|src)="((?:https:\/\/foreverstacks\.com)?\/[^"]*)"/g)){
  let u=m[1].replace(/^https:\/\/foreverstacks\.com/,"").replace(/&amp;/g,"&");
  if(u.startsWith("//")||u==="/"||u.startsWith("/#"))continue;
  if(exists(u))continue;
  const k=rel+" -> "+u;if(seen.has(k))continue;seen.add(k);
  if(blog){bad++;console.log("BROKEN (blog) "+k)}else if(warn++<40)console.log("warning: "+k)}}
console.log(`checklinks: ${pages.length} pages, ${bad} broken blog links, ${warn} other unresolved links`);
if(bad)process.exit(1);
