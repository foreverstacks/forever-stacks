# December 18 Research Refresh (Blog Expansion, Part 1)

Compiled 2026-12-18 for the 30-article expansion. It adds to `game-facts.md` (same tag style, new tags start at R1) and records what changed since that file was written. Anything not listed here is still as described in `game-facts.md`.

## 1. What Changed Since game-facts.md

`game-facts.md` section 8 listed the December 16, 17 and 18 hotfixes as "not retrieved". They are now read from Blizzard's own hotfix article [R1] and the forum post [R2], cross-checked with MeinMMO [R3].

| Date | Change | Source |
| --- | --- | --- |
| Dec 8 | **Craftsman's Writs** became one-time quests (were daily). Journeyman 175 rep (was 75) and up to 1g; Expert 225 rep, up to 2g 50s, needs level 20; Artisan 300 rep, up to 6g, needs level 35. New quests "You're Hired!" (3 more stocked Waylaid Crates: 3,000 rep, 25 Merchant's Favor, Sealed Journeyman Writ) and "Special Deliveries" (3 writs: 4,000 rep, 30 Favor, a choice of sealed writ). Healthstone and many healing or absorb items +25%. | [R1] |
| Dec 11 | **Alchemy:** every 30-minute stat elixir now lasts 1 hour. Flask of the Titans 20 Gromsblood (was 30) and 6 Stonescale Oil (was 10); Distilled Wisdom 20 Dreamfoil and 6 Icecap; Supreme Power 20 Dreamfoil and 6 Mountain Silversage; Chromatic Resistance 20 Icecap and 6 Mountain Silversage. Long list of elixir and potion herb cuts (Major Mana Potion 2 Dreamfoil and 1 Icecap; Greater Arcane Elixir 2 Dreamfoil; Mighty Rage Potion 2 Gromsblood). Flasks still need 1 Black Lotus. **Damaged Undermine Supply Crate:** bigger yields weighted to raid herbs, now contains Dark Rune and Death Lotus. Disenchanting crafted raid items no longer gives Malleable Essence of Nature. Low-rank absorbs and Drain Life buffed for leveling (Power Word: Shield ranks 1-6 +30%, Ice Barrier ranks 1-2 +20%, Drain Life ranks 1-4 +20%). | [R1] |
| Dec 14 | Winter's Chill rework; raid gear rewards "modestly improved". | [R1] |
| Dec 16 | Third raid tuning pass. Barrow Deeps and Hyjal Summit trash: -15% health, -10% melee damage. Onyxia **-33% health**. Many boss cuts (Amethrax -20% health and melee; Ravus and Darlissa -40%). Fury Warrior Enrage crit fix. Hyjal Berries drop from Hyjal Bears and Deadwood Furbolgs. | [R1][R2] |
| Dec 17 (live overnight Dec 17-18 in Europe) | **Herbs per node +100% on average** (scarce, zone-specific and quest herbs excluded). **Gromsblood, Golden Sansam, Dreamfoil, Mountain Silversage, Plaguebloom, Icecap, Black Lotus, Demonsage and Marefoil have a 1-3% chance to hold a bonus Black Lotus.** Mobs that drop food or potions drop mana potions twice as often. Eight cooking foods (Soaring Pamplona, Bat Hachee, Savory Turtle Stew, Flank au Poivre, Bear Bruscitti, Swiftstrike Steak, Prehistoric Pulled Raptor, Clam Linguine) sell for 5s and are no longer Bind on Pickup. Formula: Enchant Bracer - Agility no longer BoP. Venomhide Ravasaur no longer needs Raptor Riding. The Wild King health cut corrected to 40% (the Dec 16 post said 60% in error). Barrow Deeps ghost teleport (Fallen Warden at the Winterspring entrance). Leader of the Pack and Moonkin Aura no longer stack with the Camp Chair buff. Warlock Rain of Fire channel no longer benefits from Haste. | [R2][R3] |

MeinMMO frames the herb changes as a response to players' complaints about raid consumable costs [R3].

## 2. Measured Price Effect of the December 17 Herb Change

From Forever Stacks' own hourly Blizzard API data: daily median of the 16 faction auction houses (Alliance and Horde on four rulesets, US and EU). Dec 18 is a partial day (to 12:21 UTC), the first hours after the change.

| Item | Dec 9 | Dec 14 | Dec 17 | Dec 18 | Dec 17 to 18 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Black Lotus | 12.40g | 14.67g | 12.70g | 7.12g | -44% |
| Dreamfoil | 54s | 75s | 73s | 41s | -44% |
| Gromsblood | 60s | 70s | 60s | 36s | -40% |
| Ghost Mushroom | 81s | 64s | 58s | 41s | -29% |
| Flask of Supreme Power | 34.26g | 34.57g | 33.45g | 21.20g | -37% |
| Flask of the Titans | 38.76g | 32.93g | 31.63g | 20.20g | -36% |
| Flask of Distilled Wisdom | 37.00g | 33.41g | 33.74g | 22.45g | -33% |
| Major Mana Potion | 2.17g | 1.92g | 1.85g | 1.15g | -38% |
| Thorium Ore (control) | 19s | 22s | 22s | 22s | 0% |
| Arcanite Bar (control) | 29.68g | 26.31g | 22.97g | 23.14g | +1% |

Use: herb and herb-product articles must describe prices as live (`[[price:]]`) and treat any snapshot as dated. Re-check after a week: the first-day drop may overshoot.

## 3. Facts Confirmed for the Expansion (new or re-checked)

