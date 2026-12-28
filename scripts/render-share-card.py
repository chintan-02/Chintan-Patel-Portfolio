"""Render the default social preview from the portfolio's homepage artwork."""
from pathlib import Path
import sys

import PIL
from PIL import Image, ImageChops, ImageDraw, ImageFont

print(f"Share artwork: {sys.executable} (Python {sys.version.split()[0]}, Pillow {PIL.__version__})")
root = Path(__file__).resolve().parents[1]
card = Image.new("RGB", (1200, 630), "#f5f3ee")
art = Image.open(root / "public/images/hero-leap.webp").convert("RGBA")
art.thumbnail((830, 475), Image.Resampling.LANCZOS)
# Feather the exposed edge while preserving the silhouette and rock texture.
fade_width = 200
fade = Image.new("L", (art.width, 1), 255)
for x in range(fade_width):
    t = x / (fade_width - 1)
    fade.putpixel((x, 0), round(255 * t * t * (3 - 2 * t)))
art.putalpha(ImageChops.multiply(art.getchannel("A"), fade.resize(art.size)))
card.paste(art, (1200 - art.width, 630 - art.height), art)
draw = ImageDraw.Draw(card)

def label(position, text, size, font, color):
    try:
        face = ImageFont.truetype(font, size)
    except OSError:
        face = ImageFont.load_default(size=size)
    draw.text(position, text, font=face, fill=color)

label((60, 42), "Chintan Patel", 42, "DejaVuSans.ttf", "#20262a")
label((62, 107), "APPLIED AI ENGINEER", 23, "DejaVuSans.ttf", "#30575e")
label((54, 185), "From possibility", 75, "DejaVuSerif.ttf", "#20262a")
label((54, 276), "to practical AI.", 75, "DejaVuSerif.ttf", "#20262a")
label((60, 528), "chintanpatel.dev", 30, "DejaVuSans.ttf", "#20262a")
# Keep the original public image link working for previously shared messages.
for filename in ("portfolio-practical-ai-v2.jpg", "portfolio-practical-ai.jpg"):
    card.save(root / "dist" / filename, quality=89, optimize=True)
