# -*- coding: utf-8 -*-
"""Crop authentic BaoTian material swatches, application cases and factory photos
from the embedded spreads of the client PDF, and build consistent web-ready assets.
"""
import os, sys, math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import catalog

ROOT = catalog.ROOT
RAW_A = os.path.join(ROOT, "_analysis", "raw", "p2_x10_sm9.png")
RAW_B = os.path.join(ROOT, "_analysis", "raw", "p5_x53_sm54.png")
RAW_COVER = os.path.join(ROOT, "_analysis", "raw", "p1_x109_sm0.png")

IMG = os.path.join(ROOT, "public", "assets", "images")
for sub in ["products", "factory", "projects", "categories", "textures", "stock", "banners"]:
    os.makedirs(os.path.join(IMG, sub), exist_ok=True)

spread_a = Image.open(RAW_A).convert("RGB")
spread_b = Image.open(RAW_B).convert("RGB")
cover = Image.open(RAW_COVER).convert("RGB")

PAPER_TOP = np.array([243, 241, 236], dtype=np.float32)
PAPER_BOT = np.array([232, 228, 220], dtype=np.float32)


def paper_canvas(w, h, top=PAPER_TOP, bot=PAPER_BOT, seed=7):
    t = np.linspace(0, 1, h, dtype=np.float32)[:, None, None]
    arr = top[None, None, :] * (1 - t) + bot[None, None, :] * t
    arr = np.repeat(arr, w, axis=1)
    rng = np.random.default_rng(seed)
    noise = rng.normal(0, 1.1, (h, w, 1)).astype(np.float32)
    arr = np.clip(arr + noise, 0, 255).astype(np.uint8)
    return Image.fromarray(arr, "RGB")


def rounded_mask(w, h, radius=10, ellipse=False):
    s = 4
    m = Image.new("L", (w * s, h * s), 0)
    d = ImageDraw.Draw(m)
    if ellipse:
        d.ellipse((0, 0, w * s - 1, h * s - 1), fill=255)
    else:
        d.rounded_rectangle((0, 0, w * s - 1, h * s - 1), radius=radius * s, fill=255)
    return m.resize((w, h), Image.LANCZOS)


def add_shadow(canvas, box, mask, offset=(0, 16), blur=22, opacity=110):
    """canvas RGBA -> composite soft shadow for the given mask box."""
    x, y, w, h = box
    layer = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    sh = Image.new("L", canvas.size, 0)
    sh.paste(mask, (x + offset[0], y + offset[1]))
    sh = sh.filter(ImageFilter.GaussianBlur(blur)).point(lambda v: int(v * opacity / 255))
    black = Image.new("RGBA", canvas.size, (18, 17, 15, 255))
    black.putalpha(sh)
    layer.alpha_composite(black)
    canvas.alpha_composite(layer)


def chip_from_crop(img, crop, target=None):
    """Return (RGBA chip, is_ellipse) cropped from the spread and upscaled."""
    kind = crop[0]
    if kind == "circle":
        _, cx, cy, d = crop
        box = (int(round(cx - d / 2)), int(round(cy - d / 2)), int(round(cx + d / 2)), int(round(cy + d / 2)))
        is_ell = True
    elif kind == "ellipse":
        _, x, y, w, h = crop
        box = (int(round(x)), int(round(y)), int(round(x + w)), int(round(y + h)))
        is_ell = True
    elif kind == "rect":
        _, x, y, w, h = crop
        inset = 1
        box = (int(round(x + inset)), int(round(y + inset)), int(round(x + w - inset)), int(round(y + h - inset)))
        is_ell = False
    else:
        raise ValueError(crop)
    box = (max(box[0], 0), max(box[1], 0), box[2], box[3])
    part = img.crop(box)
    if target:
        part = part.resize(target, Image.LANCZOS)
        part = part.filter(ImageFilter.UnsharpMask(radius=1.8, percent=65, threshold=2))
    return part, is_ell


