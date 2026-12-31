// Frost Mage: raid DPS and dungeons. Verified 2026-12-21 against Forever client data and live tooltips (talents.json),
// Method's Frost guide (Dec 2, builds "CoC + Meditation (Raid)", "Incineration Pure ST" and "Dungeon AoE + ST Blend", exact points
// and level order read from its talent calculator) and Icy Veins' Frost rotation page (Nov 9).
const pick = require("../why/mage.js");
const B0 = {"Ice Barrier": 1, "Winter's Chill": 5, "Fingers of Frost": 2, "Improved Cone of Cold": 3, "Cold Snap": 1, "Ice Lance": 1, "Shatter": 3, "Ice Block": 1, "Arctic Reach": 2, "Improved Blizzard": 1, "Ice Shards": 5, "Precision": 3, "Improved Frostbolt": 5, "Arcane Resilience": 3, "Arcane Meditation": 3, "Arcane Geometry": 1, "Arcane Concentration": 5, "Magic Absorption": 2, "Arcane Subtlety": 2, "Wand Specialization": 2}, B1 = {"Ice Barrier": 1, "Winter's Chill": 5, "Fingers of Frost": 2, "Cold Snap": 1, "Ice Lance": 1, "Shatter": 3, "Ice Block": 1, "Frost Channeling": 3, "Improved Frost Nova": 2, "Ice Shards": 5, "Precision": 3, "Improved Frostbolt": 5, "Incineration": 5, "Missile Barrage": 2, "Arcane Concentration": 5, "Arcane Subtlety": 2, "Improved Channeling": 5}, B2 = {"Ice Barrier": 1, "Winter's Chill": 5, "Fingers of Frost": 2, "Improved Cone of Cold": 3, "Cold Snap": 1, "Ice Lance": 1, "Shatter": 3, "Ice Block": 1, "Improved Blizzard": 3, "Frost Channeling": 3, "Improved Frost Nova": 1, "Ice Shards": 5, "Precision": 3, "Improved Frostbolt": 5, "Incineration": 5, "Missile Barrage": 2, "Arcane Subtlety": 2, "Improved Channeling": 5};
const SRC = [
 ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/mage", "2026-12-21"],
 ["Method: Frost Mage talents", "https://www.method.gg/wow-forever/class-guides/frost-mage/talents", "2026-12-02"],
 ["Method: Frost Mage rotation", "https://www.method.gg/wow-forever/class-guides/frost-mage/rotation-and-playstyle", "2026-12-02"],
 ["Icy Veins: Frost Mage rotation", "https://www.icy-veins.com/wow-forever/frost-mage-ranged-dps-pve-rotation-cooldowns-abilities", "2026-11-09"]
];
const LINKS = [["bis/mage/frost", "Frost Mage BiS Gear"], ["ench/mage/frost", "Frost Mage Enchants"], ["cons/mage", "Mage Consumables"]];
const MANA = {id: "mana", t: "Mana", type: "list", items: [
 {a: "Conjure Mana Ruby", t: "Below about 80% mana."},
 {a: "Evocation", t: "When you are almost out of mana and can channel all 8 sec. 8 min cooldown."},
 {a: "Mage Armor", t: "Mana regeneration while casting in groups."},
 {a: "Arcane Concentration", t: "Free spells now and then."}
]};
const STATS = {id: "stats", t: "Stats", type: "stats", items: [
 {t: "11% spell hit from gear", x: "Talents give the other 6%. Missed spells are a huge loss."},
 {t: "Spell damage, then critical chance", x: "Ice Shards doubles Frost crit damage. Then haste, Intellect, spell piercing and Spirit."}
]};
const AOE = {id: "aoe", t: "AoE", type: "prio", q: 1, items: [
    {a: "Cone of Cold", w: "Ready", t: "On 3 or more enemies, first."},
    {a: "Ice Lance", w: "Fingers of Frost up", t: "When it is ready."},
    {a: "Blizzard", w: "In between", t: "Your filler on packs."},
    {a: "Frost Nova", w: "Your tank agrees", t: "It stops enemies from moving with the tank."}
   ]};
