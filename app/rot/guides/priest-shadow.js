// Shadow Priest: raid DPS. Verified 2026-12-21 against Forever client data and live tooltips (talents.json)
// and Method's Shadow guide (Dec 4, "General" build, exact points and level order read from its talent calculator).
const pick = require("../why/priest.js");
const B0 = {"Shadowform": 1, "Darkness": 5, "Devouring Contagion": 2, "Vampiric Embrace": 1, "Shadow Weaving": 3, "Dark Inspiration": 5, "Improved Mind Flay": 2, "Mind Flay": 1, "Shadow Reach": 1, "Improved Shadow Word: Pain": 2, "Improved Mind Blast": 4, "Mental Strength": 5, "Meditation": 3, "Inner Focus": 1, "Silent Resolve": 3, "Twin Disciplines": 5, "Shadow Focus": 5, "Early Demise": 2};
module.exports = {
 cls: "priest", spec: "Shadow", slug: "shadow", tree: 2, role: "Ranged DPS",
 blurb: "A damage-over-time caster in Shadowform: Shadow Word: Pain and Devouring Plague up, Mind Blast and Shadow Word: Death on cooldown, Mind Flay in between.",
 difficulty: 2,
 strengths: ["Fortitude, Divine Spirit, Shadow Protection and Fear Ward for the raid", "Dark Inspiration Spirit for your party", "Cleave by keeping damage over time on several targets"],
 weaknesses: ["Loses damage when moving", "Damage depends on tuning"],
 activities: [{
  id: "raiding", name: "Raid DPS", format: "dps", verified: "2026-12-31", patch: "1.60.1", level: "60",
  title: "Shadow Priest Raid DPS Build and Rotation",
  desc: "The Shadow Priest raid build and rotation for WoW Forever: talents explained, Shadowform, Shadow Word: Pain, Devouring Plague, Mind Blast, Shadow Word: Death and Mind Flay priority, cleave and raid buffs.",
  intro: "Shadow keeps two damage-over-time spells up, Shadow Word: Pain and Devouring Plague, and fills with Mind Blast and Shadow Word: Death on cooldown and Mind Flay. Shadowform halves the mana cost of all Shadow spells.",
  builds: [{
   id: "general", name: "General", def: true, levels: "60", diff: 2,
   summary: "34 points in Shadow for Shadow Weaving, Dark Inspiration, Devouring Contagion, Darkness and Shadowform, 17 in Discipline for Twin Disciplines, Mental Strength, Inner Focus and Meditation.",
   pros: ["Every core Shadow talent", "Meditation and Shadowform for mana"],
   cons: ["Few points for utility"],
   talents: B0,
   order: [["Shadow Focus", 5], ["Improved Shadow Word: Pain", 2], ["Shadow Reach", 1], ["Improved Mind Blast", 4], ["Mind Flay", 1], ["Improved Mind Flay", 2], ["Shadow Weaving", 3], ["Vampiric Embrace", 1], ["Dark Inspiration", 5], ["Devouring Contagion", 2], ["Darkness", 5], ["Shadowform", 1], ["Early Demise", 2], ["Twin Disciplines", 5], ["Mental Strength", 5], ["Inner Focus", 1], ["Meditation", 3], ["Silent Resolve", 3]],
   why: pick(B0),
   note: "Without threat or mana problems, Silent Resolve or Meditation points can go to Twilight Focus (pushback), a second point of Shadow Reach, Silence, or Improved Power Word: Shield."
  }],
  sections: [
   {id: "prepull", t: "Before the Pull", type: "steps", q: 1, items: [
    {t: "Power Word: Fortitude on everyone and Divine Spirit on everyone with mana."},
    {a: "Inner Fire", t: "Keep it up."},
    {a: "Shadowform", t: "Stay in it all fight: 10% more Shadow damage and Shadow spells cost half the mana. You can still cast Power Word: Shield in it."}
   ]},
   {id: "opener", t: "Boss Opener", type: "steps", q: 1, items: [
    {a: "Mind Blast", t: "Cast it so it lands as the tank pulls, once your tank is ready."},
    {a: "Shadow Word: Pain", t: "If the target will live long enough."},
    {a: "Devouring Plague", t: "Right after."},
    {a: "Shadow Word: Death", t: "If you are healthy. Then follow the priority."}
   ]},
   {id: "st", t: "Single-Target Priority", type: "prio", q: 1, items: [
    {a: "Shadow Word: Pain", w: "Runs out", t: "If the target will live long enough. If you recast it early, you lose the ticks that were left."},
    {a: "Devouring Plague", w: "Ready", t: "If the target will live for most of its 24 sec. It also heals you."},
    {a: "Mind Blast", w: "Ready", t: "On cooldown."},
    {a: "Shadow Word: Death", w: "Ready, and you are healthy", t: "If the target survives, it hits you back for 30% of your maximum health."},
    {a: "Vampiric Embrace", w: "Your party needs healing", t: "Heals your party for 10% of your Shadow damage, for 30 sec."},
    {a: "Mind Flay", w: "Filler", t: "Each tick hits harder than the last one, so let it finish unless you have to move or save yourself."}
   ]},
   {id: "death", t: "Shadow Word: Death Backlash", type: "text", items: [
    {t: "If [[Shadow Word: Death]] doesn't kill the target, you take damage equal to 30% of your maximum health. Watch your health and the raid damage before pressing it. At 20% health or less on the target it has 30% more critical chance, so keep it for the finishing hit if the damage to you is risky."}
   ]},
   {id: "cds", t: "Cooldowns", type: "cards", q: 1, items: [
    {t: "Inner Focus", a: ["Inner Focus", "Mind Blast"], x: "Makes your next spell free with 25% more critical chance. Use it with Mind Blast."}
   ]},
   {id: "cleave", t: "Cleave", type: "prio", q: 1, items: [
    {a: "Shadow Word: Pain", w: "Each target that will live", t: "Main target first, then the others. Skip targets that die before the damage pays off."},
    {a: "Devouring Plague", w: "Soonest-dying target", t: "With Devouring Contagion it jumps to 2 nearby enemies when that target dies."},
    {a: "Mind Blast", w: "Ready", t: "Then Shadow Word: Death and Mind Flay."}
   ]},
   {id: "ve", t: "Vampiric Embrace", type: "list", items: [
    {a: "Vampiric Embrace", t: "Use it when your party needs healing. When there is a choice, cast it after your damage over time is up."}
   ]},
   {id: "buffs", t: "Raid Buffs", type: "list", items: [
    {a: "Fear Ward", t: "On main tanks, or on a shaman so they can place Tremor Totem, on fear fights."},
    {t: "Shadow Protection for anyone taking Shadow damage."}
   ]},
   {id: "stats", t: "Stats", type: "stats", items: [
    {t: "12% hit from gear", x: "Shadow Focus gives the other 5%."},
    {t: "Spell damage", x: "Then critical chance, Intellect and Spirit."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Clipping Mind Flay", x: "The last ticks hit hardest. Let it finish unless you have to move or save yourself."},
    {t: "Shadow Word: Death at low health", x: "The backlash is 30% of your maximum health."},
    {t: "Damage over time on dying targets", x: "Use Mind Blast, Death and Flay instead."},
    {t: "Leaving Shadowform", x: "You lose 50% cheaper Shadow spells and the damage bonus."}
   ]}
  ],
  links: [["bis/priest/shadow", "Shadow Priest BiS Gear"], ["ench/priest/shadow", "Shadow Priest Enchants"], ["cons/priest", "Priest Consumables"], ["raids/bd", "Barrow Deeps Raid Guide"], ["raids/hs", "Hyjal Summit Raid Guide"]],
  sources: [
   ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/priest", "2026-12-21"],
   ["Method: Shadow Priest talents", "https://www.method.gg/wow-forever/class-guides/shadow-priest/talents", "2026-12-04"],
   ["Method: Shadow Priest rotation", "https://www.method.gg/wow-forever/class-guides/shadow-priest/rotation-and-playstyle", "2026-12-04"]
  ]
 }]
};
/* leveling (Method Priest leveling guide, Nov 14: exact points + level order from its talent calculators) */
;(() => {const M = module.exports;
 const T1 = {"Spirit Tap":5,"Improved Shadow Word: Pain":2,"Improved Mind Blast":4,"Mind Flay":1,"Improved Mind Flay":2,"Shadow Focus":5,"Shadow Weaving":3,"Vampiric Embrace":1,"Dark Inspiration":5,"Devouring Contagion":2,"Silence":1,"Darkness":5,"Shadowform":1,"Twin Disciplines":5,"Martyrdom":2,"Mental Strength":3,"Meditation":3,"Inner Focus":1};
 const T2 = {"Wand Specialization":2,"Spirit Tap":5,"Improved Shadow Word: Pain":2,"Twin Disciplines":5,"Martyrdom":2,"Mental Strength":1,"Inner Focus":1,"Meditation":3,"Mental Agility":2,"Improved Inner Fire":3,"Improved Power Word: Shield":3,"Penance":1};
 M.activities.push({
  id: "leveling", name: "Leveling", format: "level", verified: "2026-12-21", patch: "1.60.1", level: "10-60",
  title: "Shadow Priest Leveling Build and Talent Order",
  desc: "The Priest leveling builds for WoW Forever: a Discipline wand build to level 39, Shadow from level 40 with Shadowform and Mind Flay, every talent point in order and what to press at each level.",
  intro: "Priests level on a wand and Shadow Word: Pain until Shadowform at 40. Method's guide levels Discipline to 39 for mana and toughness, then respecs to Shadow at 40. The Shadow build below also works from level 10 if you never want to respec. Damage over time spells tag a mob instantly in Forever.",
  builds: [{
   id: "shadow", name: "Shadow Leveling Build", def: true, levels: "10-60", diff: 1, for: "Leveling, Shadowform from level 40",
   summary: "37 points in Shadow for Spirit Tap, Mind Flay, Vampiric Embrace and Shadowform at 40, then 14 in Discipline for Twin Disciplines, Meditation and Inner Focus.",
   pros: ["Shadowform at level 40", "Spirit Tap means little drinking", "Can still heal dungeons"],
   cons: ["No AoE", "Slow before your first wand"],
   talents: T1,
   order: [["Spirit Tap",5],["Improved Shadow Word: Pain",2],["Improved Mind Blast",3],["Mind Flay",1],["Improved Mind Flay",2],["Improved Mind Blast",1],["Shadow Focus",1],["Shadow Weaving",3],["Vampiric Embrace",1],["Dark Inspiration",1],["Devouring Contagion",2],["Silence",1],["Dark Inspiration",2],["Darkness",5],["Shadowform",1],["Twin Disciplines",5],["Martyrdom",2],["Mental Strength",3],["Meditation",3],["Inner Focus",1],["Dark Inspiration",2],["Shadow Focus",4]],
   milestones: {"40": "Shadowform, and Shadow Word: Death from the trainer."},
   why: pick(T1),
   note: "Method's 40-60 build. Its own path levels the Discipline build below to 39, then respecs to this at 40 (the first 31 points here are its level 40 respec)."
  }, {
   id: "discipline", name: "Discipline Leveling Build (10-39)", levels: "10-39", diff: 1, for: "Wand leveling to 39, then respec",
   summary: "23 points in Discipline for Twin Disciplines, Meditation, Penance and a stronger Power Word: Shield, 7 in Shadow for Spirit Tap and Improved Shadow Word: Pain. Respec to Shadow at 40.",
   pros: ["Very mana efficient", "Very tanky with Shield and Inner Fire", "Penance for damage and healing"],
   cons: ["Damage falls off in the mid to late 30s", "Needs a respec at 40"],
   talents: T2,
   order: [["Wand Specialization",2],["Spirit Tap",5],["Improved Shadow Word: Pain",2],["Twin Disciplines",5],["Martyrdom",2],["Mental Strength",1],["Inner Focus",1],["Meditation",3],["Mental Agility",2],["Improved Inner Fire",3],["Improved Power Word: Shield",1],["Penance",1],["Improved Power Word: Shield",2]],
   why: pick(T2),
   note: "Method's level 1-39 build (30 points). At 40, respec into the Shadow build."
  }],
  sections: [
   {id: "phases", t: "What to Press at Your Level", type: "phases", q: 1, items: [
    {from: 1, to: 3, t: "Smite", items: [
     {a: "Smite", t: "Until the mob is low or you run out of mana, then melee to finish it."}
    ]},
    {from: 4, to: 9, t: "Shadow Word: Pain", items: [
     {a: "Power Word: Shield", lv: 6, t: "Before the pull when mana allows: no pushback on your casts."},
     {a: "Smite", t: "Pre-cast it."},
     {a: "Shadow Word: Pain", lv: 4, t: "Then melee to save mana. Open with it if you compete for the tag: it tags instantly."}
    ]},
    {from: 10, to: 39, t: "Mind Blast and the wand", items: [
     {a: "Power Word: Shield", t: "Pre-cast."},
     {a: "Mind Blast", lv: 10, t: "Pre-cast, and again whenever it is ready."},
     {a: "Shadow Word: Pain", t: "Refresh it on tanky mobs."},
     {t: "Wand the rest: craft or buy a Lesser Magic Wand as soon as you can, and keep upgrading it."}
    ]},
    {from: 40, to: 60, t: "Shadowform", items: [
     {a: "Shadowform", lv: 40, t: "Stay in it."},
     {a: "Power Word: Shield", t: "Pre-cast."},
     {a: "Mind Blast", t: "Pre-cast, then on cooldown."},
     {a: "Shadow Word: Pain", t: "On every mob."},
     {a: "Shadow Word: Death", lv: 40, t: "On cooldown."},
     {a: "Mind Flay", t: "Filler."}
    ]}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "No wand", x: "Before Shadowform the wand is most of your damage. Get one at level 10 and keep it upgraded."},
    {t: "Casting with no Shield up", x: "Pushback costs time and mana. Pre-shield when mana allows."}
   ]}
  ],
  links: [["rot/priest/shadow/raiding", "Shadow Priest Raid Build"], ["rot/priest/discipline/dungeons", "Discipline Priest Dungeon Healing"], ["classes/priest", "Priest Gold Guides"]],
  sources: [["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/priest", "2026-12-21"], ["Method: Priest leveling guide and talents", "https://www.method.gg/wow-forever/wow-forever-priest-leveling-guide-and-talents", "2026-11-14"]]
 });})();