# explicit mapping of custom crops to their source spread / boxes (x, y, w, h)
CUSTOM = {
    "mosaic":      ("A", (1696, 1480, 399, 561)),
    "mosaic-d1":   ("A", (1797, 1608, 92, 126)),
    "mosaic-d2":   ("A", (2001, 1737, 90, 127)),
    "waterjet":    ("A", (2169, 1478, 399, 275)),
    "waterjet-d1": ("A", (2171, 1771, 189, 213)),
    "fireplace":   ("A", (2616, 1482, 422, 271)),
    "quartz-grey":      ("A", (2646, 1809, 120, 80)),
    "quartz-rose":      ("A", (2784, 1810, 119, 79)),
    "quartz-white":     ("A", (2922, 1812, 116, 78)),
    "quartz-yellow":    ("A", (2645, 1925, 125, 83)),
    "quartz-pearl":     ("A", (2785, 1927, 117, 80)),
    "quartz-rosegold":  ("A", (2921, 1925, 117, 81)),
}


def specimen_custom(key, out_path, size=(800, 600)):
    W, H = size
    src, (x, y, w, h) = CUSTOM[key]
    img = spread_a if src == "A" else spread_b
    part = img.crop((x, y, x + w, y + h))
    aspect = w / h
    max_w, max_h = 560, 450
    if aspect < 0.8:
        max_h = 466
    tw, th = max_w, int(round(max_w / aspect))
    if th > max_h:
        th, tw = max_h, int(round(max_h * aspect))
    part = part.resize((tw, th), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=1.8, percent=65, threshold=2))
    mask = rounded_mask(tw, th, radius=6 if key.startswith("quartz") else 8)
    canvas = paper_canvas(W, H).convert("RGBA")
    px, py = (W - tw) // 2, (H - th) // 2 - 6
    add_shadow(canvas, (px, py, tw, th), mask, offset=(0, 16), blur=20, opacity=100)
    canvas.paste(part, (px, py), mask)
    canvas.convert("RGB").save(out_path, quality=86, optimize=True, progressive=True)


def build_products():
    products = catalog.build_products()
    raw_by_slug = {p[2]: p[8] for p, _ in catalog.ALL_RAW}
    for prod in products:
        slug = prod["slug"]
        out = os.path.join(IMG, "products", slug + ".jpg")
        crop = raw_by_slug[slug]
        if crop[0] == "custom":
            specimen_custom(crop[1], out)
        else:
            canvas = paper_canvas(800, 600).convert("RGBA")
            W, H = 800, 600
            if crop[0] in ("circle", "ellipse"):
                if crop[0] == "circle":
                    tw = th = 420
                else:
                    tw, th = 444, 320
                part, _ = chip_from_crop(spread_a, crop, (tw, th))
                mask = rounded_mask(tw, th, ellipse=True)
            else:
                sw, sh = crop[3], crop[4]
                aspect = sw / sh
                max_w, max_h = 560, 450
                if aspect < 0.8:
                    max_h = 468
                tw, th = max_w, int(round(max_w / aspect))
                if th > max_h:
                    th, tw = max_h, int(round(max_h * aspect))
                part, _ = chip_from_crop(spread_a, crop, (tw, th))
                mask = rounded_mask(tw, th, radius=8)
            px, py = (W - tw) // 2, (H - th) // 2 - 6
            add_shadow(canvas, (px, py, tw, th), mask, offset=(0, 16), blur=20, opacity=100)
            canvas.paste(part, (px, py), mask)
            canvas.convert("RGB").save(out, quality=86, optimize=True, progressive=True)
    # detail shots
    specimen_custom("mosaic-d1", os.path.join(IMG, "products", "mosaic-tiles-detail-1.jpg"))
    specimen_custom("mosaic-d2", os.path.join(IMG, "products", "mosaic-tiles-detail-2.jpg"))
    specimen_custom("waterjet-d1", os.path.join(IMG, "products", "waterjet-medallion-detail-1.jpg"))
    print("products built:", len(products))


def crop_photo(img, box, out_path, target_w=1400, sharpen=True, quality=82):
    x, y, w, h = box
    part = img.crop((x, y, x + w, y + h))
    if part.width < target_w:
        nh = int(round(target_w * part.height / part.width))
        part = part.resize((target_w, nh), Image.LANCZOS)
        if sharpen:
            part = part.filter(ImageFilter.UnsharpMask(radius=2.0, percent=70, threshold=3))
    part.convert("RGB").save(out_path, quality=quality, optimize=True, progressive=True)


