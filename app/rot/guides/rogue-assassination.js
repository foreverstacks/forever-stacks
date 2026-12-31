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
  id: "raiding", name: "Raid DPS", format: "dps", verified: "2026-12-31", patch: "1.60.1", level: "60",
  title: "Assassination Rogue Raid DPS Build and Rotation",
  desc: "The Assassination Rogue raid build and rotation for WoW Forever: Mutilate and Combat Venom builds explained, the opener, Slice and Dice, Shank with Venom, Mutilate and Eviscerate, poisons and cooldowns.",
  intro: "Assassination builds combo points with Mutilate (or Sinister Strike in Combat Venom), keeps Slice and Dice up all fight, and spends the rest on Eviscerates at 3 or more combo points. Shank with Venom boosts your poisons, so press it often without overcapping Energy.",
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
    {t: "Put Instant Poison on your main hand and Deadly Poison on your off hand before the pull. Mutilate needs two daggers."},
    {a: "Garrote", t: "From Stealth, behind the boss."},
    {a: "Mutilate", t: "Build combo points."},
    {a: "Slice and Dice", t: "Then Shank."},
    {a: ["Cold Blood", "Eviscerate"], t: "Build to 5 points once and use both together. Then follow the priority."}
   ]},
   {id: "st", t: "Single-Target Priority (Mutilate)", type: "prio", q: 1, items: [
    {a: "Slice and Dice", w: "Not active", t: "Keep it up. 1 combo point is enough if it is about to fall off."},
    {a: "Shank", w: "Ready", t: "On cooldown, for Venom. Skip it when your Energy is nearly full.", x: "Shank costs 5 Energy and gives back 25. With Venom it also makes your poisons hit 30% harder for 6 sec."},
    {a: "Eviscerate", w: "3+ combo points", t: "If Slice and Dice has time left. When Cold Blood is ready, build to 5 points first and use both together. If the target is about to die, spend what you have."},
    {a: "Mutilate", w: "Below 3 combo points", t: "Your builder. It adds 2 points and hits 50% harder on a poisoned target. When you build to 5 for Cold Blood, use it at 3 too. At 4, use Sinister Strike so no point is wasted."}
   ]},
   {id: "st2", tab: "Single Target", t: "Single-Target Priority (Combat Venom)", type: "prio", q: 1, for: ["combat-venom"], items: [
    {a: "Slice and Dice", w: "Not active", t: "Keep it up, with as few combo points as you can."},
    {a: "Shank", w: "Ready", t: "On cooldown, for Venom. Skip it when your Energy is nearly full."},
    {a: "Eviscerate", w: "5 combo points", t: "While Slice and Dice is up."},
    {a: "Sinister Strike", w: "Below 5 combo points", t: "Your builder in this build."}
   ]},
   {id: "venom", t: "Combat Venom Opener", type: "steps", items: [
    {a: "Blade Flurry", t: "Open with it, then Sinister Strike, Vanish into Garrote, Shank, Slice and Dice, and Cold Blood into Eviscerate."},
    {t: "Then follow the single-target priority."}
   ]},
   C.basics,
   {id: "cds", t: "Cooldowns", type: "cards", q: 1, items: [
    {t: "Cold Blood", a: ["Cold Blood"], x: "A guaranteed critical hit, 3 min cooldown. Use it on a 5 combo point Eviscerate."},
    {t: "Vanish", a: ["Vanish"], x: "Back into Stealth for another Garrote, 5 min cooldown. It also drops threat in an emergency."},
    {t: "Blade Flurry", a: ["Blade Flurry"], x: "Combat Venom only. 2 min cooldown, use it when a second enemy is close or right away for the attack speed."}
   ]},
   C.poisons, C.expose, C.stealth, C.utility, C.stats,
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Letting Slice and Dice drop", x: "It is 30% attack speed. Refresh it with 1 combo point."},
    {t: "Holding Eviscerate for Venom", x: "Venom only helps poisons. Use those 6 seconds for Mutilate, which keeps applying them."},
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

