// Enhancement Shaman: raid DPS. Verified 2026-12-21 against Forever client data and live tooltips (talents.json),
// Method's Enhancement guide (Dec 3, builds "Recommended" and "Extra Hit & Mana Regen", exact points and level order read from its
// talent calculator) and Icy Veins' Enhancement rotation page (Dec 7, after the Maelstrom Weapon hotfix).
const pick = require("../why/shaman.js");
const B0 = {"Rage of the Farseer": 1, "Maelstrom Weapon": 5, "Improved Stormstrike": 2, "Stormstrike": 1, "Mental Quickness": 2, "Spirit Weapons": 1, "Flurry": 5, "Shamanistic Focus": 1, "Elemental Weapons": 3, "Thundering Strikes": 5, "Mental Dexterity": 3, "Ancestral Knowledge": 5, "Trial by Fire": 2, "Reverberation": 3, "Elemental Focus": 1, "Elemental Devastation": 3, "Call of Flame": 3, "Concussion": 5}, B1 = {"Tidal Focus": 5, "Mindfulness": 3, "Rage of the Farseer": 1, "Maelstrom Weapon": 5, "Improved Stormstrike": 2, "Stormstrike": 1, "Mental Quickness": 2, "Spirit Weapons": 1, "Flurry": 5, "Shamanistic Focus": 1, "Elemental Weapons": 3, "Thundering Strikes": 5, "Mental Dexterity": 3, "Ancestral Knowledge": 3, "Elemental Focus": 1, "Elemental Devastation": 3, "Call of Flame": 2, "Concussion": 5};
module.exports = {
 cls: "shaman", spec: "Enhancement", slug: "enhancement", tree: 1, role: "Melee DPS",
 blurb: "A two-handed melee shaman that weaves spells: Stormstrike, instant Lightning Bolts from Maelstrom Weapon, shocks and Fire Nova, with Windfury Weapon.",
 difficulty: 3,
 strengths: ["High burst damage", "Melee and spell damage together", "Totems for the group"],
 weaknesses: ["Mana can run short", "Depends on a good weapon", "Needs to stay in melee"],
 activities: [{
  id: "raiding", name: "Raid DPS", format: "dps", verified: "2026-12-21", patch: "1.60.1", level: "60",
  title: "Enhancement Shaman Raid DPS Build and Rotation",
  desc: "The Enhancement Shaman raid build and rotation for WoW Forever: Recommended and Extra Hit builds explained, Windfury Weapon, Stormstrike, Maelstrom Weapon Lightning Bolts, shocks, Fire Nova, Rage of the Farseer and mana.",
  intro: "Enhancement stays in melee with a two-handed weapon and Windfury Weapon, keeps a Fire totem and Flame Shock up, uses Stormstrike on cooldown and throws an instant Lightning Bolt each time Maelstrom Weapon reaches 5 stacks.",
  builds: [{
   id: "recommended", name: "Recommended", def: true, levels: "60", diff: 3,
   summary: "34 points in Enhancement for Stormstrike, Flurry, Improved Stormstrike, Maelstrom Weapon and Rage of the Farseer, 17 in Elemental for Call of Flame and Trial by Fire.",
   pros: ["The most raw damage", "Strong on packs with Call of Flame and Trial by Fire"],
   cons: ["Less mana regeneration and hit"],
   talents: B0,
   order: [["Thundering Strikes", 5], ["Mental Dexterity", 3], ["Ancestral Knowledge", 2], ["Shamanistic Focus", 1], ["Elemental Weapons", 3], ["Ancestral Knowledge", 1], ["Stormstrike", 1], ["Flurry", 4], ["Improved Stormstrike", 2], ["Spirit Weapons", 1], ["Mental Quickness", 2], ["Maelstrom Weapon", 5], ["Rage of the Farseer", 1], ["Concussion", 5], ["Elemental Devastation", 3], ["Call of Flame", 2], ["Elemental Focus", 1], ["Call of Flame", 1], ["Reverberation", 3], ["Trial by Fire", 2], ["Flurry", 1], ["Ancestral Knowledge", 2]],
   why: pick(B0)
  }, {
   id: "extra-hit", name: "Extra Hit & Mana Regen", levels: "60", diff: 3,
   summary: "8 points in Restoration for Tidal Focus (+5% hit) and Mindfulness, 32 in Enhancement, 11 in Elemental.",
   pros: ["Free hit if hit gear is scarce", "Better mana on long fights"],
   cons: ["Less fire damage on packs"],
   talents: B1,
   order: [["Thundering Strikes", 5], ["Mental Dexterity", 3], ["Ancestral Knowledge", 2], ["Shamanistic Focus", 1], ["Elemental Weapons", 3], ["Ancestral Knowledge", 1], ["Stormstrike", 1], ["Flurry", 4], ["Improved Stormstrike", 1], ["Spirit Weapons", 1], ["Improved Stormstrike", 1], ["Tidal Focus", 5], ["Mindfulness", 3], ["Mental Quickness", 2], ["Maelstrom Weapon", 5], ["Rage of the Farseer", 1], ["Flurry", 1], ["Concussion", 5], ["Elemental Devastation", 3], ["Call of Flame", 2], ["Elemental Focus", 1]],
   why: pick(B1),
   note: "Pick this when hit is hard to find, fights are long or mana runs out. Short fights, dungeons or hit-capped gear favor the Recommended build."
  }],
  sections: [
   {id: "prepull", t: "Before the Pull", type: "steps", q: 1, items: [
    {a: "Windfury Weapon", t: "Your weapon imbue. Extra swings also build Maelstrom Weapon."},
    {a: "Lightning Shield", t: "Keep it up."},
    {a: "Strength of Earth Totem", t: "Plus Grace of Air Totem or whatever your group needs."}
   ]},
   {id: "st", t: "Single-Target Priority", type: "prio", q: 1, items: [
    {a: "Magma Totem", w: "No Fire totem", t: "Searing Totem if mana is short."},
    {a: "Flame Shock", w: "Not on target", t: "The shared shock cooldown goes to Flame Shock first."},
    {a: "Rage of the Farseer", w: "Ready", t: "With trinkets and racials."},
    {a: "Stormstrike", w: "Ready", t: "8 sec cooldown. It boosts your next Lightning Bolt or Earth Shock by 20%."},
    {a: "Lightning Bolt", w: "5 Maelstrom stacks", t: "Instant at 5 stacks. Never cast it with fewer: it resets your swing timer."},
    {a: "Earth Shock", w: "Shock ready", t: "When Flame Shock is up."},
    {a: "Fire Nova", w: "Fire totem down", t: "It explodes from your Fire totem."}
   ]},
   {id: "aoe", t: "AoE Priority", type: "prio", q: 1, items: [
    {a: "Magma Totem", w: "Not down", t: "First."},
    {a: "Fire Nova", w: "Ready", t: "Above Stormstrike on packs. 6 sec cooldown with Trial by Fire."},
    {a: "Flame Shock", w: "Ready", t: "Spread it across targets."},
    {a: "Stormstrike", w: "Ready", t: "Then Lightning Bolt at 5 stacks and Earth Shock."}
   ]},
   {id: "cds", t: "Cooldowns", type: "cards", q: 1, items: [
    {t: "Rage of the Farseer", a: ["Rage of the Farseer"], x: "+30% attack speed for 25 sec, 3 min cooldown. Use it on cooldown or save it for burst."}
   ]},
   {id: "mana", t: "Mana", type: "list", items: [
    {a: "Improved Stormstrike", t: "Stormstrike keeps 50% of your regeneration going while casting."},
    {a: "Mana Spring Totem", t: "Your go-to when mana runs short."},
    {a: "Searing Totem", t: "A cheaper Fire totem than Magma Totem."},
    {a: "Elemental Focus", t: "Free damage spells now and then."}
   ]},
   {id: "stats", t: "Stats", type: "stats", items: [
    {t: "Hit to 8% (spells up to 17%)", x: "Maelstrom Weapon gives 9% spell hit."},
    {t: "Strength", x: "Then Intellect (Mental Dexterity turns it into attack power), critical chance and Agility."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Lightning Bolt under 5 stacks", x: "It resets your swing timer and costs full mana."},
    {t: "Fire Nova without a Fire totem", x: "It does nothing."},
    {t: "Running out of mana", x: "Use Searing Totem and Mana Spring Totem, or the Extra Hit build."}
   ]}
  ],
  links: [["bis/shaman/enhancement", "Enhancement Shaman BiS Gear"], ["ench/shaman/enhancement", "Enhancement Shaman Enchants"], ["cons/shaman", "Shaman Consumables"], ["raids/bd", "Barrow Deeps Raid Guide"], ["raids/hs", "Hyjal Summit Raid Guide"]],
  sources: [
   ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/shaman", "2026-12-21"],
   ["Method: Enhancement Shaman talents", "https://www.method.gg/wow-forever/class-guides/enhancement-shaman/talents", "2026-12-03"],
   ["Method: Enhancement Shaman rotation", "https://www.method.gg/wow-forever/class-guides/enhancement-shaman/rotation-and-playstyle", "2026-12-03"],
   ["Icy Veins: Enhancement Shaman rotation", "https://www.icy-veins.com/wow-forever/enhancement-shaman-melee-dps-pve-rotation-cooldowns-abilities", "2026-12-07"]
  ]
 }]
};
