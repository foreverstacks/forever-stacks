# WoW Forever search-result competitor analysis (for foreverstacks.com)

Date of research: 2026-12-18
Scope: World of Warcraft: Forever (the classic-style ruleset Blizzard launched in late 2026). It is not Retail, Classic Era, Season of Discovery or Turtle WoW.

## Method and caveats

- I ran each query once through the agent's WebSearch tool in standard mode (US results). **These results come from that search tool. They are not Google, and Google's live results page may rank differently.** The tool returns titles and URLs but no snippets or positions, so "top results" below means the order the tool listed them.
- Freshness: I only state a date where I saw one, in a result title, a URL path or a page I opened. Everything else is marked "not checked". I opened 11 pages to check depth and dates (see Sources accessed).
- Gold-selling and boost-selling sites: under the brief's rules they are **never named**. In the tables they appear as "[gold/boost seller]", and the number in brackets is how many of them appeared for that query.
- No individual YouTubers or streamers are named. Some community guides on mobalytics carry a creator's handle in the URL. I refer to them only as "mobalytics community guide".
- Nothing below copies competitor text. All descriptions are my own summaries.

## Headline finding

Gold-selling and boost-selling sites fill a large share of almost every WoW Forever results page I checked: usually 30-60% of the listed results, and often most of the top 10. Their pages are mostly thin listicles or tier lists that also sell gold or carries. The serious editorial competitors are a small group:

- icy-veins.com
- warcrafttavern.com
- mobalytics.gg
- method.gg
- rankedboost.com

warcraft.wiki.gg covers mechanics, and a handful of general games-news sites (destructoid, games.gg, gfinityesports, mein-mmo, massivelyop) cover the rest. **Wowhead, normally the biggest competitor, rarely appeared** for WoW Forever queries: only for profession leveling guides and a few news or NPC pages. **Reddit almost never appeared** (once, as a mirror domain). Blizzard forums appear mostly as old Classic or Retail threads that do not answer the Forever question.

On the gold side, no editorial site combines **live, realm-specific Forever auction prices with gold-making guides**. The pieces exist only separately:

- **Guides with snapshot prices:**
  - destructoid: price tables "as of Nov 22".
  - games.gg: one Orgrimmar table "as of Nov 6".
  - icy-veins: a cooldown article with Alliance prices "at time of writing".
  - twistedvoxel: one EU realm scan from Nov 17.
- **Price tools with no guide content:**
  - wow.gg links to a separate "Forever Auction House" tool from its Retail AH tracker, which updates hourly.
  - Several CurseForge addons.
  - A gold/boost seller runs an "auction prices" page and a "week 1 AH prices" blog post.
  - A marketplace listing for a "WoW Forever auction house prices" MCP server.

This is the clearest opening for foreverstacks.

## Per-query results

Legend: **Forever?** means whether the top results are actually about WoW Forever (Y = mostly yes, Mixed = some Classic/Retail/older content, N = mostly not). **Answers?** means whether the top results directly answer the query. **Data beats it?** means whether a table, calculator or original data would beat the current results.

### Class and role queries

