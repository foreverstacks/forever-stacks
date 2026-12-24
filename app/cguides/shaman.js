/* Shaman gold guide sections. Format: see cguide.js. */
CGUIDE.shaman={
 checked:"December 24, 2026",
 answer:"<b>If you skin, start with the elite black dragonkin in Burning Steppes, at {m:Elite black dragonkin with Skinning} an hour.</b> It's outdoors, so there's no entry limit. In Tier 0.5 gear, the Maraudon bosses pay {m:Maraudon multi-boss runs}, and one run takes about 8 minutes. From level 53, Warpwood Shredders pay {m:Warpwood Shredders} on paper, but no Shaman has timed them yet.",
 picks:[
  ["You have Skinning","Elite black dragonkin with Skinning","A drink every few kills. The camps are elite"],
  ["You're Enhancement in Tier 0.5","Maraudon multi-boss runs","The Scepter of Celebras, a Luffa and Tremor Totem"],
  ["You're 53 and still leveling","Warpwood Shredders","Nothing special. Change layer if it's busy"],
  ["You have world buffs up","Zul'Farrak boss route","Near pre-raid gear. Deaths are the main cost"],
  ["You want a quiet river to yourself","Stone Guardians in Un'Goro","Only seven of them spawn, so check for other farmers"],
  ["You're 37 to 44","Badlands rock elementals","Any spec, and Ghost Wolf between spawns"],
  ["You like healing","Heal level 60 five-mans","Restoration gear. Groups look for healers first"]
 ],
 levels:[
  ["10-19","Learn Skinning, because beasts will be your best targets all the way to 60. Alliance Shamans can sell meat from the <a href=\"/farm/coyotes-in-westfall/\">Westfall coyotes</a>. Fire Nova comes at 12, but save it for bad pulls: it uses a lot of mana.",[["Westfall coyotes","s0"]]],
  ["20-29","Ghost Wolf at 20 is a free 40% speed boost, so your farming routes get shorter long before you can ride. In the <a href=\"/farm/thunderhawks-and-stalkers-in-the-southern-barrens/\">southern Barrens</a>, skin the thunderhawks and stalkers between quests.",[["Barrens thunderhawks","z11"]]],
  ["30-39","Astral Recall at 30 is a second hearthstone, ready every 15 minutes. Use it to empty your bags. Vortexes on the <a href=\"/farm/turtles-and-vortexes-on-the-shimmering-flats/\">Shimmering Flats</a> drop Elemental Air ([[7069]] today), and the turtles there can be skinned.",[["Shimmering Flats","s12"],["Stranglethorn cats","y8"]]],
  ["40-52","You can wear mail now, so melee hits hurt less. Skin the whelps in <a href=\"/farm/scalding-whelps-in-lethlor-ravine/\">Lethlor Ravine</a>, then move to the <a href=\"/farm/scorpok-stingers-in-the-blasted-lands/\">Blasted Lands scorpions</a> at 45. Their pincers sell to people doing the buff quests.",[["Lethlor whelps","y15"],["Scorpok Stingers","s20"]]],
  ["53-60","Kill <a href=\"/farm/warpwood-shredders-in-irontree-cavern/\">Warpwood Shredders</a> until your gear can take elites, then go to the <a href=\"/farm/elite-black-dragonkin-near-morgans-vigil/\">black dragonkin</a> with Skinning.",[["Warpwood Shredders","w3"],["Black dragonkin","z3"]]]
 ],
 run:{
  id:"mara",nav:"Maraudon Bosses",t:"Solo Maraudon as Enhancement, Step by Step",m:"Maraudon multi-boss runs",
  intro:"You skip most of the dungeon and kill three bosses at the bottom: Tinkerer Gizlock, Princess Theradras and Rotgrip. Totems solve two of the three fights. Players who have done the route a lot finish in about 8 minutes.",
  need:[
   ["A 14/26/11 talent build","Mental Dexterity and Mental Quickness turn Intellect into attack power and spell power. Mindfulness and Water Shield keep your mana up."],
   ["Flametongue on a one-hander","The best-known version of this route used the full Five Thunders set. Without it, players ran out of mana on the Princess."],
   ["The Scepter of Celebras","A quest reward from inside Maraudon. It opens the portal that skips the first half."],
   ["The Luffa trinket","Takes Rotgrip's bleeds off you."],
   ["Major Healing Potions","For a bad pull, not for every fight."]
  ],
  steps:[
   ["Take the portal and buff","Put on your weapon imbue and Water Shield, and drink to full."],
   ["Go up the ramp to Tinkerer Gizlock","Set Fire Resistance Totem and Tremor Totem. Stay in melee and step to the side when he breathes fire."],
   ["Walk to Princess Theradras","Fight her near the entrance to her area. She's immune to Nature damage, so Lightning Bolt, Earth Shock and Stormstrike's bonus do nothing for you. Use Flame Shock and your weapon."],
   ["Keep Tremor Totem down for the whole fight","It frees you from her fear. Place it again if you move out of range."],
   ["Heal up, then jump down the waterfall","Be at 90% health or more before you jump to the lake."],
   ["Fight Rotgrip in the water","Let his bleed stack to five or six, then use the Luffa. Using it earlier wastes the cooldown."],
   ["Leave the lake before you log out or reset","Walk to dry ground first."]
  ],
  loseT:"What Slows a Shaman Down",
  lose:["Going in before your gear is ready. Finish Tier 0.5 first, because the enemies in here hit hard.","Adding Landslide too early. He's worth about 2g more, but only when your run already takes under 10 minutes.","Counting on Thrill of Adventure. That Legacy talent doesn't work inside dungeons."],
  perNote:"The gold is mostly boss blues and vendor items, about 9g a run, so it doesn't swing much with the auction house.",
  payH:["Report","Gold"],
  pays:[["Five runs in about 50 minutes, December 9","45 to 60g an hour"],["8-minute runs with the hybrid build, November 29","45 to 60g in 45 minutes"],["Our estimate today","{m:Maraudon multi-boss runs} an hour"]]
 },
 profs:[
  ["Skinning","The best match for a Shaman. Black Dragonscale sells for [[15416]] and Rugged Leather for [[8170]] each today."],
  ["Leatherworking","Turns those skins into mail you can wear from 40. Look at <a href=\"/crafting-profits/leatherworking/\">Crafting Profits</a> first, because the big pieces sell slowly."],
  ["Herbalism","Ghost Wolf is quick between nodes. Dreamfoil sells for [[13463]] and Gromsblood for [[8846]] each today."],
  ["Alchemy","Pairs with Herbalism. Undeath to Water makes Essence of Water, [[7080]] each today."]
 ],
 changes:[
  ["Nov 10","Stormstrike deals 100% weapon damage, down from 150%","Enhancement kills slower than it did at launch."],
  ["Nov 10","Weapon imbues and weapon totems now work together","Keep Flametongue on and still drop a weapon totem."],
  ["Nov 13","More beasts in Stranglethorn and more rock elementals in the Badlands","Less waiting at two leveling farms."],
  ["Dec 7","Call of Thunder halves the mana cost of Lightning Bolt and Chain Lightning","Elemental drinks less between pulls."],
  ["Dec 15","Riptide is back every 8 seconds, down from 12","Dungeon healing got easier. Solo farms didn't change."]
 ],
 faq:[
  ["What is the best solo gold farm for a Shaman?","With Skinning, the elite black dragonkin in Burning Steppes, at {m:Elite black dragonkin with Skinning} an hour. Without it, the three Maraudon bosses pay {m:Maraudon multi-boss runs} once you have Tier 0.5."],
  ["Is Elemental or Enhancement better for gold farming?","Enhancement for dungeons and beasts: every timed Shaman dungeon run we have was melee or a hybrid. Elemental is good against single targets it can shoot from range, such as the Stone Guardians."],
  ["Does Fire Nova AoE farming work?","Nobody has shown a timed hour of it yet. Fire Nova costs a lot of mana and has a 10-second cooldown, so we don't list it as a farm."],
  ["Is Lava Burst in WoW Forever?","No. It was in the beta and was removed before launch. Elemental uses Lightning Bolt, Chain Lightning and shocks."],
  ["Can Alliance players farm as a Shaman?","Yes. Both factions can play Shaman in Forever, and every farm here except the leveling spots tied to a faction's zones works for both."]
 ]
};
CGSPEC.shaman={
 "Elemental":["Farming as Elemental","Open with Lightning Bolt from range and finish with a shock. Call of Thunder halves what Lightning Bolt and Chain Lightning cost, so you can kill a lot more before you drink.","Check that your target isn't immune to Nature. The rock elementals in Maraudon are, so test one enemy before you settle in anywhere.","Weak spot: being hit. Enemies push back your casts, so kill one at a time."],
 "Enhancement":["Farming as Enhancement","Your totems last 5 minutes and Call of the Elements drops four at once. Set them in the middle of a camp and pull enemies to you, instead of placing new ones for every fight.","Lightning Shield does extra damage while beasts hit you, and Skinning turns every one of those beasts into a second payout.","Weak spot: mana. Swap to Water Shield when you're running low."],
 "Restoration":["Making Gold as Restoration","Your income is quick invites. A healer can run more dungeons in an evening than most damage dealers, and rolls on the same loot.","For solo farming, use your second talent set for Enhancement. Restoration kills too slowly to farm alone.","Weak spot: you depend on groups. On a quiet night, pick herbs in Ghost Wolf."]
};
