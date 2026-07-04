#!/usr/bin/env python3
"""Generate custom icon & splash assets for AquaRing Tracker.

No heavy assets, no external image packs. Just a clean ring + water drop
rendered with Pillow. Run: python3 tools/make_assets.py
Outputs are written to ../assets relative to this file.
"""
import os
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
ASSETS = os.path.normpath(os.path.join(HERE, "..", "assets"))
os.makedirs(ASSETS, exist_ok=True)

# Palette (deep teal brand)
TEAL_DARK = (15, 118, 110)     # #0F766E background
RING = (45, 212, 191)          # #2DD4BF
DROP = (224, 251, 250)         # #E6FBFA light drop
WHITE = (255, 255, 255)

SS = 4  # supersample factor


def rounded_bg(size, radius, color):
    img = Image.new("RGBA", (size * SS, size * SS), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle(
        [0, 0, size * SS - 1, size * SS - 1],
        radius=radius * SS,
        fill=color + (255,),
    )
    return img


def draw_ring(draw, cx, cy, radius, width, color, start=0, end=360):
    bbox = [cx - radius, cy - radius, cx + radius, cy + radius]
    draw.arc(bbox, start=start, end=end, fill=color, width=width)


def water_drop(size, color):
    """Return an RGBA image of a simple water drop centered."""
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    w = size
    cx = w / 2
    body_r = w * 0.30
    body_cy = w * 0.62
    d.ellipse(
        [cx - body_r, body_cy - body_r, cx + body_r, body_cy + body_r],
        fill=color + (255,),
    )
    apex = (cx, w * 0.12)
    left = (cx - body_r * 0.98, body_cy - body_r * 0.30)
    right = (cx + body_r * 0.98, body_cy - body_r * 0.30)
    d.polygon([apex, left, right], fill=color + (255,))
    return img


def build_icon(size=1024, with_bg=True, safe_scale=1.0):
    S = size * SS
    if with_bg:
        base = rounded_bg(size, radius=int(size * 0.22), color=TEAL_DARK)
    else:
        base = Image.new("RGBA", (S, S), (0, 0, 0, 0))

    d = ImageDraw.Draw(base)
    cx = cy = S / 2

    ring_radius = int(S * 0.30 * safe_scale)
    ring_width = int(S * 0.075 * safe_scale)

    draw_ring(d, cx, cy, ring_radius, ring_width, (10, 90, 84, 255))
    draw_ring(d, cx, cy, ring_radius, ring_width, RING + (255,), start=-90, end=-90 + 260)

    drop_size = int(ring_radius * 1.15)
    drop = water_drop(drop_size, DROP)
    base.alpha_composite(drop, (int(cx - drop_size / 2), int(cy - drop_size / 2)))

    return base.resize((size, size), Image.LANCZOS)


def load_font(size):
    candidates = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ]
    for path in candidates:
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size)
            except Exception:
                pass
    return ImageFont.load_default()


def build_splash(width=1242, height=2436):
    img = Image.new("RGBA", (width, height), TEAL_DARK + (255,))
    mark = build_icon(size=520, with_bg=False)
    mx = (width - mark.width) // 2
    my = (height // 2) - mark.height - 20
    img.alpha_composite(mark, (mx, my))

    d = ImageDraw.Draw(img)
    text = "AquaRing Tracker"
    font = load_font(int(width * 0.075))
    tb = d.textbbox((0, 0), text, font=font)
    tw = tb[2] - tb[0]
    tx = (width - tw) // 2
    ty = my + mark.height + 40
    d.text((tx, ty), text, font=font, fill=WHITE)
    return img.convert("RGB")


def main():
    icon = build_icon(1024, with_bg=True)
    icon.save(os.path.join(ASSETS, "icon.png"))

    adaptive = build_icon(1024, with_bg=False, safe_scale=0.72)
    adaptive.save(os.path.join(ASSETS, "adaptive-icon.png"))

    splash = build_splash(1242, 2436)
    splash.save(os.path.join(ASSETS, "splash.png"))

    fav = icon.resize((48, 48), Image.LANCZOS)
    fav.save(os.path.join(ASSETS, "favicon.png"))

    for name in ("icon.png", "adaptive-icon.png", "splash.png", "favicon.png"):
        p = os.path.join(ASSETS, name)
        print(name, os.path.getsize(p), "bytes")


if __name__ == "__main__":
    main()
