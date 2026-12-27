// Extra sections on the class pages of Rotations & Talents (/rotations/<class>/). One entry per class:
//  pick:  which spec to play: [what you want, "spec/activity" guide to open, why]
//  lvl:   leveling: x = short intro, rows = [level, [spells], what changes at that level]
//  now:   what WoW Forever changed for the class: [[spells], text]
// The raid priorities on the page are NOT written here: they come straight from the guides, so they always match them.
// Only write what the class's guides or talents.json already say. Text can use [[Spell Name]] links; mkrot.js checks every name.
module.exports = {
 warrior: {
  pick: [
   ["Big hits with one weapon", "arms/raiding", "Arms puts everything into a single two-hander, so one good weapon drop lifts the whole spec. You watch for Overpower procs instead of juggling two weapons, and Sweeping Strikes gives you real burst when a second enemy is close."],
   ["The most melee damage in good gear", "fury/raiding", "Fury grows with your gear more than the other two. With hit chance and strong weapons it deals top melee damage, but in weak gear you miss often and run out of Rage. If you just hit 60, expect a slow start."],
   ["Tanking for a group or raid", "protection/raiding", "Protection has Shield Wall every 4 minutes and strong threat on one target. Packs are harder, because Thunder Clap only reaches 4 enemies, so be ready to switch targets."],
   ["Leveling with a friend", "arms/leveling", "Arms is the easier build with a partner. Rend goes on early, you hit hard, and somebody else helps with the damage you take."],
   ["Leveling alone", "fury/leveling", "Fury heals itself with Blood Craze and Gore Drinker from about level 31, so you sit down to eat less. If you would rather never die, Protection is slower but handles several mobs at once."],
   ["Farming gold at 60", "fury/gold-farming", "The self-healing Fury build is made for Zul'Farrak, where the bosses are level 45 to 50 and you barely miss. It is a different build from the raid one, so plan on a respec."]
  ],
  lvl: {x: "Every Warrior starts the same way: Charge in, keep Battle Shout up and save some Rage for the next mob. The specs only start to feel different at level 30, and each one gets its main attack at level 40.", rows: [
   [4, ["Charge", "Rend"], "Your opener and your first bleed. Use Rend on mobs that will live long enough for it to tick."],
   [10, ["Defensive Stance", "Sunder Armor"], "The first real choice: with a shield you can already fight in Defensive Stance if you want to level as Protection."],
   [12, ["Overpower"], "Watch for a dodge. It is cheap and hits hard, whatever spec you play."],
   [20, ["Victory Rush", "Retaliation"], "Victory Rush heals you after a kill, which is when Warriors start to chain pulls. Retaliation is the button for a pull that went wrong."],
   [30, ["Sweeping Strikes", "Berserker Stance"], "Arms starts to cleave. Fury moves into Berserker Stance and stays there."],
   [36, ["Whirlwind"], "Your first strong hit on groups, up to 4 mobs at once."],
   [40, ["Mortal Strike", "Bloodthirst", "Shield Slam"], "The attack each spec is built around. If you have been unsure about your spec, this is the level to settle on one."]
  ]},
  now: [
   [["Rend"], "Rend scales with Attack Power and ignores armor, so it is worth a button for Arms in raids and not only while leveling."],
   [["Bloodthrill", "Overpower"], "With Bloodthrill, hitting a target that has your Rend can open up Overpower. You no longer have to wait for a dodge."],
   [["Victory Rush"], "A free attack after a kill that also heals you for 10% of your health. Every spec uses it while leveling."],
   [["Gore Drinker", "Blood Craze"], "These two Fury talents heal you while you fight. They are the reason Fury can level and farm alone."],
   [["Reckless Swings"], "Trades health for Rage: 25% of your base health for 5 extra Rage on each of your next 4 swings. Arms and Fury both use it when they run dry."],
   [["Spearing Strike"], "A Battle Stance attack that gives you 15 Rage instead of costing any. It is core for Arms and an option for Fury."]
  ]
 },
 mage: {
  pick: [
   ["Staying alive", "frost/raiding", "Frost is the safest Mage. Ice Barrier is part of the rotation, because it also raises your Frost damage, and Ice Block is there when a fight goes wrong. The price is lower damage on bosses that cannot be frozen."],
   ["Huge critical hits", "fire/raiding", "Fire builds Heating Up with crits and spends it on a fast Pyroblast. It needs critical strike to feel good, and you give up most of the defenses the other two specs have."],
   ["Burst you control", "arcane/raiding", "Arcane decides when its damage happens: stack Arcane Blast, press Arcane Power, unload. It asks the most from you, because every stack costs more mana and an empty Mage does nothing."],
   ["Running dungeons", "frost/dungeons", "Frost has a build made for dungeons that puts points into Blizzard and Cone of Cold and still keeps its single-target damage for bosses. Free food and water for the group helps too."],
   ["Leveling", "frost/leveling", "Frost is the best Mage spec to level with. Mobs are slowed or frozen before they reach you, and you never buy water. Change to Fire or Arcane at 60 if you want to raid as one of them."]
  ],
  lvl: {x: "A Mage kills from range and wants to be hit as little as possible. The whole plan is to slow the mob on the way in, freeze it when it arrives and step back. These are the levels where that plan gets better.", rows: [
   [4, ["Frostbolt"], "Slows everything it hits. Until you have more tools, open with Fireball and follow it with Frostbolt."],
   [10, ["Frost Nova"], "When a mob reaches you, freeze it, take a few steps back and keep casting."],
   [20, ["Ice Lance"], "An instant that is weak on its own and very strong on a frozen target. Freeze first, then press it."],
   [26, ["Cone of Cold"], "Winter's Chill stacks make it hit harder, so it is worth using even against one mob."],
   [40, ["Ice Barrier"], "A shield that also raises your Frost damage. From here on, keep it up in every fight."],
   [43, ["Arcane Concentration", "Missile Barrage"], "Your Frost tree is done and the rest goes into Arcane for free casts, which means less drinking."]
  ]},
  now: [
   [["Heating Up", "Pyroblast"], "Critical hits and Fire Blast build Heating Up. At 3 stacks Pyroblast casts 75% faster, which turns a slow opener into a main attack."],
   [["Ice Lance", "Fingers of Frost"], "Fingers of Frost lets Ice Lance hit as if the target were frozen. That is how Frost deals damage to bosses you cannot freeze."],
   [["Arcane Blast", "Arcane Wrath"], "Arcane has its own build and spend cycle: Arcane Blast adds spell damage with each stack, and Arcane Wrath cashes it in."],
   [["Missile Barrage"], "Makes Arcane Missiles free and twice as fast. Builds in all three specs pick it up."],
   [["Ice Barrier"], "Gives 15% Frost damage for a minute, on top of the shield. Letting it drop now costs you damage too."],
   [["Ignite"], "Your Ignite is your own now, so other Mages in the raid no longer take it over."]
  ]
 },
 druid: {
  pick: [
   ["An easy ranged rotation", "balance/raiding", "Balance is the simplest Druid to play: two spells to keep up and two to cast. You are rarely short on mana and you bring a critical strike aura. You do stand still a lot, and Hurricane is your only real answer to groups."],
   ["Melee damage", "feral/raiding", "The cat builds combo points and spends them on Rip and Ferocious Bite. It wants you behind the boss, and it takes more practice than Balance because you manage energy, bleeds and mana together."],
   ["Tanking", "feral/tanking", "The bear holds threat with Lacerate and Primal Bite. It uses the same talent tree as the cat, and the hybrid build does both jobs at about 95% strength."],
   ["Healing", "restoration/raiding", "Restoration heals ahead of the damage with spells you can cast on the move. It has no strong heal to spam, so it suits players who like to plan. Rebirth and Innervate are useful to any raid."],
   ["Leveling", "feral/leveling", "Feral is the fastest and most popular way up. You start as a bear at 10, become a cat at 20 and heal yourself between pulls. If you prefer casting, Balance works well from about level 30."]
  ],
  lvl: {x: "A Druid changes a lot while leveling, because each form plays in its own way. Visit your trainer every even level, since new spell ranks come that often.", rows: [
   [4, ["Moonfire", "Rejuvenation"], "Cast Wrath, keep Moonfire on the mob and Rejuvenation on yourself. Hit things with your weapon when the mana runs out."],
   [10, ["Bear Form"], "Comes from a class quest. Cast as the mob runs in, then shift and use Maul."],
   [20, ["Cat Form", "Prowl", "Shred"], "The big step up in speed. Open from stealth, behind the target."],
   [24, ["Rake"], "Your first cat bleed. Put it on early and build combo points while it ticks."],
   [32, ["Ravage"], "A stronger opener from Prowl. Skip it when you are chaining pulls and don't want to stop for stealth."],
   [40, ["Moonkin Form"], "If you moved to Balance, stay in it for every fight."],
   [44, ["Shifting Power"], "Turns mana into energy for the cat. Keep enough mana to heal between pulls."]
  ]},
  now: [
   [["Shred", "Claw"], "Weapon damage now counts in Cat and Bear Form, so a better weapon is a real upgrade for a Feral Druid."],
   [["Lacerate", "Primal Bite"], "The bear has two strong attacks of its own, so tanking is more than Maul and Swipe."],
   [["Eclipse", "Starfire"], "Wrath makes your next Starfires faster. Balance goes back and forth between the two instead of repeating one spell."],
   [["Wild Growth", "Swiftmend"], "Restoration has a group heal over time and an instant heal for emergencies."],
   [["Barkskin"], "You can use it while shapeshifted, so it is now a tanking cooldown."],
   [["Shifting Power"], "Trades mana for energy, which gives the cat a use for its mana bar in the middle of a fight."]
  ]
 }
};
