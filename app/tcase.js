/* tcase.js (Dec 11, Jared): every heading in Title Case, with small words (a, an, the, and, for, in, of...) lowercase
   unless they start the heading or follow a colon or dash. Used in the browser (headings the app draws) and by
   scripts/titlecase.js at build time (static farm, zone, item and trust pages, and the prerendered app pages).
   Words that already hold a capital (WoW, BiS, PvP) or start with a digit or slash (1-300, /way) are left as they are. */
const TC_SMALL=new Set("a an the and but or nor for in on at to of by vs vs. via per as from with into".split(" "));
function tCase(s,startNew,isEnd){let start=startNew!==false;const str=String(s),lastAt=isEnd===false?-1:str.replace(/\s+$/,"").search(/[^\s]+$/);
 return str.replace(/(\s*)([^\s]+)/g,(m,sp,w,at)=>{const bare=w.replace(/^[("'“‘\[]+/,"").replace(/[)"'”’\],.!?;:]+$/,"").toLowerCase();
  let out=w;
  if(!(TC_SMALL.has(bare)&&!start&&at+sp.length!==lastAt)){out=w.replace(/(^|-)([("'“‘\[]*)([a-z])/g,(x,d,p,c)=>d+p+c.toUpperCase())}
  start=/[:–—]$/.test(w)||w==="–"||w==="—"||w==="-";
  return sp+out})}
/* Title-case the text inside a heading's HTML, leaving tags, entities and <code> alone */
function tCaseHtml(html){let first=true,inCode=0;const H=String(html);
 const lastTxt=(()=>{const m=[...H.matchAll(/>([^<]*[^\s<][^<]*)(?=<|$)|^([^<]*[^\s<][^<]*)(?=<|$)/g)];return m.length?m[m.length-1].index+(m[m.length-1][1]!=null?1:0):-1})();
 return H.replace(/(<[^>]+>)|([^<]+)/g,(m,tag,txt,at)=>{if(tag){if(/^<code\b/i.test(tag))inCode++;else if(/^<\/code/i.test(tag))inCode--;return tag}
  if(inCode||!txt.trim())return txt;
  // entities become single placeholder characters so "Onyxia&#39;s" stays one word
  const ents=[];const t=txt.replace(/&[#\w]+;/g,e=>{ents.push(e);return String.fromCharCode(0xE000+ents.length-1)});
  const o=tCase(t,first,at===lastTxt);first=/[:–—-]\s*$/.test(t.trim());
  return o.replace(/[\uE000-\uF8FF]/g,c=>ents[c.charCodeAt(0)-0xE000])})}
if(typeof module!=="undefined")module.exports={tCase,tCaseHtml};
/* In the browser: keep every heading in Title Case as the app redraws its views */
if(typeof document!=="undefined"){
 const tcRun=()=>{document.querySelectorAll("h1,h2,h3,h4,h5,h6").forEach(h=>{let first=true;
  const w=document.createTreeWalker(h,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest("code,input,textarea")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
  const ns=[];let n;while((n=w.nextNode()))if(n.nodeValue.trim())ns.push(n);
  ns.forEach((n,i)=>{const v=n.nodeValue;const t=tCase(v,first,i===ns.length-1);if(t!==v)n.nodeValue=t;first=/[:–—-]\s*$/.test(v.trim())})})};
 let tcQ=0;const tcSched=()=>{if(tcQ)return;tcQ=requestAnimationFrame(()=>{tcQ=0;tcRun()})};
 new MutationObserver(tcSched).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
 tcSched()}
