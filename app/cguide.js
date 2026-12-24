/* ---------- Class guide sections (Hunter here, the other classes in cguides/<class>.js) ----------
   Extra sections for a class gold guide: which farm to pick, gold by level, a step-by-step for the class's main run,
   professions, what changed and an FAQ. A class without an entry in CGUIDE keeps the plain list of methods.
   Every gold figure comes from mGold()/fGold(), so it moves with the auction house. Never type today's price into the text:
   write [[item id]] for a live price ([[item id*5]] for five of them), and {m:method name} or {f:farm id} for a live gold-an-hour estimate.
   run = the step-by-step for the class's main farm. nav: its button; loseT: heading over the lose list; payH: the two column heads of the pay table;
   pays: [label, runs] rows are multiplied by per, [label, "text"] rows are printed as written. */
const CGUIDE={
hunter:{
 checked:"December 24, 2026",
 answer:"<b>At 60, the Dire Maul North tribute run pays a Hunter best, at {m:Dire Maul North tribute run} an hour once you know the route.</b> Until then, kill Warpwood Shredders in Felwood. They need no dungeon, no key and no special gear, they work from level 53, and one Hunter kept it up for three hours.",
 picks:[
  ["You can Feign Death on cue","Dire Maul North tribute run","Crescent Key, a way through the inner door, and practice"],
  ["You're 53 or higher, any gear","Warpwood Shredders","Mining adds the ore in the cave"],
  ["You have Mining 275","Frostmaul giants and Rich Thorium","A pet that can hold a level 60 elite"],
  ["You have pre-raid gear","Zul'Farrak boss route","The Mallet and a fast mount. Enchanting helps a lot"],
  ["You have Skinning","Elite black dragonkin","Two camps, one elite at a time"],
  ["You're 48 to 52","Scorpok Stingers","Freezing Trap for the second mob"],
  ["You're 33 to 39","Elemental Air on the Shimmering Flats","Kill the vortexes first, then skin turtles"]
 ],
 levels:[
  ["10-19","Take Skinning and skin everything you kill for quests. Farming on purpose pays 2 to 3 gold an hour here, so keep leveling. If you want a spot anyway, <a href=\"/farm/coyotes-in-westfall/\">Westfall coyotes</a> drop meat that cooks buy.",[["Coyotes in Westfall","s0"]]],
  ["20-32","Beasts in the <a href=\"/farm/thunderhawks-and-stalkers-in-the-southern-barrens/\">southern Barrens</a> gave one skinner 47.5 gold in seven hours, plus 16,000 to 19,000 experience an hour. You learn Feign Death at 30.",[["Southern Barrens beasts","z11"]]],
  ["33-39","This is the first real jump. Swirling Vortexes on the <a href=\"/farm/turtles-and-vortexes-on-the-shimmering-flats/\">Shimmering Flats</a> drop Elemental Air, which sells for [[7069]] each today. That price swings, so check it before you go. If it has crashed, farm <a href=\"/farm/plains-coyotes-below-wheelers-grange/\">Plains Coyotes</a>.",[["Shimmering Flats","s12"],["Plains Coyotes","y13"]]],
  ["40-52","Pay for your mount, then go to the Blasted Lands at 46. Other players buy the beast parts for buff quests, so they sell fast. <a href=\"/farm/surf-gliders-on-lands-end-beach/\">Tanaris turtles</a> are the quiet choice.",[["Blasted Lands beasts","y20"],["Scorpok Stingers","s20"]]],
  ["53-60","Move to Irontree Cavern for <a href=\"/farm/warpwood-shredders-in-irontree-cavern/\">Warpwood Shredders</a>. Skinners can switch to the <a href=\"/farm/elite-black-dragonkin-near-morgans-vigil/\">black dragonkin</a> when the cave is busy. Most quests from 48 pay gold too.",[["Warpwood Shredders","w3"],["Black dragonkin","z3"]]]
 ],
 run:{
  id:"tribute",nav:"Tribute run",t:"Dire Maul North Tribute Run, Step by Step",m:"Dire Maul North tribute run",
  intro:"You sneak through the north wing, kill only King Gordok, and open the chest that appears. Every guard you leave alone makes that chest better.",
  need:[
   ["Crescent Key","Opens the wing. It drops from Pusillin in Dire Maul East, and you keep it."],
   ["Something for the inner door","A Truesilver Skeleton Key or a seaforium charge. Guides disagree on whether a Large charge (Engineering 200) is enough. A Powerful one (Engineering 275) is the safe buy."],
   ["Scatter Shot and Surefooted","Scatter Shot stops one ogre for 4 seconds. Surefooted gives 3% hit. Skip Lone Wolf: its damage bonus is off whenever your pet is out, and this run needs the pet."],
   ["A Wind Serpent","Lightning Breath hits from range, so it can pull without running in. Turn Growl off and keep it on Passive."],
   ["Potions","One Invisibility Potion for Slip'kik's room, and Major Mana Potions ([[13444]] each) for the King, because you can't drink in that fight."]
  ],
  steps:[
   ["Sneak past the first ogres","Stay along the wall. If something notices you, use Scatter Shot, step out of sight, then Feign Death."],
   ["Take the Courtyard Key","It's in Fengus's Chest. Wait for Guard Fengus to walk away, loot it and leave. Never fight him."],
   ["Get past Guard Slip'kik","Drink the Invisibility Potion and run through. Or repair the Broken Trap on his path with a Thorium Widget and a Frost Oil, which freezes him."],
   ["Open the inner door","Use your key or charge. If a charge brings ogres, Feign Death once the door is open."],
   ["Walk past Captain Kromcrush","Send the pet to draw him and his ogres off, then go behind them. If he resets, you can lose a chest item."],
   ["Clear the dogs near the throne","On your first runs, kill them before the King so nothing joins the fight."],
   ["Kill King Gordok, not Cho'Rush","Send the pet at Cho'Rush first, so it's in combat with both. Use Viper Sting on Cho'Rush to drain his healing mana. Kite the King and never drop combat with him."],
   ["Talk to Kromcrush, then Mizzle","Go back to Captain Kromcrush before you speak to Mizzle the Crafty. In player tests, the full three blues only came when he had left his post. Then talk to Mizzle and open the chest."]
  ],
  lose:["A guard, Captain Kromcrush or the King resets: one blue item less each time.","Captain Kromcrush is still at his post when the chest appears: one less.","You kill a guard or Cho'Rush: a worse chest.","The King despawns: no chest at all."],
  loseNote:"These come from player tests published on November 28. Blizzard hasn't confirmed them. The chest starts at three blues and players never saw fewer than one.",
  per:24,perNote:"A clean run is worth about 23 to 25 gold in player tests, and takes 10 to 15 minutes. Take off a few gold an hour for potions and charges. Our {m:Dire Maul North tribute run} estimate allows for two to three clean runs and some mistakes.",
  pays:[["2, while you learn",2],["3, a good hour",3],["4, few mistakes",4]]
 },
 profs:[
  ["Skinning","Take this first. It pays from level 10, and Devilsaurs, dragonkin, scorpids and Frostsabers are only worth your time with it."],
  ["Mining","Opens the Winterspring giants and adds the ore in Irontree Cavern. Arcane Crystals sell for [[12363]] each today."],
  ["Engineering","Makes your own seaforium charges and Iron Grenades for tribute runs."],
  ["Enchanting","Turns cheap Zul'Farrak blues into Large Radiant Shards, [[11178]] each today. The 95 gold hour used it."]
 ],
 changes:[
  ["Nov 20","Five dungeon entries an hour, down from ten","Runs under 12 minutes hit the cap, so there is no rush."],
  ["Dec 4","Volley got a 30 second cooldown, and Hunter's Mark got weaker","Big Volley pulls are over. Krol'dok isn't a Hunter farm any more."],
  ["Dec 7","Soulbound boss loot only goes to players who were there","Solo runs aren't affected. Selling chest spots is."],
  ["Dec 8","Pets lost 20% auto attack damage, but gained 25% health","Slower kills, safer elites."],
  ["Dec 10","Explosive Trap hits properly again","Good for Uldaman back door pulls."]
 ],
 faq:[
  ["What is the best gold farm for a Hunter at 60?","The Dire Maul North tribute run, at {m:Dire Maul North tribute run} an hour with practice. Warpwood Shredders in Felwood pay {m:Warpwood Shredders} and are far easier."],
  ["Which Hunter spec makes the most gold?","Beast Mastery is the best all-round choice, because the pet holds elites and bosses. Marksmanship is better for tribute runs, since you want Scatter Shot. Survival suits trap farms such as Uldaman and scorpids."],
  ["Can a Hunter make gold while leveling?","Yes, but not much before 33. Take Skinning early, farm Elemental Air on the Shimmering Flats in your 30s, and go to the Blasted Lands at 46."],
  ["Are Hunters still good for gold after the December nerfs?","Yes. The Volley pulls are gone, but tribute runs, Zul'Farrak and pet farms never needed Volley. One Hunter made 95 gold in a full Zul'Farrak hour on December 16, with Enchanting."],
  ["Do I need a pet to farm gold?","For almost everything here, yes. Lone Wolf is a raid talent. On farms, the pet takes the hits and saves you food and time."]
 ]
}};
/* Short farming notes for each spec page. */
const CGSPEC={hunter:{
 "Beast Mastery":["Farming as Beast Mastery","Let the pet take every hit. That makes this the safest spec for elites and for the Zul'Farrak and Maraudon bosses, and you'll spend less on food and bandages.","A boar is the sturdiest choice for tanking. Heal it with Mend Pet early, because pets have more health but hit softer since December 8.","Weak spot: big groups. The pet holds one or two enemies well, not six."],
 "Marksmanship":["Farming as Marksmanship","This is the tribute run spec, because Scatter Shot buys the 4 seconds you need to Feign Death safely.","Skip Lone Wolf when you farm. Its 15% damage bonus switches off while a pet is out, and nearly every route here uses the pet.","Weak spot: mana. Aimed Shot costs 310 at max rank, so carry water and let Auto Shot do the work on weak mobs."],
 "Survival":["Farming as Survival","Survivalist's Discipline cuts trap cooldowns by 40%, so a trap is ready for nearly every pull. Clever Traps adds 30% to Explosive Trap damage.","Use Freezing Trap on the second enemy and kill the first. Traps work in combat in Forever, so you can fix a bad pull.","Weak spot: elites. Without Beast Mastery's talents, the pet struggles to hold them for long."]
}};
const cgM=n=>{const c=CLASSES.find(c=>c.id===state.cls);return c&&c.methods.find(m=>m.n===n)};
const cgG=v=>v>0?"≈ "+pjg(v):"not priced yet";
function cgT(s){return String(s).replace(/\{m:([^}]+)\}/g,(_,n)=>{const m=cgM(n);return `<b class="cgv">${m?cgG(mGold(m)):"–"}</b>`}).replace(/\{f:(\w+)\}/g,(_,i)=>{const f=FARMS.find(x=>x.id===i);return `<b class="cgv">${f?cgG(fGold(f)):"–"}</b>`}).replace(/\[\[(\d+)(?:\*(\d+))?\]\]/g,(_,i,k)=>{const p=FPD?pjPrices()[0][i]*(k||1):null;return p?coin(p>=1e4?Math.round(p/100)/100:p/1e4):"no price yet"})}
const cgId=m=>"m-"+slug(m.n);
const cgH=(id,t)=>`<h2 class="sech out cgh" id="cg-${id}">${esc(t)}</h2>`;
/* Above the method list. */
function cgTop(sel,spec){const G=CGUIDE[sel.id];if(!G)return "";
 if(spec!=="all"){const S=(CGSPEC[sel.id]||{})[spec];return S?`${cgH("spec",S[0])}<div class="card cgc">${S.slice(1).map(p=>`<p>${cgT(p)}</p>`).join("")}</div>`:""}
 const R=G.run,row=([who,n,need])=>{const m=cgM(n);if(!m)return "";return `<tr><td class="cgw">${esc(who)}</td><td class="cgn"><button class="lnk" data-mjump="${cgId(m)}">${esc(m.n)}</button></td><td class="cgg">${mGold(m)==null&&FPD?"Varies":cgG(mGold(m))}</td><td class="cgx">${esc(need)}</td></tr>`};
 return `<nav class="cgnav" aria-label="On this page">${[["pick","Pick a farm"],["level","By level"],[R.id,R.nav],["all","All "+sel.methods.length+" methods"],["prof","Professions"],["faq","FAQ"]].map(([k,n])=>`<button data-jump="cg-${k}">${esc(n)}</button>`).join("")}</nav>
 ${cgH("pick","Which Farm Should You Run?")}
 <div class="card cgc"><p class="cga">${cgT(G.answer)}</p>
 <table class="cgt"><thead><tr><th>Your ${esc(sel.name)}</th><th>Run this</th><th>Gold an hour</th><th>What it takes</th></tr></thead><tbody>${G.picks.map(row).join("")}</tbody></table>
 <p class="cgs">Estimates for ${esc(hname(hk()))}, updated every hour. Methods checked ${esc(G.checked)}. <a href="/how-we-calculate/">How we calculate</a></p></div>
 ${cgH("level",sel.name+" Gold by Level")}
 <div class="card cgc cgl">${G.levels.map(([l,t,fs])=>`<div class="cglv"><b class="cgln">${esc(l)}</b><div><p>${cgT(t)}</p>${fs.length?`<p class="cgf">${fs.map(([n,i])=>`<span>${esc(n)} ${cgT(`{f:${i}}`)}</span>`).join("")}</p>`:""}</div></div>`).join("")}</div>
 ${cgH(R.id,R.t)}
 <div class="card cgc"><p>${cgT(R.intro)}</p>
 <h3>What to Bring</h3><dl class="cgd">${R.need.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${cgT(b)}</dd></div>`).join("")}</dl>
 <h3>The Route</h3><ol class="cgo">${R.steps.map(([a,b])=>`<li><b>${esc(a)}</b><span>${cgT(b)}</span></li>`).join("")}</ol>
 <h3>${esc(R.loseT||"What Costs You Loot")}</h3><ul class="cgu">${R.lose.map(x=>`<li>${cgT(esc(x))}</li>`).join("")}</ul>${R.loseNote?`<p class="cgs">${esc(R.loseNote)}</p>`:""}
 <h3>What It Pays</h3><p>${cgT(R.perNote)}</p><table class="cgt cgt2"><thead><tr>${(R.payH||["Clean runs an hour","Before supplies"]).map(x=>`<th>${esc(x)}</th>`).join("")}</tr></thead><tbody>${R.pays.map(([a,n])=>`<tr><td>${esc(a)}</td><td class="cgg">${typeof n==="number"?`≈ ${n*R.per}g`:cgT(esc(n))}</td></tr>`).join("")}</tbody></table></div>`}
/* Below the method list. */
function cgEnd(sel,spec){const G=CGUIDE[sel.id];if(!G||spec!=="all")return "";
 return `${cgH("prof",`Best Professions for ${sel.name} Gold`)}<div class="card cgc"><dl class="cgd">${G.profs.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${cgT(b)}</dd></div>`).join("")}</dl></div>
 ${cgH("new",`What Changed for ${sel.name}s`)}<div class="card cgc"><table class="cgt cgt3"><thead><tr><th>Date</th><th>Change</th><th>What it means</th></tr></thead><tbody>${G.changes.map(r=>`<tr><td class="cgdt">${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join("")}</tbody></table></div>
 ${cgH("faq",sel.name+" Gold FAQ")}<div class="card cgc cgq">${G.faq.map(([q,a])=>`<h3>${esc(q)}</h3><p>${cgT(a)}</p>`).join("")}</div>`}
/* Method cards on a guided class are short until opened; the ones a reader opened stay open when prices refresh. */
const CGOPEN=new Set();
const cgWrap=(sel,m,sum,inner)=>CGUIDE[sel.id]?`${sum?`<p class="cgsum">${esc(sum)}</p>`:""}<details class="cgm" data-cgm="${cgId(m)}"${CGOPEN.has(cgId(m))?" open":""}><summary>Route, map and drops</summary><div class="cgmi">${inner}</div></details>`:inner;
document.addEventListener("toggle",e=>{const d=e.target;if(d.dataset&&d.dataset.cgm)CGOPEN[d.open?"add":"delete"](d.dataset.cgm)},true);
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-mjump]");if(!b)return;const c=document.getElementById(b.dataset.mjump);if(!c)return;const d=c.querySelector("details.cgm");if(d)d.open=true;c.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"})});
