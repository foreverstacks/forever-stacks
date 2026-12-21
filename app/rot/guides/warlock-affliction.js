// Affliction Warlock: raid DPS. Verified 2026-12-21 against Forever client data and live tooltips (talents.json),
// Method's Affliction guide (Nov 29, builds "Wrack" and "Shadow Mastery / Ruin", exact points and level order read from its
// talent calculator; the Ruin order was re-sequenced so every level is legal) and Icy Veins' Affliction rotation page (Dec 17).
const pick = require("../why/warlock.js");
const B0 = {"Improved Shadow Bolt": 5, "Demonic Sacrifice": 1, "Demonic Aegis": 2, "Fel Vitality": 3, "Demonic Embrace": 5, "Wrack": 1, "Shadow Mastery": 5, "Soul Siphon": 3, "Siphon Life": 1, "Nightfall": 2, "Amplify Curse": 1, "Pandemic": 3, "Improved Bane of Agony": 2, "Improved Life Tap": 2, "Improved Corruption": 5, "Suppression": 5, "Malevolence": 5}, B1 = {"Agonizing Flames": 3, "Ruin": 5, "Cataclysm": 2, "Bane": 5, "Improved Shadow Bolt": 5, "Shadow Mastery": 5, "Siphon Life": 1, "Nightfall": 2, "Amplify Curse": 1, "Pandemic": 3, "Improved Bane of Agony": 2, "Improved Life Tap": 2, "Improved Corruption": 5, "Suppression": 5, "Malevolence": 5};
module.exports = {
 cls: "warlock", spec: "Affliction", slug: "affliction", tree: 0, role: "Ranged DPS",
 blurb: "A damage-over-time caster: keep Corruption, Bane of Agony and Siphon Life rolling, channel Wrack to make them tick twice as fast, and use every Nightfall proc.",
 difficulty: 2,
 strengths: ["Some of the strongest single-target damage with Wrack", "Easy to keep dots on several targets", "Low threat with Suppression"],
 weaknesses: ["Ramps up slowly", "Dots must run their full length (no early refresh)"],
 activities: [{
  id: "raiding", name: "Raid DPS", format: "dps", verified: "2026-12-21", patch: "1.60.1", level: "60",
  title: "Affliction Warlock Raid DPS Build and Rotation",
  desc: "The Affliction Warlock raid build and rotation for WoW Forever: Wrack and Shadow Mastery / Ruin builds explained, dot priority, Wrack channel, Nightfall, Amplify Curse, Life Tap, pets and AoE.",
  intro: "Keep your dots up, fill with Wrack (or Shadow Bolt in the Ruin build) and spend Nightfall procs on instant Shadow Bolts. There is no early-refresh window in WoW Forever, so let a dot finish before you reapply it.",
  builds: [{
   id: "wrack", name: "Wrack", def: true, levels: "60", diff: 2,
   summary: "35 Affliction for Wrack, Soul Siphon, Shadow Mastery and Malevolence, 11 Demonology to sacrifice your Imp for +15% Shadow damage, 5 Destruction for Improved Shadow Bolt.",
   pros: ["The best single-target Affliction build", "Tankier thanks to Demonic Embrace"],
   cons: ["No pet in the fight (it is sacrificed)"],
   talents: B0,
   order: [["Improved Corruption", 5], ["Suppression", 5], ["Improved Life Tap", 2], ["Pandemic", 3], ["Amplify Curse", 1], ["Improved Bane of Agony", 2], ["Malevolence", 2], ["Nightfall", 2], ["Malevolence", 3], ["Shadow Mastery", 5], ["Siphon Life", 1], ["Wrack", 1], ["Demonic Embrace", 5], ["Fel Vitality", 3], ["Demonic Aegis", 2], ["Demonic Sacrifice", 1], ["Improved Shadow Bolt", 5], ["Soul Siphon", 3]],
   why: pick(B0)
  }, {
   id: "shadow-mastery-ruin", name: "Shadow Mastery / Ruin", levels: "60", diff: 2,
   summary: "31 Affliction, 20 Destruction for Bane, Ruin, Cataclysm, Agonizing Flames and Improved Shadow Bolt. Shadow Bolt becomes a big part of your damage.",
   pros: ["Shadow Bolt gains from both trees", "Keeps a Succubus attacking"],
   cons: ["Less damage than the Wrack build right now"],
   talents: B1,
   order: [["Suppression", 4], ["Improved Corruption", 3], ["Suppression", 1], ["Improved Life Tap", 2], ["Improved Bane of Agony", 2], ["Pandemic", 3], ["Amplify Curse", 1], ["Malevolence", 5], ["Siphon Life", 1], ["Nightfall", 2], ["Improved Corruption", 1], ["Shadow Mastery", 5], ["Improved Shadow Bolt", 5], ["Bane", 5], ["Cataclysm", 2], ["Ruin", 5], ["Agonizing Flames", 3], ["Improved Corruption", 1]],
   why: pick(B1)
  }],
  sections: [
   {id: "prepull", t: "Before the Pull", type: "steps", q: 1, items: [
    {a: "Demonic Sacrifice", t: "Wrack build: summon your Imp and sacrifice it for +15% Shadow damage. Ruin build: summon your Succubus."},
    {t: "Greater Spellstone on your weapon, Soulstone on a healer, a Healthstone in your bags."},
    {t: "Agree on curses with the other Warlocks."}
   ]},
   {id: "st", t: "Single-Target Priority", type: "prio", q: 1, items: [
    {a: "Curse of the Elements", w: "Your assigned curse", t: "Or whatever curse your group assigned you."},
    {a: "Shadow Bolt", w: "Nightfall proc", t: "Instant."},
    {a: "Amplify Curse", w: "Ready", t: "Right before Bane of Agony."},
    {a: "Bane of Agony", w: "Not on target"},
    {a: "Corruption", w: "Not on target"},
    {a: "Siphon Life", w: "Not on target"},
    {a: "Wrack", w: "Filler", t: "Its channel makes all three dots tick twice as fast. Ruin build: Shadow Bolt as the filler."},
    {a: "Life Tap", w: "Below 30% mana", t: "Only if you will use the mana. Skip it in the last minute: end the fight low on mana."}
   ]},
   {id: "aoe", t: "AoE", type: "steps", q: 1, items: [
    {t: "2 targets", x: "Corruption on the second target, plus Bane of Agony and Siphon Life if it lives 30+ sec."},
    {a: "Corruption", t: "3 or more: spread it while the tank gathers the pack (instant with Improved Corruption)."},
    {a: "Hellfire", t: "Then Hellfire, or Rain of Fire if you cannot stand in melee range."}
   ]},
   {id: "utility", t: "Utility", type: "list", items: [
    {t: "Healthstones and Soulstones for the group."},
    {a: "Drain Life", t: "When your own health gets low."},
    {t: "One Curse and one Bane per Warlock per target. Curse of the Elements for casters, Curse of Recklessness for physical groups if no one else has it."}
   ]},
   {id: "stats", t: "Stats", type: "stats", items: [
    {t: "Spell hit to 17%", x: "Suppression gives 5%."},
    {t: "Spell damage, Shadow damage", x: "Then spell piercing (to 0 resistance), critical chance, Intellect, haste (dots do not gain from it), mana every 5 sec, Spirit."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Refreshing dots early", x: "There is no pandemic window: the remaining damage is lost."},
    {t: "Summoning a demon after sacrificing", x: "It cancels Demonic Sacrifice's 15% Shadow damage."},
    {t: "Life Tap at the end of a fight", x: "Mana left over at the end is wasted health."}
   ]}
  ],
  links: [["bis/warlock/affliction", "Affliction Warlock BiS Gear"], ["ench/warlock/affliction", "Affliction Warlock Enchants"], ["cons/warlock", "Warlock Consumables"], ["raids/bd", "Barrow Deeps Raid Guide"], ["raids/hs", "Hyjal Summit Raid Guide"]],
  sources: [
   ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/warlock", "2026-12-21"],
   ["Method: Affliction Warlock talents", "https://www.method.gg/wow-forever/class-guides/affliction-warlock/talents", "2026-11-29"],
   ["Method: Affliction Warlock rotation", "https://www.method.gg/wow-forever/class-guides/affliction-warlock/rotation-and-playstyle", "2026-11-29"],
   ["Icy Veins: Affliction Warlock rotation", "https://www.icy-veins.com/wow-forever/affliction-warlock-ranged-dps-pve-rotation-cooldowns-abilities", "2026-12-17"]
  ]
 }]
};
