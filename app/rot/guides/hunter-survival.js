// Survival Hunter: raid DPS. Verified 2026-12-21 against Forever client data and live tooltips (talents.json),
// Method's Survival guide (Nov 29, builds "Ranged / Melee Weaving" and "Full Melee", exact points and level order read from its
// talent calculator) and Icy Veins' Survival rotation page (Nov 30 weaving update).
const why = {
 "Deadly Aspects": ["core", "Aspect of the Hawk: Auto Shot can give 30% ranged attack speed. Aspect of the Beast: melee swings can proc a melee speed boost. Keep the right aspect up for where you are fighting."],
 "Endurance Training": ["flex", "A little more pet health and armor."],
 "Improved Revive Pet": ["flex", "Faster, cheaper Revive Pet. A path point."],
 "Focused Fire": ["core", "+2% damage for you and your pet while the pet is out."],
 "Unleashed Fury": ["core", "+15% pet and hawk damage."],
 "Summon Hawk": ["core", "A hawk attacks your target for 18 sec, up to 2 at once, with no minimum range. Extra damage while you stay in melee. Shares a cooldown with Arcane Shot."],
 "Lethal Attacks": ["core", "+5% critical chance with all attacks."],
 "Careful Aim": ["core", "Attack power equal to 100% of your Intellect."],
 "Deflection": ["core", "+1% parry per point. Parries enable Counterattack."],
 "Improved Tracking": ["core", "+5% damage to the creature type you track. Survival must keep the right tracking up; it does nothing on types you can't track."],
 "Survivalist": ["flex", "+6% total health at 3 points."],
 "Savage Strikes": ["core", "+4% critical chance on melee abilities."],
 "Deterrence": ["core", "+25% dodge and parry for 10 sec, 5 min cooldown. A defensive, and in the full melee build more dodges and parries mean more Mongoose Bite and Counterattack."],
 "Surefooted": ["core", "+3% hit and shorter slows."],
 "Clever Traps": ["core", "Immolation and Explosive Trap do 30% more damage, and Freezing and Frost Trap last 30% longer."],
 "Counterattack": ["core", "Usable after you parry: 50% weapon damage plus 26 and a 5 sec root. Use it whenever it lights up."],
 "Predator's Edge": ["core", "+30% critical damage on melee abilities and +50% off-hand damage at 5 points."],
 "Strider Kick": ["core", "100% weapon damage and 30% speed for 3 sec, 8 sec cooldown. Shares its cooldown with Aimed Shot and Multi-Shot."],
 "Resourcefulness": ["core", "Traps and melee abilities cost 60% less mana, and critical hits let mana regeneration continue while casting."],
 "Expose Prey": ["core", "Hits on a target with your Hunter's Mark have a 10% chance to let you use Mongoose Bite. Procs don't stack: use them right away."]
};
const pick = t => Object.fromEntries(Object.keys(t).map(n => [n, why[n]]));
const weaveTal = {"Improved Tracking":5,"Savage Strikes":2,"Survivalist":3,"Deterrence":1,"Surefooted":3,"Clever Traps":2,"Predator's Edge":5,"Strider Kick":1,"Expose Prey":2,"Resourcefulness":2,"Lethal Attacks":5,"Careful Aim":5,"Deadly Aspects":5,"Focused Fire":2,"Improved Revive Pet":2,"Endurance Training":1,"Unleashed Fury":5};
const meleeTal = {"Improved Tracking":5,"Savage Strikes":2,"Deflection":4,"Deterrence":1,"Surefooted":3,"Counterattack":1,"Predator's Edge":4,"Strider Kick":1,"Expose Prey":2,"Resourcefulness":2,"Deadly Aspects":5,"Focused Fire":2,"Improved Revive Pet":2,"Endurance Training":1,"Unleashed Fury":5,"Summon Hawk":1,"Lethal Attacks":5,"Careful Aim":5};
module.exports = {
 cls: "hunter", spec: "Survival", slug: "survival", tree: 2, role: "Melee DPS",
 blurb: "A melee hunter with a pet, built on Raptor Strike, Strider Kick and Mongoose Bite procs from Expose Prey, with an option to weave in ranged shots.",
 difficulty: 3,
 strengths: ["Melee and ranged tools, so the dead zone matters less", "Strong self-sufficiency and mobility", "Pets cover many jobs"],
 weaknesses: ["Damage swings with Expose Prey luck", "Lots to manage: aspects, tracking, procs", "Mana runs out if you press everything", "Weak AoE"],
 activities: [{
  id: "raiding", name: "Raid DPS", format: "dps", verified: "2026-12-31", patch: "1.60.1", level: "60",
  title: "Survival Hunter Raid DPS Build and Rotation",
  desc: "The Survival Hunter raid build and rotation for WoW Forever: full melee and weaving builds explained, Expose Prey and Mongoose Bite, Strider Kick, aspects, tracking, traps and Rapid Fire.",
  intro: "Survival fights in melee with Raptor Strike, Strider Kick and Mongoose Bite. Hunter's Mark on the target lets Expose Prey give you extra Mongoose Bites. The standard build stays in melee. The weaving build also steps out to fire ranged shots: more damage when played well, but much harder.",
  builds: [{
   id: "full-melee", name: "Full Melee", def: true, levels: "60", diff: 3,
   summary: "26 points in Survival for Predator's Edge, Strider Kick, Expose Prey and Counterattack, 16 in Beast Mastery for Deadly Aspects and Summon Hawk, 10 in Marksmanship for Lethal Attacks and Careful Aim. You stay in melee the whole fight.",
   pros: ["Much easier: no running in and out", "Summon Hawk works at any range"],
   cons: ["A bit less damage than weaving"],
   talents: meleeTal,
   order: [["Improved Tracking",5],["Savage Strikes",2],["Deflection",3],["Deterrence",1],["Surefooted",3],["Deflection",1],["Counterattack",1],["Predator's Edge",4],["Strider Kick",1],["Expose Prey",2],["Resourcefulness",2],["Deadly Aspects",5],["Focused Fire",2],["Improved Revive Pet",2],["Endurance Training",1],["Unleashed Fury",5],["Summon Hawk",1],["Lethal Attacks",5],["Careful Aim",5]],
   why: pick(meleeTal)
  }, {
   id: "weaving", name: "Ranged / Melee Weaving", levels: "60", diff: 4,
   summary: "26 points in Survival for Predator's Edge, Strider Kick, Expose Prey and Resourcefulness, 15 in Beast Mastery for Deadly Aspects and pet damage, 10 in Marksmanship for Lethal Attacks and Careful Aim.",
   pros: ["The highest Survival damage when played well", "Clever Traps for trap damage"],
   cons: ["Hard: aspects, tracking, procs and positioning all at once", "Needs your pet to hold threat while you step out"],
   talents: weaveTal,
   order: [["Improved Tracking",5],["Savage Strikes",2],["Survivalist",3],["Deterrence",1],["Surefooted",3],["Clever Traps",1],["Predator's Edge",5],["Strider Kick",1],["Expose Prey",2],["Resourcefulness",2],["Lethal Attacks",5],["Careful Aim",5],["Deadly Aspects",5],["Focused Fire",2],["Improved Revive Pet",2],["Endurance Training",1],["Unleashed Fury",5],["Clever Traps",1]],
   why: pick(weaveTal)
  }],
  sections: [
   {id: "prepull", t: "Before the Pull", type: "steps", q: 1, items: [
    {a: "Hunter's Mark", t: "On the target. Expose Prey only procs on a marked target."},
    {t: "Track the boss's creature type for Improved Tracking, and feed your pet."},
    {a: "Aspect of the Beast", t: "For melee (Aspect of the Hawk when you are shooting)."}
   ]},
   {id: "opener", t: "Opener", type: "steps", q: 1, items: [
    {a: "Hunter's Mark", t: "Then send your pet in."},
    {a: "Rapid Fire", t: "With your racial and trinkets. In Forever it speeds up melee attacks too."},
    {a: "Aimed Shot", t: "From range, before you run in."},
    {a: "Serpent Sting", t: "As you run in. Your first Strider Kick comes about 6 sec after that Aimed Shot, because they share a cooldown."}
   ]},
   {id: "st", t: "Melee Priority", type: "prio", q: 1, items: [
    {a: "Hunter's Mark", w: "Not on the target", t: "It lasts 2 min, and Expose Prey needs it."},
    {a: "Immolation Trap", w: "Ready", t: "It needs about 1 sec to arm, so place it where the target will stay."},
    {a: "Summon Hawk", w: "Fewer than 2 hawks", t: "Until you have 2 out. Each one lasts 18 sec. The weaving build doesn't have it."},
    {a: "Mongoose Bite", w: "Usable", t: "As soon as it lights up. The unlock lasts 10 sec, and a new one does not stack."},
    {a: "Strider Kick", w: "Ready", t: "On cooldown. It shares a cooldown with Aimed Shot and Multi-Shot."},
    {a: "Raptor Strike", w: "Ready", t: "On cooldown."},
    {a: "Serpent Sting", w: "Not on the target", t: "If the target will live."}
   ]},
   {id: "weave", t: "Weaving Ranged Shots", type: "text", items: [
    {t: "In the weaving build you step out of melee to fire [[Aimed Shot]] or [[Multi-Shot]] and swap to [[Aspect of the Hawk]], then go back in with [[Aspect of the Beast]]. Done well it is about 10 to 20% more damage; done badly it is less. Staying in melee is the safe default."},
    {t: "Your pet has to hold threat while you step out. If it can't, use [[Frost Trap]] or stay in melee."}
   ]},
   {id: "aoe", t: "AoE", type: "list", items: [
    {a: "Explosive Trap", t: "Use it instead of Immolation Trap, because only one Fire trap can be active."},
    {a: ["Multi-Shot", "Volley"], t: "They only work from range, so step out for them only when it is safe."}
   ]},
   {id: "cds", t: "Cooldowns", type: "cards", q: 1, items: [
    {t: "Rapid Fire", a: ["Rapid Fire"], x: "40% ranged and melee attack speed for 15 sec, 5 min cooldown. Stack it with racials and trinkets."},
    {t: "Deterrence", a: ["Deterrence"], x: "+25% dodge and parry for 10 sec, 5 min cooldown. Use it when you take too much melee damage."},
    {t: "Counterattack", a: ["Counterattack"], x: "Lights up when you parry. Full Melee build."},
    {t: "Feign Death", a: ["Feign Death"], x: "Drops your threat."}
   ]},
   {id: "mana", t: "Mana", type: "list", items: [
    {a: "Resourcefulness", t: "Cheaper traps and melee abilities. Survival still runs dry if you spam everything, so check your mana before a pull."}
   ]},
   {id: "stats", t: "Stats", type: "stats", items: [
    {t: "5% hit from gear", x: "Surefooted gives the other 3%."},
    {t: "Agility and Intellect", x: "About equal with Careful Aim."},
    {t: "Strength", x: "After both."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Aimed Shot or Multi-Shot just before you go back into melee", x: "They put Strider Kick on cooldown too."},
    {t: "No Hunter's Mark on the target", x: "No mark, no Expose Prey procs."},
    {t: "Sitting on a Mongoose Bite proc", x: "Another proc can land and the first is lost."},
    {t: "Wrong tracking", x: "Improved Tracking only works on the type you track."},
    {t: "Wrong aspect for where you stand", x: "Beast in melee, Hawk at range."}
   ]}
  ],
  links: [["bis/hunter/survival", "Survival Hunter BiS Gear"], ["ench/hunter/survival", "Survival Hunter Enchants"], ["cons/hunter", "Hunter Consumables"], ["raids/bd", "Barrow Deeps Raid Guide"], ["raids/hs", "Hyjal Summit Raid Guide"]],
  sources: [
   ["Blizzard: WoW Forever hotfixes", "https://worldofwarcraft.blizzard.com/en-us/news/24315281", "2026-12-04"],
   ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/hunter", "2026-12-21"],
   ["Method: Survival Hunter talents", "https://www.method.gg/wow-forever/class-guides/survival-hunter/talents", "2026-11-29"],
   ["Method: Survival Hunter rotation", "https://www.method.gg/wow-forever/class-guides/survival-hunter/rotation-and-playstyle", "2026-11-29"],
   ["Icy Veins: Survival Hunter rotation", "https://www.icy-veins.com/wow-forever/survival-hunter-melee-dps-pve-rotation-cooldowns-abilities", "2026-11-30"]
  ]
 }]
};

/* more published builds (Dec 21): calculator strings from guides dated Dec 20-21, decoded and checked by mkrot; sources credited as a web search */
;(() => {const M = module.exports, W = {}; for (const a of M.activities) for (const b of a.builds) Object.assign(W, b.why);
 Object.assign(W, require("../why/extra.js")["hunter"] || {});
 let P = null; try { P = require("../why/hunter.js") } catch (_) {}
 const pk = (t, x) => {const p = P ? P(t) : {}; return Object.fromEntries(Object.keys(t).map(n => [n, (x && x[n]) || W[n] || p[n]]))};
 const GS = ["Google search: published WoW Forever hunter builds", "https://www.google.com/search?q=wow+forever+hunter+talent+builds", "2026-12-21"];
 {const A = M.activities.find(x => x.id === "raiding"); const b = {id: "0-20-31", name: "0/20/31 Weaving Build", levels: "60", diff: 2, for: "Raids, ranged and melee weaving",
   summary: "31 points in Survival for Predator's Edge, Lightning Reflexes, Expose Prey and Lacerating Strikes, 20 in Marksmanship for Lethal Attacks, Careful Aim, Mortal Shots and Trueshot Aura.",
   pros: ["Trueshot Aura for the raid", "Full Lightning Reflexes"], cons: ["No Beast Mastery talents, so a weaker pet"],
   talents: {"Lethal Attacks": 5, "Improved Stings": 3, "Careful Aim": 5, "Improved Arcane Shot": 2, "Trueshot Aura": 1, "Mortal Shots": 4, "Improved Tracking": 5, "Savage Strikes": 2, "Survivalist": 3, "Clever Traps": 2, "Surefooted": 3, "Predator's Edge": 5, "Resourcefulness": 2, "Expose Prey": 2, "Survivalist's Discipline": 1, "Lightning Reflexes": 5, "Lacerating Strikes": 1},
   why: null, note: "Rotation with this build: Hunter's Mark, Serpent Sting, Mongoose Bite, Raptor Strike, Strider Kick, then step back to range."}; b.why = pk(b.talents); A.builds.push(b); if (!A.sources.some(s => s[0] === GS[0])) A.sources = A.sources.concat([GS]);}
})();
