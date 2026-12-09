#!/usr/bin/env python3
"""Temporary: matches Blizzard house ids to realm types by comparing lowest prices with a reference snapshot."""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import forever_prices as fp
tok = fp.token()
ref = json.load(open(os.path.join(fp.HERE, 'ref-tmp.json')))
for h in (110, 111, 113, 114, 116, 117, 119, 120, 121, 123, 124, 125):
    low = {}
    for p in ('', '/commodities'):
        d, _ = fp.get(tok, 'us', f'/data/wow/ruleset/2/auctions/{h}{p}')
        for x in (d or {}).get('auctions', []):
            q = x.get('quantity', 1) or 1
            u = x.get('unit_price') or (x['buyout'] / q if x.get('buyout') else None)
            if u: k = str(x['item']['id']); low[k] = min(low.get(k, 9e15), round(u))
    print(h, {key: sum(1 for i, L in r.items() if low.get(i) == L) for key, r in ref.items()}, flush=True)
