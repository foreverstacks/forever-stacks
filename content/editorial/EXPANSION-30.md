# Blog Expansion: 30 More Articles (December 2026)

The site owner's two-part brief of December 18, 2026: research and select 30 genuinely new articles (Part 1), then write, check, format and publish them (Part 2). This file is the working plan and the progress log, so the work can continue from here if a session ends. Research inputs: `research/game-facts.md`, `research/player-demand.md`, `research/competitors.md` and the new `research/dec18-refresh.md`. The scored idea database is `opportunities.json` (built by `scripts/editorial-ideas.py`).

## 1. Audit of the 10 Existing Articles

| Article | Primary query | Intent | Status on Dec 18 | Needs |
| --- | --- | --- | --- | --- |
| Best Professions for Making Gold | best professions for gold wow forever | commercial | Herb section predates the Dec 17 herb change | Note that herbs per node doubled and herb prices fell; link to the new Herbalism vs Mining vs Skinning |
| What Raid Consumables Cost | wow forever raid consumables cost | informational | Prices live; flask costs fell about a third on Dec 17-18 | Add the Dec 17 note; link to Alchemy and Black Lotus |
| WoW Forever vs Classic | wow forever vs classic | informational | Current | Link to Hardcore, rulesets, dual spec, world buffs |
| Every Hotfix, Explained | wow forever hotfixes | informational | Stops at Dec 15 | Add Dec 16 and Dec 17 entries |
| Auction House Guide | wow forever auction house | informational | Current | Link to What Sells, Mistakes |
| Mount Cost | wow forever mount cost | informational | Current | Link to the 1,000 gold plan |
| Beginner Guide | wow forever beginner guide | informational | Current | Link to first 100 gold, rulesets, faction |
| Level 60 Checklist | wow forever level 60 | checklist | Current | Link to budget pre-raid BiS, attunement, world buffs |
| Best Class | wow forever best class | commercial | Current to Dec 15 | Link to solo, casual, tank, healer, melee |
| Best Ranged DPS | best ranged dps wow forever | commercial | Current to Dec 15 | Link to Hunter vs Mage, Mage vs Warlock |

Updating these does not count toward the 30.

## 2. Candidates

The database now holds the original 171 ideas plus 24 new candidates from the owner's Part 1 list and the December 18 research (see `scripts/editorial-ideas.py`, section "Expansion candidates"). That is 195 candidates, well over the 75 asked for. Scoring is unchanged (demand 25, search opportunity 20, value 20, verifiability 15, longevity 10, tool integration 10), and scores are editorial estimates, not search volumes: none were available and none were invented.

Topics from the owner's list that were researched and **not** selected, with the reason:

- **Addons, macros, UI, keybinds** (17 ideas): we can't test the Forever client, and no source confirms which addons and macro functions work. Publishing them would risk wrong advice.
- **Mechanics with formulas** (hit chance, weapon skill, armor, crit, threat math): no Forever-specific formula source. Classic formulas can't be assumed to carry over.
- **Lettered DPS rankings, burst/sustained/cleave rankings, skill-ceiling rankings**: no trustworthy Forever logs. The comparisons we did select say so and rank by verifiable changes and toolkits only.
- **Talent builds and "best race" lists**: no verified Forever talent calculator; racials are wiki-only.
- **Per-class gold farming and per-class profession pages**: the Class Gold Guides tool owns the first; one "every class" hub covers the second.
- **Several head-to-heads** (Prot Paladin vs Prot Warrior, Resto Druid vs Resto Shaman, Holy Priest vs Holy Paladin): folded into the tank and healer comparisons, which answer the same decision with less duplication.

## 3. The Final 30

Priority = batch order. Review cadence in the last column. Every article targets one primary query that no other article on the site targets (the build script fails on duplicates).

