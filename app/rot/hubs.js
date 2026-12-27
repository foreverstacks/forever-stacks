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
 },
 paladin: {
  pick: [
   ["Healing the tank", "holy/raiding", "Holy is easy to learn and hard to kill. Flash of Light covers most of the fight, and critical heals give mana back. The weak spot is group damage, because Light's Vigil is the only heal that reaches a whole party."],
   ["Tanking", "protection/raiding", "Protection holds threat with Holy damage from every swing and block, so there is little to track. It runs on mana instead of Rage, which means you plan Consecration around your mana bar."],
   ["Melee damage", "retribution/raiding", "Retribution has a short priority list and gets most of its damage from seals. You also bring blessings and Cleanse. The trade is no interrupt and few ways to catch a target that moves."],
   ["Healing small groups", "holy/dungeons", "In a five-player group most damage lands on the tank, and that is what Oath of Light is for. The dungeon build plays the same as the raid one and adds a little damage on packs."],
   ["Leveling", "retribution/leveling", "Start as Retribution for its mana talents and the 15% run speed from Pursuit of Justice. If you like pulling groups, add a Protection build at level 40, when Dual Specialization unlocks for 50 gold."],
   ["Farming packs for gold", "protection/aoe-farming", "This is what Protection is known for: gather melee mobs, put your back to a wall and let the blocks do the work. It goes badly against casters and anything that stuns, so choose the spot with care."]
  ],
  lvl: {x: "A Paladin has almost the whole toolkit by level 20, so the early levels teach you the class quickly. You can also heal yourself, so most mistakes are easy to fix.", rows: [
   [4, ["Judgement"], "Use it whenever it is ready. It costs no global cooldown and your Seal stays on."],
   [6, ["Holy Strike"], "Your first attack button. Until now you were mostly swinging and waiting."],
   [10, ["Seal of Fury", "Righteous Fury"], "With a shield, this is when you can start learning to tank. Judging Seal of Fury also taunts, so don't use it when somebody else is tanking."],
   [16, ["Retribution Aura"], "Hurts everything that hits you. It gets better the more mobs you pull."],
   [20, ["Consecration"], "Your first way to damage a group. It drains mana fast, so leave it alone on single mobs."],
   [22, ["Seal of Command"], "The Retribution build picks it up here, and it becomes the seal you fight with."],
   [42, ["Holy Shield"], "The Protection build gets it here. This is the point where big pulls start to pay off."],
   [44, ["Hammer of Wrath"], "Finishes a mob below 20% health from range, which is handy when it tries to run."]
  ]},
  now: [
   [["Seal of Fury"], "A seal made for tanking. It adds Holy damage to each swing, gives you a small shield, and its Judgement is your taunt."],
   [["Judgement"], "Judging no longer uses up your Seal, so there is no reason to hold it back."],
   [["Holy Strike"], "An instant melee attack that every Paladin learns at level 6."],
   [["Unsealed Wrath"], "Stores up to 3 copies of your Seal. Hit with a different Seal and they all get their chance to fire, which is why Retribution swaps seals."],
   [["Oath of Light"], "Lasts an hour and makes your heals on one player stronger. Holy keeps it on the tank."],
   [["Templar's Bulwark"], "A shield as big as your whole health bar for 8 seconds. Protection uses it when a pull goes wrong."]
  ]
 },
 hunter: {
  pick: [
   ["An easy start", "beast-mastery/raiding", "Beast Mastery has the simplest rotation of the three. Your pet and two hawks do a big share of the damage, so a slow button press costs you less. The real skill is mana, which runs out if you press everything."],
   ["Big single shots", "marksmanship/raiding", "Marksmanship has few buttons and each one hits hard. You can play with no pet at all, which means nothing to feed or revive. Good gear makes it easy to pull threat, so keep Feign Death ready."],
   ["Fighting in melee", "survival/raiding", "Survival is a melee spec with a pet, and the hardest Hunter to play well. You react to Mongoose Bite procs and watch your aspect and tracking. It is one of the weakest specs against groups."],
   ["Leveling", "beast-mastery/leveling", "Beast Mastery is the safest leveling spec we cover. The pet holds the mob while you shoot, and Feign Death gets you out of bad pulls. Pack ammo and pet food, because both run out."]
  ],
  lvl: {x: "The first nine levels feel slow, because you have no pet yet and mobs walk straight up to you. From level 10 the plan is simple: mark the target, send the pet, let it hit a few times, then shoot.", rows: [
   [4, ["Serpent Sting"], "Use it while the mob is still walking toward you."],
   [6, ["Hunter's Mark", "Arcane Shot"], "Mark the target before you shoot. It is a habit you keep all the way to raids."],
   [10, ["Call Pet"], "The level that changes everything. Cats and raptors deal the most damage."],
   [12, ["Mend Pet"], "Heal the pet when it drops below half. Bringing back a dead one takes far longer."],
   [20, ["Aimed Shot", "Freezing Trap"], "Aimed Shot is your big hit while the pet holds the mob. Freeze a second mob and pull two at a time."],
   [25, ["Summon Hawk"], "The Beast Mastery build takes it here. Keep two hawks out before you use Arcane Shot, since the two share a cooldown."],
   [30, ["Feign Death"], "Drops you out of a pull that went wrong. From here on, you can walk away from most mistakes."],
   [40, ["Bestial Wrath", "Volley"], "Bestial Wrath gives your pet 50% more damage for tough mobs. Volley is for packs your pet can hold in one place."]
  ]},
  now: [
   [["Summon Hawk"], "Sends a hawk at your target for 18 seconds, and you can have two at once. It is a Beast Mastery talent with no Classic version."],
   [["Lone Wolf"], "15% more damage while you have no pet. That makes a petless Marksmanship Hunter a real raid build."],
   [["Sniper Shot"], "A slow, heavy shot on a 15 second cooldown. Marksmanship opens with it and uses it all fight."],
   [["Expose Prey", "Mongoose Bite"], "Hits on a target with Hunter's Mark can unlock Mongoose Bite, so you no longer have to dodge first."],
   [["Strider Kick"], "A melee attack that also makes you faster for 3 seconds. Survival uses it to get in and out of range."],
   [["Rapid Fire"], "Speeds up melee attacks as well as ranged ones, so it is Survival's biggest cooldown too."]
  ]
 },
 rogue: {
  pick: [
   ["Poison damage", "assassination/raiding", "A lot of Assassination's damage comes from poisons, and those ignore armor. The rotation is short and forgiving. Enemies that are immune to Nature damage are the bad matchup."],
   ["Steady damage and cleave", "combat/raiding", "Combat gets its damage from auto attacks, not from poisons or bleeds, so few enemies are a bad matchup. Blade Flurry hits a second enemy, and Adrenaline Rush gives you a big burst window. You can build it around daggers or other one-handed weapons."],
   ["Bleeds and stealth", "subtlety/raiding", "Subtlety is the one for players who like to keep track of things. You juggle several bleeds and slip back to Garrote in the middle of a fight. Enemies that can't bleed take away a big part of it."],
   ["Leveling alone", "combat/leveling", "Combat is the usual pick for solo play. Riposte and Blade Flurry help when a second mob joins, and you don't need to stand behind the target."],
   ["Leveling in a group", "subtlety/leveling", "Subtlety works better with a partner, because somebody else holds the mob while you attack from behind with Ambush and Hemorrhage."]
  ],
  lvl: {x: "Rogues depend on their weapons more than on their spells. Open from Stealth, build combo points and keep the attack speed buff running. Everything after level 22 makes that same loop faster or safer.", rows: [
   [4, ["Backstab"], "Needs a dagger and a spot behind the mob. If you can't get there, keep using Sinister Strike."],
   [10, ["Slice and Dice"], "Your main finisher while leveling. Train Dual Wield at this level too, because a second weapon is a huge jump in damage."],
   [18, ["Ambush"], "A heavy opener for mobs that will die fast. Use Garrote on the ones that will live through the bleed."],
   [22, ["Vanish"], "Ends a fight you are losing. Before this, Evasion is your main way out."],
   [24, ["Shank"], "Gives back more Energy than it costs, so use it whenever you are not close to full."],
   [32, ["Blade Flurry"], "The Combat build gets it here, and pulling two mobs stops being scary."],
   [34, ["Hemorrhage"], "The Subtlety build switches to it as the main builder."],
   [36, ["Cold Blood"], "A sure critical hit. Save it for an Eviscerate with 5 combo points."]
  ]},
  now: [
   [["Shank"], "An off-hand attack that costs 5 Energy and gives you 25. All three specs use it."],
   [["Venom"], "After a Shank, your poisons deal 30% more damage for 6 seconds. This is what Assassination is built around."],
   [["Ghostly Strike", "Garrote"], "Ghostly Strike lets you use Garrote without being in Stealth, so Subtlety can keep it running on a boss."],
   [["Death Mark"], "A finisher that stores part of your damage and deals it again after 6 seconds. Bleeds count double."],
   [["Hack and Slash"], "One Combat talent covers every weapon type, with a different bonus for each. Your weapon drop decides which one you get."],
   [["Sap"], "No longer takes you out of Stealth, which makes it reliable in dungeons."]
  ]
 },
 priest: {
  pick: [
   ["Healing with many tools", "holy/raiding", "Holy has a heal for every situation and is the more flexible of the two healers. You choose the right spell and rank for each hit. The strongest heals are slow, so you need to see damage coming."],
   ["Stopping damage early", "discipline/raiding", "Discipline shields people before they get hurt. It feels great when you know the fight and wasteful when you don't, because shielding everyone empties your mana. Power Infusion makes one caster in the raid very happy."],
   ["Dealing damage", "shadow/raiding", "Shadow keeps two damage over time spells up and fills with Mind Blast and Mind Flay. You still bring Fortitude and other buffs. Moving a lot hurts your damage."],
   ["Healing dungeons", "discipline/dungeons", "One tank and one group suits Discipline well: shield, Penance, repeat. The hybrid build can also help with damage when nobody is hurt."],
   ["Leveling", "shadow/leveling", "Shadow works from level 10 all the way up. Another good route is Discipline until 39 and a respec to Shadow at 40, when Shadowform arrives."]
  ],
  lvl: {x: "Until level 40 a Priest levels with a wand. You start the fight with a shield and a spell or two, then let the wand finish so your mana lasts. Buy or craft one at level 10 and keep upgrading it.", rows: [
   [4, ["Shadow Word: Pain"], "Put it on early and let it work. It also claims the mob for you right away, which helps in crowded areas."],
   [6, ["Power Word: Shield"], "Cast it before the pull. Hits won't slow down your casting while it holds."],
   [10, ["Mind Blast"], "Your opener from here on. This is also when you want your first wand."],
   [20, ["Devouring Plague", "Fear Ward"], "Every Priest learns both, whatever race you picked."],
   [32, ["Shadow Word: Death"], "Good for finishing a mob. If the mob survives, you lose 30% of your health, so check your own bar first."],
   [40, ["Shadowform"], "The end of the wand phase. Shadow spells cost half as much and you lean on them instead of the wand."]
  ]},
  now: [
   [["Soul Warding"], "Removes the cooldown on Power Word: Shield and makes it 60% cheaper. Discipline is built on it."],
   [["Penance"], "A fast, strong heal that you can also aim at an enemy for Holy damage."],
   [["Prayer of Mending"], "Heals the next time its target is hit, then jumps to somebody else, up to 5 times."],
   [["Litany of Light"], "Pays back a bit of mana when your next heal is a different spell. Holy alternates Greater Heal and Heal because of it."],
   [["Shadow Word: Death"], "A strong hit that Shadow uses on cooldown. It hurts you if the target lives."],
   [["Devouring Contagion"], "When a target dies with your Devouring Plague on it, the plague spreads to 2 more enemies. It turns dungeon packs into easy damage."]
  ]
 },
 shaman: {
  pick: [
   ["Casting from range", "elemental/raiding", "Elemental is mostly Lightning Bolt, with Flame Shock kept up and a burst window from Lightning Mastery. It is strong on packs. Mana is tight and you make a lot of threat, so give the tank a moment."],
   ["Melee and spells together", "enhancement/raiding", "Enhancement has the most going on. You swing a two-hander, watch for 5 stacks of Maelstrom Weapon and throw instant Lightning Bolts. A good weapon matters a lot, and so does staying in melee range."],
   ["Healing groups", "restoration/raiding", "Restoration is the one to pick if you like healing several people at once. Chain Heal jumps between injured players and gets stronger when the first one has Riptide. Cast times are long, and it is weak on its own."],
   ["Running dungeons", "enhancement/dungeons", "The dungeon build gives up some burst for mana, because dungeon runs are long. You bring totems for the group and Fire Nova for packs."],
   ["Leveling", "enhancement/leveling", "Enhancement is the strongest leveling spec for a Shaman. You hit hard, interrupt with Earth Shock and can heal yourself or a friend when you need to."]
  ],
  lvl: {x: "A Shaman has a lot of buttons early and not enough mana for all of them. Drop one totem, keep Flame Shock on the mob and let your weapon do the rest. A slow, heavy weapon is always the better choice.", rows: [
   [4, ["Earth Shock"], "Damage and an interrupt in one button. Save it for casters when you fight them."],
   [10, ["Flame Shock", "Searing Totem"], "Open with Flame Shock, drop the totem and start swinging. You will do this for a long time."],
   [20, ["Ghost Wolf", "Call of the Elements"], "Ghost Wolf makes you 40% faster outdoors. Call of the Elements drops all your totems with one press."],
   [25, ["Stormstrike"], "The Enhancement build gets it here. Use it on cooldown, then follow with Earth Shock."],
   [30, ["Windfury Weapon"], "Change from Rockbiter Weapon to this one and pick up a slow two-hander."],
   [40, ["Rage of the Farseer", "Chain Heal"], "Enhancement gets 30% attack speed for tough mobs. Healers get the spell they will use for the rest of the game."]
  ]},
  now: [
   [["Maelstrom Weapon"], "Melee hits make your next Lightning Bolt faster, cheaper and stronger. At 5 stacks it is instant."],
   [["Riptide"], "Heals over time and makes Chain Heal 50% stronger on that target. Restoration uses it on cooldown."],
   [["Lightning Mastery"], "For 15 seconds Chain Lightning has no cooldown and Lightning Bolt casts faster."],
   [["Fire Nova"], "Explodes around your Fire totem. No totem means no explosion, so place one first."],
   [["Rage of the Farseer"], "30% attack speed for 25 seconds, only for you. Enhancement uses it as its main cooldown."],
   [["Call of the Elements"], "Places up to 4 totems at once, so setting up for a pull takes one press."]
  ]
 },
 warlock: {
  pick: [
   ["Damage over time", "affliction/raiding", "Affliction has some of the strongest single-target damage once its spells are running. It starts slowly, so short fights don't suit it. Low threat is a nice bonus."],
   ["Fighting with a demon", "demonology/raiding", "Demonology asks you to look after your demon, because it has to stay alive and attacking. In return you are very safe with Soul Link, and the last 35% of a boss is where the spec shines."],
   ["Hitting several targets", "destruction/raiding", "Destruction is the best of the three when there is more than one enemy. On a single boss it sits a bit behind the other two. The rotation is direct, with few things to track."],
   ["Leveling", "affliction/leveling", "Affliction lets you take a hit and drain the health right back, so you stop to rest less often. All three specs play much the same at low levels, so you lose nothing by starting here."],
   ["Leveling with fire spells", "destruction/leveling", "If curses and drains bore you, Destruction levels fine with Immolate and Conflagrate. Finish mobs with Shadowburn to get your Soul Shard back."]
  ],
  lvl: {x: "Your demon is half of your character while leveling. Send it in first, put your spells on the mob, and save mana with a wand. Get that wand early, because it cuts the time you spend drinking.", rows: [
   [4, ["Corruption"], "Worth casting only when the mob will live long enough to take the damage."],
   [8, ["Bane of Agony"], "The same rule. On weak mobs, skip it and save the mana."],
   [10, ["Summon Voidwalker"], "Comes from a class quest and tanks for you. Leveling gets a lot calmer."],
   [14, ["Drain Life"], "Turns a mob's health into yours. From about level 30 you can use it to tank mobs yourself."],
   [24, ["Shadowburn"], "The Destruction build takes it here. Cast it just before the mob dies."],
   [29, ["Conflagrate"], "Also Destruction. Use it on a mob that has Immolate for quick damage."]
  ]},
  now: [
   [["Wrack"], "A channel that makes Corruption, Bane of Agony and Siphon Life tick twice as fast. It replaces Shadow Bolt as filler for one Affliction build."],
   [["Demonic Pact", "Demonic Sacrifice"], "Sacrifice one demon, summon a different one and keep the bonus. Only Demonology can have both."],
   [["Demonic Brand", "Searing Pain"], "Searing Pain marks the target, and your demon's next 6 attacks on it hit harder."],
   [["Decimation", "Soul Fire"], "Below 35% health, your fillers make Soul Fire 40% faster and free of Soul Shards."],
   [["Shadow and Flame", "Conflagrate"], "Conflagrate no longer eats your Immolate, so Destruction can use both all fight."],
   [["Bane of Havoc"], "Copies 15% of the damage you do to other targets onto the one you mark."]
  ]
 }
};
