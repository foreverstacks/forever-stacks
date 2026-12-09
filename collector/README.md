# Price collector

`.github/workflows/prices.yml` runs `forever_prices.py` every hour (at :28, after Blizzard posts new snapshots) and commits
the new price files straight to the `live` branch, which Hostinger deploys. No site rebuild is needed.

- Source: Blizzard's WoW Forever auction house API (`/data/wow/ruleset/2/auctions/{house}` and `/commodities`,
  namespace `dynamic-forever-us|eu`). Key: repository secrets `BLIZZARD_CLIENT_ID` / `BLIZZARD_CLIENT_SECRET`. Never commit it.
- Houses (checked Dec 9 2026): PvP 110/113/116, Normal 111/114/117, RP 119/120/121, RP-PvP 123/124/125 (Alliance/Horde/Blackwater). Hardcore 112/115/118 is empty.
- Writes: `data.json`, `history.json`, `meta.json`, `flips.json`, `fp.json`, `fl/<house>.json`, `pa/<house>.json`, `status.json`.
- Which items get prices is read from the app itself (cons.js CID, track.js, ench.js EMAT, proj.js loot, pa-data.json), plus `ids.json`.
  `fl/<house>.json` "c" holds every one of them, so consumables, enchants, tracked items, farm projections and the Profit Assistant all use the hourly prices.
- Market price = average of the cheapest 15% of listed units. Sales a day = auctions that vanish between hourly snapshots
  (less 15% for cancels; SHORT counts as expired, MEDIUM half). Until 24 h of own counts exist, the last published figures are blended in.
- The last snapshot of every house and the 7-day sales counts live in the Actions cache (`collector/state`), not git.
  If the cache is lost, sales counting simply restarts.
- `ids.json`: consumable (`cid`), green gear (`gid`), projection (`fp`) and tracked (`track`) item ids. Update when the app's lists change.
- `names-seed.json`: item names; missing ones are looked up in Blizzard's item API and cached in the state.
- Exit codes: 0 new files, 3 no new Blizzard snapshot yet, 1 error (old files kept).
- `deploy.yml` copies the live branch's newer price files into `data/` before building, so code deploys never roll prices back.
