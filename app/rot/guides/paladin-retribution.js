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
  id: "raiding", name: "Raid DPS", format: "dps", verified: "2026-12-31", patch: "1.60.1", level: "60",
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
   {id: "prepull", t: "Before the Pull", type: "steps", q: 1, items: [
    {a: "Greater Blessing of Might", t: "Give out your blessings."},
    {a: ["Retribution Aura", "Devotion Aura"], t: "Pick one. Both only reach your party."}
   ]},
   {id: "opener", t: "Boss Opener", type: "steps", q: 1, items: [
    {a: "Seal of the Crusader", t: "If assigned, judge it first."},
    {a: "Seal of Command", t: "Then switch to it and start building your 3 stacks."}
   ]},
   {id: "st", t: "Single-Target Priority (Deep Retribution)", type: "prio", q: 1, items: [
    {a: "Seal of the Crusader", w: "If assigned", t: "Judge it and keep Judgement of the Crusader up. Your melee swings refresh it. Then go back to Seal of Command."},
    {a: ["Seal of Command", "Seal of Righteousness"], w: "3 stacks", t: "With a slow weapon: land 3 hits with Seal of Command, switch to Seal of Righteousness and land one melee hit to release the stacks. Then go back to Seal of Command. Do this alongside the rest of the list."},
    {a: "Hammer of Wrath", w: "Target at 20% or less", t: "Your talents make it instant."},
    {a: "Consecration", w: "Ready", t: "If your mana allows. Only the first 4 enemies take full damage."},
    {a: "Judgement", w: "Ready", t: "On cooldown. It releases your seal's extra effect, but the seal stays on you."},
    {a: "Holy Strike", w: "Ready", t: "On cooldown."},
    {a: "Exorcism", w: "Undead or Demon", t: "Only works on those targets."}
   ]},
   {id: "swap", t: "Seal Swapping With Unsealed Wrath", type: "text", items: [
    {t: "Every melee hit with a seal active stores a copy of it, up to 3. When you hit with a different seal, each stored copy gets its normal chance to fire. Windfury Totem attacks don't count."},
    {t: "Slow weapon (speed of about 3.0 or more): build with [[Seal of Command]], release with [[Seal of Righteousness]]. Don't switch back before that one hit lands."},
    {t: "Faster weapon: reverse it. Build with [[Seal of Righteousness]] and release with [[Seal of Command]]."}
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
    {a: "Consecration", t: "The priority stays the same: Consecration on cooldown is your only steady AoE damage."},
    {a: "Holy Wrath", t: "Only hits Undead and Demons, so use it on cooldown against groups of them. Start the cast right after a melee swing."},
    {a: "Seal of the Crusader", t: "If your raid needs its Judgement debuff and no other paladin keeps it up, judge it on the main target only."}
   ]},
   {id: "mana", t: "Mana Management", type: "list", items: [
    {a: "Sanctified Judgement", t: "Judgement gives back 60% of your seal's mana, so never skip it."},
    {a: "Vengeance", t: "Your crits build up to 15% more damage for 30 sec. Keep hitting something during downtime so it doesn't fall off."},
    {a: "Seal of Wisdom", t: "Switch to it for a while if you are running dry, after you stop casting Consecration."},
    {a: "Consecration", t: "Hold it when mana runs low."}
   ]},
   {id: "utility", t: "Utility", type: "list", items: [
    {a: "Greater Blessing of Might", t: "Attack power for melee classes."},
    {a: "Divine Shield", t: "12 sec immune to everything for emergencies, such as pulling the boss."},
    {a: "Blessing of Protection", t: "Stops physical attacks on someone for 10 sec, but they can't attack."},
    {a: "Lay on Hands", t: "A full heal that costs all your mana."}
   ]},
   {id: "stats", t: "Stats", type: "stats", items: [
    {t: "5% hit from gear, then expertise to 6.5%", x: "Precision gives the other 3%. Judgement uses the same 8% cap. Missed and dodged swings lose seal procs."},
    {t: "Spell power", x: "Seals, Judgement, Consecration and Holy Shock all scale with it."},
    {t: "Strength and attack power", x: "Then Intellect (Champion of the Light) and critical chance."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Fighting without a seal", x: "Seals are most of your damage. Refresh them before they drop."},
    {t: "Swapping seals before 3 stacks", x: "You release fewer copies and waste mana."},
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
/* leveling (Method leveling guide, Nov 14: exact points + level order from its talent calculator) */
;(() => {const M = module.exports, W = {}; for (const a of M.activities) for (const b of a.builds) Object.assign(W, b.why);
 const pk = (t, x) => Object.fromEntries(Object.keys(t).map(n => [n, (x && x[n]) || W[n]]));
 const T = {"Benediction":5,"Sanctified Judgement":3,"Improved Judgement":2,"Pursuit of Justice":2,"Seal of Command":1,"Conviction":3,"Sacred Arbiter":1,"Two-Handed Weapon Specialization":3,"Vengeance":3,"Repentance":1,"Unyielding Faith":1,"Champion of the Light":5,"Unsealed Wrath":1,"Divine Strength":5,"Improved Seals":5,"Holy Conduit":2,"Divine Intellect":5,"Precision":3};
 M.activities.push({
  id: "leveling", name: "Leveling", format: "level", verified: "2026-12-21", patch: "1.60.1", level: "10-60",
  title: "Retribution Paladin Leveling Build and Talent Order",
  desc: "The Retribution Paladin leveling build for WoW Forever: every talent point from level 10 to 60, Pursuit of Justice early, Seal of Command and Unsealed Wrath, and what to press at each level.",
  intro: "Paladin gets almost its whole toolkit by level 20. Judgement is off the global cooldown and no longer uses up your Seal, so press it whenever it is ready. Start in Retribution for mana talents and get Pursuit of Justice (15% run speed) as soon as you can.",
  builds: [{
   id: "retribution", name: "Retribution Leveling Build", def: true, levels: "10-60", diff: 1, for: "Leveling from 10 to 60",
   summary: "31 points in Retribution for Benediction, Pursuit of Justice, Seal of Command, Champion of the Light and Unsealed Wrath, 12 in Holy for Divine Strength, Improved Seals and Holy Conduit, 8 in Protection.",
   pros: ["Very simple to play", "Pursuit of Justice by level 21", "Strong mana talents early"],
   cons: ["Low mobility", "Self-healing feels weak without healing gear"],
   talents: T,
   order: [["Benediction",5],["Sanctified Judgement",3],["Improved Judgement",2],["Pursuit of Justice",2],["Seal of Command",1],["Conviction",3],["Sacred Arbiter",1],["Two-Handed Weapon Specialization",3],["Vengeance",3],["Repentance",1],["Unyielding Faith",1],["Champion of the Light",5],["Unsealed Wrath",1],["Divine Strength",5],["Improved Seals",5],["Holy Conduit",2],["Divine Intellect",5],["Precision",3]],
   why: pk(T, {"Pursuit of Justice": ["core", "+15% run speed (the Burning Crusade version, not 8%). Huge while you travel between quests."], "Benediction": ["core", "Your spells cost less mana, so you rest less."], "Divine Intellect": ["flex", "More Intellect for a bigger mana pool."]}),
   note: "Method's alternative: after Pursuit of Justice at 21, go into Holy for Divine Strength, Improved Seals and Holy Conduit, keep Seal of Righteousness, then finish Retribution. Both paths end the same."
  }],
  sections: [
   {id: "phases", t: "What to Press at Your Level", type: "phases", q: 1, items: [
    {from: 1, to: 19, t: "Seal, Judgement, Holy Strike", items: [
     {a: "Seal of Righteousness", t: "Keep it up. It scales with spell power."},
     {a: "Judgement", lv: 4, t: "Whenever it is ready. It is off the global cooldown and keeps your Seal."},
     {a: "Holy Strike", lv: 6, t: "On cooldown."},
     {a: "Retribution Aura", lv: 16, t: "Damage back to anything that hits you."}
    ]},
    {from: 20, to: 60, t: "Consecration and Seal of Command", items: [
     {a: "Seal of Command", lv: 22, t: "Your damage Seal once you have it."},
     {a: "Judgement", t: "Whenever it is ready."},
     {a: "Holy Strike", t: "On cooldown."},
     {a: "Consecration", lv: 20, t: "On 2 or more mobs. It drains mana fast, so save it for packs."},
     {a: "Hammer of Wrath", lv: 44, t: "Finish a mob under 20% health."}
    ]}
   ]},
   {id: "aoe", tab: "AoE", t: "More Than One Mob", type: "list", q: 1, items: [
    {a: "Consecration", t: "Hits the first four mobs hard."},
    {a: "Retribution Aura", t: "Damages every mob that hits you."},
    {a: "Hammer of Justice", t: "Stun one mob to buy time or heal."},
    {a: "Divine Protection", t: "Immune to damage for a few seconds when a pull goes wrong."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Consecration on one mob", x: "It costs a lot of mana. Save it for packs."},
    {t: "Waiting to Judge", x: "Judgement is off the global cooldown and keeps your Seal: press it every time it is ready."},
    {t: "Keeping a weak weapon", x: "A weapon with spell power and high weapon damage is your biggest upgrade, like Rhahk'Zor's Hammer or Scepter of the Abandoned."}
   ]}
  ],
  links: [["rot/paladin/retribution/raiding", "Retribution Paladin Raid Build"], ["rot/paladin/protection/leveling", "Protection Paladin Leveling"], ["classes/paladin", "Paladin Gold Guides"]],
  sources: [["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/paladin", "2026-12-21"], ["Method: Paladin leveling guide and talents", "https://www.method.gg/wow-forever/wow-forever-paladin-leveling-guide-and-talents", "2026-11-14"]]
 });})();
