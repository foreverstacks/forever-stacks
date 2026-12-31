// Beast Mastery Hunter: leveling 1-60. Verified 2026-12-21 against Forever client data (ability levels, talent grid) and live tooltips.
// Build and level order: Wowhead BM leveling guide (Dec 17, 31/16/4), cross-checked with Icy Veins BM leveling (Nov 16).
const RT = {"Deadly Aspects":5,"Focused Fire":2,"Improved Revive Pet":2,"Endurance Training":1,"Bestial Swiftness":1,"Unleashed Fury":5,"Summon Hawk":1,"Ferocity":5,"Intimidation":1,"Bestial Discipline":2,"Frenzy":5,"Bestial Wrath":1,"Lethal Attacks":5,"Careful Aim":5,"Hawk Eye":3,"Rapid Killing":2,"Trueshot Aura":1,"Mortal Shots":4};
module.exports = {
 cls: "hunter", spec: "Beast Mastery", slug: "beast-mastery", tree: 0, role: "Ranged DPS",
 blurb: "Your pet does much of the damage and takes the hits. In Forever, Summon Hawk adds two hawks that attack alongside it.",
 difficulty: 1,
 strengths: ["The safest leveling spec: the pet tanks while you shoot", "Summon Hawk and Bestial Wrath for strong burst", "Feign Death resets fights that go wrong"],
 weaknesses: ["Ammo and pet food fill your bags", "A dead pet slows you down a lot", "Cannot shoot within 8 yards"],
 activities: [{
  id: "leveling", name: "Leveling", format: "level", verified: "2026-12-21", patch: "1.60.1", level: "1 to 60",
  title: "Beast Mastery Hunter Leveling Build and Guide",
  desc: "Level a Beast Mastery Hunter 1-60 in WoW Forever: talents level by level, what to press at every level as new abilities unlock, pet care, Summon Hawk, mana and how to stay alive.",
  intro: "Beast Mastery puts most of the damage on your pet, so a mistake costs less. Your rotation changes as you level: pick your level below and the talents, the tree and the priority all update to what you can use right now.",
  builds: [{
   id: "bm-leveling", name: "BM Leveling", def: true, levels: "10 to 60", diff: 1,
   summary: "All 31 points in Beast Mastery first for a stronger pet, hawks and Bestial Wrath, then 16 in Marksmanship and 4 in Survival.",
   pros: ["Stronger pet every level", "Summon Hawk from level 25", "No respec needed on the way"],
   cons: ["Your own damage rises late (Marksmanship points come after 40)"],
   talents: {"Deadly Aspects":5,"Endurance Training":3,"Focused Fire":2,"Bestial Swiftness":1,"Unleashed Fury":5,"Ferocity":5,"Summon Hawk":1,"Intimidation":1,"Bestial Discipline":2,"Frenzy":5,"Bestial Wrath":1,
    "Lethal Attacks":5,"Careful Aim":5,"Improved Stings":3,"Rapid Killing":2,"Trueshot Aura":1,"Improved Tracking":4},
   order: [["Deadly Aspects",5],["Focused Fire",2],["Endurance Training",3],["Bestial Swiftness",1],["Unleashed Fury",4],["Summon Hawk",1],["Unleashed Fury",1],["Ferocity",3],["Intimidation",1],["Bestial Discipline",2],["Ferocity",2],["Frenzy",5],["Bestial Wrath",1],["Lethal Attacks",5],["Careful Aim",5],["Improved Stings",3],["Rapid Killing",2],["Trueshot Aura",1],["Improved Tracking",4]],
   milestones: {10: "First talent point: Deadly Aspects. Tame your first pet now.", 25: "Summon Hawk: two hawks join every fight.", 30: "Intimidation: a pet stun with high threat.", 31: "Bestial Discipline: half your mana regeneration continues while casting.", 40: "Bestial Wrath: +50% pet damage for 18 sec every 2 min.", 46: "Careful Aim: Intellect now adds attack power.", 56: "Trueshot Aura for you and your group."},
   why: {
    "Deadly Aspects": ["core", "With Aspect of the Hawk on, Auto Shot can give 30% ranged attack speed for 12 sec."],
    "Focused Fire": ["core", "+2% damage for you and your pet while the pet is out."],
    "Endurance Training": ["flex", "+9% health and armor for your pet at 3 points.", "Pathfinding or Improved Revive Pet are fine too: these 3 points only unlock the next row."],
    "Bestial Swiftness": ["flex", "Your pet runs 30% faster, so it reaches mobs before they reach you."],
    "Unleashed Fury": ["core", "+15% damage from your pet and your hawks."],
    "Summon Hawk": ["core", "A hawk that attacks for 18 sec; up to 2 at once. Shares its 6 sec cooldown with Arcane Shot."],
    "Ferocity": ["core", "+10% critical chance for your pet and hawks. Pet critical hits trigger Frenzy."],
    "Intimidation": ["core", "Your pet's next hit stuns for 3 sec and causes high threat. Use it to keep a mob on the pet or stop a caster."],
    "Bestial Discipline": ["core", "Your pet regains focus faster, and 50% of your mana regeneration continues while you cast. Less drinking."],
    "Frenzy": ["core", "Pet critical hits give it 30% attack speed for 8 sec."],
    "Bestial Wrath": ["core", "+50% pet damage for 18 sec, 2 min cooldown. Use it on elites and tough fights."],
    "Lethal Attacks": ["core", "+5% critical chance on all your attacks."],
    "Careful Aim": ["core", "Attack power equal to 100% of your Intellect. Your pet gains part of your attack power too."],
    "Improved Stings": ["core", "+20% Serpent Sting damage."],
    "Rapid Killing": ["flex", "Rapid Fire every 3 min instead of 5, and a 20% stronger shot after a kill.", "Any 2 points that reach Trueshot Aura work."],
    "Trueshot Aura": ["core", "Ranged attack power for you and your group."],
    "Improved Tracking": ["flex", "+4% damage to the creature type you are tracking. Track Beasts or Humanoids while you quest.", "At 60, raid builds move these 4 points into Mortal Shots."]
   },
   respec: "No respec needed while leveling. At 60, the raid build is the same except the 4 points in Improved Tracking move to Mortal Shots."
  }],
  sections: [
   {id: "phases", t: "What to Press at Your Level", type: "phases", q: 1, items: [
    {from: 1, to: 9, t: "Before Your Pet", items: [
     {a: "Hunter's Mark", lv: 6, t: "From 6: mark the target first."},
     {a: "Serpent Sting", lv: 4, t: "From 4: Serpent Sting while you are at range."},
     {a: "Arcane Shot", lv: 6, t: "From 6: on cooldown."},
     {a: "Raptor Strike", t: "When the mob reaches you. Use Aspect of the Monkey for extra dodge in melee."},
     {a: "Concussive Shot", lv: 8, t: "From level 8: slow a mob so you get a few more shots."}]},
    {from: 10, to: 19, t: "Your First Pet", items: [
     {a: "Call Pet", t: "Tame a pet at 10. Cats and raptors deal the most damage; carrion birds weaken what they fight."},
     {a: "Aspect of the Hawk", t: "Your aspect for every fight."},
     {a: "Hunter's Mark", t: "Mark, send the pet, let it hit a few times before you shoot."},
     {a: "Serpent Sting", t: "On mobs that will live long enough to take its damage."},
     {a: "Arcane Shot", t: "On cooldown."},
     {a: "Mend Pet", lv: 12, t: "From 12: heal the pet when it drops below half health."},
     {a: "Multi-Shot", lv: 18, t: "From 18: on 2 or 3 mobs at once."}]},
    {from: 20, to: 24, t: "Aimed Shot and Traps", items: [
     {a: "Hunter's Mark", t: "Mark and send the pet."},
     {a: "Serpent Sting", t: "On mobs that live 15 sec or more."},
     {a: "Aimed Shot", t: "New at 20: a 2 sec cast. Use it while the pet holds the mob. It shares its cooldown with Multi-Shot."},
     {a: "Arcane Shot", t: "On cooldown."},
     {a: "Freezing Trap", t: "Freeze an add while you kill the first mob."},
     {a: "Aspect of the Cheetah", t: "For travel only: you are dazed if you take damage."}]},
    {from: 25, to: 39, t: "Hawks Join the Fight", items: [
     {a: "Hunter's Mark", t: "Mark and send the pet."},
     {a: "Serpent Sting", t: "Keep it on mobs that live long."},
     {a: "Summon Hawk", t: "Keep two hawks out. Each lasts 18 sec."},
     {a: "Arcane Shot", t: "Only while both hawks are out: it shares their cooldown."},
     {a: "Aimed Shot", t: "On cooldown."},
     {a: "Rapid Fire", lv: 26, t: "From 26: on elites or when a fight goes long."},
     {a: "Feign Death", lv: 30, t: "From 30: drop all threat when a pull goes wrong."},
     {a: "Intimidation", lv: 30, t: "From 30: stun a caster or lock a mob onto the pet."}]},
    {from: 40, to: 60, t: "Bestial Wrath", items: [
     {a: "Hunter's Mark", t: "Mark and send the pet."},
     {a: "Bestial Wrath", t: "On elites and harder fights: +50% pet damage for 18 sec."},
     {a: "Serpent Sting", t: "Keep it on mobs that live long."},
     {a: "Summon Hawk", t: "Two hawks out."},
     {a: "Aimed Shot", t: "On cooldown."},
     {a: "Arcane Shot", t: "While both hawks are out."},
     {a: "Volley", t: "From 40: on big packs that your pet holds. 30 sec cooldown."}]}
   ]},
   {id: "pet", t: "Pet Care", type: "list", q: 1, items: [
    {a: "Mend Pet", t: "Heal the pet in fights, not your own health bar. A dead pet costs far more time than a heal."},
    {a: "Feed Pet", t: "Keep it happy: an unhappy pet deals less damage."},
    {a: "Revive Pet", t: "A 10 sec cast that costs all your base mana. Avoid it by watching the pet."},
    {t: "Every 10 levels or so, tame a pet with higher ranks of Bite and Claw to teach them to your main pet."}
   ]},
   {id: "aoe", t: "More Than One Mob", type: "list", items: [
    {a: "Freezing Trap", t: "Two mobs: freeze one, kill the other."},
    {a: "Multi-Shot", t: "Three mobs on your pet: Multi-Shot on cooldown."},
    {a: "Explosive Trap", t: "From 34: for packs that run to you. 30 sec cooldown."},
    {a: "Volley", t: "From 40: for packs your pet holds in one place."},
    {t: "Pull with care: big packs split between you and the pet, and you cannot shoot what is inside 8 yards."}
   ]},
   {id: "mana", t: "Mana and Downtime", type: "list", items: [
    {a: "Bestial Discipline", t: "From 31, half your mana regeneration continues while you cast."},
    {a: "Serpent Sting", t: "Skip it on mobs that die in a few seconds: it costs mana and they die before it pays off."},
    {t: "Drink while your pet finishes the last mob of a pull. Buy ammo and pet food in every town."}
   ]},
   {id: "safe", t: "Staying Alive", type: "list", q: 1, items: [
    {a: "Feign Death", t: "From 30: drop combat when too many mobs come."},
    {a: "Frost Trap", t: "From 28: slows everything around it by 60% so you can get back to range."},
    {a: "Wing Clip", t: "Slows a mob that reaches you by 60% so you can step back out of the 8 yard dead zone."},
    {a: "Disengage", t: "Lowers your threat on the mob in melee so it goes back to your pet."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Shooting before the pet has threat", x: "Let the pet hit a few times first, or the mob runs to you."},
    {t: "Letting the pet die", x: "Mend Pet early. Reviving takes a long cast and all your base mana."},
    {t: "Arcane Shot instead of Summon Hawk", x: "They share a cooldown. Two hawks first, then Arcane Shot."},
    {t: "Standing too close", x: "Inside 8 yards you cannot shoot. Step back or slow the mob."},
    {t: "Running out of ammo or pet food", x: "Restock in every town you pass."}
   ]}
  ],
  links: [["bis/hunter/beast-mastery", "Beast Mastery Hunter BiS Gear"], ["classes/hunter/beast-mastery", "Beast Mastery Hunter Gold Farms"], ["atlas", "Farm Spots by Level"], ["prof/skinning", "Skinning Guide"]],
  sources: [
   ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/hunter", "2026-12-21"],
   ["Wowhead: Beast Mastery Hunter leveling guide", "https://www.wowhead.com/forever/guide/classes/hunter/beast-mastery/dps-leveling-tips", "2026-12-17"],
   ["Wowhead: Beast Mastery Hunter talent builds", "https://www.wowhead.com/forever/guide/classes/hunter/beast-mastery/talent-builds-pve-dps", "2026-12-17"],
   ["Icy Veins: Beast Mastery Hunter leveling", "https://www.icy-veins.com/wow-forever/beast-mastery-hunter-leveling", "2026-11-16"]
  ]
 }, {
  id: "raiding", name: "Raid DPS", format: "dps", verified: "2026-12-31", patch: "1.60.1", level: "60",
  title: "Beast Mastery Hunter Raid DPS Build and Rotation",
  desc: "The Beast Mastery Hunter raid build and rotation for WoW Forever: the 31/20 talents explained, Serpent Sting, Summon Hawk, Aimed Shot and Multi-Shot priority, Bestial Wrath and Rapid Fire, and mana tips.",
  intro: "Beast Mastery has no fixed rotation: you press what is off cooldown while Auto Shot keeps firing. The real skill is mana, since a careless Beast Mastery hunter runs dry long before the boss dies. Your pet and two hawks do a big share of the damage.",
  builds: [{
   id: "optimal", name: "Optimal Beast Mastery", def: true, levels: "60", diff: 2,
   summary: "31 points in Beast Mastery for Summon Hawk, Intimidation, Frenzy and Bestial Wrath, 20 in Marksmanship for Lethal Attacks, Careful Aim, Rapid Killing and Mortal Shots.",
   pros: ["Bestial Wrath every 2 min", "Two hawks and a pet doing damage", "Bestial Discipline helps your mana"],
   cons: ["Mana is tight if you press everything"],
   talents: RT,
   order: [["Deadly Aspects",5],["Focused Fire",2],["Improved Revive Pet",2],["Endurance Training",1],["Bestial Swiftness",1],["Unleashed Fury",4],["Summon Hawk",1],["Unleashed Fury",1],["Ferocity",3],["Intimidation",1],["Ferocity",2],["Bestial Discipline",2],["Frenzy",5],["Bestial Wrath",1],["Lethal Attacks",5],["Careful Aim",5],["Hawk Eye",3],["Rapid Killing",2],["Trueshot Aura",1],["Mortal Shots",4]],
   why: {
    "Deadly Aspects": ["core", "With Aspect of the Hawk, Auto Shot has a 10% chance to give 30% ranged attack speed for 12 sec."],
    "Focused Fire": ["core", "+2% damage for you and your pet while the pet is out."],
    "Improved Revive Pet": ["flex", "Faster, cheaper Revive Pet. A path point."],
    "Endurance Training": ["flex", "A little more pet health and armor. Add more if your pet keeps dying."],
    "Bestial Swiftness": ["flex", "+30% pet movement speed, so it reaches targets sooner."],
    "Unleashed Fury": ["core", "+15% pet and hawk damage."],
    "Summon Hawk": ["core", "A hawk attacks for 18 sec, up to 2 at once. Shares a cooldown with Arcane Shot: keep 2 hawks up."],
    "Ferocity": ["core", "+10% critical chance for your pet and hawks. Pet crits trigger Frenzy."],
    "Intimidation": ["core", "Your pet stuns for 3 sec with a guaranteed critical hit and high threat. Use it to keep threat on your pet."],
    "Bestial Discipline": ["core", "20% faster pet Focus and 50% of your mana regeneration continues while casting. Key for mana."],
    "Frenzy": ["core", "After a pet critical hit, 30% pet attack speed for 8 sec."],
    "Bestial Wrath": ["core", "Your pet deals 50% more damage for 18 sec, 2 min cooldown."],
    "Lethal Attacks": ["core", "+5% critical chance with all attacks."],
    "Careful Aim": ["core", "Attack power equal to 100% of your Intellect."],
    "Hawk Eye": ["core", "+6 yards range, so enemies have further to run before they reach you."],
    "Rapid Killing": ["core", "Rapid Fire 2 min sooner, and kills empower your next shot by 20%."],
    "Trueshot Aura": ["flex", "+15 ranged attack power for the raid. Keep one in the raid; other hunters can move this point into Mortal Shots."],
    "Mortal Shots": ["core", "+24% critical damage on ranged abilities at 4 points."]
   }
  }],
  sections: [
   {id: "prepull", t: "Before the Pull", type: "steps", q: 1, items: [
    {t: "Feed your pet so it does full damage. Turn Growl off in raids so it doesn't pull the boss off the tank."},
    {a: "Aspect of the Hawk", t: "Your default aspect."},
    {a: "Trueshot Aura", t: "Turn it on."}
   ]},
   {id: "opener", t: "Opener", type: "steps", q: 1, items: [
    {a: "Hunter's Mark", t: "Then send your pet in."},
    {a: ["Bestial Wrath", "Rapid Fire"], t: "Together, with your racial and trinkets, once the pet is on the target."},
    {a: "Aimed Shot", t: "Then Summon Hawk, and follow the priority."}
   ]},
   {id: "st", t: "Single-Target Priority", type: "prio", q: 1, items: [
    {a: "Hunter's Mark", w: "Not on the target", t: "Keep it up."},
    {a: "Serpent Sting", w: "Not on the target", t: "On targets that will live at least 15 sec."},
    {a: "Summon Hawk", w: "Fewer than 2 hawks", t: "Keep 2 hawks out. Each one lasts 18 sec."},
    {a: "Aimed Shot", w: "Ready", t: "On cooldown. A 2 sec cast, so stand still. Shares its cooldown with Multi-Shot."},
    {a: "Arcane Shot", w: "Both hawks last 6+ sec", t: "Only with mana to spare. It shares a cooldown with Summon Hawk, so otherwise it blocks your next hawk."}
   ]},
   {id: "aoe", t: "AoE Priority", type: "prio", q: 1, items: [
    {a: "Multi-Shot", w: "2 or more enemies", t: "Replaces Aimed Shot, as they share a cooldown."},
    {a: "Summon Hawk", w: "Fewer than 2 hawks", t: "Keep 2 hawks out."},
    {a: "Explosive Trap", w: "8 or more enemies", t: "Place it first."},
    {a: "Volley", w: "8 or more enemies", t: "Then channel it."}
   ]},
   {id: "cds", t: "Cooldowns", type: "cards", q: 1, items: [
    {t: "Bestial Wrath", a: ["Bestial Wrath"], x: "Pet deals 50% more damage for 18 sec, 2 min cooldown. Use it every time it is ready."},
    {t: "Rapid Fire", a: ["Rapid Fire"], x: "40% attack speed for 15 sec, 3 min with Rapid Killing. Stack it with Bestial Wrath, racials and trinkets."},
    {t: "Intimidation", a: ["Intimidation"], x: "Your pet's next successful attack is a sure crit, 1 min cooldown. It causes high threat, so give your tank a head start."}
   ]},
   {id: "mana", t: "Managing Mana", type: "list", items: [
    {a: "Arcane Shot", t: "The first shot to stop when mana runs low."},
    {a: "Aimed Shot", t: "A lower rank also saves mana."},
    {a: "Serpent Sting", t: "Only on targets that live long enough to pay for it."},
    {a: "Bestial Discipline", t: "Keeps some regeneration going while you cast."},
    {t: "On trash your pet, hawks and Auto Shot do plenty. Use gaps to move or wait instead of spending mana."}
   ]},
   {id: "safety", t: "Staying Safe", type: "list", items: [
    {a: "Mend Pet", t: "Keep your pet alive. Call it back from bad ground and heal it when it is hurt."},
    {a: "Feign Death", t: "Drops threat, but your pet keeps attacking."},
    {a: "Frost Trap", t: "Slows enemies around it. All traps share a cooldown."},
    {a: "Disengage", t: "Lowers threat in melee range."}
   ]},
   {id: "stats", t: "Stats", type: "stats", items: [
    {t: "Agility and Intellect", x: "About equal with Careful Aim."},
    {t: "Strength", x: "After both."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Moving when you don't have to", x: "Auto Shot stops while you move, so stand still when you can."},
    {t: "Running out of mana by mid-fight", x: "Skip Serpent Sting on short-lived targets and don't spam every shot."},
    {t: "Letting hawks drop", x: "Keep 2 up; only Arcane Shot when they will last."},
    {t: "Holding Bestial Wrath", x: "It is a 2 min cooldown. Use it on cooldown."}
   ]}
  ],
  links: [["bis/hunter/beast-mastery", "Beast Mastery Hunter BiS Gear"], ["ench/hunter/beast-mastery", "Beast Mastery Hunter Enchants"], ["cons/hunter", "Hunter Consumables"], ["raids/bd", "Barrow Deeps Raid Guide"], ["raids/hs", "Hyjal Summit Raid Guide"]],
  sources: [
   ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/hunter", "2026-12-21"],
   ["Method: Beast Mastery Hunter talents", "https://www.method.gg/wow-forever/class-guides/beast-mastery-hunter/talents", "2026-11-29"],
   ["Method: Beast Mastery Hunter rotation", "https://www.method.gg/wow-forever/class-guides/beast-mastery-hunter/rotation-and-playstyle", "2026-11-29"],
   ["Icy Veins: Beast Mastery Hunter rotation", "https://www.icy-veins.com/wow-forever/beast-mastery-hunter-ranged-dps-pve-rotation-cooldowns-abilities", "2026-11-04"]
  ]
 }]
};
/* second leveling build (Method leveling guide, Nov 14: exact points + level order from its talent calculator) */
;(() => {const M = module.exports, W = {}; for (const a of M.activities) for (const b of a.builds) Object.assign(W, b.why);
 const pk = (t, x) => Object.fromEntries(Object.keys(t).map(n => [n, (x && x[n]) || W[n]]));
 const T = {"Deadly Aspects":5,"Focused Fire":2,"Improved Revive Pet":2,"Endurance Training":1,"Pathfinding":2,"Unleashed Fury":4,"Summon Hawk":1,"Bestial Swiftness":1,"Ferocity":5,"Intimidation":1,"Bestial Discipline":2,"Frenzy":4,"Bestial Wrath":1,"Lethal Attacks":5,"Careful Aim":5,"Rapid Killing":2,"Efficiency":3,"Trueshot Aura":1,"Mortal Shots":4};
 const A = M.activities.find(a => a.id === "leveling");
 A.builds.push({
  id: "pathfinding", name: "31/20/0 Leveling Build", levels: "10-60", diff: 1, for: "Faster travel and pet revives",
  summary: "The same Beast Mastery core with Pathfinding for faster Aspect of the Cheetah, Improved Revive Pet, and Efficiency and Mortal Shots in Marksmanship instead of extra pet health and tracking talents.",
  pros: ["Faster travel with Pathfinding", "Cheaper shots with Efficiency", "Bigger critical shots with Mortal Shots"],
  cons: ["Less pet health than the main build", "4/5 Frenzy and 4/5 Unleashed Fury"],
  talents: T,
  order: [["Deadly Aspects",5],["Focused Fire",2],["Improved Revive Pet",2],["Endurance Training",1],["Pathfinding",2],["Unleashed Fury",3],["Summon Hawk",1],["Bestial Swiftness",1],["Unleashed Fury",1],["Ferocity",2],["Intimidation",1],["Bestial Discipline",2],["Ferocity",3],["Frenzy",4],["Bestial Wrath",1],["Lethal Attacks",5],["Careful Aim",5],["Rapid Killing",2],["Efficiency",3],["Trueshot Aura",1],["Mortal Shots",4]],
  why: pk(T, {"Pathfinding": ["flex", "Aspect of the Cheetah and Aspect of the Pack are faster. Saves a lot of time traveling."], "Improved Revive Pet": ["flex", "Revive Pet casts faster and costs less, and the pet comes back with more health."], "Efficiency": ["core", "Your shots and stings cost less mana, so you drink less."], "Mortal Shots": ["core", "Bigger critical hits with your ranged shots."]}),
  note: "A second published leveling build (Nov 14) with a level-by-level order. Both builds share the core Beast Mastery talents."
 });
 A.sources = A.sources.concat([["Method: Hunter leveling guide and talents", "https://www.method.gg/wow-forever/wow-forever-hunter-leveling-guide-and-talents", "2026-11-14"]]);
})();
