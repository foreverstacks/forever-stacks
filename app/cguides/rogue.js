/* Rogue gold guide sections. Format: see cguide.js. */
CGUIDE.rogue={
 checked:"December 24, 2026",
 answer:"<b>Blackrock Depths is where most Rogue gold comes from.</b> With almost no gear, you can run laps and only pick pockets for {m:BRD pickpocket only} an hour. Add the bosses once you have dungeon blues, and a 12-minute lap pays {m:BRD 12-minute boss lap}. The Dire Maul North tribute chest pays the most, {m:Dire Maul North tribute run}, but it needs raid gear or full world buffs.",
 picks:[
  ["You just reached 56","BRD pickpocket only","Stealth. Leveling gear is enough"],
  ["You have dungeon blues","BRD 12-minute boss lap","Preparation, Lockpicking 250 and two Vanishes a lap"],
  ["You're also an Enchanter","BRD four-boss disenchant route","A Death Mark build and Enchanting"],
  ["You have raid gear","Dire Maul North tribute run","Buffs, a stun-breaking trinket and Lockpicking"],
  ["You want something simple","Zul'Farrak boss route","The Mallet. No profession needed"],
  ["You'd rather gather","Stealth mining","Mining 230. Take the veins other miners fight for"],
  ["You're in your 40s","Southsea Pirates at Lost Rigger Cove","Lockpicking, for the footlockers and the ship chest"]
 ],
 levels:[
  ["10-19","Pick Pocket comes at 4, so take the coin before every humanoid you kill. Learn Herbalism: Mageroyal and Briarthorn can also give Swiftthistle, which goes into Thistle Tea for other Rogues.",[]],
  ["20-29","Level Lockpicking on every box you find, because Blackrock Depths will ask for 250 later. The <a href=\"/farm/defias-enchanters-at-addles-stead/\">Defias at Addle's Stead</a> in Duskwood are humanoids with pockets.",[["Defias Enchanters","s9"]]],
  ["30-39","Try the rare bosses in the Scarlet Monastery Graveyard. If none is up, leave and reset. For cloth, take the pairs at <a href=\"/farm/syndicate-at-northfold-manor/\">Northfold Manor</a> with Blade Flurry.",[["Northfold Manor","s10"],["Shimmering Flats","s12"]]],
  ["40-55","The <a href=\"/farm/southsea-pirates-at-lost-rigger-cove/\">pirates in Tanaris</a> pay you three ways: pockets, bodies and footlockers. When you're bored of them, kill the <a href=\"/farm/vultures-basilisks-and-boars-near-dreadmaul-post/\">Blasted Lands beasts</a>.",[["Southsea Pirates","y18"],["Blasted Lands beasts","y20"]]],
  ["56-60","Start pickpocketing in Blackrock Depths now. You don't have to win fights there, so level 56 is enough. Outdoors, the <a href=\"/farm/mossflayer-trolls-at-zulmashar/\">Zul'Mashar trolls</a> carry coin and Powerful Mojo, [[12804]] each today.",[["Zul'Mashar trolls","y25"]]]
 ],
 run:{
  id:"brd",nav:"BRD Boss Lap",t:"Blackrock Depths Boss Lap, Step by Step",m:"BRD 12-minute boss lap",
  intro:"One lap takes you from the entrance to the bar and back out, with five bosses and as many pockets as you can reach. You fight only the bosses. Everything else gets sapped or robbed.",
  need:[
   ["A Subtlety build with Preparation","You need two Vanishes and two Sprints in one lap. Quick Getaway lets you sap a second enemy and makes you faster after each Sap."],
   ["Lockpicking 250","For the garrison door. It also opens the crates on the way."],
   ["Pre-raid gear","A dagger helps Ghostly Strike and Hemorrhage. If a boss lives through your opener, get more gear and run the pickpocket laps first."],
   ["One sharpening stone and cheap food","Poisons last a whole lap in Forever and work together with stones."],
   ["A Pick Pocket and Sap macro","One button that robs an enemy, then saps it. It saves minutes over an evening."]
  ],
  steps:[
   ["Sprint in and pick the garrison door","Rob the first guards. Sap the first and last enemy of each pack, because the speed bonus after a Sap is what makes the lap quick."],
   ["Stay away from the Fireguards","Their fire aura breaks Stealth."],
   ["Pyromancer Loregrain","Ghostly Strike, Death Mark, Rupture, then Vanish."],
   ["Run the upper halls to the Grim Guzzler","Rob everyone you pass, but stand still for each one. Pick Pocket only works in melee range."],
   ["Hurley Blackbreath","Break his kegs to call him. Sap his two helpers, burst him, then use Preparation and Vanish while he bleeds."],
   ["Plugger Spazzring","Rob the bar while your health comes back. Fight Plugger beside the tables, so you can hide from his Immolate and Shadow Bolts."],
   ["Verek and Warder Stilgiss","Sprint and jump the fence. Open with Premeditation when it's ready. Stand right on top of Stilgiss so his Frost Nova can't leave you out of reach."],
   ["Leave and reset","Sell when your bags are full, not after every lap."]
  ],
  loseT:"What Gets a Rogue Killed or Slowed Down",
  lose:["Moving while you pick a pocket. You get nothing and may bump into the target.","A sixth lap in the same hour. The dungeon locks you out, so stretch a lap with more pockets instead.","Opening a chest through a wall. One Scholomance chest trick led to economy bans, so leave those alone."],
  perNote:"These players had world buffs or very practiced routes. Expect less for your first evening.",
  payH:["Report","Gold an hour"],
  pays:[["One hour without coffer keys, December 7","112g"],["A similar lap, November 29","77 to 80g"],["Our estimate today","{m:BRD 12-minute boss lap}"]]
 },
 profs:[
  ["Enchanting","The best partner for boss laps: disenchant blues that sell for little. Large Radiant Shards from older dungeons sell for [[11178]] each today."],
  ["Mining","Stealth gets you to guarded veins. Dark Iron Ore sells for [[11370]] and Thorium Ore for [[10620]] each today."],
  ["Herbalism","Pick herbs inside enemy camps without a fight. Blindweed sells for [[8839]] and Dreamfoil for [[13463]] each today."],
  ["Skinning and Leatherworking","You wear what you make. Check the Devilsaur and scorpid pieces on <a href=\"/crafting-profits/leatherworking/\">Crafting Profits</a> first."]
 ],
 changes:[
  ["Nov 20","Five dungeon entries an hour, down from ten","A 12-minute lap is now the right length."],
  ["Dec 1","Enemies in level 50+ dungeons hit 10% harder","Getting caught in Blackrock Depths hurts more."],
  ["Dec 3","Tribute buffs in Dire Maul North end when you die","One death can ruin the hour."],
  ["Dec 7","Eviscerate +11%, Garrote and Rupture +18%, poisons up 20 to 35%","Bosses die faster than in older timed runs."]
 ],
 faq:[
  ["What is the best gold farm for a Rogue?","The Dire Maul North tribute run has the highest estimate, {m:Dire Maul North tribute run} an hour, but it needs raid gear. For most Rogues it's the Blackrock Depths boss lap, at {m:BRD 12-minute boss lap}."],
  ["Is pickpocketing worth it in WoW Forever?","Yes. Laps in Blackrock Depths with no bosses pay {m:BRD pickpocket only} an hour, and leveling gear is enough."],
  ["Does Sap break Stealth?","No. In Forever, you can sap an enemy and keep sneaking. With Quick Getaway you can hold one extra target."],
  ["How much Lockpicking do I need?","250 for the Blackrock Depths laps. The inner door in Dire Maul North needs a high skill as well."],
  ["Which Rogue spec is best for gold?","Subtlety, for Preparation, Quick Getaway and better Stealth. Combat is good for Zul'Farrak and for pairs of humanoids while you level."]
 ]
};
CGSPEC.rogue={
 "Assassination":["Farming as Assassination","Camouflage lets you move faster in Stealth, and Improved Poisons saves half your poison charges. Both help when you rob one camp for an hour.","It suits outdoor humanoids, where you open on one target and leave the others sapped.","Weak spot: a second enemy. You have no cleave, so pull with care."],
 "Combat":["Farming as Combat","Blade Flurry hits a second enemy for 15 seconds, and Hack and Slash gives axes and swords extra attacks. Look for camps where enemies stand in twos.","Endurance cuts Sprint and Evasion cooldowns by 60%, so you'll have an escape ready for most mistakes.","Weak spot: sneaking. Enemies near your level notice you sooner than they notice a Subtlety Rogue."],
 "Subtlety":["Farming as Subtlety","Master of Deception makes you harder to see, and Dirty Tricks halves the cost of Sap. You spend the whole dungeon choosing fights instead of having them.","Death Mark, Rupture and then Vanish is the pattern for bosses: the bleed keeps working while you hide.","Weak spot: long fights. If a boss is still at half health after your opener, use Preparation or leave."]
};
