/* Warrior gold guide sections. Format: see cguide.js. */
CGUIDE.warrior={
 checked:"December 24, 2026",
 answer:"<b>In pre-raid gear, Alcaz Prison is the farm to learn as a Warrior, at {m:Alcaz Prison full clear} an hour.</b> Fury can clear almost the whole dungeon alone, and nearly every pack can drop a blue you can sell. If you have Mining 275, the Winterspring giants pay {m:Frostmaul giants and Rich Thorium} with less risk. Just hit 60? Start with the Zul'Farrak bosses, at {m:Zul'Farrak boss route}.",
 picks:[
  ["You're Fury in pre-raid gear","Alcaz Prison full clear","Grenades, bleed removal, anti-venom and elixirs"],
  ["You have Mining 275","Frostmaul giants and Rich Thorium","A shield. The giants are level 57 to 59 elites"],
  ["You have a shield and block gear","Blackmaw Hold furbolg clear","Elixirs and a full hour without breaks"],
  ["You like one long run","Krol'dok Stronghold full clear","About an hour. A shield with 150 block value"],
  ["You just hit 60","Zul'Farrak boss route","Dungeon gear and the Mallet. Enchanting helps"],
  ["You're 37 to 45","Arathi exile elementals","You'll be there for the Whirlwind Axe quest anyway"],
  ["You'd rather not play alone","Tank level 60 five-mans","A tank set. Groups come to you"]
 ],
 levels:[
  ["10-19","Take Mining now, because plate, stones and grenades all start with ore. <a href=\"/farm/gold-coast-quarry-mining-in-westfall/\">Gold Coast Quarry</a> in Westfall has ore nodes a new miner can use. Don't stop questing for it.",[["Gold Coast Quarry","z10"]]],
  ["20-29","Victory Rush comes at 20 and heals 10% of your health after a kill, every 30 seconds. That means less food. If you skin, the <a href=\"/farm/black-ravagers-in-southern-duskwood/\">Duskwood wolves</a> respawn almost at once.",[["Duskwood wolves","y3"]]],
  ["30-39","The Whirlwind Axe quest opens at 30 and sends you to Arathi for elemental charms. Before that camp, kill vortexes on the <a href=\"/farm/turtles-and-vortexes-on-the-shimmering-flats/\">Shimmering Flats</a> for Elemental Air, [[7069]] each today. Your first 100 gold goes to riding at 40.",[["Shimmering Flats","s12"],["Thundering Exiles","s14"]]],
  ["40-52","Miners should loop the <a href=\"/farm/crushridge-ogre-cave-mining-loop/\">Crushridge ogre cave</a>: one Mithril or Gold vein is nearly always up. At 46, the Blasted Lands beasts pay better. Pull two at once and use Sweeping Strikes.",[["Crushridge ogre cave","z4"],["Blasted Lands beasts","y20"]]],
  ["53-60","Fight <a href=\"/farm/warpwood-shredders-in-irontree-cavern/\">Warpwood Shredders</a> two or three at a time with Whirlwind and Cleave. They're easy to kill, and nothing there needs a dungeon entry.",[["Warpwood Shredders","w3"]]]
 ],
 run:{
  id:"alcaz",nav:"Alcaz Prison",t:"Solo Alcaz Prison, Step by Step",m:"Alcaz Prison full clear",
  intro:"Alcaz Prison is a level 48 to 55 dungeon on an island in Dustwallow Marsh, new in Forever. You kill nearly everything except the last boss. The gold comes from blues that aren't bound to you, not from the bosses.",
  need:[
   ["Dual-wield Fury","With Gore Drinker and Blood Craze. The <a href=\"/rotations/warrior/fury/gold-farming/\">Fury farming build</a> has both."],
   ["Two ways to stop bleeds","The Luffa trinket and a couple of Surgical Tourniquets. The hardest boss in here bleeds you twice."],
   ["Powerful Anti-Venom and a disease cure","The hounds' disease halves the healing you get from potions."],
   ["Grenades","For enemies that are already fighting each other at 1 health. Hit one first, or you get no loot."],
   ["Elixirs","Mongoose, Greater Strength, Greater Defense and Fortitude, plus Strength food. A campfire buff lasts the whole session."]
  ],
  steps:[
   ["Clear the naga side","Kill the Strashaz Soldiers first, because they stack Sunder Armor on you. Use Pummel on Frostbolt Volley."],
   ["Tidemistress Ca'zass","Kill her two casters first, and heal with Victory Rush after one of them."],
   ["Empty the cells before Overseer Wrex","Go back toward the entrance and turn right. Drag each cell and each middle pack back to the hallway, one at a time. Pull Wrex early and every cell joins him."],
   ["Loot his keyring","It opens the gate further in. Use Retaliation on Wrex if it's ready."],
   ["Stop the Chaplains","Interrupt their heals. Kill Conjurers before you touch their elementals."],
   ["The Questioner","The guard on the left can be pulled alone. The one on the right comes with the boss. Interrupt Drain Life."],
   ["The caster hall","Step behind the pillars so the casters have to come to you."],
   ["Katerina the Cleaner","The hardest fight. Save Recklessness or Retaliation for her. Remove the first bleed with the Luffa and the second with a Tourniquet."],
   ["Clear the last room and leave","Don't pull Zarla Ober. Walk out and reset."]
  ],
  loseT:"What Costs You Gold",
  lose:["Pulling Overseer Wrex before the cells are empty.","Disenchanting boss drops. Vendor them: the shards are worth less.","Counting on Darkmoon Card: Heroism. It had been working too often in here, and Blizzard fixed that on December 17."],
  perNote:"Loot luck decides your hour, because about one sellable blue drops in that time. These are the reports we have, next to today's estimate.",
  payH:["Report","Gold an hour"],
  pays:[["Five hours by one Warrior, before the December 17 fix","117g"],["Player round-up, December 21","60 to 80g"],["Our estimate today","{m:Alcaz Prison full clear}"]]
 },
 profs:[
  ["Mining","Take this first. It opens the Winterspring giants and the Crushridge cave. Thorium Ore sells for [[10620]] and Dark Iron Ore for [[11370]] each today."],
  ["Engineering","Makes the grenades you need in Alcaz Prison, from ore you mined yourself."],
  ["Enchanting","Turns cheap Zul'Farrak drops into Large Radiant Shards, [[11178]] each today. One Warrior did this at skill 1."],
  ["Blacksmithing","Every melee player buys sharpening stones. Look at <a href=\"/crafting-profits/blacksmithing/\">Crafting Profits</a> before you craft plate."]
 ],
 changes:[
  ["Nov 10","Sweeping Strikes no longer wastes charges on a single enemy","Better for pairs while you level."],
  ["Nov 20","Five dungeon entries an hour, down from ten","Only matters in Zul'Farrak, Maraudon and Shadowfang Keep."],
  ["Dec 1","Stamina gives 15 health a point, up from 10","Gore Drinker heals a share of your health, so it heals more too."],
  ["Dec 15","Mortal Strike deals 150% weapon damage, up from 100%","Arms kills single targets faster."],
  ["Dec 17","Darkmoon Card: Heroism lost its extra procs in strongholds","Alcaz Prison runs are slower and riskier."]
 ],
 faq:[
  ["What is the best gold farm for a Warrior at 60?","Alcaz Prison for a Fury Warrior in pre-raid gear, at {m:Alcaz Prison full clear} an hour. With Mining 275, the Frostmaul giants and Rich Thorium pay {m:Frostmaul giants and Rich Thorium}."],
  ["Can Warriors solo farm in WoW Forever?","Yes. Gore Drinker, Blood Craze and Victory Rush heal you while you fight. Alcaz Prison, Krol'dok, Blackmaw Hold, Zul'Farrak and Maraudon have all been cleared by one Warrior."],
  ["Is Fury or Protection better for farming?","Fury for Alcaz Prison and Zul'Farrak. For Krol'dok, Blackmaw Hold and Maraudon, players mix the two: about 31 points in Fury for Gore Drinker, 20 in Protection, and a shield."],
  ["Does Bloodthirst still heal?","No. In Forever it gives 10% movement speed. Your healing comes from Gore Drinker, which Bloodthirst can trigger."],
  ["How do Warriors make gold while leveling?","Mine from level 10, collect cloth from quest mobs, and farm Elemental Air on the Shimmering Flats from 33."]
 ]
};
CGSPEC.warrior={
 "Arms":["Farming as Arms","Look for pairs. Sweeping Strikes copies your next five attacks onto a second enemy, and it's back every 30 seconds. Add Whirlwind from level 36.","This is a leveling spec for gold. Every solo dungeon route with a timed hour behind it was run as Fury or a Fury and Protection mix.","Weak spot: healing. Outside Victory Rush, you have little, so carry bandages."],
 "Fury":["Farming as Fury","Gore Drinker is why Fury can farm alone. Enrage, Bloodrage, Bloodthirst and a few other buttons make your next three swings heal 1% of your health each, so fast weapons heal more often.","Don't stack hit for old dungeons. Zul'Farrak's bosses are level 45 to 50, and you'll rarely miss.","Weak spot: burst damage. Save Death Wish and Retaliation for bosses and bad pulls, not for trash."],
 "Protection":["Farming as Protection","Every block gives 5 Rage with Shield Specialization, and Master of Defense does the same for dodges and parries. The more enemies hit you, the more you can press.","Vanguard lets you Charge in Defensive Stance, so you can start pulls without changing stance.","Weak spot: slow kills. That's why most solo farmers put 31 points in Fury and only 20 here."]
};
