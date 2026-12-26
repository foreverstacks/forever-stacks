// Phone swipe rows for the Class and Spec pickers, and the builds row on Rotations & Talents (phones and tablets, rot.css) (Dec 21, owner): on phones (CSS at the end of slimhead.css) the
// rows scroll sideways like the tab strip. Each row gets the tab strip's short gold bar, the picked class/spec is
// brought into view, and the right edge fades until the end. Views redraw their pickers often, so a MutationObserver
// sets up every new row. Plain JS properties, not data- attributes (prerendered pages copy the markup).
const PR_SEL=".pick:not(.ppick):not(.atl-pick) .chips.ctr,.pick .cgrid,#v-rot .rpkb.sw";
function pickRows(){document.querySelectorAll(PR_SEL).forEach(row=>{if(row._pr)return;row._pr=1;
 let ind=row.nextElementSibling;if(!ind||!ind.classList.contains("pind")){ind=document.createElement("div");ind.className="pind";ind.setAttribute("aria-hidden","true");ind.innerHTML="<i></i>";row.after(ind)}
 const bar=ind.firstElementChild;
 const up=()=>{const max=row.scrollWidth-row.clientWidth,on=max>4;ind.style.visibility=on?"visible":"hidden";row.classList.toggle("atE",!on||row.scrollLeft>=max-4);if(!on)return;
  const tw=ind.clientWidth,th=Math.max(16,tw*row.clientWidth/row.scrollWidth);bar.style.width=th+"px";bar.style.transform="translateX("+Math.min(tw-th,Math.max(0,row.scrollLeft/max*(tw-th)))+"px)"};
 const on=row.querySelector("[aria-pressed=true]");if(on&&row.scrollWidth>row.clientWidth+4)row.scrollLeft=Math.max(0,on.offsetLeft-row.offsetLeft-(row.clientWidth-on.offsetWidth)/2);
 row.addEventListener("scroll",up,{passive:true});up();setTimeout(up,300)})}
{let raf=0;const go=()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;pickRows()})};
 const m=document.querySelector("main");if(m&&typeof MutationObserver!=="undefined")new MutationObserver(go).observe(m,{childList:true,subtree:true});
 addEventListener("resize",()=>document.querySelectorAll(PR_SEL).forEach(r=>r.dispatchEvent(new Event("scroll"))));go()}
