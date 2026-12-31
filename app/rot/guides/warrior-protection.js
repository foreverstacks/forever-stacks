// Protection Warrior: raid and dungeon tanking. Verified 2026-12-21 against Forever client data and live tooltips (talents.json),
// Method's Protection Warrior guide (Dec 14, builds "Standard Raid" and "Standard Dungeon", exact points and level order read from its
// talent calculator) and Icy Veins' Protection Warrior rotation page.
const why = {
 "Improved Rend": ["flex", "Needed to reach Deep Wounds and Impale. Rend is a damage filler when threat is safe."],
 "Deflection": ["core", "+1% parry per point. Parries also give Rage through Master of Defense and enable Revenge."],
 "Improved Tactical Mastery": ["flex", "Keep up to 25 Rage when you change stance, for example to open with Retaliation in Battle Stance."],
 "Deep Wounds": ["core", "Your critical hits make the target bleed for 60% of your weapon's average damage. With raid buffs you crit often."],
 "Anger Management": ["core", "1 Rage every 3 sec in combat."],
 "Impale": ["core", "+20% critical damage on your abilities, so Shield Slam and Revenge crits make more threat."],
 "Cruelty": ["core", "+1% critical chance per point. More crits, more Deep Wounds."],
 "Unbridled Wrath": ["core", "60% chance for 1 extra Rage when you hit with your weapon. Helps a lot when Rage is tight in dungeons."],
 "Enrage": ["core", "After being hit, a 30% chance of 10% more physical damage (25% after a critical hit) for 12 sec. Dungeon packs hit you constantly, so it is nearly always up."],
 "Piercing Howl": ["situational", "Dazes all enemies within 10 yards. Useful for runners and kiting in dungeons."],
 "Reckless Swings": ["flex", "Your next 4 swings give 5 extra Rage each, 15 sec cooldown, for 25% of your base health. A Rage boost on a fresh pull."],
 "Shield Specialization": ["core", "+5% block chance and 5 Rage every time you block. Your main Rage source while tanking."],
 "Improved Revenge": ["core", "Revenge does 60% more damage, and so more threat."],
 "Anticipation": ["core", "+20 Defense. Defense lowers how often you are hit and critically hit."],
 "Improved Thunder Clap": ["core", "Thunder Clap costs 6 less Rage. It is your main AoE threat in dungeons."],
 "Last Stand": ["core", "30% extra maximum health for 20 sec, 3 min cooldown. An emergency button."],
 "Master of Defense": ["core", "5 Rage every time you dodge or parry with a shield."],
 "Defiance": ["core", "+20% threat in Defensive Stance with a shield."],
 "Improved Shield Bash": ["situational", "Shield Bash also silences for 3 sec. Good against casters in dungeons."],
 "Vanguard": ["core", "Charge works in Defensive Stance (still only out of combat), so you can open a pull without a stance swap."],
 "Focused Rage": ["core", "Your offensive abilities cost less Rage."],
 "Improved Shield Wall": ["core", "Shield Wall cooldown drops by 11 min, from 15 min to 4 min. Your biggest defensive, far more often."],
 "Concussion Blow": ["flex", "A 5 sec stun. Needed to reach Bastion, and handy on dangerous adds."],
 "Bastion": ["core", "+10% damage with a shield equipped, so +10% threat."],
 "Shield Slam": ["core", "Your top threat button: 421 to 439 damage plus your block value, 6 sec cooldown, and a 50% chance to dispel 1 magic effect."]
};
why["Improved Bloodrage"] = ["flex", "Bloodrage gives 50% more Rage. More Rage on the pull when you are not being hit yet."];
const pick = t => Object.fromEntries(Object.keys(t).map(n => [n, why[n]]));
const raidTal = {"Shield Specialization":5,"Anticipation":5,"Improved Revenge":3,"Master of Defense":2,"Last Stand":1,"Defiance":3,"Vanguard":1,"Concussion Blow":1,"Improved Shield Wall":2,"Focused Rage":2,"Bastion":5,"Shield Slam":1,
 "Deflection":5,"Improved Rend":3,"Deep Wounds":3,"Impale":2,"Improved Tactical Mastery":3,"Anger Management":1,"Cruelty":3};
