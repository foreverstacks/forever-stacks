// Discipline Priest: raid and dungeon healing. Verified 2026-12-21 against Forever client data and live tooltips (talents.json)
// and Method's Discipline guide (Dec 16, builds "Deep Disc Priest", "Disc/Holy Litany & Soul Warding" and "Dungeon & Farm Smite/Penance Hybrid",
// exact points and level order read from its talent calculator).
const pick = require("../why/priest.js");
const B0 = {"Penance": 1, "Renewed Hope": 5, "Power Infusion": 1, "Mental Strength": 5, "Soul Warding": 1, "Divine Aegis": 3, "Mental Agility": 3, "Meditation": 3, "Inner Focus": 1, "Improved Power Word: Shield": 3, "Twin Disciplines": 5, "Holy Binding": 1, "Improved Healing": 3, "Inspiration": 3, "Divine Fury": 5, "Improved Renew": 3, "Holy Specialization": 5}, B1 = {"Penance": 1, "Renewed Hope": 5, "Mental Strength": 5, "Soul Warding": 1, "Divine Aegis": 3, "Mental Agility": 2, "Meditation": 3, "Inner Focus": 1, "Improved Power Word: Shield": 3, "Twin Disciplines": 5, "Litany of Light": 2, "Holy Binding": 1, "Improved Healing": 3, "Inspiration": 3, "Holy Nova": 1, "Divine Fury": 5, "Improved Renew": 2, "Holy Specialization": 5}, B2 = {"Penance": 1, "Renewed Hope": 5, "Power Infusion": 1, "Mental Strength": 5, "Soul Warding": 1, "Divine Aegis": 3, "Mental Agility": 2, "Meditation": 3, "Inner Focus": 1, "Improved Power Word: Shield": 3, "Twin Disciplines": 5, "Holy Binding": 1, "Searing Light": 2, "Inspiration": 3, "Holy Nova": 1, "Divine Fury": 5, "Twilight Focus": 1, "Holy Precision": 3, "Holy Specialization": 5};
const mana = {id: "mana", t: "Mana and the 5-Second Rule", type: "list", items: [
 {a: "Meditation", t: "Keeps 50% of your Spirit regeneration while casting; after 5 sec without spending mana you get 100%."},
 {t: "Cancel-cast: start a Greater Heal on the tank and stop it if it isn't needed. A cancelled cast costs nothing."},
 {a: "Inner Focus", t: "A free spell doesn't break the 5-second rule. Pair it with Prayer of Healing."},
 {a: "Greater Heal", t: "Downranked Greater Heal (rank 1) is a cheap filler on the tank that keeps Renewed Hope and Divine Aegis going."}
]};
const cycle = {id: "cycle", t: "Weakened Soul Cycling", type: "text", items: [
 {t: "After [[Power Word: Shield]] the target has Weakened Soul for 15 sec. With Renewed Hope, every [[Penance]], [[Flash Heal]], [[Heal]] or [[Greater Heal]] on them has +10% critical chance and takes 5 sec off Weakened Soul, so you can shield them again sooner. [[Prayer of Healing]] and [[Renew]] don't. Every critical heal also adds a Divine Aegis shield."}
]};
const cds = {id: "cds", t: "Cooldowns", type: "cards", q: 1, items: [
 {t: "Power Infusion", a: ["Power Infusion"], x: "+20% spell damage and healing for 15 sec on your target and on you, 3 min cooldown. Give it to your best caster during burn phases or heavy raid damage, never to yourself."},
 {t: "Inner Focus", a: ["Inner Focus", "Prayer of Healing"], x: "A free Prayer of Healing with +25% critical chance right before a group takes heavy damage."},
 {t: "Fear Ward", a: ["Fear Ward"], x: "Before the pull on the main tank on fear fights."},
 {t: "Fade", a: ["Fade"], x: "If you pull threat."}
]};
const stats = {id: "stats", t: "Stats", type: "stats", items: [
 {t: "Healing power", x: "Your top stat."},
 {t: "Intellect, Spirit and mana every 5 sec", x: "About equal, for mana."},
 {t: "Spell critical chance", x: "Divine Aegis and Inspiration, then Stamina."}
]};
const src = [
 ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/priest", "2026-12-21"],
 ["Method: Discipline Priest talents", "https://www.method.gg/wow-forever/class-guides/discipline-priest/talents", "2026-12-16"],
 ["Method: Discipline Priest rotation", "https://www.method.gg/wow-forever/class-guides/discipline-priest/rotation-and-playstyle", "2026-12-16"]
];
module.exports = {
 cls: "priest", spec: "Discipline", slug: "discipline", tree: 0, role: "Healer",
 blurb: "A shield healer: Power Word: Shield with no cooldown through Soul Warding, Penance, Divine Aegis and Power Infusion.",
 difficulty: 3,
 strengths: ["Proactive shields with no cooldown", "Penance for big single-target burst healing", "Power Infusion for a raid caster"],
 weaknesses: ["Chain-shielding everyone drains mana on long fights", "Poor mobility", "Fragile cloth wearer"],
 activities: [{
  id: "raiding", name: "Raid Healing", format: "heal", verified: "2026-12-31", patch: "1.60.1", level: "60",
  title: "Discipline Priest Raid Healing Build and Guide",
  desc: "The Discipline Priest raid healing build for WoW Forever: Deep Disc talents explained, Power Word: Shield with Soul Warding, Penance, Weakened Soul cycling, Power Infusion and mana management.",
  intro: "Discipline heals before damage lands. Soul Warding removes the Power Word: Shield cooldown and most of its cost, Penance is your big heal on cooldown, and heals on shielded targets trigger Renewed Hope and Divine Aegis. Time Power Infusion with your best caster.",
  builds: [{
   id: "deep-disc", name: "Deep Disc Priest", def: true, levels: "60", diff: 3,
   summary: "31 points in Discipline for Soul Warding, Penance, Renewed Hope, Divine Aegis and Power Infusion, 20 in Holy for Divine Fury, Inspiration, Improved Healing and Holy Binding.",
   pros: ["Power Infusion", "Strongest shields and tank triage"],
   cons: ["Needs gear and mana to sustain long fights"],
   talents: B0,
   order: [["Twin Disciplines", 5], ["Mental Strength", 5], ["Inner Focus", 1], ["Improved Power Word: Shield", 3], ["Meditation", 3], ["Mental Agility", 3], ["Soul Warding", 1], ["Penance", 1], ["Renewed Hope", 5], ["Divine Aegis", 3], ["Power Infusion", 1], ["Holy Specialization", 5], ["Divine Fury", 5], ["Inspiration", 3], ["Improved Renew", 3], ["Improved Healing", 3], ["Holy Binding", 1]],
   why: pick(B0),
   note: "Swaps: Mental Agility into Silent Resolve if threat or silences are a problem; Improved Renew into Twilight Focus on heavy raid damage; 1 point of Improved Renew into Holy Nova for trash."
  }, {
   id: "litany", name: "Disc/Holy Litany & Soul Warding", levels: "60", diff: 3,
   summary: "29 in Discipline for Soul Warding, Penance, Renewed Hope and Divine Aegis, 22 in Holy for Litany of Light and Holy Nova. More mana, no Power Infusion.",
   pros: ["Best mana sustain", "Good for 10-player Barrow Deeps and low-gear progression"],
   cons: ["No Power Infusion"],
   talents: B1,
   order: [["Twin Disciplines", 5], ["Mental Strength", 5], ["Inner Focus", 1], ["Improved Power Word: Shield", 3], ["Meditation", 3], ["Mental Agility", 2], ["Soul Warding", 1], ["Penance", 1], ["Renewed Hope", 5], ["Divine Aegis", 3], ["Holy Specialization", 5], ["Divine Fury", 5], ["Inspiration", 3], ["Holy Nova", 1], ["Improved Renew", 2], ["Improved Healing", 3], ["Holy Binding", 1], ["Litany of Light", 2]],
   why: pick(B1)
  }],
  sections: [
   {id: "prepull", t: "Before the Pull", type: "steps", q: 1, items: [
    {t: "Buff Prayer of Fortitude, Prayer of Spirit and Prayer of Shadow Protection, and put Inner Fire on yourself."},
    {a: "Fear Ward", t: "On the main tank."},
    {a: "Power Infusion", t: "Agree on a target before the pull."},
    {a: "Renew", t: "Not before the pull: its ticks can pull threat off the tank."}
   ]},
   {id: "pull", t: "On the Pull", type: "steps", q: 1, items: [
    {a: "Power Word: Shield", t: "On the tank at the pull."},
    {a: "Penance", t: "Once they need healing. Then heal by situation, see below."}
   ]},
   {id: "heals", t: "What to Cast When", type: "cards", q: 1, items: [
    {t: "Someone is about to die", a: ["Power Word: Shield", "Penance", "Flash Heal"], x: "If the next hit would kill them, shield them. If they need health right now, Penance when it is ready, or Flash Heal."},
    {t: "The tank takes steady damage", a: ["Power Word: Shield", "Penance", "Greater Heal"], x: "Shield them and use Penance often. While they have Weakened Soul, use a lower rank of Greater Heal: Renewed Hope gives it 10% more critical chance."},
    {t: "A whole party is hurt", a: ["Prayer of Healing"], x: "With Inner Focus it costs no mana. Shield whoever is in the most danger."},
    {t: "Damage is coming", a: ["Power Word: Shield"], x: "Shield the people it will hit. Start a heal before it lands, and cancel it if nobody needs it."},
    {t: "Low on mana, or little damage", a: ["Greater Heal"], x: "Use lower ranks and take short breaks. Meditation keeps half your regeneration going while you cast."}
   ]},
   cycle, cds, mana, stats,
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Only shielding someone who is already low", x: "A shield stops the next hit, but it doesn't bring health back."},
    {t: "Shielding the whole raid all fight", x: "Even cheap shields add up. Shield before damage, not at random."},
    {t: "Power Infusion on yourself", x: "It always buffs you too. Give it to a caster to double the value."},
    {t: "Renew on the tank before the pull", x: "It can pull threat."},
    {t: "Never cancel-casting", x: "A cancelled Greater Heal costs nothing."}
   ]}
  ],
  links: [["bis/priest/discipline", "Discipline Priest BiS Gear"], ["ench/priest/discipline", "Discipline Priest Enchants"], ["cons/priest", "Priest Consumables"], ["raids/bd", "Barrow Deeps Raid Guide"], ["raids/hs", "Hyjal Summit Raid Guide"]],
  sources: src
 }, {
  id: "dungeons", name: "Dungeon Healing", format: "heal", verified: "2026-12-21", patch: "1.60.1", level: "60",
  title: "Discipline Priest Dungeon Healing Build and Guide",
  desc: "The Discipline Priest dungeon build for WoW Forever: the Smite/Penance hybrid and Litany builds explained, shields and Penance on the tank, Holy damage in quiet moments, and mana tips.",
  intro: "In dungeons most damage goes on the tank, so Power Word: Shield and Penance carry you. The hybrid build adds Holy hit and Searing Light so you can help kill things with Smite, Holy Fire and offensive Penance when the group is healthy.",
  builds: [{
   id: "smite-penance", name: "Dungeon & Farm Smite/Penance Hybrid", def: true, levels: "60", diff: 3,
   summary: "33 in Discipline including Holy Precision and Power Infusion, 18 in Holy with Searing Light. Keeps the full Discipline core and adds Holy damage.",
   pros: ["Real damage between pulls of healing", "Keeps Power Infusion"],
   cons: ["No Improved Healing, so tank heals cost more"],
   talents: B2,
   order: [["Twin Disciplines", 5], ["Mental Strength", 5], ["Inner Focus", 1], ["Improved Power Word: Shield", 3], ["Meditation", 3], ["Mental Agility", 2], ["Holy Precision", 3], ["Soul Warding", 1], ["Penance", 1], ["Renewed Hope", 5], ["Divine Aegis", 3], ["Power Infusion", 1], ["Holy Specialization", 5], ["Divine Fury", 5], ["Inspiration", 3], ["Holy Nova", 1], ["Twilight Focus", 1], ["Searing Light", 2], ["Holy Binding", 1]],
   why: pick(B2),
   note: "If your tank takes heavy damage, swap Searing Light and Holy Binding into 3/3 Improved Healing."
  }, {
   id: "litany", name: "Disc/Holy Litany & Soul Warding", levels: "60", diff: 3,
   summary: "29 in Discipline, 22 in Holy for Litany of Light and Holy Nova: the most mana for long dungeons.",
   pros: ["Best mana sustain", "Holy Nova for trash"],
   cons: ["No Power Infusion"],
   talents: B1,
   order: [["Twin Disciplines", 5], ["Mental Strength", 5], ["Inner Focus", 1], ["Improved Power Word: Shield", 3], ["Meditation", 3], ["Mental Agility", 2], ["Soul Warding", 1], ["Penance", 1], ["Renewed Hope", 5], ["Divine Aegis", 3], ["Holy Specialization", 5], ["Divine Fury", 5], ["Inspiration", 3], ["Holy Nova", 1], ["Improved Renew", 2], ["Improved Healing", 3], ["Holy Binding", 1], ["Litany of Light", 2]],
   why: pick(B1)
  }],
  sections: [
   {id: "prepull", t: "Before the Pull", type: "steps", q: 1, items: [
    {t: "Power Word: Fortitude, Divine Spirit and Shadow Protection on the group."},
    {a: "Fear Ward", t: "On the tank before packs that fear."},
    {t: "Let the tank gather the pack and build threat before you heal."}
   ]},
   {id: "heals", t: "Dungeon Healing Priority", type: "prio", q: 1, items: [
    {a: "Penance", w: "Ready", t: "Your strongest heal on the tank, or Holy damage on a priority target when nobody needs healing."},
    {a: "Power Word: Shield", w: "Tank or hurt DPS", t: "No cooldown and cheap."},
    {a: "Flash Heal", w: "Quick triage", t: "Holy Binding heals you too."},
    {a: "Greater Heal", w: "Heavy tank damage", t: "Downranked or max rank."},
    {a: "Dispel Magic", w: "Downtime", t: "Remove enemy buffs or harmful magic on the group."},
    {a: "Holy Fire", w: "Group healthy", t: "Hybrid build: weave Holy Fire, Smite and free Holy Nova procs."}
   ]},
   cycle, mana, stats
  ],
  links: [["bis/priest/discipline", "Discipline Priest BiS Gear"], ["ench/priest/discipline", "Discipline Priest Enchants"], ["cons/priest", "Priest Consumables"]],
  sources: src
 }]
};

