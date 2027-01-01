// mkblog.js: builds the blog (/blog/, /blog/<slug>/, /blog/category/<slug>/) from the Markdown files in content/blog/.
// Called from mkpages.js: require("./mkblog.js")({OUT,SITE,page,esc,IT,CCLS}). Styles: site/assets/blog.css, script: site/assets/blog.js.
// How to write and publish an article: content/blog/README.md.
//
// One file = one article. Only articles with `status: published` and a publish date that has arrived are built; every other
// status (draft, research, review, archived) builds nothing, so unfinished work can never be opened or indexed.
// Locally, BLOG_DRAFTS=1 also builds drafts at their address with a "Draft" banner and noindex, to proofread them; the
// deploy workflow never sets it.
// `hide_from_search: true` keeps a published article on the site for visitors but out of search engines (noindex, not in the sitemap).
// Writes: the pages, blog/posts.json (published index for the blog search and the app's "From the blog" boxes),
// sitemap-blog.xml (with each article's real last-updated date) and blog-redirects.txt (301s for changed slugs, read by mkroutes.js).
// The build stops with a clear message when an article is malformed (missing field, unknown category, class or link, duplicate slug).
const fs=require("fs"),path=require("path");
const md=require("./md.js");
const {GAME}=require("./game.js");
module.exports=function({OUT,SITE,page,esc,IT,CCLS}){
const DIR=path.join(__dirname,"..","content","blog");
const TODAY=new Date().toISOString().slice(0,10);
const DRAFTS=process.env.BLOG_DRAFTS==="1";
const CATS=JSON.parse(fs.readFileSync(path.join(DIR,"categories.json"),"utf8"));
const CAT=Object.fromEntries(CATS.map(c=>[c.slug,c]));
// Landing and category pages use the app's tab hero: centered gold title, ornament, short subtitle (app/hero.css look, copied in blog.css)
const chero=(h,sub)=>h.replace(/<div class="hero">(?:<span class="kick">[^<]*<\/span>)?<h1>([^<]*)<\/h1><\/div>/,(m,t)=>`<div class="chero"><h1>${t}</h1>${sub?`<p class="chsub">${esc(sub)}</p>`:""}</div>`);
const MINCAT=3; // a category gets its own page once it has this many articles (thinner ones are filters on /blog/ only)
const PER=60;   // articles per listing page; older ones move to /blog/page/2/ ...
const CLS=Object.fromEntries(CCLS.map(([id,name,color])=>[id,{name,color:color==="#FFFFFF"?"#f3f3f3":color}]));
const ROLES={tank:"Tank",healer:"Healer",melee:"Melee DPS",ranged:"Ranged DPS"};
const TYPES={guide:"Guide",comparison:"Comparison",ranking:"Ranking",explainer:"Explainer",checklist:"Checklist",news:"Patch analysis"};
const STATUSES=["draft","research","review","published","archived"];
// Tool cards ({{tool}}) show the icon of the tab they open
const TOOLICON=[[/^\/flips\//,"tab-flip"],[/^\/prices\/|^\/items?\//,"tab-prices"],[/^\/farm-spots\/|^\/farms?\/|^\/zone\//,"tab-atlas"],[/^\/classes\//,"tab-classes"],[/^\/bis\//,"tab-bis"],
 [/^\/consumables\//,"tab-cons"],[/^\/enchants\//,"tab-ench"],[/^\/professions\//,"professions"],[/^\/crafting-profits\//,"tab-profit"],[/^\/raids\//,"tab-raids"],[/^\/spending-guide\//,"tab-passive"],
 [/^\/market-report\//,"tab-prices"],[/^\/blog\//,"blog"],[/^\/$/,"tab-today"]];
const toolIcon=u=>{const m=TOOLICON.find(([re])=>re.test(u));return"/assets/bi/"+(m?m[1]:"blog")+".webp"};
// item name -> its price page
const ITEMURL={};if(IT&&IT.S)for(const [id,s] of Object.entries(IT.S))if(IT.names&&IT.names[id])ITEMURL[IT.names[id].toLowerCase()]="/item/"+s+"/";
// live prices for [[price:Item]]: median of the 16 Alliance and Horde houses in ip.json (mkitems.js writes it before this runs)
const IP=(()=>{try{return JSON.parse(fs.readFileSync(path.join(OUT,"ip.json"),"utf8"))}catch(e){return null}})();
const IDBYNAME={};if(IT&&IT.names)for(const [id,n] of Object.entries(IT.names))IDBYNAME[n.toLowerCase()]=id;
const money=c=>{c=Math.round(c);const g=Math.floor(c/1e4),s=Math.floor(c%1e4/100),k=c%100;return g?(g>=100?g.toLocaleString("en-US")+"g":g+"g"+(s?" "+s+"s":"")):s?s+"s"+(k&&s<10?" "+k+"c":""):k+"c"};
function priceOf(name){const id=IDBYNAME[name.toLowerCase()];if(!id||!IP||!IP.p[id])return null;
 const v=IP.houses.map((h,i)=>/blackwater/.test(h)?0:(IP.p[id][i]&&IP.p[id][i][0])||0).filter(x=>x>0).sort((a,b)=>a-b);if(!v.length)return null;
 const med=v.length%2?v[(v.length-1)/2]:(v[v.length/2-1]+v[v.length/2])/2;return{id,url:ITEMURL[name.toLowerCase()],text:money(med)}}
// item chips ([[item:X]]) show the item's icon (the same sprite as the item pages) and quality color when the site knows the item
const iconOf=n=>{const id=IDBYNAME[n.toLowerCase()];if(!id||!IT||!IT.icon)return"";const h=IT.icon(id);return/ none"/.test(h)?"":h};
const colorOf=n=>{const id=IDBYNAME[n.toLowerCase()];return id&&IT&&IT.qc?IT.qc(id):null};
const opts={classes:CLS,itemUrl:n=>ITEMURL[n.toLowerCase()]||null,price:priceOf,itemIcon:iconOf,itemColor:colorOf};
const fmt=d=>new Date(d+"T12:00:00Z").toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"UTC"});
const isDate=d=>typeof d==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(d);

/* ---------- read every article ---------- */
const files=fs.existsSync(DIR)?fs.readdirSync(DIR).filter(f=>f.endsWith(".md")&&!/^(README|_)/i.test(f)):[];
const all=[],errs=[],slugs={};
for(const f of files){let A;
 try{const {data,body}=md.front(fs.readFileSync(path.join(DIR,f),"utf8"));A=Object.assign({file:f,body},data)}catch(e){errs.push(f+": "+e.message);continue}
 const bad=m=>errs.push(f+": "+m);
 if(!STATUSES.includes(A.status))bad("status must be one of "+STATUSES.join(", "));
 if(!A.slug||!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(A.slug))bad("slug must be lowercase words joined by hyphens");
 if(A.slug&&A.slug+".md"!==f)bad("file name must be <slug>.md");
 if(slugs[A.slug])bad("duplicate slug "+A.slug);slugs[A.slug]=1;
 for(const k of ["redirect_from","tags","classes","roles","related","tools","sources"])A[k]=[].concat(A[k]==null||A[k]===""?[]:A[k]);
 all.push(A);
 if(A.status!=="published"&&!DRAFTS)continue;
 for(const k of ["id","title","description","excerpt","category","published","updated","reviewed","game_version","type"])if(A[k]==null||A[k]==="")bad("missing "+k);
 if(A.category&&!CAT[A.category])bad("unknown category "+A.category+" (see categories.json)");
 for(const k of ["published","updated","reviewed"])if(A[k]&&!isDate(A[k]))bad(k+" must be YYYY-MM-DD");
 if(A.updated&&A.published&&A.updated<A.published)bad("updated is before published");
 if(A.hide_from_search!=null&&typeof A.hide_from_search!=="boolean")bad("hide_from_search must be true or false");
 if(A.type&&!TYPES[A.type])bad("type must be one of "+Object.keys(TYPES).join(", "));
 for(const c of A.classes)if(!CLS[c])bad("unknown class "+c);
 for(const r of A.roles)if(!ROLES[r])bad("unknown role "+r);
 if(A.description&&(A.description.length<70||A.description.length>170))bad(`description is ${A.description.length} characters (keep it 70-170)`);
 if(A.seo_title&&A.seo_title.length>70)bad(`seo_title is ${A.seo_title.length} characters (keep it under 70)`);
 if(!A.sources.length)bad("an article needs at least one source");
 if(A.image){if(!/^[a-z0-9-]+$/.test(A.image))bad("image is a name like onyxias-lair (files in assets/blog-img/)");
  else for(const w of [640,1200,1920])if(!fs.existsSync(path.join(OUT,"assets","blog-img",`${A.image}-${w}.webp`)))bad(`image file assets/blog-img/${A.image}-${w}.webp is missing`);
  if(!A.image_alt)bad("image_alt is required with image");
  if(A.image_focus!=null&&!(A.image_focus>=0&&A.image_focus<=100))bad("image_focus is a number 0-100 (where the subject sits, left to right)");}
 for(const s of A.sources){const p=String(s).split("|").map(x=>x.trim());if(p.length<2||!md.safeUrl(p[1]))bad("source must be 'Title | https://... | YYYY-MM-DD (checked)': "+s)}
 try{const r=md.render(A.body,Object.assign({stack:A.phone_tables!=="scroll"},opts));A.html=r.html;A.toc=r.toc;A.links=r.links;A.words=r.words;A.usedPrice=r.usedPrice;for(const n of r.missing)console.log(`blog WARNING: ${A.slug}: no live price for "${n}" (shown as "price unavailable")`)}catch(e){bad(e.message)}}
const live=all.filter(A=>A.status==="published"&&A.published<=TODAY&&A.html!=null);
const drafts=DRAFTS?all.filter(A=>A.status!=="published"&&A.html!=null):[];
const known=new Set(live.map(A=>A.slug));
for(const A of live){for(const r of A.related)if(!known.has(r))errs.push(A.file+": related article "+r+" is not published");
 for(const l of A.links){const m=/^\/blog\/([a-z0-9-]+)\/(?:#.*)?$/.exec(l);if(m&&!["category","page"].includes(m[1])&&!known.has(m[1]))errs.push(A.file+": links to /blog/"+m[1]+"/, which is not published")}}
if(errs.length)throw new Error("blog: "+errs.length+" problem(s) in content/blog:\n  "+errs.join("\n  "));

/* ---------- shared bits ---------- */
for(const A of all){A.url="/blog/"+A.slug+"/";A.mins=Math.max(1,Math.round((A.words||0)/220));A.cat=CAT[A.category]||{name:"Guide",slug:"guide"}}
const sortNew=(a,b)=>b.published.localeCompare(a.published)||a.title.localeCompare(b.title);
live.sort(sortNew);
const ld=o=>Object.assign({"@context":"https://schema.org"},o);
const ORG={"@type":"Organization",name:"Forever Stacks",url:SITE+"/",logo:{"@type":"ImageObject",url:SITE+"/brand/fs-icon-512.png",width:512,height:512}};
const head='<link rel="stylesheet" href="/assets/blog.css"><script src="/assets/blog.js" defer></script>';
const clsIcons=A=>A.classes.slice(0,5).map(c=>`<img src="/assets/bi/cls-${c}.webp" alt="${esc(CLS[c].name)}" title="${esc(CLS[c].name)}" width="22" height="22" loading="lazy">`).join("");
// In-game art: front matter "image: <name>" -> assets/blog-img/<name>-640.webp, -1200.webp and -1920.webp (scripts/blogimg.py makes all three; 1920 keeps the picture sharp on big monitors)
const IMG=n=>`/assets/blog-img/${n}`;
const bgImg=(A,sizes,eager)=>A.image?`<img class="bl-bg" src="${IMG(A.image)}-640.webp" srcset="${IMG(A.image)}-640.webp 640w,${IMG(A.image)}-1200.webp 1200w,${IMG(A.image)}-1920.webp 1920w" sizes="${sizes}" alt="" width="640" height="360"${A.image_focus!=null?` style="object-position:${+A.image_focus}% 50%"`:""}${eager?' fetchpriority="high"':' loading="lazy"'} decoding="async">`:"";
const thumb=(A,big)=>`<div class="bl-thumb c-${esc(A.category)}${A.image?" has-img":""}" aria-hidden="true">${bgImg(A,big?"(max-width:900px) 100vw, (min-width:1921px) 40vw, 680px":"(max-width:640px) 100vw, (min-width:1921px) 22vw, 400px",big)}<img class="bl-ci" src="/assets/bi/${esc(A.category)}.webp" alt="" width="56" height="56" loading="lazy">${A.classes.length?`<span class="bl-cls">${A.classes.slice(0,5).map(c=>`<img src="/assets/bi/cls-${c}.webp" alt="" width="22" height="22" loading="lazy">`).join("")}</span>`:""}</div>`;
const dates=A=>`<time datetime="${A.published}">${fmt(A.published)}</time>${A.updated>A.published?` · <span class="bl-upd">Updated <time datetime="${A.updated}">${fmt(A.updated)}</time></span>`:""}`;
const card=(A,big)=>`<article class="bl-card${big?" big":""}" data-cat="${esc(A.category)}" data-cls="${esc(A.classes.join(" "))}" data-role="${esc(A.roles.join(" "))}" data-type="${esc(A.type)}" data-pub="${A.published}" data-upd="${A.updated}">
 <a class="bl-link" href="${A.url}">${thumb(A,big)}<div class="bl-txt"><span class="bl-cat">${esc(A.cat.name)}</span><h3>${esc(A.title)}</h3><p>${esc(A.excerpt)}</p>
 <div class="bl-meta">${dates(A)} · ${A.mins} min read</div></div></a></article>`;
const crumbsFor=(...x)=>[["Blog","/blog/"],...x];
const catCounts={};for(const A of live)catCounts[A.category]=(catCounts[A.category]||0)+1;
const catHref=c=>catCounts[c]>=MINCAT?`/blog/category/${c}/`:`/blog/?cat=${c}`;
const sitemap=[];
const written=[];
function out(rel,html){const p=path.join(OUT,rel,"index.html");fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,html);written.push(rel)}
fs.rmSync(path.join(OUT,"blog"),{recursive:true,force:true});

/* ---------- article pages ---------- */
function article(A,draft){
 const rel=A.related.map(s=>live.find(x=>x.slug===s)).filter(Boolean);
 for(const x of live){if(rel.length>=3)break;if(x!==A&&!rel.includes(x)&&x.category===A.category)rel.push(x)}
 for(const x of live){if(rel.length>=3)break;if(x!==A&&!rel.includes(x)&&x.classes.some(c=>A.classes.includes(c)))rel.push(x)}
 const toc=A.toc.filter(t=>t.lvl===2);
 const srcs=A.sources.map(s=>{const [t,u,d]=String(s).split("|").map(x=>x.trim());return`<li><a href="${esc(u)}" rel="noopener nofollow" target="_blank">${esc(t)}</a>${d?` <small>${esc(d)}</small>`:""}</li>`}).join("");
 const tools=A.tools.map(t=>{const [u,n,d]=String(t).split("|").map(x=>x.trim());if(!u||!u.startsWith("/"))throw new Error(A.file+": tools entries are '/path/ | Name | what it does'");
  return`<a class="bc-tool" href="${esc(u)}"><img src="${toolIcon(u)}" alt="" width="40" height="40" loading="lazy"><span><b>${esc(n||u)}</b>${d?`<small>${esc(d)}</small>`:""}</span><i aria-hidden="true">→</i></a>`}).join("");
 const url=SITE+A.url;
 const body=A.html.replace(/src="\/assets\/bi\/blog\.webp"( alt="" width="40" height="40" loading="lazy") data-tool="([^"]+)"/g,(m,rest,u)=>`src="${toolIcon(u)}"${rest}`);
 const chips=[...A.classes.map(c=>`<span class="bc-cls" style="--cc:${CLS[c].color}"><img src="/assets/bi/cls-${c}.webp" alt="" width="18" height="18">${esc(CLS[c].name)}</span>`),...A.roles.map(r=>`<span class="bc-role r-${r}">${ROLES[r]}</span>`)].join("");
 const html=`${draft?`<div class="bp-draft" role="status">Draft (${esc(A.status)}): not published, not in the sitemap, not indexed.</div>`:""}
${A.image?`<figure class="bp-hero">${bgImg(A,"(max-width:1000px) 100vw, (min-width:1921px) min(61vw, 1800px), 1100px",true).replace('alt=""',`alt="${esc(A.image_alt)}"`)}${A.image_credit?`<figcaption>${esc(A.image_credit)}</figcaption>`:""}</figure>`:""}
<div class="bp-meta"><span class="bp-by"><img src="/brand/fs-32.png" alt="" width="20" height="20">By <a href="/about/">Forever Stacks Editorial</a></span><span class="bp-run">Site run by <a href="/about/#saik">Saik</a></span><span>Published ${dates(A)}</span><span>${A.mins} min read</span><span class="bp-ver" title="Game version this article was checked against">WoW Forever ${esc(A.game_version)}</span></div>
<p class="bp-dek">${esc(A.excerpt)}</p>
${A.usedPrice?`<p class="bp-pnote">Gold prices in this article are live: each one is the median market price on the 16 Alliance and Horde auction houses, read from Blizzard every hour. Click a price to see your own auction house.</p>`:""}
${chips?`<div class="bp-chips">${chips}</div>`:""}
<div class="bp-grid">
 ${toc.length>=3?`<nav class="bp-toc" aria-label="On this page"><details open><summary>On this page</summary><ol>${toc.map(t=>`<li><a href="#${t.id}">${esc(t.text)}</a></li>`).join("")}</ol></details></nav><script>matchMedia("(max-width:1000px)").matches&&(document.currentScript.previousElementSibling.querySelector("details").open=false)</script>`:"<div></div>"}
 <div class="bp-body">
 ${body}
 ${tools?`<section class="bp-sec" aria-labelledby="tools-h"><h2 id="tools-h">Use It on Forever Stacks</h2><div class="bc-tools">${tools}</div></section>`:""}
 ${A.methodology?`<section class="bp-sec bp-method" aria-labelledby="method-h"><h2 id="method-h">How We Put This Together</h2><p>${esc(A.methodology)}</p></section>`:""}
 <section class="bp-sec bp-src" aria-labelledby="src-h"><h2 id="src-h">Sources</h2><p class="bp-chk">Sources last checked on <time datetime="${A.reviewed}">${fmt(A.reviewed)}</time>.</p><ol>${srcs}</ol></section>
 <div class="bp-share" data-url="${esc(url)}" data-title="${esc(A.title)}"><b>Share this guide</b><button type="button" class="bp-sb" data-share="copy">Copy link</button><a class="bp-sb" href="https://x.com/intent/post?url=${encodeURIComponent(url)}&amp;text=${encodeURIComponent(A.title)}" rel="noopener" target="_blank">Post on X</a><a class="bp-sb" href="https://www.reddit.com/submit?url=${encodeURIComponent(url)}&amp;title=${encodeURIComponent(A.title)}" rel="noopener" target="_blank">Share on Reddit</a><button type="button" class="bp-sb" data-share="native" hidden>Share…</button></div>
 <div class="bp-fix"><b>Spot something wrong or out of date?</b><span>Forever changes often. Tell us and we'll check it and fix the article.</span><a href="/contact/correction/">Report a correction</a></div>
 </div>
</div>
${rel.length?`<section class="bp-rel" aria-labelledby="rel-h"><h2 id="rel-h" class="sec">Keep Reading</h2><div class="bl-grid">${rel.map(x=>card(x)).join("")}</div></section>`:""}`;
 const schema=[ld({"@type":"BlogPosting",headline:A.title,description:A.description,url,mainEntityOfPage:{"@type":"WebPage","@id":url},datePublished:A.published+"T12:00:00Z",dateModified:A.updated+"T12:00:00Z",
  author:Object.assign({},ORG,{"@type":"Organization",name:"Forever Stacks Editorial",url:SITE+"/about/"}),publisher:ORG,image:{"@type":"ImageObject",url:`${SITE}/og/blog-${A.slug}.jpg`,width:1200,height:630},
  articleSection:A.cat.name,keywords:A.tags.join(", "),wordCount:A.words,inLanguage:"en",about:GAME,isPartOf:{"@type":"Blog","@id":SITE+"/blog/",name:"Forever Stacks Blog"}})];
 const extra=`<meta property="article:published_time" content="${A.published}T12:00:00Z"><meta property="article:modified_time" content="${A.updated}T12:00:00Z"><meta property="article:section" content="${esc(A.cat.name)}">${draft?'<meta name="robots" content="noindex,nofollow">':A.hide_from_search===true?'<meta name="robots" content="noindex,follow">':""}`;
 let h=page({rel:"blog/"+A.slug,title:A.seo_title||A.title+" – Forever Stacks",desc:A.description,h1:A.title,kick:A.cat.name,crumbs:crumbsFor(...(catCounts[A.category]>=MINCAT?[[A.cat.name,catHref(A.category)]]:[]),[A.title,A.url]),body:html,head:head+extra,og:"blog-"+A.slug,schema});
 if(A.canonical&&md.safeUrl(A.canonical))h=h.replace(/<link rel="canonical" href="[^"]*">/,`<link rel="canonical" href="${esc(A.canonical)}">`);
 h=h.replace('<main class="wrap">','<main class="wrap bp">');
 out("blog/"+A.slug,h);if(!draft&&A.hide_from_search!==true)sitemap.push([url,A.updated])}
for(const A of live)article(A,false);
for(const A of drafts)article(A,true);

/* ---------- landing page (+ /blog/page/N/) ---------- */
const filters=()=>{const used=k=>[...new Set(live.flatMap(A=>[].concat(A[k])))];
 const cats=CATS.filter(c=>catCounts[c.slug]);const cls=CCLS.filter(c=>used("classes").includes(c[0]));const roles=Object.keys(ROLES).filter(r=>used("roles").includes(r));const types=Object.keys(TYPES).filter(t=>used("type").includes(t));
 const sel=(id,label,all,opts)=>`<label class="bl-f"><span>${label}</span><select id="${id}"><option value="">${all}</option>${opts.map(([v,n])=>`<option value="${esc(v)}">${esc(n)}</option>`).join("")}</select></label>`;
 return`<form class="bl-tools" role="search" id="blTools" onsubmit="return false"><label class="bl-q"><span class="sr">Search the blog</span><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="blQ" type="search" placeholder="Search guides, classes, items…" autocomplete="off"></label>
 ${sel("blCat","Category","All categories",cats.map(c=>[c.slug,c.name]))}${sel("blCls","Class","All classes",cls.map(c=>[c[0],c[1]]))}${sel("blRole","Role","All roles",roles.map(r=>[r,ROLES[r]]))}${sel("blType","Type","All types",types.map(t=>[t,TYPES[t]]))}
 <label class="bl-f"><span>Sort</span><select id="blSort"><option value="new">Newest</option><option value="upd">Recently updated</option></select></label></form>
 <p class="bl-count" id="blCount" role="status" aria-live="polite"></p>`};
const pages=Math.max(1,Math.ceil(live.length/PER));
for(let p=1;p<=pages;p++){
 const chunk=live.slice((p-1)*PER,p*PER);const rel=p===1?"blog":"blog/page/"+p;
 const feat=live.filter(A=>A.featured!=null&&A.featured!==false).sort((a,b)=>(+a.featured||99)-(+b.featured||99)).slice(0,5);
 const ever=live.filter(A=>A.evergreen).slice(0,6);
 const cats=CATS.filter(c=>catCounts[c.slug]);
 const body=p===1?`${!live.length?`<div class="bl-empty card"><b>The first guides are being written and fact-checked.</b><span>Meanwhile, every tool on the site is live: <a href="/farm-spots/">farm spots</a>, <a href="/classes/">class gold guides</a> and <a href="/prices/">live prices</a>.</span></div>`:""}
${feat.length?`<section aria-labelledby="feat-h"><h2 class="sec" id="feat-h">Featured Guides</h2><div class="bl-feat">${feat.map((A,i)=>card(A,i===0)).join("")}</div></section>`:""}
${ever.length?`<section aria-labelledby="ever-h"><h2 class="sec" id="ever-h">Start Here</h2><ul class="bl-ever">${ever.map(A=>`<li><a href="${A.url}"><img src="/assets/bi/${esc(A.category)}.webp" alt="" width="32" height="32" loading="lazy"><span><b>${esc(A.title)}</b><small>${esc(A.cat.name)} · ${A.mins} min read</small></span></a></li>`).join("")}</ul></section>`:""}
${cats.length?`<section aria-labelledby="cat-h"><h2 class="sec" id="cat-h">Browse by Topic</h2><div class="bl-cats">${cats.map(c=>`<a class="bl-catc" href="${catHref(c.slug)}" data-filter-cat="${c.slug}"><img src="/assets/bi/${c.slug}.webp" alt="" width="36" height="36" loading="lazy"><span><b>${esc(c.name)}</b><small>${catCounts[c.slug]} ${catCounts[c.slug]===1?"article":"articles"}</small></span></a>`).join("")}</div></section>`:""}
${live.length?`<section aria-labelledby="all-h"><h2 class="sec" id="all-h">All Articles</h2>${filters()}<div class="bl-grid" id="blGrid">${chunk.map(A=>card(A)).join("")}</div><div class="bl-none card" id="blNone" hidden><b>No articles match those filters.</b><button type="button" class="bl-clear" id="blClear">Clear filters</button></div></section>`:""}`
 :`<section aria-labelledby="all-h"><h2 class="sec" id="all-h">Older Articles, Page ${p}</h2><div class="bl-grid">${chunk.map(A=>card(A)).join("")}</div></section>`;
 const nav=pages>1?`<nav class="bl-pages" aria-label="Pages">${Array.from({length:pages},(_,i)=>i+1).map(i=>i===p?`<span aria-current="page">${i}</span>`:`<a href="${i===1?"/blog/":"/blog/page/"+i+"/"}">${i}</a>`).join("")}</nav>`:"";
 const title=p===1?"WoW Forever Guides and Articles – Forever Stacks Blog":`WoW Forever Guides and Articles, Page ${p} – Forever Stacks Blog`;
 const desc="WoW Forever guides, class comparisons, profession picks and gold-making articles, checked against Forever's own patch notes and tied to live auction house prices.";
 let h=page({rel,title,desc,h1:p===1?"WoW Forever Guides and Articles":`WoW Forever Guides and Articles, Page ${p}`,kick:"Forever Stacks Blog",crumbs:p===1?[["Blog","/blog/"]]:crumbsFor(["Page "+p,"/"+rel+"/"]),
  body:body+nav,head:head+(live.length?"":'<meta name="robots" content="noindex,follow">'),og:"blog",
  schema:[ld({"@type":"Blog","@id":SITE+"/blog/",name:"Forever Stacks Blog",url:SITE+"/blog/",description:desc,publisher:ORG,about:GAME,blogPost:chunk.slice(0,30).map(A=>({"@type":"BlogPosting",headline:A.title,url:SITE+A.url,datePublished:A.published,dateModified:A.updated}))}),
   ld({"@type":"CollectionPage",name:title,url:SITE+"/"+rel+"/",description:desc,isPartOf:{"@type":"WebSite",name:"Forever Stacks",url:SITE+"/"},about:GAME})]});
 h=chero(h,p===1?"Fact-checked WoW Forever guides, class comparisons and gold-making tips, priced with live auction house data.":"");
 h=h.replace('<main class="wrap">','<main class="wrap bl">');
 out(rel,h);if(live.length)sitemap.push([SITE+"/"+rel+"/",chunk.reduce((m,A)=>A.updated>m?A.updated:m,"0")])}

/* ---------- category pages (only once a category has MINCAT articles) ---------- */
for(const c of CATS){const list=live.filter(A=>A.category===c.slug);if(list.length<MINCAT)continue;
 const feat=list.filter(A=>A.featured!=null&&A.featured!==false).slice(0,2);
 const body=`<p class="bl-lead">${esc(c.intro)}</p>
${c.start&&c.start.length?`<div class="card bl-catguide"><h2>Where to Start</h2><ul>${c.start.map(s=>{const A=list.find(x=>x.slug===s[0]);return A?`<li><a href="${A.url}">${esc(A.title)}</a>: ${esc(s[1])}</li>`:""}).join("")}</ul></div>`:""}
${feat.length?`<div class="bl-feat two">${feat.map(A=>card(A,true)).join("")}</div>`:""}
<h2 class="sec">All ${esc(c.name)} Articles <small>${list.length}</small></h2><div class="bl-grid">${list.map(A=>card(A)).join("")}</div>
<p class="bl-back"><a href="/blog/">← All articles</a></p>`;
 const title=`${c.title||c.name+" for WoW Forever"} – Forever Stacks Blog`;
 let h=page({rel:"blog/category/"+c.slug,title,desc:c.description,h1:c.title||c.name,kick:"Forever Stacks Blog",crumbs:crumbsFor([c.name,"/blog/category/"+c.slug+"/"]),body,head,og:"blog",
  schema:[ld({"@type":"CollectionPage",name:c.title||c.name,url:`${SITE}/blog/category/${c.slug}/`,description:c.description,isPartOf:{"@type":"WebSite",name:"Forever Stacks",url:SITE+"/"},about:GAME,
   mainEntity:{"@type":"ItemList",itemListElement:list.map((A,i)=>({"@type":"ListItem",position:i+1,url:SITE+A.url,name:A.title}))}})]});
 h=chero(h,c.description);
 h=h.replace('<main class="wrap">','<main class="wrap bl">');
 out("blog/category/"+c.slug,h);sitemap.push([`${SITE}/blog/category/${c.slug}/`,list.reduce((m,A)=>A.updated>m?A.updated:m,"0")])}

/* ---------- data for search, the app and the share cards ---------- */
const plain=s=>s.replace(/<[^>]+>/g," ").replace(/&amp;/g,"&").replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/\s+/g," ").trim();
fs.writeFileSync(path.join(OUT,"blog","posts.json"),JSON.stringify({v:1,posts:live.map(A=>({s:A.slug,t:A.title,e:A.excerpt,c:A.category,cn:A.cat.name,cl:A.classes,r:A.roles,ty:A.type,p:A.published,u:A.updated,m:A.mins,tg:A.tags,f:A.featured??null,x:plain(A.html).slice(0,6000)}))}));
fs.writeFileSync(path.join(OUT,"blog","og.json"),JSON.stringify(live.map(A=>({s:A.slug,t:A.title,c:A.category,cn:A.cat.name,cl:A.classes,u:A.updated,i:A.image||""}))));
/* ---------- sitemap-blog.xml: real dates, published pages only ---------- */
fs.writeFileSync(path.join(OUT,"sitemap-blog.xml"),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap.map(([u,d])=>`<url><loc>${u}</loc><lastmod>${d}</lastmod></url>`).join("\n")}\n</urlset>\n`);
/* ---------- 301s: old slugs of a renamed article, and archived articles that point somewhere else ---------- */
const R=[];const rx=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
for(const A of all){for(const old of A.redirect_from)if(/^[a-z0-9-]+$/.test(old)&&A.status==="published")R.push(`RewriteRule ^blog/${rx(old)}/?$ /blog/${A.slug}/ [L,R=301]`);
 if(A.status==="archived"&&A.redirect_to&&md.safeUrl(A.redirect_to))R.push(`RewriteRule ^blog/${rx(A.slug)}/?$ ${A.redirect_to} [L,R=301]`)}
fs.writeFileSync(path.join(OUT,"blog-redirects.txt"),R.join("\n"));
/* ---------- orphan report: published articles no other article links to (they still sit on /blog/) ---------- */
const inbound={};for(const A of live)for(const l of A.links.concat(A.related.map(s=>"/blog/"+s+"/"))){const m=/^\/blog\/([a-z0-9-]+)\//.exec(l);if(m&&m[1]!==A.slug)inbound[m[1]]=(inbound[m[1]]||0)+1}
const orphans=live.filter(A=>!inbound[A.slug]).map(A=>A.slug);
console.log(`blog: ${live.length} published (${live.filter(A=>A.hide_from_search===true).length} hidden from search), ${all.length-live.length} not published${DRAFTS?` (${drafts.length} drafts built for preview)`:""}, ${Object.keys(catCounts).filter(c=>catCounts[c]>=MINCAT).length} category pages, ${sitemap.length} sitemap entries, ${R.length} redirects${orphans.length?`, no inbound article links: ${orphans.join(", ")}`:""}`);
return{live,sitemap}};
