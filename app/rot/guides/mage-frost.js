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
 {a: "Evocation", t: "Below about 20% mana with 25+ sec of fight left. 8 min cooldown."},
 {a: "Mage Armor", t: "Mana regeneration while casting in groups."},
 {a: "Arcane Concentration", t: "Free spells now and then."}
]};
const STATS = {id: "stats", t: "Stats", type: "stats", items: [
 {t: "Spell hit to 17%", x: "Missed spells are a huge loss."},
 {t: "Spell damage, then critical chance", x: "Ice Shards doubles Frost crit damage. Then haste, Intellect, spell piercing and Spirit."}
]};
const AOE = {id: "aoe", t: "AoE", type: "prio", q: 1, items: [
 {a: "Flamestrike", w: "Safe to use", t: "It makes a lot of threat."},
 {a: "Blizzard", w: "Packs"},
 {a: "Cone of Cold", w: "Ready", t: "Ideally with Winter's Chill stacks. Cold Snap can reset it."},
 {a: "Arcane Explosion", w: "Filler"},
 {a: "Frost Nova", w: "Positioning", t: "Freezes the pack for Shatter and Ice Lance, and keeps melee off you."}
]};
module.exports = {
 cls: "mage", spec: "Frost", slug: "frost", tree: 2, role: "Ranged DPS",
 blurb: "A freeze-and-shatter caster: Frostbolt to fish for Fingers of Frost, huge Ice Lances on frozen targets, Winter's Chill into Cone of Cold, and Ice Barrier always up.",
 difficulty: 2,
 strengths: ["The safest Mage spec", "Great AoE in dungeons", "Ice Barrier boosts damage and survival"],
 weaknesses: ["Best on targets that can be frozen", "Lower damage on bosses that cannot be frozen"],
 activities: [{
  id: "raiding", name: "Raid DPS", format: "dps", verified: "2026-12-21", patch: "1.60.1", level: "60",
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
    {a: "Arcane Intellect", t: "And an armor: Mage Armor for mana."},
    {a: "Ice Barrier", t: "Cast it right before the pull."},
    {a: "Frostbolt", t: "Open with it."}
   ]},
   {id: "st", t: "Single-Target Priority (CoC + Meditation)", type: "prio", q: 1, items: [
    {a: "Ice Barrier", w: "Dropped, 25+ sec left", t: "Recast it when the buff is nearly gone."},
    {a: "Ice Lance", w: "2 Fingers of Frost", t: "Or 1 stack while a Frostbolt is flying to the target. 8 sec cooldown."},
    {a: "Cone of Cold", w: "5 Winter's Chill stacks", t: "Each stack adds 20% damage and 7% spell damage to it."},
    {a: "Fire Blast", w: "Fight ends before a Frostbolt would land", t: "Or Ice Lance."},
    {a: "Frostbolt", w: "Filler"}
   ]},
   {id: "st2", t: "Single-Target Priority (Incineration)", type: "prio", items: [
    {a: "Ice Barrier", w: "Dropped, 25+ sec left"},
    {a: "Ice Lance", w: "2 Fingers of Frost", t: "Or 1 stack while a Frostbolt is in the air."},
    {a: "Arcane Missiles", w: "Missile Barrage"},
    {a: "Frostbolt", w: "Filler"}
   ]},
   AOE,
   {id: "cds", t: "Cooldowns", type: "cards", q: 1, items: [
    {t: "Cold Snap", a: ["Cold Snap"], x: "Save it for what the fight needs: a second Ice Barrier or Ice Block, or a missed Cone of Cold."},
    {t: "Ice Block", a: ["Ice Block"], x: "10 sec immunity to skip a mechanic or fix a mistake."},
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
