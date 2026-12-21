/* ---------- Spending guide tab (was Passive & rules; Dec 6-7 redesign) ----------
   Cooldown timers: in-game tooltips (Forever 1.60.1). Raid facts: Blizzard raid overview via Icy Veins (Dec 2026).
   Prices: live per auction house (fcons / fany / cprice). */
const PCD=[
 {n:"Transmute: Arcanite",prof:"Alchemy 275",h:47,item:"Arcanite Bar",id:12360,inp:[[12359,1,"Thorium Bar"],[12363,1,"Arcane Crystal"]]},
 {n:"Transmute: Legionite",prof:"Alchemy 275",h:47,item:"Legionite Bar",id:251290,inp:[[251291,1,"Heavy Thorium Bar"],[248819,1,"Fel Crystal"]],fv:1,use:"Used by new level 60 Blacksmithing and Engineering recipes."},
 {n:"Mooncloth",prof:"Tailoring 230",h:95,item:"Mooncloth",id:14342,inp:[[14256,2,"Felcloth"]],use:"Craft it at a moonwell."},
 {n:"Refined Deeprock Salt",prof:"Leatherworking 250",h:71,item:"Refined Deeprock Salt",id:15409,inp:[],use:"Needs a Salt Shaker. Deeprock Salt drops from mobs and isn't counted."},
 {n:"Transmute: Undeath to Water",prof:"Alchemy 275",h:23,item:"Essence of Water",id:7080,inp:[[12808,1,"Essence of Undeath"]]}
];
const PRAIDS=[["bd","Barrow Deeps",10,8,5,1,2],["hs","Hyjal Summit",20,13,7,1,2],["ony","Onyxia's Lair",40,1,2,0,1]]; // key,name,size,bosses,30-min buff windows,Hyjal zone,flasks
const PONCE=[
 {lv:"Riding",ic:"grind",items:[
  ["Apprentice Riding · level 40","100g","90g at Honored with your race's faction. Your first mount is free from a quest at your race's mount vendor."],
  ["Journeyman Riding · level 60","1,000g","900g at Honored. Your first epic mount is free from the follow-up quest, so don't buy one."],
  ["Paladins and Warlocks","free","Class quests give the mount at 40 and 60, and since Nov 25 the level 60 quest also teaches Journeyman Riding."]]},
 {lv:"Extra mounts",ic:"coins",items:[
  ["Another racial mount","20g","From any racial mount vendor, such as Katie Hunter's horses or Zjolnir's raptors. Racial vendor mounts bind on pickup since Nov 10."],
  ["Another epic racial mount","200g","Swift versions from the same vendors, including the Skyborne Swift Galestriders from Genn Fairweather on Zephras Isle."],
  ["Frostwolf Howler · Stormpike Battle Charger","800g","Reputation mounts from the Alterac Valley quartermasters, Grunnda Wolfheart (Horde) and Gaelden Hammersmith (Alliance)."],
  ["Winterspring Frostsaber","1,125g","Sold by Rivern Frostwind in Winterspring once your Wintersaber Trainers reputation allows it."],
  ["Pack Kodo","6,000 Merchant's Favor","Costs no gold: Okamache in Redridge and the Barrens sells it for the favor you earn from Waylaid Crates."],
  ["Rivendare's Deathcharger","drop","Rare drop from Baron Rivendare in Stratholme. Its only cost is your runs."]]},
 {lv:"Your character",ic:"scroll",items:[
  ["Class training 1 to 60","about 206g","The same for every class, spread over the levels. Honored with the trainer's faction cuts it."],
  ["Dual spec · level 40","about 50g","Players report 50g. Worth it before raids so you can keep a farming spec."],
  ["Talent resets","1g, then 5g","The price climbs with each reset and drops again over time."],
  ["Bank bag slots","786g for all 8","The first six cost 186g together; the last two are 200g and 400g."]]}
];
const PRULES=[
 ["dungeon","Dungeon cap","You can enter 5 instances an hour since Nov 20 (it was 10). The 6th locks you out until your oldest entry is an hour old."],
 ["group","Resetting","An instance resets only from outside, so you need a party leader who isn't inside: a friend, an alt or a second account."],
 ["scroll","Raid reset","All raids reset weekly. Americas: Tuesday 7:00 AM Pacific. Europe: Wednesday 4:00 AM GMT."],
 ["coins","Auction house cut","5% at the Alliance and Horde auction houses, 15% at the Blackwater auction houses in Gadgetzan, Booty Bay and Everlook."],
 ["coin","Deposit","1 copper since Nov 17. Refunded on a sale, lost on expiry or cancel."],
 ["scroll2","Quest gold","Most quests of level 48 and up pay extra gold since the Nov 10 hotfix."],
 ["grind","Maraudon logout","Log out on dry ground. Players who logged out in the water woke up in a capital city."],
 ["down","Blackmaw Hold","Loot abuse was fixed Nov 16-17. Blizzard removed the gold and suspended abusers."],
 ["deal","No shortcuts","No WoW Token and no boosts in Forever. Every gold piece is earned in game."]
];
function pv_p(id){const f=fany(id);return f&&f.p?f.p:null}
function pv_dur(n){const e=(CI[n]||{}).e||"";if(/2 hours/.test(e))return 120;if(/1 hour|, 1 h\b/.test(e))return 60;const m=e.match(/(\d+) min/);return m?+m[1]:0}
// Per raid quantity by raid style. st 0 Relaxed: buffs on hard bosses only. 1 Standard: buffs for about every other boss, flasks per Jared (2 a Hyjal raid).
// 2 Progression: 30/60 min buffs up all raid, food and potions every boss.
const PSTYLE=[["Relaxed","New to raiding or a farmed raid","Food, an elixir and an oil for the hard bosses, a few potions. No flask."],["Standard","What most raiders bring","Buffs for about every other boss, potions as needed, flasks in the two Hyjal raids."],["Progression","Learning new bosses","Every buff up all raid, food and a potion on every boss."]];
function pv_qty(n,R,st){const k=(CI[n]||{}).k||"",b=R[3]+(st===2&&R[0]==="bd"?1:0); // Progression also kills the hidden Umbrinoth
const per=st===0?x=>Math.ceil(x/4):st===1?x=>Math.ceil(x/2):x=>x;
 if(/^(Mana Ruby|Major Healthstone)$/.test(n))return[0,"conjured"];
 if(/Feast|Banquet/.test(n))return[0,"raid feast"];
 const sit=/Protection Potion|Free Action|Living Action|Limited Invulnerability|Beast Slaying|Dragonfire/.test(n);
 if(/Fire Protection/.test(n)&&R[0]==="ony")return[st===2?3:st===1?2:1,""];
 if(st<2){if(sit)return[st===0?0:Math.ceil(b/4),st===0?"skip":""];if(k==="eng"&&/Pummeler/.test(n))return[st===0?0:1,st===0?"skip":""];if(k==="flask"&&pv_dur(n)>=60)return[Math.ceil(per(b)/2),""];return[per(b),""]}
 if(k==="food")return[/Bandage/.test(n)?Math.ceil(b/2):b,""];
 if(k==="oil")return[R[4],""];
 if(k==="potion")return[sit?Math.ceil(b/3):b,""];
 if(k==="rune")return[b,""];
 if(k==="eng")return[/Pummeler/.test(n)?1:/Dynamite/.test(n)?b*2:b,""];
 const d=pv_dur(n);return[d>=60?Math.ceil(R[4]/2):d>=30?R[4]:b,""]}
