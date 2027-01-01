# The Forever Stacks blog: how articles are written, checked and published

Articles live here as Markdown files, one file per article: `content/blog/<slug>.md`.
`app/mkblog.js` turns them into pages at deploy (`/blog/`, `/blog/<slug>/`, `/blog/category/<slug>/`), so a new article
needs no code: add the file, open a pull request, and once it is merged the deploy publishes it.

## Why Markdown files in the repository

- The site is a static site built by `scripts/assemble.sh` and served by Hostinger. Markdown files fit that build with no
  database, no server code and no admin login to protect. Nothing can be published without a merged pull request.
- Every change has history, review and a diff, and a bad edit is one revert away.
- Pages are plain HTML, so search engines read the full article without running scripts.
- The format scales to hundreds of articles: the build validates every file and stops the deploy if one is broken.

## Statuses

| Status | Meaning | Built? |
| --- | --- | --- |
| `research` | Topic chosen, facts being gathered | No |
| `draft` | Being written | No |
| `review` | Written, waiting for fact-check and edit | No |
| `published` | Live. Must have a `published` date that has arrived | Yes |
| `archived` | Taken down. Add `redirect_to: /blog/other-article/` to send readers elsewhere (301) | No |

Only `published` articles are built, listed, searched or put in the sitemap. An unpublished article has no page at all, so
it can't be opened or indexed. To proofread drafts locally: `BLOG_DRAFTS=1 sh scripts/assemble.sh public` builds them
with a "Draft" banner and `noindex`. The deploy workflow never sets `BLOG_DRAFTS`.

A future `published` date schedules an article: it goes live with the first deploy on or after that day.

## Front matter

```yaml
---
id: 12                      # unique number, never reused
title: Best Ranged DPS Classes in WoW Forever      # the H1
slug: best-ranged-dps-classes                      # the address /blog/<slug>/ and the file name
seo_title: Best Ranged DPS in WoW Forever: Hunter vs Mage vs Warlock  # optional, under 70 characters
description: 70-170 characters for search results and share cards.
excerpt: One or two sentences for cards and the top of the article.
category: class-comparisons   # one slug from categories.json
type: comparison              # guide, comparison, ranking, explainer, checklist, news
tags: [hunter, mage, warlock]
classes: [hunter, mage, warlock, priest, druid, shaman]   # optional
roles: [ranged]               # optional: tank, healer, melee, ranged
game_version: "1.60.1 (hotfixes to Dec 15, 2026)"
published: 2026-12-18
updated: 2026-12-18           # change only for a meaningful update; it is the sitemap date
reviewed: 2026-12-18          # the day the facts were last checked against Forever
image: best-ranged-dps-classes-wow-forever   # in-game picture: card thumbnail, article header and share card
image_alt: A troll hunter, a human mage and an undead warlock at the gates of Stratholme
image_focus: 50                # optional: where the subject sits, 0 (left) to 100 (right), for tight crops
image_credit: World of Warcraft screenshot and character models © Blizzard Entertainment
status: published
hide_from_search: true        # optional: visitors can still open it, but it is noindex and not in the sitemap
featured: 2                   # optional: order on the blog's Featured row
evergreen: true               # optional: listed under "Start here"
related: [best-class-wow-forever, wow-forever-hotfixes]
tools:
  - /classes/hunter/ | Hunter Gold Guide | How hunters make gold, level 10 to 60
sources:
  - Title of the source | https://... | checked Dec 18, 2026
methodology: >
  How the article was put together, what was measured and what is an editorial judgment.
redirect_from: [old-slug]     # optional: old addresses that 301 here after a rename
canonical: https://...        # optional, rarely needed
---
```

## Writing syntax

Normal Markdown (`##`, `###`, lists, tables, links, **bold**), plus:

