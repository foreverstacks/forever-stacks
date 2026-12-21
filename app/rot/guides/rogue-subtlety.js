// Subtlety Rogue: raid DPS. Verified 2026-12-21 against Forever client data and live tooltips (talents.json)
// and Method's Subtlety guide (Dec 10, builds "Deathmark" and "Hemo Seal Fate", exact points and level order read from its talent calculator).
const pick = require("../why/rogue.js"), C = require("../why/rogue-common.js");
const B0 = {"Seal Fate": 2, "Venom": 1, "Improved Poisons": 3, "Vile Poisons": 1, "Cold Blood": 1, "Lethality": 2, "Blood Splatter": 1, "Vigor": 1, "Ruthlessness": 3, "Malice": 5, "Improved Slice and Dice": 3, "Efficient Strikes": 2, "Premeditation": 1, "Dirty Deeds": 2, "Hemorrhage": 1, "Improved Ambush": 3, "Serrated Blades": 3, "Elusiveness": 2, "Ghostly Strike": 1, "Initiative": 3, "Opportunity": 5, "Relentless Strikes": 5}, B1 = {"Coup de Grace": 3, "Ruthlessness": 3, "Malice": 5, "Aggression": 3, "Endurance": 2, "Precision": 3, "Deflection": 3, "Improved Slice and Dice": 3, "Efficient Strikes": 2, "Premeditation": 1, "Preparation": 1, "Improved Ambush": 3, "Setup": 2, "Serrated Blades": 3, "Elusiveness": 2, "Ghostly Strike": 1, "Initiative": 3, "Composure": 2, "Opportunity": 5, "Flawless Execution": 1};
module.exports = {
 cls: "rogue", spec: "Subtlety", slug: "subtlety", tree: 2, role: "Melee DPS",
 blurb: "A bleed rogue built on Hemorrhage, Garrote, Rupture and Death Mark, dipping in and out of stealth with Vanish and Ghostly Strike.",
 difficulty: 3,
 strengths: ["Bleeds keep ticking through downtime", "Evasion, Vanish and Feint to survive"],
 weaknesses: ["Weak against bleed-immune enemies", "Little raid utility beyond damage", "Lots of debuffs to track"],
 activities: [{
  id: "raiding", name: "Raid DPS", format: "dps", verified: "2026-12-21", patch: "1.60.1", level: "60",
  title: "Subtlety Rogue Raid DPS Build and Rotation",
  desc: "The Subtlety Rogue raid build and rotation for WoW Forever: Deathmark and Hemo Seal Fate builds explained, the opener, Garrote uptime with Ghostly Strike and Vanish, Rupture, Death Mark and Hemorrhage.",
  intro: "Subtlety keeps bleeds on the target: Garrote (refreshed with Ghostly Strike or Vanish), Rupture and Hemorrhage's debuff. Slice and Dice stays up with as few combo points as possible. The Deathmark build spends 5 combo points on Death Mark; Hemo Seal Fate spends extra points on Eviscerate.",
  builds: [{
   id: "deathmark", name: "Deathmark", def: true, levels: "60", diff: 3,
   summary: "21 points in Subtlety for Premeditation, Initiative, Ghostly Strike, Elusiveness and Hemorrhage, 28 in Assassination for Blood Splatter, Venom and Seal Fate, 2 in Combat.",
   pros: ["Death Mark stores Garrote and Rupture damage at twice the rate", "Blood Splatter keeps bleeds up longer"],
   cons: ["Lots to track", "Weak on bleed-immune enemies"],
   talents: B0,
   order: [["Opportunity", 5], ["Improved Ambush", 3], ["Dirty Deeds", 2], ["Premeditation", 1], ["Initiative", 3], ["Serrated Blades", 2], ["Ghostly Strike", 1], ["Serrated Blades", 1], ["Elusiveness", 2], ["Hemorrhage", 1], ["Malice", 5], ["Improved Slice and Dice", 3], ["Ruthlessness", 2], ["Lethality", 2], ["Ruthlessness", 1], ["Blood Splatter", 1], ["Vigor", 1], ["Cold Blood", 1], ["Improved Poisons", 3], ["Vile Poisons", 1], ["Venom", 1], ["Relentless Strikes", 5], ["Seal Fate", 2], ["Efficient Strikes", 2]],
   why: pick(B0)
  }, {
   id: "hemo-seal-fate", name: "Hemo Seal Fate", levels: "60", diff: 3,
   summary: "21 points in Subtlety with Preparation and Setup, 19 in Combat for Coup de Grace, Aggression and Precision, 11 in Assassination.",
   pros: ["Better when an enemy resists bleeds", "Preparation for a second Vanish"],
   cons: ["No Venom or Blood Splatter"],
   talents: B1,
   order: [["Opportunity", 5], ["Improved Ambush", 3], ["Setup", 2], ["Premeditation", 1], ["Initiative", 3], ["Serrated Blades", 1], ["Ghostly Strike", 1], ["Serrated Blades", 2], ["Elusiveness", 2], ["Preparation", 1], ["Coup de Grace", 3], ["Malice", 5], ["Improved Slice and Dice", 3], ["Efficient Strikes", 2], ["Precision", 3], ["Deflection", 2], ["Endurance", 2], ["Deflection", 1], ["Composure", 2], ["Flawless Execution", 1], ["Ruthlessness", 3], ["Aggression", 3]],
   why: pick(B1)
  }],
  sections: [
   {id: "opener", t: "Opener (Deathmark)", type: "steps", q: 1, items: [
    {t: "Apply Instant Poison and Deadly Poison before the pull."},
    {a: "Premeditation", t: "Pre-cast it, then Slice and Dice."},
    {a: "Vanish", t: "Then Garrote."},
    {a: "Preparation", t: "If you have it, to get Vanish back."},
    {a: "Death Mark", t: "Then Hemorrhage, Shank and Rupture."}
   ]},
   {id: "st", t: "Single-Target Priority (Deathmark)", type: "prio", q: 1, items: [
    {a: "Garrote", w: "About to drop", t: "Reapply it after Ghostly Strike. If Ghostly Strike misses, Vanish instead."},
    {a: "Slice and Dice", w: "Not active", t: "With as few combo points as possible."},
    {a: "Rupture", w: "Not on the target", t: "With 3 combo points, so you can keep Slice and Dice up and cast more Death Marks."},
    {a: "Death Mark", w: "5 combo points", t: "Stores part of your damage and deals it 6 sec later. Garrote and Rupture are stored at twice the rate."},
    {a: "Shank", w: "Ready", t: "As often as you can without overcapping Energy."},
    {a: "Hemorrhage", w: "Builder", t: "Your main combo point builder, and it raises your bleed damage."}
   ]},
   {id: "hemo", t: "Hemo Seal Fate Differences", type: "list", items: [
    {a: "Rupture", t: "Keep it up with 3 combo points."},
    {a: "Eviscerate", t: "Spend extra combo points here, with Cold Blood if you have it, instead of Death Mark."}
   ]},
   C.basics,
   {id: "cds", t: "Cooldowns", type: "cards", q: 1, items: [
    {t: "Ghostly Strike", a: ["Ghostly Strike"], x: "20 sec cooldown. Lets your next Garrote be used without stealth, so it is how you keep Garrote up."},
    {t: "Vanish", a: ["Vanish"], x: "Back into stealth for Garrote. Elusiveness makes it 90 sec shorter."},
    {t: "Preparation", a: ["Preparation"], x: "Resets your other cooldowns, including Vanish."},
    {t: "Premeditation", a: ["Premeditation"], x: "2 free combo points from stealth before the pull."}
   ]},
   C.poisons, C.expose, C.stealth, C.utility, C.stats,
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Letting Garrote fall off", x: "Ghostly Strike, then Garrote. If it misses, Vanish."},
    {t: "Rupture with 5 combo points in Deathmark", x: "Use 3, and save 5 for Death Mark."},
    {t: "Hemorrhage debuff dropping", x: "It raises your Rupture and Garrote damage by 40%."}
   ]}
  ],
  links: [["bis/rogue/subtlety", "Subtlety Rogue BiS Gear"], ["ench/rogue/subtlety", "Subtlety Rogue Enchants"], ["cons/rogue", "Rogue Consumables"], ["raids/bd", "Barrow Deeps Raid Guide"], ["raids/hs", "Hyjal Summit Raid Guide"]],
  sources: [
   ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/rogue", "2026-12-21"],
   ["Method: Subtlety Rogue talents", "https://www.method.gg/wow-forever/class-guides/subtlety-rogue/talents", "2026-12-10"],
   ["Method: Subtlety Rogue rotation", "https://www.method.gg/wow-forever/class-guides/subtlety-rogue/rotation-and-playstyle", "2026-12-10"]
  ]
 }]
};
