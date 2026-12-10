# Draws the header's wordmark as SVG paths: Archivo at width 125 and weight 800.
# pip install fonttools brotli uharfbuzz
# python3 scripts/wordmark.py node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2 > src/assets/wordmark.svg
import io
import sys

import uharfbuzz as hb
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

TEXT = "discordjs-test-kit"

font = instantiateVariableFont(TTFont(sys.argv[1]), {"wdth": 125, "wght": 800})
font.flavor = None
data = io.BytesIO()
font.save(data)

shaper = hb.Font(hb.Face(hb.Blob(data.getvalue())))
buf = hb.Buffer()
buf.add_str(TEXT)
buf.guess_segment_properties()
hb.shape(shaper, buf, {})

glyphs = font.getGlyphSet()
order = font.getGlyphOrder()
pen = SVGPathPen(glyphs, ntos=lambda v: str(round(v)))
x = 0
for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
    # Font units are y-up; SVG is y-down.
    glyphs[order[info.codepoint]].draw(TransformPen(pen, (1, 0, 0, -1, x + pos.x_offset, -pos.y_offset)))
    x += pos.x_advance

# The viewBox spans the advance width and the font's ascent to descent, so the paths sit in the
# header where the text did.
hhea = font["hhea"]
print(
    f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 {-hhea.ascent} {x} {hhea.ascent - hhea.descent}"'
    f' preserveAspectRatio="xMinYMid meet"><path fill="currentColor" d="{pen.getCommands()}"/></svg>'
)
