"""Extract the BaoTian logo from the client PDF and build transparent variants.
Source: page 1 embedded raster logo (xref 110, 345x148 PNG) - the original logo
as embedded in the client's brochure. Shapes, proportions and emblem colours are
untouched; only the light marble page background is matted out.
"""
from PIL import Image, ImageFilter
import numpy as np, os, shutil

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "_analysis", "raw", "p1_x110_sm0.png")
BRAND = os.path.join(ROOT, "public", "assets", "brand")
os.makedirs(BRAND, exist_ok=True)
shutil.copyfile(SRC, os.path.join(BRAND, "baotian-logo-original.png"))

im = Image.open(SRC).convert("RGB")
a = np.asarray(im).astype(np.float32)
H, W, _ = a.shape
mx = a.max(axis=2); mn = a.min(axis=2); chroma = mx - mn; lum = a.mean(axis=2)

# Definite foreground: dark neutral ink (wordmark) or saturated emblem colour.
fg = ((chroma > 62) | ((mx < 140) & (chroma < 70))).astype(np.uint8) * 255
fg_img = Image.fromarray(fg, "L")
# Close pin-holes inside strokes, then build a narrow band around the artwork
closed = fg_img.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.MinFilter(3))
inner = np.asarray(closed.filter(ImageFilter.MinFilter(3))) > 127
band = np.asarray(closed.filter(ImageFilter.MaxFilter(9))) > 127
band = band & ~inner

alpha = np.zeros((H, W), dtype=np.float32)
alpha[inner] = 1.0
# Soft matte inside the narrow band (anti-aliased edges of the original artwork)
soft_dark = np.clip((205.0 - lum) / 115.0, 0.0, 1.0)
soft_color = np.clip((chroma - 18.0) / 70.0, 0.0, 1.0)
soft = np.maximum(soft_dark, soft_color)
alpha[band] = soft[band]
alpha[alpha < 0.10] = 0.0

# Un-blend edge pixels from the light marble paper tone for clean compositing
B = np.array([238.0, 241.0, 245.0], dtype=np.float32)
al = alpha[..., None]
F = np.where(al > 0.02, (a - (1.0 - al) * B) / np.maximum(al, 0.02), a)
F = np.clip(F, 0, 255)
# Snap near-neutral ink to the logo's own dark ink tone (remove paper tint)
neutral = (chroma < 40)
F_dark = np.array([28.0, 29.0, 32.0], dtype=np.float32)
k = np.clip((alpha - 0.55) / 0.45, 0, 1)[..., None] * neutral[..., None]
F = F * (1 - k) + F_dark * k

rgba = np.dstack([F, alpha * 255.0]).round().astype(np.uint8)
logo = Image.fromarray(rgba, "RGBA")

# Trim to artwork with a small margin
ys, xs = np.where(alpha > 0.12)
x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
pad = 6
box = (max(x0 - pad, 0), max(y0 - pad, 0), min(x1 + pad, W), min(y1 + pad, H))
logo = logo.crop(box)

def upscale(img, scale=3):
    r, g, b, al = img.split()
    rgb = Image.merge("RGB", (r, g, b)).resize((img.width * scale, img.height * scale), Image.LANCZOS)
    A = al.resize((img.width * scale, img.height * scale), Image.LANCZOS)
    A = A.filter(ImageFilter.UnsharpMask(radius=1.0, percent=45, threshold=2))
    return Image.merge("RGBA", (*rgb.split(), A))

logo3 = upscale(logo, 2)
logo3.save(os.path.join(BRAND, "baotian-logo-transparent.png"), optimize=True)

# Light variant for dark backgrounds: only the neutral dark wordmark becomes off-white.
arr = np.asarray(logo3).astype(np.float32).copy()
w3, h3 = logo3.size
split_x = int(w3 * 0.262)  # everything right of the emblem is the neutral wordmark
light = np.array([246.0, 245.0, 241.0])
for i, ch in enumerate(light):
    arr[:, split_x:, i] = ch
light_img = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), "RGBA")
light_img.save(os.path.join(BRAND, "baotian-logo-light.png"), optimize=True)

# Emblem-only mark for favicons / compact placements (left part of artwork)
w, h = logo3.size
emblem_end = int(w * 0.26)
mark = logo3.crop((0, 0, emblem_end, h))
mb = mark.getchannel("A").point(lambda v: 255 if v > 16 else 0).getbbox()
mark = mark.crop(mb)
mark.save(os.path.join(BRAND, "baotian-mark.png"), optimize=True)
for size, name in [(64, "icon.png"), (180, "apple-icon.png"), (32, "favicon-32.png")]:
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    m = mark.copy(); m.thumbnail((int(size * 0.86), int(size * 0.86)), Image.LANCZOS)
    canvas.alpha_composite(m, ((size - m.width) // 2, (size - m.height) // 2))
    canvas.save(os.path.join(BRAND, name), optimize=True)

# Preview sheet over three backgrounds
prev = Image.new("RGB", (logo3.width + 80, logo3.height * 3 + 150), (255, 255, 255))
for i, bg in enumerate([(246, 245, 241), (23, 23, 23), (165, 162, 156)]):
    panel = Image.new("RGB", (logo3.width + 80, logo3.height + 50), bg)
    src = light_img if bg == (23, 23, 23) else logo3
    panel.paste(src, (40, 25), src)
    prev.paste(panel, (0, i * (logo3.height + 50)))
prev.save(os.path.join(ROOT, "_analysis", "logo-preview.png"))
print("source", im.size, "trim box", box, "-> logo", logo.size, "3x", logo3.size, "mark", mark.size)
