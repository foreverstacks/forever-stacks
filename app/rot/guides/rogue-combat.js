// Combat Rogue: raid DPS. Verified 2026-12-21 against Forever client data and live tooltips (talents.json),
// Method's Combat guide (Dec 10, builds "Sinister Strike Focused" and "Backstab Focused", exact points and level order read from its
// talent calculator) and Icy Veins' Combat rotation page (Dec 9).
const pick = require("../why/rogue.js"), C = require("../why/rogue-common.js");
const B0 = {"Coup de Grace": 3, "Cold Blood": 1, "Lethality": 2, "Blood Splatter": 1, "Vigor": 2, "Ruthlessness": 2, "Malice": 5, "Adrenaline Rush": 1, "Weapon Expertise": 2, "Hack and Slash": 5, "Blade Flurry": 1, "Aggression": 3, "Improved Sprint": 2, "Endurance": 2, "Precision": 3, "Deflection": 1, "Improved Slice and Dice": 3, "Flash of Steel": 5, "Efficient Strikes": 2, "Composure": 2, "Flawless Execution": 1, "Dual Wield Specialization": 2}, B1 = {"Coup de Grace": 3, "Lethality": 2, "Puncturing Wounds": 3, "Ruthlessness": 2, "Malice": 5, "Adrenaline Rush": 1, "Weapon Expertise": 2, "Hack and Slash": 4, "Blade Flurry": 1, "Aggression": 3, "Endurance": 2, "Precision": 3, "Improved Slice and Dice": 3, "Flash of Steel": 5, "Composure": 2, "Opportunity": 5, "Flawless Execution": 1, "Lightning Reflexes": 2, "Dual Wield Specialization": 2};
module.exports = {
 cls: "rogue", spec: "Combat", slug: "combat", tree: 1, role: "Melee DPS",
 blurb: "An auto-attack rogue built on Slice and Dice, Shank, Blade Flurry and Adrenaline Rush, with a sword, axe or mace build and a dagger build.",
 difficulty: 2,
 strengths: ["Damage comes from auto attacks, not poisons or bleeds", "Strong cleave with Blade Flurry", "Strong burst windows"],
 weaknesses: ["Loses damage on downtime", "Little raid utility beyond damage", "No real AoE"],
 activities: [{
  id: "raiding", name: "Raid DPS", format: "dps", verified: "2026-12-31", patch: "1.60.1", level: "60",
  title: "Combat Rogue Raid DPS Build and Rotation",
  desc: "The Combat Rogue raid build and rotation for WoW Forever: Sinister Strike and Backstab builds explained, Hack and Slash weapon choices, the opener, Slice and Dice, Shank, Eviscerate, Blade Flurry, Adrenaline Rush and poisons.",
  intro: "Combat keeps Slice and Dice up all fight and spends extra combo points on Eviscerate. Pick your build by weapon: Sinister Strike if you don't use daggers, Backstab if you do. Blade Flurry and Adrenaline Rush are your big cooldowns.",
  builds: [{
   id: "sinister-strike", name: "Sinister Strike Focused", def: true, levels: "60", diff: 2,
   summary: "35 points in Combat for Aggression, Blade Flurry, Hack and Slash, Flash of Steel and Adrenaline Rush, 16 in Assassination for Malice, Improved Slice and Dice and Cold Blood.",
   pros: ["For swords, axes, maces and fist weapons", "Full Hack and Slash"],
   cons: ["No poison talents"],
   talents: B0,
   order: [["Efficient Strikes", 2], ["Coup de Grace", 3], ["Precision", 3], ["Improved Sprint", 2], ["Endurance", 2], ["Composure", 2], ["Deflection", 1], ["Weapon Expertise", 2], ["Flawless Execution", 1], ["Aggression", 2], ["Blade Flurry", 1], ["Dual Wield Specialization", 2], ["Aggression", 1], ["Hack and Slash", 5], ["Flash of Steel", 1], ["Adrenaline Rush", 1], ["Flash of Steel", 4], ["Malice", 5], ["Improved Slice and Dice", 3], ["Ruthlessness", 2], ["Lethality", 2], ["Blood Splatter", 1], ["Vigor", 2], ["Cold Blood", 1]],
   why: pick(B0)
  }, {
   id: "backstab", name: "Backstab Focused", levels: "60", diff: 3,
   summary: "34 points in Combat with Puncturing Wounds, 12 in Assassination, 5 in Subtlety for Opportunity. For a dagger in the main hand.",
   pros: ["Backstab crits more and can add an extra combo point", "Opportunity for more Backstab and Garrote damage"],
   cons: ["Needs a main-hand dagger and to stand behind the target"],
   talents: B1,
   order: [["Coup de Grace", 3], ["Lightning Reflexes", 2], ["Puncturing Wounds", 3], ["Precision", 3], ["Composure", 2], ["Endurance", 2], ["Weapon Expertise", 2], ["Flawless Execution", 1], ["Aggression", 2], ["Blade Flurry", 1], ["Dual Wield Specialization", 2], ["Hack and Slash", 4], ["Flash of Steel", 5], ["Adrenaline Rush", 1], ["Malice", 5], ["Improved Slice and Dice", 3], ["Ruthlessness", 2], ["Lethality", 1], ["Opportunity", 5], ["Lethality", 1], ["Aggression", 1]],
   why: pick(B1)
  }],
  sections: [
   {id: "opener", t: "Opener", type: "steps", q: 1, items: [
    {t: "Put Instant Poison on your main hand and Deadly Poison on your off hand before the pull."},
    {a: "Garrote", t: "From Stealth, behind the boss."},
    {a: "Shank", t: "Then Slice and Dice."},
    {a: "Blade Flurry", t: "Unless a second enemy is about to arrive."},
    {a: "Adrenaline Rush", t: "Once your Energy is down to about 50. Then follow the priority."}
   ]},
   {id: "st", t: "Single-Target Priority", type: "prio", q: 1, items: [
    {a: "Slice and Dice", w: "Not active", t: "Keep it up at all times."},
    {a: "Shank", w: "About 75 Energy or less", t: "Costs 5 Energy and gives back 40 with Flash of Steel, every 8 sec.", x: "The raid build holds 110 Energy, so any higher wastes part of the 40."},
    {a: "Eviscerate", w: "5 combo points", t: "While Slice and Dice is up and Shank is on cooldown. 4 or more in the dagger build, so Puncturing Wounds doesn't waste points."},
    {a: "Sinister Strike", w: "Below 5 combo points", t: "Your builder. In the dagger build: Backstab, below 4 combo points."}
   ]},
   {id: "weapons", t: "Hack and Slash Weapon Choices", type: "list", items: [
    {a: "Hack and Slash", t: "Maces: the armor ignore works for both weapons with only one mace. Axes and swords: extra attacks always come from the main hand, even if the sword or axe is in the off hand. Daggers and fist weapons: the critical bonus only works for that slot."},
    {t: "Avoid: mace with mace, main-hand dagger with off-hand axe or sword, and main-hand dagger with off-hand fist weapon."}
   ]},
   C.basics,
   {id: "cds", t: "Cooldowns", type: "cards", q: 1, items: [
    {t: "Blade Flurry", a: ["Blade Flurry"], x: "+20% attack speed and cleave for 15 sec, 2 min cooldown. Use it on a single boss too, for the speed. Only hold it if a second enemy is about to arrive."},
    {t: "Adrenaline Rush", a: ["Adrenaline Rush"], x: "Doubles your Energy regeneration for 15 sec, 5 min cooldown. Use it at low Energy, about 50 or less."},
    {t: "Cold Blood", a: ["Cold Blood"], x: "Pair it with a 5 combo point Eviscerate."},
    {t: "Vanish", a: ["Vanish"], x: "Open with Garrote again in the middle of a fight, once the tank has solid threat. Or drop threat."}
   ]},
   {id: "aoe", t: "AoE", type: "text", items: [
    {t: "Combat has no real AoE. [[Blade Flurry]] is your cleave: use it whenever a second enemy is in reach."}
   ]},
   C.poisons, C.expose, C.stealth, C.utility, C.stats,
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Shank near full Energy", x: "The Energy it gives back goes to waste."},
    {t: "Letting Slice and Dice drop", x: "It is a big part of your damage."},
    {t: "Sitting at full Energy", x: "Every second at full Energy is wasted damage."},
    {t: "Bad weapon pairs for Hack and Slash", x: "See the weapon list above."},
    {t: "Adrenaline Rush at full Energy", x: "Spend your opening Energy first."}
   ]}
  ],
  links: [["bis/rogue/combat", "Combat Rogue BiS Gear"], ["ench/rogue/combat", "Combat Rogue Enchants"], ["cons/rogue", "Rogue Consumables"], ["raids/bd", "Barrow Deeps Raid Guide"], ["raids/hs", "Hyjal Summit Raid Guide"]],
  sources: [
   ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/rogue", "2026-12-21"],
   ["Method: Combat Rogue talents", "https://www.method.gg/wow-forever/class-guides/combat-rogue/talents", "2026-12-10"],
   ["Method: Combat Rogue rotation", "https://www.method.gg/wow-forever/class-guides/combat-rogue/rotation-and-playstyle", "2026-12-10"],
   ["Icy Veins: Combat Rogue rotation", "https://www.icy-veins.com/wow-forever/combat-rogue-melee-dps-pve-rotation-cooldowns-abilities", "2026-12-09"]
  ]
 }]
};

