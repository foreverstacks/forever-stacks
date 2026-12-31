// Elemental Shaman: raid DPS. Verified 2026-12-21 against Forever client data and live tooltips (talents.json),
// Method's Elemental guide (Dec 8, builds "Standard (Single Target)" and "Fire Nova", exact points and level order read from its
// talent calculator) and Icy Veins' Elemental rotation page (Nov 7).
const pick = require("../why/shaman.js");
const B0 = {"Tidal Focus": 5, "Mindfulness": 3, "Shamanistic Focus": 1, "Thundering Strikes": 5, "Ancestral Knowledge": 5, "Lightning Mastery": 1, "Lightning Overload": 3, "Call of Thunder": 1, "Elemental Reach": 2, "Eye of the Storm": 3, "Elemental Fury": 5, "Elemental Focus": 1, "Call of Flame": 3, "Elemental Alacrity": 3, "Concussion": 5, "Convection": 5}, B1 = {"Tidal Focus": 5, "Mindfulness": 3, "Shamanistic Focus": 1, "Thundering Strikes": 5, "Ancestral Knowledge": 5, "Lightning Mastery": 1, "Lightning Overload": 3, "Call of Thunder": 1, "Eye of the Storm": 3, "Trial by Fire": 2, "Elemental Fury": 5, "Elemental Focus": 1, "Call of Flame": 3, "Elemental Alacrity": 3, "Concussion": 5, "Convection": 5};
module.exports = {
 cls: "shaman", spec: "Elemental", slug: "elemental", tree: 0, role: "Ranged DPS",
 blurb: "A lightning caster: Flame Shock up, Lightning Bolt as the filler, Chain Lightning and Fire Nova for packs, and Lightning Mastery for burst.",
 difficulty: 2,
 strengths: ["Strong AoE with Chain Lightning and Fire Nova", "Totems for the group"],
 weaknesses: ["Mana is tight", "High threat"],
 activities: [{
  id: "raiding", name: "Raid DPS", format: "dps", verified: "2026-12-31", patch: "1.60.1", level: "60",
  title: "Elemental Shaman Raid DPS Build and Rotation",
  desc: "The Elemental Shaman raid build and rotation for WoW Forever: Standard and Fire Nova builds explained, Flame Shock, Lightning Bolt, Chain Lightning and Lightning Mastery, AoE with Fire Nova and Magma Totem, totems and mana.",
  intro: "Most of your time is Lightning Bolt, with short breaks to keep Flame Shock up. Lightning Mastery is your burst: faster Bolts and no Chain Lightning cooldown for 15 sec. On packs, Fire Nova around your Fire totem and Chain Lightning do the work.",
  builds: [{
   id: "standard", name: "Standard (Single Target)", def: true, levels: "60", diff: 2,
   summary: "32 points in Elemental for Elemental Alacrity, Lightning Overload, Call of Thunder, Elemental Fury and Lightning Mastery, 11 in Enhancement, 8 in Restoration for Tidal Focus and Mindfulness.",
   pros: ["Almost every point is locked in", "Tidal Focus and Mindfulness for mana"],
   cons: ["Weaker on big packs than the Fire Nova build"],
   talents: B0,
   order: [["Concussion", 5], ["Elemental Alacrity", 3], ["Call of Flame", 2], ["Elemental Focus", 1], ["Call of Flame", 1], ["Convection", 3], ["Eye of the Storm", 3], ["Convection", 2], ["Lightning Overload", 3], ["Call of Thunder", 1], ["Elemental Reach", 1], ["Elemental Fury", 5], ["Lightning Mastery", 1], ["Thundering Strikes", 5], ["Ancestral Knowledge", 5], ["Shamanistic Focus", 1], ["Tidal Focus", 5], ["Mindfulness", 3], ["Elemental Reach", 1]],
   why: pick(B0)
  }, {
   id: "fire-nova", name: "Fire Nova", levels: "60", diff: 2,
   summary: "The same core with Trial by Fire for stronger, faster Fire Nova. Better on multiple targets, but more mana-hungry.",
   pros: ["Much stronger Fire Nova and longer Magma Totem"],
   cons: ["Costs more mana"],
   talents: B1,
   order: [["Concussion", 5], ["Elemental Alacrity", 3], ["Call of Flame", 2], ["Elemental Focus", 1], ["Call of Flame", 1], ["Convection", 3], ["Trial by Fire", 2], ["Eye of the Storm", 3], ["Lightning Overload", 3], ["Call of Thunder", 1], ["Convection", 1], ["Elemental Fury", 5], ["Lightning Mastery", 1], ["Ancestral Knowledge", 5], ["Thundering Strikes", 5], ["Shamanistic Focus", 1], ["Tidal Focus", 5], ["Mindfulness", 3], ["Convection", 1]],
   why: pick(B1)
  }],
  sections: [
   {id: "prepull", t: "Before the Pull", type: "steps", q: 1, items: [
    {a: ["Windfury Totem", "Strength of Earth Totem"], t: "Place them near the melee."},
    {a: ["Mana Spring Totem", "Searing Totem"], t: "Place the Fire totem last, because it doesn't last as long. Magma Totem for packs."},
    {a: "Lightning Shield", t: "Keep it up."}
   ]},
   {id: "opener", t: "Boss Opener", type: "steps", q: 1, items: [
    {a: "Lightning Bolt", t: "Start casting just before the pull, with your totems down."},
    {a: "Flame Shock", t: "Right after it."},
    {a: "Lightning Mastery", t: "With your trinkets and racial. Keep casting Lightning Bolt, then follow the priority."}
   ]},
   {id: "st", t: "Single-Target Priority", type: "prio", q: 1, items: [
    {a: "Flame Shock", w: "Missing or running out", t: "Keep it up. It lasts 21 sec with your talents."},
    {a: "Lightning Mastery", w: "Ready", t: "For 15 sec Lightning Bolt casts half a second faster, so keep casting it."},
    {a: "Chain Lightning", w: "Clearcasting", t: "When it is free, but not during Lightning Mastery. In a short fight where your mana will last you can also use it whenever it is ready."},
    {a: "Lightning Bolt", w: "Filler", t: "For everything else."}
   ]},
   {id: "moving", t: "When You Have to Move", type: "list", q: 1, items: [
    {a: "Flame Shock", t: "If it is running out."},
    {a: "Earth Shock", t: "Otherwise, unless you need it to interrupt. They share a cooldown."}
   ]},
   {id: "aoe", t: "AoE Priority", type: "prio", q: 1, items: [
    {a: "Magma Totem", w: "Not down", t: "Placed last right before the pull."},
    {a: "Lightning Mastery", w: "Ready", t: "Then Chain Lightning until it ends."},
    {a: "Chain Lightning", w: "Ready", t: "On cooldown."},
    {a: "Fire Nova", w: "Ready", t: "On cooldown. It hits around your Fire totem, so you need one down."},
    {a: "Flame Shock", w: "Target without it", t: "Skip it and Lightning Bolt on long packs if you would run out of mana."}
   ]},
   {id: "mana", t: "Mana", type: "list", items: [
    {a: "Elemental Focus", t: "Clearcasting makes your next damage spell free."},
    {a: "Mindfulness", t: "Part of your mana regeneration keeps going while you cast."},
    {a: "Mana Tide Totem", t: "If a Restoration Shaman is in your group, it restores mana for 12 sec. Use it after spending about 20% mana."},
    {a: "Mana Spring Totem", t: "Your water totem when nothing else is needed."}
   ]},
   {id: "utility", t: "Utility", type: "list", items: [
    {a: "Earth Shock", t: "Your interrupt."},
    {a: "Purge", t: "Removes 2 magic buffs from an enemy."},
    {a: "Tremor Totem", t: "Removes fear, charm and sleep from your party."}
   ]},
   {id: "stats", t: "Stats", type: "stats", items: [
    {t: "12% spell hit from gear", x: "Tidal Focus gives the other 5%. Your top stat until capped."},
    {t: "Spell power", x: "Then haste, critical chance, Intellect, mana every 5 sec and Spirit."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Chain Lightning on cooldown all fight", x: "It costs more than twice as much mana as Lightning Bolt. On one target, save it for Clearcasting."},
    {t: "Fire Nova with no Fire totem", x: "It explodes from your totem."},
    {t: "Pulling threat", x: "Elemental makes a lot of threat. Give the tank a moment."}
   ]}
  ],
  links: [["bis/shaman/elemental", "Elemental Shaman BiS Gear"], ["ench/shaman/elemental", "Elemental Shaman Enchants"], ["cons/shaman", "Shaman Consumables"], ["raids/bd", "Barrow Deeps Raid Guide"], ["raids/hs", "Hyjal Summit Raid Guide"]],
  sources: [
   ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/shaman", "2026-12-21"],
   ["Method: Elemental Shaman talents", "https://www.method.gg/wow-forever/class-guides/elemental-shaman/talents", "2026-12-08"],
   ["Method: Elemental Shaman rotation", "https://www.method.gg/wow-forever/class-guides/elemental-shaman/rotation-and-playstyle", "2026-12-08"],
   ["Icy Veins: Elemental Shaman rotation", "https://www.icy-veins.com/wow-forever/elemental-shaman-ranged-dps-pve-rotation-cooldowns-abilities", "2026-11-07"]
  ]
 }]
};
