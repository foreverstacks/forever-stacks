// md.js: the small, safe Markdown renderer for blog articles (content/blog/*.md). No dependencies.
// Raw HTML in an article is never passed through: every character of text is escaped, and only the syntax below becomes markup.
// Supported:
//   ## Heading / ### Subheading      (get ids for the table of contents; "# " is not allowed, the page title is the only H1)
//   paragraphs, **bold**, *italic*, `code`, [text](/path/ or https://...), line break with two trailing spaces
//   - bullet lists, 1. numbered lists (one level), > quotes, --- rule
//   | pipe | tables |              (3+ columns turn into cards on phones; a line "Table: caption" right above names the table)
//   > [!TIP] Title                   callouts: NOTE, TIP, WARNING, IMPORTANT, UNVERIFIED, ANSWER (quick answer box), PROS and CONS
//                                    (a PROS box directly followed by a CONS box is shown side by side)
//   [[class:hunter]]                 class chip with its icon and color;  [[class:hunter|Marksmanship Hunter]] with own label
//   [[role:tank]]                    role chip (tank, healer, melee, ranged)
//   [[item:Black Lotus]]             links to the item's price page when the site has one
//   [[price:Black Lotus]]            today's median price on the 16 faction auction houses, linked; refreshed in the browser from /ip.json
//   {{tool /farm-spots/ | Farm Spots | Find a farm for your level}}   a card that links to a Forever Stacks tool
//   {{tier S | Frost Mage, Fire Mage | Why they sit here}}           one row of a tier list
// Usage: const md=require("./md.js"); const {html,toc,text}=md.render(src,{itemUrl:name=>url|null, classes:{id:{name,color}}})
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const slug=s=>String(s).toLowerCase().replace(/<[^>]*>/g,"").replace(/&[a-z#0-9]+;/g,"").replace(/'/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const CALLOUT={NOTE:"Note",TIP:"Tip",WARNING:"Watch out",IMPORTANT:"Important",UNVERIFIED:"Not confirmed yet",ANSWER:"Quick answer",PROS:"Pros",CONS:"Cons"};
const ROLES={tank:"Tank",healer:"Healer",melee:"Melee DPS",ranged:"Ranged DPS"};

// split on | but not inside [[...]] (class chips take a label: [[class:mage|Frost Mage]])
function splitPipes(t){const out=[];let cur="",d=0;for(let i=0;i<t.length;i++){const c=t[i];if(c==="["&&t[i+1]==="["){d++;cur+="[[";i++;continue}if(c==="]"&&t[i+1]==="]"&&d){d--;cur+="]]";i++;continue}if(c==="|"&&!d){out.push(cur);cur=""}else cur+=c}out.push(cur);return out}
function safeUrl(u){u=String(u||"").trim();if(/^\/(?!\/)/.test(u)||/^#[a-z0-9-]+$/i.test(u))return u;if(/^https:\/\/[^\s"'<>]+$/i.test(u))return u;return null}

function inline(s,o,links){
 // protect code spans first
 const codes=[];s=s.replace(/`([^`]+)`/g,(m,c)=>{codes.push(c);return"\u0000"+(codes.length-1)+"\u0000"});
 let out=esc(s);
 out=out.replace(/\[\[price:([^\]|]+)\]\]/g,(m,v)=>{const name=v.trim().replace(/&#39;/g,"'").replace(/&amp;/g,"&");const P=o.price&&o.price(name);if(!P){(o.missing=o.missing||[]).push(name);return`<span class="bc-price bc-nop" title="No live price for this item right now">${esc(name)}: price unavailable</span>`}
  o.usedPrice=true;return`<a class="bc-price" href="${P.url}" data-ipid="${P.id}" title="Median market price on the 16 Alliance and Horde auction houses">${P.text}</a>`});
 out=out.replace(/\[\[(class|role|item):([^\]|]+)(?:\|([^\]]+))?\]\]/g,(m,k,v,label)=>{v=v.trim();
  if(k==="class"){const C=(o.classes||{})[v.toLowerCase()];if(!C)throw new Error("unknown class "+v);return`<span class="bc-cls" style="--cc:${C.color}"><img src="/assets/bi/cls-${v.toLowerCase()}.webp" alt="" width="18" height="18" loading="lazy">${label||esc(C.name)}</span>`}
  if(k==="role"){const r=ROLES[v.toLowerCase()];if(!r)throw new Error("unknown role "+v);return`<span class="bc-role r-${v.toLowerCase()}">${label||r}</span>`}
  const name=v.replace(/&#39;/g,"'").replace(/&amp;/g,"&");const u=o.itemUrl&&o.itemUrl(name);
  const ic=(o.itemIcon&&o.itemIcon(name))||"",qc=o.itemColor&&o.itemColor(name),st=qc?` style="--qc:${esc(qc)}"`:"",lb=`${ic}<span>${label||v}</span>`;
  return u?`<a class="bc-item${ic?" bc-ii":""}" href="${u}"${st}>${lb}</a>`:`<b class="bc-item${ic?" bc-ii":""}"${st}>${lb}</b>`});
 out=out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,(m,t,u)=>{const raw=u.replace(/&amp;/g,"&");const ok=safeUrl(raw);if(!ok)throw new Error("link not allowed: "+raw);
  links.push(ok);const ext=/^https:/.test(ok);return`<a href="${esc(ok)}"${ext?' rel="noopener" target="_blank"':""}>${t}</a>`});
 out=out.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\w)/g,"$1<em>$2</em>");
 out=out.replace(/ {2}$/,"<br>");
 return out.replace(/\u0000(\d+)\u0000/g,(m,i)=>`<code>${esc(codes[+i])}</code>`)}

function tierLine(L){const m=/^\{\{tier +(.*)\}\}\s*$/.exec(L);if(!m)return null;const p=splitPipes(m[1]).map(x=>x.trim());if(p.length<2||!/^([A-Z][+-]?|[0-9]+)$/.test(p[0]))return null;return[null,p[0],p[1],p.slice(2).join(" | ")]}
function render(src,o={}){
 const lines=String(src).replace(/\r/g,"").split("\n");const out=[],toc=[],links=[],ids={};let i=0,words=0;
 const para=[];const flush=()=>{if(para.length){const t=para.join(" ").trim();if(t){out.push(`<p>${inline(t,o,links)}</p>`);words+=t.split(/\s+/).length}para.length=0}};
 const uid=t=>{let s=slug(t)||"section";if(ids[s]){let n=2;while(ids[s+"-"+n])n++;s+="-"+n}ids[s]=1;return s};
 while(i<lines.length){const L=lines[i];
  if(/^\s*$/.test(L)){flush();i++;continue}
  if(/^# /.test(L))throw new Error('"# " heading in an article body: the title is the only H1, use "## "');
  let m;
  if((m=/^(#{2,3}) +(.+?)\s*(?:\{#([a-z0-9-]+)\})?$/.exec(L))){flush();const lvl=m[1].length,txt=m[2];const id=m[3]&&!ids[m[3]]?(ids[m[3]]=1,m[3]):uid(txt);const h=inline(txt,o,links);
   toc.push({lvl,id,text:h.replace(/<[^>]+>/g,"").replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&")});out.push(`<h${lvl} id="${id}">${h}<a class="bc-anchor" href="#${id}" aria-label="Link to this section">#</a></h${lvl}>`);words+=txt.split(/\s+/).length;i++;continue}
  if(/^---\s*$/.test(L)){flush();out.push("<hr>");i++;continue}
  if((m=/^\{\{tool +([^|}]+)\|([^|}]+)\|([^}]+)\}\}\s*$/.exec(L))){flush();const u=safeUrl(m[1]);if(!u||!u.startsWith("/"))throw new Error("tool link must be a site path: "+m[1]);links.push(u);
   const cards=[`<a class="bc-tool" href="${esc(u)}"><img src="/assets/bi/blog.webp" alt="" width="40" height="40" loading="lazy" data-tool="${esc(u)}"><span><b>${inline(m[2].trim(),o,links)}</b><small>${inline(m[3].trim(),o,links)}</small></span><i aria-hidden="true">→</i></a>`];
   i++;while(i<lines.length&&(m=/^\{\{tool +([^|}]+)\|([^|}]+)\|([^}]+)\}\}\s*$/.exec(lines[i]))){const u2=safeUrl(m[1]);if(!u2||!u2.startsWith("/"))throw new Error("tool link must be a site path: "+m[1]);links.push(u2);
    cards.push(`<a class="bc-tool" href="${esc(u2)}"><img src="/assets/bi/blog.webp" alt="" width="40" height="40" loading="lazy" data-tool="${esc(u2)}"><span><b>${inline(m[2].trim(),o,links)}</b><small>${inline(m[3].trim(),o,links)}</small></span><i aria-hidden="true">→</i></a>`);i++}
   out.push(`<div class="bc-tools">${cards.join("")}</div>`);continue}
  if(/^\{\{tier /.test(L)){flush();const rows=[];
   while(i<lines.length&&(m=tierLine(lines[i]))){rows.push(`<div class="bc-tier t-${slug(m[1])}"><b>${esc(m[1])}</b><div><span class="bc-tn">${inline(m[2].trim(),o,links)}</span>${m[3].trim()?`<small>${inline(m[3].trim(),o,links)}</small>`:""}</div></div>`);words+=m[3].split(/\s+/).length;i++}
   if(!rows.length)throw new Error("bad tier line: "+L);out.push(`<div class="bc-tiers">${rows.join("")}</div>`);continue}
  if(/^> ?\[!([A-Z]+)\]/.test(L)){flush();m=/^> ?\[!([A-Z]+)\] *(.*)$/.exec(L);const k=m[1];if(!CALLOUT[k])throw new Error("unknown callout "+k);const title=m[2]||CALLOUT[k];i++;const body=[];
   while(i<lines.length&&/^>/.test(lines[i])){body.push(lines[i].replace(/^> ?/,""));i++}
   const inner=render(body.join("\n"),o);links.push(...inner.links);words+=inner.words;
   const box=`<aside class="bc-call c-${k.toLowerCase()}" role="note"><b class="bc-ct">${inline(title,o,links)}</b>${inner.html}</aside>`;
   // a PROS box followed by a CONS box sits side by side (stacked on phones)
   if(k==="CONS"&&/^<aside class="bc-call c-pros"/.test(out[out.length-1]||""))out[out.length-1]=`<div class="bc-pc">${out[out.length-1]}${box}</div>`;else out.push(box);continue}
  if(/^>/.test(L)){flush();const body=[];while(i<lines.length&&/^>/.test(lines[i])){body.push(lines[i].replace(/^> ?/,""));i++}const inner=render(body.join("\n"),o);links.push(...inner.links);words+=inner.words;out.push(`<blockquote>${inner.html}</blockquote>`);continue}
  if(/^\s*([-*]|\d+\.) +/.test(L)){flush();const ordered=/^\s*\d+\./.test(L);const items=[];
   while(i<lines.length&&(/^\s*([-*]|\d+\.) +/.test(lines[i])||(/^ {2,}\S/.test(lines[i])&&items.length))){
    if(/^\s*([-*]|\d+\.) +/.test(lines[i]))items.push(lines[i].replace(/^\s*([-*]|\d+\.) +/,""));else items[items.length-1]+=" "+lines[i].trim();i++}
   items.forEach(t=>words+=t.split(/\s+/).length);
   out.push(`<${ordered?"ol":"ul"}>${items.map(t=>`<li>${inline(t,o,links)}</li>`).join("")}</${ordered?"ol":"ul"}>`);continue}
  if((m=/^Table: *(.+)$/.exec(L))&&/^\|/.test(lines[i+1]||"")){flush();i++;out.push(table(m[1]));continue}
  if(/^\|/.test(L)){flush();out.push(table(null));continue}
  para.push(L);i++}
 function table(cap){const rows=[];while(i<lines.length&&/^\|/.test(lines[i])){rows.push(splitPipes(lines[i].trim().replace(/^\||\|$/g,"")).map(c=>c.trim()));i++}
  if(rows.length<2||!rows[1].every(c=>/^:?-{2,}:?$/.test(c)))throw new Error("table needs a header and a --- line: "+rows[0].join("|"));
  const al=rows[1].map(c=>/^:-+:$/.test(c)?"c":/-:$/.test(c)?"r":"");const hd=rows[0],bd=rows.slice(2);
  bd.forEach(r=>r.forEach(c=>words+=c.split(/\s+/).length));
  // phone cards (off with front matter phone_tables: scroll): each cell carries its column name, long cells take the full width, empty ones hide
  const stack=o.stack&&hd.length>2,plain=c=>c.replace(/\[\[([a-z]+):([^\]|]*)(?:\|([^\]]*))?\]\]/g,(m,k,n,l)=>l||(k==="class"?n.charAt(0).toUpperCase()+n.slice(1):n)).replace(/\]\([^)]*\)|[\[*]/g,"");
  const cls=(c,j,th)=>[al[j]&&"a-"+al[j],stack&&!th&&j&&(plain(c).length>22?"w":!c&&"e")].filter(Boolean).join(" ");
  const cell=(t,c,j,th)=>`<${th?'th scope="col"':j===0?'th scope="row"':"td"}${cls(c,j,th)?` class="${cls(c,j,th)}"`:""}${stack&&!th&&j?` data-l="${esc(plain(hd[j]))}"`:""}>${inline(c,o,links)}</${th?"th":j===0?"th":"td"}>`;
  return`<div class="bc-tbl${stack?" bc-stack":""}" tabindex="0" role="region" aria-label="${esc(cap||hd.join(", "))}"><table>${cap?`<caption>${inline(cap,o,links)}</caption>`:""}<thead><tr>${hd.map((c,j)=>cell("",c,j,true)).join("")}</tr></thead><tbody>${bd.map(r=>`<tr>${r.map((c,j)=>cell("",c,j,false)).join("")}</tr>`).join("")}</tbody></table></div>`}
 flush();
 return{html:out.join("\n"),toc,links,words,usedPrice:!!o.usedPrice,missing:o.missing||[]}}