| # | Article | URL | Primary query | Intent | Why it exists | Review |
| ---: | --- | --- | --- | --- | --- | --- |
| 1 | How to Make Gold in WoW Forever | /blog/wow-forever-gold-guide/ | how to make gold wow forever | informational hub | Top question; results are sellers. Hub for every gold article and tool | monthly |
| 2 | Herbalism vs Mining vs Skinning | /blog/herbalism-vs-mining-vs-skinning-wow-forever/ | herbalism vs mining wow forever | comparison | Dec 17 doubled herbs per node; nobody has shown the price effect | weekly for a month, then monthly |
| 3 | Black Lotus in WoW Forever | /blog/black-lotus-price-wow-forever/ | black lotus price wow forever | informational | New bonus-Lotus chance from nine herbs; every flask needs one | monthly |
| 4 | Alchemy Gold Guide: Flasks, Elixirs and Transmutes | /blog/wow-forever-alchemy-guide/ | wow forever alchemy guide | guide | Dec 11 recipe cuts + Dec 17 herbs changed every margin | after alchemy hotfixes, monthly |
| 5 | Best Class for Gold Farming | /blog/best-class-gold-farming-wow-forever/ | best class for gold farming wow forever | ranking | Built on the site's 109 farm spots and live prices | monthly |
| 6 | What Sells Best on the AH | /blog/what-sells-on-the-ah-wow-forever/ | what sells on ah wow forever | informational | Real daily sales from Blizzard's API; no one else has the data | monthly (numbers live) |
| 7 | How to Make Your First 100 Gold | /blog/wow-forever-first-100-gold/ | first 100 gold wow forever | guide | Beginner gold question with no Forever answer | quarterly |
| 8 | Hardcore Guide: Rules, Self-Found and Survival | /blog/wow-forever-hardcore-guide/ | wow forever hardcore | guide | Hardcore launches Feb 4; rules just published | at launch, then monthly |
| 9 | Best Solo Class | /blog/best-solo-class-wow-forever/ | best solo class wow forever | ranking | High demand; ties to farms and class tools | after class tuning |
| 10 | How to Get 1,000 Gold for Your Epic Mount | /blog/wow-forever-epic-mount-gold-plan/ | epic mount gold wow forever | guide | The biggest gold goal in the game; a plan, not a price list | monthly |
| 11 | What It Costs to Level a Profession | /blog/wow-forever-profession-leveling-cost/ | wow forever profession leveling cost | informational | Live shopping totals from the Profession Leveling tool | monthly |
| 12 | Pre-Raid BiS on a Budget | /blog/pre-raid-bis-on-a-budget-wow-forever/ | budget pre raid bis wow forever | guide | BiS lists don't say what's worth buying | after loot changes |
| 13 | Best Professions for Every Class | /blog/best-professions-for-every-class-wow-forever/ | best professions for every class wow forever | informational hub | One hub instead of nine thin pages | monthly |
| 14 | Gold Making Mistakes (and When to Vendor) | /blog/wow-forever-gold-making-mistakes/ | wow forever gold mistakes | informational | Vendor vs AH decisions with real numbers | quarterly |
| 15 | Merchant's Favor Guide | /blog/merchants-favor-guide-wow-forever/ | merchants favor wow forever | guide | Dec 8 writ changes; Forever-only system | after changes |
| 16 | Solo Dungeon Farming and the Instance Cap | /blog/wow-forever-dungeon-gold-farming/ | wow forever dungeon farming | guide | 5 resets an hour changes how farms work | monthly |
| 17 | Best Tank in WoW Forever | /blog/wow-forever-tank-tier-list/ | wow forever best tank | comparison | Four tanks incl. the Forever-only Enhancement tank | after tank tuning |
| 18 | Best Healer in WoW Forever | /blog/wow-forever-healer-tier-list/ | wow forever best healer | comparison | Dec 15 healer buffs rewrote the picture | after healer tuning |
| 19 | Hunter vs Mage | /blog/hunter-vs-mage-wow-forever/ | hunter vs mage wow forever | comparison | Most common two-class decision for farmers | after tuning |
| 20 | Rogue vs Warrior | /blog/rogue-vs-warrior-wow-forever/ | rogue vs warrior wow forever | comparison | Rogue buffs and the Arms rework | after tuning |
| 21 | Mage vs Warlock | /blog/mage-vs-warlock-wow-forever/ | mage vs warlock wow forever | comparison | Warlock redesign makes this a new decision | after tuning |
| 22 | Onyxia Attunement Guide | /blog/onyxia-attunement-wow-forever/ | onyxia attunement wow forever | guide | Every raider needs it; Blizzard's steps, in order | rarely |
| 23 | World Buffs in WoW Forever | /blog/wow-forever-world-buffs/ | wow forever world buffs | explainer | Dec 9 moved world buffs into every capital | after changes |
| 24 | Dual Spec: Cost and Best Pairs | /blog/wow-forever-dual-spec/ | wow forever dual spec | guide | Forever-only at level 40 | rarely |
| 25 | Rulesets Explained: Normal, PvP, RP, Hardcore | /blog/wow-forever-rulesets-explained/ | wow forever ruleset | explainer | First decision every new player makes | after Hardcore launch |
| 26 | Alliance or Horde? | /blog/which-faction-wow-forever/ | which faction wow forever | comparison | Uses real faction price differences | quarterly |
| 27 | Best Melee DPS | /blog/best-melee-dps-wow-forever/ | best melee dps wow forever | comparison | Sister to the ranged comparison | after tuning |
| 28 | Best Class for Casual Players | /blog/wow-forever-best-class-for-casual-players/ | best class for casual players wow forever | ranking | Picks by time and rotation, not raid meters | twice a year |
| 29 | Gold Farming by Level | /blog/wow-forever-gold-farming-by-level/ | wow forever gold farming by level | guide | Level brackets from the site's farm spots | monthly |
| 30 | Questing vs Dungeons for Leveling | /blog/quest-vs-dungeon-leveling-wow-forever/ | dungeon leveling wow forever | comparison | Forever changed dungeon XP four times | after XP changes |

