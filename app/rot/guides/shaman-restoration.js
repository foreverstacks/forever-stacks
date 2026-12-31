// Restoration Shaman: raid healing. Verified 2026-12-21 against Forever client data and live tooltips (talents.json),
// Method's Restoration guide (Dec 3, "Deep Resto" build, exact points and level order read from its talent calculator)
// and Icy Veins' Restoration rotation page (Nov 4).
const pick = require("../why/shaman.js");
const B0 = {"Riptide": 1, "Purification": 5, "Nature's Swiftness": 1, "Healing Way": 3, "Mana Tide Totem": 1, "Tidal Focus": 5, "Restorative Totems": 5, "Ancestral Healing": 3, "Water Shield": 1, "Healing Focus": 3, "Mindfulness": 3, "Totemic Focus": 5, "Tidal Mastery": 5, "Improved Healing Wave": 5, "Ancestral Knowledge": 5};
module.exports = {
 cls: "shaman", spec: "Restoration", slug: "restoration", tree: 2, role: "Healer",
 blurb: "A group healer: Riptide on damaged targets, Chain Heal bouncing through the raid, Healing Wave for big single heals, and totems for everyone.",
 difficulty: 2,
 strengths: ["Very strong group healing with Chain Heal", "Totems for the whole group", "Flexible healing"],
 weaknesses: ["Long cast times", "Weak solo"],
 activities: [{
  id: "raiding", name: "Raid Healing", format: "heal", verified: "2026-12-31", patch: "1.60.1", level: "60",
  title: "Restoration Shaman Raid Healing Build and Guide",
  desc: "The Restoration Shaman raid healing build for WoW Forever: Deep Resto talents explained, Riptide, Chain Heal, Healing Wave and downranking, Ancestral Healing on tanks, Nature's Swiftness, totems and mana.",
  intro: "Keep Riptide on whoever takes steady damage, Chain Heal targets that have Riptide for 50% more healing, and use Healing Wave (downranked when you can) for single targets. Match the rank to the damage to save mana.",
  builds: [{
   id: "deep-resto", name: "Deep Resto", def: true, levels: "60", diff: 2,
   summary: "46 points in Restoration for Water Shield, Mana Tide Totem, Nature's Swiftness, Purification and Riptide, 5 in Enhancement for Ancestral Knowledge.",
   pros: ["Almost the whole Restoration tree", "Water Shield, Mindfulness and Mana Tide for mana"],
   cons: ["No points to spare"],
   talents: B0,
   order: [["Tidal Focus", 5], ["Mindfulness", 3], ["Totemic Focus", 2], ["Water Shield", 1], ["Ancestral Healing", 3], ["Totemic Focus", 1], ["Mana Tide Totem", 1], ["Restorative Totems", 4], ["Healing Way", 3], ["Nature's Swiftness", 1], ["Restorative Totems", 1], ["Purification", 5], ["Riptide", 1], ["Improved Healing Wave", 5], ["Totemic Focus", 2], ["Tidal Mastery", 5], ["Ancestral Knowledge", 5], ["Healing Focus", 3]],
   why: pick(B0)
  }],
  sections: [
   {id: "prepull", t: "Before the Pull", type: "steps", q: 1, items: [
    {a: "Call of the Elements", t: "Place your totems where the melee are in range. Pick what the group needs: Windfury Totem and Strength of Earth Totem for melee, Mana Spring Totem, resistance totems on fire fights."},
    {a: "Water Shield", t: "Your crits use its globes, and each one gives back 2% of your mana. Cast it again when they are gone."},
    {a: "Riptide", t: "On the tank as the boss engages."}
   ]},
   {id: "st", tab: "Healing", t: "What to Cast When", type: "cards", q: 1, items: [
    {t: "Someone is about to die", a: ["Nature's Swiftness", "Healing Wave", "Lesser Healing Wave"], x: "Nature's Swiftness, then a full-rank Healing Wave, which is instant. If it is on cooldown, Lesser Healing Wave."},
    {t: "The tank takes steady damage", a: ["Riptide", "Healing Wave"], x: "Keep Riptide on them: it heals right away, then for 15 sec, with an 8 sec cooldown. Add Healing Wave, in a lower rank when the full rank would overheal."},
    {t: "A group is hurt", a: ["Chain Heal"], x: "Cast it directly on a player with Riptide and it is 50% stronger. Don't delay an urgent heal just to set this up."},
    {t: "A big hit is coming", a: ["Riptide", "Healing Wave"], x: "Riptide on the target early, and start Healing Wave before the hit lands. Canceling it costs nothing."},
    {t: "Low on mana, or little damage", a: ["Healing Wave"], x: "Use lower ranks and take short breaks. Low ranks between big hits also help the main tank: with Ancestral Healing, a critical heal gives 25% more armor for 15 sec."}
   ]},
   {id: "aoe", tab: "Group", t: "Where to Start Chain Heal", type: "list", q: 1, items: [
    {a: "Chain Heal", t: "On someone in your own party, it only jumps to other members of that party."},
    {a: "Chain Heal", t: "On someone in another party, it can jump to any player nearby."},
    {t: "It heals 3 players, and each jump heals half as much as the one before."}
   ]},
   {id: "dec15", t: "Why Healing Feels Different Since December 15", type: "list", items: [
    {a: "Riptide", t: "8 sec cooldown (was 12), twice the bonus from your healing power per tick, and it now also heals the moment you cast it."},
    {a: "Chain Heal", t: "50% stronger on a target with Riptide (was 25%)."},
    {a: "Purification", t: "At 5 points it also takes 0.5 sec off Healing Wave and Chain Heal, on top of 10% more healing."},
    {a: "Tidal Focus", t: "Healing spells cost 10% less mana at 5 points (was 5%)."},
    {a: "Mana Tide Totem", t: "Gives 25% more mana."}
   ]},
   {id: "cds", t: "Cooldowns", type: "cards", q: 1, items: [
    {t: "Nature's Swiftness", a: ["Nature's Swiftness", "Healing Wave"], x: "An instant max-rank Healing Wave or Chain Heal, 3 min cooldown. Keep it for the tank dropping suddenly."},
    {t: "Mana Tide Totem", a: ["Mana Tide Totem"], x: "Mana for your party for 12 sec, 5 min cooldown. Use it early, when your party is missing about 20% mana, so you can use it again. It replaces Mana Spring Totem while it is out."}
   ]},
   {id: "mana", t: "Mana", type: "list", items: [
    {a: "Water Shield", t: "2% of your maximum mana per globe when you are hit or land a critical spell."},
    {a: "Mindfulness", t: "50% of your regeneration continues while casting."},
    {t: "Pick the rank that fits the damage. Big heals on small damage burn mana."}
   ]},
   {id: "totems", t: "Useful Totems", type: "list", items: [
    {a: "Windfury Totem", t: "Big for melee groups."},
    {a: "Tremor Totem", t: "Removes fear, charm and sleep."},
    {a: "Fire Resistance Totem", t: "On fights with heavy fire damage."}
   ]},
   {id: "stats", t: "Stats", type: "stats", items: [
    {t: "Healing power", x: "Your top stat."},
    {t: "Critical chance", x: "Ancestral Healing and Water Shield. Then Intellect, mana every 5 sec and Spirit."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Chain Heal without Riptide on the first target", x: "It still heals, but without the 50% bonus."},
    {t: "Max-rank heals on small damage", x: "Downrank to match the damage."},
    {t: "Mana Tide Totem at full mana", x: "Use it when you have room for the mana."}
   ]}
  ],
  links: [["bis/shaman/restoration", "Restoration Shaman BiS Gear"], ["ench/shaman/restoration", "Restoration Shaman Enchants"], ["cons/shaman", "Shaman Consumables"], ["raids/bd", "Barrow Deeps Raid Guide"], ["raids/hs", "Hyjal Summit Raid Guide"]],
  sources: [
   ["Blizzard: WoW Forever hotfixes", "https://worldofwarcraft.blizzard.com/en-us/news/24315281", "2026-12-15"],
   ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/shaman", "2026-12-21"],
   ["Method: Restoration Shaman talents", "https://www.method.gg/wow-forever/class-guides/restoration-shaman/talents", "2026-12-03"],
   ["Method: Restoration Shaman rotation", "https://www.method.gg/wow-forever/class-guides/restoration-shaman/rotation-and-playstyle", "2026-12-03"],
   ["Icy Veins: Restoration Shaman rotation", "https://www.icy-veins.com/wow-forever/restoration-shaman-healer-pve-rotation-cooldowns-abilities", "2026-11-04"]
  ]
 }]
};

/* more published builds (Dec 21): calculator strings from guides dated Dec 20-21, decoded and checked by mkrot; sources credited as a web search */
;(() => {const M = module.exports, W = {}; for (const a of M.activities) for (const b of a.builds) Object.assign(W, b.why);
 Object.assign(W, require("../why/extra.js")["shaman"] || {});
 let P = null; try { P = require("../why/shaman.js") } catch (_) {}
 const pk = (t, x) => {const p = P ? P(t) : {}; return Object.fromEntries(Object.keys(t).map(n => [n, (x && x[n]) || W[n] || p[n]]))};
 const GS = ["Google search: published WoW Forever shaman builds", "https://www.google.com/search?q=wow+forever+shaman+talent+builds", "2026-12-21"];
 {const A = M.activities.find(x => x.id === "raiding"); const b = {id: "0-17-34", name: "0/17/34 Raid Build", levels: "60", diff: 2, for: "Raid healing with Enhancement utility",
   summary: "34 points in Restoration for Riptide, Mana Tide Totem, Tidal Mastery and Purification, 17 in Enhancement for Ancestral Knowledge, Guardian Totems and instant Ghost Wolf.",
   pros: ["Instant Ghost Wolf", "Guardian Totems"], cons: ["No Restorative Totems or Totemic Focus"],
   talents: {"Earth's Grasp": 2, "Thundering Strikes": 5, "Ancestral Knowledge": 5, "Guardian Totems": 2, "Shamanistic Focus": 1, "Improved Ghost Wolf": 2, "Improved Healing Wave": 5, "Tidal Focus": 3, "Mindfulness": 3, "Ancestral Healing": 3, "Healing Focus": 3, "Water Shield": 1, "Tidal Mastery": 5, "Mana Tide Totem": 1, "Healing Way": 3, "Nature's Swiftness": 1, "Purification": 5, "Riptide": 1},
   why: null, note: "Healing with this build: Riptide on the tank, Healing Wave, Lesser Healing Wave if the tank would die, Nature's Swiftness and Healing Wave in emergencies, Chain Heal on the Riptide target when 2 or more are hurt, Mana Tide at about 80% mana."}; b.why = pk(b.talents); A.builds.push(b); if (!A.sources.some(s => s[0] === GS[0])) A.sources = A.sources.concat([GS]);}
})();
