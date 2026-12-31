// Arcane Mage: raid DPS. Verified 2026-12-21 against Forever client data and live tooltips (talents.json),
// Method's Arcane guide (Dec 2, builds "Arcane / Pyroblast" and "Pure Arcane", exact points and level order read from its
// talent calculator) and Icy Veins' Arcane rotation page (Nov 10).
const pick = require("../why/mage.js");
const B0 = {"Precision": 3, "Heating Up": 1, "Pyroblast": 1, "Ignite": 5, "Accelerant": 2, "Incineration": 5, "Improved Fire Blast": 2, "Arcane Power": 1, "Arcane Instability": 3, "Arcane Mind": 5, "Presence of Mind": 1, "Arcane Meditation": 3, "Arcane Blast": 1, "Arcane Impact": 3, "Missile Barrage": 2, "Arcane Concentration": 5, "Arcane Subtlety": 2, "Improved Channeling": 5, "Arcane Wrath": 1}, B1 = {"Precision": 3, "Accelerant": 5, "Incineration": 5, "Arcane Power": 1, "Arcane Instability": 3, "Arcane Mind": 5, "Presence of Mind": 1, "Arcane Meditation": 3, "Improved Counterspell": 2, "Arcane Blast": 1, "Arcane Impact": 3, "Arcane Geometry": 2, "Missile Barrage": 2, "Arcane Concentration": 5, "Arcane Subtlety": 2, "Improved Channeling": 5, "Wand Specialization": 2, "Arcane Wrath": 1};
module.exports = {
 cls: "mage", spec: "Arcane", slug: "arcane", tree: 0, role: "Ranged DPS",
 blurb: "A build-and-spend caster: stack Arcane Blast, then cash the stacks in on Arcane Wrath, Pyroblast or a free Arcane Missiles, with Arcane Power for big burst.",
 difficulty: 3,
 strengths: ["Very high burst inside Arcane Power", "Steady damage that does not lean on procs", "High skill ceiling"],
 weaknesses: ["Very mana-hungry", "Mostly hard casts, so you stand still", "Weaker defensives than Frost"],
 activities: [{
  id: "raiding", name: "Raid DPS", format: "dps", verified: "2026-12-31", patch: "1.60.1", level: "60",
  title: "Arcane Mage Raid DPS Build and Rotation",
  desc: "The Arcane Mage raid build and rotation for WoW Forever: Arcane / Pyroblast and Pure Arcane builds explained, Arcane Blast stacks, Arcane Wrath, Missile Barrage, Arcane Power, Presence of Mind, AoE and mana.",
  intro: "Arcane weaves Fire spells into its rotation. Each Arcane Blast adds spell damage from your Intellect (up to 4 stacks) but makes the next one cost more mana. Pyroblast at 3 Heating Up, Fire Blast and Arcane Wrath on cooldown, every free Arcane Missiles from Missile Barrage, and Arcane Blast as the filler while your mana allows.",
  builds: [{
   id: "arcane-pyroblast", name: "Arcane / Pyroblast", def: true, levels: "60", diff: 4,
   summary: "32 Arcane, 16 Fire for Pyroblast, Heating Up, Ignite and Incineration, 3 Frost for Precision. Pyroblast at 3 Heating Up stacks and 4 Arcane Blast stacks is a huge hit.",
   pros: ["The highest damage of the two", "Huge Pyroblasts in Arcane Power"],
   cons: ["More to track: Heating Up and Arcane Blast stacks"],
   talents: B0,
   order: [["Improved Channeling", 5], ["Arcane Subtlety", 2], ["Arcane Concentration", 5], ["Missile Barrage", 2], ["Arcane Blast", 1], ["Arcane Wrath", 1], ["Arcane Meditation", 3], ["Arcane Impact", 3], ["Presence of Mind", 1], ["Arcane Mind", 5], ["Arcane Instability", 3], ["Arcane Power", 1], ["Accelerant", 1], ["Incineration", 5], ["Accelerant", 1], ["Ignite", 5], ["Pyroblast", 1], ["Improved Fire Blast", 2], ["Heating Up", 1], ["Precision", 3]],
   why: pick(B0)
  }, {
   id: "pure-arcane", name: "Pure Arcane", levels: "60", diff: 3,
   summary: "38 Arcane, 10 Fire for Accelerant 5/5 and Incineration, 3 Frost for Precision. Simpler: Arcane Blast into Arcane Wrath and Missile Barrage.",
   pros: ["Simpler rotation", "Has flexible points to move"],
   cons: ["Less damage than Arcane / Pyroblast"],
   talents: B1,
   order: [["Precision", 3], ["Improved Channeling", 5], ["Incineration", 5], ["Accelerant", 5], ["Arcane Subtlety", 2], ["Arcane Concentration", 5], ["Missile Barrage", 2], ["Arcane Geometry", 2], ["Arcane Impact", 3], ["Arcane Blast", 1], ["Arcane Meditation", 3], ["Arcane Wrath", 1], ["Presence of Mind", 1], ["Arcane Mind", 5], ["Arcane Instability", 3], ["Arcane Power", 1], ["Wand Specialization", 2], ["Improved Counterspell", 2]],
   why: pick(B1),
   note: "The order below is Method's order for this build. Another published guide uses a pure Arcane list of 35/13/3 and casts free Arcane Missiles before Arcane Wrath, so both orders are in use. Wand Specialization, Improved Counterspell and Arcane Geometry are flexible points. For AoE, Method suggests Improved Flamestrike instead (keep 1 point in Wand Specialization)."
  }],
  sections: [
   {id: "prepull", t: "Before the Pull", type: "steps", q: 1, items: [
    {a: "Arcane Intellect", t: "On yourself and the group."},
    {a: "Mage Armor", t: "Keeps half your mana regeneration going while you cast. Ice Armor only when survival matters more."},
    {a: "Conjure Mana Ruby", t: "Have a gem ready."}
   ]},
   {id: "opener", t: "Boss Opener", type: "steps", q: 1, items: [
    {a: "Pyroblast", t: "Cast it so it lands as the tank pulls. Pure Arcane opens with Arcane Wrath instead."},
    {a: "Arcane Blast", t: "Build to 4 stacks."},
    {a: "Arcane Power", t: "With your trinkets. Then follow the priority."}
   ]},
   {id: "st", t: "Single-Target Priority (Arcane / Pyroblast)", type: "prio", q: 1, for: ["arcane-pyroblast"], items: [
    {a: "Pyroblast", w: "3 Heating Up stacks", t: "At 3 stacks it casts 75% faster."},
    {a: "Fire Blast", w: "Under 3 Heating Up", t: "On cooldown, until you have 3 stacks."},
    {a: "Arcane Missiles", w: "Missile Barrage", t: "Free and twice as fast. Don't wait for 4 stacks."},
    {a: "Arcane Wrath", w: "4 Arcane Blast stacks", t: "It gets the most from the extra spell damage."},
    {a: "Arcane Blast", w: "Filler", t: "Builds stacks, as long as your mana lasts. Each stack gives spell damage, up to 4, but makes the next one cost more mana."}
   ]},
   {id: "adv", t: "Advanced: Once the Basics Feel Easy", type: "list", for: ["arcane-pyroblast"], items: [
    {a: "Pyroblast", t: "With time left on Heating Up, build to 4 Arcane Blast stacks before you cast that Pyroblast. Don't wait if Fire Blast is almost ready again, or if Heating Up is about to end."},
    {a: "Arcane Wrath", t: "If you can't afford 4 stacks, casting it with fewer is fine."}
   ]},
   {id: "st2", t: "Single-Target Priority (Pure Arcane)", type: "prio", for: ["pure-arcane"], items: [
    {a: "Arcane Power", w: "Enough mana and big spells ready"},
    {a: "Presence of Mind", w: "4 Arcane Blast stacks", t: "For an instant Arcane Wrath."},
    {a: "Arcane Wrath", w: "4 Arcane Blast stacks"},
    {a: "Arcane Missiles", w: "Missile Barrage"},
    {a: "Arcane Blast", w: "Filler", t: "If mana allows, otherwise wand."}
   ]},
   {id: "cds", t: "Cooldowns", type: "cards", q: 1, items: [
    {t: "Arcane Power", a: ["Arcane Power"], x: "30% more damage for 15 sec, but spells cost 30% more mana. Use it at 4 Arcane Blast stacks, when you can stand still."},
    {t: "Presence of Mind", a: ["Presence of Mind", "Arcane Wrath"], x: "Makes your next spell instant. Use it on Arcane Wrath at 4 stacks."}
   ]},
   {id: "aoe", t: "AoE", type: "steps", q: 1, items: [
    {a: "Flamestrike", t: "Pre-cast it when it is safe, then Blink into range. It makes a lot of threat."},
    {a: "Arcane Explosion", t: "Spam it."},
    {a: "Presence of Mind", t: "For an instant Flamestrike once the first one ends (about 8 sec)."}
   ]},
   {id: "mana", t: "Mana", type: "list", items: [
    {a: "Conjure Mana Ruby", t: "1000 to 1200 mana, instant. Use it once you are below 80% mana."},
    {a: "Evocation", t: "At about 15% mana, when you can channel all 8 sec. 8 min cooldown."},
    {a: "Arcane Concentration", t: "Free spells now and then."},
    {a: "Fireball", t: "Short on mana in a long fight? Let your Arcane Blast stacks run out and cast Rank 1 Fireball while you wait."},
    {a: "Arcane Power", t: "Spells cost 30% more inside it, so only use it with mana to spare."}
   ]},
   {id: "utility", t: "Utility", type: "list", items: [
    {a: "Counterspell", t: "Your interrupt."},
    {a: "Polymorph", t: "Crowd control in dungeons."},
    {a: "Blink", t: "Escape mechanics and melee."},
    {a: "Frost Nova", t: "Roots nearby enemies so you can Blink away."}
   ]},
   {id: "stats", t: "Stats", type: "stats", items: [
    {t: "17% spell hit from gear", x: "Missed spells are a huge loss."},
    {t: "Spell damage", x: "Then critical chance, spell piercing, haste, Intellect and Spirit."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Spamming Arcane Blast until you are empty", x: "Its cost climbs with every stack."},
    {t: "Wasting Missile Barrage", x: "Free fast missiles are a large part of your damage."},
    {t: "Arcane Power with low mana", x: "Spells cost 30% more inside it."}
   ]}
  ],
  links: [["bis/mage/arcane", "Arcane Mage BiS Gear"], ["ench/mage/arcane", "Arcane Mage Enchants"], ["cons/mage", "Mage Consumables"], ["raids/bd", "Barrow Deeps Raid Guide"], ["raids/hs", "Hyjal Summit Raid Guide"]],
  sources: [
   ["wowforever.be: Pure Arcane talent list (35/13/3)", "https://wowforever.be/talents/mage/?t=050205223101311531-5500003-003", "2026-12-28"],
   ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/mage", "2026-12-21"],
   ["Method: Arcane Mage talents", "https://www.method.gg/wow-forever/class-guides/arcane-mage/talents", "2026-12-02"],
   ["Method: Arcane Mage rotation", "https://www.method.gg/wow-forever/class-guides/arcane-mage/rotation-and-playstyle", "2026-12-02"],
   ["Icy Veins: Arcane Mage rotation", "https://www.icy-veins.com/wow-forever/arcane-mage-ranged-dps-pve-rotation-cooldowns-abilities", "2026-11-10"]
  ]
 }]
};
