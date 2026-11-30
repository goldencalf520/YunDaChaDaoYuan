from PIL import Image, ImageDraw, ImageFont
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.misc.transform import Transform
import pathlib

ROOT = pathlib.Path("/Users/nitai/Documents/WorkCode/Work/YunDaChaDaoYuan")
FONT_TTC = "/System/Library/Fonts/Supplemental/Songti.ttc"
BOLD = 1  # Songti SC Bold

PAPER = (242, 238, 228)
RED = (155, 62, 49)
GLYPH = "茶"


def draw(size: int) -> Image.Image:
    """Red seal square with a cream 茶, drawn directly at the target size."""
    margin = max(1, round(size * 0.075))
    im = Image.new("RGB", (size, size), PAPER)
    d = ImageDraw.Draw(im)
    d.rectangle([margin, margin, size - 1 - margin, size - 1 - margin], fill=RED)

    square = size - 2 * margin
    probe = ImageFont.truetype(FONT_TTC, int(square * 1.5), index=BOLD)
    l, t, r, b = d.textbbox((0, 0), GLYPH, font=probe)
    target = square * 0.74
    fsize = max(6, int(probe.size * target / max(r - l, b - t)))
    font = ImageFont.truetype(FONT_TTC, fsize, index=BOLD)
    l, t, r, b = d.textbbox((0, 0), GLYPH, font=font)
    w, h = r - l, b - t
    d.text((size / 2 - w / 2 - l, size / 2 - h / 2 - t), GLYPH, font=font, fill=PAPER)
    return im


master = draw(512)
master.save(ROOT / "favicon-512.png", optimize=True)
draw(32).save(ROOT / "favicon-32.png", optimize=True)
draw(180).save(ROOT / "apple-touch-icon.png", optimize=True)
draw(256).save(
    ROOT / "favicon.ico", format="ICO", sizes=[(16, 16), (32, 32), (48, 48), (256, 256)]
)

# ---------- vector ----------
ft = TTFont(FONT_TTC, fontNumber=BOLD, lazy=False)
gname = ft.getBestCmap()[ord(GLYPH)]
gs = ft.getGlyphSet()

bp = BoundsPen(gs)
gs[gname].draw(bp)
x0, y0, x1, y1 = bp.bounds
gw, gh = x1 - x0, y1 - y0

margin = round(512 * 0.075)
square = 512 - 2 * margin
s = (square * 0.74) / max(gw, gh)
tx = 512 / 2 - s * (x0 + gw / 2)
ty = 512 / 2 + s * (y0 + gh / 2)

pen = SVGPathPen(gs)
gs[gname].draw(TransformPen(pen, Transform(s, 0, 0, -s, tx, ty)))

svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512" role="img" aria-label="云大茶道院">
  <rect width="512" height="512" fill="#f2eee4"/>
  <rect x="{margin}" y="{margin}" width="{square}" height="{square}" fill="#9b3e31"/>
  <path d="{pen.getCommands()}" fill="#f2eee4"/>
</svg>
"""
(ROOT / "favicon.svg").write_text(svg, encoding="utf-8")
print("ok")
