// Subtlety Rogue: raid DPS. Verified 2026-12-21 against Forever client data and live tooltips (talents.json)
// Raid build: 12/8/31 with Death Mark (Icy Veins Subtlety talents page split, Warcraft Tavern bleed build, published calculator string).
// Method's "Deathmark" and "Hemo Seal Fate" calculators (Dec 10) were dropped on Dec 24: decoded with Method's own tree data, the "Deathmark"
// build has only 21 Subtlety points (no Death Mark, the 31-point talent) and "Hemo Seal Fate" has no Hemorrhage, so neither matches its own text.
// The rotation follows Method's rotation page (Dec 10) and Icy Veins (Shank at 3 combo points or fewer with Boot Knife).
const pick = require("../why/rogue.js"), C = require("../why/rogue-common.js");
module.exports = {
 cls: "rogue", spec: "Subtlety", slug: "subtlety", tree: 2, role: "Melee DPS",
 blurb: "A bleed rogue built on Hemorrhage, Garrote, Rupture and Death Mark, dipping in and out of stealth with Vanish and Ghostly Strike.",
 difficulty: 3,
 strengths: ["Bleeds keep ticking through downtime", "Evasion, Vanish and Feint to survive"],
 weaknesses: ["Weak against bleed-immune enemies", "Little raid utility beyond damage", "Lots of debuffs to track"],
 activities: [{
  id: "raiding", name: "Raid DPS", format: "dps", verified: "2026-12-24", patch: "1.60.1", level: "60",
  title: "Subtlety Rogue Raid DPS Build and Rotation",
  desc: "The Subtlety Rogue raid build and rotation for WoW Forever: the 12/8/31 Death Mark build, the opener, Garrote uptime with Ghostly Strike and Vanish, Rupture, Death Mark, Boot Knife and Hemorrhage.",
  intro: "Subtlety keeps bleeds on the target: Garrote (refreshed with Ghostly Strike), Rupture and Hemorrhage's debuff. Rupture and Death Mark, the 31-point Subtlety talent, go out at 4 or more combo points, and Slice and Dice follows with 1 combo point once the bleeds are up.",
  builds: [],
  sections: [
   {id: "opener", t: "Opener", type: "steps", q: 1, items: [
    {t: "Apply Instant Poison and Deadly Poison before the pull."},
    {a: "Premeditation", t: "Pre-cast it, then Slice and Dice."},
    {a: "Garrote", t: "Open from Stealth."},
    {t: "Then follow the single-target priority."}
   ]},
   {id: "st", t: "Single-Target Priority", type: "prio", q: 1, items: [
    {a: "Ghostly Strike", w: "Ready", t: "On cooldown, then Garrote. Garrote adds 2 combo points, so don't go over 5.", x: "Ghostly Strike lets your next Garrote be used without stealth, so it is how you keep Garrote up."},
    {a: "Rupture", w: "4+ combo points", t: "Keep it up all fight."},
    {a: "Death Mark", w: "4+ combo points", t: "As often as you can. 10 sec cooldown. Stores part of your damage and deals it 6 sec later, with bleeds stored at twice the rate."},
    {a: "Slice and Dice", w: "Bleeds and Death Mark up", t: "One combo point is enough."},
    {a: "Shank", w: "3 combo points or fewer", t: "Boot Knife adds 2 combo points and makes your next finisher cost 10 less Energy, so don't press it at 4 or 5."},
    {a: "Hemorrhage", w: "Builder", t: "Your combo point builder. It makes Rupture and Garrote hit 40% harder."}
   ]},
   {id: "cds", t: "Cooldowns", type: "cards", q: 1, items: [
    {t: "Ghostly Strike", a: ["Ghostly Strike"], x: "20 sec cooldown. Lets your next Garrote be used without stealth, so it is how you keep Garrote up."},
    {t: "Vanish", a: ["Vanish"], x: "Save it for dangerous moments. Elusiveness makes its cooldown 90 sec shorter."},
    {t: "Preparation", a: ["Preparation"], x: "Resets your other cooldowns, including Vanish. Save it for dangerous moments too."},
    {t: "Premeditation", a: ["Premeditation"], x: "2 free combo points from stealth before the pull."}
   ]},
   C.poisons, C.expose, C.stealth, C.utility, C.stats,
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Letting Garrote fall off", x: "Ghostly Strike on cooldown, then Garrote."},
    {t: "Going over 5 combo points", x: "Garrote adds 2 and Boot Knife adds 2. Spend first."},
    {t: "Shank at 4 or 5 combo points", x: "Boot Knife's 2 extra points are wasted."},
    {t: "Hemorrhage debuff dropping", x: "It raises your Rupture and Garrote damage by 40%."}
   ]}
  ],
  links: [["bis/rogue/subtlety", "Subtlety Rogue BiS Gear"], ["ench/rogue/subtlety", "Subtlety Rogue Enchants"], ["cons/rogue", "Rogue Consumables"], ["raids/bd", "Barrow Deeps Raid Guide"], ["raids/hs", "Hyjal Summit Raid Guide"]],
  sources: [
   ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/rogue", "2026-12-21"],
   ["Icy Veins: Subtlety Rogue talents (12/8/31)", "https://www.icy-veins.com/wow-forever/subtlety-rogue-melee-dps-pve-spec-builds-talents", "2026-11-04"],
   ["Icy Veins: Subtlety Rogue rotation", "https://www.icy-veins.com/wow-forever/subtlety-rogue-melee-dps-pve-rotation-cooldowns-abilities", "2026-11-04"],
   ["Method: Subtlety Rogue rotation", "https://www.method.gg/wow-forever/class-guides/subtlety-rogue/rotation-and-playstyle", "2026-12-10"]
  ]
 }]
};

