// Static pages: the helpers app/share.js expects from the app (esc, toast) and the To the top button.
// scripts/sitefollow.js puts this in front of app/share.js as /assets/fabs.js, all inside one function, so nothing here
// clashes with page scripts that declare their own esc (search.js, blog.js).
var esc=function(v){return String(v==null?"":v).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
var toast=function(msg){var t=document.getElementById("toast");if(!t){t=document.createElement("div");t.id="toast";t.setAttribute("role","status");t.setAttribute("aria-live","polite");document.body.appendChild(t)}t.textContent=msg;t.classList.add("show");clearTimeout(toast._t);toast._t=setTimeout(function(){t.classList.remove("show")},2200)};
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("#toTop");if(b)window.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})});