module.exports = {
 cls: "mage", spec: "Frost", slug: "frost", tree: 2, role: "Ranged DPS",
 blurb: "A freeze-and-shatter caster: Frostbolt to fish for Fingers of Frost, huge Ice Lances on frozen targets, Winter's Chill into Cone of Cold, and Ice Barrier always up.",
 difficulty: 2,
 strengths: ["The safest Mage spec", "Great AoE in dungeons", "Ice Barrier boosts damage and survival"],
 weaknesses: ["Best on targets that can be frozen", "Lower damage on bosses that cannot be frozen"],
 activities: [{
  id: "raiding", name: "Raid DPS", format: "dps", verified: "2026-12-31", patch: "1.60.1", level: "60",
  title: "Frost Mage Raid DPS Build and Rotation",
  desc: "The Frost Mage raid build and rotation for WoW Forever: CoC + Meditation and Incineration Pure ST builds explained, Ice Barrier, Fingers of Frost and Ice Lance, Winter's Chill into Cone of Cold, cooldowns and mana.",
  intro: "Frostbolt is your main spell: it chills, which procs Fingers of Frost, and it adds Winter's Chill stacks. Spend Fingers of Frost on Ice Lance (300% more damage), cast Cone of Cold at 5 Winter's Chill stacks, and keep Ice Barrier up for its 15% Frost damage.",
  builds: [{
   id: "coc-meditation", name: "CoC + Meditation (Raid)", def: true, levels: "60", diff: 2,
   summary: "33 Frost with Improved Cone of Cold 3/3, 18 Arcane for Arcane Meditation and Arcane Concentration. Built for mana on long raid fights.",
   pros: ["Best mana for long fights", "Cone of Cold hits hard with Winter's Chill"],
   cons: ["Less burst than Incineration"],
   talents: B0,
   order: [["Improved Frostbolt", 5], ["Precision", 3], ["Ice Shards", 5], ["Ice Lance", 1], ["Improved Blizzard", 1], ["Arctic Reach", 2], ["Ice Block", 1], ["Shatter", 3], ["Improved Cone of Cold", 3], ["Cold Snap", 1], ["Fingers of Frost", 2], ["Winter's Chill", 5], ["Ice Barrier", 1], ["Wand Specialization", 2], ["Arcane Resilience", 3], ["Arcane Subtlety", 2], ["Magic Absorption", 2], ["Arcane Concentration", 5], ["Arcane Geometry", 1], ["Arcane Meditation", 3]],
   why: pick(B0)
  }, {
   id: "incineration", name: "Incineration Pure ST", levels: "60", diff: 2,
   summary: "32 Frost, 14 Arcane for Missile Barrage, 5 Fire for Incineration. The highest single-target damage on targets that can be frozen.",
   pros: ["Highest single-target damage", "Free Arcane Missiles", "Improved Frost Nova 2/2"],
   cons: ["Worse mana than CoC + Meditation"],
   talents: B1,
   order: [["Improved Channeling", 5], ["Arcane Subtlety", 2], ["Arcane Concentration", 2], ["Missile Barrage", 2], ["Arcane Concentration", 3], ["Incineration", 5], ["Improved Frostbolt", 5], ["Precision", 3], ["Ice Shards", 5], ["Ice Lance", 1], ["Frost Channeling", 3], ["Ice Block", 1], ["Shatter", 3], ["Cold Snap", 1], ["Fingers of Frost", 2], ["Improved Frost Nova", 2], ["Winter's Chill", 5], ["Ice Barrier", 1]],
   why: pick(B1)
  }],
  sections: [
   {id: "prepull", t: "Before the Pull", type: "steps", q: 1, items: [
    {a: "Arcane Intellect", t: "On yourself and the group, with Mage Armor on yourself."},
    {a: "Ice Barrier", t: "Right before the pull. It gives 15% Frost damage for 1 min, and 5% more while the shield holds."},
    {a: "Frostbolt", t: "Cast it so it lands as the tank pulls, and keep casting it to 5 Winter's Chill stacks."}
   ]},
   {id: "st", t: "Single-Target Priority (CoC + Meditation)", type: "prio", q: 1, items: [
    {a: "Cone of Cold", w: "5 Winter's Chill stacks", t: "Just as a Frostbolt finishes, so both land together. It is short range, so step in early, but only if it is safe. Otherwise keep casting Frostbolt."},
    {a: "Ice Lance", w: "Fingers of Frost up", t: "Whenever it is ready. It has an 8 sec cooldown, so Frostbolt can use the other charge. Press the last charge just as a Frostbolt finishes, so both get the bonus."},
    {a: "Ice Barrier", w: "Buff has 3 sec or less left", t: "Recast it on time, even when nothing hits you."},
    {a: "Frostbolt", w: "Filler", t: "Builds Winter's Chill stacks."}
   ]},
   {id: "st2", t: "Single-Target Priority (Incineration)", type: "prio", items: [
    {a: "Ice Barrier", w: "Dropped, 25+ sec left"},
    {a: "Ice Lance", w: "2 Fingers of Frost", t: "Or 1 stack while a Frostbolt is in the air."},
    {a: "Arcane Missiles", w: "Missile Barrage"},
    {a: "Frostbolt", w: "Filler"}
   ]},
   AOE,
   {id: "cds", t: "Cooldowns", type: "cards", q: 1, items: [
    {t: "Cold Snap", a: ["Cold Snap"], x: "Resets your Frost cooldowns, 10 min cooldown. On a dangerous boss, save it for a second Ice Block. Otherwise use it right after Cone of Cold to cast it again."},
    {t: "Ice Block", a: ["Ice Block"], x: "Protects you from everything for 10 sec. Use it when you are about to die."},
    {t: "Trinkets and racials", x: "In group burst windows, right after a Fingers of Frost proc."}
   ]},
   MANA,
   STATS,
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Letting Ice Barrier drop", x: "It is 15% Frost damage, not only a shield."},
    {t: "Ice Lance without Fingers of Frost or a freeze", x: "It is weak on a normal target."},
    {t: "Cone of Cold before 5 Winter's Chill stacks", x: "On a single target, wait for 5 stacks."}
   ]}
  ],
  links: LINKS.concat([["raids/bd", "Barrow Deeps Raid Guide"], ["raids/hs", "Hyjal Summit Raid Guide"]]),
  sources: SRC
 }, {
  id: "dungeons", name: "Dungeons", format: "dps", verified: "2026-12-21", patch: "1.60.1", level: "60",
  title: "Frost Mage Dungeon Build and Rotation",
  desc: "The Frost Mage dungeon build for WoW Forever: the Dungeon AoE + ST Blend talents explained, Frost Nova, Blizzard and Cone of Cold on packs, Ice Lance and Missile Barrage on bosses.",
  intro: "Blends AoE and single target. On packs, Frost Nova, Blizzard, Cone of Cold and Arcane Explosion. On bosses, the normal Frostbolt into Ice Lance cycle with Missile Barrage on top.",
  builds: [{
   id: "dungeon-blend", name: "Dungeon AoE + ST Blend", def: true, levels: "60", diff: 2,
   summary: "37 Frost with Improved Blizzard 3/3 and Improved Cone of Cold 3/3, 9 Arcane for Missile Barrage, 5 Fire for Incineration.",
   pros: ["Strong on packs and bosses", "Lots of slows and freezes"],
   cons: ["Less mana than the raid build"],
   talents: B2,
   order: [["Improved Channeling", 5], ["Arcane Subtlety", 2], ["Missile Barrage", 2], ["Precision", 3], ["Improved Frostbolt", 5], ["Ice Shards", 5], ["Frost Channeling", 3], ["Improved Blizzard", 3], ["Ice Lance", 1], ["Ice Block", 1], ["Shatter", 3], ["Improved Frost Nova", 1], ["Improved Cone of Cold", 3], ["Cold Snap", 1], ["Fingers of Frost", 2], ["Winter's Chill", 5], ["Ice Barrier", 1], ["Incineration", 5]],
   why: pick(B2)
  }],
  sections: [
   {id: "st", t: "Single-Target Priority", type: "prio", q: 1, items: [
    {a: "Ice Barrier", w: "Dropped"},
    {a: "Ice Lance", w: "2 Fingers of Frost", t: "Or 1 stack while a Frostbolt is in the air."},
    {a: "Cone of Cold", w: "5 Winter's Chill stacks", t: "Hitting a priority target this way also cleaves the pack around it."},
    {a: "Arcane Missiles", w: "Missile Barrage"},
    {a: "Frostbolt", w: "Filler"}
   ]},
   AOE,
   {id: "utility", t: "Utility", type: "list", items: [
    {a: "Polymorph", t: "Crowd control."},
    {a: "Counterspell", t: "Your interrupt."},
    {a: "Blink", t: "Escape, also frees you from stuns and roots."},
    {a: "Conjure Water", t: "Free food and water for the group."}
   ]},
   {id: "mana", t: "Mana", type: "list", items: [
    {a: "Conjure Mana Ruby", t: "Below about 80% mana."},
    {a: "Evocation", t: "When nearly empty between packs or on a boss. 8 min cooldown."},
    {a: "Frost Channeling", t: "Frost spells cost 15% less."},
    {a: "Missile Barrage", t: "Free Arcane Missiles now and then."}
   ]},
   STATS
  ],
  links: LINKS,
  sources: SRC
 }]
};
/* leveling (Method Mage leveling guide, Nov 14: exact points + level order from its talent calculator) */
;(() => {const M = module.exports;
 const T = {"Improved Frostbolt":5,"Precision":3,"Frostbite":3,"Ice Lance":1,"Ice Shards":5,"Ice Block":1,"Shatter":3,"Fingers of Frost":2,"Improved Cone of Cold":3,"Cold Snap":1,"Winter's Chill":5,"Ice Barrier":1,"Improved Channeling":5,"Arcane Concentration":5,"Missile Barrage":2,"Arcane Subtlety":2,"Arcane Blast":1,"Arcane Meditation":3};
 M.activities.push({
  id: "leveling", name: "Leveling", format: "level", verified: "2026-12-21", patch: "1.60.1", level: "10-60",
  title: "Frost Mage Leveling Build and Talent Order",
  desc: "The Frost Mage leveling build for WoW Forever: every talent point from level 10 to 60, Frostbite and Ice Lance early, Shatter and Fingers of Frost, Arcane for mana from 43, and what to press at each level.",
  intro: "Frost is the best Mage leveling spec: you chill and freeze mobs at range and kill them before they land more than a hit or two. Frostbite freezes give you big Ice Lances, Frostbolt and Ice Lance build Winter's Chill for Cone of Cold, and Frost Nova keeps melee off you.",
  builds: [{
   id: "frost", name: "Frost Leveling Build", def: true, levels: "10-60", diff: 1, for: "Leveling from 10 to 60",
   summary: "33 points in Frost for Frostbite, Ice Lance, Shatter, Fingers of Frost, Winter's Chill and Ice Barrier, then 18 in Arcane from level 43 for Arcane Concentration, Missile Barrage and Arcane Meditation.",
   pros: ["Very safe: freezes, slows and Ice Block", "Kites and solos tough quest mobs", "Good AoE with Blizzard and Cone of Cold"],
   cons: ["Less single-target damage than Arcane solo", "Mana runs out without care before Arcane talents"],
   talents: T,
   order: [["Improved Frostbolt",5],["Precision",3],["Frostbite",2],["Ice Lance",1],["Frostbite",1],["Ice Shards",3],["Ice Block",1],["Shatter",3],["Ice Shards",1],["Fingers of Frost",2],["Improved Cone of Cold",2],["Cold Snap",1],["Winter's Chill",5],["Ice Barrier",1],["Improved Cone of Cold",1],["Ice Shards",1],["Improved Channeling",5],["Arcane Concentration",5],["Missile Barrage",2],["Arcane Subtlety",2],["Arcane Blast",1],["Arcane Meditation",3]],
   why: pick(T),
   note: "Method's leveling build (Nov 14). For lots of AoE pulls or farming, it suggests 1-2 points in Improved Blizzard instead of the last Arcane Meditation points. Wand Specialization at 12-13 is only worth it on an alt with spare gold for a respec."
  }],
  sections: [
   {id: "phases", t: "What to Press at Your Level", type: "phases", q: 1, items: [
    {from: 1, to: 19, t: "Frostbolt", items: [
     {a: "Frostbolt", lv: 4, t: "Your main spell: it slows, and with Frostbite it can freeze."},
     {a: "Fireball", t: "Before Frostbolt."},
     {a: "Frost Nova", lv: 10, t: "When a mob reaches you: freeze it and step back."}
    ]},
    {from: 20, to: 60, t: "Freeze and shatter", items: [
     {a: "Frostbolt", t: "Open and fill."},
     {a: "Ice Lance", lv: 20, t: "On frozen targets (Frostbite, Frost Nova) and later with Fingers of Frost."},
     {a: "Cone of Cold", lv: 26, t: "With Winter's Chill stacks, even on one mob."},
     {a: "Frost Nova", t: "Then back away and keep casting."},
     {a: "Ice Barrier", lv: 40, t: "Keep it up: it absorbs damage and boosts your Frost damage."},
     {a: "Cold Snap", lv: 34, t: "Reset Ice Block, Frost Nova or Cone of Cold."}
    ]}
   ]},
   {id: "aoe", tab: "AoE", t: "More Than One Mob", type: "list", q: 1, items: [
    {a: "Frost Nova", t: "Freeze the pack, step back."},
    {a: "Blizzard", t: "Chills and damages a group."},
    {a: "Cone of Cold", t: "Can freeze with Frostbite."},
    {a: "Polymorph", t: "Take one mob out of a fight."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Ice Lance on a target that is not frozen", x: "It hits hard only on frozen targets or with Fingers of Frost."},
    {t: "Buying water", x: "Conjure Water and Conjure Food are free."}
   ]}
  ],
  links: [["rot/mage/frost/raiding", "Frost Mage Raid Build"], ["rot/mage/frost/dungeons", "Frost Mage Dungeons"], ["classes/mage", "Mage Gold Guides"]],
  sources: [["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/mage", "2026-12-21"], ["Method: Mage leveling guide and talents", "https://www.method.gg/wow-forever/wow-forever-mage-leveling-guide-and-talents", "2026-11-14"]]
 });})();