// Front matter: the block between the first two "---" lines. A small YAML subset:
//   key: value | key: [a, b] | key: (then "  - item" lines) | key: > (then indented lines folded into one paragraph)
function front(src){const m=/^---\n([\s\S]*?)\n---\n?/.exec(String(src).replace(/\r/g,""));if(!m)throw new Error("missing front matter (--- block at the top)");
 const o={},L=m[1].split("\n");let k=null;
 const val=v=>{v=v.trim();if(/^\[.*\]$/.test(v))return v.slice(1,-1).split(",").map(x=>unq(x.trim())).filter(Boolean);if(v==="true")return true;if(v==="false")return false;if(/^-?\d+(\.\d+)?$/.test(v))return +v;return unq(v)};
 const unq=v=>/^".*"$|^'.*'$/.test(v)?v.slice(1,-1):v;
 for(const line of L){if(/^\s*(#.*)?$/.test(line))continue;let mm;
  if((mm=/^([a-z_]+):\s*(.*)$/.exec(line))){k=mm[1];const v=mm[2];o[k]=v===""?[]:v===">"?"":val(v);continue}
  if((mm=/^\s+-\s+(.*)$/.exec(line))&&k&&Array.isArray(o[k])){o[k].push(val(mm[1]));continue}
  if(/^\s+\S/.test(line)&&k&&typeof o[k]==="string"){o[k]=(o[k]?o[k]+" ":"")+line.trim();continue}
  throw new Error("front matter line not understood: "+line)}
 return{data:o,body:String(src).replace(/\r/g,"").slice(m[0].length)}}

module.exports={render,front,esc,slug,safeUrl};
