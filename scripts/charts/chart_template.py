"""
Reviews CXO chart template: a horizontal bar chart in the house style.

Usage (from the repo root):
    python scripts/charts/chart_template.py

Edit the CONFIG block, run it, then open the PNG preview to check it.
Writes public/images/<SLUG>.webp (1600x900, with CC BY 4.0 XMP metadata)
and a <SLUG>-preview.png next to this script (don't commit the preview).

For other layouts (grids, timelines), keep the canvas, header(), footer()
and save() parts and replace draw_bars().
"""
import os
import sys

from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from xmp_meta import xmp  # noqa: E402

# ---------------- CONFIG: edit this block ----------------
SLUG = "your-question-slug"  # must match the Q&A slug
TITLE = "Short chart title that states the finding"
SUBTITLE = "What is measured, the unit, and the population"
BARS = [  # (label, value), drawn top to bottom
    ("Vendor A", 72),
    ("Vendor B", 58),
    ("Vendor C", 41),
]
UNIT = "%"
HIGHLIGHT = 0  # index of the bar to draw in the accent colour, or None
# ---------------------------------------------------------

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
PAGE_URL = f"https://www.reviewscxo.com/questions/{SLUG}"

W, H = 2400, 1350  # drawn at 1.5x, then downsized to 1600x900
BG, INK, MUTED, RULE = "#F7F6F2", "#1F2D45", "#5B6472", "#C9CDD4"
ACCENT, BAR = "#C2410C", "#1F2D45"


def font(names, size):
    for n in names:
        for d in ("C:/Windows/Fonts/", "/usr/share/fonts/truetype/dejavu/", "/Library/Fonts/", ""):
            try:
                return ImageFont.truetype(d + n, size)
            except OSError:
                pass
    return ImageFont.load_default()


bold = lambda s: font(["segoeuib.ttf", "DejaVuSans-Bold.ttf", "Arial Bold.ttf", "arialbd.ttf"], s)
reg = lambda s: font(["segoeui.ttf", "DejaVuSans.ttf", "Arial.ttf", "arial.ttf"], s)

img = Image.new("RGB", (W, H), BG)
d = ImageDraw.Draw(img)


def header():
    d.text((120, 80), TITLE, font=bold(58), fill=INK)
    d.text((120, 160), SUBTITLE, font=reg(36), fill=MUTED)


def footer():
    # Wordmark only: no source URL and no dates printed on the image.
    d.line([(120, 1200), (W - 120, 1200)], fill=RULE, width=3)
    w = d.textlength("REVIEWS CXO", font=bold(34))
    d.text((W - 120 - w, 1228), "REVIEWS CXO", font=bold(34), fill=INK)


def draw_bars():
    top, bottom, label_w = 280, 1140, 560
    x0, x1 = 120 + label_w, W - 260
    vmax = max(v for _, v in BARS) or 1
    slot = (bottom - top) / len(BARS)
    bar_h = min(110, slot * 0.6)
    for i, (label, value) in enumerate(BARS):
        cy = top + slot * i + slot / 2
        color = ACCENT if i == HIGHLIGHT else BAR
        d.text((120, cy - 26), label, font=reg(44), fill=INK)
        x_end = x0 + (x1 - x0) * value / vmax
        d.rounded_rectangle([x0, cy - bar_h / 2, x_end, cy + bar_h / 2], radius=14, fill=color)
        d.text((x_end + 24, cy - 28), f"{value:g}{UNIT}", font=bold(48), fill=color)


def save():
    out = os.path.join(ROOT, "public", "images", f"{SLUG}.webp")
    small = img.resize((1600, 900), Image.LANCZOS)
    small.save(out, "WEBP", quality=88, method=6, xmp=xmp(TITLE, PAGE_URL))
    preview = os.path.join(os.path.dirname(__file__), f"{SLUG}-preview.png")
    small.save(preview, "PNG")
    print("wrote", out, f"({os.path.getsize(out):,} bytes)")
    print("preview", preview)


header()
draw_bars()
footer()
save()