FACTORY = {
    "factory-waterjet-medallions.jpg": ("B", (1736, 1132, 582, 328)),
    "factory-building.jpg":            ("B", (2348, 1146, 244, 316)),
    "factory-workshop.jpg":            ("B", (2620, 1142, 418, 314)),
}

PROJECTS = {
    # interior applications (spread B, page 5)
    "case-dining-black-marble.jpg":     ("B", (112, 366, 248, 168)),
    "case-bath-marble-gold.jpg":        ("B", (210, 840, 264, 291)),
    "case-kitchen-black-marble.jpg":    ("B", (676, 838, 236, 294)),
    "case-kitchen-marble-island.jpg":   ("B", (920, 838, 208, 294)),
    "case-bathroom-marble.jpg":         ("B", (1150, 838, 200, 294)),
    "case-lobby-geometric-floor.jpg":   ("B", (105, 1295, 185, 205)),
    "case-stone-wall-detail.jpg":       ("B", (315, 1295, 325, 205)),
    "case-lobby-dark-marble.jpg":       ("B", (660, 1295, 345, 205)),
    "case-reception-green-stone.jpg":   ("B", (1025, 1295, 315, 205)),
    "case-feature-wall-bookmatch.jpg":  ("B", (222, 1562, 283, 192)),
    "case-living-room-classic.jpg":     ("B", (518, 1562, 334, 192)),
    "case-living-room-modern.jpg":      ("B", (860, 1562, 323, 192)),
    "case-blue-gold-slab.jpg":          ("B", (1192, 1560, 123, 196)),
    "case-spiral-staircase.jpg":        ("B", (1324, 1562, 150, 192)),
    "case-luxury-green-slab.jpg":       ("B", (98, 1768, 100, 222)),
    "case-medallion-floor.jpg":         ("B", (648, 1762, 190, 236)),
    "case-dark-staircase.jpg":          ("B", (842, 1762, 168, 236)),
    "case-hotel-corridor-floor.jpg":    ("B", (1012, 1762, 360, 236)),
    "case-checker-floor-stair.jpg":     ("B", (466, 1762, 150, 236)),
    # exterior applications (spread B, page 6)
    "case-hotel-facade.jpg":            ("B", (2414, 360, 192, 205)),
    "case-porch-columns.jpg":           ("B", (2608, 360, 186, 205)),
    "case-granite-staircase.jpg":       ("B", (2796, 360, 200, 205)),
    "case-paved-driveway.jpg":          ("B", (2512, 586, 270, 186)),
    "case-villa-entrance.jpg":          ("B", (2789, 567, 207, 207)),
    "case-resort-pool.jpg":             ("B", (2502, 776, 242, 204)),
    "case-garden-walkway.jpg":          ("B", (2746, 776, 151, 204)),
    "case-dry-hang-facade.jpg":         ("B", (2895, 772, 104, 208)),
}


def build_cases():
    for name, (src, box) in FACTORY.items():
        crop_photo(spread_b, box, os.path.join(IMG, "factory", name), target_w=1400)
    for name, (src, box) in PROJECTS.items():
        crop_photo(spread_b, box, os.path.join(IMG, "projects", name), target_w=1200)
    # decorative stone pattern from the cover (bottom-right diagonal tiles, no text)
    crop_photo(cover, (600, 860, 591, 754), os.path.join(IMG, "textures", "cover-stone-pattern.jpg"), target_w=1400)
    print("factory:", len(FACTORY), "projects:", len(PROJECTS))


# ---------------------------------------------------------------------------
# Moodboard compositions for category cards (built from authentic swatches)
# ---------------------------------------------------------------------------
def board_chip(canvas, crop, center, max_w, max_h, radius=8, shadow=True):
    W, H = canvas.size
    kind = crop[0]
    if kind == "circle":
        sw = sh = crop[3]
    elif kind == "ellipse":
        sw, sh = crop[3], crop[4]
    else:
        sw, sh = crop[3], crop[4]
    aspect = sw / sh
    tw, th = max_w, int(round(max_w / aspect))
    if th > max_h:
        th, tw = max_h, int(round(max_h * aspect))
    part, is_ell = chip_from_crop(spread_a, crop, (tw, th))
    mask = rounded_mask(tw, th, radius=radius, ellipse=is_ell)
    x, y = int(center[0] - tw / 2), int(center[1] - th / 2)
    if shadow:
        add_shadow(canvas, (x, y, tw, th), mask, offset=(0, 16), blur=24, opacity=120)
    canvas.paste(part, (x, y), mask)


