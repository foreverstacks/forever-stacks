# Forever Stacks Blog: Editorial Plan

Written December 18, 2026. This is the working plan behind the blog: what to write, in what order, and why. The article database lives in `opportunities.json` (built by `scripts/editorial-ideas.py`), and the query map in `keyword-map.md`.

## 1. What the Research Covered

Three research passes, saved in `research/`:

| File | What it holds |
| --- | --- |
| `research/game-facts.md` | Verified Forever facts with 51 tagged sources: version, classes, races, tuning by date, raids, dungeons, professions, economy, PvP, Hardcore, and a list of everything we couldn't verify |
| `research/player-demand.md` | What players search, ask and argue about, in 13 clusters, with a ranked top 25 and the evidence for each |
| `research/competitors.md` | 52 search queries checked by hand, the sites that rank, and 15 content gaps |

**What we could access:** web search results, Blizzard news and forums (US and EU), the community wiki, Forever news and guide sites, and our own live auction data from Blizzard's API.

**What we could not access, and therefore did not use:** search volumes or keyword tools (none available, none invented), Google Search Console and Bing Webmaster data for foreverstacks.com, Google Analytics, Reddit (blocked for our tools; only thread titles quoted by news sites), Discord servers, YouTube data, and public raid logs (none trustworthy for Forever yet).

## 2. The Main Finding

On almost every "wow forever" query, gold and boost selling sites fill 30 to 60% of the first page. The serious editorial competitors are a handful (Icy Veins, Warcraft Tavern, Mobalytics, Method, RankedBoost), and **nobody joins live Forever auction prices with gold guides**. Forever Stacks already has the live prices, farm data and profession tools, so the blog's job is to explain decisions with that data, from a site that sells nothing.

## 3. Scoring

Each idea gets a 1 to 5 score on six factors, weighted as the owner's brief asked, and a total out of 100:

| Factor | Weight | What 5 means |
| --- | ---: | --- |
| Demand | 25% | Repeated questions across many sources (High in player-demand.md) |
| Search opportunity | 20% | First page is mostly sellers, stale or Classic-only answers |
| Value to the reader | 20% | Answers a real decision with information nobody else has |
| Verifiability | 15% | Every claim can be sourced or measured from our data |
| Longevity | 10% | Stays true for months |
| Tool integration | 10% | Uses or feeds a Forever Stacks tool |

Scores are our judgment from the research, not measurements. Once articles are live, replace guesses with Search Console impressions and clicks.

## 4. Cluster Architecture

Twelve clusters (A to L), each with a hub. Hubs are the pages other articles in the cluster link up to.

| Cluster | Hub page | Blog category |
| --- | --- | --- |
| A. Rankings | Best Class in WoW Forever | tier-lists |
| B. Fun and play style | Most Fun Class (planned) | tier-lists, beginner |
| C. Comparisons | WoW Forever vs Classic; Best Ranged DPS | class-comparisons |
| D. Professions | Best Professions for Gold | professions |
| E. Gold and economy | WoW Forever Gold Guide (next 20) | gold-making, farming |
| F. Leveling and new players | Beginner Guide | beginner, leveling |
| G. Gear and builds | BiS Gear tab (tool owns it) | gear, builds |
| H. Dungeons and raids | Level 60 Checklist; Raids tab | dungeons-raids |
| I. Addons | (needs data) | addons |
| J. PvP | PvP Ranks Guide (long term) | pvp |
| K. Races and collections | Mount Cost | collections |
| L. Patches | Every Hotfix, Explained | patch-updates |

## 5. Article Lists

Totals in the database: 171 ideas. 10 published, 108 ideas in priority order, 25 waiting on data, 21 to consolidate into existing pages, 7 not worth pursuing.

### Cornerstones (Batch 1, published in this pull request)

1. Best Professions for Making Gold in WoW Forever
2. What Raid Consumables Cost in WoW Forever
3. WoW Forever vs Classic: Every Major Difference Explained
4. Every WoW Forever Hotfix, Explained
5. WoW Forever Auction House Guide
6. How Much Does a Mount Cost in WoW Forever?
7. WoW Forever Beginner Guide
8. Just Hit 60? Your Level 60 Checklist
9. Best Class in WoW Forever
10. Best Ranged DPS Classes in WoW Forever Compared