- `[[class:hunter]]` class chip, `[[class:mage|Frost Mage]]` with a label, `[[role:tank]]` role chip
- `[[item:Black Lotus]]` item chip with its in-game icon (when the icon is known), linking to the item's price page when it has one
- `[[price:Black Lotus]]` today's median price across the 16 faction auction houses, refreshed hourly in the browser
- `> [!TIP] Title` callouts: NOTE, TIP, WARNING, IMPORTANT, UNVERIFIED (use UNVERIFIED for anything Forever hasn't confirmed)
- `> [!ANSWER] Title` the gold quick-answer box at the top of an article (answer first, 3-5 short bullets)
- `> [!PROS] Title` and `> [!CONS] Title` placed back to back render side by side as a pros and cons pair
- `[[price:Name]]` only works for the top 500 items the collector prices; anything else shows "price unavailable" and warns at build time, so link to [Prices](/prices/) instead
- `{{tier S | [[class:mage|Frost Mage]] | Why}}` tier list rows
- `{{tool /farm-spots/ | Farm Spots | What it does}}` link cards to site tools
- `Table: caption` on the line above a table names it (below the table it would print as plain text)
- Tables of 3 or more columns turn into cards on phones, so nothing scrolls sideways (`phone_tables: scroll` in the front matter turns that off). The first column is the card's title, so put the name there

Raw HTML is never rendered. Links must be site paths (`/classes/`) or `https://`.

## Editorial standards

1. **Forever only.** Every game fact is checked against Forever sources (Blizzard's Forever posts and hotfix threads, the
   community wiki's Forever pages, Forever-specific guides). Classic Era, Season of Discovery, Retail and private-server facts
   do not carry over. If it can't be confirmed, say so with an `UNVERIFIED` callout or leave it out.
2. **Answer first.** The opening paragraph answers the question. Background comes after.
3. **Information gain.** Before writing, note what the reader gets that current search results don't give them: live prices,
   a fuller comparison, Forever-specific changes, a clear method. No article exists just because a keyword does.
4. **No invented numbers.** No made-up DPS, gold an hour, search volumes, community consensus or "we tested" claims. Gold
   figures say whether they are vendor gold, auction prices (use `[[price:]]`) or a timed session with its date and conditions.
   Rankings without combat logs are labeled as editorial analysis and explain their criteria.
5. **Voice.** Written like an experienced Forever player who respects the reader's time: direct, specific, plain words.
   No "in the ever-evolving world", "whether you're a seasoned veteran", "embark", "unlock your potential", "ultimate guide".
   Full sentences, no filler, no hype.
6. **House rules.** Never name or link gold, boost or account sellers, even as a source. Never name YouTube creators or
   streamers. Nothing may read like the site sells gold. Headings are Title Case (the build applies it).
7. **Sources.** At least one source per article, every one listed with the date it was checked. Prefer Blizzard, then the
   community wiki, then established guide and news sites.

## Workflow

Research → Outline → Draft → Fact-check → Editorial review → SEO review → Technical check → Publish → Monitor → Update.

- **Fact-check:** every class, ability, item, price and date against a Forever source; check source dates against the latest hotfix.
- **SEO review:** one search intent per article (check `content/editorial/opportunities.json` for overlap first), title and
  description written for people, descriptive links to related articles and tools.
- **Technical check:** the build passes (it stops on bad front matter, unknown links, classes or categories), the page looks
  right on a phone, every link works.
- **Updating:** fix facts in place, keep the URL, change `updated` and `reviewed`, and mention the change in the article when
  it matters to readers. Don't change `updated` for typo fixes.

Review cadence by type: class rankings and comparisons after every class hotfix; gold and profession articles every two
weeks (prices are live, but the advice around them ages); gear and raid articles after loot or raid changes; beginner and
mechanics articles monthly or after system changes. `content/editorial/` holds the research, the article database and the
review list.

## Article pictures

Every article should have an in-game picture. Make one 16:9 picture (at least 1920 px wide, so it stays sharp on big monitors) that shows what the
article is about: a scene from the right zone or city, with characters in real gear from the 3D model viewer.
Then run `python3 scripts/blogimg.py <picture> <slug> [focus_y] [focus_x]`, which writes
`app/site/assets/blog-img/<slug>-1920.webp`, `-1200.webp` and `-640.webp`, and set `image`, `image_alt`, `image_focus` and
`image_credit` in the front matter. The build fails if the files are missing. Use only real game screenshots and
models; never a made-up scene that misrepresents the game.

How the 30 December 18 pictures were made (container scripts, may be gone): a local page loads Wowhead's classicplus
model viewer from wow.zamimg.com through Playwright, renders each character (race model + Tier 0 set + a real weapon)
on a transparent background, and a compositor places them over a blurred warcraft.wiki.gg screenshot at one shared
scale, with gold-framed item icons. The finished 1920x1080 JPGs are kept in the project files under blog/pictures/.
Check every picture for clipped characters before publishing.