/* leveling (Method leveling guide, Nov 14: exact points + level order from its talent calculator) */
;(() => {const M = module.exports, T = {"Coup de Grace": 3, "Cold Blood": 1, "Lethality": 2, "Ruthlessness": 3, "Malice": 5, "Remorseless Attacks": 2, "Adrenaline Rush": 1, "Weapon Expertise": 2, "Hack and Slash": 5, "Blade Flurry": 1, "Aggression": 3, "Riposte": 1, "Endurance": 2, "Precision": 3, "Deflection": 3, "Improved Slice and Dice": 3, "Flash of Steel": 5, "Efficient Strikes": 2, "Flawless Execution": 1, "Lightning Reflexes": 1, "Dual Wield Specialization": 2};
 M.activities.push({
  id: "leveling", name: "Leveling", format: "level", verified: "2026-12-21", patch: "1.60.1", level: "10-60",
  title: "Combat Rogue Leveling Build and Talent Order",
  desc: "The Combat Rogue leveling build for WoW Forever: every talent point from level 10 to 60 in order, and what to press at each level.",
  intro: "Rogue builds combo points and spends them on finishers. Keep Slice and Dice up once you have it, use Shank off cooldown, and open from Stealth. All three specs can level; Method suggests Combat solo and Subtlety in a group.",
  builds: [{
   id: "combat", name: "Combat Leveling Build", def: true, levels: "10-60", diff: 2, for: "Solo leveling with swords, maces or axes",
   summary: "35 points in Combat for Riposte, Blade Flurry, Hack and Slash and Adrenaline Rush, 16 in Assassination for Malice, Ruthlessness, Lethality and Cold Blood.",
   pros: ["Best for solo leveling", "Blade Flurry early for two mobs", "Riposte after every parry"],
   cons: ["Avoid daggers: Sinister Strike hits harder with other weapons"],
   talents: T,
   order: [["Remorseless Attacks", 2], ["Efficient Strikes", 2], ["Coup de Grace", 3], ["Deflection", 3], ["Precision", 2], ["Riposte", 1], ["Precision", 1], ["Endurance", 2], ["Lightning Reflexes", 1], ["Flawless Execution", 1], ["Aggression", 3], ["Weapon Expertise", 1], ["Blade Flurry", 1], ["Weapon Expertise", 1], ["Dual Wield Specialization", 2], ["Hack and Slash", 5], ["Flash of Steel", 1], ["Adrenaline Rush", 1], ["Malice", 3], ["Improved Slice and Dice", 3], ["Ruthlessness", 2], ["Malice", 2], ["Lethality", 2], ["Ruthlessness", 1], ["Cold Blood", 1], ["Flash of Steel", 4]],
   why: pick(T),
   note: "Method's recommended build for solo leveling. With daggers, it moves 1/5 Lightning Reflexes and 2/2 Endurance into 3/3 Puncturing Wounds and uses Backstab."
  }],
  sections: C.lvl(["Sinister Strike", 1, "Your builder."], [{a: "Riposte", t: "Whenever it lights up after a parry."}, {a: "Blade Flurry", lv: 32, t: "When two mobs are on you."}, {a: "Sinister Strike", t: "Your builder."}]),
  links: [["rot/rogue/combat/raiding", "Combat Rogue Raid Build"], ["rot/rogue/assassination/leveling", "Assassination Leveling"], ["rot/rogue/combat/leveling", "Combat Leveling"], ["rot/rogue/subtlety/leveling", "Subtlety Leveling"], ["classes/rogue", "Rogue Gold Guides"]].filter(l => l[0] !== "rot/rogue/combat/leveling"),
  sources: C.lvlSrc
 });})();
