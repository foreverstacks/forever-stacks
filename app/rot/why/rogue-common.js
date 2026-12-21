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
 {t: "Hit and expertise", x: "Fewer missed and dodged attacks. Then Agility."},
 {t: "Critical chance", x: "Then Strength and Stamina."}
]};
exports.basics = {id: "basics", t: "Resource Rules", type: "list", items: [
 {a: "Slice and Dice", t: "Keep it up 100% of the fight, with as few combo points as you can."},
 {t: "Never sit at full Energy, and never build past 5 combo points."},
 {t: "Use your cooldowns as often as you can make good use of them."}
]};