### Next 20 (Batch 2)

Herbalism vs Mining vs Skinning; What Sells Best on the AH; Best Class for Gold Farming; the Gold Guide hub; Which Gold Farms Still Work; Gold Farming by Level; Pre-Raid BiS on a Budget; Profession Leveling Cost; What Hotfixes Mean for Your Gold; Best Solo Class; Alchemy Gold Guide; First 100 Gold; Raiding on a Budget; Best Professions for Every Class; 1,000 Gold for Your Epic Mount; Every Profession Cooldown; Every Profession Change; Flipping Guide; Black Lotus; Economy Holds and GDKP Rules.

### Next 50, Long Term, Needs Data, Consolidate, Don't Pursue

See `keyword-map.md` (grouped by cluster, with tier) or filter `opportunities.json` by `tier`. Highlights:

- **Needs data:** a lettered DPS tier list (no trustworthy logs), talent builds (no verified Forever talent source), race and racial pages (racials only on the wiki), addon guides (we can't test addons), new dungeon guides (loot not verified), Hardcore class picks (publish in January 2027).
- **Consolidate:** per-class gold farming posts (the Class Gold Guides pages own those queries), pre-raid BiS and enchants (tool pages own them), raid loot (Raids tab), market reports (existing pages), small FAQs (WoW Token, reagent bag, reset times) that belong inside bigger articles.
- **Don't pursue:** macros, Questie compatibility, layering, server status, world PvP, collections/transmog, pets. Low demand, off mission or impossible for us to verify.

## 6. Preventing Cannibalization

- One primary query per article. `scripts/editorial-ideas.py` fails if two ideas share one.
- A tool page that already answers a query (BiS, Enchants, Class Gold Guides, Raids, Market Report) keeps it. Blog posts link to the tool instead of competing.
- Per-class variants (professions, "is X good") start as one hub page. Split a class out only when Search Console shows that class's query getting impressions the hub doesn't win.
- Merging later: when two posts compete, merge into the stronger one, set the weaker to `status: archived` with `redirect_to`, and the build writes the 301.

## 7. Internal Linking Structure

- Every article links up to its cluster hub and across to at least two related articles (`related:` in front matter; the build also fills "Keep Reading").
- Every article links down to at least one tool (`tools:`), and tools link back: each app tab shows "From the Blog" posts on the same topic.
- The build logs any published article with no inbound links from other articles. Today all 10 cornerstones link to each other.
- Anchor text uses the reader's words ("what a mount costs"), never "click here".

## 8. Research Gaps to Close

1. Search Console data for foreverstacks.com (the owner can export Performance and Pages).
2. Trustworthy Forever raid logs, before any lettered DPS ranking.
3. A verified Forever talent and racial source.
4. Undermine Satchel contents and the In Demand weeklies (wiki only).
5. Whether the cross-faction 15% cut is still current (single source).
6. Skyborne access rules (pre-purchase pack or not).
7. The December 16 to 18 hotfixes (not retrieved yet).

## 9. 90-Day Roadmap (Dec 18, 2026 to Mar 18, 2027)

| Weeks | Work |
| --- | --- |
| 1 to 2 | Batch 1 live; submit sitemap index; watch indexing; fix anything Search Console flags. Update the hotfixes article after every hotfix. |
| 3 to 6 | Batch 2 (the next 20), about 4 a week, each fact-checked; refresh prices-based articles monthly. |
| 5 to 7 | Hardcore set before February 4: Hardcore guide, Self-Found guide, best Hardcore class (qualitative). |
| 7 to 10 | First Search Console review: re-score ideas with real impressions, merge or retitle weak posts, start Batch 3 from the next 50. |
| 10 to 13 | Batch 3 continues at the pace quality allows; quarterly review of every evergreen article. |

## 10. Workflow for Each Article

Research (facts file and sources) -> outline -> draft as `status: draft` -> fact-check every claim against its source -> `status: review` -> edit for voice and house rules -> `status: published` with `reviewed:` date -> update on the cadence in `opportunities.json`. The article's `methodology` and `sources` fields are its editorial record.
