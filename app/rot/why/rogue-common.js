// Sections shared by the three Rogue guides (Method's Rogue guides, Dec 10, and Icy Veins' Combat rotation, Dec 9).
exports.poisons = {id: "poisons", t: "Poisons", type: "text", items: [
 {t: "Put Instant Poison on your main hand and Deadly Poison on your off hand before every fight. Keep Deadly Poison at 5 stacks on the target. Other poisons are mostly for PvP."}
]};
exports.stealth = {id: "stealth", t: "Stealth and Vanish", type: "list", items: [
 {a: "Garrote", t: "From stealth on the pull and again after Vanish, if the target will live for the full bleed."},
 {a: "Vanish", t: "Mainly a way back into stealth for another Garrote. It is also your emergency threat drop."},
 {a: "Sap", t: "No longer breaks stealth in Forever, so it is reliable crowd control."},
 {a: "Cheap Shot", t: "A 4 sec stun from stealth to stop a dangerous enemy."}
]};
exports.utility = {id: "utility", t: "Defensives and Utility", type: "list", items: [
 {a: "Evasion", t: "+50% dodge for 15 sec when you pull threat or take a big pull."},
 {a: "Feint", t: "Lowers your threat a lot so the tank keeps the target."},
 {a: "Kick", t: "Interrupts a cast, 10 sec cooldown. Gouge and Cheap Shot also lock enemies down."},
 {a: "Sprint", t: "+70% speed for 15 sec, does not break stealth."}
]};
exports.expose = {id: "expose", t: "Expose Armor", type: "text", items: [
 {t: "[[Expose Armor]] matches a warrior's Sunder Armor, so if a warrior is already sundering the boss you don't need it. Only use it when your raid asks for it."}
]};
exports.stats = {id: "stats", t: "Stats", type: "stats", items: [
 {t: "Weapon damage", x: "By far the biggest upgrade: most of your abilities scale with it."},
 {t: "5% hit from gear, then expertise", x: "Precision gives the other 3%. Fewer missed and dodged attacks. Then Agility."},
 {t: "Critical chance", x: "Then Strength and Stamina."}
]};
exports.basics = {id: "basics", t: "Resource Rules", type: "list", items: [
 {a: "Slice and Dice", t: "Keep it up 100% of the fight, with as few combo points as you can."},
 {t: "Never sit at full Energy, and never build past 5 combo points."},
 {t: "Use your cooldowns as often as you can make good use of them."}
]};

/* leveling sections (Method's Rogue leveling guide, Nov 14) */
exports.lvl = (gen, extra) => [
 {id: "phases", t: "What to Press at Your Level", type: "phases", q: 1, items: [
  {from: 1, to: 9, t: "Builder and Eviscerate", items: [
   {a: "Stealth", t: "Open from Stealth when you can."},
   {a: gen[0], lv: gen[1], t: gen[2]},
   {a: "Eviscerate", t: "Spend combo points."}
  ]},
  {from: 10, to: 21, t: "Slice and Dice", items: [
   {a: "Slice and Dice", lv: 10, t: "Keep it up. It is your main finisher while leveling."},
   {a: gen[0], t: "To build combo points."},
   {a: "Eviscerate", t: "When Slice and Dice is already up."},
   {a: "Ambush", lv: 18, t: "Out of Stealth when the target will die fast; Garrote when it will live through the bleed."}
  ]},
  {from: 22, to: 60, t: "Full rotation", items: [
   {a: "Shank", lv: 24, t: "Off cooldown."}
  ].concat(extra, [
   {a: "Slice and Dice", t: "Keep it up."},
   {a: "Eviscerate", t: "When Slice and Dice is already up."},
   {a: "Expose Armor", t: "Only on a target that will live for the whole debuff, with Slice and Dice up."}
  ])}
 ]},
 {id: "aoe", tab: "AoE", t: "More Than One Mob", type: "list", q: 1, items: [
  {a: "Gouge", t: "Take one mob out of the fight for a moment."},
  {a: "Kick", t: "Stop a dangerous cast."},
  {a: "Evasion", t: "Your main defensive when you pull too much."},
  {a: "Vanish", t: "From level 22: drop the fight completely and reset."},
  {a: "Cheap Shot", t: "From level 26: stun a dangerous mob from Stealth."}
 ]},
 {id: "poisons", t: "Poisons", type: "text", items: [
  {t: "Put Instant Poison and Deadly Poison on your weapons before you fight once you have them (level 20 class quest)."}
 ]},
 {id: "mistakes", t: "Common Mistakes", type: "mistakes", q: 1, items: [
  {t: "Not training Dual Wield at 10", x: "Train it right away: it is a huge damage boost."},
  {t: "Expose Armor on mobs that die fast", x: "Only worth it when the target lives for the whole debuff."}
 ]}
];
exports.lvlSrc = [["WoW Forever talent and spell data (Wowhead database)", "https://www.wowhead.com/forever/talent-calc/rogue", "2026-12-21"], ["Method: Rogue leveling guide and talents", "https://www.method.gg/wow-forever/wow-forever-rogue-leveling-guide-and-talents", "2026-11-14"]];