const dunTal = {"Cruelty":5,"Unbridled Wrath":5,"Enrage":5,"Piercing Howl":1,"Reckless Swings":1,
 "Shield Specialization":5,"Improved Revenge":3,"Improved Thunder Clap":3,"Master of Defense":2,"Defiance":3,"Last Stand":1,"Vanguard":1,"Improved Shield Bash":2,"Concussion Blow":1,"Focused Rage":3,"Improved Shield Wall":2,"Bastion":5,"Shield Slam":1,"Deflection":2};
const altTal = {"Deflection":4,"Cruelty":5,"Unbridled Wrath":5,"Enrage":5,"Shield Specialization":5,"Anticipation":5,"Improved Revenge":3,"Last Stand":1,"Master of Defense":2,"Defiance":3,"Vanguard":1,"Improved Shield Wall":2,"Concussion Blow":1,"Focused Rage":3,"Bastion":5,"Shield Slam":1};
const lvlTal = {"Cruelty":5,"Unbridled Wrath":5,"Enrage":5,"Deflection":5,"Shield Specialization":5,"Improved Revenge":3,"Improved Thunder Clap":3,"Master of Defense":2,"Last Stand":1,"Improved Bloodrage":2,"Vanguard":1,"Anticipation":4,"Concussion Blow":1,"Focused Rage":3,"Bastion":5,"Shield Slam":1};
const prepull = {id: "prepull", t: "Before the Pull", type: "steps", q: 1, items: [
    {a: "Bloodrage", t: "About 10 sec before the pull: 10 Rage now and 10 more over 10 sec."},
    {a: "Battle Shout", t: "Cast it just before the pull so you go in with the buff."},
    {a: "Defensive Stance", t: "10% less damage taken and 80% more threat. You tank in it all fight."},
    {a: "Charge", t: "With Vanguard you can Charge in Defensive Stance to open (out of combat only)."}
   ]};
const cds = {id: "cds", t: "Cooldowns", type: "cards", q: 1, items: [
 {t: "Shield Wall", a: ["Shield Wall"], x: "60% less damage taken for 12 sec. Defensive Stance with a shield. 4 min cooldown with Improved Shield Wall: plan it for the boss's hardest-hitting moments."},
 {t: "Last Stand", a: ["Last Stand"], x: "30% extra maximum health for 20 sec, 3 min cooldown. It doesn't reduce damage, it buys healers time. Use Shield Wall or Last Stand before a big hit, or both if you would die."},
 {t: "Retaliation", a: ["Retaliation"], x: "15 min cooldown. For a fast threat lead: swap to Battle Stance as you run in, cast it, swap back to Defensive Stance. The buff stays."},
 {t: "Recklessness", a: ["Recklessness"], x: "Big damage and threat, but you take 20% more damage. Berserker Stance, 30 min cooldown. Warn your healers first."}
]};
const stats = {id: "stats", t: "Stats", type: "stats", items: [
    {t: "Stamina and armor", x: "Your top stats in balanced tank gear."},
    {t: "Expertise to 6.5%, hit to 8%", x: "Fewer dodged, parried and missed attacks means steadier threat."},
    {t: "440 Defense is optional", x: "Shield Block takes care of most critical hits while it is up. 440 also covers you between uses, so save it for bosses that hit very hard. Then critical chance, Agility and Strength."}
   ]};
