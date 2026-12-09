#!/usr/bin/env python3
"""Checks how Blizzard's WoW Forever auction data is laid out. Never prints the key or token."""
import json, os, sys, gzip, hashlib, urllib.request, urllib.parse
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import forever_prices as fp
tok = fp.token()
def j(region, path):
    d, _ = fp.get(tok, region, path); return d
d = j('us', '/data/wow/ruleset/2/auctions/111')
print('top-level', {k: (v if not isinstance(v, list) else len(v)) for k, v in d.items()})
ids_a = {x['id'] for x in d['auctions']}
c = j('us', '/data/wow/ruleset/2/auctions/111/commodities')
print('commodities top-level', {k: (v if not isinstance(v, list) else len(v)) for k, v in c.items()})
ids_c = {x['id'] for x in c['auctions']}
print('overlap auctions/commodities', len(ids_a & ids_c))
print('auctions with quantity>1', sum(1 for x in d['auctions'] if x.get('quantity', 1) > 1), 'with bid only', sum(1 for x in d['auctions'] if not x.get('buyout')), 'with unit_price', sum(1 for x in d['auctions'] if 'unit_price' in x))
print('time_left counts', {t: sum(1 for x in d['auctions'] if x.get('time_left') == t) for t in ('SHORT', 'MEDIUM', 'LONG', 'VERY_LONG')})
def sig(region, rs, h):
    x = j(region, f'/data/wow/ruleset/{rs}/auctions/{h}')
    if not x: return None
    ids = sorted(a['id'] for a in x.get('auctions', []))
    return len(ids), hashlib.sha1(str(ids).encode()).hexdigest()[:8], (x.get('ruleset') or {}), x.get('name')
for rs in (1, 2, 3, 5, 15):
    print('ruleset', rs, 'house 111', sig('us', rs, 111))
for h in range(110, 126):
    print('ruleset 2 house', h, sig('us', 2, h))
for h in (110, 111, 113, 116, 119, 123):
    print('eu ruleset 2 house', h, sig('eu', 2, h))
