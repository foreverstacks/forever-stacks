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
  id: "raiding", name: "Raid DPS", format: "dps", verified: "2026-12-31", patch: "1.60.1", level: "60",
  title: "Subtlety Rogue Raid DPS Build and Rotation",
  desc: "The Subtlety Rogue raid build and rotation for WoW Forever: the 12/8/31 Death Mark build, the opener, Garrote uptime with Ghostly Strike and Vanish, Rupture, Death Mark, Boot Knife and Hemorrhage.",
  intro: "Subtlety keeps bleeds on the target: Garrote (refreshed with Ghostly Strike), Rupture and Hemorrhage's debuff. Death Mark, the 31-point Subtlety talent, goes out at 5 combo points while Garrote and Rupture are both running.",
  builds: [],
  sections: [
   {id: "opener", t: "Opener", type: "steps", q: 1, items: [
    {t: "Use a dagger in your main hand. Put Instant Poison on it and Deadly Poison on your off hand."},
    {a: "Premeditation", t: "From Stealth: 2 combo points."},
    {a: "Garrote", t: "2 more, so you are at 4."},
    {a: "Hemorrhage", t: "One more point makes 5."},
    {a: "Rupture", t: "At 5 points."},
    {a: "Shank", t: "Adds 2 points. Build back to 5."},
    {a: "Death Mark", t: "At 5 points, with both bleeds running. Then follow the priority."},
    {t: "No Stealth? Use [[Premeditation]], then [[Ghostly Strike]] and Garrote. That is 5 points, so use Rupture."}
   ]},
   {id: "st", t: "Single-Target Priority", type: "prio", q: 1, items: [
    {a: ["Ghostly Strike", "Garrote"], w: "Garrote ending", t: "Ghostly Strike first, which lets you use Garrote without Stealth. Together they add 3 points, so start with 2 or fewer. If Garrote is about to end, refresh it anyway: that matters more than one wasted point."},
    {a: "Rupture", w: "5 combo points", t: "When it is missing or about to run out. If it still has time left, don't overwrite it."},
    {a: "Death Mark", w: "5 combo points", t: "While Garrote and Rupture are both running. It stores part of your physical damage, up to a limit, and deals it 6 sec later. Garrote and Rupture count double, poisons don't count."},
    {a: "Hemorrhage", w: "Its effect is missing", t: "Your bleeds hit 40% harder for 15 sec. It is also your builder. At 5 points, save them for Rupture or Death Mark."},
    {a: "Shank", w: "3 combo points or fewer", t: "Boot Knife adds 2 combo points and makes your next finisher cost 10 less Energy."},
    {a: "Premeditation", w: "3 combo points or fewer", t: "When it is ready."}
   ]},
   {id: "snd", t: "Slice and Dice Is Optional", type: "text", for: ["12-8-31"], items: [
    {t: "[[Slice and Dice]] is not part of the list. One combo point is fine, but only when Death Mark and both bleeds are covered."}
   ]},
   {id: "cds", t: "Cooldowns", type: "cards", q: 1, items: [
    {t: "Ghostly Strike", a: ["Ghostly Strike"], x: "20 sec cooldown. Lets your next Garrote be used without Stealth, so it is how you keep Garrote up."},
    {t: "Vanish", a: ["Vanish"], x: "Also lets you use Garrote again. On a risky boss, keep it for danger. Elusiveness makes its cooldown 90 sec shorter."},
    {t: "Preparation", a: ["Preparation"], x: "Resets your other Rogue cooldowns. On a safe fight, use it after Vanish and Premeditation. On a risky one, save it."},
    {t: "Premeditation", a: ["Premeditation"], x: "2 combo points. Use it before the pull, then whenever it is ready and you have 3 points or fewer."}
   ]},
   {id: "poisons", t: "Poisons", type: "text", items: [
    {t: "Put Instant Poison on your main hand and Deadly Poison on your off hand before every fight. If Deadly Poison keeps falling off, swap the two."}
   ]}, C.expose, C.stealth, C.utility, C.stats,
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Letting Garrote fall off", x: "Ghostly Strike on cooldown, then Garrote."},
    {t: "Going over 5 combo points", x: "Garrote adds 2 and Boot Knife adds 2. Spend first."},
    {t: "Shank at 4 or 5 combo points", x: "It adds 2 points. At 4 points one is wasted, at 5 both are."},
    {t: "Hemorrhage debuff dropping", x: "It raises your Rupture and Garrote damage by 40%."}
   ]}
  ],
  links: [["bis/rogue/subtlety", "Subtlety Rogue BiS Gear"], ["ench/rogue/subtlety", "Subtlety Rogue Enchants"], ["cons/rogue", "Rogue Consumables"], ["raids/bd", "Barrow Deeps Raid Guide"], ["raids/hs", "Hyjal Summit Raid Guide"]],
  sources: [
   ["Wowhead: Subtlety Rogue rotation", "https://www.wowhead.com/forever/guide/classes/rogue/subtlety/rotation-cooldowns-pve-dps", "2026-12-27"], ["wowforever.be: Hemorrhage and Seal Fate talent list", "https://wowforever.be/talents/rogue/?t=0053031121135102-02-0052030313210001", "2026-12-28"],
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
   why: null}; b.why = pk(b.talents); A.builds.unshift(b);
  const h = {id: "hemorrhage-seal-fate", name: "Hemorrhage and Seal Fate Build", levels: "60", diff: 2, for: "Raids, without Death Mark",
   summary: "28 points in Assassination for Seal Fate, Relentless Strikes and Cold Blood, 2 in Combat for Efficient Strikes, 21 in Subtlety for Hemorrhage and Ghostly Strike.",
   pros: ["Critical hits can add combo points", "Fewer buttons than the Death Mark build"], cons: ["No Death Mark, Boot Knife or Preparation"],
   talents: {"Malice": 5, "Ruthlessness": 3, "Improved Slice and Dice": 3, "Vigor": 1, "Blood Splatter": 1, "Lethality": 2, "Vile Poisons": 1, "Cold Blood": 1, "Improved Poisons": 3, "Relentless Strikes": 5, "Venom": 1, "Seal Fate": 2, "Efficient Strikes": 2, "Opportunity": 5, "Dirty Deeds": 2, "Improved Ambush": 3, "Initiative": 3, "Premeditation": 1, "Serrated Blades": 3, "Elusiveness": 2, "Ghostly Strike": 1, "Hemorrhage": 1},
   why: null, note: "Point list published December 28. The order follows Wowhead (December 27). The priority list above is for the Death Mark build, so don't mix the two.", secs: [{id: "opener", tab: "Opener", t: "Opener", type: "steps", q: 1, items: [
    {t: "Apply Instant Poison and Deadly Poison before the pull."},
    {a: ["Premeditation", "Slice and Dice"], t: "In Stealth, before the pull."},
    {a: ["Vanish", "Garrote"], t: "Vanish, then open with Garrote from behind the boss."},
    {a: "Hemorrhage", t: "Then Shank and Rupture, and follow the priority."}
   ]}, {id: "st", tab: "Single Target", t: "Single-Target Priority", type: "prio", q: 1, items: [
    {a: ["Ghostly Strike", "Garrote"], w: "Garrote ran out", t: "Ghostly Strike first, so you can use Garrote without Stealth. Start low on points."},
    {a: "Slice and Dice", w: "Not active", t: "Unlike the Death Mark build, this one needs it."},
    {a: "Rupture", w: "Ran out"},
    {a: "Shank", w: "Ready", t: "Unless you are nearly full on Energy."},
    {a: "Eviscerate", w: "4 to 5 combo points", t: "When Slice and Dice and Rupture both have time left."},
    {a: "Hemorrhage", w: "Builder", t: "At 5 points, spend first. At 4, a critical hit can waste the extra point."}
   ]}, {id: "cds", tab: "Cooldowns", t: "Cooldowns", type: "cards", q: 1, items: [
    {t: "Cold Blood", a: ["Cold Blood"], x: "Makes your next attack a sure critical hit. Save it for a 5-point Eviscerate."},
    {t: "Premeditation", a: ["Premeditation"], x: "Adds 2 combo points. Use it when you have 3 or fewer."},
    {t: "Vanish", a: ["Vanish"], x: "Back into Stealth for another Garrote. On a risky boss, keep it for danger."}
   ]}, {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Using the Death Mark list", x: "That list is built around Death Mark, and this build does not have it."},
    {t: "Letting Slice and Dice run out", x: "This build needs it up."},
    {t: "Hemorrhage at 5 combo points", x: "Spend first."}
   ]}]};
  h.why = pk(h.talents, {"Seal Fate": ["core", "2 of 3 points: critical hits from combo point builders have a 66% chance to add an extra combo point."]}); A.builds.push(h); if (!A.sources.some(s => s[0] === GS[0])) A.sources = A.sources.concat([GS]);}
})();