module.exports = {
 cls: "warrior", spec: "Protection", slug: "protection", tree: 2, role: "Tank",
 blurb: "A shield tank with the strongest defensive cooldowns in the game, built on Shield Slam, Revenge and Shield Block.",
 difficulty: 3,
 strengths: ["Shield Wall on a 4 min cooldown", "Strong single-target threat", "Steady, predictable damage taken"],
 weaknesses: ["Thunder Clap only hits 4 enemies, so AoE threat is weak", "Low damage when not tanking", "Rage-starved when not being hit"],
 activities: [{
  id: "raiding", name: "Raid Tanking", format: "tank", verified: "2026-12-31", patch: "1.60.1", level: "60",
  title: "Protection Warrior Raid Tank Build and Rotation",
  desc: "The Protection Warrior raid tank build and threat rotation for WoW Forever: talents explained, Shield Block and Revenge, Shield Slam priority, Sunder Armor, cooldowns and stats.",
  intro: "Protection is a priority list, not a fixed rotation. Shield Block keeps Revenge available, Shield Slam is your biggest threat, and Sunder Armor fills the gaps. In raids, buffs raise your critical chance, so this build takes Deep Wounds and Impale from Arms.",
  builds: [{
   id: "standard-raid", name: "Standard Raid", def: true, levels: "60", diff: 3,
   summary: "31 points in Protection for Shield Slam, Bastion and Improved Shield Wall, 17 in Arms for Deflection, Deep Wounds and Impale, 3 in Fury for Cruelty.",
   pros: ["Deep Wounds and Impale scale with raid buffs", "4 min Shield Wall", "All key threat talents"],
   cons: ["Skips Improved Thunder Clap and Improved Shield Bash, which matter more in dungeons"],
   talents: raidTal,
   order: [["Shield Specialization",5],["Anticipation",5],["Improved Revenge",3],["Master of Defense",2],["Last Stand",1],["Defiance",3],["Vanguard",1],["Concussion Blow",1],["Improved Shield Wall",2],["Focused Rage",2],["Bastion",5],["Shield Slam",1],["Deflection",5],["Improved Rend",3],["Improved Tactical Mastery",2],["Deep Wounds",3],["Improved Tactical Mastery",1],["Anger Management",1],["Impale",2],["Cruelty",3]],
   why: pick(raidTal)
  }, {
   id: "fury-raid", name: "4/15/32 Raid Build", levels: "60", diff: 3, for: "Raids where you take steady hits",
   summary: "32 points in Protection with full Anticipation, 15 in Fury for Cruelty, Unbridled Wrath and Enrage, 4 in Arms for Deflection, instead of Deep Wounds and Impale.",
   pros: ["More Rage from Unbridled Wrath and Enrage", "Full Anticipation"],
   cons: ["No Deep Wounds or Impale, so fewer crit-based threat bonuses"],
   talents: altTal,
   why: pick(altTal),
   note: "A calculator build from a guide dated Dec 21. Method's raid build above takes Deep Wounds and Impale instead; both are used."
  }],
  sections: [
   prepull,
   {id: "opener", tab: "Opener", t: "Boss Opener: Threat First", type: "steps", q: 1, items: [
    {a: "Shield Slam", t: "Right away, for fast threat."},
    {a: "Revenge", t: "Whenever it lights up."},
    {a: "Shield Block", t: "On top of your other attacks once the boss hits you. It is off the global cooldown."},
    {a: "Sunder Armor", t: "If assigned: build 5 stacks in between."},
    {a: ["Thunder Clap", "Demoralizing Shout"], t: "If assigned: add them once the 5 stacks are up."}
   ]},
   {id: "st", t: "Single-Target Threat Priority", type: "prio", q: 1, items: [
    {a: "Battle Shout", w: "Under 5 sec left", t: "Keep it up."},
    {a: "Sunder Armor", w: "If assigned", t: "Keep 5 stacks up, and refresh them when they have under 5 sec left. It lowers armor and makes threat.", x: "All Warriors share the same 5 stacks. Faerie Fire and Curse of Recklessness are smaller armor debuffs that work alongside Sunder Armor. They do not replace it."},
    {a: "Demoralizing Shout", w: "If assigned", t: "Keep it up on the boss."},
    {a: "Shield Block", w: "The boss is hitting you", t: "Off the global cooldown, so press it on top of your other attacks. Blocks give Rage and open Revenge. It only helps against attacks you can block."},
    {a: "Revenge", w: "Usable", t: "After a block, dodge or parry. Cheap and strong threat."},
    {a: "Shield Slam", w: "Ready", t: "On cooldown. Keep 20 Rage for it as it comes back."},
    {a: "Thunder Clap", w: "If assigned", t: "Keep it on the boss. It slows attacks by 20%."},
    {a: "Sunder Armor", w: "Filler", t: "Press it between the attacks above. It still makes threat at 5 stacks."},
    {a: "Heroic Strike", w: "Above about 40 Rage", t: "Extra Rage only. Always keep enough for Shield Block, Revenge and Shield Slam."}
   ]},
   {id: "rend", t: "When Threat Is Safe", type: "text", items: [
    {t: "[[Rend]] does more damage than [[Sunder Armor]] but less threat per Rage. When you have a clear threat lead, keep Rend up in place of a filler Sunder."}
   ]},
   {id: "aoe", t: "Adds and Multiple Targets", type: "prio", q: 1, items: [
    {a: "Thunder Clap", w: "Ready", t: "Use it early. It hits up to 4 enemies, so spread your other attacks over the rest."},
    {a: "Shield Block", w: "Enemies are hitting you", t: "On top of your attacks. Blocks give Rage and open Revenge."},
    {a: "Revenge", w: "Usable", t: "On the enemy that needs threat."},
    {a: "Shield Slam", w: "Ready", t: "On the main target or the enemy you are about to lose."},
    {a: "Demoralizing Shout", w: "Not on the pack", t: "Less damage from every enemy in 10 yards."},
    {a: "Cleave", w: "Above about 50 Rage", t: "Replaces Heroic Strike with 2 or more enemies close."}
   ]},
   cds,
   {id: "taunt", t: "Taunts and Tank Swaps", type: "list", items: [
    {a: "Taunt", t: "Pulls a target back to you, unless it is already on you. 8 sec cooldown. It can miss, so follow it with Shield Slam."},
    {a: "Mocking Blow", t: "A backup taunt for 6 sec in Battle Stance, 2 min cooldown."},
    {a: "Challenging Shout", t: "All enemies within 10 yards attack you for 6 sec. 10 min cooldown, for emergencies."},
    {a: "Shield Slam", t: "As the off-tank, save Rage for it after your Taunt. Hold back if you get close to the other tank's threat, but some bosses need you second."}
   ]},
   stats,
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Forgetting Shield Block", x: "It is off the global cooldown. Without it you get less Rage and fewer Revenges."},
    {t: "Heroic Strike with no Rage left for Shield Block", x: "Fewer blocks means less Rage and more damage taken. Keep 10 Rage for Shield Block and 20 for Shield Slam."},
    {t: "Saving Shield Wall all night", x: "It is a 4 min cooldown with the talent. Use it on every big hit window."},
    {t: "Thinking Last Stand reduces damage", x: "It only adds health. Use Shield Wall for damage reduction."}
   ]}
  ],
  links: [["bis/warrior/protection", "Protection Warrior BiS Gear"], ["ench/warrior/protection", "Protection Warrior Enchants"], ["cons/warrior", "Warrior Consumables"], ["raids/bd", "Barrow Deeps Raid Guide"], ["raids/hs", "Hyjal Summit Raid Guide"]],
  sources: [
   ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/warrior", "2026-12-21"],
   ["Method: Protection Warrior talents", "https://www.method.gg/wow-forever/class-guides/protection-warrior/talents", "2026-12-14"],
   ["Method: Protection Warrior rotation", "https://www.method.gg/wow-forever/class-guides/protection-warrior/rotation-and-playstyle", "2026-12-14"],
   ["Icy Veins: Protection Warrior rotation", "https://www.icy-veins.com/wow-forever/protection-warrior-tank-pve-rotation-cooldowns-abilities", "2026-11-04"]
  ]
 }, {
  id: "dungeons", name: "Dungeon Tanking", format: "tank", verified: "2026-12-21", patch: "1.60.1", level: "60",
  title: "Protection Warrior Dungeon Tank Build and Rotation",
  desc: "The Protection Warrior dungeon tank build and AoE threat rotation for WoW Forever: talents explained, Thunder Clap pulls, Shield Block and Revenge, interrupts and cooldowns.",
  intro: "Dungeon pulls have more enemies hitting you, so this build goes into Fury for Enrage and Unbridled Wrath, and picks up Improved Thunder Clap and Improved Shield Bash for packs and casters.",
  builds: [{
   id: "standard-dungeon", name: "Standard Dungeon", def: true, levels: "60", diff: 3,
   summary: "32 points in Protection with Improved Thunder Clap and Improved Shield Bash, 17 in Fury for Cruelty, Unbridled Wrath, Enrage and Piercing Howl, 2 in Arms for Deflection.",
   pros: ["Enrage is nearly always up on packs", "Cheaper Thunder Clap", "Shield Bash silences casters"],
   cons: ["No Deep Wounds or Impale, so lower raid threat"],
   talents: dunTal,
   order: [["Cruelty",5],["Unbridled Wrath",5],["Enrage",5],["Shield Specialization",5],["Improved Revenge",3],["Improved Thunder Clap",3],["Master of Defense",2],["Defiance",3],["Last Stand",1],["Vanguard",1],["Improved Shield Bash",2],["Concussion Blow",1],["Focused Rage",2],["Improved Shield Wall",2],["Bastion",5],["Shield Slam",1],["Piercing Howl",1],["Focused Rage",1],["Deflection",2],["Reckless Swings",1]],
   why: pick(dunTal)
  }],
  sections: [
   prepull,
   {id: "aoe", t: "Pack Threat Priority", type: "prio", q: 1, items: [
    {a: "Shield Block", w: "Ready", t: "Off the global cooldown. Press it whenever it is up."},
    {a: "Thunder Clap", w: "Ready", t: "Your main pack threat. Hits up to 4 enemies, so for bigger packs tab-target the rest."},
    {a: "Revenge", w: "Usable", t: "On an enemy that needs threat."},
    {a: "Shield Slam", w: "Ready", t: "On the main target or a loose enemy."},
    {a: "Sunder Armor", w: "Filler", t: "Spread it across enemies between other attacks."},
    {a: "Demoralizing Shout", w: "Not on the pack", t: "Less damage from every enemy in 10 yards."},
    {a: "Cleave", w: "Above about 50 Rage", t: "With 2 or more enemies close."}
   ]},
   {id: "utility", t: "Control in Dungeons", type: "list", items: [
    {a: "Shield Bash", t: "Interrupts a cast and silences for 3 sec with Improved Shield Bash. 12 sec cooldown."},
    {a: "Concussion Blow", t: "5 sec stun on a dangerous enemy, 45 sec cooldown."},
    {a: "Piercing Howl", t: "Slows every enemy within 10 yards, good for runners."},
    {a: "Challenging Shout", t: "Pulls a whole loose pack onto you for 6 sec."}
   ]},
   cds,
   stats,
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Expecting one Thunder Clap to hold a big pack", x: "It hits 4 enemies. Tab-target and Sunder the rest."},
    {t: "Letting casters free-cast", x: "Shield Bash silences them, then they come to you."},
    {t: "Pulling with no Rage", x: "Bloodrage before the pull and Charge in."}
   ]}
  ],
  links: [["bis/warrior/protection", "Protection Warrior BiS Gear"], ["ench/warrior/protection", "Protection Warrior Enchants"], ["cons/warrior", "Warrior Consumables"]],
  sources: [
   ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/warrior", "2026-12-21"],
   ["Method: Protection Warrior talents", "https://www.method.gg/wow-forever/class-guides/protection-warrior/talents", "2026-12-14"],
   ["Method: Protection Warrior rotation", "https://www.method.gg/wow-forever/class-guides/protection-warrior/rotation-and-playstyle", "2026-12-14"],
   ["Icy Veins: Protection Warrior rotation", "https://www.icy-veins.com/wow-forever/protection-warrior-tank-pve-rotation-cooldowns-abilities", "2026-11-04"]
  ]
 }, {
  id: "leveling", name: "Leveling", format: "level", verified: "2026-12-21", patch: "1.60.1", level: "10-60",
  title: "Protection Warrior Leveling Build and Talent Order",
  desc: "The Protection Warrior leveling build for WoW Forever: Method's solo grinding build with every point from level 10 to 60, Shield Specialization first, and what to press while you level.",
  intro: "Leveling as Protection is slow but very safe: a shield, Shield Block and Revenge let you pull several mobs at once and rarely die. Method recommends it for solo grinding.",
  builds: [{
   id: "protection", name: "Protection Leveling Build", def: true, levels: "10-60", diff: 2, for: "Solo leveling and grinding",
   summary: "31 points in Protection for Shield Specialization, Improved Revenge, Bastion and Shield Slam, then 15 in Fury for Cruelty, Unbridled Wrath and Enrage, and 5 in Arms for Deflection.",
   pros: ["Very safe: pull several mobs at once", "Rage from blocks and parries", "Ready to tank dungeons"],
   cons: ["Lower damage than Fury or Arms", "Needs a good one-hander and shield"],
   talents: lvlTal,
   order: [["Shield Specialization",5],["Improved Revenge",3],["Improved Thunder Clap",2],["Master of Defense",2],["Last Stand",1],["Improved Thunder Clap",1],["Improved Bloodrage",1],["Vanguard",1],["Improved Bloodrage",1],["Anticipation",3],["Concussion Blow",1],["Focused Rage",3],["Anticipation",1],["Bastion",5],["Shield Slam",1],["Cruelty",5],["Unbridled Wrath",5],["Enrage",5],["Deflection",5]],
   why: pick(lvlTal),
   note: "Exact points and level order from Method's leveling guide calculator (\"Protection Build\", for solo leveling and grinding)."
  }],
  sections: [
   {id: "phases", t: "What to Press at Your Level", type: "phases", q: 1, items: [
    {from: 1, to: 9, t: "Before Defensive Stance", items: [
     {a: "Charge", lv: 4, t: "Open every pull."},
     {a: "Rend", lv: 4, t: "On mobs that live for most of its 21 sec."},
     {a: "Heroic Strike", t: "With spare Rage."}
    ]},
    {from: 10, to: 39, t: "Shield and Defensive Stance", items: [
     {a: "Defensive Stance", lv: 10, t: "Fight in it with a shield."},
     {a: "Shield Block", lv: 16, t: "On cooldown, so Revenge is ready more often."},
     {a: "Revenge", lv: 14, t: "Whenever it lights up."},
     {a: "Thunder Clap", lv: 6, t: "On 2 or more mobs."},
     {a: "Victory Rush", lv: 20, t: "After each kill, for the heal."}
    ]},
    {from: 40, to: 60, t: "Shield Slam", items: [
     {a: "Shield Slam", lv: 40, t: "On cooldown. Your biggest hit."},
     {a: "Revenge", t: "Whenever it lights up."},
     {a: "Shield Block", t: "On cooldown."},
     {a: "Thunder Clap", t: "On packs."}
    ]}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Pulling one mob at a time", x: "Protection is at its best on 2 or 3 mobs."},
    {t: "Forgetting Shield Block", x: "Fewer blocks means less Rage and fewer Revenges."}
   ]}
  ],
  links: [["bis/warrior/protection", "Protection Warrior BiS Gear"], ["classes/warrior", "Warrior Gold Guides"]],
  sources: [
   ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/warrior", "2026-12-21"],
   ["Method: Warrior leveling guide and talents", "https://www.method.gg/wow-forever/wow-forever-warrior-leveling-guide-and-talents", "2026-12-21"]
  ]
 }]
};
