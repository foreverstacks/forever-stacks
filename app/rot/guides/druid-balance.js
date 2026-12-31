// Balance Druid: raid DPS. Verified 2026-12-21 against Forever client data and live tooltips (talents.json) and
// Method's Balance guide (Nov 30, "Core" build, exact points and level order read from its talent calculator; it spends 44
// points and leaves 7 flexible points, listed in the build note).
const pick = require("../why/druid.js");
const B0 = {"Reflection": 3, "Naturalist": 5, "Starlight Wrath": 5, "Genesis": 5, "Moonglow": 3, "Nature's Majesty": 2, "Nature's Splendor": 1, "Nature's Reach": 2, "Insect Swarm": 1, "Moon and Stars": 2, "Vengeance": 5, "Nature's Grace": 1, "Eclipse": 3, "Moonkin Form": 1, "Nature's Focus": 5, "Heart of the Wild": 5, "Dreamstate": 2};
module.exports = {
 cls: "druid", spec: "Balance", slug: "balance", tree: 0, role: "Ranged DPS",
 blurb: "A simple caster: keep Moonfire and Insect Swarm up, cast Wrath to build Eclipse charges, and spend them on faster Starfires, all from Moonkin Form.",
 difficulty: 1,
 strengths: ["Simple rotation", "Rarely short on mana", "Moonkin Form crit aura and Rebirth for the raid"],
 weaknesses: ["Mostly stationary", "Hurricane is the only real AoE"],
 activities: [{
  id: "raiding", name: "Raid DPS", format: "dps", verified: "2026-12-31", patch: "1.60.1", level: "60",
  title: "Balance Druid Raid DPS Build and Rotation",
  desc: "The Balance Druid raid build and rotation for WoW Forever: the Core build and its 7 flexible points explained, Moonfire, Insect Swarm, Eclipse with Wrath and Starfire, multi-target Hurricane and a mana-saving rotation.",
  intro: "Keep Moonfire and Insect Swarm on the target, cast Wrath to build Eclipse (each Wrath makes your next 2 Starfires 0.5 sec faster and Wrath gets +20% crit), and Starfire whenever Eclipse is active.",
  builds: [{
   id: "core", name: "Core", def: true, levels: "60", diff: 1,
   summary: "31 Balance for Starlight Wrath, Vengeance, Eclipse and Moonkin Form, 13 Restoration for Nature's Focus, Reflection and Naturalist. The last 7 points are flexible: this example puts them in Heart of the Wild and Dreamstate.",
   pros: ["Takes every damage talent", "Plenty of room for utility"],
   cons: ["The flexible points need a choice"],
   talents: B0,
   order: [["Nature's Focus", 5], ["Naturalist", 5], ["Reflection", 3], ["Starlight Wrath", 3], ["Genesis", 1], ["Starlight Wrath", 1], ["Genesis", 2], ["Starlight Wrath", 1], ["Genesis", 2], ["Moonglow", 3], ["Moon and Stars", 2], ["Nature's Majesty", 2], ["Nature's Reach", 2], ["Nature's Splendor", 1], ["Vengeance", 5], ["Eclipse", 2], ["Nature's Grace", 1], ["Eclipse", 1], ["Insect Swarm", 1], ["Moonkin Form", 1], ["Heart of the Wild", 5], ["Dreamstate", 2]],
   why: Object.assign(pick(B0), {"Heart of the Wild": ["flex", "+10% Intellect, so more mana and spell critical chance. Part of the 7 flexible points."], "Dreamstate": ["flex", "You keep 40% of an Innervate you give to someone else. Part of the 7 flexible points."]}),
   note: "The core is 44 points. The other 7 (here Heart of the Wild and Dreamstate) can go anywhere: Subtlety (threat), Heart of the Wild (about 0.5% damage), Dreamstate (Innervate someone else and still benefit, if you off-heal), Overgrowth (hold up to 3 targets; take 2 points from Genesis) or Improved Starfire (only on targets that can be stunned)."
  }],
  sections: [
   {id: "prepull", t: "Before the Pull", type: "steps", q: 1, items: [
    {a: "Mark of the Wild", t: "On the raid."},
    {a: "Moonkin Form", t: "10% more Arcane and Nature damage. Stay in it while dealing damage."}
   ]},
   {id: "opener", t: "Boss Opener", type: "steps", q: 1, items: [
    {a: "Wrath", t: "One, timed so it lands as the tank pulls."},
    {a: "Insect Swarm", t: "Right after."},
    {a: "Moonfire", t: "Then your faster Starfires, and follow the priority."},
    {a: "Starfire", t: "Two of them for each Wrath."}
   ]},
   {id: "st", t: "Single-Target Priority", type: "prio", q: 1, items: [
    {a: "Faerie Fire", w: "If assigned", t: "Keep it up."},
    {a: "Insect Swarm", w: "Runs out", t: "If the target will live long enough. It also lowers the boss's chance to hit by 2%."},
    {a: "Moonfire", w: "Runs out", t: "For the same reason."},
    {a: "Starfire", w: "Eclipse charges up", t: "Also spend Clearcasting on it."},
    {a: "Wrath", w: "No Eclipse charges", t: "So the loop is one Wrath, then two Starfires."}
   ]},
   {id: "multi", t: "Multiple Targets", type: "list", q: 1, items: [
    {t: "2 to 4 targets", x: "Keep Insect Swarm and Moonfire on all of them and use your normal rotation on the priority target."},
    {a: "Hurricane", t: "About 5 or more that will live a while. Don't spend it on enemies that are almost dead."}
   ]},
   {id: "mana", t: "Mana", type: "list", items: [
    {t: "Mana-saving rotation", x: "Cast more Wraths, which cost very little, and save Starfire for Clearcasting. Go back to the normal loop when you have recovered."},
    {a: "Innervate", t: "On yourself when you are low, unless it is assigned to someone else."}
   ]},
   {id: "utility", t: "Utility", type: "list", items: [
    {a: "Rebirth", t: "Combat resurrection."},
    {a: "Faerie Fire", t: "Armor reduction for physical damage dealers."},
    {a: "Dash", t: "In Cat Form, to get back into position faster."}
   ]},
   {id: "stats", t: "Stats", type: "stats", items: [
    {t: "Spell piercing, then 13% hit from gear", x: "Your talents give the other 4%."},
    {t: "Haste, spell damage", x: "Then critical chance, Arcane and Nature damage, Intellect, mana every 5 sec, Spirit."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Wrath with 3 or 4 Eclipse charges left", x: "You can only store 4 and each Wrath gives 2, so the extra ones are lost. Fine only when you are saving mana."},
    {t: "Starfire without Eclipse", x: "It is a slow cast without the charges."},
    {t: "Letting dots drop", x: "Moonfire and Insect Swarm are cheap, steady damage."},
    {t: "Moving too much", x: "Apply dots while you move, then stand and cast."}
   ]}
  ],
  links: [["bis/druid/balance", "Balance Druid BiS Gear"], ["ench/druid/balance", "Balance Druid Enchants"], ["cons/druid", "Druid Consumables"], ["raids/bd", "Barrow Deeps Raid Guide"], ["raids/hs", "Hyjal Summit Raid Guide"]],
  sources: [
   ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/druid", "2026-12-21"],
   ["Method: Balance Druid talents", "https://www.method.gg/wow-forever/class-guides/balance-druid/talents", "2026-11-30"],
   ["Method: Balance Druid rotation", "https://www.method.gg/wow-forever/class-guides/balance-druid/rotation-and-playstyle", "2026-11-30"]
  ]
 }]
};
/* leveling (Method Druid leveling guide: exact points + level order from its talent calculator) */
;(() => {const M = module.exports;
 const T = {"Starlight Wrath":5,"Moonglow":3,"Nature's Reach":2,"Nature's Majesty":2,"Nature's Splendor":1,"Moon and Stars":2,"Insect Swarm":1,"Improved Starfire":2,"Vengeance":5,"Nature's Grace":1,"Eclipse":3,"Genesis":5,"Moonkin Form":1,"Nature's Focus":5,"Reflection":3,"Improved Entangling Roots":3,"Naturalist":5,"Overgrowth":2};
 M.activities.push({
  id: "leveling", name: "Leveling", format: "level", verified: "2026-12-21", patch: "1.60.1", level: "10-60",
  title: "Balance Druid Leveling Build and Talent Order",
  desc: "The Balance Druid leveling build for WoW Forever: every talent point from level 10 to 60, Insect Swarm at 25, Eclipse and Moonkin Form, and what to press at each level.",
  intro: "Balance is not the fastest Druid leveling spec, but it has improved a lot and can take you all the way to 60. Method suggests respeccing to it after level 30. Keep Moonfire and Insect Swarm up and alternate Wrath and Starfire with Eclipse.",
  builds: [{
   id: "balance", name: "Balance Leveling Build", def: true, levels: "10-60", diff: 2, for: "Ranged leveling as Moonkin",
   summary: "38 points in Balance for Moonglow, Nature's Splendor, Insect Swarm, Eclipse and Moonkin Form, 13 in Restoration for Reflection and Naturalist.",
   pros: ["Kills from range", "Strong damage over time", "Good mana with Moonglow and Reflection"],
   cons: ["Slower than Feral", "Best after level 30"],
   talents: T,
   order: [["Starlight Wrath",5],["Moonglow",3],["Nature's Reach",2],["Nature's Majesty",2],["Nature's Splendor",1],["Moon and Stars",2],["Insect Swarm",1],["Improved Starfire",2],["Vengeance",2],["Nature's Grace",1],["Eclipse",3],["Vengeance",3],["Genesis",3],["Moonkin Form",1],["Nature's Focus",5],["Reflection",3],["Improved Entangling Roots",3],["Naturalist",5],["Genesis",2],["Overgrowth",2]],
   why: pick(T),
   note: "Method's Balance leveling build."
  }],
  sections: [
   {id: "phases", t: "What to Press at Your Level", type: "phases", q: 1, items: [
    {from: 1, to: 24, t: "Wrath and Moonfire", items: [
     {a: "Wrath", t: "Your main spell."},
     {a: "Moonfire", lv: 4, t: "Keep it on the target."},
     {a: "Rejuvenation", lv: 4, t: "Keep your health up."}
    ]},
    {from: 25, to: 60, t: "DoTs and Eclipse", items: [
     {a: "Moonfire", t: "Keep it up."},
     {a: "Insect Swarm", lv: 25, t: "Keep it up."},
     {a: "Wrath", t: "Alternate with Starfire using Eclipse."},
     {a: "Starfire", t: "Alternate with Wrath using Eclipse."},
     {a: "Moonkin Form", lv: 40, t: "Stay in it while you fight."}
    ]}
   ]},
   {id: "aoe", tab: "AoE", t: "More Than One Mob", type: "list", q: 1, items: [
    {a: "Entangling Roots", t: "Root extra mobs; Overgrowth lets you root more."},
    {a: "Moonfire", t: "On each mob."},
    {a: "Nature's Grasp", t: "Roots attackers so you can back away."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Letting DoTs fall off", x: "Much of your damage comes from Moonfire and Insect Swarm."}
   ]}
  ],
  links: [["rot/druid/balance/raiding", "Balance Druid Raid Build"], ["rot/druid/feral/leveling", "Feral Druid Leveling"], ["classes/druid", "Druid Gold Guides"]],
  sources: [["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/druid", "2026-12-21"], ["Method: Druid leveling guide and talents", "https://www.method.gg/wow-forever/wow-forever-druid-leveling-guide-and-talents", "2026-11-29"]]
 });})();
