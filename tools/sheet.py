"""python tools/sheet.py [cols]  -> out/sheet.jpg from out/stills/*.jpg, labelled with frame numbers"""
import glob, os, sys
from PIL import Image, ImageDraw
fs = sorted(glob.glob("out/stills/*.jpg")); cols = int(sys.argv[1]) if len(sys.argv) > 1 else 7
im = [Image.open(f) for f in fs]; w, h = im[0].size; rows = -(-len(im) // cols)
S = Image.new("RGB", (cols * (w + 6), rows * (h + 6)), "white")
for i, x in enumerate(im):
    ImageDraw.Draw(x).text((6, 6), os.path.basename(fs[i])[:4], fill="white", stroke_width=2, stroke_fill="black", font_size=22)
    S.paste(x, ((i % cols) * (w + 6), (i // cols) * (h + 6)))
S.save("out/sheet.jpg", quality=88); print(S.size)