## 4. Outlines and Visuals

Each article follows the house layout: answer first, a short key-takeaways or quick-answer callout, table of contents (automatic at 3+ sections), main sections, "what to do" recommendations, FAQ only where players really ask follow-ups, related reading, sources and methodology (front matter). Visuals: one in-game header picture per article (3D models in real gear over a fitting scene), class chips, item chips with icons, tables, tier rows where an article ranks, tool cards to the matching site tab.

- **Gold guide hub:** the five ways gold is made (vendor, AH sales, crafting, services, quests) / pick by playtime / level brackets / professions / what changed in December / tool cards for every gold tab.
- **Herbalism vs Mining vs Skinning:** quick answer / Dec 17 change and the measured price drop / comparison table (what you gather, best buyers, volume, risk) / pairings / who should pick which.
- **Black Lotus:** what it's for / bonus Lotus chance and which herbs / price history table / where players find it / should you sell or use it.
- **Alchemy:** what's worth crafting after Dec 11 / flask math with live prices / elixirs that doubled in duration / transmutes / leveling cost pointer.
- **Best class for gold farming:** criteria / tier rows (editorial, by farm access) / class by class with their best verified farm spots / pick by playtime.
- **What sells best:** table of the highest gold volume items by category with daily sales / why each sells / how to use it.
- **First 100 gold:** level 1-20 rules / quests 48+ give gold / vendor vs AH / five cheap habits.
- **Hardcore:** dates / every rule in a table / Self-Found / dungeon and PvP changes / survival checklist / class and profession notes (no unsupported rankings).
- **Best solo class:** criteria / tier rows / class notes / solo farming pointer.
- **1,000 gold plan:** what you need (Spending guide numbers) / weekly plan by playtime / farms by class / what to skip buying.
- **Profession leveling cost:** cost table by profession from the tool / cheapest and dearest / how to cut costs.
- **Budget pre-raid BiS:** rules for what to buy / slots where cheap is fine / where to spend / BoEs worth it today with live prices.
- **Professions for every class:** one table per class / why / pairs.
- **Mistakes:** each mistake with the fix; vendor vs AH rule of thumb with examples.
- **Merchant's Favor:** how to earn / Dec 8 writ changes / what to buy first / costs table.
- **Dungeon farming:** instance cap / reset method / best dungeon farms from site data / class fit.
- **Tank, healer, melee:** role table / spec by spec with Forever changes and tuning dates / who should pick which / no fake numbers.
- **Head-to-heads:** side-by-side table / leveling, farming, raiding, PvP, utility / "pick X if" lists.
- **Onyxia attunement:** both chains step by step / group needs / tips.
- **World buffs:** the list, where they apply since Dec 9 / how to use them / which content.
- **Dual spec:** cost / how swapping works / best pairs per hybrid.
- **Rulesets:** table / who each suits / AH split by ruleset.
- **Faction:** classes, racials (wiki-labeled), AH price differences from our data.
- **Casual players:** criteria (time, rotation buttons, downtime, self-sufficiency) / picks.
- **Gold by level:** level brackets with best farm spots / what to sell at each level.
- **Questing vs dungeons:** XP rules timeline / when each wins / quest gold at 48+.

