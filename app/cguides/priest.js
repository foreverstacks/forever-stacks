/* Priest gold guide sections. Format: see cguide.js. */
CGUIDE.priest={
 checked:"December 24, 2026",
 answer:"<b>Shadow is the farming spec, and Dire Maul East is its best route at {m:Dire Maul East as Shadow} an hour.</b> It takes practice. New to 60, or in cheap gear? Learn the Maraudon bosses first, at {m:Maraudon last bosses}: you only need about 4,500 health and a speed enchant on your boots. If you have Herbalism, a loop through the Eastern Plaguelands pays {m:Herbalism loop} with no dungeon at all.",
 picks:[
  ["You're Shadow in dungeon blues","Dire Maul East as Shadow","Swiftness Potions, Strong Anti-Venom and patience"],
  ["You just hit 60","Maraudon last bosses","The Scepter of Celebras and a boot speed enchant"],
  ["You have Herbalism 300","Herbalism loop","A mount. Any spec can do it"],
  ["You're 53 and leveling","Warpwood Shredders","Shadow with Devouring Contagion helps"],
  ["You want steady coin outdoors","Twilight cultists in Silithus","The quiet south-west camp"],
  ["You're Discipline or Holy","Heal level 60 five-mans","Healing gear. You'll rarely wait for a group"],
  ["You're leveling with Tailoring","Wand and Mind Flay cloth grind","A good wand and empty bags"]
 ],
 levels:[
  ["10-19","A wand is your cheapest weapon: buy or make a good one as soon as you can. Shield yourself, use Shadow Word: Pain, then wand until the enemy dies. Save every piece of Wool ([[2592]] each today).",[]],
  ["20-29","Dark Sacrifice at 20 trades health for mana, so you sit down less. The <a href=\"/farm/mudsnout-gnolls-at-nethander-stead/\">Mudsnout gnolls</a> in Hillsbrad are humanoids you can take one at a time.",[["Mudsnout gnolls","y4"]]],
  ["30-39","Move to Silk ([[4306]] each today). Try the <a href=\"/farm/syndicate-at-northfold-manor/\">Syndicate at Northfold Manor</a> or the <a href=\"/farm/witherbark-trolls-at-witherbark-village/\">Witherbark trolls</a>, both in Arathi. Levitate at 34 lets you cross water without swimming.",[["Northfold Manor","s10"],["Witherbark trolls","y6"]]],
  ["40-52","Shadowform halves the mana cost of your Shadow spells, so this is when farming alone gets comfortable. At 51, go to the <a href=\"/farm/legashi-satyr-camps-in-azshara/\">Legashi satyrs</a> in Azshara for Felcloth, [[14256]] each today.",[["Legashi satyrs","y28"]]],
  ["53-60","In <a href=\"/farm/warpwood-shredders-in-irontree-cavern/\">Irontree Cavern</a>, let Devouring Contagion carry Devouring Plague from one shredder to the next. You're looking for Living Essence, [[12803]] each today.",[["Warpwood Shredders","w3"],["Felwood satyrs","y27"]]]
 ],
 run:{
  id:"mara",nav:"Maraudon Bosses",t:"Maraudon as Shadow, Step by Step",m:"Maraudon last bosses",
  intro:"This is the relaxed version. You kill five bosses, then walk out of the front instead of resetting with a second character. That makes each run longer, but four or five of them fill the hour and you never wait on the entry limit.",
  need:[
   ["4,000 to 5,000 health with buffs","And about 350 Shadow spell power. That's normal dungeon gear."],
   ["A speed enchant on your boots","Kiting is most of the work, and 8% makes the Princess much easier."],
   ["The Scepter of Celebras","Its portal drops you past the first half of the dungeon."],
   ["Light Feathers","Levitate gets you down two ledges and across the long stretch of water."],
   ["A bleed removal for Rotgrip","The Luffa trinket. Dwarves can use Stoneform."],
   ["Food, water and a few Major Mana Potions","Wizard Oil and spell power food speed things up, but you can do without them."]
  ],
  steps:[
   ["Buff at the portal","Power Word: Fortitude, Inner Fire and Shadowform."],
   ["Landslide","Shield yourself, put your DoTs on him, then back into a corner so his knockback can't throw you far."],
   ["When he stuns you and four adds appear","Shield again and use Psychic Scream. Finish him before you deal with them."],
   ["Levitate down to Princess Theradras","Put Fear Ward on yourself first. DoT her and kite in long, straight lines, not small circles."],
   ["Rotgrip","Use your DoTs and Mind Flay while you walk away. Remove his bleed when it has stacked up."],
   ["Tinkerer Gizlock","Put your DoTs on him, keep your shield up and stay out of the fire in front of him."],
   ["Celebras the Cursed","He brings treants. Leave them alone until late in the fight, and keep your damage on him."],
   ["Walk out","A rare thorn elemental with about 8,000 health sometimes stands on the way. Kill it if it's there."]
  ],
  loseT:"What Ends a Priest's Run",
  lose:["Using Shadow Word: Death too early. If it doesn't kill, it costs you 30% of your maximum health.","Fighting the Princess without Fear Ward. One fear at low health is enough.","Letting your shield drop. Damage pushes back Mind Flay and Mind Blast unless a shield is absorbing it."],
  perNote:"Expect 12 to 15 minutes a run. Boss blues in here are worth more to a vendor than as shards, so don't disenchant them.",
  payH:["Report","Gold"],
  pays:[["Vendor loot from the three lower bosses","About 9g a run"],["Ranged classes with the boot enchant, vendor loot only","About 60g an hour"],["Our estimate today","{m:Maraudon last bosses} an hour"]]
 },
 profs:[
  ["Tailoring","You wear cloth and you farm cloth. Felcloth sells for [[14256]] and Runecloth for [[14047]] each today, so check whether crafting beats selling on <a href=\"/crafting-profits/tailoring/\">Crafting Profits</a>."],
  ["Enchanting","Disenchant the greens from Dire Maul East in one sitting. Large Radiant Shards sell for [[11178]] each today."],
  ["Herbalism","The best profession for a Priest who doesn't want to fight. Dreamfoil sells for [[13463]] and Plaguebloom for [[13466]] each today."],
  ["Alchemy","Healers and casters drink Major Mana Potions in every raid. They sell for [[13444]] each today."]
 ],
 changes:[
  ["Nov 16","Vampiric Embrace heals your party for 10%, down from 20%","Nothing changed when you're alone: you still get double."],
  ["Dec 7","Shadow Weaving gives 3% a stack, and Improved Mind Flay got stronger","Shadow kills bosses faster."],
  ["Dec 11","Most ranks of Power Word: Shield absorb more","Helps most while you level."],
  ["Dec 15","Soul Warding cuts the shield's mana cost by 60%","Discipline can shield every pull."],
  ["Dec 17","Herb nodes give about twice as much","Better for herb loops, although prices fell too."]
 ],
 faq:[
  ["What is the best gold farm for a Shadow Priest?","Dire Maul East, at {m:Dire Maul East as Shadow} an hour today. Maraudon is easier to learn and pays {m:Maraudon last bosses}."],
  ["Can a Priest solo farm at 60 without good gear?","Yes. The relaxed Maraudon route works with about 4,500 health and 350 spell power, which you can get from dungeon blues."],
  ["How do Holy Priests make gold?","By healing dungeons, or with a profession. Killing enemies alone as Holy is slow, so many Priests use a second talent set for Shadow."],
  ["Do I need Herbalism for Dire Maul East?","No, but it helps. There are herbs along the route, and a Warlock who logged 33 hours there made 385g of it from Herbalism."],
  ["Why can't I kill Theka in Zul'Farrak as Shadow?","He turns immune to Shadow at about 30% health. Leave Shadowform and finish him with Smite, or use a wand that isn't Shadow."]
 ]
};
CGSPEC.priest={
 "Discipline":["Farming as Discipline","Soul Warding makes Power Word: Shield cheap and quick to come back, so you can start every fight behind a shield. Penance does Holy damage to enemies, too.","It's a fair choice if you heal in the evening and only want to kill a few demons in between.","Weak spot: damage. A Shadow Priest clears the same camp much faster."],
 "Holy":["Making Gold as Holy","Dungeon groups are your farm. Ask for a normal roll on every blue, and keep Enchanting in mind so nothing you win is wasted.","Outside groups, gather. Herb loops pay the same in any spec, as long as you avoid elite camps.","Weak spot: killing alone. If you want to farm solo, set your second talent build to Shadow."],
 "Shadow":["Farming as Shadow","Shadowform cuts Shadow spell costs in half and takes 15% off physical damage. Vampiric Embrace heals you for twice its normal amount, and Spirit Tap refills your mana after a kill.","On bosses, keep your DoTs up and walk. Mind Flay slows by 50%, so it buys you distance as well as damage.","Weak spot: you can't cast healing spells in Shadowform. Save your shield and a potion for the moment something goes wrong."]
};
