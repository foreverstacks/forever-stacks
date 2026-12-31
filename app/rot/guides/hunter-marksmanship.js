// Marksmanship Hunter: raid DPS. Verified 2026-12-21 against Forever client data and live tooltips (talents.json),
// Method's Marksmanship guide (Nov 29, builds "Lone Wolf Marksmanship" and "Pet Build", exact points and level order read from its
// talent calculator) and Icy Veins' Marksmanship rotation page (Nov 4).
const why = {
 "Deadly Aspects": ["core", "With Aspect of the Hawk, Auto Shot has a 10% chance to give 30% ranged attack speed for 12 sec. Auto Shot is a big part of your damage."],
 "Endurance Training": ["flex", "A little more pet health and armor. Add more points if your pet keeps dying."],
 "Improved Revive Pet": ["flex", "Faster, cheaper Revive Pet. A path point for the pet build."],
 "Focused Fire": ["core", "+2% damage for you and your pet while the pet is out."],
 "Unleashed Fury": ["core", "+15% pet and hawk damage."],
 "Bestial Swiftness": ["flex", "+30% pet movement speed, so it reaches targets sooner."],
 "Lethal Attacks": ["core", "+5% critical chance with all attacks."],
 "Hawk Eye": ["core", "+6 yards range. Keeps you out of the dead zone and away from mechanics."],
 "Careful Aim": ["core", "Attack power equal to 100% of your Intellect. This is why Intellect is as good as Agility for you."],
 "Efficiency": ["flex", "Shots and stings cost 9% less mana at 3 points."],
 "Rapid Killing": ["core", "Rapid Fire cooldown 2 min shorter, and kills (or deaths with your Serpent Sting on) make your next shot do 20% more damage."],
 "Lone Wolf": ["core", "+15% damage with all attacks while you have no active pet. The end-game pick according to Method."],
 "Mortal Shots": ["core", "+30% critical damage on ranged abilities."],
 "Trueshot Aura": ["flex", "+15 ranged attack power for the raid. Weak now: keep one in the raid, and other hunters can move the point elsewhere."],
 "Rapid Recuperation": ["core", "After you Serpent Sting a target, 50% of your mana regeneration continues while casting for 15 sec (100% when Rapid Killing is used)."],
 "Barrage": ["core", "+15% Multi-Shot, Aimed Shot and Volley damage."],
 "Ranged Weapon Specialization": ["core", "+5% ranged weapon damage."],
 "Sniper Shot": ["core", "The capstone: a 4 sec cast long-range shot for ranged damage plus 320, 15 sec cooldown, and +10 yards range on your next 3 shots."],
 "Improved Tracking": ["situational", "+5% damage to the creature type you are tracking. Track the right type, and know it does nothing on types you can't track."],
 "Entrapment": ["situational", "Your traps root enemies for 5 sec. Without a pet, traps are how you keep enemies off you."],
 "Surefooted": ["core", "+3% hit and shorter slows."]
};
const pick = t => Object.fromEntries(Object.keys(t).map(n => [n, why[n]]));
const lwTal = {"Lethal Attacks":5,"Careful Aim":5,"Lone Wolf":1,"Hawk Eye":3,"Rapid Killing":2,"Trueshot Aura":1,"Mortal Shots":5,"Rapid Recuperation":2,"Barrage":3,"Ranged Weapon Specialization":5,"Sniper Shot":1,"Deadly Aspects":5,"Improved Tracking":5,"Entrapment":5,"Surefooted":3};
const petTal = {"Lethal Attacks":5,"Careful Aim":5,"Hawk Eye":3,"Rapid Killing":2,"Trueshot Aura":1,"Mortal Shots":5,"Barrage":3,"Rapid Recuperation":2,"Ranged Weapon Specialization":5,"Sniper Shot":1,"Deadly Aspects":5,"Focused Fire":2,"Improved Revive Pet":2,"Endurance Training":1,"Unleashed Fury":5,"Bestial Swiftness":1,"Efficiency":3};
module.exports = {
 cls: "hunter", spec: "Marksmanship", slug: "marksmanship", tree: 1, role: "Ranged DPS",
 blurb: "A burst ranged hunter built on Sniper Shot, Aimed Shot and Auto Shot, played with no pet (Lone Wolf) or with one.",
 difficulty: 2,
 strengths: ["Few buttons, big hits", "Great range with Hawk Eye and Sniper Shot", "Can play with or without a pet"],
 weaknesses: ["The 5 to 8 yard dead zone", "Mana runs out if you press everything", "Easy to pull threat in good gear"],
 activities: [{
  id: "raiding", name: "Raid DPS", format: "dps", verified: "2026-12-31", patch: "1.60.1", level: "60",
  title: "Marksmanship Hunter Raid DPS Build and Rotation",
  desc: "The Marksmanship Hunter raid build and rotation for WoW Forever: Lone Wolf and pet builds explained, Auto Shot, Sniper Shot, Aimed Shot and Arcane Shot priority, AoE, Rapid Fire and mana tips.",
  intro: "Marksmanship has no fixed rotation: you keep Auto Shot firing and press the strongest shot that is off cooldown. Aimed Shot and Multi-Shot share one cooldown, so on one target that slot is Aimed Shot and on packs it is Multi-Shot.",
  builds: [{
   id: "lone-wolf", name: "Lone Wolf Marksmanship", def: true, levels: "60", diff: 2,
   summary: "33 points in Marksmanship for Lone Wolf, Mortal Shots, Barrage and Sniper Shot, 13 in Survival for Improved Tracking and Surefooted, 5 in Beast Mastery for Deadly Aspects.",
   pros: ["+15% damage with no pet", "Every critical and ranged damage talent"],
   cons: ["No pet to hold enemies: you rely on traps", "Improved Tracking only helps on creature types you can track"],
   talents: lwTal,
   order: [["Lethal Attacks",5],["Careful Aim",5],["Lone Wolf",1],["Hawk Eye",3],["Rapid Killing",2],["Trueshot Aura",1],["Mortal Shots",5],["Rapid Recuperation",2],["Barrage",1],["Ranged Weapon Specialization",5],["Sniper Shot",1],["Barrage",2],["Deadly Aspects",5],["Improved Tracking",5],["Entrapment",5],["Surefooted",3]],
   why: pick(lwTal),
   note: "To get Lone Wolf sooner while leveling, you can move one point from Rapid Killing to Lone Wolf early."
  }, {
   id: "pet", name: "Pet Build", levels: "60", diff: 2,
   summary: "35 points in Marksmanship and 16 in Beast Mastery for Unleashed Fury and Focused Fire, so your pet adds damage and holds enemies off you.",
   pros: ["A pet to hold enemies, easier on packs", "Better self-sufficiency"],
   cons: ["Pet threat is hard to keep in good gear", "Lower damage than Lone Wolf at the end game"],
   talents: petTal,
   order: [["Lethal Attacks",5],["Careful Aim",5],["Hawk Eye",3],["Rapid Killing",2],["Trueshot Aura",1],["Mortal Shots",5],["Barrage",3],["Rapid Recuperation",1],["Ranged Weapon Specialization",5],["Sniper Shot",1],["Rapid Recuperation",1],["Deadly Aspects",5],["Focused Fire",2],["Improved Revive Pet",2],["Endurance Training",1],["Unleashed Fury",5],["Bestial Swiftness",1],["Efficiency",3]],
   why: pick(petTal)
  }],
  sections: [
   {id: "prepull", t: "Before the Pull", type: "steps", q: 1, items: [
    {t: "Dismiss your pet. Lone Wolf gives you 15% more damage while you don't have one."},
    {a: ["Aspect of the Hawk", "Trueshot Aura"], t: "Turn both on."},
    {t: "Track the boss's creature type. Improved Tracking gives you 5% more damage to it."}
   ]},
   {id: "opener", t: "Opener", type: "steps", q: 1, items: [
    {a: "Hunter's Mark", t: "On the target."},
    {a: "Sniper Shot", t: "A 4 sec cast. Time it so it lands as the tank pulls."},
    {a: "Serpent Sting", t: "Right after it."},
    {a: "Rapid Fire", t: "With your racial and trinkets."},
    {a: "Aimed Shot", t: "Then follow the priority."}
   ]},
   {id: "st", t: "Single-Target Priority", type: "prio", q: 1, items: [
    {a: "Hunter's Mark", w: "Not on the target", t: "Keep it up."},
    {a: "Auto Shot", w: "Always", t: "Keep it firing. Don't start a long cast right as it is about to shoot."},
    {a: "Sniper Shot", w: "Ready", t: "On cooldown. A 4 sec cast on a 15 sec cooldown."},
    {a: "Aimed Shot", w: "Ready", t: "On cooldown. Shares its cooldown with Multi-Shot."},
    {a: "Serpent Sting", w: "Boss, not on target", t: "Keep it up on bosses. With Rapid Recuperation it also keeps half your mana regeneration going for 15 sec."},
    {a: "Arcane Shot", w: "Nothing above is ready", t: "If your mana allows."}
   ]},
   {id: "aoe", t: "AoE Priority", type: "prio", q: 1, items: [
    {a: "Multi-Shot", w: "2 or more enemies", t: "Replaces Aimed Shot, as they share a cooldown."},
    {a: "Sniper Shot", w: "Ready", t: "Still on cooldown on small packs."},
    {a: "Explosive Trap", w: "8 or more enemies", t: "Place it first."},
    {a: "Volley", w: "8 or more enemies", t: "Then channel it."}
   ]},
   {id: "moving", t: "When You Have to Move", type: "list", q: 1, items: [
    {a: ["Arcane Shot", "Serpent Sting"], t: "Both work while you move."},
    {a: "Multi-Shot", t: "It looks instant, but it has a half-second cast, so stop for it."}
   ]},
   {id: "cds", t: "Cooldowns", type: "cards", q: 1, items: [
    {t: "Rapid Fire", a: ["Rapid Fire"], x: "40% attack speed for 15 sec. 5 min base cooldown, 3 min with Rapid Killing. Stack it with your racial and trinkets."},
    {t: "Rapid Killing", a: ["Rapid Killing"], x: "A kill, or a death with your Serpent Sting on it, makes your next shot do 20% more damage."}
   ]},
   {id: "safety", t: "Staying Safe", type: "list", items: [
    {a: "Feign Death", t: "Drops threat. It doesn't affect your pet, so call it back if it is still attacking."},
    {a: "Disengage", t: "Lowers threat in melee range."},
    {a: "Frost Trap", t: "Slows everything in the area. With Lone Wolf, traps are how you keep enemies away; all traps share a cooldown."},
    {a: "Concussive Shot", t: "Slows one enemy so you can keep shooting."}
   ]},
   {id: "mana", t: "Mana", type: "list", items: [
    {a: "Serpent Sting", t: "Only when the target lives long enough to be worth the mana."},
    {a: "Rapid Recuperation", t: "Stinging a target lets mana regeneration continue while casting."},
    {t: "On trash, Auto Shot and your main shots are enough. Save the full rotation for bosses."}
   ]},
   {id: "stats", t: "Stats", type: "stats", items: [
    {t: "Agility and Intellect", x: "About equal with Careful Aim, which turns Intellect into attack power."},
    {t: "Strength", x: "Comes after both."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Leaving your pet out", x: "Lone Wolf turns off, and you lose 15% on every shot."},
    {t: "Moving when an Auto Shot is ready", x: "You lose a shot. Stop for half a second."},
    {t: "Forgetting Aimed Shot and Multi-Shot share a cooldown", x: "Pick one per cooldown: Aimed Shot on one target, Multi-Shot on packs."},
    {t: "Standing in the dead zone", x: "5 to 8 yards: you can neither shoot nor melee. Step back."},
    {t: "Pulling threat in the first seconds", x: "Let the tank or pet build threat, and use Feign Death when needed."}
   ]}
  ],
  links: [["bis/hunter/marksmanship", "Marksmanship Hunter BiS Gear"], ["ench/hunter/marksmanship", "Marksmanship Hunter Enchants"], ["cons/hunter", "Hunter Consumables"], ["raids/bd", "Barrow Deeps Raid Guide"], ["raids/hs", "Hyjal Summit Raid Guide"]],
  sources: [
   ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/hunter", "2026-12-21"],
   ["Method: Marksmanship Hunter talents", "https://www.method.gg/wow-forever/class-guides/marksmanship-hunter/talents", "2026-11-29"],
   ["Method: Marksmanship Hunter rotation", "https://www.method.gg/wow-forever/class-guides/marksmanship-hunter/rotation-and-playstyle", "2026-11-29"],
   ["Icy Veins: Marksmanship Hunter rotation", "https://www.icy-veins.com/wow-forever/marksmanship-hunter-ranged-dps-pve-rotation-cooldowns-abilities", "2026-11-04"]
  ]
 }]
};

/* more published builds (Dec 21): calculator strings from guides dated Dec 20-21, decoded and checked by mkrot; sources credited as a web search */
;(() => {const M = module.exports, W = {}; for (const a of M.activities) for (const b of a.builds) Object.assign(W, b.why);
 Object.assign(W, require("../why/extra.js")["hunter"] || {});
 let P = null; try { P = require("../why/hunter.js") } catch (_) {}
 const pk = (t, x) => {const p = P ? P(t) : {}; return Object.fromEntries(Object.keys(t).map(n => [n, (x && x[n]) || W[n] || p[n]]))};
 const GS = ["Google search: published WoW Forever hunter builds", "https://www.google.com/search?q=wow+forever+hunter+talent+builds", "2026-12-21"];
 {const A = M.activities.find(x => x.id === "raiding"); const b = {id: "7-39-5", name: "7/39/5 Sniper Shot Build", levels: "60", diff: 2, for: "Raids, with Sniper Shot",
   summary: "39 points in Marksmanship for Ranged Weapon Specialization, Mortal Shots, Improved Arcane Shot and Sniper Shot, 7 in Beast Mastery for Deadly Aspects and Focused Fire, 5 in Survival for Improved Tracking.",
   pros: ["Sniper Shot after Aimed Shot", "Full Efficiency and Improved Arcane Shot"], cons: ["No Lone Wolf, so you keep a pet out"],
   talents: {"Deadly Aspects": 5, "Focused Fire": 2, "Lethal Attacks": 5, "Improved Stings": 3, "Efficiency": 5, "Careful Aim": 5, "Rapid Killing": 2, "Improved Arcane Shot": 5, "Trueshot Aura": 1, "Mortal Shots": 5, "Rapid Recuperation": 2, "Ranged Weapon Specialization": 5, "Sniper Shot": 1, "Improved Tracking": 5},
   why: null, note: "Rotation with this build: Hunter's Mark, Serpent Sting, Arcane Shot, Aimed Shot (with Rapid Killing), Sniper Shot right after Aimed Shot, auto shot; Rapid Fire on cooldown."}; b.why = pk(b.talents); A.builds.push(b); if (!A.sources.some(s => s[0] === GS[0])) A.sources = A.sources.concat([GS]);}
})();