- **Hardcore** (Blizzard [R4]): launches Feb 4, 3:00 p.m. PST; included with a subscription. Permadeath, ghosts stay for logistics; Hardcore Character Transfer to any other ruleset after death (can resurrect there, never return). Self-Found from level 1 blocks mail, AH and all trading including enchants; opt out (permanently) at an Apprentice Watcher (Ironforge Hall of Explorers, Darnassus Moon Temple, Orgrimmar near the PvP vendors, Undercity Apothecarium). Titles "the Undying" and "the Lone Survivor" carry to non-Hardcore characters. /pvp to flag; battlegrounds and Battlemasters disabled. Duel to the Death (/makgora), both level 19+ within 5 levels, winner gets a "String of Ears" buff. Dungeons below 60: at least 24-hour lockout; level 60s can't enter low dungeons with sub-60s. Most creatures leash at their area or zone. Paladins can't Hearthstone under Blessing of Protection, Divine Protection or Divine Shield. 12 Hardcore-only Legacy points. Conduct rules can lead to permanent account closure.
- **Onyxia attunement** (Blizzard [R5]): every raider needs the Drakefire Amulet in their bags. Alliance chain starts with "Dragonkin Menace" (Helendis Riverhorn, Burning Steppes), runs through Marshal Windsor in BRD and "The Great Masquerade" in Stormwind, ends with "Drakefire Amulet" (General Drakkisath, UBRS). Horde chain starts with "Blood and Thunder" (Warlord Goretooth, Kargath), Rend in LBRS, Rexxar in Desolace, Myranda the Hag, Emberstrife in Dustwallow and four "Test of Skulls" quests, ends with Drakkisath's blood. This settles the old conflict: "Warlord's Command" is step 2 of the Horde chain, not its start.
- **Raid resets** (Blizzard [R5]): NA/LatAm Tuesday 7:00 a.m. PST; EU Wednesday 5:00 a.m. CET; KR Thursday 8:00 a.m. KST; TW Thursday 7:00 a.m. CST.
- **Dual spec** (wiki [R6]): level 40, 50g at the class trainer; swapping is free; respec fees still apply within a spec and fall toward 1g over time.
- **Riding** (wiki [R6]): Apprentice 90g at 40 (first mount free, more mounts 20g); Journeyman 900g at 60, epic mounts 200g. The site's Spending guide rounds to about 100g and 1,000g with faction-discount notes; articles quote the Spending guide.
- **Racials** (wiki [R6], four per race): e.g. Tauren Cultivation, Undead Touch of the Grave, Gnome Eureka!, Dwarf Find Treasure, Skyborne Walk on Air. Wiki-only: label as such.
- **Dungeon list with levels** (wiki [R6]): 9 new (Hall of Thanes 13-20, Ruins of Lordaeron 15-22, Excavation Site: Wetlands 26-33, City of Dalaran 28-35, The Drowned City 35-42, Krol'dok Stronghold 40-47, Alcaz Prison 48-55, Blackmaw Hold 55-60, Shaper's Terrace 58-60) alongside the classic ones.
- **Undermine Satchel** weekly from Pix Xizzix (Booty Bay) and four "In Demand" weeklies (Ancient Elven Curiosities, Blackrock Legal Records, Plague Records, Titan Relics) (wiki [R6]).
- **Reagent bag sizes** (wiki [R6]): Linen 6, Light Leather 6, Woolen 8, Silk 10, Mageweave 12, Runecloth 14, Mooncloth 18, Bottomless 20.
- **Wowhead now has Forever item pages** (`wowhead.com/forever/item=ID`); the site's item pages already link to them.

## 4. Still Not Verifiable (unchanged or new)

- Public Forever raid logs: still none we trust. No damage numbers, no lettered DPS ranking.
- Forever talent calculator: none verified. Articles name talents only when a Blizzard or news source names them.
- Addon and macro compatibility: we can't test the client. Addon and macro topics stay out of this expansion.
- Black Lotus spawn zones on Forever: not documented by Blizzard; the site's farm data lists spots from player guides. Articles say so.
- Hit cap, weapon skill and armor formulas on Forever: no Forever-specific source found, so mechanics explainers that need formulas were not selected.

## Sources

| Tag | Source | Date | Used for |
| --- | --- | --- | --- |
| R1 | Blizzard: WoW: Forever Hotfixes (running article), https://news.blizzard.com/en-us/article/24315281/wow-forever-hotfixes-december-16-2026 | Read Dec 18, 2026 (copy of Dec 17) | Dec 8, 11, 14, 16 hotfixes |
| R2 | Blizzard forums: WoW: Forever Hotfixes, December 17, https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-17-2026/2403040/28 | Dec 17, 2026 | Dec 17 hotfixes |
| R3 | MeinMMO: Hotfixes from December 18, https://mein-mmo.de/en/wow-forever-hotfixes-from-december-18-2026-are-currently-the-biggest-point-of-criticism-for-many-players,1600862/ | Dec 18, 2026 | Cross-check, timing, player reaction |
| R4 | Blizzard: The WoW: Forever Hardcore Ruleset Goes Live February 4, https://worldofwarcraft.blizzard.com/news/24319210 | Dec 16, 2026 | Hardcore rules |
| R5 | Blizzard: Raids Go Live December 9, https://news.blizzard.com/en-us/article/24320506 | Dec 2026 | Raids, resets, attunement |
| R6 | Warcraft Wiki: WoW Forever, https://warcraft.wiki.gg/wiki/WoW_Forever | Read Dec 18, 2026 | Dual spec, riding, racials, dungeons, weeklies, bags |
| R7 | Forever Stacks price data (Blizzard API, hourly), /prices/ | Dec 9-18, 2026 | Price table in section 2 |
