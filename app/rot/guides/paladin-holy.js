// Holy Paladin: raid and dungeon healing. Verified 2026-12-21 against Forever client data and live tooltips (talents.json)
// and Method's Holy Paladin guide (Nov 30, builds "PvE Raid / General" and "PvE Dungeon", exact points and level order read from its
// talent calculator; the level order was reordered only where a step broke the tier rules).
const why = {
 "Spiritual Focus": ["core", "70% chance not to lose cast time when you take damage while casting Flash of Light, Holy Light or Light's Vigil."],
 "Purifying Power": ["flex", "Cheaper Cleanse and shorter Exorcism and Holy Wrath cooldowns. A leftover point."],
 "Healing Light": ["core", "+12% healing from Holy Light, Flash of Light and Holy Shock. A straight healing increase."],
 "Reverence": ["core", "30% of your mana regeneration keeps going while you cast. Mana is everything for a Holy Paladin."],
 "Divine Favor": ["core", "Your next Flash of Light, Holy Light or Holy Shock is a guaranteed critical heal, 2 min cooldown. Save it for a big Holy Light."],
 "Illumination": ["core", "Critical heals refund mana equal to 70% of the spell's base cost. The reason you stack critical chance."],
 "Holy Conduit": ["flex", "Cheaper Consecration, Holy Wrath, Exorcism and Hammer of Wrath. Mostly a path talent."],
 "Oath of Light": ["core", "Swear an oath on one ally (usually the tank) for 1 hour to raise your Holy Light, Flash of Light and Holy Shock healing on them."],
 "Infusion of Light": ["core", "Holy Shock and Flash of Light critical heals cut the cast time of your next Holy Light by 1 sec for 15 sec."],
 "Holy Shock": ["core", "An instant heal, 10 sec cooldown. Weaker than Flash of Light, but it heals on the move and triggers Light's Vigil."],
 "Consecrated Ground": ["flex", "More Holy damage against enemies in your Consecration. A dungeon pick for a little extra damage on packs."],
 "Boundless Light": ["core", "+30% critical chance for Holy Shock on allies without your Oath of Light."],
 "Holy Power": ["core", "+50% critical healing bonus on Holy spells. One of your strongest throughput talents."],
 "Light's Vigil": ["core", "Your only group heal: put Vigil on someone, then Holy Shock them to heal their whole party, with no Holy Shock cooldown. Expensive, so treat it as a cooldown."],
 "Divine Intellect": ["core", "+10% Intellect: more mana and more spell critical chance."],
 "Benediction": ["core", "Instant spells and abilities cost 10% less mana."],
 "Improved Judgement": ["flex", "Judgement cooldown 2 sec shorter."],
 "Conviction": ["core", "+6% critical chance with all spells. Crits mean Illumination mana and Infusion of Light."],
 "Sanctified Judgement": ["flex", "Judgement can return part of the seal's mana cost."],
 "Pursuit of Justice": ["flex", "+15% movement speed, also mounted. Does not stack with other speed effects."]
};
const pick = t => Object.fromEntries(Object.keys(t).map(n => [n, why[n]]));
const raidTal = {"Spiritual Focus":5,"Reverence":2,"Healing Light":3,"Illumination":5,"Divine Favor":1,"Infusion of Light":2,"Holy Conduit":2,"Oath of Light":1,"Holy Shock":1,"Boundless Light":2,"Purifying Power":1,"Holy Power":5,"Light's Vigil":1,
 "Divine Intellect":5,"Benediction":5,"Improved Judgement":2,"Conviction":3,"Sanctified Judgement":3,"Pursuit of Justice":2};
const dunTal = {"Spiritual Focus":5,"Reverence":2,"Healing Light":3,"Illumination":5,"Infusion of Light":2,"Oath of Light":1,"Divine Favor":1,"Divine Intellect":5,"Benediction":5,"Conviction":3,"Improved Judgement":2,"Pursuit of Justice":2,
 "Sanctified Judgement":2,"Holy Conduit":2,"Holy Shock":1,"Boundless Light":2,"Consecrated Ground":2,"Holy Power":5,"Light's Vigil":1};
const prepull = {id: "prepull", t: "Before the Pull", type: "steps", q: 1, items: [
    {a: "Oath of Light", t: "On your main tank. It boosts your heals on them, lasts 1 hour, and only one Oath can be active."},
    {a: "Greater Blessing of Kings", t: "Give out your blessings. The list is further down."},
    {a: "Devotion Aura", t: "Your default aura, best when you share a party with the tank. Pick a resistance aura when the boss calls for it."},
    {a: "Seal of Wisdom", t: "Your usual seal for mana. Seal of Light when mana is not a worry."},
    {a: "Judgement", t: "Use your first global cooldown on Judgement to put the seal's effect on the boss."}
   ]};