## 5. Internal Linking Plan

- Gold cluster hub: **How to Make Gold** links down to all 12 gold and profession articles; each links back up.
- Class cluster hub: **Best Class** (existing) links to solo, casual, gold-farming class, tank, healer, melee and the three head-to-heads; each links back.
- Every article: 2-4 `related:` articles plus in-body links with descriptive anchors, and 1-3 tool cards.
- Existing articles get links to the new ones where the reader's next question is answered (section 1, "Needs").
- `scripts/checklinks.js` fails the build on a broken blog link; the build logs orphans.

## 6. Research Gaps

See `research/dec18-refresh.md` section 4. Also: no Search Console data yet, so demand is still qualitative; Blizzard's Dec 18 hotfix post (if any beyond the Dec 17 list) to be checked at the next review.

## 7. Progress Log

| Batch | Articles | Status |
| --- | --- | --- |
| 1 | 1-10 (ids 11-20) | written, fact-checked, picture made, built (Dec 18) |
| 2 | 11-20 (ids 21-30) | written, fact-checked, picture made, built (Dec 18) |
| 3 | 21-30 (ids 31-40) | written, fact-checked, picture made, built (Dec 18) |

All 30 are `status: published` in one pull request; they go live when it is merged and the deploy finishes. Also done in the same PR: December 16 and 17 hotfixes added to the hotfix tracker, link-backs and December notes in the 10 older articles, Craftsman's Writ note fixed on Profession Leveling (one-time since Dec 8), new callouts (ANSWER, PROS, CONS) and item icon chips documented in `content/blog/README.md`.

Checks run before the PR: full `scripts/assemble.sh` build (0 broken blog links across 817 pages), all 40 articles in `sitemap-blog.xml` with self-canonicals and no noindex, no "price unavailable" on any article, JSON-LD (BreadcrumbList, WebPage, BlogPosting) present, no sideways scrolling at 390, 820 and 1440 px wide.

## 8. Maintenance Schedule

| When | What | Articles |
| --- | --- | --- |
| After every hotfix post | Add the entry to the hotfix tracker; re-check any article whose class, raid or item changed | wow-forever-hotfixes + affected |
| Weekly (Monday) | Re-read price-quoting tables (fixed snapshot numbers) against /prices/; update or re-date | what-sells-on-the-ah, black-lotus-price, profession-leveling-cost, alchemy-guide, gold-making-mistakes, rulesets-explained, which-faction |
| After class tuning | Re-check comparisons and tier lists; add real logs when trustworthy ones exist | tank/healer tier lists, melee/ranged DPS, the three head-to-heads, casual, solo, best class |
| Monthly | Re-check farm ranges against the farm pages | dungeon-gold-farming, gold-farming-by-level, best-class-gold-farming, epic-mount-gold-plan |
| Feb 4, 2027 | Hardcore launch: update with live rules, add Hardcore auction house size | hardcore-guide, rulesets-explained |
| Next raid or patch | Onyxia and world-buff behaviour, new attunements | onyxia-attunement, world-buffs, pre-raid-bis |
