// Assassination Rogue: raid DPS. Verified 2026-12-21 against Forever client data and live tooltips (talents.json)
// and Method's Assassination guide (Dec 10, builds "Mutilate" and "Combat Venom", exact points and level order read from its talent calculator).
const pick = require("../why/rogue.js"), C = require("../why/rogue-common.js");
const B0 = {"Coup de Grace": 3, "Mutilate": 1, "Seal Fate": 3, "Venom": 1, "Improved Poisons": 3, "Vile Poisons": 4, "Cold Blood": 1, "Lethality": 2, "Blood Splatter": 1, "Puncturing Wounds": 3, "Vigor": 1, "Ruthlessness": 3, "Malice": 5, "Endurance": 2, "Precision": 3, "Improved Slice and Dice": 3, "Opportunity": 5, "Lightning Reflexes": 2, "Relentless Strikes": 5}, B1 = {"Coup de Grace": 3, "Venom": 1, "Improved Poisons": 4, "Cold Blood": 1, "Lethality": 2, "Blood Splatter": 1, "Vigor": 1, "Ruthlessness": 3, "Malice": 5, "Weapon Expertise": 2, "Hack and Slash": 1, "Blade Flurry": 1, "Aggression": 3, "Improved Sprint": 1, "Endurance": 2, "Precision": 3, "Deflection": 2, "Improved Slice and Dice": 3, "Flash of Steel": 5, "Efficient Strikes": 2, "Composure": 2, "Flawless Execution": 1, "Dual Wield Specialization": 2};
module.exports = {
 cls: "rogue", spec: "Assassination", slug: "assassination", tree: 0, role: "Melee DPS",
 blurb: "A poison rogue built on Mutilate, Shank with Venom, Slice and Dice and 5 combo point Eviscerates.",
 difficulty: 2,
 strengths: ["Poison damage ignores armor", "Loses the least from using Expose Armor", "Evasion, Vanish and Feint to survive"],
 weaknesses: ["Loses damage on downtime", "Weak against nature-immune enemies", "Little raid utility beyond damage"],
 activities: [{
  id: "raiding", name: "Raid DPS", format: "dps", verified: "2026-12-21", patch: "1.60.1", level: "60",
  title: "Assassination Rogue Raid DPS Build and Rotation",
  desc: "The Assassination Rogue raid build and rotation for WoW Forever: Mutilate and Combat Venom builds explained, the opener, Slice and Dice, Shank with Venom, Mutilate and Eviscerate, poisons and cooldowns.",
  intro: "Assassination builds combo points with Mutilate (or Sinister Strike in Combat Venom), keeps Slice and Dice up all fight, and spends the rest on 5 combo point Eviscerates. Shank with Venom boosts your poisons, so press it often without overcapping Energy.",
  builds: [{
   id: "mutilate", name: "Mutilate", def: true, levels: "60", diff: 2,
   summary: "33 points in Assassination for Venom, Seal Fate and Mutilate, 13 in Combat for Coup de Grace, Puncturing Wounds and Precision, 5 in Subtlety for Opportunity.",
   pros: ["Strong poison damage that ignores armor", "Seal Fate and Mutilate build combo points fast"],
   cons: ["Hurts on poison-resistant enemies"],
   talents: B0,
   order: [["Malice", 5], ["Improved Slice and Dice", 3], ["Ruthlessness", 2], ["Lethality", 2], ["Blood Splatter", 1], ["Vigor", 1], ["Ruthlessness", 1], ["Cold Blood", 1], ["Vile Poisons", 4], ["Venom", 1], ["Relentless Strikes", 5], ["Seal Fate", 3], ["Improved Poisons", 1], ["Mutilate", 1], ["Coup de Grace", 3], ["Lightning Reflexes", 2], ["Puncturing Wounds", 3], ["Precision", 3], ["Endurance", 2], ["Opportunity", 5], ["Improved Poisons", 2]],
   why: pick(B0)
  }, {
   id: "combat-venom", name: "Combat Venom", levels: "60", diff: 2,
   summary: "21 points in Assassination for Venom and Cold Blood, 30 in Combat for Blade Flurry, Dual Wield Specialization and Flash of Steel. Less poison damage, more Shank.",
   pros: ["Safer if an enemy resists poisons", "Blade Flurry for cleave"],
   cons: ["No Mutilate or Seal Fate"],
   talents: B1,
   order: [["Malice", 5], ["Improved Slice and Dice", 3], ["Ruthlessness", 2], ["Lethality", 2], ["Blood Splatter", 1], ["Vigor", 1], ["Ruthlessness", 1], ["Cold Blood", 1], ["Improved Poisons", 4], ["Venom", 1], ["Efficient Strikes", 2], ["Coup de Grace", 3], ["Precision", 3], ["Deflection", 2], ["Endurance", 2], ["Composure", 2], ["Improved Sprint", 1], ["Flawless Execution", 1], ["Weapon Expertise", 2], ["Aggression", 3], ["Blade Flurry", 1], ["Dual Wield Specialization", 2], ["Hack and Slash", 1], ["Flash of Steel", 5]],
   why: pick(B1)
  }],
  sections: [
   {id: "opener", t: "Opener (Mutilate)", type: "steps", q: 1, items: [
    {t: "Apply Instant Poison and Deadly Poison before the pull."},
    {a: "Mutilate", t: "First hit."},
    {a: "Vanish", t: "Then Garrote from the new stealth."},
    {a: "Shank", t: "Starts Venom."},
    {a: "Slice and Dice", t: "Then Cold Blood into a 5 combo point Eviscerate."}
   ]},
   {id: "st", t: "Single-Target Priority (Mutilate)", type: "prio", q: 1, items: [
    {a: "Slice and Dice", w: "Not active", t: "Refresh it with just 1 combo point."},
    {a: "Garrote", w: "After Vanish", t: "Use Vanish to put Garrote back on."},
    {a: "Shank", w: "Ready", t: "As often as you can without wasting Energy. It also starts Venom."},
    {a: "Eviscerate", w: "5 combo points", t: "Spend extra combo points here."},
    {a: "Mutilate", w: "Under 5 combo points", t: "Your main builder."}
   ]},
   {id: "venom", t: "Combat Venom Opener and Priority", type: "steps", items: [
    {a: "Blade Flurry", t: "Open with it, then Sinister Strike, Vanish into Garrote, Shank, Slice and Dice, and Cold Blood into Eviscerate."},
    {a: "Sinister Strike", t: "Your builder in this build. Keep Slice and Dice up with as few combo points as possible and Eviscerate at 5."}
   ]},
   C.basics,
   {id: "cds", t: "Cooldowns", type: "cards", q: 1, items: [
    {t: "Cold Blood", a: ["Cold Blood"], x: "A guaranteed critical hit, 3 min cooldown. Use it on a 5 combo point Eviscerate."},
    {t: "Vanish", a: ["Vanish"], x: "Back into stealth for another Garrote, or to drop threat."},
    {t: "Blade Flurry", a: ["Blade Flurry"], x: "Combat Venom only. 2 min cooldown, use it when a second enemy is close or right away for the attack speed."}
   ]},
   C.poisons, C.expose, C.stealth, C.utility, C.stats,
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Letting Slice and Dice drop", x: "It is 30% attack speed. Refresh it with 1 combo point."},
    {t: "Holding Shank to save Energy", x: "Shank gives Energy and starts Venom. Use it often."},
    {t: "Forgetting poisons after a death", x: "No poisons is a huge loss for Assassination."},
    {t: "Expose Armor when a warrior already sunders", x: "They don't stack. Spend the combo points on damage."}
   ]}
  ],
  links: [["bis/rogue/assassination", "Assassination Rogue BiS Gear"], ["ench/rogue/assassination", "Assassination Rogue Enchants"], ["cons/rogue", "Rogue Consumables"], ["raids/bd", "Barrow Deeps Raid Guide"], ["raids/hs", "Hyjal Summit Raid Guide"]],
  sources: [
   ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/rogue", "2026-12-21"],
   ["Method: Assassination Rogue talents", "https://www.method.gg/wow-forever/class-guides/assassination-rogue/talents", "2026-12-10"],
   ["Method: Assassination Rogue rotation", "https://www.method.gg/wow-forever/class-guides/assassination-rogue/rotation-and-playstyle", "2026-12-10"]
  ]
 }]
};
