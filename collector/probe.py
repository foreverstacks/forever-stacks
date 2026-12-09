#!/usr/bin/env python3
"""Prints what Blizzard's WoW Forever auction API offers (rulesets, auction houses, sizes). Never prints the key or token."""
import json, os, sys, gzip, urllib.request, urllib.parse
sys.argv += ['--out', '/tmp/x']
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import forever_prices as fp
tok = fp.token()
def raw(region, path, ns='dynamic'):
    url = f'https://{region}.api.blizzard.com{path}?' + urllib.parse.urlencode({'namespace': f'{ns}-forever-{region}', 'locale': 'en_US'})
    req = urllib.request.Request(url, headers={'Authorization': 'Bearer ' + tok, 'User-Agent': fp.UA, 'Accept-Encoding': 'gzip'})
    try:
        r = urllib.request.urlopen(req, timeout=120); b = r.read()
        if r.headers.get('Content-Encoding') == 'gzip': b = gzip.decompress(b)
        return r.status, dict(r.headers), b
    except urllib.error.HTTPError as e:
        return e.code, dict(e.headers), e.read()[:300]
for region in ('us', 'eu'):
    for p in ('/data/wow/ruleset/index', '/data/wow/connected-realm/index'):
        s, h, b = raw(region, p); print(region, p, s, b[:600].decode('utf8', 'replace'))
    for rs in range(0, 7):
        s, h, b = raw(region, f'/data/wow/ruleset/{rs}/auctions/')
        print(region, 'ruleset', rs, s, b[:1500].decode('utf8', 'replace') if s == 200 else '')
    s, h, b = raw(region, f'/data/wow/ruleset/{fp.RULESET}/auctions/111')
    if s == 200:
        d = json.loads(b); a = d.get('auctions', [])
        print(region, '111 auctions', len(a), 'Last-Modified', h.get('Last-Modified'), 'keys', list(d.keys()), 'sample', json.dumps(a[:3])[:800])
    s, h, b = raw(region, f'/data/wow/ruleset/{fp.RULESET}/auctions/111/commodities')
    print(region, '111 commodities', s, (str(len(json.loads(b).get('auctions', []))) + ' ' + json.dumps(json.loads(b).get('auctions', [])[:2])[:500]) if s == 200 else b[:200])
s, h, b = raw('us', '/data/wow/item/2589', 'static'); print('item static', s, b[:200])
