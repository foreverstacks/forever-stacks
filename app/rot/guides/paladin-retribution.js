// Retribution Paladin: raid DPS. Verified 2026-12-21 against Forever client data and live tooltips (talents.json),
// Method's Retribution guide (Nov 9, builds "Deep Retribution DPS" and "Holy Shock DPS", exact points and level order read from its
// talent calculator) and Icy Veins' Retribution rotation page (Nov 14, Unsealed Wrath and Shockadin).
const why = {
 "Divine Strength": ["core", "+10% Strength, so more attack power for your swings and Holy Strike."],
 "Improved Seals": ["core", "+15% damage from your seals and Judgements. Seals are most of your damage."],
 "Holy Conduit": ["core", "Consecration, Exorcism and Hammer of Wrath cost 40% less mana. Mana is your limit as Retribution."],
 "Purifying Power": ["flex", "Shorter Exorcism and Holy Wrath cooldowns and cheaper Cleanse."],
 "Reverence": ["core", "30% of your mana regeneration continues while casting. Helps the spell-heavy Holy Shock build last."],
 "Divine Favor": ["flex", "A guaranteed critical Holy Shock or heal, 2 min cooldown. Needed on the way to Holy Shock."],
 "Infusion of Light": ["flex", "One point on the path to Holy Shock."],
 "Divine Precision": ["core", "+8% hit with Holy spells. Free hit is always worth taking."],
 "Holy Shock": ["core", "An instant Holy damage spell on a 10 sec cooldown. The center of this build."],
 "Consecrated Ground": ["core", "+10% Holy spell damage against enemies in your Consecration."],
 "Divine Intellect": ["core", "+10% Intellect. Champion of the Light turns Intellect into spell damage."],
 "Precision": ["core", "+3% hit chance. Free hit is always worth taking."],
 "Deflection": ["flex", "Leftover points for parry chance."],
 "Benediction": ["core", "Instant spells and abilities cost 10% less mana."],
 "Sanctified Judgement": ["core", "Judgement returns 60% of the judged seal's mana cost."],
 "Conviction": ["core", "+6% critical chance with spells and attacks. Crits feed Vengeance."],
 "Improved Judgement": ["core", "Judgement every 8 sec instead of 10."],
 "Unyielding Faith": ["flex", "Shorter fears and disorients. A path point."],
 "Seal of Command": ["core", "Your main seal: a chance on each hit to deal extra Holy damage equal to 70% of your weapon damage."],
 "Pursuit of Justice": ["flex", "+15% movement speed, also mounted."],
 "Two-Handed Weapon Specialization": ["core", "+6% Physical and Holy damage and 20% less threat with a two-handed weapon."],
 "Sacred Arbiter": ["core", "Holy Strike does 20% more damage and refreshes all your Judgements on the target."],
 "Vengeance": ["core", "After a direct critical hit, +3% Physical and Holy damage for 30 sec, stacking up to 5 times."],
 "Repentance": ["flex", "A 6 sec incapacitate on a humanoid. Utility, and on the way to the bottom of the tree."],
 "Champion of the Light": ["core", "Spell damage equal to up to 60% of your Intellect at 5 points, and a faster Hammer of Wrath. Why Intellect matters for Retribution."],
 "Unsealed Wrath": ["core", "Your hits store copies of your seal, up to 3. Hit with a different seal and the stored seal gets a chance to fire once per stack. The reason you swap seals."]
};
const pick = t => Object.fromEntries(Object.keys(t).map(n => [n, why[n]]));
const deepTal = {"Divine Strength":5,"Improved Seals":5,"Holy Conduit":2,"Divine Intellect":5,"Precision":3,"Benediction":5,"Sanctified Judgement":3,"Conviction":3,"Improved Judgement":2,"Unyielding Faith":1,"Seal of Command":1,"Pursuit of Justice":2,"Two-Handed Weapon Specialization":3,"Sacred Arbiter":1,"Vengeance":3,"Repentance":1,"Champion of the Light":5,"Unsealed Wrath":1};
const shockTal = {"Divine Strength":5,"Improved Seals":5,"Reverence":2,"Divine Favor":1,"Holy Conduit":2,"Purifying Power":2,"Infusion of Light":1,"Divine Precision":2,"Holy Shock":1,"Consecrated Ground":2,"Benediction":5,"Sanctified Judgement":3,"Conviction":3,"Improved Judgement":2,"Seal of Command":1,"Pursuit of Justice":2,"Sacred Arbiter":1,"Two-Handed Weapon Specialization":3,"Vengeance":3,"Deflection":2,"Champion of the Light":3};
module.exports = {
 cls: "paladin", spec: "Retribution", slug: "retribution", tree: 2, role: "Melee DPS",
 blurb: "A two-handed paladin whose damage comes mostly from seals, with Unsealed Wrath seal swapping, Holy Strike, Judgement and Consecration.",
 difficulty: 2,
 strengths: ["Simple priority with strong single-target damage", "Blessings, Cleanse and auras for the raid", "Easy to swap into tank or healer builds"],
 weaknesses: ["No interrupt", "Low mobility", "Wants both spell power and attack power", "Mana runs out without care"],
 activities: [{
  id: "raiding", name: "Raid DPS", format: "dps", verified: "2026-12-21", patch: "1.60.1", level: "60",
  title: "Retribution Paladin Raid DPS Build and Rotation",
  desc: "The Retribution Paladin raid build and rotation for WoW Forever: deep Retribution and Holy Shock builds explained, Seal of Command and Unsealed Wrath seal swapping, Judgement, Holy Strike, Consecration and mana tips.",
  intro: "Most Retribution damage comes from your seal firing on auto attacks. Seal of Command is the main seal, Unsealed Wrath stores up to 3 copies of it, and swapping to Seal of Righteousness cashes them in. Judgement, Holy Strike and Consecration fill the gaps.",
  builds: [{
   id: "deep-ret", name: "Deep Retribution DPS", def: true, levels: "60", diff: 2,
   summary: "31 points in Retribution for Seal of Command, Vengeance, Champion of the Light and Unsealed Wrath, 12 in Holy for Improved Seals, 8 in Protection for Divine Intellect and Precision.",
   pros: ["Unsealed Wrath seal bursts", "Two-handed weapon bonus and lower threat", "Precision gives free hit"],
   cons: ["Seal swapping takes practice", "Still wants Intellect and spell power for Champion of the Light"],
   talents: deepTal,
   order: [["Divine Strength",5],["Improved Seals",5],["Holy Conduit",2],["Divine Intellect",5],["Precision",3],["Benediction",5],["Sanctified Judgement",3],["Conviction",3],["Improved Judgement",2],["Unyielding Faith",1],["Seal of Command",1],["Pursuit of Justice",2],["Two-Handed Weapon Specialization",3],["Sacred Arbiter",1],["Vengeance",3],["Repentance",1],["Champion of the Light",5],["Unsealed Wrath",1]],
   why: pick(deepTal)
  }, {
   id: "holy-shock", name: "Holy Shock DPS", levels: "60", diff: 1,
   summary: "23 points in Holy for Holy Shock and Consecrated Ground, 28 in Retribution. A spell power build with no seal swapping.",
   pros: ["Simpler: no buff tracking", "Leans fully into spell power"],
   cons: ["No Unsealed Wrath", "Only 3 of 5 points in Champion of the Light"],
   talents: shockTal,
   order: [["Divine Strength",5],["Improved Seals",5],["Reverence",2],["Divine Favor",1],["Holy Conduit",2],["Purifying Power",2],["Infusion of Light",1],["Divine Precision",2],["Holy Shock",1],["Consecrated Ground",2],["Benediction",5],["Sanctified Judgement",3],["Conviction",3],["Improved Judgement",2],["Seal of Command",1],["Pursuit of Justice",2],["Sacred Arbiter",1],["Two-Handed Weapon Specialization",3],["Vengeance",3],["Deflection",2],["Champion of the Light",3]],
   why: pick(shockTal)
  }],
  sections: [
   {id: "st", t: "Single-Target Priority (Deep Retribution)", type: "prio", q: 1, items: [
    {a: "Seal of Command", w: "No seal up", t: "Your main seal. Never fight without a seal."},
    {a: "Judgement", w: "Ready", t: "On cooldown."},
    {a: "Hammer of Wrath", w: "Target below 20%", t: "6 sec cooldown, usable only in the execute range."},
    {a: "Holy Strike", w: "Ready", t: "On cooldown. With Sacred Arbiter it also refreshes your Judgements."},
    {a: "Exorcism", w: "Undead or Demon", t: "Only works on those targets."},
    {a: "Seal of Righteousness", w: "3 stacks of Unsealed Wrath", t: "Swap seals to cash in the stored Seal of Command copies, then swap back to Seal of Command."},
    {a: "Consecration", w: "Mana allows", t: "Your most expensive spell. Skip it when mana is tight."}
   ]},
   {id: "swap", t: "Seal Swapping With Unsealed Wrath", type: "text", items: [
    {t: "Every hit with a seal active stores a copy of it, up to 3. When you hit with a different seal, each stored copy gets its normal chance to fire. So: build 3 stacks with [[Seal of Command]], switch to [[Seal of Righteousness]] for a swing, then go back."},
    {t: "Weapon speed changes the best pattern. With a slow weapon (slower than 3.0) build Command and cash in with Righteousness. With a fast weapon (2.9 or faster) some guides reverse it. Delay a Judgement by at most about a second for a swap."}
   ]},
   {id: "shock", t: "Holy Shock DPS Priority", type: "prio", items: [
    {a: "Seal of Righteousness", w: "No seal up", t: "Keep it up; no swapping in this build."},
    {a: "Judgement", w: "Ready", t: "On cooldown."},
    {a: "Holy Shock", w: "Ready", t: "On cooldown."},
    {a: "Holy Strike", w: "Ready", t: "On cooldown."},
    {a: "Consecration", w: "Ready", t: "On cooldown, boosted by Consecrated Ground."},
    {a: "Hammer of Wrath", w: "Target below 20%", t: "Execute range only."},
    {a: "Exorcism", w: "Undead or Demon", t: "Only those targets."}
   ]},
   {id: "aoe", t: "AoE", type: "list", items: [
    {a: "Consecration", t: "Move it to the top. It is your only steady AoE damage."},
    {a: "Holy Wrath", t: "Against several Undead or Demons only. Start the cast right after a melee swing."},
    {a: "Seal of the Crusader", t: "If your raid needs its Judgement debuff and no other paladin keeps it up, judge it on the main target only."}
   ]},
   {id: "mana", t: "Mana Management", type: "list", items: [
    {a: "Sanctified Judgement", t: "Judgement returns some of your seal's mana, so never skip it."},
    {a: "Seal of Wisdom", t: "Switch to it for a while if you are running dry."},
    {a: "Consecration", t: "The first thing to drop when mana is low."}
   ]},
   {id: "utility", t: "Utility", type: "list", items: [
    {a: "Greater Blessing of Might", t: "Attack power for melee classes."},
    {a: "Divine Shield", t: "12 sec immune to everything for emergencies, such as pulling the boss."},
    {a: "Blessing of Protection", t: "Immune to physical attacks and drops you or an ally from threat."},
    {a: "Lay on Hands", t: "A full heal that costs all your mana."}
   ]},
   {id: "stats", t: "Stats", type: "stats", items: [
    {t: "Hit to 8%, then expertise to 6.5%", x: "Missed and dodged swings lose seal procs."},
    {t: "Spell power", x: "Seals, Judgement, Consecration and Holy Shock all scale with it."},
    {t: "Strength and attack power", x: "Then Intellect (Champion of the Light) and critical chance."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Fighting without a seal", x: "Seals are most of your damage. Refresh them before they drop."},
    {t: "Never swapping seals with Unsealed Wrath", x: "Stored stacks only fire when you hit with a different seal."},
    {t: "Running out of mana by minute two", x: "Cut Consecration first and never skip Judgement."},
    {t: "Exorcism on the wrong target", x: "It only works on Undead and Demons."}
   ]}
  ],
  links: [["bis/paladin/retribution", "Retribution Paladin BiS Gear"], ["ench/paladin/retribution", "Retribution Paladin Enchants"], ["cons/paladin", "Paladin Consumables"], ["raids/bd", "Barrow Deeps Raid Guide"], ["raids/hs", "Hyjal Summit Raid Guide"]],
  sources: [
   ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/paladin", "2026-12-21"],
   ["Method: Retribution Paladin talents", "https://www.method.gg/wow-forever/class-guides/retribution-paladin/talents", "2026-11-09"],
   ["Method: Retribution Paladin rotation", "https://www.method.gg/wow-forever/class-guides/retribution-paladin/rotation-and-playstyle", "2026-11-09"],
   ["Icy Veins: Retribution Paladin rotation", "https://www.icy-veins.com/wow-forever/retribution-paladin-melee-dps-pve-rotation-cooldowns-abilities", "2026-11-14"]
  ]
 }]
};
