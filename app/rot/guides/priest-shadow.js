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
  id: "raiding", name: "Raid DPS", format: "dps", verified: "2026-12-21", patch: "1.60.1", level: "60",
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
    {a: "Shadowform", t: "Stay in it all fight. You can still cast Power Word: Shield in Shadowform."},
    {t: "Power Word: Fortitude on everyone and Divine Spirit on everyone with mana."},
    {a: "Mind Blast", t: "Pre-cast it, unless threat is a problem."}
   ]},
   {id: "st", t: "Single-Target Priority", type: "prio", q: 1, items: [
    {a: "Shadow Word: Pain", w: "Under 3 sec left", t: "Keep it up."},
    {a: "Devouring Plague", w: "Ready", t: "24 sec cooldown. It also heals you."},
    {a: "Mind Blast", w: "Ready", t: "On cooldown."},
    {a: "Shadow Word: Death", w: "Ready", t: "On cooldown, but see the backlash warning below."},
    {a: "Mind Flay", w: "Filler", t: "Let it finish: each tick hits harder with Improved Mind Flay."}
   ]},
   {id: "death", t: "Shadow Word: Death Backlash", type: "text", items: [
    {t: "If [[Shadow Word: Death]] doesn't kill the target, you take damage equal to 30% of your maximum health. Watch your health and the raid damage before pressing it."}
   ]},
   {id: "cleave", t: "Cleave", type: "prio", q: 1, items: [
    {a: "Shadow Word: Pain", w: "Each target that will live", t: "Main target first, then the others. Skip targets that die before the damage pays off."},
    {a: "Devouring Plague", w: "Soonest-dying target", t: "With Devouring Contagion it jumps to 2 nearby enemies when that target dies."},
    {a: "Mind Blast", w: "Ready", t: "Then Shadow Word: Death and Mind Flay."}
   ]},
   {id: "ve", t: "Vampiric Embrace", type: "list", items: [
    {a: "Vampiric Embrace", t: "When the healing matters. Ideally after your damage over time is up and Mind Blast and Shadow Word: Death are on cooldown, or earlier if the group needs it."}
   ]},
   {id: "buffs", t: "Raid Buffs", type: "list", items: [
    {a: "Fear Ward", t: "On main tanks, or on a shaman so they can drop Tremor Totem, on fear fights."},
    {t: "Shadow Protection for anyone taking Shadow damage."}
   ]},
   {id: "stats", t: "Stats", type: "stats", items: [
    {t: "Hit to the cap", x: "Shadow Focus gives 5%."},
    {t: "Spell damage", x: "Then critical chance, Intellect and Spirit."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Clipping Mind Flay", x: "The last ticks hit hardest. Let it finish unless Mind Blast or a damage spell needs refreshing."},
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
