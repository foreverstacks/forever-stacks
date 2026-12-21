"""Offline: pull WoW Forever talent trees + talent/ability tooltips from Wowhead's Forever data.

Writes ../talents.json (all 9 classes, 27 trees) and ../abilities.json (every trainable class spell:
name, icon, first/last level, ranks, tooltip of the highest rank). Run again after a Forever patch:
  python3 -I fetch_talents.py <cache dir>
Sources (Forever client data, as Wowhead datamines it):
  https://nether.wowhead.com/forever/data/talents-classic  (talent grid, ranks, prerequisites, per-rank text)
  https://nether.wowhead.com/forever/tooltip/spell/<id>    (live tooltip text, costs, cooldowns)
"""
import json, re, sys, os, html, subprocess, urllib.request, concurrent.futures as cf
CACHE = sys.argv[1] if len(sys.argv) > 1 else "/tmp/rotcache"
os.makedirs(CACHE + "/tt", exist_ok=True)
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
UA = {"User-Agent": "Mozilla/5.0"}
def get(url, path):
    if not os.path.exists(path) or os.path.getsize(path) < 20:
        with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r: open(path, "wb").write(r.read())
    return open(path, encoding="utf-8").read()
raw = get("https://nether.wowhead.com/forever/data/talents-classic?dv=34", CACHE + "/talents.js")
dec = json.JSONDecoder(); m = re.search(r'WH\.setPageData\("[^"]+",', raw)
D, _ = dec.raw_decode(raw, m.end())
CLS = {"warrior": (1, ["161", "164", "163"], ["Arms", "Fury", "Protection"]),
       "paladin": (2, ["382", "383", "381"], ["Holy", "Protection", "Retribution"]),
       "hunter": (3, ["361", "363", "362"], ["Beast Mastery", "Marksmanship", "Survival"]),
       "rogue": (4, ["182", "181", "183"], ["Assassination", "Combat", "Subtlety"]),
       "priest": (5, ["201", "202", "203"], ["Discipline", "Holy", "Shadow"]),
       "shaman": (7, ["261", "263", "262"], ["Elemental", "Enhancement", "Restoration"]),
       "mage": (8, ["81", "41", "61"], ["Arcane", "Fire", "Frost"]),
       "warlock": (9, ["302", "303", "301"], ["Affliction", "Demonology", "Destruction"]),
       "druid": (11, ["283", "281", "282"], ["Balance", "Feral Combat", "Restoration"])}
def tt(sid):
    try: return json.loads(get(f"https://nether.wowhead.com/forever/tooltip/spell/{sid}", f"{CACHE}/tt/{sid}.json"))
    except Exception as e: print("tooltip fail", sid, e); return {}
def lines(tip):
    s = re.sub(r"<!--.*?-->", "", tip or ""); s = re.sub(r"<br\s*/?>", "\n", s); s = re.sub(r"</(div|tr|table|td|th)>", "\n", s)
    s = re.sub(r"<[^>]+>", "", s); s = html.unescape(s)
    return [re.sub(r"\s+", " ", l).strip() for l in s.split("\n") if l.strip()]
def clean(d):
    d = re.sub(r"<!--.*?-->", "", d or ""); d = re.sub(r"<br\s*/?>", "\n", d); d = re.sub(r"<[^>]+>", "", d)
    return re.sub(r"[ \t]+", " ", html.unescape(d)).strip()
HDR = re.compile(r"^(Requires (?:Melee Weapon|Ranged Weapon|Shield|[A-Z][a-z]+ Stance.*|.* Form)$|\d+ (sec|min|hr) cooldown$|\d[\d,]* (Mana|Rage|Energy|Focus)|\d+% of base (mana|health)|\d+ - \d+ yd range|\d+ yd range|Melee Range|Instant|Channeled|[\d.]+ sec cast|[\d.]+ (sec|min) cooldown|Next Melee|Unlimited range)")
def split_tip(tip):
    tip = re.sub(r"<!--.*?-->", "", tip or "")
    parts = re.split(r"</table>\s*<table>", tip)
    head = re.sub(r"<[^>]+>", "\n", parts[0]); head = [re.sub(r"\s+", " ", html.unescape(x)).strip() for x in head.split("\n")]
    head = [x for x in head if x]
    desc = parts[1] if len(parts) > 1 else ""
    desc = re.sub(r"<br\s*/?>", "\n", desc); desc = re.sub(r"<[^>]+>", "", desc); desc = html.unescape(desc)
    desc = desc.replace("\xa0", " ")
    desc = "\n".join(re.sub(r"[ \t]+", " ", l).strip() for l in desc.split("\n") if l.strip())
    R = re.compile(r"^\s*(Requires (?:Melee Weapon|Ranged Weapon|Shield|[A-Z][a-z]+ Stance(?:, [A-Z][a-z]+ Stance)*|[A-Z][A-Za-z ]*? Form))")
    while True:
        m = R.match(desc)
        if not m: break
        head.append(m.group(1)); desc = desc[m.end():].lstrip()
    return head, desc
