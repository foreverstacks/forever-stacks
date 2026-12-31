// Protection Paladin: AoE gold farming. Verified 2026-12-21 against Forever client data (talents.json) and live tooltips.
// Build: 13/33/5 "Seal of Light" AoE farm build (Mobalytics Forever build page, updated Dec 17; same build on kami-labs, Dec 1).
// Level order: Mobalytics' 10-60 order, checked point by point by mkrot.js.
// Raid tanking: Method's Protection Paladin guide (Dec 19), 4 builds with exact points and level order from its talent calculator.
const T = {"sa": {"Templar's Bulwark": 1, "Redoubt": 5, "Reckoning": 5, "Holy Shield": 1, "Toughness": 3, "Sacred Duty": 2, "Improved Righteous Fury": 3, "Anticipation": 5, "Precision": 3, "Pursuit of Justice": 2, "Sacred Arbiter": 1, "Sanctified Judgement": 3, "Conviction": 3, "Improved Judgement": 2, "Deflection": 5, "Shield Specialization": 2, "Shieldsworn": 1, "Swift Judgement": 1, "Iron Creed": 3}, "is": {"Improved Seals": 5, "Templar's Bulwark": 1, "Redoubt": 5, "Reckoning": 5, "Holy Shield": 1, "Toughness": 2, "Sacred Duty": 2, "Improved Righteous Fury": 3, "Anticipation": 2, "Precision": 3, "Sanctified Judgement": 3, "Improved Judgement": 2, "Deflection": 5, "Shield Specialization": 2, "Shieldsworn": 1, "Swift Judgement": 1, "Iron Creed": 3, "Divine Strength": 5}, "poj": {"Improved Seals": 3, "Templar's Bulwark": 1, "Redoubt": 5, "Reckoning": 5, "Holy Shield": 1, "Toughness": 2, "Sacred Duty": 2, "Improved Righteous Fury": 3, "Anticipation": 2, "Precision": 3, "Pursuit of Justice": 2, "Sanctified Judgement": 3, "Improved Judgement": 2, "Deflection": 5, "Shield Specialization": 2, "Shieldsworn": 1, "Swift Judgement": 1, "Iron Creed": 3, "Divine Strength": 5}, "shock": {"Holy Shock": 1, "Divine Precision": 2, "Divine Favor": 1, "Purifying Power": 2, "Divine Intellect": 5, "Improved Seals": 5, "Templar's Bulwark": 1, "Redoubt": 5, "Holy Shield": 1, "Improved Righteous Fury": 3, "Precision": 3, "Sanctified Judgement": 3, "Holy Conduit": 2, "Benediction": 5, "Reverence": 2, "Consecrated Ground": 1, "Infusion of Light": 1, "Shield Specialization": 2, "Swift Judgement": 1, "Divine Strength": 5}};
const O = {"sa": [["Redoubt", 5], ["Sacred Duty", 2], ["Precision", 3], ["Templar's Bulwark", 1], ["Toughness", 2], ["Shield Specialization", 2], ["Anticipation", 5], ["Improved Righteous Fury", 3], ["Swift Judgement", 1], ["Holy Shield", 1], ["Reckoning", 5], ["Iron Creed", 3], ["Shieldsworn", 1], ["Deflection", 5], ["Sanctified Judgement", 3], ["Conviction", 3], ["Improved Judgement", 2], ["Pursuit of Justice", 2], ["Sacred Arbiter", 1], ["Toughness", 1]], "is": [["Redoubt", 5], ["Precision", 3], ["Sacred Duty", 2], ["Templar's Bulwark", 1], ["Shield Specialization", 2], ["Toughness", 2], ["Anticipation", 2], ["Improved Righteous Fury", 3], ["Swift Judgement", 1], ["Holy Shield", 1], ["Reckoning", 5], ["Iron Creed", 3], ["Shieldsworn", 1], ["Divine Strength", 5], ["Improved Seals", 5], ["Deflection", 5], ["Sanctified Judgement", 3], ["Improved Judgement", 2]], "poj": [["Redoubt", 5], ["Precision", 3], ["Sacred Duty", 2], ["Templar's Bulwark", 1], ["Shield Specialization", 2], ["Toughness", 2], ["Anticipation", 2], ["Improved Righteous Fury", 3], ["Swift Judgement", 1], ["Holy Shield", 1], ["Reckoning", 5], ["Iron Creed", 3], ["Shieldsworn", 1], ["Divine Strength", 5], ["Improved Seals", 2], ["Deflection", 5], ["Sanctified Judgement", 3], ["Improved Seals", 1], ["Improved Judgement", 2], ["Pursuit of Justice", 2]], "shock": [["Redoubt", 5], ["Precision", 3], ["Divine Intellect", 5], ["Shield Specialization", 2], ["Templar's Bulwark", 1], ["Swift Judgement", 1], ["Improved Righteous Fury", 3], ["Holy Shield", 1], ["Divine Strength", 5], ["Improved Seals", 5], ["Holy Conduit", 2], ["Reverence", 2], ["Purifying Power", 2], ["Divine Favor", 1], ["Divine Precision", 2], ["Infusion of Light", 1], ["Holy Shock", 1], ["Consecrated Ground", 1], ["Benediction", 5], ["Sanctified Judgement", 3]]};
const PW = {
 "Anticipation": ["core", "+20 Defense. 5/5 helps reach 440 Defense, where bosses can no longer critically hit you."],
 "Benediction": ["flex", "Instant spells cost 10% less mana."],
 "Consecrated Ground": ["core", "+10% Holy spell damage against enemies in your Consecration. The AoE reason to pick Shock Prot."],
 "Conviction": ["core", "+6% critical chance. Part of the Retribution row that all adds threat. Without a warrior for Demoralizing Shout, Method suggests moving these 3 points to Vindication."],
 "Deflection": ["core", "+5% parry chance, so fewer hits land on you."],
 "Divine Favor": ["flex", "A path talent on the way to Holy Shock."],
 "Divine Intellect": ["core", "+10% Intellect: a bigger mana pool for a mana-hungry build."],
 "Divine Precision": ["core", "+8% hit with Holy spells."],
 "Divine Strength": ["flex", "+10% Strength. The path to Improved Seals."],
 "Holy Conduit": ["core", "Consecration, Holy Wrath, Exorcism and Hammer of Wrath cost 40% less mana."],
 "Holy Shield": ["core", "+30% block for 10 sec, Holy damage on every block with extra threat, 4 charges. Your main active threat and mitigation."],
 "Holy Shock": ["core", "Instant Holy damage on a 10 sec cooldown for snap threat."],
 "Improved Judgement": ["core", "Judgement every 8 sec instead of 10. More threat and a faster taunt."],
 "Improved Righteous Fury": ["core", "12% less damage taken while Righteous Fury is active. One of the must-have talents."],
 "Improved Seals": ["core", "+15% seal and Judgement damage at 5 points, so more threat from every swing."],
 "Infusion of Light": ["flex", "A path point to Holy Shock."],
 "Iron Creed": ["core", "Holy Strike makes 30% more threat and, with Righteous Fury, cuts your damage taken by 6% for 6 sec."],
 "Precision": ["core", "+3% hit. With an 8% hit cap in Forever, free hit is too good to skip."],
 "Purifying Power": ["flex", "Shorter Exorcism and Holy Wrath cooldowns: strong against Undead and Demons."],
 "Pursuit of Justice": ["core", "+15% movement speed. Your only mobility talent."],
 "Reckoning": ["core", "Blocks (40%) and critical hits against you (100%) store extra attacks, up to 4. Each one also triggers your seal."],
 "Redoubt": ["core", "Melee hits on you can give 30% more block chance for 10 sec or 5 blocks. More blocks means more Holy Shield and Reckoning."],
 "Reverence": ["core", "30% of your mana regeneration continues while casting. Shock Prot needs the mana."],
 "Sacred Arbiter": ["core", "Holy Strike does 20% more damage and refreshes all your Judgements."],
 "Sacred Duty": ["core", "1 min off Divine Shield, Divine Protection and Templar's Bulwark, and a shorter Forbearance."],
 "Sanctified Judgement": ["core", "Judgement returns 60% of the seal's mana cost."],
 "Shield Specialization": ["core", "Your shield absorbs 30% more, and blocks restore 4% of your maximum mana (once every 3 sec)."],
 "Shieldsworn": ["core", "The Protection capstone: Holy Strike every 6 sec, it triggers Holy Shield and Shield Specialization without using charges, and lets you block spells for 6 sec."],
 "Swift Judgement": ["core", "A second Judgement on its own 1 min cooldown. A backup taunt if Judgement of Fury is resisted."],
 "Templar's Bulwark": ["core", "An absorb equal to your full health for 8 sec. Your big defensive cooldown."],
 "Toughness": ["core", "+10% armor from items."]
};
const W = t => Object.fromEntries(Object.keys(t).map(n => [n, PW[n]]));
module.exports = {
 cls: "paladin", spec: "Protection", slug: "protection", tree: 1, role: "Tank",
 blurb: "A plate tank that holds threat with Holy damage. Seal of Fury, Holy Shield and Consecration carry both tanking and big solo pulls.",
 difficulty: 2,
 strengths: ["Huge AoE threat and damage from Consecration", "Heals itself between and during pulls", "Shieldsworn lets Holy Strike trigger Holy Shield damage and mana returns"],
 weaknesses: ["Runs on mana: every pull is planned around it", "Weak against casters and stuns", "Needs blocks to keep mana flowing"],
 activities: [{
  id: "aoe-farming", name: "AoE Gold Farming", format: "farm", verified: "2026-12-21", patch: "1.60.1", level: "42 to 60",
  title: "Protection Paladin AoE Farming Build and Guide",
  desc: "The Protection Paladin AoE gold farming build for WoW Forever: talents level by level, the pull, Consecration and Holy Shield timing, mana from blocks, defensives and where the build fails.",
  intro: "Gather a pack of melee mobs, put your back to a wall and let blocks do the work. Every block can return mana, deal Holy damage and store an extra swing, while [[Seal of Light]] and its Judgement heal you as you hit. This guide is for clearing packs for gold, not for raid tanking.",
  builds: [{
   id: "seal-of-light", name: "AoE Farming Prot", def: true, levels: "10 to 60", diff: 2,
   summary: "Deep Protection for blocks, avoidance and damage reduction, Holy for heals you can cast while being hit and a cheaper Consecration, and 5 points of parry.",
   pros: ["Very hard to kill against melee packs", "Mana comes back from blocks, so pulls can chain", "Self heals keep going while you are hit"],
   cons: ["No Pursuit of Justice, so you travel slower", "Casters and stuns still hurt", "Shields lose durability fast: carry a spare"],
   talents: {"Spiritual Focus":5,"Healing Light":3,"Reverence":2,"Holy Conduit":2,"Divine Favor":1,
    "Redoubt":5,"Precision":3,"Sacred Duty":2,"Templar's Bulwark":1,"Shield Specialization":2,"Toughness":5,"Improved Righteous Fury":3,"Anticipation":5,"Holy Shield":1,"Reckoning":2,"Iron Creed":3,"Shieldsworn":1,
    "Deflection":5},
   order: [["Redoubt",5],["Sacred Duty",2],["Precision",3],["Shield Specialization",2],["Toughness",5],["Templar's Bulwark",1],["Improved Righteous Fury",3],["Anticipation",5],["Reckoning",2],["Holy Shield",1],["Iron Creed",3],["Shieldsworn",1],["Spiritual Focus",5],["Reverence",2],["Healing Light",3],["Holy Conduit",2],["Divine Favor",1],["Deflection",5]],
   milestones: {10: "Redoubt starts your block chance procs.", 20: "Shield Specialization: blocks now return mana.", 27: "Templar's Bulwark: your big emergency shield.", 38: "Holy Shield: the pull's main block tool.", 42: "Shieldsworn: Holy Strike triggers Holy Shield and Shield Specialization every 6 sec. The build is now complete for farming.", 55: "Divine Favor: a guaranteed critical heal on demand."},
   why: {
    "Redoubt": ["core", "Being hit can raise your block chance by 30% for 10 sec. More blocks means more mana from Shield Specialization and more Reckoning swings."],
    "Precision": ["core", "3% hit so Holy Strike and Judgement land. A miss on a pull is lost threat and lost mana return."],
    "Sacred Duty": ["core", "Cuts Templar's Bulwark, Divine Shield and Divine Protection by 60 sec and Forbearance by 10 sec, so your emergency buttons come back sooner."],
    "Templar's Bulwark": ["core", "An absorb equal to your maximum health for 8 sec. Press it before a pull goes wrong, not after."],
    "Shield Specialization": ["core", "Every block can restore 4% of your maximum mana, at most once every 3 sec. This is the build's main mana source."],
    "Toughness": ["core", "+10% armor from items. Most of your incoming damage is physical."],
    "Improved Righteous Fury": ["core", "12% less damage taken while Righteous Fury is on. Keep Righteous Fury up even when you are alone."],
    "Anticipation": ["core", "+20 Defense: more dodge, block and parry, and fewer critical hits against you."],
    "Holy Shield": ["core", "+30% block for 10 sec or 4 blocks, with Holy damage on every block. Feeds Shield Specialization and Reckoning."],
    "Reckoning": ["flex", "Blocks can store extra attacks. Two points are enough here because the points above it matter more.", "More points if you have spare ones later; they add damage, not safety."],
    "Iron Creed": ["core", "With Righteous Fury on, each Holy Strike gives 6% less damage taken for 6 sec. Shieldsworn puts Holy Strike on a 6 sec cooldown, so it can stay up."],
    "Shieldsworn": ["core", "The capstone: Holy Strike every 6 sec, struck with your shield, triggering Holy Shield damage and Shield Specialization without spending charges. It also lets you block spells for 6 sec."],
    "Spiritual Focus": ["core", "Flash of Light and Holy Light keep a 70% chance not to be pushed back while you are hit. This is what makes healing inside a pack possible."],
    "Reverence": ["core", "30% of your mana regeneration keeps going while you cast."],
    "Healing Light": ["core", "+12% healing from Holy Light and Flash of Light."],
    "Holy Conduit": ["core", "Consecration, Exorcism, Holy Wrath and Hammer of Wrath cost 40% less mana. Consecration is your most expensive button."],
    "Divine Favor": ["flex", "Next Holy Light or Flash of Light is a guaranteed critical heal. Use it when a pull turns bad."],
    "Deflection": ["core", "+5% parry. More avoided hits on a pack of melee mobs."]
   },
   respec: "This is a farming build. For dungeon or raid tanking, a standard Protection build takes Pursuit of Justice and the Retribution tree instead of the Holy points."
  }],
  sections: [
   {id: "setup", t: "Before the Pull", type: "steps", q: 1, items: [
    {a: "Righteous Fury", t: "Always on, even solo. Improved Righteous Fury and Iron Creed only reduce damage while it is active."},
    {a: "Retribution Aura", t: "Every mob that hits you takes Holy damage, which adds up fast on a big pack."},
    {a: "Seal of Light", t: "Your seal for the whole pull. Your swings can heal you, and its Judgement lets your hits on the judged mob heal you too."},
    {a: "Blessing of Wisdom", t: "Mana is the limit on every pull, so take the mana blessing on yourself."},
    {t: "Start every pull with high mana. Drink before you pull, not halfway through it."}
   ]},
   {id: "pull", t: "The Pull", type: "steps", q: 1, items: [
    {t: "Gather melee mobs into one pack, then stand with your back to a wall or in a corner."},
    {a: "Judgement", t: "Judge the first mob to put Judgement of Light on it, then keep swinging to refresh it."},
    {a: "Consecration", t: "Drop it under the pack once they are all on you. Only the first 4 enemies take the full damage."},
    {a: "Holy Shield", t: "Cast it once the whole pack is hitting you, so all 4 charges are spent on blocks that pay you back."},
    {a: "Holy Strike", t: "On cooldown. With Shieldsworn it triggers Holy Shield damage and Shield Specialization mana without using charges."}
   ]},
   {id: "prio", t: "Pack Priority", type: "prio", q: 1, items: [
    {a: "Seal of Light", w: "Seal missing", t: "Recast it. The seal lasts 30 sec."},
    {a: "Holy Strike", w: "Ready", t: "Every 6 sec with Shieldsworn. It keeps Iron Creed up and triggers your block effects."},
    {a: "Consecration", w: "Pack on you and mana above about a third", t: "Your main damage. Recast when it ends if mana allows."},
    {a: "Holy Shield", w: "Charges gone", t: "Recast for more blocks, more mana and more Reckoning swings."},
    {a: "Judgement", w: "Ready", t: "Keep Judgement of Light on your target."}
   ]},
   {id: "mana", t: "Mana", type: "list", items: [
    {a: "Shield Specialization", t: "Each block can return 4% of your maximum mana once every 3 sec. No blocks, no mana: this is why you face the pack."},
    {a: "Holy Conduit", t: "Consecration costs 40% less. Still the button that empties you, so skip a recast when mana is low."},
    {a: "Seal of Wisdom", t: "Switch to it when mana runs low. Its swings and its Judgement can restore mana."},
    {a: "Reverence", t: "30% of your regeneration continues while you cast heals."},
    {t: "End the pull before you are empty. A pull that runs dry ends with you drinking or dead."}
   ]},
   {id: "def", t: "Defensives and Healing", type: "cards", q: 1, items: [
    {t: "The pack is bigger than planned", a: ["Templar's Bulwark"], x: "An absorb equal to your maximum health for 8 sec. Press it early, before your health drops."},
    {t: "You are dropping fast", a: ["Divine Favor", "Holy Light"], x: "Divine Favor, then Holy Light, for a guaranteed critical heal. Spiritual Focus keeps the cast from being pushed back most of the time."},
    {t: "Small top-ups", a: ["Flash of Light"], x: "Cheap and quick. Use it while Consecration and Holy Shield do the damage."},
    {t: "Everything has gone wrong", a: ["Divine Shield"], x: "Immune to all damage for 12 sec, but you deal half damage. Heal up inside it. It shares Forbearance with Templar's Bulwark and Divine Protection, so you cannot chain them."},
    {t: "Last resort", a: ["Lay on Hands"], x: "Heals you to full but drains all your mana. It has a 20 min cooldown."}
   ]},
   {id: "gear", t: "Gear and Stats", type: "stats", items: [
    {t: "Defense, block, dodge and parry", x: "Avoidance first. Every block also feeds your mana and Reckoning."},
    {t: "Armor", x: "Most of the damage on a melee pack is physical. Toughness adds 10% to item armor."},
    {t: "Spell power", x: "Raises Consecration, Holy Shield, Retribution Aura and your heals."},
    {t: "Stamina and Intellect", x: "Enough to survive a spike and to fund a full pull."}
   ], note: "Carry a spare shield or repair often: shields wear out quickly on big pulls. A weapon chain stops disarms, and Free Action Potions help against mobs that stun."},
   {id: "where", t: "Where It Works and Where It Fails", type: "list", items: [
    {t: "Best on packs of melee humanoids and beasts at or below your level, which can be gathered and do not flee."},
    {t: "Weak against casters: you only block spells for 6 sec after each Holy Strike, and spell hits do not give mana back."},
    {t: "Weak against stuns and disarms: a stunned or disarmed paladin cannot block, strike or heal."},
    {t: "Never let mobs get behind you. You cannot block, dodge or parry attacks from behind."},
    {t: "Higher-level elites hit too hard to sustain. Start with normal mobs and grow the pulls."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Farming without Righteous Fury", x: "Improved Righteous Fury and Iron Creed only work while it is on. Together that is about 17% less damage taken."},
    {t: "Casting Holy Shield before the pack arrives", x: "Charges run out on the first mobs. Cast it once everything is on you."},
    {t: "Spamming Consecration at low mana", x: "It is the most expensive button. Keep enough mana for a heal."},
    {t: "Pulling casters into a melee pack", x: "They hit through your blocks. Pull them separately or skip them."},
    {t: "Using Divine Shield right after Templar's Bulwark", x: "Both apply Forbearance. Plan which one this pull gets."}
   ]}
  ],
  links: [["bis/paladin/protection", "Protection Paladin BiS Gear"], ["ench/paladin/protection", "Protection Paladin Enchants"], ["classes/paladin/protection", "Protection Paladin Gold Farms"], ["atlas", "Gold Farming Map"]],
  sources: [
   ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/paladin", "2026-12-21"],
   ["Mobalytics: Paladin AoE farming build", "https://mobalytics.gg/wow-forever/profile/jampanos-lz7ohi/classes/paladin-aoe-farming", "2026-12-17"],
   ["kami-labs: Protection Paladin AoE farming", "https://kami-labs.fr/en/wow-forever/farm-aoe-paladin-protection-wow-forever/", "2026-12-01"],
   ["Icy Veins: Protection Paladin leveling and talents", "https://www.icy-veins.com/wow-forever/protection-paladin-leveling", "2026-11-16"],
   ["Wowhead: Protection Paladin talent builds", "https://www.wowhead.com/forever/guide/classes/paladin/protection/talent-builds-pve-tank", "2026-12"]
  ]
 }, {
  id: "raiding", name: "Raid Tanking", format: "tank", verified: "2026-12-31", patch: "1.60.1", level: "60",
  title: "Protection Paladin Raid Tank Build and Rotation",
  desc: "The Protection Paladin raid tank build and threat rotation for WoW Forever: Shieldsworn builds explained, Seal of Fury, Holy Shield, Judgement taunts, Consecration, Reckoning and cooldowns.",
  intro: "Protection Paladin builds threat mostly through passive and reflected Holy damage: your seal on every swing, Holy Shield and Reckoning on blocks, and Consecration. There is no proc chain to track, just a short priority list with plenty of free time for blessings and Cleanse.",
  builds: [{
   id: "sacred-arbiter", name: "Standard Prot: Sacred Arbiter", def: true, levels: "60", diff: 2,
   summary: "35 points in Protection for Holy Shield, Reckoning, Iron Creed and Shieldsworn, 16 in Retribution for Precision's partner talents, Sacred Arbiter and Pursuit of Justice.",
   pros: ["Every Holy Strike talent", "Pursuit of Justice for movement", "5/5 Anticipation for the 440 Defense goal"],
   cons: ["No Improved Seals"],
   talents: T.sa, order: O.sa, why: W(T.sa)
  }, {
   id: "improved-seals", name: "Standard Prot: Improved Seals", levels: "60", diff: 2,
   summary: "The same Protection core, but Divine Strength and Improved Seals from Holy instead of Sacred Arbiter and Pursuit of Justice, with only 2 points in Anticipation.",
   pros: ["+15% seal and Judgement damage"],
   cons: ["Drops 3 points of Anticipation, so you need more Defense from gear", "No Pursuit of Justice"],
   talents: T.is, order: O.is, why: W(T.is)
  }, {
   id: "seals-poj", name: "Improved Seals and Pursuit of Justice", levels: "60", diff: 2,
   summary: "A middle ground: 3 points of Improved Seals and still Pursuit of Justice, with 2 points in Anticipation.",
   pros: ["Some seal damage and the movement speed"],
   cons: ["Needs Defense from gear"],
   talents: T.poj, order: O.poj, why: W(T.poj)
  }, {
   id: "shock-prot", name: "Shock Prot", levels: "60", diff: 3,
   summary: "22 points in Holy for Holy Shock and Consecrated Ground, 21 in Protection up to Holy Shield, 8 in Retribution. Trades Shieldsworn and mitigation for damage.",
   pros: ["More AoE damage from Consecrated Ground", "Holy Shock for snap threat"],
   cons: ["No Shieldsworn, Iron Creed or Pursuit of Justice", "The least mana efficient build: plan on mana potions and Dark Runes"],
   talents: T.shock, order: O.shock, why: W(T.shock)
  }],
  sections: [
   {id: "prepull", t: "Before the Pull", type: "steps", q: 1, items: [
    {a: "Righteous Fury", t: "Must be active, with over 5 minutes left. Improved Righteous Fury's damage reduction depends on it."},
    {a: "Retribution Aura", t: "The usual tanking aura: Holy damage to anything that hits your party."},
    {a: "Seal of Fury", t: "Your tanking seal. Each swing adds Holy damage and, with a shield, an absorb."},
    {a: "Holy Shield", t: "Cast it before the pull."},
    {a: "Judgement", t: "As soon as you are within 10 yards. Judgement of Fury is also your taunt."},
    {a: "Holy Strike", t: "On the pull, then Consecration, then the priority below."}
   ]},
   {id: "st", t: "Single-Target Threat Priority", type: "prio", q: 1, items: [
    {a: "Seal of Fury", w: "About to drop", t: "Seals last 30 sec. Never let it fall off."},
    {a: "Holy Shield", w: "Ready", t: "On cooldown. 30% more block, but only 4 charges."},
    {a: "Holy Shock", w: "Shock Prot only", t: "On cooldown."},
    {a: "Judgement", w: "Ready", t: "With Seal of Fury it taunts, so only use it when the target should be on you."},
    {a: "Holy Strike", w: "Ready", t: "For 6 sec you take 6% less damage and can block spells. It also triggers Holy Shield without using a charge."},
    {a: "Consecration", w: "Mana allows", t: "When mana is short, only use it if you need threat on several enemies."},
    {a: "Exorcism", w: "Undead and Demons", t: "When nothing above is ready."}
   ]},
   {id: "aoe", t: "AoE Threat Priority", type: "prio", q: 1, items: [
    {a: "Consecration", w: "Ready", t: "Top priority. Its full damage hits the first 4 enemies (they show the Consecration debuff)."},
    {a: "Holy Shield", w: "Ready", t: "Blocks against a pack mean Holy damage and Reckoning swings."},
    {a: "Seal of Fury", w: "About to drop", t: "Keep it up."},
    {a: "Judgement", w: "Taunting is safe", t: "Use it on enemies outside the first 4 of Consecration."},
    {a: "Holy Strike", w: "Ready", t: "Also on enemies Consecration isn't fully hitting."}
   ]},
   {id: "offtank", t: "When You Are Not the Active Tank", type: "list", items: [
    {a: "Seal of Righteousness", t: "Switch to it, or to Seal of Wisdom, when you are not the active tank. With Seal of Fury up, your Judgement would taunt the boss and break the tank swap."},
    {a: "Seal of Wisdom", t: "If no other paladin keeps Judgement of Wisdom up, judge it for the raid's mana."},
    {a: "Consecration", t: "Limit it when mana gets low."}
   ]},
   {id: "cds", t: "Cooldowns", type: "cards", q: 1, items: [
    {t: "Templar's Bulwark", a: ["Templar's Bulwark"], x: "An absorb equal to 100% of your maximum health for 8 sec. Use it before the big hit. It shares Forbearance with Divine Shield, Divine Protection and Blessing of Protection: 50 sec with your talent."},
    {t: "Swift Judgement", a: ["Swift Judgement"], x: "A second Judgement on its own 1 min cooldown. With Seal of Fury up it is a second taunt. Follow it with Holy Strike."},
    {t: "Divine Shield", a: ["Divine Shield"], x: "12 sec immune and removes debuffs, but the boss can turn to someone else. Have another tank ready, or save it for certain death."},
    {t: "Blessing of Protection", a: ["Blessing of Protection"], x: "Save someone who pulled threat from a physical enemy."}
   ]},
   {id: "tech", t: "Protection Paladin Tricks", type: "list", items: [
    {a: "Reckoning", t: "Reckoning stores up to 4 extra attacks, and each one also triggers your seal. Build stacks on trash before a boss, then unload them on the pull for big opening threat."},
    {a: "Divine Shield", t: "Bubble also clears stacking debuffs from a boss. Cancel it right after to keep threat."}
   ]},
   {id: "utility", t: "Utility in Free Globals", type: "list", items: [
    {a: "Blessing of Freedom", t: "Frees you or an ally from roots and slows."},
    {a: "Cleanse", t: "Removes 1 poison, 1 disease and 1 magic effect."}
   ]},
   {id: "stats", t: "Stats", type: "stats", items: [
    {t: "440 Defense", x: "120 from gear with 5/5 Anticipation. Bosses can't critically hit you anymore."},
    {t: "Stamina, then 5% hit from gear", x: "Precision gives the other 3%."},
    {t: "Expertise and spell power", x: "Then block chance and critical chance."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Seal of Fury while off-tanking", x: "Judgement of Fury taunts. Use Seal of Righteousness or Seal of Wisdom."},
    {t: "Letting Righteous Fury expire", x: "Threat and the 12% damage reduction go with it."},
    {t: "Consecration with no mana plan", x: "It is your most expensive spell. Watch your mana on long fights."},
    {t: "Thinking one Consecration holds 10 enemies", x: "Full damage only hits 4. Judge and Holy Strike the rest."}
   ]}
  ],
  links: [["bis/paladin/protection", "Protection Paladin BiS Gear"], ["ench/paladin/protection", "Protection Paladin Enchants"], ["cons/paladin", "Paladin Consumables"], ["raids/bd", "Barrow Deeps Raid Guide"], ["raids/hs", "Hyjal Summit Raid Guide"]],
  sources: [
   ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/paladin", "2026-12-21"],
   ["Method: Protection Paladin talents", "https://www.method.gg/wow-forever/class-guides/protection-paladin/talents", "2026-12-19"],
   ["Method: Protection Paladin rotation", "https://www.method.gg/wow-forever/class-guides/protection-paladin/rotation-and-playstyle", "2026-12-19"]
  ]
 }]
};
/* leveling (Method leveling guide, Nov 14: exact points + level order from its talent calculator) */
;(() => {const M = module.exports, W = {}; for (const a of M.activities) for (const b of a.builds) Object.assign(W, b.why);
 const pk = (t, x) => Object.fromEntries(Object.keys(t).map(n => [n, (x && x[n]) || W[n]]));
 const T = {"Benediction":5,"Sanctified Judgement":3,"Improved Judgement":2,"Pursuit of Justice":2,"Redoubt":5,"Divine Intellect":5,"Precision":3,"Templar's Bulwark":1,"Shield Specialization":2,"Swift Judgement":1,"Improved Righteous Fury":3,"Holy Shield":1,"Reckoning":5,"Iron Creed":3,"Toughness":1,"Shieldsworn":1,"Conviction":3,"Sacred Arbiter":1,"Anticipation":4};
 M.activities.push({
  id: "leveling", name: "Leveling", format: "level", verified: "2026-12-21", patch: "1.60.1", level: "10-60",
  title: "Protection Paladin Leveling Build and Talent Order",
  desc: "The Protection Paladin leveling build for WoW Forever: every talent point from level 10 to 60, Pursuit of Justice first, Holy Shield and Shieldsworn, and how to pull packs.",
  intro: "Dual Specialization unlocks at level 40 for 50 gold, so many Paladins level Retribution and add a Protection spec then. This build takes the same early Retribution mana talents and Pursuit of Justice, then goes Protection for Holy Shield, Reckoning and Shieldsworn. Divine Intellect replaces endgame talents like full Anticipation for more mana.",
  builds: [{
   id: "protection", name: "Protection Leveling Build", def: true, levels: "10-60", diff: 2, for: "Pulling packs and tanking dungeons",
   summary: "35 points in Protection for Redoubt, Holy Shield, Reckoning, Iron Creed and Shieldsworn, 16 in Retribution for Benediction, Pursuit of Justice and Conviction. Divine Intellect for mana while leveling.",
   pros: ["Pulls several mobs at once", "Ready to tank dungeons", "Very hard to kill"],
   cons: ["Slower on single mobs than Retribution", "Wants a shield with block value"],
   talents: T,
   order: [["Benediction",5],["Sanctified Judgement",3],["Improved Judgement",2],["Pursuit of Justice",2],["Redoubt",5],["Divine Intellect",5],["Precision",3],["Templar's Bulwark",1],["Shield Specialization",2],["Swift Judgement",1],["Improved Righteous Fury",3],["Holy Shield",1],["Reckoning",5],["Iron Creed",3],["Toughness",1],["Shieldsworn",1],["Conviction",3],["Sacred Arbiter",1],["Anticipation",4]],
   why: pk(T, {"Divine Intellect": ["core", "More Intellect for a bigger mana pool while leveling. Swap these points to Anticipation at 60 for raids."], "Anticipation": ["flex", "+16 Defense with 4 points; the leveling build keeps a point less."], "Toughness": ["flex", "+2% armor from items with 1 point."], "Benediction": ["core", "Your spells cost less mana, so you rest less."], "Pursuit of Justice": ["core", "+15% run speed. Huge while you travel between quests."]}),
   note: "Method's dual-spec example for leveling as Protection from level 40 (Nov 14). It skips some endgame talents for Divine Intellect; swap them back at 60."
  }],
  sections: [
   {id: "phases", t: "What to Press at Your Level", type: "phases", q: 1, items: [
    {from: 1, to: 19, t: "Seal, Judgement, Holy Strike", items: [
     {a: "Seal of Righteousness", t: "Keep it up until you learn Seal of Fury."},
     {a: "Judgement", lv: 4, t: "Whenever it is ready. It is off the global cooldown and keeps your Seal."},
     {a: "Holy Strike", lv: 6, t: "On cooldown."},
     {a: "Seal of Fury", lv: 10, t: "The tanking Seal: damage plus an absorb shield. Judging it taunts."},
     {a: "Righteous Fury", lv: 10, t: "More threat from Holy attacks. Keep it up when you tank a group."}
    ]},
    {from: 20, to: 60, t: "Consecration and Holy Shield", items: [
     {a: "Consecration", lv: 20, t: "On packs."},
     {a: "Holy Shield", lv: 42, t: "Keep it up while mobs hit you."},
     {a: "Judgement", t: "Whenever it is ready."},
     {a: "Holy Strike", t: "On cooldown. With Shieldsworn it also triggers Holy Shield."},
     {a: "Hammer of Wrath", lv: 44, t: "Finish a mob under 20% health."}
    ]}
   ]},
   {id: "aoe", tab: "AoE", t: "Pulling Packs", type: "list", q: 1, items: [
    {a: "Consecration", t: "Your pack damage and threat."},
    {a: "Holy Shield", t: "More blocks, and each block hits back with Holy damage."},
    {a: "Retribution Aura", t: "Damage back to every mob that hits you."},
    {a: "Templar's Bulwark", t: "An absorb shield equal to your health when a pull goes wrong."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Pulling one mob at a time", x: "The build is made for packs. Pull several and let Consecration and Holy Shield work."},
    {t: "No shield upgrade", x: "Shield Specialization and Holy Shield need blocks. Keep your shield up to date."}
   ]}
  ],
  links: [["rot/paladin/protection/raiding", "Protection Paladin Raid Build"], ["rot/paladin/protection/aoe-farming", "Protection Paladin AoE Farming"], ["rot/paladin/retribution/leveling", "Retribution Paladin Leveling"], ["classes/paladin", "Paladin Gold Guides"]],
  sources: [["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/paladin", "2026-12-21"], ["Method: Paladin leveling guide and talents", "https://www.method.gg/wow-forever/wow-forever-paladin-leveling-guide-and-talents", "2026-11-14"]]
 });})();

/* more published builds (Dec 21): calculator strings from guides dated Dec 20-21, decoded and checked by mkrot; sources credited as a web search */
;(() => {const M = module.exports, W = {}; for (const a of M.activities) for (const b of a.builds) Object.assign(W, b.why);
 Object.assign(W, require("../why/extra.js")["paladin"] || {});
 let P = null; try { P = require("../why/paladin.js") } catch (_) {}
 const pk = (t, x) => {const p = P ? P(t) : {}; return Object.fromEntries(Object.keys(t).map(n => [n, (x && x[n]) || W[n] || p[n]]))};
 const GS = ["Google search: published WoW Forever paladin builds", "https://www.google.com/search?q=wow+forever+paladin+talent+builds", "2026-12-21"];
 {const R = M.activities.find(x => x.id === "raiding"); const b = {id: "0-32-19", name: "0/32/19 Dungeon Build", levels: "60", diff: 2, for: "Dungeons and leveling",
   summary: "32 points in Protection for Holy Shield, Reckoning and Shieldsworn, 19 in Retribution for Benediction, Vindication and Pursuit of Justice.",
   pros: ["Benediction for mana", "Pursuit of Justice", "Vindication weakens mobs"], cons: ["No Anticipation or Deflection"],
   talents: {"Redoubt": 5, "Precision": 3, "Guardian's Favor": 2, "Sacred Duty": 2, "Templar's Bulwark": 1, "Shield Specialization": 2, "Toughness": 3, "Swift Judgement": 1, "Improved Righteous Fury": 3, "Holy Shield": 1, "Reckoning": 5, "Iron Creed": 3, "Shieldsworn": 1, "Benediction": 5, "Improved Judgement": 2, "Conviction": 3, "Sanctified Judgement": 3, "Vindication": 3, "Pursuit of Justice": 2, "Sacred Arbiter": 1},
   why: null, note: "Rotation with this build: Judgement and Holy Strike, Holy Shield, Swift Judgement, Exorcism, Hammer of Wrath. On packs, Consecration and Holy Shield first."}; b.why = pk(b.talents); b.def = true;
 M.activities.push({id: "dungeons", name: "Dungeons", format: R.format, verified: "2026-12-21", patch: "1.60.1", level: "60",
  title: "Protection Paladin Dungeon Tank Build", desc: "The Protection Paladin dungeon tank build for WoW Forever: Benediction, Vindication and Pursuit of Justice instead of raid defense, and how to tank packs.", intro: "Dungeon mobs hit softer than raid bosses, so these builds trade Anticipation and Deflection for mana and speed.",
  builds: [b], sections: R.sections.filter(s => ["prepull", "st", "aoe", "cds", "mistakes"].includes(s.id)).concat([]),
  links: R.links, sources: R.sources.concat([GS])});}
 {const A = M.activities.find(x => x.id === "dungeons"); const b = {id: "7-31-13", name: "7/31/13 Tank-First Build", levels: "60", diff: 2, for: "Dungeons, more mana and Strength",
   summary: "31 points in Protection, 13 in Retribution, 7 in Holy for Divine Strength and Divine Intellect.",
   pros: ["More Strength and Intellect", "Full Deflection"], cons: ["No Sanctified or Improved Judgement"],
   talents: {"Divine Strength": 5, "Reverence": 2, "Divine Intellect": 5, "Redoubt": 5, "Guardian's Favor": 2, "Sacred Duty": 2, "Templar's Bulwark": 1, "Shield Specialization": 2, "Swift Judgement": 1, "Improved Righteous Fury": 3, "Holy Shield": 1, "Reckoning": 5, "Iron Creed": 3, "Shieldsworn": 1, "Deflection": 5, "Benediction": 3, "Conviction": 3, "Pursuit of Justice": 2},
   why: null, note: "A tank-first variant of the dungeon build with Holy stat talents."}; b.why = pk(b.talents); A.builds.push(b); if (!A.sources.some(s => s[0] === GS[0])) A.sources = A.sources.concat([GS]);}
})();
