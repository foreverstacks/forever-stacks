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
  id: "raiding", name: "Raid DPS", format: "dps", verified: "2026-12-31", patch: "1.60.1", level: "60",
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
    {t: "Summon your Succubus, Greater Firestone on your weapon, Soulstone on a healer, Healthstone ready, curses agreed."}
   ]},
   {id: "opener", t: "Boss Opener", type: "steps", q: 1, items: [
    {a: "Soul Fire", t: "Cast it so it lands as the tank pulls."},
    {a: "Immolate", t: "Right after."},
    {a: "Bane of Doom", t: "Then your curse."},
    {a: "Conflagrate", t: "20% more Shadow damage for 20 sec."},
    {a: "Shadowburn", t: "20% more Fire damage for 20 sec. Then follow the priority."}
   ]},
   {id: "st", t: "Single-Target Priority", type: "prio", q: 1, items: [
    {a: "Bane of Doom", w: "Target lives 1 min+", t: "If it won't, use Amplify Curse and Bane of Agony. Doom uses the stats you have when it lands, so use Conflagrate and your trinkets before that."},
    {a: "Curse of the Elements", w: "Your assigned curse", t: "Or whatever curse your group assigned you."},
    {a: "Immolate", w: "Runs out", t: "Start the cast so it lands right after the old one ends."},
    {a: "Corruption", w: "Runs out", t: "If the target will live long enough."},
    {a: "Conflagrate", w: "Immolate up", t: "On cooldown. With Shadow and Flame it doesn't use up Immolate."},
    {a: "Shadowburn", w: "Ready", t: "On cooldown. You need a Soul Shard to cast it, but Shadow and Flame gives it back."},
    {a: "Life Tap", w: "You need mana", t: "If your health allows it, before you run out and best while moving. Even near the end of a fight, tap if you need the mana to keep casting."},
    {a: "Incinerate", w: "Filler", t: "Hits 25% harder on a target with Immolate."}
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
    {t: "17% spell hit from gear", x: "Suppression (5%) lowers this if you take it."},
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

;(() => {const M = module.exports, T = {"Suppression": 5, "Bane": 5, "Aftermath": 5, "Shadowburn": 1, "Ruin": 5, "Conflagrate": 1, "Agonizing Flames": 3, "Fire and Brimstone": 3, "Bane of Havoc": 1, "Cataclysm": 3, "Shadow and Flame": 5, "Incinerate": 1, "Improved Corruption": 5, "Improved Life Tap": 2, "Unholy Power": 5, "Demonic Energies": 1};
 M.activities.push({
  id: "leveling", name: "Leveling", format: "level", verified: "2026-12-21", patch: "1.60.1", level: "10-60",
  title: "Destruction Warlock Leveling Build and Talent Order",
  desc: "The Destruction Warlock leveling build for WoW Forever: every talent point from level 10 to 60 in order, pets, and what to press at each level.",
  intro: "All three Warlock specs play the same at low levels: pet out, Immolate, DoTs, Shadow Bolt and a wand. Method recommends Affliction with drain tanking for leveling; Demonology comes online later.",
  builds: [{
   id: "destruction", name: "Destruction Leveling Build", def: true, levels: "10-60", diff: 2, for: "Burst leveling with Conflagrate",
   summary: "33 points in Destruction for Bane, Shadowburn, Ruin, Conflagrate and Incinerate, 12 in Affliction for Suppression and Improved Corruption, 6 in Demonology for Unholy Power.",
   pros: ["Fast burst kills with Conflagrate and Shadowburn", "Shadowburn refunds its Soul Shard on a kill"],
   cons: ["Very mana hungry"],
   talents: T,
   order: [["Suppression", 4], ["Bane", 5], ["Aftermath", 5], ["Shadowburn", 1], ["Ruin", 4], ["Conflagrate", 1], ["Ruin", 1], ["Agonizing Flames", 3], ["Fire and Brimstone", 3], ["Bane of Havoc", 1], ["Cataclysm", 1], ["Shadow and Flame", 5], ["Incinerate", 1], ["Cataclysm", 2], ["Improved Corruption", 5], ["Suppression", 1], ["Improved Life Tap", 2], ["Unholy Power", 5], ["Demonic Energies", 1]],
   why: pick(T),
   note: "Method's Destruction option. Against higher-level mobs it suggests the last point in Suppression instead of Demonic Energies."
  }],
  sections: lvlSecs({t: "Immolate, Conflagrate, Shadowburn", items: [{a: "Summon Voidwalker", t: "From the level 10 class quest: it tanks for you."}, {a: "Immolate", t: "Open with it."}, {a: "Conflagrate", lv: 29, t: "Then re-apply Immolate."}, {a: "Shadow Bolt", t: "Or wand until the mob is low. Incinerate replaces it once you have it."}, {a: "Shadowburn", lv: 24, t: "Just before the mob dies, to get the Soul Shard back."}]}),
  links: [["rot/warlock/destruction/raiding", "Destruction Warlock Raid Build"], ["rot/warlock/affliction/leveling", "Affliction Leveling"], ["rot/warlock/destruction/leveling", "Destruction Leveling"], ["classes/warlock", "Warlock Gold Guides"]].filter(l => l[0] !== "rot/warlock/destruction/leveling"),
  sources: lvlSrc
 });})();
