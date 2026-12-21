// Title bar of the Ruleset/Region/Faction/Character panel: hides or shows the panel and, while hidden, lists the current choices.
// Open by default; the choice is remembered (fgl:setoff). body.html applies it before the first paint.
function setbarSync(){const b=document.getElementById("setBar");if(!b)return;const q=s=>b.querySelector(s),c=curChar();
 q(".sb-r").textContent=$("#selRule").selectedOptions[0].textContent;q(".sb-g").textContent=$("#selRegion").selectedOptions[0].textContent;
 const f=q(".sb-f"),h=state.fac==="horde";f.textContent=h?"Horde":"Alliance";f.dataset.f=h?"horde":"alliance";
 q("img").src=document.querySelector("header.top .femb."+(h?"horde":"ally")).src;
 q(".sb-c").textContent=c?c.name||"My character":"No character yet"}
document.getElementById("setBar").addEventListener("click",e=>{const off=document.querySelector("main .controls").classList.toggle("setoff");
 e.currentTarget.setAttribute("aria-expanded",String(!off));store.set("setoff",off)});