| # | Query | Top sites seen (in order, sellers anonymized) | Forever? | Freshness seen | Answers? | What's missing | Data beats it? | Opportunity |
|---|---|---|---|---|---|---|---|---|
| 1 | wow forever dps tier list | mobalytics (tier list "progress"), rankedboost, [gold/boost seller], rankedboost hub, [seller], [seller], [seller], [seller], axeetech ("November 2026"), [seller], [seller], [seller], seemeta ("Updated September 2026"), noobtoboss, [seller], icy-veins tier-list hub, [seller] (about 11 sellers) | Y | Mixed: Sept-Nov 2026 labels; several pre-launch or beta | Yes, but mostly opinion | No numbers from logs or parses since the Dec 9 raids; no explanation of how rankings were made | Yes: a tier list backed by data with a "last updated" date | **Medium**: crowded; only winnable with real raid data, not opinion |
| 2 | wow forever best class | destructoid (×4 URL variants), icy-veins "choosing your main", hacktheminotaur (Nov 4), icy-veins class hub, rankedboost class tier, rankedboost hub, [seller], powerupgaming (Sep 14), gamerblurb, [seller], [account-sharing site], [seller], [seller], [seller], mobalytics leveling tier | Y | Sept-Nov 2026 | Yes (opinion) | No breakdown by goal (gold, solo, raid, PvP) | Partly: a "best class by goal" matrix | **Medium**: angle it toward gold |
| 3 | best solo class wow forever | destructoid, [seller], games.gg, gamepur (generic WoW), highgroundgaming (generic WoW), thegamer (Dragonflight), gamepur, hacktheminotaur, exitlag (×2), dotesports (generic WoW), [seller], [seller], [seller], Blizzard forums (old thread), [seller] | Mixed | Not checked; several Retail-era pages | Partly | Forever-specific solo farming ability: which class can solo-farm what, and gold per hour | Yes | **High**: weak, mixed results |
| 4 | best class for gold farming wow forever | Blizzard forums (old), Coventry Observer (Classic), [seller], Blizzard forums (old Classic), rankedboost Forever gold guide, EU Blizzard forums, [seller] Classic, [seller] Forever, Blizzard forums, westsidetoday (2024), gamersdecide (Shadowlands), warcrafttavern **Classic** gold guide (×2), gamerbolt (Dragonflight), Blizzard forums, [seller] | **N** (mostly Classic/Retail) | Many 2019-2024 pages | Poorly | A Forever-specific answer with gold per hour by class and Forever spot names | Yes: class × farm × gold/hr table | **High**: core to the site and the results are almost all off-topic |
| 5 | wow forever best ranged dps | mobalytics, rankedboost, [seller], warcrafttavern MM Hunter (Forever), [seller], [seller], [seller], rankedboost hub, warcrafttavern **Classic** DPS rankings, [seller], [seller], [seller], [seller], si.com (Retail), noobtoboss, icy-veins (Retail TWW) | Mixed | Not checked | Only through general DPS lists | A list focused on ranged DPS | Somewhat | **Low-Medium**: low priority for a gold site |
| 6 | wow forever best melee dps | icy-veins news "pre-raid DPS tier list now live", rankedboost, [seller], icy-veins Arms and Fury guides, [seller], [seller], [seller], [seller], [seller], icy-veins **Classic** rankings, rankedboost, [seller], [seller], noobtoboss | Mostly Y | Not checked | Partly | A melee-only cut | Somewhat | **Low** |
| 7 | wow forever best tank | mobalytics tanking, icy-veins tank tier list, rankedboost, [seller], [seller], [seller], [seller], noobtoboss (×2), [seller], icy-veins WotLK, [seller], [seller], [seller], highgroundgaming (Retail), icy-veins Prot Warrior | Y | Not checked | Yes | Little | No | **Low** |
| 8 | wow forever best healer | mobalytics, icy-veins, rankedboost, then 8+ [seller] pages, highgroundgaming (Retail), noobtoboss, one [seller] page titled "Beta-State Rankings" | Y | Some beta-era | Yes | Post-raid updates | No | **Low** |
| 9 | wow forever best race | mobalytics (race-class combo, racials tier), icy-veins video news, warcrafttavern PvP race tier list, powerupgaming racials (Sep 14), [seller], [seller], [seller], rankedboost, [seller], [seller], [seller], [seller], powerupgaming combos, [seller], [seller], gamer-guides, warcrafttavern Druid races | Y | Sept 2026 and later | Yes | Racials for gathering and gold (e.g. Tauren herbing, Gnome engineering) if Forever kept them | Small table | **Low-Medium**: niche "best race for gold" angle |
| 10 | wow forever fastest leveling class | mobalytics (4 community tier lists), allthings.how, rankedboost, Blizzard forums (old), dotesports, [seller], [seller], [seller] (several language copies), seemeta ("Updated October 2026"), [seller], Blizzard forums (Forever threads) | Y | Oct 2026 | Yes | Measured /played times | Somewhat | **Low** |

### Profession queries

