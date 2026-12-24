/* Paladin gold guide sections. Format: see cguide.js. */
CGUIDE.paladin={
 checked:"December 24, 2026",
 answer:"<b>The Barrow Deeps frost elementals pay a Paladin most, {m:Barrow Deeps frost elementals} an hour, but you need raid-ready tank gear and someone to hold the group.</b> Without that, pull Warpwood Shredders from level 53 for {m:Warpwood Shredders}. Once you have a block set and Mining, try Shaper's Terrace or Hearthglen. Skilled Paladins have timed 90 gold or more an hour in both, though we put a normal hour at about half that.",
 picks:[
  ["You have 430 Defense and 7,000 health","Barrow Deeps frost elementals","Elixirs, Enchanting, and someone to hold the group"],
  ["You're 53 or higher, any gear","Warpwood Shredders","No dungeon and no key. Pull three or four"],
  ["You have a block set and Mining","Shaper's Terrace AoE with Mining","Kill the plants first and Cleanse as you go"],
  ["You want to stay outdoors","Hearthglen AoE with Mining","Three Scarlet packs at a time, then two ore nodes"],
  ["You just hit 60","Zul'Farrak five-boss route","The Mallet of Zul'Farrak. Protection or Retribution"],
  ["You're Alliance and want it simple","The Stockade AoE runs","Whole rooms at once, right in Stormwind"],
  ["You're 49 to 58","Sorrow Hill and Dalson's Tears AoE","Undead pulls that also pay a lot of experience"]
 ],
 levels:[
  ["10-19","Don't farm yet. Paladins get riding and a mount from a free class quest at 40, so you don't have to save the 100 gold other classes need. Take Mining and pick up ore between quests.",[["Gold Coast Quarry ore","z10"]]],
  ["20-32","You learn Exorcism at 20, and it only works on Undead and Demons. That makes the crypt under <a href=\"/farm/dawning-wood-catacombs-under-raven-hill/\">Raven Hill</a> a good fit at 26 to 29, though nobody has timed it. For cloth, pull pairs at <a href=\"/farm/syndicate-at-northfold-manor/\">Northfold Manor</a>.",[["Northfold Manor","s10"]]],
  ["33-45","Swirling Vortexes on the <a href=\"/farm/turtles-and-vortexes-on-the-shimmering-flats/\">Shimmering Flats</a> drop Elemental Air, which sells for [[7069]] each today. Check that price first, because it moves a lot. From 40, miners can loop the <a href=\"/farm/crushridge-ogre-cave-mining-loop/\">Crushridge ogre cave</a>.",[["Shimmering Flats","s12"],["Crushridge ogre cave","z4"]]],
  ["46-52","Blasted Lands beasts drop parts other players buy for buff quests. At 49, go to <a href=\"/farm/undead-at-dalsons-tears-and-sorrow-hill/\">Sorrow Hill</a> instead if you want levels too: players report 60,000 to 110,000 experience an hour there.",[["Blasted Lands beasts","y20"],["Sorrow Hill undead","y34"]]],
  ["53-60","Pull <a href=\"/farm/warpwood-shredders-in-irontree-cavern/\">Warpwood Shredders</a> until you're strong enough for the Scarlet packs in <a href=\"/farm/scarlet-crusade-at-hearthglen/\">Hearthglen</a>. Holy Wrath arrives at 50 and stuns Undead and Demons for 2 seconds, so Scourge camps get safer too.",[["Warpwood Shredders","w3"],["Hearthglen with Mining","z6"]]]
 ],
 run:{
  id:"zf",nav:"Zul'Farrak route",t:"Paladin Zul'Farrak Route, Step by Step",m:"Zul'Farrak five-boss route",
  intro:"This is the first solo dungeon to learn at 60. The enemies are only level 45 to 50, normal tank gear is enough, and a run takes about 10 minutes because you skip nearly everything except the bosses.",
  need:[
   ["Mallet of Zul'Farrak","Summons Gahz'rilla. Kill Qiaga the Keeper at the Altar of Zul in the Hinterlands for the Sacred Mallet, then use it at the altar on top of Jintha'Alor."],
   ["A Protection build","The <a href=\"/rotations/paladin/protection/aoe-farming/\">AoE farming build</a> works, and so does a normal dungeon tank build. Retribution can do it too, with more healing."],
   ["Dragonbreath Chili","Adds fire damage to your swings. Spell damage food helps as well."],
   ["Empty bags","Most of the gold is weapons and armor you sell to a vendor."]
  ],
  steps:[
   ["Theka the Martyr","Judge Seal of Wisdom on him to get mana back, then fight with Seal of Righteousness. He turns immune at about 30% health, so save Hammer of Justice for that moment and push him through it."],
   ["Witch Doctor Zum'rah","Keep Consecration down and Holy Shield up. His zombies are Undead, so Exorcism and Holy Wrath work on them. Kill his Healing Wards and totems, then loot his chest."],
   ["Ruuzlu, then Chief Ukorz Sandscalp","Players reach them early with a jump over the wall, which takes practice. Kill Ruuzlu first, with Retribution Aura and Holy Shield up. If a Shadowhunter polymorphs you, Divine Shield breaks it. Can't land the jump? Skip these two."],
   ["Hydromancer Velratha","Stay along the left wall to get past the elite. She has little health and dies fast."],
   ["Gahz'rilla","Ring the gong with your Mallet and fight in the water. The knock-up then drops you in water, so you take no fall damage."],
   ["Leave and reset","Run out, sell when your bags are full, and go again. You get five dungeon entries an hour."]
  ],
  loseT:"What Slows You Down",
  lose:["Clearing trash on the way. It's worth far less than the next boss.","Doing the pyramid stairs event every run. It's slow, so save it for the last run of the hour.","Disenchanting everything. A Large Radiant Shard sells for [[11178]] today, so vendor any drop worth more than that."],
  per:12,perNote:"One tracked Paladin run made 12 gold in just over 10 minutes, and a full hour made 56 gold, both without Enchanting (December 12). Another player's best hour was 82.8 gold. Our {m:Zul'Farrak five-boss route} estimate is lower because it allows for bad loot and slower runs.",
  payH:["Runs an hour","At 12 gold a run"],
  pays:[["3, while you learn",3],["4, a good hour",4],["5, the most you can enter",5]]
 },
 profs:[
  ["Mining","The best pick for a Paladin. Shaper's Terrace and Hearthglen both have ore inside the pull, and an Arcane Crystal sells for [[12363]] today."],
  ["Enchanting","Needed to get full value from Barrow Deeps, where the epics are bound to you. Players report that skill 1 is enough to disenchant."],
  ["Blacksmithing","Plate is worn only by Warriors and Paladins. Check <a href=\"/crafting-profits/blacksmithing/\">Crafting Profits</a> before you buy a plan, because many pieces sell slowly."],
  ["Herbalism","The quiet choice for Holy. Herb nodes give about twice as many herbs since December 17, and prices fell with it."]
 ],
 changes:[
  ["Nov 20","Five dungeon entries an hour, down from ten","The Stockade hits this limit. Zul'Farrak just fits."],
  ["Nov 25","Exorcism can crit","Undead camps die a little faster."],
  ["Dec 1","Outdoor enemies deal 20% more damage","Smaller pulls in Hearthglen and the Plaguelands."],
  ["Dec 7","Holy Shield and Seal of Fury deal about 18% less damage","Block and reflect gear matters more. Improved Righteous Fury now cuts damage taken by up to 12%."],
  ["Dec 10 to 16","Barrow Deeps trash lost health and damage three times","The frost elementals got easier."]
 ],
 faq:[
  ["What is the best gold farm for a Paladin at 60?","With raid-ready gear, the Barrow Deeps frost elementals at {m:Barrow Deeps frost elementals} an hour. With normal gear, Warpwood Shredders at {m:Warpwood Shredders}. With a block set and Mining, Shaper's Terrace at {m:Shaper's Terrace AoE with Mining} or Hearthglen at {m:Hearthglen AoE with Mining}, and more if you play them well."],
  ["Which Paladin spec is best for gold farming?","Protection, by a wide margin. Every block can deal damage and give mana back, so it can hold a whole pack. Retribution is fine for Zul'Farrak and small camps. Holy earns more by healing groups."],
  ["How many enemies should a Paladin pull?","Four outdoors. Consecration deals its full damage to only the first four enemies. Bigger dungeon pulls work because block and reflect effects hit everything that attacks you."],
  ["Do Paladins have to buy a mount?","No. Class quests at 40 and 60 give you the mounts and the riding skill. The <a href=\"/blog/paladin-epic-mount-quest-wow-forever/\">level 60 quest</a> still costs about 500 gold."],
  ["What gear should I buy first for AoE farming?","A Thorium Shield Spike, then a slow one-handed weapon, then a shield with high block value. Our <a href=\"/blog/best-protection-paladin-farming-gear-wow-forever/\">farming gear guide</a> ranks them."]
 ]
};
CGSPEC.paladin={
 "Holy":["Farming as Holy","Holy Conduit cuts the mana cost of Consecration, Exorcism and Holy Wrath by 40%, and Reverence keeps 30% of your mana regeneration going while you cast. Together they make Undead camps possible without drinking after every pull.","For steady gold, heal dungeons. Healers find groups quickly, and you roll on the same loot as everyone else.","Weak spot: killing speed. If you farm alone every day, switch to Protection."],
 "Protection":["Farming as Protection","Get hit on purpose. Shield Specialization gives back 4% of your maximum mana on a block, up to once every 3 seconds, and Holy Shield hurts whatever you blocked. The <a href=\"/rotations/paladin/protection/aoe-farming/\">AoE farming build</a> has the talents and the pull order.","Keep Righteous Fury on even when you're alone. Improved Righteous Fury and Iron Creed only cut your damage taken while it's active.","Weak spot: casters and stuns. You can't block most spells, and a stunned Paladin can't block at all."],
 "Retribution":["Farming as Retribution","Pull three or four enemies, no more. Your swings hit one target, so Consecration does the work on the rest. With a two-hander, Two-Handed Weapon Specialization raises your Holy damage too.","Pursuit of Justice makes you 15% faster on foot and mounted. That helps on every ore or herb loop.","Weak spot: big pulls. You don't have the blocks that keep Protection alive and full of mana."]
};