COEF = {"Healing": "healing power", "Spell Power": "spell power", "Ranged Attack Power": "ranged attack power", "Attack Power": "attack power", "Spell Damage": "spell damage"}
def formula(d):
    def rep(m):
        t = m.group(1); base = re.search(r"(\d+(?:\.\d+)?)", t)
        cs = re.findall(r"(Healing|Spell Power|Ranged Attack Power|Attack Power|Spell Damage) \* \(?([\d.]+)", t)
        out = base.group(1) if base else ""
        for k, v in cs: out += f" (plus {round(float(v)*100,1):g}% of your {COEF[k]})"
        return out.strip()
    return re.sub(r"\[([^\[\]]*(?:Healing|Power|Damage)[^\[\]]*)\]", rep, d)
def header(L):
    out = []
    for l in L:
        for part in re.split(r"(?<=[a-z0-9])(?=(?:Instant|Requires|\d+ (?:sec|min) cooldown|[\d.]+ sec cast))", l):
            part = part.strip()
            if HDR.match(part) and part not in out: out.append(part)
    return out
def body(L):
    # the description is the last long line(s) after the "Requires ..." lines
    keep = []
    for l in L:
        l2 = re.sub(r"^.*Requires (?:Melee|Ranged) Weapon", "", l)
        l2 = re.sub(r"^(Requires [A-Z][a-z]+( Stance(, [A-Z][a-z]+ Stance)*)?)", "", l2).strip()
        if not l2 or l2 in ("Talent",) or re.match(r"^(Requires|Level \d+|Rank \d+)", l2) or HDR.match(l2) or l2.startswith("Reagents"): continue
        keep.append(l2)
    return keep
need = set()
for c, (cid, trees, names) in CLS.items():
    for t in trees:
        for x in D["talents"][t].values():
            if len(x["ranks"]) == 1 or any("[" in v or "<!--" in v for v in x["descriptions"].values()): need.add(x["ranks"][-1])
abil_ids = {c: [a for a in D["abilities"][str(cid)]] for c, (cid, _, _) in CLS.items()}
for c in abil_ids: need |= {a["id"] for a in abil_ids[c]}
with cf.ThreadPoolExecutor(8) as ex: TT = dict(zip(need, ex.map(tt, need)))
build = None
try:
    lc = get("https://nether.wowhead.com/forever/data/legacy-calculator?dv=4", CACHE + "/legacy.js")
    mb = re.search(r'"build":"([\d.]+)"', lc); build = mb.group(1) if mb else None
except Exception as e: print("build lookup failed", e)
out = {"source": "Wowhead WoW Forever talent calculator data + live Forever tooltips", "build": build, "fetched": __import__("datetime").date.today().isoformat(), "classes": {}}
for c, (cid, trees, names) in CLS.items():
    C = {"trees": []}
    for t, nm in zip(trees, names):
        L = sorted(D["talents"][t].values(), key=lambda x: (x["row"], x["col"]))
        idx = {x["id"]: i for i, x in enumerate(L)}
        tl = []
        for i, x in enumerate(L):
            n = len(x["ranks"]); d = [clean(x["descriptions"][str(r)]) for r in range(1, n + 1)]
            j = TT.get(x["ranks"][-1]) if x["ranks"][-1] in TT else None
            hd = []
            if j:
                hl, txt = split_tip(j.get("tooltip", "")); hd = [x for x in hl if HDR.match(x)]
                if txt and (n == 1 or any("[" in v for v in d)):
                    if n == 1: d = [txt]
                    else: d = [txt if "[" in v else v for v in d]
            d = [formula(v) for v in d]
            e = {"n": x["name"], "r": x["row"], "c": x["col"], "m": n, "i": x["icon"], "s": x["ranks"][0], "p": x["requiredPoints"], "d": d}
            if hd: e["h"] = hd
            if x["requires"]: e["q"] = [[idx[q["id"]], q["qty"]] for q in x["requires"]]
            tl.append(e)
        C["trees"].append({"id": int(t), "n": nm, "t": tl})
    out["classes"][c] = C
    A = {}
    for a in abil_ids[c]:
        j = TT.get(a["id"]) or {}; n = j.get("name")
        if not n: continue
        rec = A.setdefault(n, {"n": n, "i": j.get("icon"), "ranks": []})
        if a.get("race"): rec["race"] = a["race"]
        rec["ranks"].append([a["level"], a["id"]])
    for n, rec in A.items():
        rec["ranks"].sort(); top = rec["ranks"][-1][1]; hl, txt = split_tip(TT[top].get("tooltip", ""))
        rec["lvl"] = rec["ranks"][0][0]; rec["h"] = [x for x in hl if HDR.match(x)]; rec["d"] = formula(txt); rec["i"] = TT[top].get("icon") or rec["i"]
        if not rec["d"]:
            rest = [x for x in hl if not HDR.match(x) and not re.match(r"^(Requires|Level \d|Rank \d|Talent|Reagents|" + re.escape(n) + r"$)", x)]
            rec["d"] = formula(" ".join(rest))
    out["classes"][c]["abilities"] = A
json.dump(out, open(os.path.join(OUT, "talents.json"), "w"), separators=(",", ":"), ensure_ascii=False)
print("ok", sum(len(t["t"]) for C in out["classes"].values() for t in C["trees"]), "talents,", sum(len(C["abilities"]) for C in out["classes"].values()), "abilities")
