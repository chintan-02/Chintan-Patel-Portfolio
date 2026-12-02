"""Render the default social preview from the portfolio's homepage artwork."""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

root = Path(__file__).resolve().parents[1]
card = Image.new("RGB", (1200, 630), "#f5f3ee")
art = Image.open(root / "public/images/hero-leap.webp").convert("RGBA")
art.thumbnail((830, 475), Image.Resampling.LANCZOS)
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
card.save(root / "public/portfolio-practical-ai.jpg", quality=89, optimize=True)
