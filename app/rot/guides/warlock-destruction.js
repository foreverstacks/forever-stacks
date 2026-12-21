// Destruction Warlock: raid DPS. Verified 2026-12-21 against Forever client data and live tooltips (talents.json),
// Method's Destruction guide (Nov 29, "General" build, exact points and level order read from its talent calculator)
// and Icy Veins' Destruction rotation page (Dec 17).
const pick = require("../why/warlock.js");
const B0 = {"Incinerate": 1, "Shadow and Flame": 5, "Bane of Havoc": 1, "Fire and Brimstone": 3, "Agonizing Flames": 3, "Conflagrate": 1, "Ruin": 5, "Shadowburn": 1, "Aftermath": 5, "Cataclysm": 3, "Bane": 5, "Amplify Curse": 1, "Pandemic": 3, "Improved Bane of Agony": 2, "Improved Life Tap": 2, "Improved Corruption": 5, "Suppression": 5};
module.exports = {
 cls: "warlock", spec: "Destruction", slug: "destruction", tree: 2, role: "Ranged DPS",
 blurb: "A fire caster built around Immolate: Conflagrate without losing Immolate, Shadowburn with a free shard back, Incinerate as the filler, and Bane of Havoc for cleave.",
 difficulty: 2,
 strengths: ["Excellent cleave and AoE", "Lots of free crit", "Works in raids and dungeons"],
 weaknesses: ["A bit behind Affliction and Demonology on one target", "Needs Soul Shards for Shadowburn"],
 activities: [{
  id: "raiding", name: "Raid DPS", format: "dps", verified: "2026-12-21", patch: "1.60.1", level: "60",
  title: "Destruction Warlock Raid DPS Build and Rotation",
  desc: "The Destruction Warlock raid build and rotation for WoW Forever: the General build explained, Immolate, Conflagrate, Shadowburn and Incinerate, Bane of Doom, Bane of Havoc cleave, AoE and Life Tap.",
  intro: "Keep Immolate up so Incinerate hits 25% harder, Conflagrate and Shadowburn on cooldown (Shadow and Flame keeps Immolate and refunds the shard, and each gives a 20% damage buff), and Incinerate the rest of the time.",
  builds: [{
   id: "general", name: "General", def: true, levels: "60", diff: 2,
   summary: "33 Destruction for Conflagrate, Fire and Brimstone, Shadow and Flame, Bane of Havoc and Incinerate, 18 Affliction for Suppression, Improved Corruption and Pandemic.",
   pros: ["Strong cleave with Bane of Havoc", "Suppression eases hit in early gear"],
   cons: ["Slightly less single-target damage"],
   talents: B0,
   order: [["Bane", 5], ["Aftermath", 5], ["Cataclysm", 3], ["Ruin", 5], ["Suppression", 5], ["Improved Corruption", 5], ["Improved Bane of Agony", 2], ["Pandemic", 3], ["Conflagrate", 1], ["Shadowburn", 1], ["Agonizing Flames", 3], ["Bane of Havoc", 1], ["Fire and Brimstone", 3], ["Shadow and Flame", 5], ["Incinerate", 1], ["Improved Life Tap", 2], ["Amplify Curse", 1]],
   why: pick(B0)
  }],
  sections: [
   {id: "prepull", t: "Before the Pull", type: "steps", q: 1, items: [
    {t: "Summon your Succubus, Greater Firestone on your weapon, Soulstone on a healer, Healthstone ready, curses agreed."},
    {a: "Incinerate", t: "Pre-cast it from range so it lands on the pull, send your pet in, and Immolate just before the tank pulls."}
   ]},
   {id: "st", t: "Single-Target Priority", type: "prio", q: 1, items: [
    {a: "Curse of the Elements", w: "Your assigned curse"},
    {a: "Bane of Doom", w: "Target lives 1 min+", t: "Otherwise Amplify Curse and Bane of Agony."},
    {a: "Immolate", w: "Not on target"},
    {a: "Corruption", w: "Not on target"},
    {a: "Conflagrate", w: "Immolate up", t: "On cooldown. It no longer eats Immolate."},
    {a: "Shadowburn", w: "Ready", t: "On cooldown; Shadow and Flame refunds the shard."},
    {a: "Life Tap", w: "Below 30% mana", t: "Not in the last minute."},
    {a: "Incinerate", w: "Filler"}
   ]},
   {id: "cleave", t: "Cleave (2 Targets)", type: "prio", items: [
    {a: "Bane of Havoc", w: "Second target", t: "It copies 15% of your damage on the main target."},
    {a: "Bane of Doom", w: "Main target lives 1 min+"},
    {a: "Immolate", w: "Missing on either target"},
    {a: "Corruption", w: "Missing on either target"},
    {a: "Conflagrate", w: "Main target"},
    {a: "Shadowburn", w: "Main target"},
    {a: "Incinerate", w: "Filler"}
   ]},
   {id: "aoe", t: "AoE", type: "steps", q: 1, items: [
    {a: "Bane of Havoc", t: "On the target that will live longest."},
    {a: "Corruption", t: "On up to 10 targets that live 15+ sec, and Bane of Agony too."},
    {a: "Hellfire", t: "Once the tank has threat and you are healthy, or Rain of Fire from range."}
   ]},
   {id: "cds", t: "Cooldowns", type: "cards", items: [
    {t: "Racials and Power Infusion", x: "Line them up with Bane of Doom detonating. Without Doom, use them on the pull."}
   ]},
   {id: "stats", t: "Stats", type: "stats", items: [
    {t: "Spell hit to 17%", x: "Suppression gives 5%."},
    {t: "Spell piercing (to 0 resistance), then spell damage", x: "Then haste, Fire and Shadow damage, critical chance (talents already give a lot), Intellect, mana every 5 sec, Spirit."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Incinerate without Immolate", x: "You lose its 25% bonus."},
    {t: "Holding Shadowburn", x: "It refunds its shard, so use it on cooldown."},
    {t: "Life Tapping too low", x: "Do not tap into a range where a boss hit could kill you, especially while channeling Hellfire."}
   ]}
  ],
  links: [["bis/warlock/destruction", "Destruction Warlock BiS Gear"], ["ench/warlock/destruction", "Destruction Warlock Enchants"], ["cons/warlock", "Warlock Consumables"], ["raids/bd", "Barrow Deeps Raid Guide"], ["raids/hs", "Hyjal Summit Raid Guide"]],
  sources: [
   ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/warlock", "2026-12-21"],
   ["Method: Destruction Warlock talents", "https://www.method.gg/wow-forever/class-guides/destruction-warlock/talents", "2026-11-29"],
   ["Method: Destruction Warlock rotation", "https://www.method.gg/wow-forever/class-guides/destruction-warlock/rotation-and-playstyle", "2026-11-29"],
   ["Icy Veins: Destruction Warlock rotation", "https://www.icy-veins.com/wow-forever/destruction-warlock-ranged-dps-pve-rotation-cooldowns-abilities", "2026-12-17"]
  ]
 }]
};
