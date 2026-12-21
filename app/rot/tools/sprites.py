"""Offline: one icon sheet per class (all talent + class ability icons, 56 px, 12 per row) from wow.zamimg.com.
   python3 -I sprites.py <cache dir>   ->  ../../rotd/<class>.webp and ../icons.json ({class: {icon: index}})"""
import json, os, sys, urllib.request, concurrent.futures as cf
from PIL import Image
CACHE = (sys.argv[1] if len(sys.argv) > 1 else "/tmp/rotcache") + "/icons"; os.makedirs(CACHE, exist_ok=True)
HERE = os.path.dirname(os.path.abspath(__file__)); ROT = os.path.join(HERE, ".."); OUTD = os.path.join(HERE, "..", "..", "rotd"); os.makedirs(OUTD, exist_ok=True)
D = json.load(open(os.path.join(ROT, "talents.json")))
EXTRA = json.load(open(os.path.join(ROT, "extra-icons.json"))) if os.path.exists(os.path.join(ROT, "extra-icons.json")) else {}
def get(ic):
    p = f"{CACHE}/{ic}.jpg"
    if not os.path.exists(p) or os.path.getsize(p) < 200:
        req = urllib.request.Request(f"https://wow.zamimg.com/images/wow/icons/large/{ic}.jpg", headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=30) as r: open(p, "wb").write(r.read())
    return p
IDX = {}; S = 56; COLS = 12
for c, C in D["classes"].items():
    icons = []
    for tr in C["trees"]:
        for t in tr["t"]:
            if t["i"] not in icons: icons.append(t["i"])
    for a in C["abilities"].values():
        if a.get("i") and a["i"] not in icons: icons.append(a["i"])
    for ic in EXTRA.get(c, []) + EXTRA.get("all", []):
        if ic not in icons: icons.append(ic)
    with cf.ThreadPoolExecutor(8) as ex: paths = list(ex.map(get, icons))
    rows = (len(icons) + COLS - 1) // COLS
    sheet = Image.new("RGB", (COLS * S, rows * S), (0, 0, 0))
    for i, p in enumerate(paths):
        im = Image.open(p).convert("RGB").resize((S, S), Image.LANCZOS)
        sheet.paste(im, ((i % COLS) * S, (i // COLS) * S))
    sheet.save(os.path.join(OUTD, f"{c}.webp"), "WEBP", quality=82, method=6)
    IDX[c] = {ic: i for i, ic in enumerate(icons)}
    print(c, len(icons), os.path.getsize(os.path.join(OUTD, f"{c}.webp")))
json.dump(IDX, open(os.path.join(ROT, "icons.json"), "w"), separators=(",", ":"))
