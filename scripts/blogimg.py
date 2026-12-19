#!/usr/bin/env python3
"""Make the two sizes of a blog article's in-game image.

  python3 scripts/blogimg.py <source image> <name> [focus_y 0-1] [focus_x 0-1]

Crops the source to 16:9 around the focus point (default: center) and writes
app/site/assets/blog-img/<name>-1920.webp, -1200.webp and -640.webp
(1920 keeps the article picture sharp on big monitors, so make the source at least 1920 px wide). Then set
"image: <name>", "image_alt: ..." and "image_credit: ..." in the article's front matter.
"""
import sys, os
from PIL import Image
src, name = sys.argv[1], sys.argv[2]
fy = float(sys.argv[3]) if len(sys.argv) > 3 else .5
fx = float(sys.argv[4]) if len(sys.argv) > 4 else .5
im = Image.open(src).convert("RGB")
w, h = im.size
cw, ch = (w, round(w * 9 / 16)) if w * 9 / 16 <= h else (round(h * 16 / 9), h)
x = min(max(round(fx * w - cw / 2), 0), w - cw)
y = min(max(round(fy * h - ch / 2), 0), h - ch)
im = im.crop((x, y, x + cw, y + ch))
out = os.path.join(os.path.dirname(__file__), "..", "app", "site", "assets", "blog-img")
os.makedirs(out, exist_ok=True)
for W in (1920, 1200, 640):
    if cw < W: print(f"warning: source is only {cw}px wide, upscaling to {W}")
    im.resize((W, round(W * 9 / 16)), Image.LANCZOS).save(os.path.join(out, f"{name}-{W}.webp"), quality=80, method=6)
print("wrote", name)