/* leveling (Method leveling guide, Nov 14: exact points + level order from its talent calculator) */
;(() => {const M = module.exports, T = {"Coup de Grace": 3, "Mutilate": 1, "Seal Fate": 3, "Venom": 1, "Improved Poisons": 5, "Cold Blood": 1, "Lethality": 2, "Puncturing Wounds": 3, "Ruthlessness": 3, "Malice": 5, "Remorseless Attacks": 2, "Endurance": 2, "Precision": 3, "Deflection": 2, "Improved Slice and Dice": 3, "Efficient Strikes": 2, "Opportunity": 4, "Flawless Execution": 1, "Relentless Strikes": 5};
 M.activities.push({
  id: "leveling", name: "Leveling", format: "level", verified: "2026-12-21", patch: "1.60.1", level: "10-60",
  title: "Assassination Rogue Leveling Build and Talent Order",
  desc: "The Assassination Rogue leveling build for WoW Forever: every talent point from level 10 to 60 in order, and what to press at each level.",
  intro: "Rogue builds combo points and spends them on finishers. Keep Slice and Dice up once you have it, use Shank off cooldown, and open from Stealth. All three specs can level; Method suggests Combat solo and Subtlety in a group.",
  builds: [{
   id: "assassination", name: "Assassination Leveling Build", def: true, levels: "10-60", diff: 2, for: "Backstab with a dagger, then Mutilate",
   summary: "31 points in Assassination for Puncturing Wounds, Cold Blood, Seal Fate and Mutilate, 16 in Combat for Precision, Coup de Grace and Deflection, 4 in Subtlety.",
   pros: ["Clear power spikes as you level", "Mutilate at the end", "Does not rely on poisons for its damage"],
   cons: ["Needs a dagger in your main hand", "Backstab means getting behind the mob"],
   talents: T,
   order: [["Remorseless Attacks", 2], ["Efficient Strikes", 2], ["Coup de Grace", 3], ["Puncturing Wounds", 3], ["Precision", 3], ["Malice", 3], ["Improved Slice and Dice", 3], ["Ruthlessness", 2], ["Malice", 2], ["Lethality", 2], ["Ruthlessness", 1], ["Cold Blood", 1], ["Endurance", 2], ["Deflection", 2], ["Flawless Execution", 1], ["Improved Poisons", 4], ["Venom", 1], ["Relentless Strikes", 5], ["Seal Fate", 3], ["Improved Poisons", 1], ["Mutilate", 1], ["Opportunity", 4]],
   why: pick(T),
   note: "Method recommends Combat for solo play and Subtlety in a group; this is its Assassination option."
  }],
  sections: C.lvl(["Backstab", 4, "With a dagger: your builder. Sinister Strike when you cannot get behind."], [{a: "Cold Blood", lv: 36, t: "A sure critical hit, before a big Eviscerate."}, {a: "Backstab", t: "Your builder from behind; Mutilate once you have it."}]),
  links: [["rot/rogue/assassination/raiding", "Assassination Rogue Raid Build"], ["rot/rogue/assassination/leveling", "Assassination Leveling"], ["rot/rogue/combat/leveling", "Combat Leveling"], ["rot/rogue/subtlety/leveling", "Subtlety Leveling"], ["classes/rogue", "Rogue Gold Guides"]].filter(l => l[0] !== "rot/rogue/assassination/leveling"),
  sources: C.lvlSrc
 });})();

/* more published builds (Dec 21): calculator strings from guides dated Dec 20-21, decoded and checked by mkrot; sources credited as a web search */
;(() => {const M = module.exports, W = {}; for (const a of M.activities) for (const b of a.builds) Object.assign(W, b.why);
 let P = null; try { P = require("../why/rogue.js") } catch (_) {}
 const pk = (t, x) => {const p = P ? P(t) : {}; return Object.fromEntries(Object.keys(t).map(n => [n, (x && x[n]) || W[n] || p[n]]))};
 const GS = ["Google search: published WoW Forever rogue builds", "https://www.google.com/search?q=wow+forever+rogue+talent+builds", "2026-12-21"];
 {const A = M.activities.find(x => x.id === "raiding"); const b = {id: "31-19-1", name: "31/19/1 Raid Build", levels: "60", diff: 2, for: "Raids and dungeons with daggers",
   summary: "31 points in Assassination for Vile Poisons, Cold Blood, Seal Fate and Mutilate, 19 in Combat for Precision, Aggression and Coup de Grace, 1 in Subtlety for Opportunity.",
   pros: ["Aggression and Coup de Grace for bigger Eviscerates", "Cheaper Eviscerate with Flawless Execution"], cons: ["Fewer poison talents than the Mutilate build"],
   talents: {"Malice": 5, "Ruthlessness": 3, "Improved Slice and Dice": 3, "Vigor": 1, "Blood Splatter": 1, "Lethality": 2, "Vile Poisons": 3, "Cold Blood": 1, "Improved Poisons": 2, "Relentless Strikes": 5, "Venom": 1, "Seal Fate": 3, "Mutilate": 1, "Coup de Grace": 3, "Efficient Strikes": 2, "Puncturing Wounds": 3, "Precision": 3, "Endurance": 2, "Composure": 2, "Flawless Execution": 1, "Aggression": 3, "Opportunity": 1},
   why: null, note: "Rotation with this build: Slice and Dice (refresh with 1 combo point), Shank on cooldown, Mutilate under 3 combo points, Eviscerate at 3 or more, Cold Blood before a 5 combo point Eviscerate."}; b.why = pk(b.talents); A.builds.push(b); if (!A.sources.some(s => s[0] === GS[0])) A.sources = A.sources.concat([GS]);}
})();