| # | Query | Top sites seen | Forever? | Freshness seen | Answers? | What's missing | Data beats it? | Opportunity |
|---|---|---|---|---|---|---|---|---|
| 11 | wow forever best professions | mobalytics community guide, rankedboost, gfinityesports, mein-mmo (×2), [seller], [seller], mobalytics overview, [seller], icy-veins overview (updated Nov 3), [seller], riftbound.gg, warcrafttavern Druid professions, [seller], [seller], [seller], mobalytics hub, [seller], wowhead (Spanish profession leveling outro) | Y | icy-veins Nov 3; others not checked | Yes, for PvE/PvP | **No profit-based ranking**: none of them ranks professions by gold per hour or material value from live AH prices | **Yes**: profession profit table from live prices | **High** |
| 12 | best professions for hunter wow forever | rankedboost, method.gg (BM/MM/SV), [seller], gametyrant, gamerblurb, [seller], Blizzard forums (old), [seller], warcrafttavern **Classic/WotLK/Cata** pages, method.gg leveling, icy-veins overview, riftbound | Mixed (Forever pages on top, old-version pages below) | Not checked | Yes | Gold angle (skinning plus leatherworking economics, pet-related costs) | Yes | **Medium** |
| 13 | best professions for warrior wow forever | rankedboost, [seller], mobalytics, [seller], Blizzard forums, [seller], method.gg, allthings.how, gfinityesports, icy-veins, warcrafttavern Forever Warrior guide, [seller], riftbound, warcrafttavern **Cata/WotLK** pages, medium.com (generic) | Mixed | Not checked | Yes | Cost of consumables for warriors (warriors are gold sinks); which professions pay for that | Yes | **Medium** |
| 14 | best professions for mage wow forever | rankedboost, mobalytics, [seller], method.gg Fire Mage, gametyrant, gamerblurb, [seller], Blizzard forums (old), method.gg, warcrafttavern **TBC/Classic** Arcane, [seller], EU Blizzard forums, warcrafttavern Forever Mage guide, riftbound | Mixed | Not checked | Yes | Pairing with AoE farming (mage plus gathering or tailoring, with gold per hour) | Yes | **Medium-High** (links to mage farming) |
| 15 | best professions for rogue wow forever | rankedboost, method.gg (×3 specs), [seller], gamerblurb, mobalytics, [seller], [seller], engadget (2010), warcrafttavern **TBC/Cata/WotLK**, Blizzard forums, medium.com | Mixed | Not checked | Yes | Lockbox / pickpocket / Thistle Tea-style gold angles, if they exist in Forever (unverified) | Yes | **Medium** |
| 16 | best professions for priest wow forever | rankedboost, [seller], mobalytics, method.gg Shadow, method.gg leveling, [seller], Blizzard forums (×4 old), [seller], warcrafttavern **MoP/Cata**, wowhead forum (old), warcrafttavern Forever Priest guide, engadget tag | Mixed, weak | Not checked | Partly | Tailoring and Mooncloth cooldown value, enchanting for healers | Yes | **Medium-High** |
| 17 | wow forever enchanting | icy-veins, mobalytics, warcrafttavern overview plus news on new formulas, blizzardwatch (Sep 21 "every new enchant"), wow-professions.com leveling, wowhead (Spanish leveling 1-300), rankedboost new/changed plus recipes, [seller] ×many, gamertagmythras, seemeta ("Updated September 2026"), exitlag | Y | Sept 2026 and later | Yes for leveling and recipes | **Disenchant value vs vendor value, enchant pricing for customers, shard and dust prices** | **Yes**: disenchant calculator | **High** |
| 18 | wow forever alchemy | warcraft.wiki.gg recipe list, method.gg recipes, mobalytics, **wowhead** 1-300 leveling (×2), icy-veins, warcrafttavern overview plus news, gamertagmythras, [seller] ×many, seemeta, magicgameworld, wow.gg new recipes | Y | Sept 2026 and later | Yes for leveling | **Profit per flask or potion and transmute margin from live prices** | **Yes**: crafting profit calculator | **High** |
| 19 | wow forever mining | method.gg 1-300, warcraft.wiki.gg, warcrafttavern overview, mobalytics, rankedboost (under its gold-farming section), [seller], rankedboost leveling, [seller] ×many, magicgameworld (ore routes), seemeta | Y | Sept 2026 and later | Yes for leveling | **Ore and bar prices by realm, which ore is worth farming now, smelt-vs-sell** | **Yes** | **High** |
| 20 | wow forever skinning | warcraft.wiki.gg, CurseForge (an unrelated "skins" addon), warcrafttavern, mobalytics, [seller], gfinityesports, [seller], [seller], rankedboost, [seller] ×many, magicgameworld, seemeta, mobalytics transmog | Y | Sept 2026 and later | Yes for leveling | **Leather and hide prices, best skinning farms by gold per hour** | **Yes** | **High** |
| 21 | wow forever merchant's favor | warcraft.wiki.gg, mobalytics community guide (×2, updated Nov 18), method.gg reputation guide, wow-professions.com, [seller], [seller], mobalytics "waylaid crates explained", [seller], [seller], [seller], warcrafttavern news (Blizzard "taking a hard look"), warcrafttavern news (factions spotted), several boost product pages | Y | Nov 2026 | Mechanics: yes | **What each Waylaid Crate costs to fill at today's AH prices vs reward value; cheapest crates to fill** | **Yes**: crate cost calculator | **High**: strong fit for live prices; boost sellers currently fill the gap |

### Gold and economy queries

