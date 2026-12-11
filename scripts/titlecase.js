// Puts every heading of the built site in Title Case: node scripts/titlecase.js <public dir>
// Run by scripts/assemble.sh after the footer is added. The rule itself is app/tcase.js (shared with the app,
// which keeps headings it redraws in Title Case in the browser). Also farm names in farm cards and zone lists.
const fs=require("fs"),path=require("path");const {tCaseHtml}=require("../app/tcase.js");
const OUT=process.argv[2]||"public";let pages=0,heads=0;
(function walk(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);
 if(e.isDirectory()){walk(p);continue}if(!e.name.endsWith(".html"))continue;
 let s=fs.readFileSync(p,"utf8");const o=s;
 s=s.replace(/(<h([1-6])\b[^>]*>)([\s\S]*?)(<\/h\2>)/g,(m,a,n,inner,b)=>{heads++;return a+tCaseHtml(inner)+b});
 s=s.replace(/(<span class="fcb"><b>)([^<]*)(<\/b>)/g,(m,a,t,b)=>a+tCaseHtml(t)+b);
 s=s.replace(/(<a href="\/farm\/[^"]*\/"><b>)([^<]*)(<\/b>)/g,(m,a,t,b)=>a+tCaseHtml(t)+b);
 if(s!==o){fs.writeFileSync(p,s);pages++}}})(OUT);
console.log(`titlecase: ${heads} headings checked, ${pages} pages changed`);
