// Arms Warrior: raid DPS. Verified 2026-12-21 against Forever client data and live tooltips (talents.json),
// Method's Arms guide (Dec 14, build "Standard Arms", exact points and level order read from its talent calculator)
// and Icy Veins' Arms rotation page (Dec 17).
const LVWHY = {
 "Improved Rend": ["core", "Rend does 35% more bleed damage. Rend scales with Attack Power in Forever and ignores armor."],
 "Improved Charge": ["core", "Charge gives 6 more Rage, so you start every pull ready to attack."],
 "Improved Tactical Mastery": ["core", "Keep up to 25 Rage when you change stance."],
 "Improved Overpower": ["core", "+50% critical chance on Overpower."],
 "Anger Management": ["core", "1 Rage every 3 sec in combat."],
 "Deep Wounds": ["core", "Your critical hits make the target bleed for 60% of your weapon's average damage over 12 sec."],
 "Two-Handed Weapon Specialization": ["core", "+6% damage with two-handed weapons."],
 "Spearing Strike": ["core", "A Battle Stance attack that generates 15 Rage, 15 sec cooldown."],
 "Sweeping Strikes": ["core", "Your next 5 melee attacks also hit a nearby enemy."],
 "Bloodthrill": ["core", "Main-hand hits on a target with your Rend can let you use Overpower."],
 "Weaponmaster": ["core", "A bonus for your weapon type, like 5% critical chance with axes and polearms."],
 "Improved Slam": ["core", "Faster Slam that no longer delays your swing."],
 "Mortal Strike": ["core", "150% weapon damage plus 85, 6 sec cooldown. Your biggest hit."],
 "Deflection": ["flex", "+5% parry, so fewer hits taken and less resting."],
 "Cruelty": ["core", "+5% critical chance, which feeds Deep Wounds."],
 "Lingering Rage": ["core", "Your Rage waits 10 sec longer before it starts to decay after a fight, so you carry it into the next pull."],
 "Enrage": ["core", "After being hit, a chance of up to 10% more physical damage (25% after a critical hit) for 12 sec. While leveling you are hit all the time."],
 "Improved Bloodrage": ["flex", "Bloodrage gives 50% more Rage."]
};
module.exports = {
 cls: "warrior", spec: "Arms", slug: "arms", tree: 0, role: "Melee DPS",
 blurb: "A two-handed Battle Stance warrior built on Rend, Overpower procs, Mortal Strike and Slam, with burst cleave from Sweeping Strikes.",
 difficulty: 3,
 strengths: ["Steady single-target damage", "Strong burst cleave with Sweeping Strikes", "Good survivability for a melee DPS"],
 weaknesses: ["Depends a lot on weapon quality", "Slam is a cast, so you lose damage while moving", "Low mobility"],
 activities: [{
  id: "raiding", name: "Raid DPS", format: "dps", verified: "2026-12-31", patch: "1.60.1", level: "60",
  title: "Arms Warrior Raid DPS Build and Rotation",
  desc: "The Arms Warrior raid build and rotation for WoW Forever: the two-handed talent build explained, Rend and Bloodthrill Overpower procs, Mortal Strike and Slam priority, Sweeping Strikes cleave, the execute phase and cooldowns.",
  intro: "Arms in WoW Forever is a Battle Stance spec built around a few big hits. Keep Rend on the target so Bloodthrill can give you Overpower procs, use Mortal Strike and Slam on cooldown, and spend leftover Rage on Heroic Strike. It is a priority list, not a fixed rotation.",
  builds: [{
   id: "standard", name: "Standard Arms", def: true, levels: "60", diff: 3,
   summary: "32 points in Arms for Mortal Strike, Bloodthrill, Improved Slam, Sweeping Strikes and Weaponmaster, 19 in Fury for Cruelty, Unbridled Wrath, Enrage and Reckless Swings.",
   pros: ["Every core Arms damage talent", "Bloodthrill turns Rend into Overpower procs", "Improved Slam makes Slam a fast, swing-safe hit"],
   cons: ["Wants a strong two-handed weapon", "Little to spare for utility"],
   talents: {"Improved Rend":3,"Improved Heroic Strike":3,"Improved Tactical Mastery":3,"Improved Overpower":2,"Anger Management":1,"Deep Wounds":3,"Two-Handed Weapon Specialization":3,"Impale":2,"Spearing Strike":1,"Sweeping Strikes":1,"Bloodthrill":2,"Weaponmaster":5,"Improved Slam":2,"Mortal Strike":1,
    "Cruelty":5,"Unbridled Wrath":5,"Enrage":5,"Reckless Swings":1,"Improved Execute":2,"Lingering Rage":1},
   order: [["Improved Rend",3],["Improved Heroic Strike",2],["Improved Tactical Mastery",3],["Improved Overpower",2],["Anger Management",1],["Deep Wounds",3],["Improved Heroic Strike",1],["Two-Handed Weapon Specialization",3],["Impale",2],["Spearing Strike",1],["Sweeping Strikes",1],["Bloodthrill",2],["Weaponmaster",5],["Improved Slam",2],["Mortal Strike",1],["Cruelty",5],["Unbridled Wrath",5],["Enrage",5],["Reckless Swings",1],["Improved Execute",2],["Lingering Rage",1]],
   why: {
    "Improved Rend": ["core", "Rend does 35% more bleed damage. You keep Rend up all fight because Bloodthrill needs it."],
    "Improved Heroic Strike": ["core", "Heroic Strike costs 3 less Rage. It is where your extra Rage goes."],
    "Improved Tactical Mastery": ["core", "Keep up to 25 Rage when you change stance, so a quick Berserker Stance Whirlwind costs little."],
    "Improved Overpower": ["core", "+50% critical chance on Overpower, which you press every time Bloodthrill gives you a proc."],
    "Anger Management": ["core", "1 Rage every 3 sec in combat. Free Rage for the whole fight."],
    "Deep Wounds": ["core", "Your critical hits make the target bleed for 60% of your weapon's average damage over 12 sec."],
    "Two-Handed Weapon Specialization": ["core", "+6% damage with two-handed weapons."],
    "Impale": ["core", "+20% critical damage on your abilities."],
    "Spearing Strike": ["core", "A Battle Stance attack that generates 15 Rage, 15 sec cooldown. Use it when you are at 85 Rage or less."],
    "Sweeping Strikes": ["core", "Your next 5 melee attacks also hit a nearby enemy. Your burst cleave on 2 targets."],
    "Bloodthrill": ["core", "Main-hand hits on a target with your Rend have a 20% chance to let you use Overpower. This is the heart of the spec."],
    "Weaponmaster": ["core", "A bonus for your weapon type: 5% critical chance with axes and polearms, 15% armor ignored with maces and staves, and a sword bonus."],
    "Improved Slam": ["core", "Slam cooldown 5 sec shorter, cast and global cooldown 0.5 sec faster, and it no longer delays your swing."],
    "Mortal Strike": ["core", "150% weapon damage plus 85, 6 sec cooldown. Your biggest hit."],
    "Cruelty": ["core", "+5% critical chance. Critical hits feed Deep Wounds and Impale."],
    "Unbridled Wrath": ["core", "60% chance for 1 extra Rage when you hit with a weapon."],
    "Enrage": ["flex", "After being hit, a 30% chance of 10% more physical damage (100% chance and 25% after a critical hit) for 12 sec. Raid damage can trigger it."],
    "Reckless Swings": ["core", "Your next 4 swings give 5 extra Rage each, 15 sec cooldown. Costs 25% of your base health. Use it when you are short on Rage."],
    "Improved Execute": ["core", "Execute costs 5 less Rage."],
    "Lingering Rage": ["flex", "One leftover point: your Rage waits 2 sec longer before it starts to decay after combat."]
   },
   note: "Icy Veins lists a close variant (32/17/2) for the same playstyle. The core talents are the same."
  }],
  sections: [
   {id: "prepull", t: "Before the Pull", type: "steps", q: 1, items: [
    {a: "Battle Stance", t: "Arms plays most of the fight in Battle Stance, where Rend, Overpower, Spearing Strike and Sweeping Strikes all work."},
    {a: "Bloodrage", t: "Just before the pull, for starting Rage. It costs 20% of your base health."},
    {a: "Battle Shout", t: "Attack power for everyone in the raid within 20 yards, for 3 min."}
   ]},
   {id: "opener", t: "Boss Opener", type: "steps", q: 1, items: [
    {a: "Reckless Swings", t: "Before you go in, if you are healthy."},
    {a: "Charge", t: "While you are still out of combat. Can't Charge? Walk in and start with Rend."},
    {a: "Rend", t: "First on the boss, so your swings can start unlocking Overpower."},
    {a: "Spearing Strike", t: "For more Rage. Then follow the priority."}
   ]},
   {id: "st", t: "Single-Target Priority", type: "prio", q: 1, items: [
    {a: "Battle Shout", w: "About to drop", t: "Keep it up. It lasts 3 min."},
    {a: "Sunder Armor", w: "If assigned", t: "Build it to 5 stacks and keep them up.", x: "All Warriors share the same 5 stacks. Faerie Fire and Curse of Recklessness are smaller armor debuffs that work alongside Sunder Armor. They do not replace it."},
    {a: "Rend", w: "Ran out", t: "If the target will live long enough. It lasts 21 sec and you can't cast it in Berserker Stance. Without Rend there are no Bloodthrill procs."},
    {a: "Spearing Strike", w: "85 Rage or less", t: "It gives you 15 Rage, so use it when there is room for all of it. It needs Battle Stance."},
    {a: "Overpower", w: "Proc ready", t: "As soon as it lights up, in Battle Stance. A new proc does not stack, so a proc you sit on is a wasted Overpower."},
    {a: "Mortal Strike", w: "Ready", t: "On cooldown. Keep 30 Rage ready as it comes back."},
    {a: "Slam", w: "Ready", t: "On cooldown. With Improved Slam it doesn't delay your swing, but you have to stand still."},
    {a: "Reckless Swings", w: "Low on Rage", t: "Best right after a Slam, and only if you are healthy. It costs 25% of your base health."},
    {a: "Hamstring", w: "Extra Rage, Windfury active", t: "With nothing better ready. It can trigger a free Windfury attack, and its crits add Deep Wounds."},
    {a: "Heroic Strike", w: "About 70 Rage or more", t: "Extra Rage only. It replaces your next swing, so keep enough for Mortal Strike and Slam."}
   ]},
   {id: "execute", t: "Execute Phase", type: "text", items: [
    {t: "Below 20% health, keep using [[Mortal Strike]] when you have the Rage, and use [[Execute]] with what is left. If Execute is all you can afford, press it instead of waiting."}
   ]},
   {id: "aoe", t: "Cleave and AoE", type: "prio", q: 1, items: [
    {a: "Rend", w: "Main target", t: "Keep Bloodthrill procs coming. Rend the second target too if it will live long enough."},
    {a: "Sweeping Strikes", w: "2 or more enemies", t: "In Battle Stance, and only when a second enemy will live through its 5 hits. Line up Mortal Strike and Overpower inside it, because white swings use up charges too."},
    {a: "Overpower", w: "Proc ready", t: "Still a top button."},
    {a: "Mortal Strike", w: "Ready", t: "On the main target."},
    {a: "Cleave", w: "Above about 60 Rage", t: "Replaces Heroic Strike when a second enemy is close."},
    {a: "Whirlwind", w: "3 or more enemies", t: "Needs Berserker Stance. Improved Tactical Mastery keeps up to 25 Rage on the swap, but watch your Rage."},
    {a: "Slam", w: "Ready", t: "When nothing above is ready."}
   ]},
   {id: "cds", t: "Cooldowns", type: "cards", q: 1, items: [
    {t: "Sweeping Strikes", a: ["Sweeping Strikes"], x: "30 Rage, 30 sec cooldown. Burst cleave on 2 targets: do not use it on a target about to die."},
    {t: "Recklessness", a: ["Recklessness"], x: "+100% critical chance for 15 sec and immune to fear, but you take 20% more damage. Berserker Stance only, 30 min cooldown: save it for a boss when you can stay in melee."},
    {t: "Bloodrage", a: ["Bloodrage"], x: "10 Rage now and 10 more over 10 sec for 20% of base health, 1 min cooldown."},
    {t: "Reckless Swings", a: ["Reckless Swings"], x: "When you are short on Rage, ideally right after a Slam. 15 sec cooldown, and it costs 25% of your base health."}
   ]},
   {id: "rage", t: "Rage Management", type: "list", items: [
    {a: "Mortal Strike", t: "Save 30 Rage as Mortal Strike comes off cooldown. Holding Rage for it beats spending it on something weaker."},
    {a: "Heroic Strike", t: "At about 70 Rage or more, and never if it would delay Mortal Strike or Slam."},
    {a: "Improved Tactical Mastery", t: "Stance swaps keep up to 25 Rage. Don't swap back and forth more than the extra attack is worth."},
    {a: "Hamstring", t: "With extra Rage and nothing better ready, it fishes for extra-attack procs like Windfury. It comes just before Heroic Strike in the priority."}
   ]},
   {id: "procs", t: "Procs to Watch", type: "list", items: [
    {a: "Bloodthrill", t: "Your Overpower proc. Use it before the next one can land."},
    {a: "Deep Wounds", t: "A bleed from your critical hits. Nothing to press."},
    {a: "Enrage", t: "Extra damage after you are hit."}
   ]},
   {id: "stats", t: "Stats", type: "stats", items: [
    {t: "Hit chance", x: "8% from gear first. See the BiS page for gear."},
    {t: "Critical chance", x: "Feeds Impale, Deep Wounds and Improved Overpower."},
    {t: "Haste, then Strength", x: "Then Agility and Stamina. A better two-handed weapon is a big upgrade for every hit."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Letting Rend fall off", x: "No Rend means no Bloodthrill procs."},
    {t: "Sitting on an Overpower proc", x: "Procs don't stack, so a second proc is lost."},
    {t: "Slamming while you need to move", x: "The cast is lost. Move first, Slam after."},
    {t: "Sweeping Strikes on a dying target", x: "The extra hits go nowhere. Wait for a second target that will live."},
    {t: "Heroic Strike starving Mortal Strike", x: "Keep 30 Rage for Mortal Strike."}
   ]}
  ],
  links: [["bis/warrior/arms", "Arms Warrior BiS Gear"], ["ench/warrior/arms", "Arms Warrior Enchants"], ["cons/warrior", "Warrior Consumables"], ["raids/bd", "Barrow Deeps Raid Guide"], ["raids/hs", "Hyjal Summit Raid Guide"]],
  sources: [
   ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/warrior", "2026-12-21"],
   ["Method: Arms Warrior talents", "https://www.method.gg/wow-forever/class-guides/arms-warrior/talents", "2026-12-14"],
   ["Method: Arms Warrior rotation", "https://www.method.gg/wow-forever/class-guides/arms-warrior/rotation-and-playstyle", "2026-12-14"],
   ["Icy Veins: Arms Warrior rotation", "https://www.icy-veins.com/wow-forever/arms-warrior-melee-dps-pve-rotation-cooldowns-abilities", "2026-12-17"]
  ]
 }, {
  id: "leveling", name: "Leveling", format: "level", verified: "2026-12-21", patch: "1.60.1", level: "10-60",
  title: "Arms Warrior Leveling Build and Talent Order",
  desc: "The Arms Warrior leveling build for WoW Forever: every talent point from level 10 to 60 for a two-handed weapon, Improved Rend, Bloodthrill and Mortal Strike, and what to press at each level.",
  intro: "Two-handed Arms is the easier Warrior leveling build, best when you level with a friend or a group. Rend scales with Attack Power in Forever, so it is taken first. Spend Rage early in a fight and save some for the next mob.",
  builds: [{
   id: "two-handed", name: "Arms Leveling Build", def: true, levels: "10-60", diff: 2, for: "Leveling with a two-handed weapon",
   summary: "34 points in Arms for Improved Rend, Deep Wounds, Sweeping Strikes, Bloodthrill and Mortal Strike, 15 in Fury for Cruelty, Lingering Rage and Enrage, 2 in Protection for Improved Bloodrage.",
   pros: ["Easy to play", "Strong with a group or a healer friend", "Sweeping Strikes for two mobs at once"],
   cons: ["Little self-healing", "Depends on a good two-handed weapon"],
   talents: {"Improved Rend":3,"Improved Charge":2,"Improved Tactical Mastery":3,"Improved Overpower":2,"Anger Management":1,"Deep Wounds":3,"Two-Handed Weapon Specialization":3,"Spearing Strike":1,"Sweeping Strikes":1,"Bloodthrill":2,"Weaponmaster":5,"Improved Slam":2,"Mortal Strike":1,"Deflection":5,"Cruelty":5,"Lingering Rage":5,"Enrage":5,"Improved Bloodrage":2},
   order: [["Improved Rend",3],["Deflection",2],["Improved Overpower",2],["Improved Tactical Mastery",3],["Anger Management",1],["Deep Wounds",3],["Improved Charge",1],["Two-Handed Weapon Specialization",3],["Spearing Strike",1],["Improved Charge",1],["Sweeping Strikes",1],["Bloodthrill",2],["Weaponmaster",2],["Improved Slam",2],["Weaponmaster",3],["Mortal Strike",1],["Cruelty",5],["Lingering Rage",5],["Enrage",5],["Deflection",3],["Improved Bloodrage",2]],
   why: Object.assign({}, LVWHY),
   milestones: {"30": "Sweeping Strikes: your next 5 swings also hit a second mob.", "40": "Mortal Strike: your biggest hit from here on."},
   note: "Points and level order from a calculator build with a level-by-level order (Nov 14). Another leveling guide dated Dec 21 uses the same 34/15/2 split."
  }],
  sections: [
   {id: "phases", t: "What to Press at Your Level", type: "phases", q: 1, items: [
    {from: 1, to: 29, t: "Rend and Overpower", items: [
     {a: "Charge", lv: 4, t: "Open every pull for Rage."},
     {a: "Battle Shout", t: "Keep it up."},
     {a: "Rend", lv: 4, t: "On every mob that will live a while. It ignores armor and scales with Attack Power."},
     {a: "Sunder Armor", lv: 10, t: "One or two at the start of a longer fight."},
     {a: "Overpower", lv: 12, t: "When the target dodges. Cheap and hits hard."},
     {a: "Victory Rush", lv: 20, t: "After a kill: free damage and a small heal."},
     {a: "Heroic Strike", t: "Only with spare Rage near the end of a fight. Save Rage for the next mob."}
    ]},
    {from: 30, to: 39, t: "Sweeping Strikes and Bloodthrill", items: [
     {a: "Sweeping Strikes", lv: 30, t: "When two mobs are on you."},
     {a: "Rend", t: "Keep it up: with Bloodthrill your swings can now let you use Overpower."},
     {a: "Overpower", t: "Every time it lights up."}
    ]},
    {from: 40, to: 60, t: "Mortal Strike", items: [
     {a: "Mortal Strike", lv: 40, t: "On cooldown."},
     {a: "Rend", t: "Keep it up."},
     {a: "Overpower", t: "When it lights up."},
     {a: "Victory Rush", t: "After each kill."},
     {a: "Execute", t: "To finish a mob."}
    ]}
   ]},
   {id: "aoe", tab: "AoE", t: "More Than One Mob", type: "list", q: 1, items: [
    {a: "Demoralizing Shout", t: "Less damage taken from every mob near you."},
    {a: "Sweeping Strikes", t: "From level 30, on two mobs."},
    {a: "Whirlwind", t: "From level 36: hits up to 4 mobs. Best with a group that pulls several."},
    {a: "Retaliation", t: "From level 20. For a pull that went wrong."},
    {a: "Hamstring", t: "Slow a mob so you can get away or fight another."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Spending all your Rage on a dying mob", x: "Save Rage for the next pull."},
    {t: "Keeping an old weapon", x: "Almost all your damage comes from your weapon. Upgrade it at every chance (quest rewards and dungeon drops)."}
   ]}
  ],
  links: [["rot/warrior/arms/raiding", "Arms Warrior Raid Build"], ["rot/warrior/fury/leveling", "Fury Warrior Leveling"], ["rot/warrior/protection/leveling", "Protection Warrior Leveling"], ["classes/warrior", "Warrior Gold Guides"]],
  sources: [
   ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/warrior", "2026-12-21"],
   ["Method: Warrior leveling guide and talents", "https://www.method.gg/wow-forever/wow-forever-warrior-leveling-guide-and-talents", "2026-11-14"]
  ]
 }]
};
