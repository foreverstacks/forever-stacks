// Sticky slot bar (Dec 21, owner picked option A): on BiS Gear and Enchants, once the page's own slot buttons
// (.bdoll) scroll away, a thin row of slot icons sticks under the header. The slot you're reading is ringed in gold;
// tap an icon to jump there. Built from the .bdoll buttons, so it follows whatever spec and phase is showing.
// Dec 21 (owner): a small slot name under each icon; where the row doesn't fit (phones, tablets), it's a swipe
// row like the tab strip: the right edge fades until the end and a short gold bar under it shows how far along you are.
(()=>{const q=(s,r=document)=>[...r.querySelectorAll(s)];
let bar=document.getElementById("jbar");if(bar)bar.remove();
bar=document.createElement("nav");bar.id="jbar";bar.hidden=true;bar.setAttribute("aria-label","Jump to a slot");document.body.appendChild(bar);
let doll=null,items=[],act=-1,raf=0,pref=null;
const hdrB=()=>{const h=document.querySelector("header.top");return h?Math.max(0,h.getBoundingClientRect().bottom):0};
const read=d=>q("button[data-jump]",d).map(b=>({id:b.dataset.jump,label:b.title||b.textContent.trim(),name:(([...b.children].filter(e=>e.tagName==="SPAN"&&!e.classList.contains("bico")).pop()||{}).textContent||"").trim(),ico:(b.querySelector("img,.bico")||{}).outerHTML||""}));
const SHORT={"Two-hander":"Two-hand"};
const ea=x=>x.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");
function render(){bar.innerHTML=`<div class="jbi">${items.map(t=>`<button type="button" data-j="${t.id}" title="${ea(t.label)}" aria-label="${ea(t.label)}">${t.ico}<span aria-hidden="true">${ea(SHORT[t.name]||t.name)}</span></button>`).join("")}</div><div class="jbind" aria-hidden="true"><i></i></div>`;act=-1;pref=null;
 const row=bar.firstElementChild,ind=bar.lastElementChild,th=ind.firstElementChild;
 const up=()=>{const max=row.scrollWidth-row.clientWidth,on=max>4;bar.classList.toggle("jbsw",on);row.classList.toggle("atE",!on||row.scrollLeft>=max-4);if(!on)return;
  const tw=ind.clientWidth,w=Math.max(16,tw*row.clientWidth/row.scrollWidth);th.style.width=w+"px";th.style.transform="translateX("+Math.min(tw-w,Math.max(0,row.scrollLeft/max*(tw-w)))+"px)"};
 row.addEventListener("scroll",up,{passive:true});bar._up=up;requestAnimationFrame(up)}
bar.addEventListener("click",e=>{const b=e.target.closest("[data-j]");if(!b)return;const x=document.getElementById(b.dataset.j);if(!x)return;
 const off=hdrB()+bar.offsetHeight+10;scrollTo({top:x.getBoundingClientRect().top+scrollY-off,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
 pref=b.dataset.j;x.classList.remove("flash");void x.offsetWidth;x.classList.add("flash")});
function tick(){raf=0;const H=hdrB(),line=H+(bar.offsetHeight||46)+40;let pick=null,pi=[];
 for(const d of q(".view .bdoll")){if(!d.offsetParent)continue;const it=read(d);const els=it.map(t=>document.getElementById(t.id)).filter(Boolean);if(!els.length)continue;
  if(d.getBoundingClientRect().bottom<H&&els[els.length-1].getBoundingClientRect().bottom>line){pick=d;pi=it}}
 if(pick!==doll){doll=pick;items=pi;if(doll)render()}
 if(q(".view .bdoll").length)document.documentElement.style.setProperty("--jbm",Math.round(H+(bar.offsetHeight||48)+12)+"px");
 const wasHid=bar.hidden;bar.hidden=!doll;if(!doll)return;bar.style.top=H+"px";if(wasHid&&bar._up)bar._up();
 // The slot you're reading: the lowest row whose top has passed the line. Side-by-side cards (desktop) share a row:
 // the first card of that row wins, unless you just tapped another card in it.
 const tops=items.map(t=>{const x=document.getElementById(t.id);return x?x.getBoundingClientRect().top:1e9});
 let row=-1e9;tops.forEach(v=>{if(v<=line&&v>row)row=v});let a=row<-1e8?0:tops.findIndex(v=>Math.abs(v-row)<6);
 const k=pref?items.findIndex(t=>t.id===pref):-1;if(k>=0&&Math.abs(tops[k]-row)<6)a=k;
 if(a!==act){act=a;q("[data-j]",bar).forEach((b,i)=>{const on=i===a;b.classList.toggle("on",on);if(on){b.setAttribute("aria-current","true");const p=b.parentElement;if(p.scrollWidth>p.clientWidth)p.scrollTo({left:b.offsetLeft-p.clientWidth/2+b.offsetWidth/2,behavior:"smooth"})}else b.removeAttribute("aria-current")})}}
const go=()=>{if(!raf)raf=requestAnimationFrame(tick)};
addEventListener("scroll",go,{passive:true});addEventListener("resize",()=>{bar._up&&bar._up();go()});addEventListener("popstate",()=>setTimeout(go,50));document.addEventListener("click",e=>{const j=e.target.closest(".bdoll [data-jump]");if(j)pref=j.dataset.jump;setTimeout(go,60)});
})();
