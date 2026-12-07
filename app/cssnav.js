/* cssnav.js: lets in-app links (<a data-nav>) wear exactly the styles written for <button>.
   Tabs and class/spec/profession/raid pickers are real links (so every page links to the others for search engines),
   but the CSS was written for buttons. For every selector that names `button`, this adds a twin with
   `a:where([data-nav])` in its place: same specificity, same order, so the cascade is unchanged.
   Run by build.sh on dist/index.html. */
const fs=require("fs");const file=process.argv[2];let html=fs.readFileSync(file,"utf8");
const TOK=/(^|[\s>+~(,])button(?![\w-])/g;
function splitTop(sel){const out=[];let d=0,cur="";for(const ch of sel){if(ch==="("||ch==="[")d++;else if(ch===")"||ch==="]")d--;if(ch===","&&d===0){out.push(cur);cur=""}else cur+=ch}out.push(cur);return out}
function fixSel(sel){const parts=splitTop(sel);const add=[];for(const p of parts){TOK.lastIndex=0;if(TOK.test(p)){TOK.lastIndex=0;add.push(p.replace(TOK,"$1a:where([data-nav])"))}}return add.length?parts.concat(add).join(","):sel}
function walk(css){let out="",i=0,pre="";
 while(i<css.length){const ch=css[i];
  if(ch==="/"&&css[i+1]==="*"){const j=css.indexOf("*/",i+2);const e=j<0?css.length:j+2;pre+=css.slice(i,e);i=e;continue}
  if(ch==='"'||ch==="'"){let j=i+1;while(j<css.length&&css[j]!==ch){if(css[j]==="\\")j++;j++}pre+=css.slice(i,j+1);i=j+1;continue}
  if(ch==="{"){const p=pre.trim();
   if(p.startsWith("@")){ // at-rule with a block
    let d=1,j=i+1;for(;j<css.length&&d;j++){if(css[j]==="{")d++;else if(css[j]==="}")d--}
    const inner=css.slice(i+1,j-1);out+=pre+"{"+(/^@(media|supports|layer|container)/.test(p)?walk(inner):inner)+"}";pre="";i=j;continue}
   let j=css.indexOf("}",i);if(j<0)j=css.length;const lead=pre.match(/^\s*/)[0];out+=lead+fixSel(pre.slice(lead.length))+css.slice(i,j+1);pre="";i=j+1;continue}
  if(ch===";"&&pre.trim().startsWith("@")){out+=pre+";";pre="";i++;continue}
  pre+=ch;i++}
 return out+pre}
// what browsers give a <button> by default (the site's own button rules still win over it)
const RESET=":where(a[data-nav]){display:inline-block;box-sizing:border-box;text-decoration:none;text-align:center;color:inherit;font:400 13.3333px Arial,sans-serif;font:-webkit-small-control;letter-spacing:normal;word-spacing:normal;text-transform:none;text-indent:0;text-shadow:none;-webkit-user-drag:none}.sr{position:absolute!important;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}\n";
let first=true;
html=html.replace(/<style>([\s\S]*?)<\/style>/g,(m,css)=>{const r="<style>"+(first?RESET:"")+walk(css)+"</style>";first=false;return r});
fs.writeFileSync(file,html);