/* more published builds (Dec 21): calculator strings from guides dated Dec 20-21, decoded and checked by mkrot; sources credited as a web search */
;(() => {const M = module.exports, W = {}; for (const a of M.activities) for (const b of a.builds) Object.assign(W, b.why);
 let P = null; try { P = require("../why/priest.js") } catch (_) {}
 const pk = (t, x) => {const p = P ? P(t) : {}; return Object.fromEntries(Object.keys(t).map(n => [n, (x && x[n]) || W[n] || p[n]]))};
 const GS = ["Google search: published WoW Forever priest builds", "https://www.google.com/search?q=wow+forever+priest+talent+builds", "2026-12-21"];
 {const R = M.activities.find(x => x.id === "raiding"); const b = {id: "13-0-38", name: "Shadow Priest Dungeon Build", levels: "60", diff: 2, for: "Dotting packs in dungeons",
   summary: "38 points in Shadow with Spirit Tap and Shadow Reach, 13 in Discipline for Twin Disciplines, Silent Resolve and Meditation.",
   pros: ["Spirit Tap mana on pack kills", "Longer reach with Shadow Reach"], cons: ["Less raid damage than the raid build"],
   talents: {"Twin Disciplines": 5, "Silent Resolve": 3, "Mental Strength": 2, "Meditation": 3, "Shadow Focus": 5, "Spirit Tap": 5, "Improved Mind Blast": 4, "Improved Shadow Word: Pain": 2, "Shadow Reach": 2, "Mind Flay": 1, "Improved Mind Flay": 2, "Dark Inspiration": 5, "Vampiric Embrace": 1, "Shadow Weaving": 3, "Devouring Contagion": 2, "Darkness": 5, "Shadowform": 1},
   why: null, note: "Use: Shadow Word: Pain on every mob, Devouring Plague on the main target, then kill the plagued target with Shadow Word: Death so Devouring Contagion spreads it."}; b.why = pk(b.talents); b.def = true;
 M.activities.push({id: "dungeons", name: "Dungeons", format: R.format, verified: "2026-12-21", patch: "1.60.1", level: "60",
  title: "Shadow Priest Dungeon Build and Rotation", desc: "The Shadow Priest dungeon build for WoW Forever: Spirit Tap and pack dotting, Devouring Contagion and Shadow Word: Death.", intro: "In dungeons Shadow spreads damage over time across packs. Spirit Tap refills mana as mobs die.",
  builds: [b], sections: R.sections.filter(s => ["prepull", "st", "death", "ve", "mistakes"].includes(s.id)).concat([{id: "aoe", t: "Packs", type: "list", q: 1, items: [{a: "Shadow Word: Pain", t: "On every mob."}, {a: "Devouring Plague", t: "On the main target."}, {a: "Shadow Word: Death", t: "Kill the plagued target with it so Devouring Contagion spreads the plague to 2 more mobs."}]}]),
  links: R.links, sources: R.sources.concat([GS])});}
})();
