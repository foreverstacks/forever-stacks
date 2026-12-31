// Feral Druid: cat raid DPS and bear tanking. Verified 2026-12-21 against Forever client data and live tooltips (talents.json),
// Method's Feral DPS guide (Dec 2, builds "Mono Cat / Pure Dps" and "Cat / Bear Hybrid") and Method's Feral Tank guide
// (Dec 11, builds "Main Bear Spec" and "Single Target Only Optimized Spec"), exact points and level order read from its talent calculator.
const pick = require("../why/druid.js");
const C0 = {"Naturalist": 5, "Genesis": 5, "Nature's Majesty": 2, "Nature's Reach": 2, "Ferocity": 5, "Furor": 3, "Feral Swiftness": 2, "Feral Charge": 1, "Shredding Attacks": 3, "Sharpened Claws": 2, "Blood Frenzy": 2, "Savage Fury": 2, "Natural Instinct": 2, "Predatory Discipline": 1, "Predatory Strikes": 3, "Rend and Tear": 4, "Leader of the Pack": 1, "Heart of the Wild": 5, "Shifting Power": 1}, C1 = {"Naturalist": 5, "Genesis": 5, "Nature's Majesty": 2, "Nature's Reach": 2, "Ferocity": 5, "Feral Instinct": 3, "Thick Hide": 3, "Feral Swiftness": 2, "Feral Charge": 1, "Sharpened Claws": 2, "Savage Fury": 2, "Lacerate": 1, "Natural Instinct": 2, "Predatory Discipline": 1, "Predatory Strikes": 3, "Rend and Tear": 4, "Leader of the Pack": 1, "Primal Bite": 1, "Heart of the Wild": 5, "Shifting Power": 1};
const T0 = {"Naturalist": 5, "Ferocity": 5, "Feral Instinct": 3, "Thick Hide": 3, "Feral Swiftness": 2, "Feral Charge": 1, "Shredding Attacks": 3, "Sharpened Claws": 2, "Savage Fury": 2, "Lacerate": 1, "Natural Instinct": 2, "Predatory Discipline": 1, "Predatory Strikes": 3, "Rend and Tear": 5, "Natural Reaction": 5, "Leader of the Pack": 1, "Primal Bite": 1, "Heart of the Wild": 5, "Shifting Power": 1}, T1 = {"Naturalist": 5, "Genesis": 5, "Nature's Majesty": 2, "Nature's Reach": 2, "Ferocity": 5, "Thick Hide": 3, "Feral Swiftness": 2, "Feral Charge": 1, "Shredding Attacks": 3, "Sharpened Claws": 2, "Savage Fury": 2, "Lacerate": 1, "Natural Instinct": 2, "Predatory Discipline": 1, "Predatory Strikes": 3, "Rend and Tear": 5, "Leader of the Pack": 1, "Heart of the Wild": 5, "Shifting Power": 1};
module.exports = {
 cls: "druid", spec: "Feral", slug: "feral", tree: 1, role: "Tank or Melee DPS",
 blurb: "A shapeshifter: a cat that builds combo points into Rip and Ferocious Bite, or a bear that tanks with Primal Bite, Lacerate and Maul, and can swap between the two.",
 difficulty: 3,
 strengths: ["Can deal damage or tank in the same raid", "Leader of the Pack crit for the raid", "Weapon damage now counts"],
 weaknesses: ["Little cleave as a cat", "Shred needs you behind the target"],
 activities: [{
  id: "raiding", name: "Raid DPS (Cat)", format: "dps", verified: "2026-12-31", patch: "1.60.1", level: "60",
  title: "Feral Druid Cat DPS Build and Rotation",
  desc: "The Feral Druid cat DPS build and rotation for WoW Forever: Mono Cat and Cat / Bear Hybrid builds explained, Rake, Shred, Rip and Ferocious Bite, Shifting Power, energy rules and AoE.",
  intro: "Build combo points with Shred (or Claw), keep Rake and Rip up, Ferocious Bite when Rip has time left and you have the energy, and use Shifting Power to turn mana into energy. Weapon damage now counts for your paws.",
  builds: [{
   id: "mono-cat", name: "Mono Cat / Pure Dps", def: true, levels: "60", diff: 3,
   summary: "32 Feral with Shredding Attacks, Blood Frenzy and Furor, 10 Restoration for Heart of the Wild and Naturalist, 9 Balance for Genesis, Nature's Majesty and Nature's Reach.",
   pros: ["The most cat damage", "Blood Frenzy gives extra combo points on crits"],
   cons: ["Cannot off-tank well"],
   talents: C0,
   order: [["Ferocity", 5], ["Furor", 3], ["Feral Swiftness", 2], ["Shredding Attacks", 3], ["Savage Fury", 2], ["Feral Charge", 1], ["Sharpened Claws", 2], ["Predatory Strikes", 3], ["Predatory Discipline", 1], ["Blood Frenzy", 2], ["Natural Instinct", 2], ["Leader of the Pack", 1], ["Rend and Tear", 4], ["Shifting Power", 1], ["Heart of the Wild", 5], ["Genesis", 5], ["Nature's Majesty", 2], ["Nature's Reach", 2], ["Naturalist", 5]],
   why: pick(C0)
  }, {
   id: "hybrid", name: "Cat / Bear Hybrid", levels: "60", diff: 3,
   summary: "Trades Shredding Attacks, Blood Frenzy and Furor for Lacerate, Primal Bite, Feral Instinct and Thick Hide. About 95% as good at both jobs.",
   pros: ["Can off-tank when needed"],
   cons: ["Less cat damage; Claw is the builder"],
   talents: C1,
   order: [["Ferocity", 5], ["Feral Swiftness", 2], ["Feral Instinct", 3], ["Savage Fury", 2], ["Feral Charge", 1], ["Sharpened Claws", 2], ["Lacerate", 1], ["Predatory Strikes", 3], ["Predatory Discipline", 1], ["Leader of the Pack", 1], ["Natural Instinct", 2], ["Thick Hide", 2], ["Rend and Tear", 4], ["Thick Hide", 1], ["Primal Bite", 1], ["Shifting Power", 1], ["Heart of the Wild", 5], ["Naturalist", 5], ["Genesis", 5], ["Nature's Majesty", 2], ["Nature's Reach", 2]],
   why: pick(C1)
  }],
  sections: [
   {id: "opener", t: "Boss Opener", type: "steps", q: 1, items: [
    {a: "Prowl", t: "Get behind the boss."},
    {a: "Ravage", t: "From Prowl."},
    {a: "Faerie Fire", t: "If it is assigned to you."},
    {a: "Rake", t: "Then build combo points."},
    {a: "Rip", t: "Once you have the points. Then follow the priority."}
   ]},
   {id: "st", t: "Single-Target Priority (Mono Cat)", type: "prio", q: 1, items: [
    {a: "Faerie Fire", w: "If assigned", t: "Keep it up."},
    {a: "Rip", w: "5 combo points", t: "When it is missing or about to run out and the target will live long enough. Use it at 4 if it would fall off otherwise."},
    {a: "Ferocious Bite", w: "5 points, Rip 3+ sec left", t: "With about 70 Energy, or 40 with Clearcasting. If the target is about to die, use it right away."},
    {a: "Shifting Power", w: "About 50 Energy or less", t: "On cooldown, so none of the 40 Energy goes to waste."},
    {a: "Shred", w: "Clearcasting", t: "When it is free and you are below 5 points."},
    {a: "Rake", w: "Runs out", t: "If the target will live long enough. If you recast it early, you lose the ticks that were left."},
    {a: "Shred", w: "Below 5 combo points", t: "Your builder, from behind the boss. Claw if you can't get behind. At 5 points, save your Energy for Ferocious Bite or Rip."}
   ]},
   {id: "st2", t: "Single-Target Priority (Hybrid)", type: "prio", items: [
    {a: "Faerie Fire", w: "Not on target"},
    {a: "Shifting Power", w: "About 50 energy or less"},
    {a: "Shred", w: "Omen of Clarity proc"},
    {a: "Rip", w: "Not on target"},
    {a: "Rake", w: "Not on target"},
    {a: "Claw", w: "Spare energy", t: "Ferocious Bite only at 5 points with 70 energy (35 with Clearcasting) and at least 4 sec left on Rip."}
   ]},
   {id: "aoe", t: "AoE", type: "prio", q: 1, items: [
    {a: "Shifting Power", w: "About 50 energy or less"},
    {a: "Rip", w: "Priority kill target", t: "5 combo points."},
    {a: "Rake", w: "Targets without it", t: "On as many targets as you can."},
    {a: "Shred", w: "Rake on everything", t: "Claw for the Hybrid build. Rip when you reach 5 points while waiting on Rake."}
   ]},
   {id: "stats", t: "Stats", type: "stats", items: [
    {t: "4% hit from gear", x: "Nature's Reach gives the other 4%. Expertise caps at 6.5%."},
    {t: "Weapon DPS, Strength, Agility", x: "Paw damage now uses your weapon DPS. Then critical chance and haste."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Ferocious Bite as soon as you have the points", x: "It hits harder with extra Energy, and Rip has to stay up first."},
    {t: "Overwriting Rake", x: "Let it run out first."},
    {t: "Standing in front of the boss", x: "You get cleaved and parries speed up the boss's attacks on the tank."},
    {t: "Overcapping energy with Shifting Power", x: "Use it at about 50 energy or less."}
   ]}
  ],
  links: [["bis/druid/feral-cat", "Feral Cat Druid BiS Gear"], ["ench/druid/feral-cat", "Feral Cat Druid Enchants"], ["cons/druid", "Druid Consumables"], ["raids/bd", "Barrow Deeps Raid Guide"], ["raids/hs", "Hyjal Summit Raid Guide"]],
  sources: [
   ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/druid", "2026-12-21"],
   ["Method: Feral Druid DPS talents", "https://www.method.gg/wow-forever/class-guides/feral-dps-druid/talents", "2026-12-02"],
   ["Method: Feral Druid DPS rotation", "https://www.method.gg/wow-forever/class-guides/feral-dps-druid/rotation-and-playstyle", "2026-12-02"]
  ]
 }, {
  id: "tanking", name: "Raid Tanking (Bear)", format: "tank", verified: "2026-12-31", patch: "1.60.1", level: "60",
  title: "Feral Druid Bear Tank Build and Rotation",
  desc: "The Feral Druid bear tank build and rotation for WoW Forever: Main Bear and Single Target builds explained, Primal Bite, Lacerate stacks, Maul, Swipe and defensive cooldowns.",
  intro: "Keep Primal Bite on cooldown, hold 5 Lacerate stacks, keep Faerie Fire and Demoralizing Roar on the boss, and dump extra rage into Maul. Rage is close to endless on raid bosses now.",
  builds: [{
   id: "main-bear", name: "Main Bear Spec", def: true, levels: "60", diff: 2,
   summary: "41 Feral with Thick Hide, Natural Reaction, Feral Instinct, Lacerate and Primal Bite, 10 Restoration for Heart of the Wild and Naturalist. Handles every kind of tank fight and still does good cat damage.",
   pros: ["Best survival", "Works for single target, tank swaps and packs"],
   cons: ["Less cat damage than a DPS build"],
   talents: T0,
   order: [["Heart of the Wild", 5], ["Naturalist", 5], ["Ferocity", 5], ["Feral Swiftness", 2], ["Feral Instinct", 3], ["Thick Hide", 3], ["Sharpened Claws", 2], ["Feral Charge", 1], ["Savage Fury", 2], ["Shredding Attacks", 3], ["Predatory Strikes", 3], ["Lacerate", 1], ["Predatory Discipline", 1], ["Natural Instinct", 2], ["Leader of the Pack", 1], ["Rend and Tear", 5], ["Primal Bite", 1], ["Shifting Power", 1], ["Natural Reaction", 5]],
   why: pick(T0)
  }, {
   id: "single-target", name: "Single Target Only Optimized Spec", levels: "60", diff: 3,
   summary: "Trades Feral Instinct, Natural Reaction and Primal Bite for Balance talents. Lacerate's buff to full weapon damage makes skipping Primal Bite a net gain on one target.",
   pros: ["High single-target damage as an off-spec that can still take hits"],
   cons: ["Not meant as your main tanking spec", "Weak on packs"],
   talents: T1,
   order: [["Heart of the Wild", 5], ["Naturalist", 5], ["Genesis", 5], ["Nature's Majesty", 2], ["Nature's Reach", 2], ["Ferocity", 5], ["Feral Swiftness", 2], ["Thick Hide", 3], ["Shredding Attacks", 3], ["Savage Fury", 2], ["Feral Charge", 1], ["Sharpened Claws", 2], ["Predatory Discipline", 1], ["Lacerate", 1], ["Predatory Strikes", 3], ["Leader of the Pack", 1], ["Natural Instinct", 2], ["Rend and Tear", 5], ["Shifting Power", 1]],
   why: pick(T1)
  }],
  sections: [
   {id: "prepull", t: "Before the Pull", type: "steps", q: 1, items: [
    {a: ["Mark of the Wild", "Thorns"], t: "Buffs first."},
    {a: "Dire Bear Form", t: "You can't parry or block, so your armor, health and dodge keep you alive."},
    {a: "Enrage", t: "About 10 sec before the pull, for Rage. It lowers your base armor by 16% for 10 sec, so don't press it while a boss is hitting you."},
    {a: "Maul", t: "Queue it for the first swing."},
    {a: "Feral Charge", t: "Then Faerie Fire and Demoralizing Roar."}
   ]},
   {id: "st", t: "Single-Target Priority", type: "prio", q: 1, items: [
    {a: "Lacerate", w: "5 stacks, 3 sec or less left", t: "If they fall off, you have to build all 5 again."},
    {a: "Faerie Fire", w: "Not on target", t: "Keep it up. It lowers the boss's armor."},
    {a: "Demoralizing Roar", w: "If assigned", t: "Keep it up."},
    {a: "Primal Bite", w: "Ready", t: "On cooldown."},
    {a: "Lacerate", w: "Filler", t: "Builds your 5 stacks, then fills."},
    {a: "Maul", w: "Above about 35 Rage", t: "It replaces your next swing, so it runs alongside everything else."}
   ]},
   {id: "aoe", t: "Packs", type: "prio", q: 1, items: [
    {a: "Faerie Fire", w: "Not on the main target"},
    {a: "Primal Bite", w: "Ready", t: "2 targets only."},
    {a: "Demoralizing Roar", w: "Not applied"},
    {a: "Lacerate", w: "2 targets", t: "Tab between them."},
    {a: "Swipe", w: "3+ targets", t: "Your filler."},
    {a: "Maul", w: "Above 35 rage"}
   ]},
   {id: "taunt", t: "Taunts and Tank Swaps", type: "list", q: 1, items: [
    {a: "Growl", t: "Your taunt. It does nothing if the target is already on you. On tank swaps, use it when your raid calls it."},
    {a: "Primal Bite", t: "Right after Growl, to keep the target."},
    {a: "Challenging Roar", t: "Pulls everything nearby for 6 sec."},
    {t: "As the off-tank, keep Lacerate up and hold Maul and Primal Bite if you get close to the other tank's threat. Some bosses need you second on threat."}
   ]},
   {id: "cds", t: "Defensive Cooldowns", type: "cards", q: 1, items: [
    {t: "Barkskin", a: ["Barkskin"], x: "Now usable in forms. 20% less physical damage for 15 sec. 1 min cooldown, so use it early and often, and before a dangerous ability."},
    {t: "Frenzied Regeneration", a: ["Frenzied Regeneration"], x: "Turns up to 10 Rage a second into health for 10 sec, 1% per Rage. You need that Rage for threat, and it won't save you from one huge hit."}
   ]},
   {id: "stats", t: "Stats", type: "stats", items: [
    {t: "Armor and Stamina", x: "Your top stats."},
    {t: "Defense to 440", x: "Fewer critical hits against you. Then Agility and dodge."},
    {t: "4% hit from gear", x: "Nature's Reach gives the other 4%."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Maul at low Rage", x: "You then miss Lacerate or Primal Bite, your main threat."},
    {t: "Letting 5 Lacerate stacks fall off", x: "Rebuilding costs threat and damage."},
    {t: "Missing Primal Bite", x: "It is your strongest attack."},
    {t: "Saving Barkskin forever", x: "Use it often unless the fight needs it for a set mechanic."}
   ]}
  ],
  links: [["bis/druid/feral", "Feral Bear Druid BiS Gear"], ["ench/druid/feral", "Feral Bear Druid Enchants"], ["cons/druid", "Druid Consumables"], ["raids/bd", "Barrow Deeps Raid Guide"], ["raids/hs", "Hyjal Summit Raid Guide"]],
  sources: [
   ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/druid", "2026-12-21"],
   ["Method: Feral Druid Tank talents", "https://www.method.gg/wow-forever/class-guides/feral-tank-druid/talents", "2026-12-11"],
   ["Method: Feral Druid Tank rotation", "https://www.method.gg/wow-forever/class-guides/feral-tank-druid/rotation-and-playstyle", "2026-12-11"]
  ]
 }]
};
/* leveling (Method Druid leveling guide: exact points + level order from its talent calculators) */
;(() => {const M = module.exports;
 const T1 = {"Ferocity":5,"Furor":5,"Feral Swiftness":2,"Sharpened Claws":2,"Savage Fury":2,"Feral Charge":1,"Blood Frenzy":2,"Predatory Strikes":3,"Leader of the Pack":1,"Predatory Discipline":1,"Natural Instinct":2,"Rend and Tear":5,"Shifting Power":1,"Genesis":5,"Nature's Reach":2,"Nature's Majesty":2,"Heart of the Wild":5,"Naturalist":5};
 const T2 = {"Ferocity":5,"Thick Hide":3,"Feral Instinct":3,"Feral Swiftness":2,"Feral Charge":1,"Savage Fury":2,"Sharpened Claws":2,"Lacerate":1,"Predatory Discipline":1,"Leader of the Pack":1,"Natural Instinct":2,"Predatory Strikes":3,"Rend and Tear":5,"Primal Bite":1,"Shifting Power":1,"Natural Reaction":4,"Heart of the Wild":5,"Genesis":5,"Nature's Majesty":2,"Nature's Reach":2};
 M.activities.push({
  id: "leveling", name: "Leveling", format: "level", verified: "2026-12-21", patch: "1.60.1", level: "10-60",
  title: "Feral Druid Leveling Build and Talent Order",
  desc: "The Feral Druid leveling builds for WoW Forever: a damage build for solo questing and a Bear/Cat hybrid build for tanking dungeons, every talent point in order and what to press at each level.",
  intro: "Feral is the fastest and most popular way to level a Druid: Bear Form from level 10, Cat Form from 20, and you heal yourself between pulls. Train every even level from 4 for new spell ranks.",
  builds: [{
   id: "damage", name: "Damage-Focused Feral Leveling Build", def: true, levels: "10-60", diff: 2, for: "Solo leveling as Cat",
   summary: "32 points in Feral for Ferocity, Feral Swiftness, Savage Fury, Leader of the Pack, Predatory Strikes, Rend and Tear and Shifting Power, 9 in Balance for Nature's Majesty and Nature's Reach, 10 in Restoration for Heart of the Wild and Naturalist.",
   pros: ["Fastest Druid leveling build", "Fast Cat Form travel", "Heals itself between pulls"],
   cons: ["No tanking talents"],
   talents: T1,
   order: [["Ferocity",5],["Furor",3],["Feral Swiftness",2],["Sharpened Claws",2],["Savage Fury",2],["Feral Charge",1],["Blood Frenzy",2],["Predatory Strikes",3],["Leader of the Pack",1],["Predatory Discipline",1],["Natural Instinct",2],["Furor",1],["Rend and Tear",5],["Shifting Power",1],["Furor",1],["Genesis",5],["Nature's Reach",2],["Nature's Majesty",2],["Heart of the Wild",5],["Naturalist",5]],
   why: pick(T1),
   note: "Method's recommended build for solo leveling."
  }, {
   id: "hybrid", name: "Hybrid Feral Leveling Build", levels: "10-60", diff: 2, for: "Tanking dungeons while leveling",
   summary: "37 points in Feral with Thick Hide, Feral Instinct, Lacerate, Primal Bite and Natural Reaction for Bear tanking, still with Cat damage talents, 9 in Balance and 5 in Restoration.",
   pros: ["Tank dungeons as Bear", "Still quests well as Cat"],
   cons: ["Less Cat damage than the damage build"],
   talents: T2,
   order: [["Ferocity",5],["Thick Hide",3],["Feral Instinct",3],["Feral Swiftness",2],["Feral Charge",1],["Savage Fury",2],["Sharpened Claws",2],["Lacerate",1],["Predatory Discipline",1],["Leader of the Pack",1],["Natural Instinct",2],["Predatory Strikes",3],["Rend and Tear",4],["Primal Bite",1],["Shifting Power",1],["Rend and Tear",1],["Natural Reaction",4],["Heart of the Wild",5],["Genesis",5],["Nature's Majesty",2],["Nature's Reach",2]],
   why: pick(T2),
   note: "Method's tank-oriented leveling build."
  }],
  sections: [
   {id: "phases", t: "What to Press at Your Level", type: "phases", q: 1, items: [
    {from: 1, to: 9, t: "Caster", items: [
     {a: "Wrath", t: "Your main spell."},
     {a: "Moonfire", lv: 4, t: "Keep it on the target."},
     {a: "Rejuvenation", lv: 4, t: "Keep your health up. Auto attack when you run out of mana."}
    ]},
    {from: 10, to: 19, t: "Bear Form", items: [
     {a: "Wrath", t: "Twice as the mob runs in, then Moonfire."},
     {a: "Bear Form", lv: 10, t: "When the mob reaches you (level 10 class quest)."},
     {a: "Enrage", lv: 12, t: "For Rage."},
     {a: "Demoralizing Roar", t: "Less melee damage from nearby mobs."},
     {a: "Maul", t: "Until it dies."}
    ]},
    {from: 20, to: 29, t: "Cat Form", items: [
     {a: "Prowl", lv: 20, t: "Stealth to open."},
     {a: "Shred", lv: 20, t: "Open from behind."},
     {a: "Faerie Fire", t: "Less armor on the target."},
     {a: "Rake", lv: 24, t: "Then Claw to build combo points."},
     {a: "Rip", t: "If the target lives through the bleed; otherwise Ferocious Bite."}
    ]},
    {from: 30, to: 60, t: "Ravage and Shifting Power", items: [
     {a: "Ravage", lv: 32, t: "Open from Prowl (or skip Prowl and open with Rake when chain pulling)."},
     {a: "Faerie Fire", t: "Then Rake."},
     {a: "Claw", t: "Build to 5 combo points."},
     {a: "Ferocious Bite", t: "Finish."},
     {a: "Shifting Power", lv: 44, t: "Below 50 Energy. Not too often, or you lack mana to heal between pulls."}
    ]}
   ]},
   {id: "aoe", tab: "AoE", t: "More Than One Mob", type: "list", q: 1, items: [
    {a: "Bear Form", t: "Switch when a pull gets dangerous."},
    {a: "Demoralizing Roar", t: "First, then Swipe."},
    {a: "Swipe", t: "Hits several mobs."},
    {a: "Entangling Roots", t: "Keep an extra mob away."},
    {a: "Nature's Grasp", t: "A chance to root attackers so you can escape."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Skipping the trainer", x: "New ranks come every even level from 4."},
    {t: "Overusing Shifting Power", x: "It costs mana you need for healing between pulls."}
   ]}
  ],
  links: [["rot/druid/feral/raiding", "Feral Cat Raid Build"], ["rot/druid/feral/tanking", "Feral Bear Tanking"], ["rot/druid/balance/leveling", "Balance Druid Leveling"], ["classes/druid", "Druid Gold Guides"]],
  sources: [["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/druid", "2026-12-21"], ["Method: Druid leveling guide and talents", "https://www.method.gg/wow-forever/wow-forever-druid-leveling-guide-and-talents", "2026-11-29"]]
 });})();
