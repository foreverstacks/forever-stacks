// Protection Paladin: AoE gold farming. Verified 2026-12-21 against Forever client data (talents.json) and live tooltips.
// Build: 13/33/5 "Seal of Light" AoE farm build (Mobalytics Forever build page, updated Dec 17; same build on kami-labs, Dec 1).
// Level order: Mobalytics' 10-60 order, checked point by point by mkrot.js.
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
   id: "seal-of-light", name: "Protection Paladin AoE Farming Build", def: true, levels: "10 to 60", diff: 2,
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
 }]
};
