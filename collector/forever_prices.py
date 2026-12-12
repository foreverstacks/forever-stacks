#!/usr/bin/env python3
"""Forever Stacks price collector.

Reads Blizzard's WoW Forever auction house API (the same hourly feed every Forever price site uses),
works out per-auction-house market prices and sales, and writes the files the Forever Stacks page loads:
  out/flips.json, out/fl/<house>.json, out/fp.json, out/data.json, out/history.json, out/status.json

Runs anywhere with Python 3.9+ and no extra packages (your own computer now, GitHub Actions later).
Blizzard key: env BLIZZARD_CLIENT_ID / BLIZZARD_CLIENT_SECRET, or a file blizzard-key.txt next to this
script holding the client id on line 1 and the secret on line 2. Never commit or share that file.

usage: python3 forever_prices.py [--out DIR] [--state DIR] [--force]
Exit codes: 0 new data written, 3 Blizzard has no new snapshot since last run, 1 error (old files kept).
"""
import gzip, hashlib, json, math, os, statistics as st, sys, time, urllib.parse, urllib.request, datetime as dt, base64

HERE = os.path.dirname(os.path.abspath(__file__))
ARGS = sys.argv[1:]
def arg(name, default):
    return ARGS[ARGS.index(name) + 1] if name in ARGS else default
OUT = arg('--out', os.path.join(HERE, 'out'))
STATE = arg('--state', os.path.join(HERE, 'state'))
FORCE = '--force' in ARGS
UA = 'ForeverStacksCollector/1.0'
NOW = dt.datetime.now(dt.timezone.utc)
NOWS = int(NOW.timestamp())

# House ids are the same in every ruleset; each economy is Alliance / Horde / Blackwater.
# Checked Dec 9 2026 against a ForeverDB snapshot (lowest prices match). Every ruleset id (1, 2, 3, 5, 15) serves the same houses.
# Hardcore 112/115/118 is empty and skipped.
HOUSES = {110: ('pvp', 'A'), 113: ('pvp', 'H'), 116: ('pvp', 'N'),
          111: ('normal', 'A'), 114: ('normal', 'H'), 117: ('normal', 'N'),
          119: ('rp', 'A'), 120: ('rp', 'H'), 121: ('rp', 'N'),
          123: ('rppvp', 'A'), 124: ('rppvp', 'H'), 125: ('rppvp', 'N')}
REGIONS = ('us', 'eu')
RULESET = 2
HK = {'normal': 'normal', 'pvp': 'pvp', 'rp': 'rp', 'rppvp': 'rppvp'}
FK = {'A': 'alliance', 'H': 'horde', 'N': 'blackwater'}
LBL_RULE = {'normal': 'Normal', 'pvp': 'PvP', 'rp': 'RP', 'rppvp': 'RP-PvP'}
LBL_FAC = {'A': 'Alliance', 'H': 'Horde', 'N': 'Blackwater'}
IDS = json.load(open(os.path.join(HERE, 'ids.json')))
APP = os.path.join(HERE, '..', 'app')

def app_ids():
    """Every item the app shows a price for, read from the app's own source so new items get prices without editing ids.json:
    consumables (cons.js CID), tracked items (track.js), enchanting mats (ench.js EMAT), farm loot (proj.js), every
    Profit Assistant reagent and craft (pa-data.json) and every Profession Leveling / Enchants material (liveids.js).
    ids.json stays as a floor."""
    import re
    def src(f):
        try: return open(os.path.join(APP, f), encoding='utf-8').read()
        except Exception: return ''
    def block(t, start):
        i = t.find(start); return t[i:].split('};')[0] if i >= 0 else ''
    cons, trk, ench, proj = src('cons.js'), src('track.js'), src('ench.js'), src('proj.js')
    cid = {int(x) for x in re.findall(r'":\s*(\d{3,6})', block(cons, 'const CID='))}
    track = {int(x) for x in re.findall(r'\{id:(\d+)', trk)}
    emat = {int(x) for x in re.findall(r'(\d{4,6}):"', block(ench, 'const EMAT='))}
    farm = {int(x) for x in re.findall(r'"(\d+)":"', block(proj, 'const PJN='))} | {int(x) for x in re.findall(r'\[(\d+),[\d.]+,\d+\]', proj)}
    try: pa = {int(x) for x in json.load(open(os.path.join(APP, 'pa-data.json')))['items']}
    except Exception: pa = set()
    # liveids.js (built by app/mklive.js): every Profession Leveling material and every enchant reagent, armor kit and scope
    lv = src('liveids.js'); lv = lv.split('const LIVEIDS=[', 1)[1].split(']')[0] if 'const LIVEIDS=[' in lv else ''
    live = {int(x) for x in re.findall(r'\d+', lv)}
    return {'cid': set(IDS['cid']) | cid | emat, 'track': set(IDS['track']) | track, 'fp': set(IDS['fp']) | farm,
            'pa': pa | live, 'gid': set(IDS['gid'])}

