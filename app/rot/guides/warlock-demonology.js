// Demonology Warlock: raid DPS. Verified 2026-12-21 against Forever client data and live tooltips (talents.json),
// Method's Demonology guide (Nov 29, builds "Fire Brand" and "Execute", exact points and level order read from its talent
// calculator; Fire Brand order re-sequenced so every level is legal. Method's "Shadow Brand" build is left out: as listed it
// spends points in tier 3 with only 9 points above it, which the Forever client does not allow) and Icy Veins' Demonology guide (Dec 17).
const pick = require("../why/warlock.js");
const B0 = {"Agonizing Flames": 3, "Ruin": 5, "Aftermath": 5, "Bane": 5, "Demonic Pact": 1, "Master Demonologist": 5, "Soul Link": 1, "Demonic Knowledge": 3, "Fel Domination": 1, "Demonic Brand": 3, "Decimation": 2, "Master Summoner": 2, "Demonic Energies": 1, "Demonic Sacrifice": 1, "Fel Vitality": 3, "Unholy Power": 5, "Improved Imp": 3, "Suppression": 2}, B2 = {"Agonizing Flames": 3, "Ruin": 5, "Cataclysm": 2, "Bane": 5, "Improved Shadow Bolt": 5, "Demonic Pact": 1, "Master Demonologist": 5, "Soul Link": 1, "Demonic Knowledge": 3, "Fel Domination": 1, "Demonic Brand": 3, "Decimation": 2, "Master Summoner": 2, "Demonic Energies": 1, "Demonic Sacrifice": 1, "Fel Vitality": 3, "Unholy Power": 5, "Improved Imp": 3};
module.exports = {
 cls: "warlock", spec: "Demonology", slug: "demonology", tree: 1, role: "Ranged DPS",
 blurb: "A pet-focused caster: Searing Pain brands the target so your demon hits harder, and Decimation turns Soul Fire into a free, fast execute.",
 difficulty: 3,
 strengths: ["Strong execute with Decimation and Soul Fire", "Very safe with Soul Link", "Both Demonic Sacrifice and a pet with Demonic Pact"],
 weaknesses: ["Your demon must stay alive and attacking", "Pet threat with Demonic Brand"],
 activities: [{
  id: "raiding", name: "Raid DPS", format: "dps", verified: "2026-12-21", patch: "1.60.1", level: "60",
  title: "Demonology Warlock Raid DPS Build and Rotation",
  desc: "The Demonology Warlock raid build and rotation for WoW Forever: Fire Brand and Execute builds explained, Demonic Sacrifice with Demonic Pact, Demonic Brand, Decimation and Soul Fire, Life Tap and pets.",
  intro: "Sacrifice one demon and fight with the other: Demonic Pact keeps the sacrifice buff. Keep Bane of Doom, Corruption and Immolate up, fill with Searing Pain (it brands the target for your demon), and below 35% cast Soul Fire on every Decimation proc.",
  builds: [{
   id: "fire-brand", name: "Fire Brand", def: true, levels: "60", diff: 3,
   summary: "31 Demonology with the Imp out and the Succubus sacrificed, 18 Destruction for Bane, Ruin, Aftermath and Agonizing Flames, 2 Affliction for Suppression. Searing Pain is the filler.",
   pros: ["The strongest build in early gear", "Simple: Searing Pain filler"],
   cons: ["Imp damage is lower than a Succubus's"],
   talents: B0,
   order: [["Improved Imp", 3], ["Unholy Power", 5], ["Fel Vitality", 3], ["Demonic Sacrifice", 1], ["Master Summoner", 2], ["Demonic Energies", 1], ["Decimation", 2], ["Demonic Brand", 3], ["Demonic Knowledge", 3], ["Soul Link", 1], ["Fel Domination", 1], ["Master Demonologist", 5], ["Demonic Pact", 1], ["Bane", 5], ["Aftermath", 5], ["Ruin", 5], ["Agonizing Flames", 3], ["Suppression", 2]],
   why: pick(B0)
  }, {
   id: "execute", name: "Execute", levels: "60", diff: 4,
   summary: "31 Demonology, 20 Destruction with Improved Shadow Bolt. Fight with the Succubus and Shadow Bolt, then at 35% sacrifice it and summon the Imp with Fel Domination for Decimation.",
   pros: ["Likely the best build in higher gear"],
   cons: ["A busier execute phase with a demon swap"],
   talents: B2,
   order: [["Improved Imp", 3], ["Unholy Power", 5], ["Fel Vitality", 3], ["Demonic Sacrifice", 1], ["Master Summoner", 2], ["Demonic Energies", 1], ["Decimation", 2], ["Demonic Brand", 3], ["Demonic Knowledge", 3], ["Soul Link", 1], ["Fel Domination", 1], ["Master Demonologist", 5], ["Demonic Pact", 1], ["Improved Shadow Bolt", 4], ["Bane", 5], ["Cataclysm", 2], ["Ruin", 5], ["Agonizing Flames", 3], ["Improved Shadow Bolt", 1]],
   why: pick(B2)
  }],
  sections: [
   {id: "prepull", t: "Before the Pull", type: "steps", q: 1, items: [
    {a: "Demonic Sacrifice", t: "Summon the demon you will sacrifice (Fire Brand: Succubus for +15% Fire; Execute: Imp for +15% Shadow), sacrifice it, then summon your fighting demon. Demonic Pact keeps the buff."},
    {a: "Soul Link", t: "Then Demon Armor."},
    {t: "Greater Firestone or Greater Spellstone, Soulstone on a healer, Healthstone ready, curses agreed."},
    {a: "Soul Fire", t: "Pre-cast it so it lands as the pull happens, and get Immolate out before it hits."}
   ]},
   {id: "st", t: "Single-Target Priority (Fire Brand)", type: "prio", q: 1, items: [
    {a: "Bane of Doom", w: "Will last its full 1 min"},
    {a: "Searing Pain", w: "Demonic Brand missing", t: "Your demon's next 6 attacks deal extra damage."},
    {a: "Immolate", w: "Not on target"},
    {a: "Corruption", w: "Not on target"},
    {a: "Soul Fire", w: "Decimation proc", t: "Below 35%: 40% faster and no Soul Shard."},
    {a: "Life Tap", w: "You need mana", t: "When you need mana to keep casting. Not in the last minute of a fight."},
    {a: "Searing Pain", w: "Filler", t: "Also keeps Demonic Brand on the target."}
   ]},
   {id: "st2", t: "Single-Target Priority (Execute)", type: "prio", q: 1, items: [
    {a: "Bane of Doom", w: "Will last its full 1 min"},
    {a: "Corruption", w: "Not on target"},
    {a: "Immolate", w: "Not on target"},
    {a: "Searing Pain", w: "Demonic Brand missing"},
    {a: "Shadow Bolt", w: "Boss above 35%"},
    {a: "Demonic Sacrifice", w: "Boss hits 35%", t: "Sacrifice the Succubus, then Fel Domination and Summon Imp."},
    {a: "Searing Pain", w: "Boss below 35%", t: "Instead of Shadow Bolt."},
    {a: "Soul Fire", w: "Decimation proc"},
    {a: "Life Tap", w: "You need mana"}
   ]},
   {id: "aoe", t: "AoE", type: "steps", items: [
    {a: "Corruption", t: "On targets that will live a while."},
    {a: "Hellfire", t: "Once the tank has threat and you are healthy, or Rain of Fire from range."}
   ]},
   {id: "pet", t: "Demons", type: "list", items: [
    {t: "Send your demon to each new target and re-brand it with Searing Pain."},
    {t: "Move your demon out of bad ground by hand."},
    {t: "Demonic Brand adds pet threat when you deal Shadow damage. Watch your demon's threat in the Execute build."}
   ]},
   {id: "stats", t: "Stats", type: "stats", items: [
    {t: "Spell hit to 17%"},
    {t: "Spell damage", x: "Then Fire or Shadow damage (by build), spell piercing (to 0 resistance), critical chance, haste, Intellect, mana every 5 sec, Spirit."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Wasting Decimation procs", x: "Free, fast Soul Fires are your execute damage."},
    {t: "Letting your demon die", x: "You lose its damage and Soul Link's protection."},
    {t: "Refreshing dots early", x: "The remaining damage is lost."}
   ]}
  ],
  links: [["bis/warlock/demonology", "Demonology Warlock BiS Gear"], ["ench/warlock/demonology", "Demonology Warlock Enchants"], ["cons/warlock", "Warlock Consumables"], ["raids/bd", "Barrow Deeps Raid Guide"], ["raids/hs", "Hyjal Summit Raid Guide"]],
  sources: [
   ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/warlock", "2026-12-21"],
   ["Method: Demonology Warlock talents", "https://www.method.gg/wow-forever/class-guides/demonology-warlock/talents", "2026-11-29"],
   ["Method: Demonology Warlock rotation", "https://www.method.gg/wow-forever/class-guides/demonology-warlock/rotation-and-playstyle", "2026-11-29"],
   ["Icy Veins: Demonology Warlock guide", "https://www.icy-veins.com/wow-forever/demonology-warlock-ranged-dps-pve-guide", "2026-12-17"]
  ]
 }]
};