const heals = {id: "heals", tab: "Healing", t: "What to Cast When", type: "cards", q: 1, items: [
 {t: "Someone is about to die", a: ["Holy Shock", "Flash of Light", "Lay on Hands"], x: "Holy Shock is instant, if it is ready and they are within 40 yards. If not, Flash of Light. Lay on Hands when nothing else will save them, because it drains your mana."},
 {t: "The tank takes steady damage", a: ["Flash of Light"], x: "Your default heal. Small, cheap and quick. You will cast it most of the time."},
 {t: "Someone needs a bigger heal", a: ["Holy Light"], x: "Best with Infusion of Light, which makes it cast 1 sec faster. Crits from Flash of Light and Holy Shock give you that for 15 sec. Without it, Holy Light is slow and expensive."},
 {t: "A party is hurt, or about to be", a: ["Light's Vigil", "Holy Shock"], x: "Put Light's Vigil on one of them. It waits for 30 sec. Then use Holy Shock on that player to heal their whole party. That Holy Shock doesn't start its cooldown."},
 {t: "A big hit is coming", a: ["Holy Light"], x: "Start a heal before the hit lands, and cancel it if the tank stays healthy."},
 {t: "Hurt players without your Oath", a: ["Holy Shock"], x: "Boundless Light gives Holy Shock 30% more critical chance on them. A crit starts Infusion of Light, so your next Holy Light on the tank is faster."},
 {t: "Low on mana, or little damage", a: ["Flash of Light"], x: "Use lower ranks and take short breaks. Your regeneration drops to 30% for 5 sec after each spell that costs mana."}
]};
const cds = {id: "cds", t: "Cooldowns", type: "cards", q: 1, items: [
 {t: "Light's Vigil", a: ["Light's Vigil", "Holy Shock"], x: "Your only party-wide heal. 6 sec cooldown but it costs a lot of mana: save it for big party damage, then Holy Shock the Vigil target."},
 {t: "Divine Favor", a: ["Divine Favor"], x: "A guaranteed critical heal, 2 min cooldown. Best on a Holy Light when someone needs a big heal; the crit then gives back 70% of its base mana cost through Illumination."},
 {t: "Divine Shield", a: ["Divine Shield"], x: "12 sec immune to all damage, 5 min cooldown. Save yourself, skip a mechanic, or bubble and keep healing through heavy damage."},
 {t: "Lay on Hands", a: ["Lay on Hands"], x: "Heals for your maximum health, 20 min cooldown, but drains all your mana. A last resort."},
 {t: "Blessing of Protection", a: ["Blessing of Protection"], x: "Immune to physical attacks for 10 sec, but they can't attack. Use it on a healer who gets hit, never on the active tank. It doesn't stop spells."}
]};
const blessings = {id: "utility", t: "Blessings and Auras", type: "list", items: [
 {a: "Greater Blessing of Kings", t: "+10% stats. A safe pick for every class; with 2 paladins, everyone gets Kings plus one more."},
 {a: "Greater Blessing of Wisdom", t: "Mana for healers and casters."},
 {a: "Concentration Aura", t: "35% chance to ignore spell pushback for your party. Good in a party of casters."},
 {a: "Cleanse", t: "Removes 1 poison, 1 disease and 1 magic effect."}
]};
const mana = {id: "mana", t: "Mana and Efficiency", type: "list", items: [
 {t: "Your regeneration drops to 30% for 5 sec after you spend mana. In quiet moments, stop casting and let it come back."},
 {t: "Aim to end each fight with little mana left but without running dry. Ending at 50% means you could have healed more."},
 {t: "Some overhealing is fine. A heal that is too small is worse than one that is a bit too big."}
]};
const stats = {id: "stats", t: "Stats", type: "stats", items: [
 {t: "Healing power", x: "Your top stat."},
 {t: "Intellect", x: "Mana and spell critical chance, boosted by Divine Intellect."},
 {t: "Critical chance", x: "Illumination mana and Infusion of Light. Then mana every 5 sec, Spirit and haste."}
]};
const mistakes = {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
 {t: "Spamming Holy Light", x: "It is expensive and slow. Flash of Light is your main heal."},
 {t: "Using Light's Vigil on cooldown", x: "It drains mana fast. Save it for party-wide damage."},
 {t: "Wasting Infusion of Light", x: "A big fast Holy Light on someone who needs 200 health is wasted mana."},
 {t: "Forgetting Oath of Light after a wipe or tank swap", x: "Put it on whoever you heal most."}
]};
const src = [
 ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/paladin", "2026-12-21"],
 ["Method: Holy Paladin talents", "https://www.method.gg/wow-forever/class-guides/holy-paladin/talents", "2026-11-30"],
 ["Method: Holy Paladin rotation", "https://www.method.gg/wow-forever/class-guides/holy-paladin/rotation-and-playstyle", "2026-11-30"]
];
module.exports = {
 cls: "paladin", spec: "Holy", slug: "holy", tree: 0, role: "Healer",
 blurb: "A plate healer built on Flash of Light and critical heals, with Oath of Light on the tank and the best defensive kit of any healer.",
 difficulty: 2,
 strengths: ["Excellent single-target healing", "Strong defensive cooldowns", "Blessings and auras for the raid", "Easy to learn"],
 weaknesses: ["Only one group heal (Light's Vigil)", "Low mobility", "Low damage"],
 activities: [{
  id: "raiding", name: "Raid Healing", format: "heal", verified: "2026-12-31", patch: "1.60.1", level: "60",
  title: "Holy Paladin Raid Healing Build and Guide",
  desc: "The Holy Paladin raid healing build for WoW Forever: talents explained, Oath of Light, Flash of Light and Holy Light with Infusion of Light, Light's Vigil, cooldowns, blessings and mana tips.",
  intro: "Holy Paladin has no set rotation. You react to damage as it comes, mostly with Flash of Light, and use your critical heals to get mana back through Illumination. Oath of Light goes on the tank.",
  builds: [{
   id: "pve-raid", name: "PvE Raid / General", def: true, levels: "60", diff: 2,
   summary: "31 points in Holy for Illumination, Oath of Light, Holy Power and Light's Vigil, 5 in Protection for Divine Intellect, 15 in Retribution for Benediction and Conviction.",
   pros: ["Every key healing talent", "Conviction adds 6% critical chance for Illumination", "Works for raids and most dungeons"],
   cons: ["Few points left for utility"],
   talents: raidTal,
   order: [["Spiritual Focus",5],["Reverence",2],["Healing Light",3],["Illumination",5],["Divine Favor",1],["Infusion of Light",2],["Holy Conduit",2],["Oath of Light",1],["Holy Shock",1],["Boundless Light",2],["Purifying Power",1],["Holy Power",5],["Light's Vigil",1],["Divine Intellect",5],["Benediction",5],["Improved Judgement",2],["Conviction",3],["Sanctified Judgement",3],["Pursuit of Justice",2]],
   why: pick(raidTal)
  }],
  sections: [prepull, heals, cds, blessings, mana, stats, mistakes],
  links: [["bis/paladin/holy", "Holy Paladin BiS Gear"], ["ench/paladin/holy", "Holy Paladin Enchants"], ["cons/paladin", "Paladin Consumables"], ["raids/bd", "Barrow Deeps Raid Guide"], ["raids/hs", "Hyjal Summit Raid Guide"]],
  sources: src
 }, {
  id: "dungeons", name: "Dungeon Healing", format: "heal", verified: "2026-12-21", patch: "1.60.1", level: "60",
  title: "Holy Paladin Dungeon Healing Build and Guide",
  desc: "The Holy Paladin dungeon healing build for WoW Forever: talents explained, Oath of Light on the tank, Flash of Light and Holy Light, Light's Vigil for party damage, cooldowns and mana tips.",
  intro: "In a 5-player group most of your healing goes on the tank, which suits Oath of Light. This build moves a few points into Consecrated Ground for a little damage on packs. You play it the same way as in raids.",
  builds: [{
   id: "pve-dungeon", name: "PvE Dungeon", def: true, levels: "60", diff: 2,
   summary: "32 points in Holy including Consecrated Ground, 5 in Protection for Divine Intellect, 14 in Retribution for Benediction and Conviction.",
   pros: ["Same healing core as the raid build", "Consecrated Ground for extra damage on packs"],
   cons: ["One point less in Sanctified Judgement"],
   talents: dunTal,
   order: [["Spiritual Focus",5],["Reverence",2],["Healing Light",3],["Illumination",5],["Infusion of Light",2],["Oath of Light",1],["Divine Favor",1],["Divine Intellect",5],["Benediction",5],["Conviction",3],["Improved Judgement",2],["Pursuit of Justice",2],["Sanctified Judgement",2],["Holy Conduit",1],["Holy Shock",1],["Boundless Light",2],["Consecrated Ground",2],["Holy Power",5],["Light's Vigil",1],["Holy Conduit",1]],
   why: pick(dunTal)
  }],
  sections: [prepull, heals, cds, mana, stats, mistakes],
  links: [["bis/paladin/holy", "Holy Paladin BiS Gear"], ["ench/paladin/holy", "Holy Paladin Enchants"], ["cons/paladin", "Paladin Consumables"]],
  sources: src
 }]
};
