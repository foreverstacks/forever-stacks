// Balance Druid: raid DPS. Verified 2026-12-21 against Forever client data and live tooltips (talents.json) and
// Method's Balance guide (Nov 30, "Core" build, exact points and level order read from its talent calculator; it spends 44
// points and leaves 7 flexible points, listed in the build note).
const pick = require("../why/druid.js");
const B0 = {"Reflection": 3, "Naturalist": 5, "Starlight Wrath": 5, "Genesis": 5, "Moonglow": 3, "Nature's Majesty": 2, "Nature's Splendor": 1, "Nature's Reach": 2, "Insect Swarm": 1, "Moon and Stars": 2, "Vengeance": 5, "Nature's Grace": 1, "Eclipse": 3, "Moonkin Form": 1, "Nature's Focus": 5};
module.exports = {
 cls: "druid", spec: "Balance", slug: "balance", tree: 0, role: "Ranged DPS",
 blurb: "A simple caster: keep Moonfire and Insect Swarm up, cast Wrath to build Eclipse charges, and spend them on faster Starfires, all from Moonkin Form.",
 difficulty: 1,
 strengths: ["Simple rotation", "Rarely short on mana", "Moonkin Form crit aura and Rebirth for the raid"],
 weaknesses: ["Mostly stationary", "Hurricane is the only real AoE"],
 activities: [{
  id: "raiding", name: "Raid DPS", format: "dps", verified: "2026-12-21", patch: "1.60.1", level: "60",
  title: "Balance Druid Raid DPS Build and Rotation",
  desc: "The Balance Druid raid build and rotation for WoW Forever: the Core build and its 7 flexible points explained, Moonfire, Insect Swarm, Eclipse with Wrath and Starfire, multi-target Hurricane and a mana-saving rotation.",
  intro: "Keep Moonfire and Insect Swarm on the target, cast Wrath to build Eclipse (each Wrath makes your next 2 Starfires 0.5 sec faster and Wrath gets +20% crit), and Starfire whenever Eclipse is active.",
  builds: [{
   id: "core", name: "Core", def: true, levels: "60", diff: 1,
   summary: "31 Balance for Starlight Wrath, Vengeance, Eclipse and Moonkin Form, 13 Restoration for Nature's Focus, Reflection and Naturalist. 7 points are flexible.",
   pros: ["Takes every damage talent", "Plenty of room for utility"],
   cons: ["The flexible points need a choice"],
   talents: B0,
   order: [["Nature's Focus", 5], ["Naturalist", 5], ["Reflection", 3], ["Starlight Wrath", 3], ["Genesis", 1], ["Starlight Wrath", 1], ["Genesis", 2], ["Starlight Wrath", 1], ["Genesis", 2], ["Moonglow", 3], ["Moon and Stars", 2], ["Nature's Majesty", 2], ["Nature's Reach", 2], ["Nature's Splendor", 1], ["Vengeance", 5], ["Eclipse", 2], ["Nature's Grace", 1], ["Eclipse", 1], ["Insect Swarm", 1], ["Moonkin Form", 1]],
   why: pick(B0),
   note: "The 7 flexible points can go anywhere: Subtlety (threat), Heart of the Wild (about 0.5% damage), Dreamstate (Innervate someone else and still benefit, if you off-heal), Overgrowth (hold up to 3 targets; take 2 points from Genesis) or Improved Starfire (only on targets that can be stunned)."
  }],
  sections: [
   {id: "prepull", t: "Before the Pull", type: "steps", q: 1, items: [
    {a: "Moonkin Form", t: "Stay in it while dealing damage."},
    {a: "Wrath", t: "Cast it twice about 3 sec before the pull to start with Eclipse charges."}
   ]},
   {id: "st", t: "Single-Target Priority", type: "prio", q: 1, items: [
    {a: "Moonfire", w: "Not on target"},
    {a: "Insect Swarm", w: "Not on target"},
    {a: "Starfire", w: "Eclipse active"},
    {a: "Wrath", w: "Filler", t: "Builds Eclipse charges (up to 4)."}
   ]},
   {id: "multi", t: "Multiple Targets", type: "list", q: 1, items: [
    {t: "2 to 3 targets", x: "Keep Insect Swarm and Moonfire on all of them, then Starfire with Eclipse and Wrath on the priority target."},
    {t: "4 to 5 targets", x: "Dots on all, then Hurricane."},
    {a: "Hurricane", t: "6 or more targets: just Hurricane."}
   ]},
   {id: "mana", t: "Mana", type: "list", items: [
    {t: "Mana-saving rotation", x: "Only Starfire with an Omen of Clarity proc. About 10% less damage, for long fights or when Rebirth will cost a lot of mana."},
    {a: "Innervate", t: "On yourself or a healer."}
   ]},
   {id: "utility", t: "Utility", type: "list", items: [
    {a: "Rebirth", t: "Combat resurrection."},
    {a: "Faerie Fire", t: "Armor reduction for physical damage dealers."},
    {a: "Dash", t: "In Cat Form, to get back into position faster."}
   ]},
   {id: "stats", t: "Stats", type: "stats", items: [
    {t: "Spell piercing, then hit to 17%", x: "The core stats are close; simming your character is best."},
    {t: "Haste, spell damage", x: "Then critical chance, Arcane and Nature damage, Intellect, mana every 5 sec, Spirit."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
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