/* more published builds (Dec 21): calculator strings from guides dated Dec 20-21, decoded and checked by mkrot; sources credited as a web search */
;(() => {const M = module.exports, W = {}; for (const a of M.activities) for (const b of a.builds) Object.assign(W, b.why);
 let P = null; try { P = require("../why/priest.js") } catch (_) {}
 const pk = (t, x) => {const p = P ? P(t) : {}; return Object.fromEntries(Object.keys(t).map(n => [n, (x && x[n]) || W[n] || p[n]]))};
 const GS = ["Google search: published WoW Forever priest builds", "https://www.google.com/search?q=wow+forever+priest+talent+builds", "2026-12-21"];
 {const A = M.activities.find(x => x.id === "dungeons"); const b = {id: "33-18-0", name: "33/18/0 Holy Nova Build", levels: "60", diff: 2, for: "Dungeons with Holy Nova for packs",
   summary: "33 points in Discipline for Renewed Hope, Divine Aegis, Power Infusion and Penance, 18 in Holy for Divine Fury and Holy Nova.",
   pros: ["Holy Nova for stacked packs", "Wand Specialization for farming"], cons: ["Less raid-style throughput"],
   talents: {"Wand Specialization": 2, "Twin Disciplines": 5, "Holy Precision": 1, "Mental Strength": 5, "Mental Agility": 2, "Inner Focus": 1, "Improved Power Word: Shield": 3, "Meditation": 3, "Soul Warding": 1, "Penance": 1, "Renewed Hope": 5, "Divine Aegis": 3, "Power Infusion": 1, "Improved Renew": 1, "Holy Specialization": 5, "Divine Fury": 5, "Holy Nova": 1, "Inspiration": 3, "Improved Healing": 3},
   why: null, note: "Healing with this build: Power Word: Shield before the pull, Renew, Penance on cooldown, Greater Heal, Holy Nova when the group is stacked."}; b.why = pk(b.talents); A.builds.push(b); if (!A.sources.some(s => s[0] === GS[0])) A.sources = A.sources.concat([GS]);}
})();