function pv_plan(t,lvl,raids,st){st=st==null?1:st;const inc=[0,1,2].slice(0,lvl);const all=inc.flatMap(i=>t[i].map(x=>[x[0],i]));
 const fl=all.filter(x=>/^Flask of/.test(x[0])&&!/Chromatic/.test(x[0]));const nat=fl.find(x=>/Natural/.test(x[0])),cla=fl.find(x=>!/Natural/.test(x[0]));
 const rows={};const add=(n,i,q,why)=>{const r=rows[n]||(rows[n]={n,i,q:0,why});r.q+=q;if(why)r.why=why;else if(q>0)r.why=""};
 for(const R of PRAIDS.filter(r=>raids.includes(r[0]))){
  const pick=R[5]?(nat||cla):(cla||nat);if(pick)add(pick[0],pick[1],st===0?0:R[6],st===0?"no flask":"");
  for(const [n,i] of all){if(/^Flask of/.test(n)){if(!rows[n])add(n,i,0,/Chromatic/.test(n)?"situational":"swap flask");continue}const [q,why]=pv_qty(n,R,st);add(n,i,q,why)}}
 const sub=[...t[0],...t[1],...t[2]].map(x=>x[0]).filter(n=>/^Flask of/.test(n)&&!/Natural|Chromatic/.test(n)).concat("Flask of the Titans").map(n=>[n,cprice(n)]).find(x=>x[1]&&x[1].p!=null);
 let tot=0,miss=0;for(const r of Object.values(rows)){const c=cprice(r.n);r.p=c&&c.p!=null?c.p:null;if(r.p==null&&/Natural/.test(r.n)&&sub){r.p=sub[1].p;r.est=sub[0]}r.cost=r.p==null?0:r.p*r.q;if(r.q&&r.p==null&&!r.why)miss++;tot+=r.cost}
 return{rows:Object.values(rows),tot,miss}}