def log(*a): print(*a, flush=True)

# ---------- Blizzard API ----------
def key():
    i, s = os.environ.get('BLIZZARD_CLIENT_ID'), os.environ.get('BLIZZARD_CLIENT_SECRET')
    if not (i and s):
        p = os.path.join(HERE, 'blizzard-key.txt')
        if os.path.exists(p):
            lines = [x.strip() for x in open(p) if x.strip()]
            if len(lines) >= 2: i, s = lines[0], lines[1]
    if not (i and s): sys.exit('No Blizzard key: set BLIZZARD_CLIENT_ID/SECRET or create blizzard-key.txt')
    return i, s

def token():
    i, s = key()
    req = urllib.request.Request('https://oauth.battle.net/token', data=b'grant_type=client_credentials',
        headers={'Authorization': 'Basic ' + base64.b64encode(f'{i}:{s}'.encode()).decode(),
                 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': UA})
    return json.load(urllib.request.urlopen(req, timeout=30))['access_token']

def get(tok, region, path, ns='dynamic', tries=3):
    url = f'https://{region}.api.blizzard.com{path}?' + urllib.parse.urlencode({'namespace': f'{ns}-forever-{region}', 'locale': 'en_US'})
    for n in range(tries):
        try:
            req = urllib.request.Request(url, headers={'Authorization': 'Bearer ' + tok, 'User-Agent': UA, 'Accept-Encoding': 'gzip'})
            r = urllib.request.urlopen(req, timeout=120)
            b = r.read()
            if r.headers.get('Content-Encoding') == 'gzip': b = gzip.decompress(b)
            return json.loads(b), r.headers.get('Last-Modified', '')
        except urllib.error.HTTPError as e:
            if e.code == 404: return None, ''
            if n == tries - 1: raise
        except Exception:
            if n == tries - 1: raise
        time.sleep(3 * (n + 1))

# ---------- state ----------
def jload(p, d):
    try:
        if p.endswith('.gz'): return json.load(gzip.open(p, 'rt'))
        return json.load(open(p))
    except Exception: return d
def jsave(p, o, gz=False):
    os.makedirs(os.path.dirname(p), exist_ok=True)
    tmp = p + '.tmp'
    if gz:
        with gzip.open(tmp, 'wt') as f: json.dump(o, f, separators=(',', ':'))
    else:
        json.dump(o, open(tmp, 'w'), separators=(',', ':'))
    os.replace(tmp, p)

# ---------- collect ----------
def fetch_house(tok, region, hid):
    """One auction house -> {auction id: [item id, quantity, unit price copper, time left]} (buyout auctions only)."""
    a, _ = get(tok, region, f'/data/wow/ruleset/{RULESET}/auctions/{hid}')
    c, _ = get(tok, region, f'/data/wow/ruleset/{RULESET}/auctions/{hid}/commodities')
    rows = {}
    for x in (a or {}).get('auctions', []):
        q = x.get('quantity', 1) or 1
        unit = x.get('unit_price') or (x['buyout'] / q if x.get('buyout') else None)
        if not unit: continue  # bid-only
        rows[str(x['id'])] = [x['item']['id'], q, round(unit), TL.get(x.get('time_left'), 3)]
    for x in (c or {}).get('auctions', []):
        if not x.get('unit_price'): continue
        rows['c' + str(x['id'])] = [x['item']['id'], x.get('quantity', 1), x['unit_price'], TL.get(x.get('time_left'), 3)]
    return rows

TL = {'SHORT': 0, 'MEDIUM': 1, 'LONG': 2, 'VERY_LONG': 3}

def fingerprint(rows):
    # Blizzard sends no Last-Modified header for Forever, so a new snapshot is spotted by its auction ids and quantities.
    h = hashlib.sha1()
    for k in sorted(rows): h.update(f'{k}:{rows[k][1]};'.encode())
    return h.hexdigest()[:16]

def market(rows):
    """item -> [M market (avg of cheapest 15% of units), L lowest, U units]"""
    by = {}
    for iid, q, unit, _ in rows.values(): by.setdefault(iid, []).append((unit, q))
    out = {}
    for iid, xs in by.items():
        xs.sort(); U = sum(q for _, q in xs); need = max(1, math.ceil(U * 0.15)); tot = n = 0
        for unit, q in xs:
            take = min(q, need - n); tot += unit * take; n += take
            if n >= need: break
        out[iid] = [round(tot / n), xs[0][0], U]
    return out

def sales(prev, cur):
    """Compare two hourly snapshots of one house. An auction that vanished is a sale (less 15% for cancels),
    unless it could have run out: SHORT (under 30 min left) counts as expired, MEDIUM (30 min to 2 h) half and half.
    A commodity stack that got smaller had part of it bought."""
    sold, exp = {}, {}
    def add_sold(iid, q, unit):
        s = sold.setdefault(iid, [0, 0]); s[0] += q; s[1] += q * unit
    for aid, (iid, q, unit, tl) in prev.items():
        now = cur.get(aid)
        if now is not None:
            if now[1] < q: add_sold(iid, q - now[1], unit)
            continue
        if tl == 0: exp[iid] = exp.get(iid, 0) + q
        elif tl == 1: add_sold(iid, q * .5 * .85, unit); exp[iid] = exp.get(iid, 0) + q * .5
        else: add_sold(iid, q * .85, unit)
    return sold, exp

# ---------- main ----------
def main():
    os.makedirs(STATE, exist_ok=True); os.makedirs(os.path.join(STATE, 'snap'), exist_ok=True)
    if not os.path.exists(os.path.join(OUT, 'flips.json')) and os.path.isdir(os.path.join(HERE, 'seed')):
        import shutil; shutil.copytree(os.path.join(HERE, 'seed'), OUT, dirs_exist_ok=True)  # carry over the site's price history
    os.makedirs(OUT, exist_ok=True)
    st_meta = jload(os.path.join(STATE, 'meta.json'), {})
    oldmods, ht = st_meta.get('mods', {}), st_meta.get('ht', {})
    cover = st_meta.get('cover', {})  # house -> [[start, end], ...] time spans the sales counts cover
    # sales buckets: house -> item -> [[hour, sold_units, sold_value, expired_units], ...] (7 days)
    sb = jload(os.path.join(STATE, 'sales.json.gz'), {})
    tok = token()
    mods, M = {}, {}
    total = new = 0
    for region in REGIONS:
        idx, _ = get(tok, region, f'/data/wow/ruleset/{RULESET}/auctions/')
        listed = {a['id'] for a in (idx or {}).get('auctions', [])}
        if listed and not set(HOUSES) <= listed:
            log('warning: house index differs from mapping:', sorted(listed))
        for hid, (rule, side) in HOUSES.items():
            hk = f'{region}|{rule}|{side}'
            sp = os.path.join(STATE, 'snap', hk.replace('|', '-') + '.json.gz')
            try:
                cur = fetch_house(tok, region, hid)
            except Exception as e:
                log(f'{hk}: fetch failed ({e!r}), keeping last snapshot'); cur = None
            old = jload(sp, {}) if (cur is None or oldmods.get(hk)) else {}
            if cur is not None and old and len(cur) < 0.3 * len(old):   # came back empty or broken
                log(f'{hk}: only {len(cur)} auctions (was {len(old)}), keeping last snapshot'); cur = None
            if cur is None:
                if not old: log(f'{hk}: no data at all'); continue
                mods[hk] = oldmods.get(hk, ''); M[hk] = market(old); total += len(old); continue
            fpr = fingerprint(cur); mods[hk] = fpr; total += len(cur)
            if fpr == oldmods.get(hk) and not FORCE:   # no new snapshot for this house yet
                M[hk] = market(cur); log(f'{hk}: {len(cur)} auctions (unchanged)'); continue
            new += 1
            gap = NOWS - ht.get(hk, 0)
            if old and 0 < gap <= 9000 and fpr != oldmods.get(hk):
                sold, exp = sales(old, cur)
                hb = sb.setdefault(hk, {}); hr = NOWS // 3600
                for iid in set(sold) | set(exp):
                    s_ = sold.get(iid, [0, 0])
                    hb.setdefault(str(iid), []).append([hr, round(s_[0], 1), round(s_[1]), round(exp.get(iid, 0), 1)])
                cover.setdefault(hk, []).append([ht[hk], NOWS])
            ht[hk] = NOWS
            M[hk] = market(cur)
            jsave(sp, cur, gz=True)
            log(f'{hk}: {len(cur)} auctions (new snapshot)')
            del cur, old
    if total < 1000:
        log('Blizzard returned almost nothing; keeping old files.'); return 1
    if not new and not FORCE:
        log('No new Blizzard snapshot since last run.'); return 3
    cut = NOWS - 7 * 86400
    for hk in sb:
        for iid in list(sb[hk]):
            sb[hk][iid] = [x for x in sb[hk][iid] if x[0] * 3600 >= cut]
            if not sb[hk][iid]: del sb[hk][iid]
    for hk in cover: cover[hk] = [c for c in cover[hk] if c[1] >= cut]

    # per house: item -> [M, L, S sold/day, U, sell-through %, avg sale copper]
    H = {}
    for hk, m in M.items():
        secs = sum(min(e, NOWS) - max(s, cut) for s, e in cover.get(hk, []))
        days = max(secs / 86400, 1 / 24)
        # Until a full day of our own sales counts exists, blend in the sales a day last published for this house.
        region, rule, side = hk.split('|')
        oldf = jload(os.path.join(OUT, 'fl', f'{HK[rule]}-{FK[side]}-{region}.json'), {})
        oldS = {r[0]: r[3] for r in oldf.get('rows', [])}
        for part in ('c', 'g'):
            for i, v in (oldf.get(part) or {}).items(): oldS.setdefault(int(i), v[2])
        w = min(1, secs / 86400)
        d = {}
        for iid, (Mk, L, U) in m.items():
            b = sb.get(hk, {}).get(str(iid), [])
            su = sum(x[1] for x in b); sv = sum(x[2] for x in b); ex = sum(x[3] for x in b)
            S = su / days if secs else 0
            if w < 1 and iid in oldS: S = w * S + (1 - w) * (oldS[iid] or 0)
            d[iid] = [Mk, L, round(S, 1), U, round(100 * su / (su + ex)) if su + ex else None, round(sv / su) if su else None]
        H[hk] = d
    hours = {hk: round(sum(min(e, NOWS) - max(s, cut) for s, e in cover.get(hk, [])) / 3600, 1) for hk in M}
    build(tok, H, hours)
    jsave(os.path.join(STATE, 'sales.json.gz'), sb, gz=True)
    jsave(os.path.join(STATE, 'meta.json'), {'mods': mods, 't': NOWS, 'ht': ht, 'cover': cover})
    return 0

# ---------- site files ----------
def names_for(tok, ids):
    p = os.path.join(STATE, 'names.json'); nm = jload(p, {})
    seed = jload(os.path.join(HERE, 'names-seed.json'), {})
    for k, v in seed.items(): nm.setdefault(k, v)
    miss = [i for i in ids if str(i) not in nm][:300]
    for i in miss:
        try:
            r, _ = get(tok, 'us', f'/data/wow/item/{i}', ns='static', tries=1)
            nm[str(i)] = (r or {}).get('name') or ''
        except Exception: nm[str(i)] = ''
    jsave(p, nm)
    return nm

def build(tok, H, hours):
    at = NOW.strftime('%Y-%m-%dT%H:%M:%SZ'); made = NOWS
    BASE = dt.date(2026, 11, 1); day = (NOW.date() - BASE).days
    A = app_ids(); CID, GID = A['cid'], A['gid']
    PRICED = A['cid'] | A['track'] | A['fp'] | A['pa']   # every item any tab shows a price for
    TOP, MIN_G, CAP = 150, 0.5, 2000
    houses = {}
    seen = set()
    for hk, d in H.items():
        region, rule, side = hk.split('|')
        key = f'{HK[rule]}-{FK[side]}-{region}'
        R = {k: v for k, v in H.items() if k.startswith(region + '|')}
        cut = .15 if side == 'N' else .05
        alt = R.get(f'{region}|{rule}|N') if side != 'N' else None
        rows = []
        for i, (M, L, S, U, ST, AV) in d.items():
            if M < 2000 or S < 3: continue
            oth = [R[x][i][0] for x in R if x != hk and i in R[x]]
            if len(oth) < 4: continue
            med = st.median(oth)
            cons = sum(1 for x in oth if 0.4 * med <= x <= 2.5 * med) / len(oth)
            if not (0.33 * med <= M <= 3 * med): continue
            Dd = U / max(S, 0.1); ref = math.sqrt(M * med)
            sc = math.log10(1 + M / 1e4 * S) * min(1, S / 15) / (1 + max(0, Dd - 1.5) / 2) * cons * (1 + max(0, min(.5, (ref - M) / ref))) * (1 + max(0, (M - L) / M))
            if M > 8e6: sc *= 0.7
            g = M / 1e4 * .98 * (1 - cut) * (.15 / 1.15) * S * .85 * .1
            rows.append((sc, i, M, L, S, U, med, g))
        rows.sort(reverse=True)
        keep = [x for j, x in enumerate(rows) if j < TOP or x[7] >= MIN_G][:CAP]
        out_rows = []
        for sc, i, M, L, S, U, med, g in keep:
            a = alt.get(i) if alt else None
            seen.add(i)
            out_rows.append([i, M, L, S, U, round(med), a[0] if a else None, a[2] if a else None])
        c = {str(i): [d[i][0], d[i][1], d[i][2], d[i][3]] for i in sorted(PRICED) if i in d}
        gg = {str(i): [d[i][0], d[i][1], d[i][2], d[i][3]] for i in GID if i in d}
        # r: for priced items with no listing on this house this hour, the middle market price across the region's other houses
        # (the app shows it labelled "region" instead of an old price)
        r = {}
        for i in sorted(PRICED):
            if i in d: continue
            v = [R[x][i][0] for x in R if x != hk and i in R[x]]
            if v: r[str(i)] = round(st.median(v))
        houses[key] = (out_rows, c, gg, r)

    nm = names_for(tok, sorted(seen))
    os.makedirs(os.path.join(OUT, 'fl'), exist_ok=True)
    idx = {'v': 2, 'made': made, 'at': {'us': at, 'eu': at}, 'day': day, 'houses': {}, 'src': 'blizzard', 'hours': hours}
    for key, (rows, c, gg, r) in houses.items():
        old = jload(os.path.join(OUT, 'fl', key + '.json'), {}).get('hist', {})
        Hh = {}; done = set()
        for iid, mv in [(str(r[0]), r[1]) for r in rows] + [(i, v[0]) for i, v in c.items() if int(i) in CID]:
            if iid in done: continue
            done.add(iid); pts = {}
            if iid in old:
                d0, vals = old[iid]
                for j, v in enumerate(vals):
                    if v: pts[d0 + j] = v
            pts[day] = mv
            ks = [x for x in pts if x > day - 10]; d0 = min(ks)
            Hh[iid] = [d0, [pts.get(x, 0) for x in range(d0, day + 1)]]
        f = {'key': key, 'made': made, 'day': day, 'rows': rows, 'c': c, 'r': r, 'g': gg, 'hist': Hh,
             'names': {str(r[0]): nm[str(r[0])] for r in rows if nm.get(str(r[0]))}}
        jsave(os.path.join(OUT, 'fl', key + '.json'), f)
        idx['houses'][key] = len(rows)
    jsave(os.path.join(OUT, 'flips.json'), idx)

    # fp.json: market price per item on every house, for projected gold an hour
    fp = {'at': {'us': at, 'eu': at}, 'made': made, 'h': {hk: {str(i): d[i][0] for i in sorted(A['fp']) if i in d} for hk, d in H.items()}}
    jsave(os.path.join(OUT, 'fp.json'), fp)

    # pa/<house>.json: Profit Assistant prices for every reagent and craft: p = [market, sold a day, listed] on the house,
    # r = middle market price across the region's houses (used where the house has none listed).
    os.makedirs(os.path.join(OUT, 'pa'), exist_ok=True)
    for region in REGIONS:
        R = {hk: d for hk, d in H.items() if hk.startswith(region + '|')}
        reg = {}
        for i in A['pa']:
            v = [d[i][0] for d in R.values() if i in d]
            if v: reg[str(i)] = round(st.median(v))
        for hk, d in R.items():
            _, rule, side = hk.split('|')
            jsave(os.path.join(OUT, 'pa', f'{HK[rule]}-{FK[side]}-{region}.json'),
                  {'at': at, 'made': made, 'own': 1, 'p': {str(i): [d[i][0], d[i][2], d[i][3]] for i in sorted(A['pa']) if i in d}, 'r': reg})

    # data.json / history.json: tracked items + biggest sellers, in update.py's report format
    rep = []
    tn = jload(os.path.join(HERE, 'names-seed.json'), {})
    for i in sorted(A['track']):
        parts = [f'ITEM {i} | {tn.get(str(i), nm.get(str(i), ""))}']
        for region in REGIONS:
            ps = [d[i] for hk, d in H.items() if hk.startswith(region + '|') and i in d]
            if ps:
                parts.append(f'{region.upper()} {coin(st.median(p[0] for p in ps))}')
                parts.append(f'{region.upper()} listed {sum(p[3] for p in ps)}' + (f' in {len(ps)} houses' if region == 'us' else ''))
        hs = []
        for hk, d in H.items():
            if i in d:
                region, rule, side = hk.split('|')
                hs.append(f'{region.upper()} · {LBL_RULE[rule]} ({LBL_FAC[side]})={coin(d[i][0])}@{NOW.date().isoformat()}')
        if hs: parts.append('houses: ' + ', '.join(hs))
        rep.append(' | '.join(parts))
    for hk, d in H.items():
        region, rule, side = hk.split('|')
        slug = f'{region}-{"rp-pvp" if rule == "rppvp" else rule}-{FK[side]}'
        top = sorted(((v[0] * v[2], i, v) for i, v in d.items() if v[2] >= 1 and v[5]), reverse=True)[:40]
        rep.append(f'SELLERS {slug} | read {NOW.strftime("%b %d %H:%M UTC")}')
        for _, i, v in top:
            n = nm.get(str(i)) or tn.get(str(i))
            if n: rep.append(f'{n.replace("|", "/")} | {v[2]} | {v[4] if v[4] is not None else 0}% | {coin(v[5])} | {v[3]}')
        rep.append('END')
    rp = os.path.join(STATE, 'report.txt'); open(rp, 'w').write('\n'.join(rep) + '\n')
    import subprocess
    r = subprocess.run([sys.executable, '-I', os.path.join(HERE, 'update.py'), os.path.join(OUT, 'data.json'), os.path.join(OUT, 'history.json'),
                        os.path.join(OUT, 'data.json'), os.path.join(OUT, 'history.json'), rp], capture_output=True, text=True)
    log(r.stdout.strip() or r.stderr.strip())
    jsave(os.path.join(OUT, 'status.json'), {'at': at, 'source': 'Blizzard auction house API', 'houses': len(H),
          'items': sum(len(d) for d in H.values()), 'sales_hours': hours})
    jsave(os.path.join(OUT, 'meta.json'), {'refreshed': at, 'items': len(IDS['track']), 'houses': len(H), 'source': 'blizzard'})
    log(f'Wrote {len(houses)} houses, {sum(idx["houses"].values())} flip rows, at {at}')

def coin(c):
    c = int(round(c)); g, s, cc = c // 10000, c // 100 % 100, c % 100
    return ' '.join(x for x in (f'{g}g' if g else '', f'{s}s' if s else '', f'{cc}c' if cc or not (g or s) else '') if x)

if __name__ == '__main__':
    try: sys.exit(main())
    except SystemExit: raise
    except Exception as e:
        log('Collector failed, old files kept:', repr(e)); sys.exit(1)
