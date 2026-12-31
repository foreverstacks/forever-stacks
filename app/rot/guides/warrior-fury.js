// Fury Warrior. Verified 2026-12-21 against Forever client data (talents.json, build 1.60.1) and these dated Forever sources:
// Method Standard Raid build (talent calculator embed), Icy Veins (Dec 17), Wowhead (Dec 14), Warcraft Tavern, the open-source
// MythicSim Forever rotation file (fury APL, engine a667dce, Dec 20) and three more guides with calculator strings (decoded and
// checked; one sells gold, so it is used for research only and never credited). Research log:
// /mnt/project-files/rotations/research/raw-notes.md. Every build below is one a source publishes; the two-handed build's full list
// follows exactly from the changes its guide states, and the Zul'Farrak build is the published Gore Drinker build (see its note).
const RAID_WHY = {
 "Improved Heroic Strike": ["core", "Heroic Strike costs 3 less Rage. It is your Rage dump on one target."],
 "Improved Rend": ["flex", "Needed to reach the next rows. Rend is only used during a Battle Stance dip."],
 "Improved Tactical Mastery": ["core", "Keep up to 25 Rage when you change stance, so a dip into Battle Stance costs nothing."],
 "Improved Overpower": ["core", "+50% critical chance on Overpower, which you use during Battle Stance dips."],
 "Anger Management": ["core", "1 Rage every 3 sec in combat. Free Rage for the whole fight."],
 "Deep Wounds": ["core", "Your critical hits make the target bleed for 60% of your weapon's average damage over 12 sec."],
 "Impale": ["core", "+20% critical damage bonus on your abilities."],
 "Cruelty": ["core", "+5% critical chance. Critical hits feed Flurry, Deep Wounds and Impale."],
 "Unbridled Wrath": ["core", "60% chance for 1 extra Rage each time you hit. With two weapons that adds up to a lot of Rage."],
 "Furious Precision": ["core", "+10% hit with your off-hand, which misses far more often than your main hand."],
 "Enrage": ["core", "After you are hit: a 30% chance of up to +10% physical damage for 12 sec, and +25% after a critical hit taken (at 5 points; each point adds a fifth)."],
 "Dual Wield Specialization": ["core", "+25% off-hand damage and +50% Rage from off-hand hits."],
 "Reckless Swings": ["core", "Your next 4 swings give 5 extra Rage each. Use it when Rage is low."],
 "Improved Execute": ["core", "Execute costs 5 less Rage, so more Rage turns into damage below 20%."],
 "Improved Berserker Rage": ["core", "Berserker Rage gives 10 Rage at once. Use it whenever you are short on Rage."],
 "Death Wish": ["core", "+20% physical damage for 30 sec, 3 min cooldown. You take 5% more damage."],
 "Improved Whirlwind": ["core", "Whirlwind every 8 sec and 30% more damage to the closest enemy, so it is a top button even on one target."],
 "Flurry": ["core", "30% attack speed for 3 swings after a critical hit. More swings means more Rage."],
 "Bloodthirst": ["core", "45% of your attack power as damage, 6 sec cooldown. Your main single-target attack."]
};
const SRC = [
 ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/warrior", "2026-12-21"],
 ["Method: Fury Warrior guide and talent calculator", "https://www.method.gg/wow-forever", "2026-12-14"],
 ["Icy Veins: Fury Warrior talents and rotation", "https://www.icy-veins.com/wow-forever/fury-warrior-melee-dps-pve-guide", "2026-12-17"],
 ["Wowhead: Fury Warrior talent builds", "https://www.wowhead.com/forever/guide/classes/warrior/fury/talent-builds-pve-dps", "2026-12-14"],
 ["Warcraft Tavern: Warrior guide", "https://www.warcrafttavern.com/forever/guides/warrior/", "2026-12-17"],
 ["MythicSim Forever engine: Fury rotation file (open source)", "https://github.com/sage3648/mythicsim-forever-engine", "2026-12-20"]
];
const LINKS = [["bis/warrior/fury", "Fury Warrior BiS Gear"], ["ench/warrior/fury", "Fury Warrior Enchants"], ["cons/warrior", "Warrior Consumables"]];
const PREPULL = {id: "prepull", tab: "Opener", t: "Before the Pull", type: "steps", q: 1, items: [
    {a: "Bloodrage", t: "10 Rage now, 10 more over 10 sec."},
    {a: "Battle Shout", t: "Attack power for everyone in the raid within 20 yards, for 3 min."},
    {a: "Berserker Stance", t: "+3% critical chance, but you take 10% more damage. Stay in it for the fight."}
   ]};
