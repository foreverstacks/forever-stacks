// Weekly market report pages: /market-report/<first day>/ for every data/reports/*.json (scripts/weeklyreport.js writes
// one each Monday), the /market-report/ archive, and market-report/latest.json, which the Today tab reads for its
// "Weekly market report" link. Called from mkpages.js.
const fs=require("fs"),path=require("path");
module.exports=function({D,OUT,page,write,esc,IT,FARMS,PJ,PJMAP,money}){
 const DIR=path.join(D,"..","data","reports");
 const files=fs.existsSync(DIR)?fs.readdirSync(DIR).filter(f=>/^\d{4}-\d\d-\d\d\.json$/.test(f)).sort().reverse():[];
 fs.rmSync(path.join(OUT,"market-report"),{recursive:true,force:true});
 if(!files.length){console.log("reports: none yet");return}
 const R=files.map(f=>JSON.parse(fs.readFileSync(path.join(DIR,f),"utf8")));
 const M=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],MF=["January","February","March","April","May","June","July","August","September","October","November","December"];
 const dd=s=>{const [y,m,d]=s.split("-").map(Number);return{y,m:m-1,d}};
 const range=(r,full)=>{const a=dd(r.start),b=dd(r.end),N=full?MF:M;return a.m===b.m?`${N[a.m]} ${a.d}–${b.d}`:`${N[a.m]} ${a.d} – ${N[b.m]} ${b.d}`};
 const pct=c=>(c>0?"▲ ":"▼ ")+Math.abs(c)+"%";
 const gk=c=>{const g=c/1e4;return g>=1e6?(g/1e6).toFixed(1)+"M":g>=1e3?Math.round(g/1e3)+"K":Math.round(g)+""};
 const spark=(ser,up,t0)=>{const v=ser.map((x,i)=>[i,x]).filter(x=>x[1]>0);if(v.length<2)return"";const lo=Math.min(...v.map(x=>x[1])),hi=Math.max(...v.map(x=>x[1])),r=hi-lo||1;
  return`<svg class="rsp" data-past="1" data-hs="${v.map(([i,x])=>t0+i*864e5+":"+Math.round(x)).join(",")}" viewBox="0 0 96 28" preserveAspectRatio="none" aria-hidden="true"><polyline points="${v.map(([i,x])=>`${(i/6*96).toFixed(1)},${(25-(x-lo)/r*22).toFixed(1)}`).join(" ")}" fill="none" stroke="${up?"#4ade80":"#f87171"}" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>`};
 const ilink=x=>{const inner=`${IT.icon(x.id)}<span style="color:${IT.qc(x.id)}">${esc(x.n)}</span>`;return IT.S[x.id]?`<a class="il" href="/item/${IT.S[x.id]}/">${inner}</a>`:`<span class="il">${inner}</span>`};
 const table=(L,up,t0)=>`<div class="tbl"><table class="rpt"><thead><tr><th>Item</th><th>Price now</th><th>7 days</th><th>Change</th></tr></thead><tbody>${L.map(x=>`<tr><td>${ilink(x)}</td><td class="c-p">${money(x.p)}</td><td class="c-s">${spark(x.ser,up,t0)}</td><td class="c-c ${up?"up":"dn"}">${pct(x.ch)}</td></tr>`).join("")}</tbody></table></div>`;
 // Farm spots whose loot tables drop the week's risers, ranked by what that drop is worth an hour at today's price
 function farms(r){const out=[],seen=new Set();
  const spots=FARMS.map(f=>[f,PJ[PJMAP[f.id]||f.id]]).filter(x=>x[1]);
  const cand=[];for(const x of r.risers){for(const [f,m] of spots){const its=[...m.it,...(m.s?m.s.it:[])];const hit=its.find(i=>String(i[0])===String(x.id));if(!hit)continue;
   const perHr=m.k*hit[1];if(perHr<0.5)continue;cand.push({f,x,perHr,g:perHr*x.p*0.95/1e4})}}
  cand.sort((a,b)=>b.g-a.g);for(const c of cand){if(seen.has(c.f.id)||out.length>=3)continue;seen.add(c.f.id);out.push(c)}return out}
 const CSS=`<link rel="stylesheet" href="/assets/item.css"><link rel="stylesheet" href="/assets/hchart.css"><script src="/assets/hchart.js" defer></script><style>
.rintro{border-left:3px solid var(--gold2);padding:2px 0 2px 16px;margin:0 0 20px;font-size:16.5px;line-height:1.6;color:#d8d2c0;max-width:860px}
.rpt{width:100%;border-collapse:collapse;font-size:14.5px}.rpt th{text-align:left;color:#a99f84;font-weight:600;font-size:12.5px;padding:8px 10px;border-bottom:1px solid #2a2a33;text-transform:uppercase;letter-spacing:.04em}
.rpt td{padding:9px 10px;border-bottom:1px solid #1f2029;vertical-align:middle}.rpt td:nth-child(n+2),.rpt th:nth-child(n+2){text-align:right;white-space:nowrap}
.rpt .il{color:inherit;text-decoration:none;font-weight:600}.rpt .c-c{font-weight:800}.rpt .up{color:#4ade80}.rpt .dn{color:#f87171}.rsp{width:96px;height:28px;display:inline-block;vertical-align:middle}
.rfarm p{margin:0 0 10px;line-height:1.6}.rfarm p:last-child{margin:0}.rlist{display:grid;gap:12px}.rlist a{display:flex;justify-content:space-between;gap:16px;align-items:center;padding:16px 18px;text-decoration:none;color:inherit}
.rlist a:hover{border-color:var(--gold2)}.rlist b{font-family:Cinzel,serif;color:#ffe7a6;font-size:18px}.rlist small{color:#a59f8e}.rlist .mv{color:#d8d2c0;font-size:14px;text-align:right}
@media(max-width:700px){.rpt th:nth-child(3),.rpt td:nth-child(3){display:none}.rpt{font-size:13.5px}.rpt td,.rpt th{padding:8px 6px}.rlist a{flex-direction:column;align-items:flex-start}.rlist .mv{text-align:left}}
</style>`;
 R.forEach((r,i)=>{const rel="market-report/"+r.start,rg=range(r),top=r.risers[0],low=r.fallers[0],F=farms(r);
  const intro=`Over ${range(r,true)} on Normal Alliance US, ${r.moved} items moved by 10% or more.${top?` ${esc(top.n)} led the risers, up ${top.ch}% to ${money(top.p)}.`:""}${low?` ${esc(low.n)} fell the most, down ${Math.abs(low.ch)}% to ${money(low.p)}.`:""}`;
  const facts=[["Gold traded a day","≈ "+gk(r.gold)+" gold"],["Items that moved 10%+",r.moved.toLocaleString("en-US")],["Biggest riser",top?top.n:"–"],["Biggest fall",low?low.n:"–"]];
  const still=r.fallers.slice(0,3).map(x=>esc(x.n));
  const body=`${CSS}<p class="rintro">${intro}</p>
<div class="lead"><div class="facts">${facts.map(([l,v])=>`<div><small>${l}</small><b>${esc(v)}</b></div>`).join("")}</div></div>
<div class="two"><div><h2 class="sec">Biggest risers</h2>${r.risers.length?table(r.risers.slice(0,6),true,Date.parse(r.start)):`<p class="note">No item rose 10% or more this week.</p>`}</div>
<div><h2 class="sec">Biggest fallers</h2>${r.fallers.length?table(r.fallers.slice(0,6),false,Date.parse(r.start)):`<p class="note">No item fell 10% or more this week.</p>`}</div></div>
${F.length||still.length?`<h2 class="sec">What to farm next week</h2><div class="card rfarm">${F.map(c=>`<p><a href="/farm/${c.f._s}/"><b>${esc(c.f.n)}</b></a>${c.f.n.includes(c.f.zone)?"":" in "+esc(c.f.zone)}. ${esc(c.x.n)} is up ${c.x.ch}% to ${money(c.x.p)}, and drops about ${c.perHr>=10?Math.round(c.perHr):c.perHr.toFixed(1).replace(/\.0$/,"")} an hour there.</p>`).join("")}${still.length?`<p><b>Sell rather than hold</b> ${still.length>1?still.slice(0,-1).join(", ")+" and "+still[still.length-1]:still[0]}: ${still.length>1?"they're":"it's"} still falling.</p>`:""}</div>`:""}
<p class="note">Prices are daily medians on the Normal Alliance US auction house from Blizzard's auction data. An item counts if it sells at least 40 a day and is worth at least 5 silver. Change compares the start of the week with its last days and today's price.</p>
${R[i+1]?`<p class="note"><a href="/market-report/${R[i+1].start}/">← ${range(R[i+1])} report</a>${i>0?` · <a href="/market-report/${R[i-1].start}/">${range(R[i-1])} report →</a>`:""}</p>`:i>0?`<p class="note"><a href="/market-report/${R[i-1].start}/">${range(R[i-1])} report →</a></p>`:""}`;
  write(rel,page({rel,title:`WoW Forever Market Report: ${rg}, ${dd(r.end).y} – Risers, Crashes and What to Farm`,desc:`The WoW Forever auction house week of ${range(r,true)}: ${top?top.n+" up "+top.ch+"%":""}${top&&low?", ":""}${low?low.n+" down "+Math.abs(low.ch)+"%":""}, the biggest risers and fallers, and what to farm next week.`,
   h1:`WoW Forever market report: ${rg}`,kick:"Weekly market report · Normal Alliance US",crumbs:[["Market reports","/market-report/"],[rg,"/"+rel+"/"]],body}))});
 write("market-report",page({rel:"market-report",title:"WoW Forever Weekly Market Reports – Auction House Risers and Crashes",desc:"Every week on the WoW Forever auction house: the biggest risers and fallers on Normal Alliance US and what to farm next.",h1:"Weekly market reports",kick:`${R.length} report${R.length>1?"s":""}`,crumbs:[["Market reports","/market-report/"]],
  body:`${CSS}<p class="intro">A new report every Monday for the week that just ended: the items that rose and crashed the most on the Normal Alliance US auction house, and the farm spots that drop this week's risers.</p><div class="rlist">${R.map(r=>`<a class="card" href="/market-report/${r.start}/"><span><b>${range(r,true)}, ${dd(r.end).y}</b><br><small>${r.moved} items moved 10% or more</small></span><span class="mv">${r.risers[0]?`<span class="up" style="color:#4ade80">▲ ${esc(r.risers[0].n)} ${r.risers[0].ch}%</span><br>`:""}${r.fallers[0]?`<span style="color:#f87171">▼ ${esc(r.fallers[0].n)} ${Math.abs(r.fallers[0].ch)}%</span>`:""}</span></a>`).join("")}</div>`}));
 const L=R[0];fs.writeFileSync(path.join(OUT,"market-report","latest.json"),JSON.stringify({url:"/market-report/"+L.start+"/",start:L.start,end:L.end,label:range(L),
  movers:[L.risers[0]&&[L.risers[0].n,L.risers[0].ch],L.fallers[0]&&[L.fallers[0].n,L.fallers[0].ch]].filter(Boolean)}));
 console.log("reports",R.length);
};
