// Fury Warrior: raid DPS. Verified 2026-12-21 against Forever client data and live tooltips, and the Dec 21 class guide
// accuracy check (videos/class-guides/VERIFICATION.md): Wowhead (Nov 29), Icy Veins (Dec 17), Method (Dec 14), Timesaver (Dec 9).
// Build: Icy Veins "Bloodthirst Dual Wield" (Dec 17). Wowhead's raid build is one point different (Enrage 4/5 instead of Spearing Strike).
module.exports = {
 cls: "warrior", spec: "Fury", slug: "fury", tree: 1, role: "Melee DPS",
 blurb: "Dual-wield damage in Berserker Stance, built on Bloodthirst, Whirlwind and good Rage control.",
 difficulty: 3,
 strengths: ["Top melee damage with good gear", "Whirlwind hits 4 targets", "Death Wish and Recklessness for burst"],
 weaknesses: ["Rage starved in weak gear", "Takes more damage in Berserker Stance", "Needs hit chance to stop wasting swings"],
 activities: [{
  id: "raiding", name: "Raid DPS", format: "dps", verified: "2026-12-21", patch: "1.60.1", level: "60",
  title: "Fury Warrior Raid DPS Build and Rotation",
  desc: "The Fury Warrior raid build and rotation for WoW Forever: dual-wield talents explained, the opener, Bloodthirst and Whirlwind priority, Rage control, the execute phase, Death Wish and Recklessness timing.",
  intro: "Fury is a priority system, not a fixed rotation: you press the most valuable button that is ready and that your Rage allows. Rage comes from your swings and from being hit, so the whole spec is about never wasting it and never running dry.",
  builds: [{
   id: "dual-wield", name: "Fury Warrior Raid DPS Build", def: true, levels: "60", diff: 3,
   summary: "18 points in Arms for Improved Tactical Mastery, Deep Wounds, Impale and Spearing Strike, 33 in Fury for Bloodthirst, Flurry and Death Wish.",
   pros: ["Every core damage talent", "Keeps up to 25 Rage on a stance swap", "Spearing Strike gives Rage in Battle Stance"],
   cons: ["Wants a lot of hit chance", "Needs care with Rage in early gear"],
   talents: {"Improved Heroic Strike":3,"Improved Rend":3,"Improved Tactical Mastery":3,"Improved Overpower":2,"Anger Management":1,"Deep Wounds":3,"Spearing Strike":1,"Impale":2,
    "Cruelty":5,"Unbridled Wrath":5,"Furious Precision":3,"Enrage":3,"Dual Wield Specialization":5,"Reckless Swings":1,"Improved Execute":2,"Improved Berserker Rage":2,"Death Wish":1,"Improved Whirlwind":2,"Flurry":3,"Bloodthirst":1},
   why: {
    "Improved Heroic Strike": ["core", "Heroic Strike costs 3 less Rage. It is your Rage dump on a single target."],
    "Improved Rend": ["flex", "Needed to reach the next rows. Rend is only used during a Battle Stance dip."],
    "Improved Tactical Mastery": ["core", "Keep up to 25 Rage when you change stance, so a dip into Battle Stance costs nothing."],
    "Improved Overpower": ["core", "+50% critical chance on Overpower, which you use during Battle Stance dips."],
    "Anger Management": ["core", "1 Rage every 3 sec in combat. Free Rage for the whole fight."],
    "Deep Wounds": ["core", "Your critical hits make the target bleed for 60% of your weapon's average damage."],
    "Spearing Strike": ["flex", "A Battle Stance attack that generates 15 Rage, 15 sec cooldown. Use it during stance dips.", "Wowhead's build puts this point into Enrage instead (4/5)."],
    "Impale": ["core", "+20% critical damage on your abilities."],
    "Cruelty": ["core", "+5% critical chance. Critical hits feed Flurry and Deep Wounds."],
    "Unbridled Wrath": ["core", "60% chance for 1 extra Rage per hit. With two weapons that is a lot of Rage."],
    "Furious Precision": ["core", "+10% hit with your off-hand, which misses far more than your main hand."],
    "Enrage": ["flex", "After being hit, a chance of +8% physical damage for 12 sec at 3 points. You are hit less often as damage, so it is a weaker talent here."],
    "Dual Wield Specialization": ["core", "+25% off-hand damage and +50% Rage from off-hand hits."],
    "Reckless Swings": ["core", "Your next 4 swings give 5 extra Rage each, 15 sec cooldown. Costs 25% of base health."],
    "Improved Execute": ["core", "Execute costs 5 less Rage, so more Rage turns into damage."],
    "Improved Berserker Rage": ["core", "Berserker Rage gives 10 Rage instantly. Use it whenever you are short on Rage."],
    "Death Wish": ["core", "+20% physical damage for 30 sec, 3 min cooldown."],
    "Improved Whirlwind": ["core", "Whirlwind every 8 sec and 30% more damage to the closest enemy: it is your top button even on one target."],
    "Flurry": ["core", "30% attack speed for 3 swings after a critical hit. More swings means more Rage."],
    "Bloodthirst": ["core", "45% of your attack power plus 30, 6 sec cooldown. Your main single-target attack."]
   },
   note: "Two-handed Fury also works with a top two-hander, but dual wield is the stronger default."
  }],
  sections: [
   {id: "prepull", t: "Before the Pull", type: "steps", q: 1, items: [
    {a: "Berserker Stance", t: "+3% critical chance, but you take 10% more damage. Stay in it for the fight."},
    {a: "Battle Shout", t: "Attack power for your party for 3 min. Refresh it before it drops."},
    {t: "Give the tank a few seconds to build threat before your first big hit."}
   ]},
   {id: "opener", t: "Opener", type: "steps", q: 1, items: [
    {a: "Bloodrage", t: "As the tank engages: 10 Rage now and 10 more over 10 sec. It costs some health."},
    {a: "Bloodthirst", t: "First attack once you are in melee."},
    {a: "Whirlwind", t: "As soon as you have the Rage."},
    {a: "Death Wish", t: "Once you know you can stay on the boss for 30 sec."},
    {t: "Then follow the priority below."}
   ]},
   {id: "st", t: "Single-Target Priority", type: "prio", q: 1, items: [
    {a: "Battle Shout", w: "About to drop", t: "Never let it fall off."},
    {a: "Whirlwind", w: "Ready", t: "Top of the list, even on one target, thanks to Improved Whirlwind. Most guides put it before Bloodthirst."},
    {a: "Bloodthirst", w: "Ready", t: "On cooldown."},
    {a: "Execute", w: "Target below 20%", t: "See the execute phase below."},
    {a: "Berserker Rage", w: "Short on Rage", t: "With Improved Berserker Rage it gives 10 Rage. Bloodrage and Reckless Swings also help but cost health."},
    {a: "Overpower", w: "Under 25 Rage", t: "Dip into Battle Stance for Overpower, Spearing Strike or Rend, then go back. Improved Tactical Mastery keeps your Rage."},
    {a: "Heroic Strike", w: "About 65 Rage or more", t: "Dump extra Rage. The swing it replaces gives no Rage, so do not use it when you are low."}
   ]},
   {id: "execute", t: "Execute Phase", type: "text", items: [
    {t: "Below 20% health, [[Execute]] turns all your extra Rage into damage: 600 plus 15 per extra point of Rage."},
    {t: "Guides disagree on its place. With about 2,000 attack power or more, [[Bloodthirst]] (45% of attack power plus 30) hits about as hard as Execute for the same Rage, so keep [[Whirlwind]] and Bloodthirst first and Execute with the Rage left over. With less attack power, put Execute first."}
   ]},
   {id: "aoe", t: "Cleave and AoE", type: "prio", q: 1, items: [
    {a: "Whirlwind", w: "2 or more targets", t: "Hits up to 4 enemies with both weapons."},
    {a: "Bloodthirst", w: "Ready", t: "On the main target."},
    {a: "Cleave", w: "Extra Rage", t: "Replaces Heroic Strike when 2 targets are close together."}
   ]},
   {id: "cds", t: "Cooldowns", type: "cards", q: 1, items: [
    {t: "Death Wish", a: ["Death Wish"], x: "+20% physical damage for 30 sec, 3 min cooldown, but you take 5% more damage. Use it when you can stay on the target for the full 30 sec."},
    {t: "Recklessness", a: ["Recklessness"], x: "+100% critical chance for 15 sec, but you take 20% more damage. It has a 30 min cooldown, so you will not have it every pull: save it for a boss and use it with Death Wish."},
    {t: "Bloodrage", a: ["Bloodrage"], x: "1 min cooldown. 20 Rage over 10 sec for 20% of your base health; use it when you need Rage."},
    {t: "Berserker Rage", a: ["Berserker Rage"], x: "30 sec cooldown. Rage with Improved Berserker Rage, and immunity to fear: save it for a fear when the fight has one."}
   ]},
   {id: "rage", t: "Rage Management", type: "list", items: [
    {a: "Unbridled Wrath", t: "Most of your Rage comes from hitting. More hit chance means more Rage."},
    {a: "Heroic Strike", t: "Only above about 65 Rage. Low on Rage, every white swing counts."},
    {a: "Improved Tactical Mastery", t: "Change stance only under 25 Rage, or you lose the rest."},
    {a: "Reckless Swings", t: "When Rage is low and nothing else is ready. It costs 25% of base health."}
   ]},
   {id: "procs", t: "Procs and Buffs to Watch", type: "list", items: [
    {a: "Flurry", t: "Faster swings after a critical hit. Critical chance keeps it up."},
    {a: "Overpower", t: "Usable after the target dodges, only in Battle Stance."},
    {a: "Deep Wounds", t: "A bleed from your critical hits. Nothing to press."},
    {a: "Enrage", t: "Extra damage after you are hit. Raid damage can trigger it."}
   ]},
   {id: "move", t: "Movement and Target Swaps", type: "list", items: [
    {a: "Intercept", t: "Berserker Stance charge, 8 to 25 yards, 30 sec cooldown. Gets you back to the boss after a move."},
    {a: "Bloodthirst", t: "Also gives 10% movement speed for 10 sec."},
    {t: "Save a little Rage before a planned target swap so you can hit hard right away."}
   ]},
   {id: "stats", t: "Stats", type: "stats", items: [
    {t: "Hit chance", x: "Your off-hand misses often. See the raid hit numbers on the BiS page."},
    {t: "Strength and attack power", x: "Bloodthirst scales with attack power."},
    {t: "Critical chance", x: "Feeds Flurry, Deep Wounds and Impale."}
   ]},
   {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
    {t: "Heroic Strike at low Rage", x: "The replaced swing gives no Rage. Wait until about 65."},
    {t: "Delaying Whirlwind or Bloodthirst for a stance swap", x: "Dip into Battle Stance only when both are on cooldown."},
    {t: "Swapping stance above 25 Rage", x: "Rage over 25 is lost."},
    {t: "Using Death Wish before a move phase", x: "It lasts 30 sec. Use it when you can stay on target."},
    {t: "Using Recklessness on trash", x: "It has a 30 min cooldown. Save it for a boss."}
   ]}
  ],
  links: [["bis/warrior/fury", "Fury Warrior BiS Gear"], ["ench/warrior/fury", "Fury Warrior Enchants"], ["cons/warrior", "Warrior Consumables"], ["raids/bd", "Barrow Deeps Raid Guide"], ["raids/hs", "Hyjal Summit Raid Guide"]],
  sources: [
   ["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/warrior", "2026-12-21"],
   ["Icy Veins: Fury Warrior talents and rotation", "https://www.icy-veins.com/wow-forever/fury-warrior-melee-dps-pve-spec-builds-talents", "2026-12-17"],
   ["Wowhead: Fury Warrior talent builds", "https://www.wowhead.com/forever/guide/classes/warrior/fury/talent-builds-pve-dps", "2026-11-29"],
   ["Method: Fury Warrior guide", "https://www.method.gg/wow-forever", "2026-12-14"]
  ]
 }]
};