| # | Query | Top sites seen | Forever? | Freshness seen | Answers? | What's missing | Data beats it? | Opportunity |
|---|---|---|---|---|---|---|---|---|
| 22 | wow forever gold farming | rankedboost (gold hub, then crafting/trading), then mostly [gold/boost seller] pages (about 14), gamertagmythras, vhpg, plus seller "buy gold" product pages | Y | rankedboost updated Dec 11 | rankedboost: yes, with 160 methods ranked by estimated gold/hr from vendor values. Sellers: thin | **Realm-specific AH values** (rankedboost uses vendor prices, with no realm or AH data on the part I read); verified gold/hr | **Yes** | **High**: the main topic, and the only strong editorial page has no AH data |
| 23 | wow forever gold farm level 60 | rankedboost level-60 (quests, cooldown crafts, black market), [seller], icy-veins news "broke before level 30", rankedboost hub, [seller] solo dungeon farming, wowhead classic forum (old), warcrafttavern news (quest gold above level 48), [seller] ×5, icy-veins **Classic** mage gold guide | Mostly Y | Not checked | Partly | Post-raid-launch (after Dec 9) farms; values for raid materials (e.g. flask herbs) | Yes | **High** |
| 24 | wow forever how to make gold | destructoid (×2, Nov 21, with price tables "as of Nov 22"), rankedboost crafting/trading, rankedboost hub, games.gg (Nov 17, updated Nov 23; one Orgrimmar price table from Nov 6; covers bans for buying gold), [seller] ×several, pcgamer (Classic), twinfinite (Retail), highgroundgaming (generic), engadget tag, warcrafttavern **Classic** gold guide | Mostly Y | Nov 2026; price snapshots now 4-6 weeks old | Yes, but prices are stale | **Current prices; prices by realm and faction; method ranking that updates** | **Yes** | **High** |
| 25 | wow forever auction house | powerupgaming (Nov 24: AH cuts, faction vs neutral house, deposit change; no item prices), CurseForge "ForeverAH" addon, [seller], icy-veins news (a Retail system arrives, about the Black Market AH), pcgames.de (German, Black Market AH), wow.gg AH locations, [seller] ×3 languages, [seller] "auction house prices", finalboss (cheap gear and transmog), [seller], u4n (commodities, Auctionator, undercutting changes), [seller], [seller], warcraft.wiki.gg (neutral AH), [seller], [seller] | Y | Nov 2026 | Mechanics: yes | **A guide plus live price tool in one place**; how Forever's AH changes (commodities?) affect flipping | **Yes** | **High** |
| 26 | wow forever black market auction house (added) | icy-veins news, pcgames.de, [seller], powerupgaming, [seller], esports.gg (Retail), warcraft.wiki.gg (Retail BMAH), wow.gg, [seller], guided.news (dungeon set pieces), engadget (old), wowhead classic news tag, kami-labs.fr (Black Lotus, mount), Blizzard news (old poll), blizzardwatch (2024), dotesports (Dragonflight) | Mixed | Not checked | Partly | **Item listings and price history, and whether a bid is worth it** | Yes: BMAH tracker if data is available | **Medium-High** |
| 27 | wow forever auction house prices realm price check (added) | powerupgaming, CurseForge addons (several), [seller] "auction house prices", [seller] "auction prices" tool plus "week 1 prices" blog, dotesports (generic), twistedvoxel (Nov 16-17, one EU PvP realm Auctionator scan), wow.gg (Retail tracker linking to a Forever AH tool), EU Blizzard forums (old) | Mixed | Nov 2026 snapshots | Weakly | A trustworthy, non-seller live price page by realm | **Yes**: this is foreverstacks' product | **High**: direct product fit; a seller currently has the most "tool-like" result |
| 28 | wow forever profession cooldowns transmute gold (added) | CurseForge profession-cooldown addons, kami-labs.fr ("the 15 recipes"; transmute iron to gold), icy-veins news (Dec 2: Salt, Mooncloth, Legionite Bar, Arcanite Bar, with one-off Alliance PvE prices), [seller], wow.gg goldmaking cooldowns, allakhazam (old), engadget (2010), mobalytics "all new profession changes" | Y | Dec 2 | Yes, with one-off prices | **Daily profit per cooldown at live prices; realm variance** | **Yes**: cooldown profit table | **High** |
| 29 | reddit wow forever gold making (added, Reddit check) | destructoid, games.gg, pcgamer (generic), rankedboost, Blizzard forums (old), wowhead (Retail economy wrap-up), wowhead classic forum (old), gamertagmythras, a reddit mirror of r/woweconomy, massivelyop (opinion: Blizzard can't ban its way out of Forever's gold problem) | Mixed | Not checked | No Reddit threads surfaced | Community-sourced gold numbers | n/a | **Info**: Reddit is barely visible in this tool |
| 30 | wow forever mage aoe farming | warcrafttavern Forever "In-depth Mage AoE guide", mobalytics community Frost AoE leveling, mobalytics frost mage, [seller] (×3 languages), mobalytics mage leveling, Blizzard forums (Forever-era thread: mages solo-pulling WC), wowhead **Classic** CN, icy-veins Arcane, rankedboost mage gold farming (small pulls, dungeons, portals), [seller] AoE gold spots, icy-veins **Classic** gear, wowhead Forever CN/TW Arcane tips, warcrafttavern Arcane plus leveling | Y | Not checked | Yes for technique | **Gold per hour per spot with current loot values** | Yes | **Medium-High** |

### Leveling, endgame and general queries

