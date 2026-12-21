// Title bar of the Ruleset/Region/Faction/Character panel: hides or shows the panel and, while hidden, lists the current choices.
// Open by default; the choice is remembered (fgl:setoff). body.html applies it before the first paint.
function setbarSync(){const b=document.getElementById("setBar");if(!b)return;const q=s=>b.querySelector(s),c=curChar();
 q(".sb-r").textContent=$("#selRule").selectedOptions[0].textContent;q(".sb-g").textContent=$("#selRegion").selectedOptions[0].textContent;
 const f=q(".sb-f"),h=state.fac==="horde";f.textContent=h?"Horde":"Alliance";f.dataset.f=h?"horde":"alliance";
 q("img").src=document.querySelector("header.top .femb."+(h?"horde":"ally")).src;
 // the active character: class icon, name in the class color, class name
 const w=q(".sb-c"),k=c&&CLSIMG[c.cls];w.classList.toggle("none",!c);w.style.setProperty("--cc",c?ccolor(c.cls):"var(--ink)");
 w.innerHTML=c?`${k?`<img src="${k}" alt="" width="64" height="64" decoding="async">`:""}<b>${esc(c.name||"My character")}</b><i></i><span>${esc(clsObj(c.cls).name)}</span>`:"<b>No character yet</b>"}
document.getElementById("setBar").addEventListener("click",e=>{const off=document.querySelector("main .controls").classList.toggle("setoff");
 e.currentTarget.setAttribute("aria-expanded",String(!off));store.set("setoff",off)});
