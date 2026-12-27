# Rotations & Talents data

Everything the **Rotations & Talents** tab shows comes from this folder. The app never hard-codes a talent or spell.

| File | What it is |
|---|---|
| `talents.json` | WoW Forever talent trees and class spells (names, icons, ranks, per-rank text, costs, cooldowns, learn levels), client build in `build`. Written by `tools/fetch_talents.py` from Wowhead's Forever data and live tooltips. |
| `icons.json` + `../rotd/<class>.webp` | Game icon sheets (56 px, 12 per row), written by `tools/sprites.py`. |
| `classes.js` | One-line class blurbs. |
| `hubs.js` | Extra sections on the class pages: which spec to play, leveling levels, what Forever changed. Raid priorities there are read from the guides. |
| `guides/<class>-<spec>.js` | One file per spec: its activities (raiding, dungeons, tanking, leveling, aoe-farming...), builds and guide sections. |
| `live.js` | Written by `../mkrot.js`: the list of guides that exist (router titles, prerender list, BiS Gear links). Do not edit. |

`node app/mkrot.js` validates every guide and writes `app/rotd/` + `live.js`; `scripts/assemble.sh` runs it first, so a broken build stops the deploy.
`node app/mkrot.js --check` only checks.

The validator fails on: unknown talent or spell names, ranks above max, more than 51 points, tier point requirements, missing prerequisites,
a level order that does not end at the build or breaks a rule along the way, abilities used before the level they are learned (use `lv` on an item),
race-only spells, talents without a "why" note, duplicate builds, missing fields, broken links, sources that are not https or are YouTube/RMT sites.
It warns when a guide's `verified` date is older than 45 days or its `patch` differs from the talent data.

## Adding a guide
1. Copy a guide file (`priest-holy.js` for healers, `warrior-fury.js` for DPS, `hunter-beast-mastery.js` for leveling, `paladin-protection.js` for farming).
2. Fill talents from a dated Forever source and check every number against the live tooltip in `talents.json`. Leave out anything you cannot confirm.
3. Set `verified` (YYYY-MM-DD) and `patch`, list sources (shown only in the collapsed Sources card).
4. `node app/mkrot.js` until it says OK, then check the page in the real build (`sh scripts/assemble.sh /tmp/pub`).

## Refreshing game data after a patch
`python3 -I app/rot/tools/fetch_talents.py /tmp/rotcache` then `python3 -I app/rot/tools/sprites.py`, then `node app/mkrot.js`: the validator lists every guide the patch broke.
