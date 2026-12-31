// Restoration Druid: raid healing. Verified 2026-12-21 against Forever client data and live tooltips (talents.json) and
// Method's Restoration guide (Dec 13, "Suggested Resto" build, exact points and level order read from its talent calculator).
const pick = require("../why/druid.js");
const B0 = {"Improved Tranquility": 2, "Wild Growth": 1, "Living Spirit": 3, "Swiftmend": 1, "Improved Regrowth": 5, "Improved Rejuvenation": 3, "Gift of Nature": 5, "Bloom": 1, "Reflection": 3, "Nature's Swiftness": 1, "Naturalist": 5, "Genesis": 5, "Moonglow": 3, "Nature's Majesty": 2, "Nature's Splendor": 1, "Nature's Focus": 5, "Heart of the Wild": 5};
module.exports = {
 cls: "druid", spec: "Restoration", slug: "restoration", tree: 2, role: "Healer",
 blurb: "A heal-over-time healer: Rejuvenation and Regrowth on everyone who needs it, Bloom when they expire, Swiftmend for emergencies, and Wild Growth and Tranquility for groups.",
 difficulty: 2,
 strengths: ["Strong heals over time on the move", "Rebirth and Innervate", "Tranquility every 2 min"],
 weaknesses: ["Healing Touch is weak and expensive", "Mana needs care"],
 activities: [{
  id: "raiding", name: "Raid Healing", format: "heal", verified: "2026-12-31", patch: "1.60.1", level: "60",
  title: "Restoration Druid Raid Healing Build and Guide",
  desc: "The Restoration Druid raid and dungeon healing build for WoW Forever: the Suggested Resto build explained, Rejuvenation, Regrowth, Bloom, Swiftmend, Wild Growth, Tranquility, Omen of Clarity and downranking.",
  intro: "There is no fixed rotation: blanket Rejuvenation before damage lands, Regrowth for quick spot heals, Swiftmend in emergencies, and Wild Growth or Tranquility for group damage. Spend Omen of Clarity procs on your expensive spells.",
  builds: [{
   id: "suggested", name: "Suggested Resto", def: true, levels: "60", diff: 2,
   summary: "40 Restoration for Bloom, Swiftmend, Improved Regrowth, Living Spirit and Wild Growth, 11 Balance for Genesis, Nature's Majesty, Nature's Splendor and Moonglow.",
   pros: ["For raids and dungeons", "Good mana with Reflection"],
   cons: ["Few flexible points"],
   talents: B0,
   order: [["Genesis", 5], ["Nature's Majesty", 2], ["Moonglow", 3], ["Nature's Splendor", 1], ["Nature's Focus", 5], ["Heart of the Wild", 5], ["Naturalist", 5], ["Reflection", 3], ["Gift of Nature", 5], ["Bloom", 1], ["Improved Rejuvenation", 3], ["Swiftmend", 1], ["Living Spirit", 3], ["Nature's Swiftness", 1], ["Improved Tranquility", 2], ["Improved Regrowth", 5], ["Wild Growth", 1]],
   why: pick(B0),
   note: "You can move the 2 Improved Tranquility points into Improved Wrath, so Rank 1 Wrath is cheaper when fishing for Omen of Clarity."
  }],
  sections: [
   {id: "prepull", t: "Before the Pull", type: "steps", q: 1, items: [
    {a: "Mark of the Wild", t: "On the raid."},
    {a: ["Rejuvenation", "Regrowth"], t: "On the tank as the boss engages."}
   ]},
   {id: "situations", tab: "Healing", t: "What to Cast When", type: "cards", q: 1, items: [
    {t: "Someone is about to die", a: ["Swiftmend", "Nature's Swiftness", "Healing Touch", "Regrowth"], x: "With your Rejuvenation or Regrowth on them: Swiftmend. Without one: Nature's Swiftness, then a full-rank Healing Touch. Neither is ready: Regrowth."},
    {t: "The tank takes steady damage", a: ["Regrowth", "Rejuvenation"], x: "Keep both on them. Let Rejuvenation run out so it blooms, then cast it again right away."},
    {t: "Three or more are hurt in one party", a: ["Wild Growth"], x: "It has a 2.5 sec cast with Naturalist, so stand still. Regrowth for single players who need a quick heal."},
    {t: "Damage is coming", a: ["Rejuvenation"], x: "On the people it will hit. It is instant, so it also works while you move."},
    {t: "Low on mana", a: ["Rejuvenation", "Wrath"], x: "Rank 1 Rejuvenation is cheap and still gives the full Bloom, because Bloom depends on your Spirit. Use full rank for heavy damage. Rank 1 Wrath in quiet moments can trigger Clearcasting and does not use it up."}
   ]},
   {id: "spells", t: "Healing Spells", type: "list", q: 1, items: [
    {a: "Rejuvenation", t: "Blanket the raid before damage. Max rank on tanks under heavy damage, Rank 8 as the efficient choice, Rank 1 when low on mana (Bloom still heals at the end)."},
    {a: "Regrowth", t: "Full rank is expensive. Keep it for the tank, or for when Clearcasting makes it free."},
    {a: "Swiftmend", t: "An instant emergency heal on a target with your Rejuvenation or Regrowth."},
    {a: "Wild Growth", t: "Group heal over time. Best with Omen of Clarity because it is expensive."},
    {a: "Tranquility", t: "Heals your party for 10 sec, if you can stand still. With Improved Tranquility it makes no threat and is back every 2 min."},
    {a: "Healing Touch", t: "A big heal, but too slow and expensive to spam. Save it for emergencies, when Nature's Swiftness makes it instant."}
   ]},
   {id: "cds", t: "Cooldowns", type: "cards", q: 1, items: [
    {t: "Nature's Swiftness", a: ["Nature's Swiftness", "Healing Touch"], x: "An instant Healing Touch for an emergency, or an instant Wild Growth."},
    {t: "Innervate", a: ["Innervate"], x: "On yourself when you are low, unless it is assigned to someone else."}
   ]},
   {id: "mana", t: "Mana", type: "list", items: [
    {a: "Omen of Clarity", t: "Spend procs on max-rank Regrowth, Wild Growth and Tranquility."},
    {a: "Wrath", t: "Rank 1 during downtime to fish for Omen of Clarity. Melee swings can proc it too."},
    {t: "Avoid overhealing and downrank where it fits."}
   ]},
   {id: "utility", t: "Utility", type: "list", items: [
    {a: "Rebirth", t: "Combat resurrection; save it for when it saves the fight."},
    {a: "Abolish Poison", t: "Removes poisons over 8 sec."},
    {a: "Remove Curse", t: "Removes a curse."},
    {a: "Barkskin", t: "Less physical damage and no spell pushback."}
   ]},
   {id: "stats", t: "Stats", type: "stats", items: [
    {t: "Healing power", x: "Your top stat."},
    {t: "Intellect, Spirit", x: "Then mana every 5 sec, critical chance (heals over time can crit now) and haste. Living Spirit and Bloom make Spirit better."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Leaving the tank without a heal over time", x: "You can't use Swiftmend without one."},
    {t: "Spamming Healing Touch", x: "It is expensive for its healing. Lean on your heals over time."},
    {t: "Wasting Omen of Clarity on cheap spells", x: "Use it on Regrowth, Wild Growth or Tranquility."},
    {t: "Holding Tranquility", x: "It comes back every 2 min with the talent."}
   ]}
  ],
  links: [["bis/druid/restoration", "Restoration Druid BiS Gear"], ["ench/druid/restoration", "Restoration Druid Enchants"], ["cons/druid", "Druid Consumables"], ["raids/bd", "Barrow Deeps Raid Guide"], ["raids/hs", "Hyjal Summit Raid Guide"]],
  sources: [
   ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/druid", "2026-12-21"],
   ["Method: Restoration Druid talents", "https://www.method.gg/wow-forever/class-guides/restoration-druid/talents", "2026-12-13"],
   ["Method: Restoration Druid rotation", "https://www.method.gg/wow-forever/class-guides/restoration-druid/rotation-and-playstyle", "2026-12-13"]
  ]
 }]
};

/* more published builds (Dec 21): calculator strings from guides dated Dec 20-21, decoded and checked by mkrot; sources credited as a web search */
;(() => {const M = module.exports, W = {}; for (const a of M.activities) for (const b of a.builds) Object.assign(W, b.why);
 let P = null; try { P = require("../why/druid.js") } catch (_) {}
 const pk = (t, x) => {const p = P ? P(t) : {}; return Object.fromEntries(Object.keys(t).map(n => [n, (x && x[n]) || W[n] || p[n]]))};
 const GS = ["Google search: published WoW Forever druid builds", "https://www.google.com/search?q=wow+forever+druid+talent+builds", "2026-12-21"];
 {const A = M.activities.find(x => x.id === "raiding"); const b = {id: "18-0-33", name: "18/0/33 Raid Build", levels: "60", diff: 2, for: "Raids and dungeons",
   summary: "33 points in Restoration for Swiftmend, Nature's Swiftness, Living Spirit and Wild Growth, 18 in Balance for Starlight Wrath, Genesis and Insect Swarm.",
   pros: ["Wild Growth and Swiftmend", "Balance points help when you deal damage"], cons: ["No Nature's Focus or Improved Tranquility"],
   talents: {"Starlight Wrath": 5, "Genesis": 5, "Moonglow": 2, "Nature's Majesty": 2, "Nature's Reach": 2, "Nature's Splendor": 1, "Insect Swarm": 1, "Heart of the Wild": 5, "Naturalist": 5, "Reflection": 3, "Gift of Nature": 5, "Bloom": 1, "Improved Rejuvenation": 3, "Swiftmend": 1, "Nature's Swiftness": 1, "Living Spirit": 3, "Improved Regrowth": 5, "Wild Growth": 1},
   why: null, note: "Healing with this build: Rejuvenation on the tank, Regrowth, Swiftmend in emergencies, a low-rank Healing Touch; spread Rejuvenation, Wild Growth when 3 or more are hurt, Nature's Swiftness and Healing Touch when someone would die."}; b.why = pk(b.talents); A.builds.push(b); if (!A.sources.some(s => s[0] === GS[0])) A.sources = A.sources.concat([GS]);}
 {const A = M.activities.find(x => x.id === "raiding"); const b = {id: "21-0-30", name: "Nature's Grace and Regrowth Build", levels: "60", diff: 2, for: "Regrowth healing with Nature's Grace",
   summary: "30 points in Restoration with full Improved Regrowth, 21 in Balance for Nature's Grace, Improved Entangling Roots and Insect Swarm.",
   pros: ["Nature's Grace speeds up the next cast after a crit", "Strong Regrowth"], cons: ["No Wild Growth"],
   talents: {"Starlight Wrath": 5, "Genesis": 5, "Moonglow": 3, "Nature's Majesty": 2, "Improved Entangling Roots": 3, "Nature's Splendor": 1, "Insect Swarm": 1, "Nature's Grace": 1, "Heart of the Wild": 5, "Naturalist": 5, "Reflection": 3, "Gift of Nature": 5, "Bloom": 1, "Improved Rejuvenation": 3, "Swiftmend": 1, "Nature's Swiftness": 1, "Living Spirit": 1, "Improved Regrowth": 5},
   why: null, note: "Healing with this build leans on Regrowth: a crit triggers Nature's Grace for a faster next cast."}; b.why = pk(b.talents); A.builds.push(b); if (!A.sources.some(s => s[0] === GS[0])) A.sources = A.sources.concat([GS]);}
 {const A = M.activities.find(x => x.id === "raiding"); const b = {id: "30-0-21", name: "30/0/21 Restokin Build", levels: "60", diff: 2, for: "Healing and damage in easier content",
   summary: "30 points in Balance for Vengeance, Eclipse and Nature's Grace, 21 in Restoration for Gift of Nature, Swiftmend and Nature's Swiftness.",
   pros: ["Can deal real damage between heals"], cons: ["Much less healing than a full Restoration build"],
   talents: {"Starlight Wrath": 5, "Genesis": 5, "Moonglow": 3, "Moon and Stars": 2, "Nature's Majesty": 2, "Nature's Reach": 2, "Nature's Splendor": 1, "Insect Swarm": 1, "Vengeance": 5, "Nature's Grace": 1, "Eclipse": 3, "Heart of the Wild": 5, "Naturalist": 5, "Reflection": 3, "Gift of Nature": 5, "Bloom": 1, "Swiftmend": 1, "Nature's Swiftness": 1},
   why: null, note: "A hybrid for content where you also deal damage between heals."}; b.why = pk(b.talents); A.builds.push(b); if (!A.sources.some(s => s[0] === GS[0])) A.sources = A.sources.concat([GS]);}
 {const A = M.activities.find(x => x.id === "raiding"); const b = {id: "0-32-19", name: "0/32/19 Restocat Build", levels: "60", diff: 2, for: "Easy dungeons only",
   summary: "32 points in Feral for Cat Form damage, 19 in Restoration for Heart of the Wild, Naturalist, Improved Rejuvenation and Swiftmend.",
   pros: ["Cat damage when nobody needs healing"], cons: ["Only for easy dungeons", "Weak healing"],
   talents: {"Ferocity": 5, "Furor": 5, "Shredding Attacks": 3, "Savage Fury": 2, "Sharpened Claws": 2, "Predatory Strikes": 3, "Predatory Discipline": 1, "Blood Frenzy": 2, "Leader of the Pack": 1, "Natural Instinct": 2, "Rend and Tear": 5, "Shifting Power": 1, "Heart of the Wild": 5, "Naturalist": 5, "Reflection": 3, "Gift of Nature": 1, "Bloom": 1, "Improved Rejuvenation": 3, "Swiftmend": 1},
   why: null, note: "The guide that publishes it says it is for easy dungeons only."}; b.why = pk(b.talents); A.builds.push(b); if (!A.sources.some(s => s[0] === GS[0])) A.sources = A.sources.concat([GS]);}
})();