| # | Query | Top sites seen | Forever? | Freshness seen | Answers? | What's missing | Data beats it? | Opportunity |
|---|---|---|---|---|---|---|---|---|
| 31 | wow forever leveling guide | warcrafttavern (overview, category), rankedboost, icy-veins guides plus news on how leveling works, mobalytics (community plus official), method.gg Warrior, gfinityesports beginner tips, [seller] ×several, dotgg (reach 60 before the Dec 9 raids), axeetech, games.gg Dun Morogh | Y | Not checked; dotgg pre-Dec 9 | Yes | Gold-aware leveling (money for mounts and skills) | Somewhat | **Low-Medium**: angle "level while banking gold" |
| 32 | wow forever beginner guide | mobalytics community (×2), icy-veins new player plus veterans news, **news.blizzard.com official starter guide**, warcrafttavern beginner category, [seller], [seller], gamerblurb, [seller], pcgamer (Retail), gfinityesports, finalboss, games.gg, [seller], playnews.gg, [seller], [seller] | Y | Not checked | Yes | An economy primer for beginners | No | **Low**: Blizzard plus big editorial sites own it |
| 33 | wow forever what to do at 60 | mobalytics (×2 incl. "25 things"), mein-mmo, [seller] ×5, [seller], [seller], rankedboost leveling, dotgg, warcrafttavern leveling, massivelyop (Sep 12, Nov 4), warcraft.wiki.gg | Y | Not checked | Yes | **Gold checklist at 60**: what to buy, what to sell, which cooldowns to start | Partly | **Medium** |
| 34 | wow forever pre raid bis | [seller] ×10+ (including one "BiS lists for all 27 specs" tool), icy-veins news (old raid loot could be BiS), warcrafttavern **Classic** pre-raid BiS, sportskeeda (SoD) | Y, seller-dominated | Not checked | Yes (seller pages) | **Cost to buy pre-raid BiS from the AH (BoE pieces) at current prices** | **Yes**: BiS-on-a-budget with live prices | **High**: editorial sites barely rank here |
| 35 | wow forever mount cost | method.gg (cost, requirements), blizzardwatch (Sep 13: cost of the game), mein-mmo (Skyborne packs), [seller], gamepur, [seller], [seller], gamertagmythras, massivelyop, [seller], [seller], [seller] (monthly cost), gamesradar (Retail store mount), [seller], [seller] mounts guide, siliconera | Y, but mixed "mount" vs "game cost" intent | Sept 2026 and later | Yes | **"How long to farm your mount" planner by method, with live prices** | **Yes**: savings calculator | **High-Medium** |
| 36 | wow forever world buffs | icy-veins news (×2: fixes and nerf of DM tribute; world buffs benched from raids), rankedboost world buffs plus buffs hub, EU Blizzard forums, warcrafttavern hotfix news (Dec 9: world buffs in all cities), [seller], gamertagmythras, [seller], warcrafttavern news (buffs now in Razor Hill, Goldshire etc.), gamewave.fr, massivelyop (Nov 10, Dec 8), wow.gg (loading screen fix), mein-mmo.de, [seller] (capitals) | Y | **Fast-moving: Dec 8-9 changes** | Yes, if read in sequence | A single explainer, always kept current, plus the consumables that replace world buffs and their cost | Yes: raid consumable cost table | **Medium**: tie it to consumable prices |
| 37 | wow forever addons | CurseForge blog (useful addon list), wowinterface category, CurseForge Forever addon, rankedboost, icy-veins news (9 addons), pcgames.de (×2), [seller], [seller], kami-labs.fr, [seller], gfinityesports UI setup, [seller], steamdeckhq, [seller], skill-capped PvP addons, [seller] ×4, [seller], playnews.gg (FR) | Y | Not checked | Yes | **Gold-making addon stack for Forever** (which AH and price addons work) | Somewhat | **Medium-High** |
| 38 | wow forever questie | CurseForge "ForeverQuest" plus auto-quest addons, warcraft.wiki.gg quest category, metaforge quest DB, mobalytics quests, outof.games quest DB, [seller], massivelyop, dving-type seller, warcrafttavern guides hub, gamesfuze, games.gg, EU Blizzard forums Forever subforum, GitHub Questie forks | Mixed | Not checked | **No**: nobody clearly explains whether Questie works in Forever or what replaces it | A clear "does Questie work / what to use instead" answer | No | **Medium**: quick win, low competition; I could not verify the facts |
| 39 | wow forever weakauras | CurseForge "EverAuras" (a WeakAuras fork), icy-veins news "no WeakAuras in WoW Forever, here's what to use instead", CurseForge Musca Auras, warcrafttavern **Classic** WeakAuras, GitHub, wowhead **Retail**, Yahoo/AOL (Retail Midnight addon changes), softpedia, noobtoboss (Retail), medium (Midnight), dotesports (Dragonflight), blizzardwatch (2019) | Mixed | Not checked | icy-veins: yes | Comparison of alternatives | No | **Low-Medium** |
| 40 | wow forever pvp | warcrafttavern PvP overview, icy-veins PvP overview, destructoid (×2), method.gg ranking system, massivelyop (Oct 16, Oct 23), Discord server, icy-veins faction-restriction news, skill-capped, [seller] ×many, exitlag, kami-labs.fr | Y | Oct 2026 | Yes | PvP gear and consumable costs | Little | **Low** |

### Raid queries

