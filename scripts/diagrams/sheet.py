import sys, glob, os
from PIL import Image
d = sys.argv[1]; tag = sys.argv[2]; out = sys.argv[3]; lang = sys.argv[4] if len(sys.argv) > 4 else 'en'
files = sorted(f for f in glob.glob(f'{d}/*-{tag}.png') if next((l for l in ('de', 'es') if f'.{l}-' in f), 'en') == lang and 'arms' not in f)
ims = [Image.open(f) for f in files]
cols = 2
w = max(i.width for i in ims)
rows = (len(ims) + cols - 1) // cols
hs = [max(i.height for i in ims[r*cols:(r+1)*cols]) for r in range(rows)]
sheet = Image.new('RGB', (w * cols, sum(hs)), 'white')
y = 0
for r in range(rows):
    for c in range(cols):
        k = r * cols + c
        if k < len(ims): sheet.paste(ims[k], (c * w, y))
    y += hs[r]
sheet.save(out); print(out, sheet.size, len(ims))
