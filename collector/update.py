#!/usr/bin/env python3
"""Forever Hoard refresh merger. New values merge over old ones per field; house prices merge per house.
usage: python3 -I update.py OLD_DATA OLD_HIST OUT_DATA OUT_HIST report1.txt [report2.txt ...]
Report lines:
  ITEM <id> | <name> | US <price> | US listed <n> in <h> houses | EU <price> | EU listed <n> | houses: <label>=<price>@<date>, ... | history: <date>=<price> (<label>); ...
  SELLERS <slug> | read <timestamp text>
  <Item> | <sold/day> | <sell-through %> | <avg sale> | <listed>
OLD_DATA / OLD_HIST may be missing ('-'). Prints a summary; exit code 2 if nothing new was parsed."""
import re, json, sys, os, datetime as dt

BASE = dt.datetime(2026, 11, 1, tzinfo=dt.timezone.utc)
NOW = dt.datetime.now(dt.timezone.utc)
def mins(t): return int((t - BASE).total_seconds() // 60)
NOWM = mins(NOW)

def money(s):
    s = (s or "").strip()
    if not s or s in ("—", "-", "n/a", "none"): return None
    g = 0.0; ok = False
    for v, u in re.findall(r'([\d,.]+)\s*([gsc])\b', s):
        v = float(v.replace(',', '')); ok = True
        g += v if u == 'g' else v / 100 if u == 's' else v / 10000
    return round(g, 4) if ok else None
def num(s):
    m = re.search(r'[\d,]+(?:\.\d+)?', s or "")
    return float(m.group().replace(',', '')) if m else None

RULE = {"normal": "normal", "pvp": "pvp", "rp": "rp", "rp-pvp": "rppvp", "rppvp": "rppvp"}
def mk_from_label(lab):  # "US · RP-PvP (Horde)"
    m = re.match(r'\s*(US|EU)\s*·\s*([A-Za-z-]+)\s*\((\w+)\)', lab)
    if not m: return None
    r = RULE.get(m.group(2).lower());
    return r and f"{r}-{m.group(3).lower()}-{m.group(1).lower()}"
def mk_from_slug(slug):  # us-rp-pvp-alliance
    p = slug.strip().lower().split('-')
    if len(p) < 3: return None
    reg, fac = p[0], p[-1]; r = RULE.get('-'.join(p[1:-1]))
    return r and f"{r}-{fac}-{reg}"
def day_m(d):
    try: return mins(dt.datetime.fromisoformat(d.strip()).replace(tzinfo=dt.timezone.utc) + dt.timedelta(hours=12))
    except Exception: return None

def load(p, d):
    try: return json.load(open(p)) if p != '-' and os.path.exists(p) else d
    except Exception: return d

old_data, old_hist, out_data, out_hist = sys.argv[1:5]
data = load(old_data, {"items": {}, "sellers": {}})
hist = load(old_hist, {"base": "2026-11-01T00:00:00Z", "items": {}, "sold": {}})
n_items = n_sell = 0
old_sellers = json.loads(json.dumps(data.get('sellers', {})))

def add(series, t, v, dedupe_same_t=True):
    if v is None or t is None: return
    if series and series[-1][0] == t:
        series[-1] = [t] + (v if isinstance(v, list) else [v]); return
    series.append([t] + (v if isinstance(v, list) else [v]))

for f in sys.argv[5:]:
    sec = None
    for line in open(f, encoding='utf-8', errors='replace'):
        line = line.strip()
        if not line: continue
        if line.startswith('ITEM '):
            sec = None
            cols = [c.strip() for c in line[5:].split('|')]
            try: iid = str(int(cols[0]))
            except Exception: continue
            rec = {"n": cols[1] if len(cols) > 1 else ""}
            for c in cols[2:]:
                lc = c.lower()
                if lc.startswith('us listed'):
                    rec['usList'] = num(c); m = re.search(r'in\s+(\d+)\s+house', c); rec['usHouses'] = int(m.group(1)) if m else None
                elif lc.startswith('eu listed'): rec['euList'] = num(c)
                elif lc.startswith('us '): rec['us'] = money(c[3:])
                elif lc.startswith('eu '): rec['eu'] = money(c[3:])
                elif lc.startswith('vendor'): rec['vendor'] = money(c)
                elif lc.startswith('houses:'):
                    hs = {}
                    for part in c[7:].split(','):
                        m = re.match(r'(.+?)=(.+?)@\s*([\d-]+)', part.strip())
                        if m:
                            k = mk_from_label(m.group(1))
                            if k: hs[k] = {"p": money(m.group(2)), "d": m.group(3)}
                    rec['houses'] = hs
                elif lc.startswith('history:'):
                    rec['_h'] = []
                    for part in c[8:].split(';'):
                        m = re.match(r'\s*([\d-]{10})\s*=\s*(.+?)\s*\((.+)\)\s*$', part)
                        if m: rec['_h'].append((m.group(1), money(m.group(2)), mk_from_label(m.group(3))))
            if rec.get('us') is None and rec.get('eu') is None and not rec.get('houses'): continue
            hrec = hist['items'].setdefault(iid, {"us": [], "eu": [], "h": {}})
            add(hrec['us'], NOWM, rec.get('us')); add(hrec['eu'], NOWM, rec.get('eu'))
            for k, v in (rec.get('houses') or {}).items():
                add(hrec['h'].setdefault(k, []), day_m(v['d']), v['p'])
            for d, p, k in rec.pop('_h', []):
                if k and p is not None:
                    s = hrec['h'].setdefault(k, []); t = day_m(d)
                    if t is not None and not any(x[0] == t for x in s): s.append([t, p]); s.sort()
            rec['t'] = NOW.strftime('%Y-%m-%dT%H:%MZ')
            prev = data['items'].get(iid) or {}
            hs = dict(prev.get('houses') or {}); hs.update(rec.get('houses') or {})
            merged = dict(prev); merged.update({k: v for k, v in rec.items() if v is not None and k != 'houses'})
            merged['houses'] = hs
            data['items'][iid] = merged; n_items += 1
        elif line.startswith('SELLERS '):
            cols = [c.strip() for c in line[8:].split('|')]
            k = mk_from_slug(cols[0]); sec = k
            if k: data['sellers'][k] = {"read": cols[1][5:].strip() if len(cols) > 1 and cols[1].lower().startswith('read') else (cols[1] if len(cols) > 1 else ""), "rows": [], "t": NOW.strftime('%Y-%m-%dT%H:%MZ')}
        elif sec and '|' in line:
            cols = [c.strip() for c in line.split('|')]
            if len(cols) >= 5 and num(cols[1]) is not None:
                row = {"n": cols[0], "sold": num(cols[1]), "st": num(cols[2]), "avg": money(cols[3]), "listed": num(cols[4])}
                data['sellers'][sec]['rows'].append(row); n_sell += 1
                add(hist['sold'].setdefault(sec, {}).setdefault(row['n'], []), NOWM, [row['sold'], row['st'], row['avg']])
        elif line.startswith('END'): sec = None

# a house whose page failed keeps its previous rows
for k, v in list(data['sellers'].items()):
    if not v['rows']:
        if k in old_sellers: data['sellers'][k] = old_sellers[k]
        else: del data['sellers'][k]

# keep hourly points for 7 days, then one per day, for 120 days
def thin(s):
    keep, seen = [], set()
    for p in sorted(s, key=lambda x: x[0]):
        age = NOWM - p[0]
        if age > 120 * 1440: continue
        if age > 7 * 1440:
            d = p[0] // 1440
            if d in seen: keep[-1] = p; continue
            seen.add(d)
        keep.append(p)
    return keep
for r in hist['items'].values():
    r['us'] = thin(r['us']); r['eu'] = thin(r['eu'])
    for k in r['h']: r['h'][k] = thin(r['h'][k])
for m in hist['sold'].values():
    for k in list(m): m[k] = thin(m[k])
# drop seller-history series not seen for 14 days
for m in hist['sold'].values():
    for k in list(m):
        if not m[k] or NOWM - m[k][-1][0] > 14 * 1440: del m[k]

data['refreshed'] = NOW.strftime('%Y-%m-%dT%H:%M:%SZ')
json.dump(data, open(out_data, 'w'), separators=(',', ':'))
json.dump(hist, open(out_hist, 'w'), separators=(',', ':'))
print(f"items parsed {n_items}, seller rows {n_sell}, markets with sellers {len([s for s in data['sellers'].values() if s['rows']])}")
missing = [r for r in data['items'].values() if r.get('us') is None]
sys.exit(0 if (n_items or n_sell) else 2)