const CDS = {id: "cds", tab: "Cooldowns", t: "Cooldowns", type: "cards", q: 1, items: [
 {t: "Death Wish", a: ["Death Wish"], x: "+20% physical damage for 30 sec, 3 min cooldown, but you take 5% more damage. Use it at the pull or in the last 30 sec of a fight, when you can stay on the target for all of it."},
 {t: "Recklessness", a: ["Recklessness"], x: "+100% critical chance for 15 sec, but you take 20% more damage. It has a 30 min cooldown, so save it for a boss and use it inside Death Wish."},
 {t: "Bloodrage", a: ["Bloodrage"], x: "1 min cooldown. 10 Rage now and 10 more over 10 sec for 20% of your base health. Use it below about 90 Rage so none is wasted."},
 {t: "Berserker Rage", a: ["Berserker Rage"], x: "30 sec cooldown. 10 Rage with Improved Berserker Rage and fear immunity. Hold it for a fear when the fight has one."}
]};
module.exports = {
 cls: "warrior", spec: "Fury", slug: "fury", tree: 1, role: "Melee DPS",
 blurb: "Dual-wield or two-handed damage in Berserker Stance, built on Bloodthirst, Whirlwind and good Rage control.",
 difficulty: 3,
 strengths: ["Top melee damage with good gear", "Whirlwind hits 4 targets", "Death Wish and Recklessness for burst"],
 weaknesses: ["Rage starved in weak gear", "Takes more damage in Berserker Stance", "Needs hit chance to stop wasting swings"],
 activities: [{
  id: "raiding", name: "Raid DPS", format: "dps", verified: "2026-12-31", patch: "1.60.1", level: "60",
  title: "Fury Warrior Raid DPS Builds and Rotation",
  desc: "Fury Warrior raid builds for WoW Forever: the dual-wield build most top players use, the Spearing Strike and two-handed versions, and the Bloodthirst and Whirlwind rotation.",
  intro: "Fury is a priority list, not a fixed rotation: press the most valuable button that is ready and that your Rage allows. Rage comes from your swings, so the spec is about never wasting it and never running dry.",
  builds: [{
   id: "dual-wield", name: "Dual-Wield Fury", def: true, levels: "60", diff: 3, for: "Most raid bosses",
   summary: "17 points in Arms for Improved Tactical Mastery, Deep Wounds and Impale, 34 in Fury for Bloodthirst, Flurry, Death Wish and 4 points of Enrage.",
   pros: ["The build most sources agree on", "Every core damage talent", "Keeps up to 25 Rage on a stance swap"],
   cons: ["Wants a lot of hit chance", "Needs care with Rage in early gear"],
   talents: {"Improved Heroic Strike":3,"Improved Rend":3,"Improved Tactical Mastery":3,"Improved Overpower":2,"Anger Management":1,"Deep Wounds":3,"Impale":2,
    "Cruelty":5,"Unbridled Wrath":5,"Furious Precision":3,"Enrage":4,"Dual Wield Specialization":5,"Reckless Swings":1,"Improved Execute":2,"Improved Berserker Rage":2,"Death Wish":1,"Improved Whirlwind":2,"Flurry":3,"Bloodthirst":1},
   why: Object.assign({}, RAID_WHY, {"Enrage": ["flex", "4 points: after you are hit, a 30% chance of +8% physical damage for 12 sec, +20% after a critical hit taken. The Spearing Strike build moves the 4th point there."]}),
   note: "Method, two calculator builds and a log site that counts the top 100 Fury parses all use this exact build."
  }, {
   id: "spearing-strike", name: "Dual-Wield Fury with Spearing Strike", levels: "60", diff: 4, for: "Advanced: extra stance swaps",
   summary: "An advanced version at 18/33/0: the 4th Enrage point moves to Spearing Strike, a Battle Stance attack that gives 15 Rage and hits Giants and Dragonkin much harder.",
   pros: ["15 Rage and a big hit on Giants and Dragonkin", "More Rage in early gear"],
   cons: ["Needs Battle Stance dips", "Slightly less Enrage damage on other bosses"],
   talents: {"Improved Heroic Strike":3,"Improved Rend":3,"Improved Tactical Mastery":3,"Improved Overpower":2,"Anger Management":1,"Deep Wounds":3,"Spearing Strike":1,"Impale":2,
    "Cruelty":5,"Unbridled Wrath":5,"Furious Precision":3,"Enrage":3,"Dual Wield Specialization":5,"Reckless Swings":1,"Improved Execute":2,"Improved Berserker Rage":2,"Death Wish":1,"Improved Whirlwind":2,"Flurry":3,"Bloodthirst":1},
   why: Object.assign({}, RAID_WHY, {
    "Enrage": ["flex", "3 points: after you are hit, a 30% chance of +6% physical damage for 12 sec, +15% after a critical hit taken."],
    "Spearing Strike": ["situational", "Battle Stance attack: 15 Rage and 75% weapon damage, another 75% against Giants, Dragonkin, mounted targets and targets with a physical absorb.", "On other bosses the 4th Enrage point is the usual choice."]}),
   note: "Icy Veins and Warcraft Tavern list this version. Wowhead takes Spearing Strike too, and says you can trade it for one more Enrage point, which gives the 17/34/0 build above.",
   secs: [{id: "spear", tab: "Single Target", t: "How Spearing Strike Fits In", type: "list", q: 1, items: [
    {a: "Spearing Strike", t: "Battle Stance only, 15 sec cooldown. Use it when you are already in Battle Stance and Whirlwind and Bloodthirst are more than 1.5 sec away."},
    {a: "Improved Tactical Mastery", t: "You keep up to 25 Rage when you swap. Spearing Strike gives 15, so press it at 10 Rage or less if you want to bring all of it back to Berserker Stance."},
    {t: "Everything else follows the normal priority list. If the extra stance swaps make you late on Whirlwind, use the standard build."}
   ]}]
  }, {
   id: "two-handed", name: "Two-Handed Fury", levels: "60", diff: 2, for: "A top two-handed weapon and Windfury Totem",
   summary: "20 points in Arms with Two-Handed Weapon Specialization, 31 in Fury with Blood Craze and Gore Drinker instead of the dual-wield talents.",
   pros: ["One weapon to upgrade", "Hit cap is lower than dual wield (8% from gear)", "Strong with Windfury Totem"],
   cons: ["Weaker than dual wield unless the two-hander is very good", "Fewer swings, so fewer Flurry and Unbridled Wrath procs"],
   talents: {"Improved Heroic Strike":3,"Improved Rend":3,"Improved Tactical Mastery":3,"Improved Overpower":2,"Anger Management":1,"Deep Wounds":3,"Two-Handed Weapon Specialization":3,"Impale":2,
    "Cruelty":5,"Unbridled Wrath":5,"Blood Craze":3,"Enrage":5,"Reckless Swings":1,"Improved Execute":2,"Improved Berserker Rage":2,"Death Wish":1,"Gore Drinker":1,"Improved Whirlwind":2,"Flurry":3,"Bloodthirst":1},
   why: Object.assign({}, RAID_WHY, {
    "Two-Handed Weapon Specialization": ["core", "+6% damage with a two-handed weapon."],
    "Enrage": ["core", "5 points: after you are hit, a 30% chance of +10% physical damage for 12 sec, +25% after a critical hit taken."],
    "Blood Craze": ["flex", "Regain 3% health over 6 sec after a critical hit taken or a big hit. Needed for Gore Drinker."],
    "Gore Drinker": ["flex", "Bloodthirst, Death Wish, Bloodrage and more make your next 3 swings heal you. Outside raids its guide takes the 2nd point instead of one Improved Berserker Rage point."]}),
   note: "From a written guide dated Dec 18: drop Furious Precision and Dual Wield Specialization, add Two-Handed Weapon Specialization, Enrage 5, Blood Craze and Gore Drinker. Wowhead calls two-handed Fury worth it mainly with a top two-hander.",
   secs: [{id: "twohand", tab: "Single Target", t: "Two-Handed Differences", type: "list", q: 1, items: [
    {a: "Bloodthirst", t: "Same priority as dual wield: Bloodthirst and Whirlwind on cooldown, Execute below 20%."},
    {a: "Heroic Strike", t: "Rage from white hits is based on weapon speed in Forever, so a slow two-hander still gives steady Rage. Spend extra Rage on Heroic Strike the same way."},
    {a: "Whirlwind", t: "Hits up to 4 enemies with one big weapon. Still your best button on 2 or more targets."},
    {t: "Ask for Windfury Totem: the two-handed build gains the most from extra attacks."}
   ]}]
  }],
  sections: [
   PREPULL,
   {id: "opener", tab: "Opener", t: "Opener", type: "steps", q: 1, items: [
    {a: "Sunder Armor", t: "Only if it is assigned to you: get 5 stacks up first."},
    {a: "Death Wish", t: "Once you can hit freely for 30 sec. Use a potion and trinkets with it."},
    {a: "Whirlwind", t: "First big hit once you are in melee and have the Rage."},
    {a: "Bloodthirst", t: "Right after it. Then follow the single-target priority."}
   ]},
   {id: "st", tab: "Single Target", t: "Single-Target Priority", type: "prio", q: 1, items: [
    {a: "Battle Shout", w: "Missing", t: "Keep it up. It lasts 3 min."},
    {a: "Sunder Armor", w: "If assigned", t: "Build it to 5 stacks and keep them up.", x: "All Warriors share the same 5 stacks, so once another Warrior (usually the tank) keeps them up, more Sunders only add threat. Faerie Fire and Curse of Recklessness are smaller armor debuffs that work alongside Sunder Armor. They do not replace it."},
    {a: "Whirlwind", w: "Ready, at any target health", t: "Always first, even on one target. It hits up to 4 enemies with both weapons.", x: "When Whirlwind and Bloodthirst are both ready, Icy Veins presses Whirlwind first; the open-source sim rotation presses Bloodthirst first. The difference is small. Never delay either."},
    {a: "Bloodthirst", w: "Target above 20%", t: "Right after Whirlwind. At 20% or less, Execute goes ahead of it."},
    {a: "Execute", w: "Target at 20% or less", t: "Whirlwind, Execute, then Bloodthirst. Can't afford Whirlwind? Execute right away.", x: "Execute costs 10 Rage with Improved Execute and turns every extra point of Rage into 15 more damage. See Execute Phase below for very high attack power."},
    {a: "Reckless Swings", w: "Low on Rage, and healthy", t: "Your next 4 swings give extra Rage. It costs 25% of your base health."},
    {a: "Berserker Rage", w: "Still low on Rage", t: "With its talent it gives you 10 Rage. Save it if the boss uses Fear."},
    {a: ["Overpower", "Rend"], w: "25 Rage or less", t: "With Whirlwind and Bloodthirst on cooldown, swap to Battle Stance. Use Overpower only if the target just dodged, or refresh Rend if it ran out, then go back to Berserker Stance.", x: "Improved Tactical Mastery keeps up to 25 Rage, so swap at 25 or less. Be back before your big hits are ready."},
    {a: "Hamstring", w: "Extra Rage, target above 20%", t: "With extra Rage and your big hits on cooldown. Near a Windfury Totem it can trigger a free attack, and its crits feed Flurry and Deep Wounds. Stop using it at 20% health or less, so it never gets in the way of Execute."},
    {a: "Heroic Strike", w: "Above 65 Rage", t: "Only with spare Rage, and keep enough for Whirlwind and Bloodthirst.", x: "The swing it replaces gives no Rage, so pressing it too early starves Whirlwind and Bloodthirst."}
   ]},
   {id: "cleave", tab: "Cleave", t: "Two Targets", type: "prio", q: 1, items: [
    {a: "Whirlwind", w: "Ready", t: "Hits both targets with both weapons."},
    {a: "Bloodthirst", w: "Ready", t: "On the target that will live longest."},
    {a: "Cleave", w: "About 60 Rage or more", t: "Replaces Heroic Strike when 2 targets stand together."}
   ]},
   {id: "aoe", tab: "AoE", t: "Three or More Targets", type: "prio", q: 1, items: [
    {a: "Whirlwind", w: "Ready", t: "Up to 4 enemies. Your top button."},
    {a: "Cleave", w: "Spare Rage", t: "Instead of Heroic Strike."},
    {a: "Bloodthirst", w: "Whirlwind on cooldown", t: "On the most dangerous target."}
   ]},
   {id: "execute", tab: "Execute", t: "Execute Phase", type: "text", items: [
    {t: "At 20% health or less, [[Execute]] turns your extra Rage into damage: 600 plus 15 for each extra point of Rage."},
    {t: "Order: [[Whirlwind]], then Execute, then [[Bloodthirst]]. If you can't afford Whirlwind, press Execute right away."},
    {t: "With very high attack power, Bloodthirst can beat Execute. The guides don't agree on when: Icy Veins puts it at about 2,000 attack power, other guides keep Execute first."}
   ]},
   CDS,
   {id: "rage", t: "Rage Management", type: "list", items: [
    {a: "Unbridled Wrath", t: "Most of your Rage comes from hitting. More hit chance means more Rage."},
    {a: "Improved Tactical Mastery", t: "Change stance only at 25 Rage or less, or the rest is lost."},
    {a: "Heroic Strike", t: "Hold it when low: every white swing counts."}
   ]},
   {id: "stats", t: "Stats", type: "stats", items: [
    {t: "Hit chance from gear", x: "8% covers your abilities, dual wield or two-handed. With two weapons your swings miss more: the off-hand needs 17% and the main hand 27% to never miss. You don't need to reach those, but hit past 8% still helps."},
    {t: "Strength and attack power", x: "Bloodthirst scales with attack power."},
    {t: "Critical chance", x: "Feeds Flurry, Deep Wounds and Impale."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Spending on Heroic Strike or Hamstring too early", x: "Then you have no Rage for Whirlwind or Bloodthirst. The swing Heroic Strike replaces also gives no Rage."},
    {t: "Delaying Bloodthirst or Whirlwind for a stance swap", x: "Dip only when both are on cooldown."},
    {t: "Swapping stance above 25 Rage", x: "Rage over 25 is lost."},
    {t: "Using Recklessness on trash", x: "It has a 30 min cooldown. Save it for a boss."}
   ]}
  ],
  sim: {
   tool: "MythicSim Forever engine (open source), run by Forever Stacks on Dec 21, 2026, engine reference a667dce, game data 1.60.1",
   setup: "Same pre-raid gear for every build (Ironfoe and Bashguuder for dual wield, Destiny for two-handed, Crusader on weapons), Troll, full raid buffs and consumables, one level 63 boss, 4 min fights, MythicSim's default Fury rotation, 5,000 fights per build. Damage per second.",
   note: "The sim never hits you, and Enrage only triggers when you are hit, so the 4th Enrage point is worth almost nothing here. That is why the Spearing Strike build comes out ahead. In a real raid you take some damage, so the gap is smaller.",
   cols: ["With Windfury", "Without"],
   v: {"dual-wield": [961, 798], "spearing-strike": [980, 822], "two-handed": [920, 668]}
  },
  links: LINKS.concat([["raids/bd", "Barrow Deeps Raid Guide"]]),
  sources: [["Wowhead: Fury Warrior rotation", "https://www.wowhead.com/forever/guide/classes/warrior/fury/rotation-cooldowns-pve-dps", "2026-12-25"], ["Method: Fury Warrior rotation", "https://www.method.gg/wow-forever/class-guides/fury-warrior/rotation-and-playstyle", "2026-12-26"]].concat(SRC)
 }, {
  id: "dungeons", name: "Dungeons", format: "dps", verified: "2026-12-21", patch: "1.60.1", level: "60",
  title: "Fury Warrior Dungeon Build and Rotation",
  desc: "The Fury Warrior dungeon build for WoW Forever: dual wield with 5 points of Enrage and Lingering Rage, Whirlwind on packs, Cleave and keeping Rage between pulls.",
  intro: "In dungeons you take more hits and fight more targets, so the dungeon build moves points into Enrage and Lingering Rage. The single-target priority is the same as in raids.",
  builds: [{
   id: "dual-wield", name: "Dual-Wield Fury Dungeon Build", def: true, levels: "60", diff: 3, for: "Level 60 dungeons",
   summary: "Like the raid build, but Improved Berserker Rage goes into a 5th Enrage point and 1 point of Lingering Rage, which pay off when trash hits you.",
   pros: ["Enrage is up more often when mobs hit you", "Keeps Rage a little longer between pulls"],
   cons: ["No instant Rage from Berserker Rage"],
   talents: {"Improved Heroic Strike":3,"Improved Rend":3,"Improved Tactical Mastery":3,"Improved Overpower":2,"Anger Management":1,"Deep Wounds":3,"Impale":2,
    "Cruelty":5,"Lingering Rage":1,"Unbridled Wrath":5,"Furious Precision":3,"Enrage":5,"Dual Wield Specialization":5,"Reckless Swings":1,"Improved Execute":2,"Death Wish":1,"Improved Whirlwind":2,"Flurry":3,"Bloodthirst":1},
   why: Object.assign({}, RAID_WHY, {
    "Enrage": ["core", "5 points: after you are hit, a 30% chance of +10% physical damage for 12 sec, +25% after a critical hit taken. Trash hits you often."],
    "Lingering Rage": ["flex", "Rage starts to fade 2 sec later after combat, so you start the next pull with some."]}),
   note: "Wowhead's dungeon advice (Dec 14) and a calculator build agree on this. One more guide keeps Improved Berserker Rage and takes the 5th Enrage point from Improved Execute instead."
  }],
  sections: [
   PREPULL,
   {id: "aoe", tab: "AoE", t: "Packs", type: "prio", q: 1, items: [
    {a: "Whirlwind", w: "Ready", t: "Up to 4 enemies. Press it on cooldown."},
    {a: "Bloodthirst", w: "Whirlwind on cooldown", t: "On the target the tank is not holding well, or the one that dies first."},
    {a: "Cleave", w: "About 60 Rage or more", t: "Instead of Heroic Strike."},
    {a: "Demoralizing Shout", w: "Tank is taking a lot", t: "If no one else covers it."}
   ]},
   {id: "st", tab: "Single Target", t: "Bosses", type: "prio", q: 1, items: [
    {a: "Whirlwind", w: "Ready", t: "On cooldown."},
    {a: "Execute", w: "Target at 20% or less", t: "After Whirlwind and before Bloodthirst."},
    {a: "Bloodthirst", w: "Ready", t: "On cooldown."},
    {a: "Heroic Strike", w: "Above 65 Rage", t: "Only with spare Rage."}
   ]},
   CDS,
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Whirlwind before the tank has the pack", x: "Wait a second or two after the tank's first hits."},
    {t: "Recklessness on trash", x: "30 min cooldown. Keep it for a hard boss."}
   ]}
  ],
  links: LINKS.concat([["rot/warrior/fury/raiding", "Fury Warrior Raid DPS"]]),
  sources: SRC
 }, {
  id: "leveling", name: "Leveling", format: "level", verified: "2026-12-21", patch: "1.60.1", level: "10-60",
  title: "Fury Warrior Leveling Build and Talent Order",
  desc: "The Fury Warrior leveling build for WoW Forever: every talent point from level 10 to 60, Gore Drinker and Blood Craze for healing between pulls, and what to press at each level.",
  intro: "Dual-wield Fury with Gore Drinker heals you while you fight, so you rest less. It is slow until Blood Craze and Gore Drinker come online around level 31.",
  builds: [{
   id: "gore-drinker", name: "Fury Leveling Build", def: true, levels: "10-60", diff: 2, for: "Leveling from 10 to 60",
   summary: "40 points in Fury for Cruelty, Unbridled Wrath, Enrage, Blood Craze, Gore Drinker and Bloodthirst, then 11 in Arms for Deflection and Improved Tactical Mastery.",
   pros: ["Heals you while you fight", "Strong once Bloodthirst comes at 40", "Works for farming later"],
   cons: ["Slow before level 30", "Needs two good one-handers"],
   talents: {"Deflection":5,"Improved Tactical Mastery":3,"Improved Overpower":2,"Anger Management":1,
    "Cruelty":5,"Unbridled Wrath":5,"Furious Precision":3,"Blood Craze":3,"Enrage":5,"Dual Wield Specialization":5,"Reckless Swings":1,"Improved Execute":2,"Improved Berserker Rage":2,"Death Wish":1,"Gore Drinker":2,"Improved Whirlwind":2,"Flurry":3,"Bloodthirst":1},
   why: Object.assign({}, RAID_WHY, {
    "Deflection": ["flex", "+5% parry. Arms points after 45 have to go somewhere, and fewer hits taken means less healing needed."],
    "Enrage": ["core", "5 points: you are hit all the time while leveling, so it is up most of the time."],
    "Blood Craze": ["core", "Regain 3% health over 6 sec after a critical hit taken or a big hit. Needed for Gore Drinker."],
    "Gore Drinker": ["core", "Bloodthirst, Death Wish, Bloodrage, Berserker Rage, Reckless Swings and Enrage make your next 3 swings heal 1% of your health each."]}),
   order: [["Cruelty",5],["Unbridled Wrath",5],["Enrage",2],["Blood Craze",3],["Reckless Swings",1],["Dual Wield Specialization",4],["Death Wish",1],["Gore Drinker",2],["Dual Wield Specialization",1],["Enrage",1],["Flurry",3],["Improved Whirlwind",2],["Bloodthirst",1],["Enrage",2],["Furious Precision",3],["Deflection",5],["Improved Execute",2],["Improved Berserker Rage",2],["Improved Overpower",2],["Improved Tactical Mastery",3],["Anger Management",1]],
   milestones: {"31": "Gore Drinker: your swings now heal you after Bloodthirst, Bloodrage and more.", "40": "Bloodthirst: your main attack from here on."},
   note: "Level order and points from a calculator build with a level-by-level order. A second leveling guide uses the same 11/40 split."
  }],
  sections: [
   {id: "phases", t: "What to Press at Your Level", type: "phases", q: 1, items: [
    {from: 1, to: 29, t: "Before Bloodthirst", items: [
     {a: "Charge", lv: 4, t: "Open every pull. 15 Rage."},
     {a: "Battle Shout", t: "Keep it up."},
     {a: "Rend", lv: 4, t: "Only on mobs that will live for most of its 21 sec."},
     {a: "Overpower", lv: 12, t: "When the target dodges."},
     {a: "Victory Rush", lv: 20, t: "After every kill: a hit that heals 10% of your health."},
     {a: "Heroic Strike", t: "With spare Rage."}
    ]},
    {from: 30, to: 39, t: "Berserker Stance and Death Wish", items: [
     {a: "Berserker Stance", lv: 30, t: "Fight in it after the Charge."},
     {a: "Reckless Swings", t: "Above 30% health, for Rage."},
     {a: "Bloodrage", t: "When Gore Drinker is not running, to start it."},
     {a: "Whirlwind", lv: 36, t: "On cooldown."}
    ]},
    {from: 40, to: 60, t: "Bloodthirst", items: [
     {a: "Bloodthirst", lv: 40, t: "On cooldown. It also starts Gore Drinker."},
     {a: "Victory Rush", t: "After each kill."},
     {a: "Whirlwind", t: "On cooldown."},
     {a: "Execute", t: "To finish a mob."},
     {a: "Cleave", t: "On 2 or more mobs with about 60 Rage or more."}
    ]}
   ]},
   {id: "aoe", tab: "AoE", t: "More Than One Mob", type: "list", q: 1, items: [
    {a: "Demoralizing Shout", t: "Less damage taken from every mob near you."},
    {a: "Whirlwind", t: "On cooldown from level 36."},
    {a: "Victory Rush", t: "After the first kill, for the heal."},
    {a: "Retaliation", t: "15 min cooldown. For a pull that went wrong."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Resting after every pull", x: "With Gore Drinker and Victory Rush you can often chain pulls."},
    {t: "Rend on mobs that die fast", x: "Its damage comes over 21 sec."}
   ]}
  ],
  links: LINKS.concat([["rot/warrior/fury/gold-farming", "Fury Warrior Zul'Farrak Farming"], ["classes/warrior", "Warrior Gold Guides"]]),
  sources: SRC.concat([["Method: Warrior leveling guide and talents", "https://www.method.gg/wow-forever/wow-forever-warrior-leveling-guide-and-talents", "2026-12-21"], ["Warcraft Tavern: Warrior leveling guide", "https://www.warcrafttavern.com/forever/guides/warrior-leveling/", "2026-12-21"]])
 }, {
  id: "gold-farming", name: "Zul'Farrak Farming", format: "farm", verified: "2026-12-21", patch: "1.60.1", level: "60",
  title: "Fury Warrior Zul'Farrak Solo Farming Build",
  desc: "Fury Warrior build for farming Zul'Farrak solo in WoW Forever: the dual-wield Gore Drinker build, which talents matter against level 45 to 50 bosses, and when to use your cooldowns.",
  intro: "Zul'Farrak's bosses are level 45 to 50, so at 60 you barely miss and hit talents matter less. Healing while you fight matters more, which is what Gore Drinker and Blood Craze give you.",
  builds: [{
   id: "gore-drinker", name: "Fury Zul'Farrak Farming Build", def: true, levels: "60", diff: 2, for: "Solo Zul'Farrak at level 60",
   summary: "The published dual-wield Gore Drinker build: 40 points in Fury with Blood Craze, Gore Drinker and Bloodthirst, 11 in Arms.",
   pros: ["Heals through trash with Gore Drinker", "Whirlwind for the packs", "The same build you level with"],
   cons: ["Needs two good one-handers", "Hit talents are wasted here"],
   talents: {"Deflection":5,"Improved Tactical Mastery":3,"Improved Overpower":2,"Anger Management":1,
    "Cruelty":5,"Unbridled Wrath":5,"Furious Precision":3,"Blood Craze":3,"Enrage":5,"Dual Wield Specialization":5,"Reckless Swings":1,"Improved Execute":2,"Improved Berserker Rage":2,"Death Wish":1,"Gore Drinker":2,"Improved Whirlwind":2,"Flurry":3,"Bloodthirst":1},
   why: Object.assign({}, RAID_WHY, {
    "Deflection": ["flex", "+5% parry: fewer hits taken from Zul'Farrak's trash."],
    "Furious Precision": ["situational", "Off-hand hit chance. Against level 45 to 50 bosses you rarely miss, so the farming guide says to skip hit talents. It does not say where these points go."],
    "Enrage": ["core", "You are hit all the time while farming, so it is up most of the time."],
    "Blood Craze": ["core", "Regain 3% health over 6 sec after a critical hit taken or a big hit. Needed for Gore Drinker."],
    "Gore Drinker": ["core", "Bloodthirst, Death Wish, Bloodrage, Berserker Rage, Reckless Swings and Enrage make your next 3 swings heal 1% of your health each."]}),
   note: "One dated farming guide (Dec 17) gives the plan: dual wield with Gore Drinker and no hit talents, but no full point list. This is the published Gore Drinker build with the hit talent marked."
  }],
  sections: [
   {id: "setup", tab: "Opener", t: "Before You Go In", type: "list", q: 1, items: [
    {t: "A fast main-hand weapon: more swings means more Gore Drinker heals."},
    {t: "Darkmoon Card: Heroism is the trinket the guide recommends for healing."},
    {a: "Battle Shout", t: "Keep it up."}
   ]},
   {id: "aoe", tab: "AoE", t: "Trash Packs", type: "prio", q: 1, items: [
    {a: "Demoralizing Shout", w: "Pack in melee", t: "Less damage from every mob."},
    {a: "Whirlwind", w: "Ready", t: "Up to 4 enemies."},
    {a: "Bloodthirst", w: "Ready", t: "Starts Gore Drinker."},
    {a: "Cleave", w: "Spare Rage", t: "Instead of Heroic Strike."},
    {a: "Victory Rush", w: "After a kill", t: "Heals 10% of your health."}
   ]},
   {id: "cds", tab: "Cooldowns", t: "When to Use Cooldowns", type: "cards", q: 1, items: [
    {t: "Death Wish", a: ["Death Wish"], x: "Save it for Antu'sul and Chief Ukorz Sandscalp, the hardest fights."},
    {t: "Retaliation and Recklessness", a: ["Retaliation", "Recklessness"], x: "For the stairs event and other big pulls. Retaliation has a 15 min cooldown, Recklessness 30 min, and they do not share one."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Spending Death Wish on trash", x: "Keep it for Antu'sul and the Chief."},
    {t: "Pulling the stairs without Retaliation ready", x: "Check the cooldown before you start the event."}
   ]}
  ],
  links: [["classes/warrior", "Warrior Gold Guides"], ["bis/warrior/fury", "Fury Warrior BiS Gear"], ["rot/warrior/fury/leveling", "Fury Warrior Leveling"]],
  sources: SRC
 }]
};
/* shared notes: keep only the talents each build takes */
for (const A of module.exports.activities) for (const b of A.builds) b.why = Object.fromEntries(Object.entries(b.why).filter(([n]) => b.talents[n]));
