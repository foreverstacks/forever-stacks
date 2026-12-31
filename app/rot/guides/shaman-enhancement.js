// Enhancement Shaman: raid DPS. Verified 2026-12-21 against Forever client data and live tooltips (talents.json),
// Method's Enhancement guide (Dec 3, builds "Recommended" and "Extra Hit & Mana Regen", exact points and level order read from its
// talent calculator) and Icy Veins' Enhancement rotation page (Dec 7, after the Maelstrom Weapon hotfix).
const pick = require("../why/shaman.js");
const B0 = {"Rage of the Farseer": 1, "Maelstrom Weapon": 5, "Improved Stormstrike": 2, "Stormstrike": 1, "Mental Quickness": 2, "Spirit Weapons": 1, "Flurry": 5, "Shamanistic Focus": 1, "Elemental Weapons": 3, "Thundering Strikes": 5, "Mental Dexterity": 3, "Ancestral Knowledge": 5, "Trial by Fire": 2, "Reverberation": 3, "Elemental Focus": 1, "Elemental Devastation": 3, "Call of Flame": 3, "Concussion": 5}, B1 = {"Tidal Focus": 5, "Mindfulness": 3, "Rage of the Farseer": 1, "Maelstrom Weapon": 5, "Improved Stormstrike": 2, "Stormstrike": 1, "Mental Quickness": 2, "Spirit Weapons": 1, "Flurry": 5, "Shamanistic Focus": 1, "Elemental Weapons": 3, "Thundering Strikes": 5, "Mental Dexterity": 3, "Ancestral Knowledge": 3, "Elemental Focus": 1, "Elemental Devastation": 3, "Call of Flame": 2, "Concussion": 5};
module.exports = {
 cls: "shaman", spec: "Enhancement", slug: "enhancement", tree: 1, role: "Melee DPS",
 blurb: "A two-handed melee shaman that weaves spells: Stormstrike, instant Lightning Bolts from Maelstrom Weapon, shocks and Fire Nova, with Windfury Weapon.",
 difficulty: 3,
 strengths: ["High burst damage", "Melee and spell damage together", "Totems for the group"],
 weaknesses: ["Mana can run short", "Depends on a good weapon", "Needs to stay in melee"],
 activities: [{
  id: "raiding", name: "Raid DPS", format: "dps", verified: "2026-12-31", patch: "1.60.1", level: "60",
  title: "Enhancement Shaman Raid DPS Build and Rotation",
  desc: "The Enhancement Shaman raid build and rotation for WoW Forever: Recommended and Extra Hit builds explained, Windfury Weapon, Stormstrike, Maelstrom Weapon Lightning Bolts, shocks, Fire Nova, Rage of the Farseer and mana.",
  intro: "Enhancement stays in melee with a two-handed weapon and Windfury Weapon, keeps a Fire totem and Flame Shock up, uses Stormstrike on cooldown and throws an instant Lightning Bolt each time Maelstrom Weapon reaches 5 stacks.",
  builds: [{
   id: "recommended", name: "Recommended", def: true, levels: "60", diff: 3,
   summary: "34 points in Enhancement for Stormstrike, Flurry, Improved Stormstrike, Maelstrom Weapon and Rage of the Farseer, 17 in Elemental for Call of Flame and Trial by Fire.",
   pros: ["The most raw damage", "Strong on packs with Call of Flame and Trial by Fire"],
   cons: ["Less mana regeneration and hit"],
   talents: B0,
   order: [["Thundering Strikes", 5], ["Mental Dexterity", 3], ["Ancestral Knowledge", 2], ["Shamanistic Focus", 1], ["Elemental Weapons", 3], ["Ancestral Knowledge", 1], ["Stormstrike", 1], ["Flurry", 4], ["Improved Stormstrike", 2], ["Spirit Weapons", 1], ["Mental Quickness", 2], ["Maelstrom Weapon", 5], ["Rage of the Farseer", 1], ["Concussion", 5], ["Elemental Devastation", 3], ["Call of Flame", 2], ["Elemental Focus", 1], ["Call of Flame", 1], ["Reverberation", 3], ["Trial by Fire", 2], ["Flurry", 1], ["Ancestral Knowledge", 2]],
   why: pick(B0)
  }, {
   id: "extra-hit", name: "Extra Hit & Mana Regen", levels: "60", diff: 3,
   summary: "8 points in Restoration for Tidal Focus (+5% hit) and Mindfulness, 32 in Enhancement, 11 in Elemental.",
   pros: ["Free hit if hit gear is scarce", "Better mana on long fights"],
   cons: ["Less fire damage on packs"],
   talents: B1,
   order: [["Thundering Strikes", 5], ["Mental Dexterity", 3], ["Ancestral Knowledge", 2], ["Shamanistic Focus", 1], ["Elemental Weapons", 3], ["Ancestral Knowledge", 1], ["Stormstrike", 1], ["Flurry", 4], ["Improved Stormstrike", 1], ["Spirit Weapons", 1], ["Improved Stormstrike", 1], ["Tidal Focus", 5], ["Mindfulness", 3], ["Mental Quickness", 2], ["Maelstrom Weapon", 5], ["Rage of the Farseer", 1], ["Flurry", 1], ["Concussion", 5], ["Elemental Devastation", 3], ["Call of Flame", 2], ["Elemental Focus", 1]],
   why: pick(B1),
   note: "Pick this when hit is hard to find, fights are long or mana runs out. Short fights, dungeons or hit-capped gear favor the Recommended build."
  }],
  sections: [
   {id: "prepull", t: "Before the Pull", type: "steps", q: 1, items: [
    {a: "Windfury Weapon", t: "Your weapon imbue. Extra swings also build Maelstrom Weapon."},
    {a: "Lightning Shield", t: "Keep it up."},
    {a: "Windfury Totem", t: "Your main air totem. Melee attackers in the raid within 30 yards get a 20% chance for a free extra attack on main-hand swings and melee abilities. Off-hand swings and ranged attacks don't count. It is separate from your own Windfury Weapon."},
    {a: "Grace of Air Totem", t: "Each Shaman can only have one air totem. If another Shaman covers Windfury, use this: since the October 15 notes the two buffs work together."},
    {a: ["Strength of Earth Totem", "Mana Spring Totem"], t: "Strength for the raid within 30 yards, mana for your party."},
    {a: "Totemic Call", t: "If the fight moves, it brings your totems with you."}
   ]},
   {id: "opener", tab: "Opener", t: "Boss Opener", type: "steps", q: 1, items: [
    {a: "Flame Shock", t: "First, as the tank has the boss."},
    {a: "Stormstrike", t: "Once you are in melee."},
    {a: "Rage of the Farseer", t: "Once you can keep hitting for its full 25 sec, with trinkets and racials. If you are about to move, save it. Then follow the priority."}
   ]},
   {id: "st", t: "Single-Target Priority", type: "prio", q: 1, items: [
    {a: "Magma Totem", w: "No Fire totem", t: "While enemies stay within 8 yards of the totem. It lasts 40 sec with 2 points in Trial by Fire (20 sec without). Searing Totem if the boss moves a lot or mana is short."},
    {a: "Flame Shock", w: "Not on target", t: "If the target will live long enough. The shared shock cooldown goes to Flame Shock first."},
    {a: "Rage of the Farseer", w: "Ready", t: "When you can keep hitting for its full 25 sec. Save it if you are about to move."},
    {a: "Stormstrike", w: "Ready", t: "8 sec cooldown. Your next Lightning Bolt, Chain Lightning or Earth Shock on that target hits 20% harder."},
    {a: "Lightning Bolt", w: "5 Maelstrom stacks", t: "Instant at 5 stacks. Never cast it with fewer: it resets your swing timer."},
    {a: "Earth Shock", w: "Shock ready", t: "When Flame Shock is up."},
    {a: "Fire Nova", w: "Fire totem down", t: "It explodes from your Fire totem."}
   ]},
   {id: "aoe", t: "AoE Priority", type: "prio", q: 1, items: [
    {a: "Magma Totem", w: "Not down", t: "First, in the middle of the pack. It hits enemies within 8 yards of the totem."},
    {a: "Fire Nova", w: "Ready", t: "Above Stormstrike on packs. 6 sec cooldown with Trial by Fire."},
    {a: "Flame Shock", w: "Ready", t: "Only on enemies that will live about 12 sec."},
    {a: "Stormstrike", w: "Ready", t: "Then Lightning Bolt at 5 stacks and Earth Shock."}
   ]},
   {id: "cds", t: "Cooldowns", type: "cards", q: 1, items: [
    {t: "Rage of the Farseer", a: ["Rage of the Farseer"], x: "+30% attack speed for 25 sec, 3 min cooldown. Use it when you can keep hitting for all 25 sec."}
   ]},
   {id: "mana", t: "Mana", type: "list", items: [
    {a: "Improved Stormstrike", t: "Stormstrike keeps 50% of your regeneration going while casting."},
    {a: "Mana Spring Totem", t: "Your go-to when mana runs short."},
    {t: "Running low? Swap to Searing Totem first, then stop casting Fire Nova, then Earth Shock."},
    {a: "Elemental Focus", t: "Free damage spells now and then."}
   ]},
   {id: "utility", t: "Utility", type: "list", items: [
    {a: "Earth Shock", t: "Interrupts, so save it if that is your job."},
    {a: "Purge", t: "Removes magic buffs from an enemy."},
    {a: "Tremor Totem", t: "On bosses that Fear your party."}
   ]},
   {id: "stats", t: "Stats", type: "stats", items: [
    {t: "8% hit from gear", x: "Caps your melee and your spells: Maelstrom Weapon gives the other 9% spell hit."},
    {t: "Strength", x: "Then Intellect (Mental Dexterity turns it into attack power), critical chance and Agility."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Lightning Bolt under 5 stacks", x: "It resets your swing timer and costs full mana."},
    {t: "Fire Nova without a Fire totem", x: "It does nothing."},
    {t: "Running out of mana", x: "Use Searing Totem and Mana Spring Totem, or the Extra Hit build."}
   ]}
  ],
  links: [["bis/shaman/enhancement", "Enhancement Shaman BiS Gear"], ["ench/shaman/enhancement", "Enhancement Shaman Enchants"], ["cons/shaman", "Shaman Consumables"], ["raids/bd", "Barrow Deeps Raid Guide"], ["raids/hs", "Hyjal Summit Raid Guide"]],
  sources: [
   ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/shaman", "2026-12-21"],
   ["Method: Enhancement Shaman talents", "https://www.method.gg/wow-forever/class-guides/enhancement-shaman/talents", "2026-12-03"],
   ["Method: Enhancement Shaman rotation", "https://www.method.gg/wow-forever/class-guides/enhancement-shaman/rotation-and-playstyle", "2026-12-03"],
   ["Icy Veins: Enhancement Shaman rotation", "https://www.icy-veins.com/wow-forever/enhancement-shaman-melee-dps-pve-rotation-cooldowns-abilities", "2026-12-07"],
   ["Blizzard development notes, October 15 (Grace of Air Totem works with Windfury Totem)", "https://www.bluetracker.gg/wow/topic/us-en/2360696-wow-forever-beta-development-notes-updated-november-2/", "2026-10-15"]
  ]
 }]
};
/* leveling (Method Shaman leveling guide, Nov 14: exact points + level order from its talent calculator) */
;(() => {const M = module.exports;
 const T = {"Thundering Strikes":5,"Mental Dexterity":3,"Ancestral Knowledge":3,"Shamanistic Focus":1,"Elemental Weapons":3,"Stormstrike":1,"Improved Ghost Wolf":2,"Flurry":5,"Improved Stormstrike":2,"Mental Quickness":2,"Maelstrom Weapon":5,"Rage of the Farseer":1,"Spirit Weapons":1,"Concussion":5,"Elemental Devastation":3,"Convection":5,"Elemental Focus":1,"Reverberation":1,"Earthbound":1,"Trial by Fire":1};
 M.activities.push({
  id: "leveling", name: "Leveling", format: "level", verified: "2026-12-21", patch: "1.60.1", level: "10-60",
  title: "Enhancement Shaman Leveling Build and Talent Order",
  desc: "The Enhancement Shaman leveling build for WoW Forever: every talent point from level 10 to 60, Stormstrike at 25, instant Ghost Wolf, Rage of the Farseer, and what to press at each level.",
  intro: "Enhancement is the strongest Shaman leveling spec in Forever: a melee spec with totems, off-heals and Earth Shock as damage, threat and interrupt. Use Rockbiter Weapon until 30, then a slow two-hander with Windfury Weapon.",
  builds: [{
   id: "enhancement", name: "Enhancement Leveling Build", def: true, levels: "10-60", diff: 2, for: "Leveling from 10 to 60",
   summary: "34 points in Enhancement for Stormstrike at 25, instant Ghost Wolf, Flurry, Maelstrom Weapon and Rage of the Farseer, 17 in Elemental for Concussion, Convection and Elemental Devastation.",
   pros: ["Strong damage and self-sustain", "Instant Ghost Wolf for fast travel", "Can still heal or tank a dungeon"],
   cons: ["No crowd control", "Damage swings with Windfury procs"],
   talents: T,
   order: [["Thundering Strikes",5],["Mental Dexterity",3],["Ancestral Knowledge",2],["Shamanistic Focus",1],["Elemental Weapons",3],["Ancestral Knowledge",1],["Stormstrike",1],["Improved Ghost Wolf",2],["Flurry",2],["Improved Stormstrike",2],["Mental Quickness",2],["Flurry",1],["Maelstrom Weapon",5],["Rage of the Farseer",1],["Flurry",2],["Spirit Weapons",1],["Concussion",5],["Elemental Devastation",3],["Convection",2],["Elemental Focus",1],["Convection",3],["Reverberation",1],["Earthbound",1],["Trial by Fire",1]],
   milestones: {"25": "Stormstrike.", "27": "Improved Ghost Wolf 2/2: instant Ghost Wolf."},
   why: pick(T),
   note: "Method's leveling build with a level-by-level order (Nov 14)."
  }],
  sections: [
   {id: "phases", t: "What to Press at Your Level", type: "phases", q: 1, items: [
    {from: 1, to: 29, t: "Rockbiter and shocks", items: [
     {a: "Rockbiter Weapon", t: "On a two-hander or a one-hander and shield: far better than the other weapon buffs at these levels."},
     {a: "Flame Shock", lv: 10, t: "Open with it, re-apply when it runs out."},
     {a: "Searing Totem", lv: 10, t: "Drop it, then melee."},
     {a: "Earth Shock", lv: 4, t: "When it is ready; it also interrupts. Frost Shock if you need a slow."},
     {a: "Stormstrike", lv: 25, t: "On cooldown."}
    ]},
    {from: 30, to: 60, t: "Windfury", items: [
     {a: "Windfury Weapon", lv: 30, t: "Switch to a slow two-hander with Windfury."},
     {a: "Flame Shock", t: "Keep it up."},
     {a: "Searing Totem", t: "Drop it each pull."},
     {a: "Stormstrike", t: "On cooldown."},
     {a: "Earth Shock", t: "When it is ready."},
     {a: "Rage of the Farseer", lv: 40, t: "A personal Bloodlust: burst a tough mob, heal yourself out of trouble, or take a bigger pull."}
    ]}
   ]},
   {id: "aoe", tab: "AoE", t: "More Than One Mob", type: "list", q: 1, items: [
    {a: "Fire Nova", t: "Your burst AoE around your fire totem. Good single-target damage too."},
    {a: "Earthbind Totem", t: "Slow mobs to kite them, or stop a low mob from running away."},
    {a: "Rage of the Farseer", t: "For a bigger pull."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Flametongue or Frostbrand before 30", x: "Rockbiter Weapon gives far more Attack Power at low levels."},
    {t: "A fast weapon", x: "Pick slow weapons for big Stormstrike and Windfury hits."}
   ]}
  ],
  links: [["rot/shaman/enhancement/raiding", "Enhancement Shaman Raid Build"], ["classes/shaman", "Shaman Gold Guides"]],
  sources: [["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/shaman", "2026-12-21"], ["Method: Shaman leveling guide and talents", "https://www.method.gg/wow-forever/wow-forever-shaman-leveling-guide-and-talents", "2026-11-14"]]
 });})();

/* more published builds (Dec 21): calculator strings from guides dated Dec 20-21, decoded and checked by mkrot; sources credited as a web search */
;(() => {const M = module.exports, W = {}; for (const a of M.activities) for (const b of a.builds) Object.assign(W, b.why);
 let P = null; try { P = require("../why/shaman.js") } catch (_) {}
 const pk = (t, x) => {const p = P ? P(t) : {}; return Object.fromEntries(Object.keys(t).map(n => [n, (x && x[n]) || W[n] || p[n]]))};
 const GS = ["Google search: published WoW Forever shaman builds", "https://www.google.com/search?q=wow+forever+shaman+talent+builds", "2026-12-21"];
 {const R = M.activities.find(x => x.id === "raiding"); const b = {id: "17-26-8", name: "Enhancement Dungeon Build", levels: "60", diff: 2, for: "Dungeons, with mana talents",
   summary: "26 points in Enhancement for Stormstrike and Spirit Weapons, 17 in Elemental, 8 in Restoration for Tidal Focus and Mindfulness for more mana.",
   pros: ["More mana for long dungeon runs", "Instant Ghost Wolf"], cons: ["No Rage of the Farseer", "Weak against 3 or more mobs"],
   talents: {"Concussion": 5, "Elemental Devastation": 3, "Reverberation": 3, "Call of Flame": 3, "Elemental Focus": 1, "Trial by Fire": 2, "Thundering Strikes": 5, "Ancestral Knowledge": 3, "Mental Dexterity": 3, "Elemental Weapons": 3, "Shamanistic Focus": 1, "Flurry": 2, "Stormstrike": 1, "Improved Ghost Wolf": 2, "Spirit Weapons": 1, "Mental Quickness": 2, "Improved Stormstrike": 2, "Maelstrom Weapon": 1, "Tidal Focus": 5, "Mindfulness": 3},
   why: null, note: "Rotation with this build: Lightning Shield and totems, Stormstrike on cooldown, top-rank Earth Shock (or hold it to interrupt), Fire Nova with spare mana."}; b.why = pk(b.talents); b.def = true;
 M.activities.push({id: "dungeons", name: "Dungeons", format: R.format, verified: "2026-12-21", patch: "1.60.1", level: "60",
  title: "Enhancement Shaman Dungeon Build", desc: "The Enhancement Shaman dungeon build for WoW Forever: mana talents for long runs, Stormstrike and Earth Shock interrupts.", intro: "Dungeon runs are long, so this build trades Rage of the Farseer for Restoration mana talents.",
  builds: [b], sections: R.sections.filter(s => ["prepull", "st", "aoe", "mana", "mistakes"].includes(s.id)).map(s => s.items ? Object.assign({}, s, {items: s.items.filter(i => i.a !== "Rage of the Farseer")}) : s),
  links: R.links, sources: R.sources.concat([GS])});}
})();