def board_custom(canvas, key, center, max_w, max_h, radius=8):
    W, H = canvas.size
    src, (x, y, w, h) = CUSTOM[key]
    aspect = w / h
    tw, th = max_w, int(round(max_w / aspect))
    if th > max_h:
        th, tw = max_h, int(round(max_h * aspect))
    part = spread_a.crop((x, y, x + w, y + h)).resize((tw, th), Image.LANCZOS)
    part = part.filter(ImageFilter.UnsharpMask(radius=1.8, percent=65, threshold=2))
    mask = rounded_mask(tw, th, radius=radius)
    px, py = int(center[0] - tw / 2), int(center[1] - th / 2)
    add_shadow(canvas, (px, py, tw, th), mask, offset=(0, 16), blur=24, opacity=120)
    canvas.paste(part, (px, py), mask)


def solid_canvas(w, h, top, bot=None):
    bot = bot or top
    t = np.linspace(0, 1, h, dtype=np.float32)[:, None, None]
    arr = np.array(top, dtype=np.float32)[None, None, :] * (1 - t) + np.array(bot, dtype=np.float32)[None, None, :] * t
    arr = np.repeat(arr, w, axis=1)
    rng = np.random.default_rng(3)
    arr = np.clip(arr + rng.normal(0, 1.0, (h, w, 1)).astype(np.float32), 0, 255).astype(np.uint8)
    return Image.fromarray(arr, "RGB").convert("RGBA")


def build_categories():
    W, H = 1000, 1250
    # Granite — dark moodboard
    c = solid_canvas(W, H, (32, 32, 31), (20, 20, 19))
    board_chip(c, catalog.granite_ellipse(1, 1), (300, 290), 520, 380)       # Sesame White
    board_chip(c, catalog.granite_rect(4), (660, 520), 470, 420)             # India Red
    board_chip(c, catalog.granite_rect(0), (360, 840), 600, 520)             # Angola Black
    board_chip(c, catalog.granite_ellipse(2, 2), (760, 1040), 400, 300)      # Heijinhua
    c.convert("RGB").save(os.path.join(IMG, "categories", "granite.jpg"), quality=86, optimize=True)

    # Marble — light paper moodboard
    c = solid_canvas(W, H, (238, 235, 229), (222, 217, 208))
    board_chip(c, catalog.bw_rect(0), (520, 300), 700, 300)                  # Bulgari Black
    board_chip(c, catalog.bw_rect(2), (330, 660), 540, 330)                  # Fish Belly White
    board_chip(c, catalog.bw_rect(1), (680, 900), 540, 330)                  # Bulgari Gold
    board_chip(c, catalog.beige_rect(2), (330, 1090), 470, 290)              # Hermes Grey
    c.convert("RGB").save(os.path.join(IMG, "categories", "marble.jpg"), quality=86, optimize=True)

    # Luxury — deep ink moodboard
    c = solid_canvas(W, H, (24, 27, 31), (14, 15, 17))
    board_chip(c, catalog.lux_tall(0), (330, 500), 470, 720)                 # Pandora tall
    board_chip(c, catalog.lux_tall(3), (730, 320), 380, 620)                 # Gold vein slab
    board_chip(c, catalog.lux_wide(1), (620, 860), 640, 380)                 # Amazon Green
    board_chip(c, catalog.lux_circle(1, 1), (260, 1050), 300, 300)           # Bolivia Blue
    c.convert("RGB").save(os.path.join(IMG, "categories", "luxury.jpg"), quality=86, optimize=True)

    # Craft — paper moodboard
    c = solid_canvas(W, H, (240, 237, 232), (226, 222, 214))
    board_custom(c, "waterjet", (500, 300), 760, 500)
    board_custom(c, "mosaic", (300, 830), 420, 560)
    board_custom(c, "fireplace", (700, 800), 520, 360)
    c.convert("RGB").save(os.path.join(IMG, "categories", "craft.jpg"), quality=86, optimize=True)
    print("categories built")


if __name__ == "__main__":
    build_products()
    build_cases()
    build_categories()
