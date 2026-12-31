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
  id: "raiding", name: "Raid DPS", format: "dps", verified: "2026-12-31", patch: "1.60.1", level: "60",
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
   {id: "opener", t: "Boss Opener", type: "steps", q: 1, items: [
    {a: "Shadow Bolt", t: "Cast it so it lands as the tank pulls."},
    {a: "Curse of the Elements", t: "Or your assigned curse."},
    {a: "Corruption", t: "Right after."},
    {a: ["Amplify Curse", "Bane of Agony"], t: "Amplify Curse first."},
    {a: "Siphon Life", t: "Then follow the priority."}
   ]},
   {id: "st", t: "Single-Target Priority", type: "prio", q: 1, items: [
    {a: "Curse of the Elements", w: "Your assigned curse", t: "Or whatever curse your group assigned you."},
    {a: "Corruption", w: "Not on target"},
    {a: "Amplify Curse", w: "Ready", t: "Right before Bane of Agony."},
    {a: "Bane of Agony", w: "Runs out"},
    {a: "Siphon Life", w: "Not on target"},
    {a: "Shadow Bolt", w: "Nightfall proc", t: "When Nightfall makes it instant."},
    {a: "Life Tap", w: "You need mana", t: "If your health allows it, best while moving or right after a Wrack ends. Even near the end of a fight, tap if you need the mana to keep casting."},
    {a: "Wrack", w: "Filler", t: "Its channel makes Corruption, Bane of Agony and Siphon Life tick twice as often. If one of them runs out during Wrack, stop right after a tick and recast it. Ruin build: Shadow Bolt as the filler."}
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
    {t: "12% spell hit from gear", x: "Suppression gives the other 5%."},
    {t: "Spell damage, Shadow damage", x: "Then spell piercing (to 0 resistance), critical chance, Intellect, haste (damage over time does not gain from it), mana every 5 sec, Spirit."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Refreshing dots early", x: "There is no pandemic window: the remaining damage is lost."},
    {t: "Summoning a demon after sacrificing", x: "It cancels Demonic Sacrifice's 15% Shadow damage."}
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

/* leveling sections shared by the three Warlock guides (Method Warlock leveling guide, Nov 14) */
const lvlSecs = (spec) => [
 {id: "phases", t: "What to Press at Your Level", type: "phases", q: 1, items: [
  {from: 1, to: 9, t: "Imp, Immolate and Shadow Bolt", items: [
   {a: "Demon Skin", t: "Keep it up: armor and health regeneration."},
   {a: "Summon Imp", t: "Keep it out at all times."},
   {a: "Immolate", t: "Open with it (train it right away for 10 copper)."},
   {a: "Corruption", lv: 4, t: "On mobs that will live long enough."},
   {a: "Bane of Agony", lv: 8, t: "Same: only if the mob lives long enough."},
   {a: "Shadow Bolt", t: "Then auto attacks to save mana."}
  ]},
  {from: 10, to: 60, t: spec.t, items: spec.items}
 ]},
 {id: "aoe", tab: "AoE", t: "More Than One Mob", type: "list", q: 1, items: [
  {a: "Fear", t: "Take one mob out of the fight while you kill the other."},
  {a: "Corruption", t: "On every mob before you drain or wand."},
  {a: "Life Tap", t: "Turn health into mana, then Drain Life it back."}
 ]},
 {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
  {t: "No wand", x: "Get one early: it saves mana and cuts downtime."},
  {t: "Attacking before your pet", x: "Send the pet in first so the mob attacks it."}
 ]}
];
const lvlSrc = [["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/warlock", "2026-12-21"], ["Method: Warlock leveling guide and talents", "https://www.method.gg/wow-forever/wow-forever-warlock-leveling-guide-and-talents", "2026-11-14"]];

;(() => {const M = module.exports, T = {"Suppression": 5, "Improved Corruption": 5, "Improved Life Tap": 2, "Pandemic": 3, "Fel Concentration": 3, "Nightfall": 2, "Malevolence": 5, "Soul Siphon": 3, "Shadow Mastery": 5, "Siphon Life": 1, "Improved Drains": 3, "Unholy Power": 5, "Demonic Energies": 2, "Fel Vitality": 3, "Improved Bane of Agony": 2, "Grim Reach": 2};
 M.activities.push({
  id: "leveling", name: "Leveling", format: "level", verified: "2026-12-21", patch: "1.60.1", level: "10-60",
  title: "Affliction Warlock Leveling Build and Talent Order",
  desc: "The Affliction Warlock leveling build for WoW Forever: every talent point from level 10 to 60 in order, pets, and what to press at each level.",
  intro: "All three Warlock specs play the same at low levels: pet out, Immolate, DoTs, Shadow Bolt and a wand. Method recommends Affliction with drain tanking for leveling; Demonology comes online later.",
  builds: [{
   id: "affliction", name: "Affliction Leveling Build", def: true, levels: "10-60", diff: 2, for: "Drain tanking, the recommended leveling spec",
   summary: "41 points in Affliction for instant Corruption, Pandemic, Nightfall, Soul Siphon, Shadow Mastery and Improved Drains, 10 in Demonology for Unholy Power and Fel Vitality.",
   pros: ["Method's recommended leveling spec", "Drain tanking: almost no eating or drinking", "Uses your health as a resource"],
   cons: ["Slow kills on single mobs compared with Destruction burst"],
   talents: T,
   order: [["Suppression", 4], ["Improved Corruption", 5], ["Improved Life Tap", 1], ["Pandemic", 3], ["Fel Concentration", 3], ["Nightfall", 2], ["Malevolence", 2], ["Soul Siphon", 3], ["Malevolence", 2], ["Shadow Mastery", 5], ["Malevolence", 1], ["Siphon Life", 1], ["Improved Life Tap", 1], ["Improved Drains", 3], ["Unholy Power", 5], ["Demonic Energies", 2], ["Fel Vitality", 3], ["Improved Bane of Agony", 2], ["Grim Reach", 2], ["Suppression", 1]],
   why: pick(T),
   note: "Method recommends Affliction for leveling, though all three specs work. Drain tanking starts with the Succubus at 20 but is best from about 30."
  }],
  sections: lvlSecs({t: "Corruption, Bane of Agony, then drain", items: [{a: "Summon Voidwalker", t: "From the level 10 class quest: it tanks for you. From 20-30, the Succubus does more damage while you drain tank."}, {a: "Corruption", t: "On every mob."}, {a: "Bane of Agony", t: "On every mob that lives long enough."}, {a: "Drain Life", lv: 14, t: "Drain tank from about level 30: let the mob hit you and drain the health back."}, {a: "Life Tap", t: "For mana, then Drain Life the health back."}, {a: "Shadow Bolt", t: "With a Nightfall proc it is instant."}]}),
  links: [["rot/warlock/affliction/raiding", "Affliction Warlock Raid Build"], ["rot/warlock/affliction/leveling", "Affliction Leveling"], ["rot/warlock/destruction/leveling", "Destruction Leveling"], ["classes/warlock", "Warlock Gold Guides"]].filter(l => l[0] !== "rot/warlock/affliction/leveling"),
  sources: lvlSrc
 });})();