| # | Query | Top sites seen | Forever? | Freshness seen | Answers? | What's missing | Data beats it? | Opportunity |
|---|---|---|---|---|---|---|---|---|
| 41 | wow forever raid guide | method.gg raids, icy-veins raid guides plus overview, mobalytics raids plus dungeons/raids (×2), worldofwarcraft.blizzard.com news, warcrafttavern raid overview, Hyjal guide, [seller] ×several | Y | Not checked | Yes | Raid consumables shopping list with cost | Yes | **Medium** (via consumables) |
| 42 | barrow deeps guide | icy-veins overview, warcrafttavern, games.gg (bosses, entrances), destructoid entrances, [seller], [seller], warcraft.wiki.gg (×2), [seller] ×5, unrelated New World and other games | Y | Not checked | Yes | Loot-to-gold (what BoEs or materials drop and are worth) | Somewhat | **Low-Medium** |
| 43 | hyjal summit wow forever | icy-veins overview, warcraft.wiki.gg (×3), games.gg, warcrafttavern guide plus world-first news, [seller] ×5 | Y | Not checked | Yes | As above | Somewhat | **Low** |
| 44 | onyxia wow forever | icy-veins boss guide, warcrafttavern raid guide plus Horde attunement, wowhead NPC (Retail/PTR ID), engadget tag, [seller], rankedboost, exitlag, appleworld.today (Nov: Drakefire Amulet attunement), [seller] ×several, kami-labs.fr, boost product pages | Y | Nov 2026 | Yes | Fire resistance gear and consumable costs, if relevant in Forever (unverified) | Somewhat | **Low-Medium** |

### News and change queries

