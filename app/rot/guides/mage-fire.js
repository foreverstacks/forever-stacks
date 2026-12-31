// Fire Mage: raid DPS. Verified 2026-12-21 against Forever client data and live tooltips (talents.json),
// Method's Fire guide (Dec 2, builds "Fireball / Arcane" and "Frostfire + Shatter", exact points and level order read from its
// talent calculator) and Icy Veins' Fire rotation page (Dec 13, "Fixed Fire Rotation").
const pick = require("../why/mage.js");
const B0 = {"Precision": 3, "Combustion": 1, "Fire Power": 3, "Critical Mass": 3, "Master of Elements": 3, "Heating Up": 1, "Improved Scorch": 3, "Pyroblast": 1, "Ignite": 5, "Accelerant": 5, "Incineration": 5, "Improved Fire Blast": 2, "Arcane Meditation": 1, "Arcane Blast": 1, "Missile Barrage": 2, "Arcane Concentration": 5, "Arcane Subtlety": 2, "Improved Channeling": 5}, B1 = {"Fingers of Frost": 2, "Ice Lance": 1, "Shatter": 3, "Ice Block": 1, "Frost Channeling": 3, "Frostbite": 2, "Ice Shards": 5, "Precision": 3, "Frost Warding": 2, "Fire Power": 3, "Critical Mass": 3, "Master of Elements": 1, "Heating Up": 1, "Improved Scorch": 3, "Pyroblast": 1, "Ignite": 5, "Accelerant": 5, "Incineration": 5, "Improved Fire Blast": 2};
module.exports = {
 cls: "mage", spec: "Fire", slug: "fire", tree: 1, role: "Ranged DPS",
 blurb: "A crit-hungry caster: keep 5 Scorch stacks up, build Heating Up with crits and Fire Blast, then fire a fast, huge Pyroblast, with Ignite burning on top.",
 difficulty: 3,
 strengths: ["Massive damage spikes from Pyroblast", "Ignite is your own now"],
 weaknesses: ["Gives up most utility and defense", "Leans on critical strikes"],
 activities: [{
  id: "raiding", name: "Raid DPS", format: "dps", verified: "2026-12-31", patch: "1.60.1", level: "60",
  title: "Fire Mage Raid DPS Build and Rotation",
  desc: "The Fire Mage raid build and rotation for WoW Forever: Fireball / Arcane and Frostfire + Shatter builds explained, Improved Scorch stacks, Heating Up and Pyroblast, Combustion, Fingers of Frost, AoE and mana.",
  intro: "Keep 5 stacks of Improved Scorch on the target, crit with Fireball, Frostfire Bolt, Fire Blast and Scorch to build Heating Up, and cast Pyroblast at 3 stacks, when it becomes a quick, huge hit. Ignite adds damage to every Fire crit.",
  builds: [{
   id: "fireball-arcane", name: "Fireball / Arcane", def: true, levels: "60", diff: 3,
   summary: "32 Fire with Combustion, 16 Arcane for Arcane Blast and Missile Barrage, 3 Frost for Precision. Keep 1 Arcane Blast stack up for the spell damage buff.",
   pros: ["Combustion for burst", "Free Arcane Missiles from Missile Barrage"],
   cons: ["Little defense"],
   talents: B0,
   order: [["Precision", 3], ["Incineration", 5], ["Accelerant", 5], ["Ignite", 5], ["Pyroblast", 1], ["Improved Fire Blast", 2], ["Master of Elements", 2], ["Heating Up", 1], ["Critical Mass", 3], ["Improved Scorch", 3], ["Fire Power", 3], ["Combustion", 1], ["Improved Channeling", 5], ["Arcane Subtlety", 2], ["Arcane Concentration", 5], ["Missile Barrage", 2], ["Arcane Blast", 1], ["Arcane Meditation", 1], ["Master of Elements", 1]],
   why: pick(B0)
  }, {
   id: "frostfire-shatter", name: "Frostfire + Shatter", levels: "60", diff: 4,
   summary: "29 Fire, 22 Frost. Frostfire Bolt is both Fire and Frost: its chill procs Fingers of Frost and Frostbite freezes, and Shatter turns those into crits for Heating Up and Ignite.",
   pros: ["Ice Block for safety", "Very high crit rate on frozen targets"],
   cons: ["Needs targets that can be frozen to shine"],
   talents: B1,
   order: [["Incineration", 5], ["Accelerant", 5], ["Ignite", 5], ["Pyroblast", 1], ["Improved Fire Blast", 2], ["Heating Up", 1], ["Master of Elements", 1], ["Improved Scorch", 3], ["Critical Mass", 3], ["Fire Power", 3], ["Frost Warding", 2], ["Precision", 3], ["Ice Shards", 5], ["Frostbite", 2], ["Frost Channeling", 3], ["Ice Lance", 1], ["Ice Block", 1], ["Shatter", 3], ["Fingers of Frost", 2]],
   why: pick(B1)
  }],
  sections: [
   {id: "prepull", t: "Before the Pull", type: "steps", q: 1, items: [
    {a: "Arcane Intellect", t: "On yourself and the group."},
    {a: "Mage Armor", t: "Mana regeneration while casting, or Ice Armor when you need to survive."}
   ]},
   {id: "opener", t: "Boss Opener", type: "steps", q: 1, items: [
    {a: "Pyroblast", t: "Cast it so it lands as the tank pulls."},
    {a: "Scorch", t: "Until the target has 5 stacks."},
    {a: "Combustion", t: "With your trinkets. Then follow the priority."}
   ]},
   {id: "st", t: "Single-Target Priority (Fireball / Arcane)", type: "prio", q: 1, items: [
    {a: "Pyroblast", w: "3 Heating Up stacks", t: "At 3 stacks it casts 75% faster."},
    {a: "Fire Blast", w: "Under 3 Heating Up", t: "On cooldown, until you have 3 stacks. It always adds a stack."},
    {a: "Scorch", w: "Under 5 stacks, or 5 sec left", t: "Keep 5 Scorch stacks on the target. Each one is 3% more of your Fire damage, and one cast refreshes all 5."},
    {a: "Arcane Blast", w: "Buff missing", t: "Once for its spell damage. Recast it when the 18 sec buff ends."},
    {a: "Arcane Missiles", w: "Missile Barrage"},
    {a: "Fireball", w: "Filler", t: "Scorch Rank 1 instead when mana is low and you have no Clearcasting."}
   ]},
   {id: "cds", t: "Cooldowns", type: "cards", q: 1, items: [
    {t: "Combustion", a: ["Combustion"], x: "10% more critical chance with every Fire hit, and it ends after 3 crits. Use it once your 5 Scorch stacks are up, together with your trinkets."}
   ]},
   {id: "st2", t: "Single-Target Priority (Frostfire + Shatter)", type: "prio", q: 1, items: [
    {a: "Scorch", w: "Under 5 stacks or about to drop", t: "Keep 5 stacks up."},
    {a: "Pyroblast", w: "3 Heating Up stacks"},
    {a: "Fire Blast", w: "Fingers of Frost", t: "With 1 stack, or 2 stacks while a Frostfire Bolt is in the air."},
    {a: "Frostfire Bolt", w: "Fingers of Frost"},
    {a: "Fire Blast", w: "Ready"},
    {a: "Frostfire Bolt", w: "Filler", t: "Scorch Rank 1 when mana is low."}
   ]},
   {id: "moving", t: "When You Have to Move", type: "list", q: 1, items: [
    {a: "Fire Blast", t: "Instant, so use it while you move."},
    {a: "Scorch", t: "Your quickest cast between short steps."}
   ]},
   {id: "aoe", t: "AoE", type: "steps", q: 1, items: [
    {a: "Flamestrike", t: "Open with it."},
    {a: "Cone of Cold", t: "On cooldown, if it is safe to be close."},
    {a: "Arcane Explosion", t: "In between, also only if it is safe."}
   ]},
   {id: "mana", t: "Mana", type: "list", items: [
    {a: "Master of Elements", t: "Crits refund 30% of base mana cost."},
    {a: "Conjure Mana Ruby", t: "1000 to 1200 mana. Use it once you are below 80% mana."},
    {a: "Evocation", t: "At about 10% mana, when you can channel all 8 sec. 8 min cooldown."}
   ]},
   {id: "utility", t: "Utility", type: "list", items: [
    {a: "Counterspell", t: "Your interrupt."},
    {a: "Polymorph", t: "Crowd control in dungeons."},
    {a: "Blink", t: "Escape and reposition."},
    {a: "Ice Block", t: "Frostfire + Shatter build only."}
   ]},
   {id: "stats", t: "Stats", type: "stats", items: [
    {t: "17% spell hit from gear", x: "Missed spells are a huge loss."},
    {t: "Spell damage, then critical chance", x: "Almost all Fire damage comes from crits. Then haste, spell piercing, Intellect and Spirit."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Letting Scorch stacks drop", x: "You lose up to 15% Fire damage and must rebuild 5 stacks."},
    {t: "Hard-casting Pyroblast without Heating Up", x: "It is a 6 sec cast without stacks."},
    {t: "Combustion before 5 Scorch stacks", x: "Line it up with the full debuff and your other cooldowns."}
   ]}
  ],
  links: [["bis/mage/fire", "Fire Mage BiS Gear"], ["ench/mage/fire", "Fire Mage Enchants"], ["cons/mage", "Mage Consumables"], ["raids/bd", "Barrow Deeps Raid Guide"], ["raids/hs", "Hyjal Summit Raid Guide"]],
  sources: [
   ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/mage", "2026-12-21"],
   ["Method: Fire Mage talents", "https://www.method.gg/wow-forever/class-guides/fire-mage/talents", "2026-12-02"],
   ["Method: Fire Mage rotation", "https://www.method.gg/wow-forever/class-guides/fire-mage/rotation-and-playstyle", "2026-12-02"],
   ["Icy Veins: Fire Mage rotation", "https://www.icy-veins.com/wow-forever/fire-mage-ranged-dps-pve-rotation-cooldowns-abilities", "2026-12-13"]
  ]
 }]
};