/* leveling (Method leveling guide, Nov 14: exact points + level order from its talent calculator) */
;(() => {const M = module.exports, T = {"Coup de Grace": 3, "Ruthlessness": 2, "Malice": 5, "Remorseless Attacks": 2, "Weapon Expertise": 2, "Blade Flurry": 1, "Aggression": 2, "Riposte": 1, "Endurance": 1, "Precision": 3, "Deflection": 3, "Efficient Strikes": 2, "Premeditation": 1, "Hemorrhage": 1, "Improved Ambush": 3, "Serrated Blades": 3, "Elusiveness": 2, "Ghostly Strike": 1, "Initiative": 3, "Camouflage": 2, "Composure": 2, "Opportunity": 5, "Flawless Execution": 1};
 M.activities.push({
  id: "leveling", name: "Leveling", format: "level", verified: "2026-12-21", patch: "1.60.1", level: "10-60",
  title: "Subtlety Rogue Leveling Build and Talent Order",
  desc: "The Subtlety Rogue leveling build for WoW Forever: every talent point from level 10 to 60 in order, and what to press at each level.",
  intro: "Rogue builds combo points and spends them on finishers. Keep Slice and Dice up once you have it, use Shank off cooldown, and open from Stealth. All three specs can level; Method suggests Combat solo and Subtlety in a group.",
  builds: [{
   id: "subtlety", name: "Subtlety Leveling Build", def: true, levels: "10-60", diff: 2, for: "Ambush leveling with a dagger, in a group",
   summary: "21 points in Subtlety for Improved Ambush, Initiative, Ghostly Strike and Hemorrhage, 21 in Combat for Riposte and Blade Flurry, 9 in Assassination for Malice.",
   pros: ["Opens with huge Ambushes", "Best in a group", "Hemorrhage as your builder later"],
   cons: ["Needs a dagger in your main hand", "More Stealth and Vanish play"],
   talents: T,
   order: [["Remorseless Attacks", 2], ["Efficient Strikes", 2], ["Opportunity", 5], ["Improved Ambush", 3], ["Camouflage", 2], ["Initiative", 3], ["Premeditation", 1], ["Serrated Blades", 1], ["Ghostly Strike", 1], ["Serrated Blades", 2], ["Elusiveness", 2], ["Hemorrhage", 1], ["Coup de Grace", 3], ["Precision", 3], ["Deflection", 3], ["Riposte", 1], ["Composure", 2], ["Endurance", 1], ["Flawless Execution", 1], ["Weapon Expertise", 2], ["Aggression", 2], ["Blade Flurry", 1], ["Malice", 5], ["Ruthlessness", 2]],
   why: pick(T),
   note: "Method recommends Subtlety in a group, or from level 30 if you have a strong dagger."
  }],
  sections: C.lvl(["Sinister Strike", 1, "Your builder until Hemorrhage."], [{a: "Ambush", t: "As often as you can: from Stealth, after Vanish, and with Ghostly Strike."}, {a: "Hemorrhage", lv: 34, t: "Your builder once you have it; keep its debuff up."}, {a: "Rupture", t: "Worth it on longer fights once Hemorrhage is up."}]),
  links: [["rot/rogue/subtlety/raiding", "Subtlety Rogue Raid Build"], ["rot/rogue/assassination/leveling", "Assassination Leveling"], ["rot/rogue/combat/leveling", "Combat Leveling"], ["rot/rogue/subtlety/leveling", "Subtlety Leveling"], ["classes/rogue", "Rogue Gold Guides"]].filter(l => l[0] !== "rot/rogue/subtlety/leveling"),
  sources: C.lvlSrc
 });})();

/* more published builds (Dec 21): calculator strings from guides dated Dec 20-21, decoded and checked by mkrot; sources credited as a web search */
;(() => {const M = module.exports, W = {}; for (const a of M.activities) for (const b of a.builds) Object.assign(W, b.why);
 Object.assign(W, require("../why/extra.js")["rogue"] || {});
 let P = null; try { P = require("../why/rogue.js") } catch (_) {}
 const pk = (t, x) => {const p = P ? P(t) : {}; return Object.fromEntries(Object.keys(t).map(n => [n, (x && x[n]) || W[n] || p[n]]))};
 const GS = ["Google search: published WoW Forever rogue builds", "https://www.google.com/search?q=wow+forever+rogue+talent+builds", "2026-12-21"];
 {const A = M.activities.find(x => x.id === "raiding"); const b = {id: "12-8-31", name: "12/8/31 Boot Knife Build", def: true, levels: "60", diff: 3, for: "Raids and dungeons with Death Mark",
   summary: "31 points in Subtlety for Boot Knife, Death Mark, Preparation, Dirty Deeds and Hemorrhage, 12 in Assassination for Malice and Ruthlessness, 8 in Combat for Precision and Coup de Grace.",
   pros: ["Boot Knife and Death Mark", "Preparation for a second Vanish"], cons: ["Many buttons to track"],
   talents: {"Malice": 5, "Ruthlessness": 3, "Improved Slice and Dice": 3, "Blood Splatter": 1, "Coup de Grace": 3, "Efficient Strikes": 2, "Precision": 3, "Opportunity": 5, "Dirty Deeds": 2, "Camouflage": 3, "Improved Ambush": 3, "Initiative": 3, "Premeditation": 1, "Serrated Blades": 3, "Elusiveness": 2, "Ghostly Strike": 1, "Preparation": 1, "Hemorrhage": 1, "Boot Knife": 5, "Death Mark": 1},
   why: null}; b.why = pk(b.talents); A.builds.unshift(b); if (!A.sources.some(s => s[0] === GS[0])) A.sources = A.sources.concat([GS]);}
})();