function pv_cur(){const c=state.pcls||state.ccls||"paladin";const specs=CSPEC.filter(s=>s.c===c);const si=Math.min(state.pspec||0,specs.length-1);return{c,specs,si,s:specs[si],raids:state.praids||["bd","hs","ony"],st:state.pst==null?1:state.pst}}
function pv_raid(cdwk){const {c,specs,si,s,raids,st}=pv_cur();const cl=CCLS.find(x=>x[0]===c)||CCLS[1];const t=CTIER[s.c+"|"+s.s];const col=cl[2]==="#FFFFFF"?"#f3f3f3":cl[2];
 const L=[["must","Must have","The essentials"],["high","Must have + Highly recommended","The full kit most raiders aim for"],["lux","All three tiers","Every edge, for speed runs"]];
 let body="";
 if(!t)body=`<p class="note">No priority list for this spec yet.</p>`;else{
  const P=[1,2,3].map(l=>pv_plan(t,l,raids,st));const full=P[2];const mx=Math.max(1,pv_plan(t,3,raids,2).tot);
  const starter=pv_plan(t,1,raids,0).tot;const nr=raids.length||1;
  const why={"swap flask":"Swap flask, not counted","situational":"Situational, not counted","conjured":"Conjured, free","raid feast":"Raid feast, not counted","no flask":"Skipped on Relaxed","skip":"Skipped on Relaxed"};
  body=`<div class="pv-new"><span class="pv-newi">${ic("lotus")}</span><div><b>New to raiding? Start with about ${coinTxt(Math.max(1,Math.round(starter)))} a week.</b> That's Must have on Relaxed for all ${raids.length===3?"three raids":"the raids you picked"}. Raid leaders mostly expect food, an elixir, an oil and a few potions, not a flask on every boss. Flasks last 2 hours and stay through death, so wipes never cost you a second one.${cdwk>0?` Two cooldown alts (above) earn about <b class="gv">${Math.round(cdwk).toLocaleString()}g a week</b>, which ${cdwk>=P[1].tot?"covers the whole Must have + Highly recommended kit below":"covers "+Math.round(cdwk/Math.max(1,P[1].tot)*100)+"% of the Must have + Highly recommended kit below"}.`:""}</div></div>
  <div class="pv-tot">${L.map(([k,h,d],i)=>`<div class="pv-tc ${k}"><span class="pv-tlab">${i===0?"":"<b>"+(i===1?"+":"++")+"</b>"}${esc(h)}</span><span class="pv-tv">${coin(raids.length?Math.round(P[i].tot):0)}<small>a week</small></span><div class="pv-meter"><span style="width:${(P[i].tot/mx*100).toFixed(1)}%"></span></div><span class="pv-td">${esc(d)} · about ${coinTxt(Math.round(P[i].tot/nr))} a raid${P[i].miss?` · ${P[i].miss} without a price`:""}</span></div>`).join("")}</div>
  <div class="pv-br">${L.map(([k,h],i)=>{const rs=full.rows.filter(r=>r.i===i);const sub=rs.reduce((a,r)=>a+r.cost,0);return `<div class="pv-bc ${k}"><div class="pv-bh"><h4>${["Must have","Highly recommended","Luxury"][i]}</h4><span>${coin(Math.round(sub))}</span></div><ul>${rs.map(r=>`<li${CID[r.n]||TBY[r.n]?` class="click" data-item="${esc(r.n)}"`:""}>${islot(r.n,"sm")}<span class="pv-in"><b>${esc(r.n)}</b><small>${r.why&&!r.q?esc(why[r.why]||r.why):r.q+" a week"+(r.p!=null?" × "+(r.est?"~":"")+coinTxt(r.p):"")+(r.est?". Not on the auction house yet, priced like "+r.est.replace("Flask of ",""):"")}</small></span><span class="pv-ic">${r.q&&r.p!=null?coin(Math.round(r.cost*100)/100):r.q&&!r.why?'<span class="mut">no price</span>':'<span class="mut">–</span>'}</span></li>`).join("")}</ul></div>`}).join("")}</div>
  <p class="pv-asm"><b>How we count ${esc(PSTYLE[st][0])}.</b> ${st===0?"An elixir, food, oil and potion for about every fourth boss (2 in Barrow Deeps, 4 in Hyjal Summit, 1 for Onyxia). No flask, and protection potions only for Onyxia's fire.":st===1?"2 flasks each for Barrow Deeps and Hyjal Summit and 1 for Onyxia. 30-minute buffs, food and potions for about every other boss (4 in Barrow Deeps, 7 in Hyjal Summit, 1 for Onyxia); 1-hour elixirs half that.":"2 flasks each for Barrow Deeps and Hyjal Summit and 1 for Onyxia. 30-minute and 1-hour buffs up the whole raid (about 2½ hours for Barrow Deeps, 3½ for Hyjal Summit, 1 for Onyxia), food and a potion on every boss."} Natural flasks in the two Hyjal raids, your other flask in Onyxia's Lair. Prices are live on ${esc(hname(hk()))}.</p>`}
 return `<div class="pv-planner" style="--cc:${col}">
  <div class="pv-pick"><div class="pv-pl">Class</div><div class="chips ctr">${CCLS.map(([k,n,cc])=>`<button data-pcls="${k}" aria-pressed="${k===c}" style="--cc:${cc==="#FFFFFF"?"#f3f3f3":cc}">${cic(k)}${n}</button>`).join("")}</div>
  <div class="pv-pl">Specialization</div><div class="chips ctr spk">${specs.map((x,i)=>`<button data-pspec="${i}" aria-pressed="${i===si}">${spIco(c,x.s)}<span class="spn">${esc(x.s)}<small>${esc(x.role)}</small></span></button>`).join("")}</div>
  <div class="pv-pl">Raids you run each week</div><div class="pv-raids">${PRAIDS.map(r=>`<button data-praid="${r[0]}" aria-pressed="${raids.includes(r[0])}"><b>${esc(r[1])}</b><small>${r[2]} players · ${r[3]} boss${r[3]>1?"es":""}</small><i class="pv-chk"></i></button>`).join("")}</div>
  <div class="pv-pl">How hard you push</div><div class="pv-style">${PSTYLE.map((x,i)=>`<button data-pst="${i}" aria-pressed="${i===st}"><b>${x[0]}</b><small>${x[1]}</small><span>${x[2]}</span></button>`).join("")}</div></div>
  ${body}</div>`}
function pv_once(){return `<div class="pv-once">${PONCE.map(g=>`<section class="pv-og"><h5>${ic(g.ic)}${esc(g.lv)}</h5><div class="pv-tli">${g.items.map(x=>`<div class="pv-ti"><div class="pv-tih"><b>${esc(x[0])}</b><span class="pv-cost">${esc(x[1])}</span></div><p>${esc(x[2])}</p></div>`).join("")}</div></section>`).join("")}
 <p class="pv-asm"><b>Levelling to 60 with epic riding</b> costs about <b class="gv">1,306g</b> (riding 1,100g plus class training), or <b class="gv">1,196g</b> at Honored. Bartering in the Legacy tree takes up to another 10% off vendor mounts.</p></div>`}
const coinTxt=g=>g>=1?(Math.round(g*10)/10).toLocaleString()+"g":Math.round(g*100)+"s";
function vPassive(){const el=$("#v-passive");flHouse(hk());const hn=esc(hname(hk()));
 const cd=PCD.map(c=>{const sale=pv_p(c.id),costs=c.inp.map(x=>pv_p(x[0])),miss=costs.some(v=>v==null);const cost=c.inp.reduce((s,x,k)=>s+(costs[k]||0)*x[1],0);const net=sale==null||miss?null:sale*0.95-cost;const per=168/c.h;return{...c,sale,cost,net,per,week:net==null?null:net*per}}).sort((a,b)=>(b.week??-1e9)-(a.week??-1e9));
 const best=cd[0];const mxw=Math.max(1,...cd.map(c=>c.week||0));
 const ess=[[7080,"Water"],[7076,"Earth"],[7082,"Air"],[7078,"Fire"]].map(([id,n])=>[n,pv_p(id)]).filter(x=>x[1]);const eavg=ess.length?ess.reduce((a,x)=>a+x[1],0)/ess.length:null;
 const lot=pv_p(13468),crys=pv_p(12363),salt=pv_p(15409),crh=pv_p(15407);
 const cdwk=cd.filter(c=>c.week>0).slice(0,2).reduce((a,c)=>a+c.week,0);
 let mustWk=null;{const {s:sp,raids}=pv_cur();const t=sp&&CTIER[sp.c+"|"+sp.s];if(t)mustWk=[pv_plan(t,1,raids,0).tot,sp.s]}
 const tile=(k,lab,val,sub)=>`<div class="pv-tile ${k}"><span class="pv-tk">${lab}</span><span class="pv-tn">${val}</span><span class="pv-ts">${sub}</span></div>`;
 const TIPS=[
  ["Legacy","Dedicated Study pays out daily",`This Legacy talent (Professions tree, after Bartering) has a 23-hour cooldown. Once both primary professions plus Cooking, Fishing and First Aid are all 300, it gives <b>2 to 4 random Elemental Essences</b> instead of a skill point.${eavg?` On your auction house that's about <b class="gv">${Math.round(eavg*3)}g a day</b> per character (${ess.map(x=>x[0]+" "+coinTxt(x[1])).join(", ")}).`:""}`],
  ["Vendor","Black Lotus and Arcane Crystal top out at 50g",`Mister Graphed, the black market agent in Riverglades, sells both for a flat 50g, so never pay more on the auction house.${lot?` Black Lotus is <b class="gv">${coinTxt(lot)}</b> on your auction house right now${crys?`, Arcane Crystal <b class="gv">${coinTxt(crys)}</b>`:""}.`:""}`],
  ["Legacy","Bartering takes 10% off vendors",`Rank 1 is 5% and rank 2 is 10% off anything you buy from a vendor, including mounts and the Black Market auction house. Stack it with Honored reputation before a big purchase.`],
  ["Alchemy","Two transmutes run every hour",`In Forever, Transmute: Iron to Gold and Transmute: Mithril to Truesilver have a <b>1-hour</b> cooldown (1 and 2 days in Classic). An Alchemist at 225 can make one every hour you play. Check that the bar you make sells for more than the one you use.`],
  ["Leatherworking","Sell the salt when curing loses",salt&&crh?(crh<salt?`Refined Deeprock Salt sells for <b class="gv">${coinTxt(salt)}</b> and Cured Rugged Hide for <b class="gv">${coinTxt(crh)}</b>, so curing loses gold before you even count the Rugged Hide. Sell the salt.`:`Cured Rugged Hide (<b class="gv">${coinTxt(crh)}</b>) sells for ${coinTxt(crh-salt)} more than the salt (<b class="gv">${coinTxt(salt)}</b>). Cure only if your Rugged Hide is worth less than that.`):`Compare Refined Deeprock Salt with Cured Rugged Hide before you cure. Curing only pays when the hide sells for more than the salt plus a Rugged Hide.`],
  ["First Aid","Healing potions are First Aid now",`In Forever, healing potions moved from Alchemy to First Aid. Any class at First Aid 275 can make Major Healing Potions from a manual, so you don't need an Alchemist for your raid potions.`],
  ["Auction house","Undercutting costs nothing",`The deposit is 1 copper, so cancelling and relisting is free. Post for 48 hours, and relist the moment someone undercuts you.`],
  ["Auction house","Blackwater needs a 12% premium",`The Blackwater cut is 15% against 5% at your faction's auction house. Selling there only pays when the price is at least 12% higher than at home.`],
  ["Raids","World buffs stop at the raid door",`Dire Maul buffs (Mol'dar's Moxie, Fengus' Ferocity, Slip'kik's Savvy) and Darkmoon Faire fortunes don't work in raids or battlegrounds. Don't spend gold or time on them before a raid; spend it on consumables.`],
  ["Raids","Natural flasks are weak in Onyxia's Lair",`Natural flasks only give their crit, hit, haste or dodge bonus in Mount Hyjal, Hyjal Summit and the Barrow Deeps. Everywhere else they're just +30 Stamina, so use Flask of the Titans or Supreme Power for Onyxia.`],
  ["Legacy","Reagent Economy ends reagent bills",`This Resourcefulness talent removes the vendor reagents from class abilities. Worth it on any class that burns reagents every raid.`],
  ["Selling","Vendor price is your floor",`Forever cut the vendor price of some crafted armor, and the auction house lets you list below vendor. Check the sell price in the tooltip before you list.`],
  ["Weekly","Pix Xizzix's In Demand quest",`This weekly quest pays an Undermine Satchel worth 10g, 20g, 40g or 100g at level 60.`]
 ];
 const sec=(id,icon,t,sub)=>`<div class="pv-sec" id="${id}"><h3 class="sech">${ic(icon)}${t}</h3>${sub?`<p class="pv-sub">${sub}</p>`:""}</div>`;
 el.innerHTML=`<div class="chero"><h1>WoW Forever spending guide: what things cost and how to pay for them</h1><p class="chsub">What raiding, mounts and training really cost, the cooldowns that pay for it while you farm, and the Forever-specific tricks most players miss.</p></div>
 <nav class="pv-nav">${[["pv-cd","Cooldowns"],["pv-spend","Raid and mount costs"],["pv-tips","Tips"],["pv-rules","Rules"]].map(([j,n])=>`<button data-jump="${j}">${n}</button>`).join("")}</nav>
 <div class="pv-tiles">${tile("a","Best cooldown",best&&best.week>0?Math.round(best.week).toLocaleString()+"g<small>/wk</small>":"–",best?esc(best.item):"")}
 ${tile("b","Dedicated Study",eavg?"~"+Math.round(eavg*3)+"g<small>/day</small>":"–","per maxed character")}
 ${tile("c","Starter raid week",mustWk?Math.round(mustWk[0]).toLocaleString()+"g":"–",mustWk?esc(mustWk[1])+", Must have on Relaxed":"")}
 ${tile("d","Price ceiling","50g","Black Lotus · Arcane Crystal")}</div>

 ${sec("pv-cd","craft","Crafting cooldowns",`Craft, post, log out. Profit is after the 5% auction cut, from live prices on ${hn}.`)}
 <div class="pv-cds">${cd.map(c=>`<article class="pv-cdc${c.net!=null&&c.net<0?" neg":""}"><header>${islot(c.item,"lg")}<div><h4>${esc(c.n)}${c.fv?'<span class="fv">Forever</span>':""}</h4><span class="pv-prof">${esc(c.prof)}</span></div><span class="pv-clock"><b>${c.h}h</b><small>≈${(Math.round(c.per*10)/10)}/wk</small></span></header>
  <dl><div><dt>Sells for</dt><dd>${coin(c.sale)}</dd></div><div><dt>Inputs</dt><dd>${c.inp.length?(c.net==null&&c.sale!=null?'<span class="mut">–</span>':coin(c.cost)):'<span class="mut">farmed</span>'}</dd></div><div><dt>Per craft</dt><dd>${c.net==null?'<span class="mut">–</span>':`<b class="${c.net>0?"up":"down"}">${coin(Math.abs(c.net))}${c.net<0?" loss":""}</b>`}</dd></div></dl>
  <div class="pv-wk"><span>A week</span><div class="pv-meter"><span style="width:${c.week>0?(c.week/mxw*100).toFixed(1):0}%"></span></div><b>${c.week==null?'<span class="mut">–</span>':c.week>0?coin(Math.round(c.week)):'<span class="down">skip</span>'}</b></div>
  <p class="pv-made">${esc(c.inp.map(x=>(x[1]>1?x[1]+" ":"")+x[2]).join(" + ")||"Deeprock Salt")}${c.use?" · "+esc(c.use):""}</p></article>`).join("")}</div>
 <div class="pv-alts"><div class="pv-alt"><span class="pv-an">1</span><div><h4>First alt: Alchemy</h4><p>Arcanite, Legionite and Undeath to Water are the three steadiest cooldowns. Players haven't confirmed whether transmutes share one timer, so if yours do, run whichever tops the list above.</p></div></div>
 <div class="pv-alt"><span class="pv-an">2</span><div><h4>Second alt: Tailoring or Leatherworking</h4><p>Pick the one whose input you farm: Felcloth from Felwood satyrs for Mooncloth, or Deeprock Salt for the Salt Shaker. Bought inputs eat most of the margin.</p></div></div></div>

 ${sec("pv-spend","coins","Raid and mount costs","What a week of raiding costs your spec, and the one-time buys: riding, mounts and training.")}
 <div class="pv-seg" role="tablist">${[["raid","Weekly raid consumables"],["once","One-time costs: mounts, riding and more"]].map(([k,n])=>`<button role="tab" data-pview="${k}" aria-selected="${(state.pview||"raid")===k}">${n}</button>`).join("")}</div>
 <div class="card pv-card">${(state.pview||"raid")==="raid"?`<div class="pv-ch"><h4>Weekly raid consumables</h4><span>Pick your spec, your raids and how hard you push. Tiers match the Consumables tab.</span></div>${pv_raid(cdwk)}`:`<div class="pv-ch"><h4>One-time costs</h4><span>Riding, which mounts cost what, and the character buys that add up.</span></div>${pv_once()}`}</div>

 ${sec("pv-tips","lotus","Tips most players miss","")}
 <div class="pv-tips">${TIPS.map((x,i)=>`<article class="pv-tip"><span class="pv-tn2">${String(i+1).padStart(2,"0")}</span><span class="pv-tag">${esc(x[0])}</span><h4>${esc(x[1])}</h4><p>${x[2]}</p></article>`).join("")}</div>

 ${sec("pv-rules","scroll","Rules that affect your gold","")}
 <div class="pv-rules">${PRULES.map(r=>`<div class="pv-rule">${ic(r[0])}<div><b>${esc(r[1])}</b><p>${esc(r[2])}</p></div></div>`).join("")}</div>
 <details class="card srcs"><summary>Sources <small>6</small></summary><div class="srcl">${[["Blizzard auction house API","https://develop.battle.net/documentation/world-of-warcraft-classic/game-data-apis"],["Icy Veins: raid resets","https://www.icy-veins.com/wow-forever/news/wow-forever-raid-release-and-reset-times-onyxia-attunement-other-details/"],["Icy Veins: Legacy talents","https://www.icy-veins.com/wow-forever/legacy-system"],["warcraft.wiki.gg: Legionite","https://warcraft.wiki.gg/wiki/Legionite_Bar"],["Google: cooldowns, riding and black market","https://www.google.com/search?q=wow+forever+profession+cooldowns+riding+cost+black+market"],["Massively OP",SRC.mop]].map(s=>`<a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a>`).join("")}</div></details>`;
}