| # | Query | Top sites seen | Forever? | Freshness seen | Answers? | What's missing | Data beats it? | Opportunity |
|---|---|---|---|---|---|---|---|---|
| 45 | wow forever patch notes | Blizzard forums beta development notes (US/EU, Nov 2-3), mobalytics (Sep 24 notes), metaforge "recent changes", warcrafttavern pre-launch class changes, allthings.how, icy-veins (Nov 2 class tuning), massivelyop (×3), patchbot.io (Oct 15, Nov 2), [seller], warcrafttavern racial and class beta changes, icy-veins (Retail 11.0.2), gamestar (TWW) | Y but **dated**: top results are beta notes | Nov 2026 beta | Partly | **Economy-focused patch digest** (what each patch or hotfix does to gold, professions, AH) | Yes: changelog with economic impact | **Medium-High** |
| 46 | wow forever hotfixes | icy-veins weekly summary (Nov 9-16), allthings.how (×2), massivelyop (Nov 24), warcrafttavern (Nov 13, Dec 3), [seller], skill-capped news, Blizzard forums (Retail Jan 8), [seller], patchbot (Nov 13), gamertagmythras tracker, outof.games, wowhead news (×2) | Y | Up to Dec 3-9 | Yes | Economy angle; one hub to bookmark | Yes | **Medium** |
| 47 | wow forever changes from classic | warcraft.wiki.gg (main page plus Patch 1.60 and 1.60.1), mobalytics "top 50 changes", icy-veins overview, mobalytics explained (×2), warcrafttavern overview, massivelyop (Sep-Nov), news.blizzard.com, warcrafttavern pre-launch changes | Y | Sept-Nov 2026 | Yes | **Economy and profession changes vs Classic** (AH cut and deposit change, neutral house, cooldowns, Merchant's Favor, BMAH) all on one page | Somewhat | **Medium-High**: own the economy-changes angle |

### Class guide queries

| # | Query | Top sites seen | Forever? | Freshness seen | Answers? | What's missing | Data beats it? | Opportunity |
|---|---|---|---|---|---|---|---|---|
| 48 | wow forever hunter guide | mobalytics (about 9 guide URLs incl. community), icy-veins (MM/BM leveling, class quests, MM PvE, SV, overview), method.gg leveling, warcrafttavern leveling plus class guide | Y | Not checked | Yes | Hunter gold-farming guide | Yes | **Low** for a general guide; **Medium** for "hunter gold farming" |
| 49 | wow forever paladin | icy-veins, mobalytics, pcgames.de (Holy, Prot), warcrafttavern (guide, leveling), method.gg, gfinityesports, rankedboost, [seller] ×many, zockify, gamesfuze, kami-labs.fr, wowtbc.gg | Y | Not checked | Yes | Gold angle | Little | **Low** |
| 50 | wow forever shaman | mobalytics, icy-veins, warcrafttavern, method.gg, gfinityesports, warcraft.wiki.gg abilities, rankedboost, zockify, [seller] ×many, wowtbc.gg, gamer-guides, exitlag, wow.gg, kami-labs.fr | Y | Not checked | Yes | Gold angle | Little | **Low** |
| 51 | wow forever druid | warcraft.wiki.gg, icy-veins, mobalytics, warcrafttavern, method.gg, gfinityesports, rankedboost, [seller] ×many, zockify, games.gg, wow.gg, kami-labs.fr, metabot.gg, wowtbc.gg | Y | warcrafttavern Druid pages Dec 4-9 | Yes | Druid herbing and gathering gold angle | Little | **Low** (Medium for "druid gold farming") |
| 52 | wow forever warlock | icy-veins (overview plus talent calculator), mobalytics, method.gg, gfinityesports, warcrafttavern, [seller] ×many, warcraft.wiki.gg, rankedboost, zockify, metabot, seemeta talent calc, nerdbot (promo piece for a gold seller), wowtbc.gg | Y | Not checked | Yes | Gold angle | Little | **Low** |

## Competitor sites

"Appearances" is roughly how many of the 52 query results pages above each site showed up on.

| Site | Focus | Strengths | Weaknesses | Appearances (approx., of 52) | Forever-specific? |
|---|---|---|---|---|---|
| **Gold/boost-selling sites (category; about 30 different domains, none named)** | Gold, boosts, carries; SEO blog listicles | Huge volume; cover every keyword, including Merchant's Favor and pre-raid BiS; some have tool-like pages (AH prices, BiS lists, profession leveling tools) | Thin and commercial; conflict of interest on gold content; often written pre-launch; some pages are beta-era | ~50 / 52 (nearly every query, often 30-60% of results) | Yes (dedicated Forever sections) |
| icy-veins.com | Class, raid and profession guides plus a busy news desk | Authority; fast news (hotfix summaries, cooldown gold article Dec 2); tier lists; talent calculators | Profession overview is light on gold (updated Nov 3); gold content is news-style with one-off prices | ~38 | Yes, dedicated /wow-forever/ section |
| warcrafttavern.com | Classic-family guides; strong Forever section (classes, leveling, professions, raids, PvP, reputation, hotfix news) | Deep, recently updated (Druid pages Dec 4-9; hotfix news Dec 3, Dec 9); mage AoE guide; profession overviews | **No dedicated Forever gold-making guide** (its gold guide that ranks is for Classic); old Classic/TBC/WotLK pages often rank for Forever queries | ~34 | Yes, /forever/ section (plus legacy Classic pages) |
| mobalytics.gg | Tier lists, official plus community-creator guides | Lots of coverage; tier lists marked "progress"; Merchant's Favor guide (Nov 18); profession guides | Quality varies between community guides; many duplicate URLs; little live data | ~30 | Yes |
| rankedboost.com | Tier lists, class/profession pages, large gold-farming hub | **Strongest editorial gold competitor**: hub updated Dec 11 with 160 methods ranked by estimated gold/hr, per-class and level-60 pages, cooldown crafts and black market | Gold/hr uses vendor values; no realm or AH data seen in the part I read | ~27 | Yes |
| method.gg | Class leveling guides, races and professions per spec, raids, mounts, recipes | Clean per-spec "races and professions" pages; mount cost; alchemy recipes; mining 1-300 | Gold-making barely covered | ~18 | Yes |
| warcraft.wiki.gg | Wiki: abilities, recipes, instances, patch pages, Merchant's Favor | Factual and authoritative; recipe lists; patch 1.60/1.60.1 pages | Not a guide; no strategy or prices | ~14 | Yes (Forever pages) |
| Blizzard (forums, news.blizzard.com, worldofwarcraft.blizzard.com) | Official notes, starter guide; player threads | Official development notes; official starter guide ranks for "beginner guide" | Forum results are often old Classic/Retail threads that don't answer Forever queries | ~15 | Mixed |
| wowhead.com | Normally the biggest WoW database and guide site | Forever profession leveling guides (alchemy, enchanting); news | **Seldom surfaced** for Forever queries (about 6 times, several non-English or Retail/Classic) | ~6 | Partly (/forever/ paths exist) |
| reddit.com | Community discussion | (Normally strong for gold talk) | **Did not surface** in this tool; only a mirror domain appeared once | ~1 | n/a |
| Fandom/other wikis | Wiki | n/a | No Fandom results appeared; warcraft.wiki.gg is the wiki that ranks | 0 | n/a |
| destructoid.com | Gaming news/guides | Gold article (Nov 21) with many price tables; best classes; PvP; raid entrances | Prices are a dated snapshot (Nov 22) with no realm detail | ~6 | Yes (articles) |
| games.gg | Gaming guides | Gold article (Nov 17/23) with one Orgrimmar price table; raid guides; zone guides | Snapshot data; single faction | ~7 | Yes (articles) |
| gfinityesports.com | Gaming guides | Professions by class, class guides, UI and addons | Generic | ~8 | Yes (articles) |
| mein-mmo.de / pcgames.de (EN and DE) | German gaming news | Professions, level-60 to-dos, BMAH, addons | Mostly German; news-style | ~7 | Yes (articles) |
| massivelyop.com | MMO news/opinion | Patch and hotfix coverage, opinion on Forever's gold problem | Not guides | ~8 | Yes (articles) |
| powerupgaming.co.uk | Gaming news/guides | Only detailed AH fees and deposits page (Nov 24) | No price data | ~4 | Yes |
| wow.gg | Guides plus hourly AH price tracker (Retail; links to a separate Forever AH tool) | **Closest to the foreverstacks model**: price tool plus guides (cooldown goldmaking, AH locations) | Main AH tracker is Retail-first; I did not see the Forever tool page itself | ~6 | Partly |
| kami-labs.fr | French and English Forever site | Profession cooldowns ("15 recipes"), BMAH notes, class rework pages | Smaller site | ~6 | Yes |
| CurseForge / wowinterface | Addons | Several Forever AH and price addons (e.g. ForeverAH and others); addon lists | Tools, not guides | ~6 | Partly |
| skill-capped.com | PvP guides (subscription) | PvP and addon guides, news | PvP only | ~3 | Yes |
| wow-professions.com | Profession leveling | Forever enchanting leveling; Merchant's Favor page | Leveling focus, not gold | ~2 | Yes |
| seemeta, zockify, metabot, metaforge, outof.games, wowtbc.gg, gamer-guides, gamerblurb, gametyrant, exitlag, allthings.how, axeetech, hacktheminotaur, dotgg, finalboss, twistedvoxel, gamertagmythras, noobtoboss, magicgameworld | Smaller guide, database and news sites (ownership not checked) | Fill niche long-tail queries; some databases and talent calculators | Thin or unverified; mixed dates (e.g. "Updated September 2026") | 1-6 each | Mostly yes |

## Biggest content gaps

1. **Live auction prices joined to gold guides.** Every editorial gold guide uses vendor values (rankedboost) or a dated one-off AH snapshot (destructoid Nov 22, games.gg Nov 6, icy-veins Dec 2, twistedvoxel Nov 17). Nobody keeps gold guides current with realm/faction AH data, and a gold/boost seller has the most tool-like AH price result.
2. **"Best class for gold farming" in Forever.** The results are almost entirely Classic, Retail or old forum threads.
3. **Profession profit rankings.** "Best professions" pages rank for PvE/PvP perks, not gold per hour or material values.
4. **Gathering profession economics** (mining, skinning, herbalism): what to farm now, ore/bar/leather prices, smelt-vs-sell.
5. **Crafting profit calculators**: alchemy flasks and potions, transmutes, cooldowns (Salt, Mooncloth, Legionite Bar, Arcanite Bar), enchanting and disenchant value.
6. **Merchant's Favor / Waylaid Crate cost-to-fill vs reward.** Only mechanics guides exist, and boost sellers fill the rest.
7. **Pre-raid BiS on a budget** with BoE/AH costs. This page of results is seller-dominated.
8. **Mount savings planner** ("how long to farm your mount by method").
9. **Black Market AH**: what's listed, typical prices, is it worth bidding.
10. **Post-raid-launch (after Dec 9) gold farms**: raid consumable demand, flask materials, raid BoEs.
11. **An economy-focused patch and hotfix digest**: what each change does to professions and prices.
12. **An economy changes vs Classic explainer**: AH cut and deposit change, neutral AH, cooldowns, Merchant's Favor, BMAH, world-buff changes and consumable demand.
13. **A gold-making addon stack** for Forever (AH and price addons that actually work).
14. **"Does Questie work in Forever?"** No clear answer ranks (I did not verify the facts myself).
15. **Class-specific gold-farming pages** (hunter, mage beyond AoE, druid, rogue). Class guides ignore gold.

## Sources accessed

Search: the agent's WebSearch tool (standard mode, US), 56 queries run on 2026-12-18. Result URLs are listed per query above.

Pages opened with WebFetch to check content and dates:
- https://wow.gg/auction-house
- https://rankedboost.com/world-of-warcraft/forever/gold-farming/ (first 100k characters only)
- https://www.warcrafttavern.com/forever/guides/
- https://powerupgaming.co.uk/2026/11/24/wow-forever-auction-house-fees-deposits-and-price-checks/
- https://www.icy-veins.com/wow-forever/professions-overview
- https://mobalytics.gg/wow-forever/guides/merchant-s-favour-and-waylaid-crate-full-guide-marty
- https://games.gg/world-of-warcraft/guides/how-to-make-gold-in-wow-forever-gathering-the-auction-house-and-bans/
- https://www.destructoid.com/fastest-ways-to-farm-gold-in-wow-forever/
- https://twistedvoxel.com/gold-in-wow-forevers-first-month-what-the-auction-house-pays-before-the-first-raids/
- https://www.icy-veins.com/wow-forever/news/wow-forever-players-can-make-easy-gold-with-these-overlooked-profession-cooldowns/

## Could not access / not checked

- Google's live results page: not used. All rankings come from the WebSearch tool and may differ.
- Reddit: no Reddit threads surfaced in the tool for any query, so Reddit's real ranking is unknown.
- The wow.gg Forever AH tool page itself: I saw a link to it from the Retail tracker but did not find or open its URL.
- The last ~20k characters of the rankedboost gold hub were not read.
- I did not open the gold/boost seller pages, on purpose.
- Dates for most results were not checked (marked "not checked" above).
- Facts flagged "unverified" (e.g. Questie status, rogue gold angles, Onyxia fire resistance) are content ideas, not confirmed facts about Forever.
