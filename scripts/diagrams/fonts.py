import os
"""Font handling for the diagram SVGs.

An SVG shown through <img> cannot use the page's web fonts, so every diagram embeds
its own subset: static instances of the site's variable fonts (IBM Plex Sans, Manrope),
cut down to the glyphs that diagram uses, as base64 WOFF2. The embedded families get
neutral names (the OFL Reserved Font Name "Plex" may not be used for a modified font).
"""
import base64
import functools
import io

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

FONTDIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'public', 'fonts')
SRC = {'sans': 'IBMPlexSans-wdth-wght.woff2', 'display': 'Manrope-wght.woff2'}
# family key -> (css name of the embedded subset, fallback stack the brief asked for)
CSS = {
    'sans': ("mtd-sans", "'IBM Plex Sans', system-ui, sans-serif"),
    'display': ("mtd-display", "'Manrope', 'IBM Plex Sans', system-ui, sans-serif"),
}


@functools.lru_cache(None)
def instance_bytes(fam, wght):
    f = TTFont(f'{FONTDIR}/{SRC[fam]}')
    axes = {'wght': wght}
    if fam == 'sans':
        axes['wdth'] = 100
    inst = instancer.instantiateVariableFont(f, axes)
    inst.flavor = None
    buf = io.BytesIO()
    inst.save(buf)
    return buf.getvalue()


@functools.lru_cache(None)
def _metrics(fam, wght):
    f = TTFont(io.BytesIO(instance_bytes(fam, wght)))
    kern = {}
    # Pair kerning from GPOS PairPos format 1 (glyph pairs) and 2 (class pairs).
    try:
        for lookup in f['GPOS'].table.LookupList.Lookup:
            for st in lookup.SubTable:
                if st.LookupType == 9:
                    st = st.ExtSubTable
                if getattr(st, 'LookupType', None) != 2:
                    continue
                cov = st.Coverage.glyphs
                if st.Format == 1:
                    for i, g1 in enumerate(cov):
                        for pvr in st.PairSet[i].PairValueRecord:
                            v = pvr.Value1.XAdvance if pvr.Value1 and hasattr(pvr.Value1, 'XAdvance') else 0
                            if v:
                                kern.setdefault((g1, pvr.SecondGlyph), v)
                elif st.Format == 2:
                    c1 = st.ClassDef1.classDefs
                    c2 = st.ClassDef2.classDefs
                    kern.setdefault('__cls__', []).append((set(cov), c1, c2, st.Class1Record))
    except Exception:
        pass
    return f.getBestCmap(), f['hmtx'], f['head'].unitsPerEm, kern


def width(text, fam, wght, size, letter_spacing=0.0):
    cmap, hmtx, upem, kern = _metrics(fam, wght)
    glyphs = [cmap.get(ord(ch)) or cmap.get(ord('?')) for ch in text]
    w = sum(hmtx[g][0] for g in glyphs)
    cls = kern.get('__cls__', [])
    for a, b in zip(glyphs, glyphs[1:]):
        if (a, b) in kern:
            w += kern[(a, b)]
            continue
        for cov, c1, c2, recs in cls:
            if a in cov:
                r = recs[c1.get(a, 0)].Class2Record[c2.get(b, 0)]
                v = getattr(r.Value1, 'XAdvance', 0) if r.Value1 else 0
                w += v or 0
                break
    return w * size / upem + letter_spacing * max(0, len(text) - 1)


def subset_b64(fam, wght, chars):
    f = TTFont(io.BytesIO(instance_bytes(fam, wght)))
    opts = subset.Options()
    opts.flavor = 'woff2'
    opts.layout_features = ['kern', 'liga', 'calt', 'lnum', 'tnum', 'case']
    opts.hinting = False
    opts.desubroutinize = True
    opts.name_IDs = [0, 1, 2, 3, 4, 6, 13, 14]
    opts.notdef_outline = True
    s = subset.Subsetter(opts)
    s.populate(text=''.join(sorted(set(chars))) + ' ')
    s.subset(f)
    neutral = CSS[fam][0]
    for rec in f['name'].names:
        if rec.nameID in (1, 3, 4, 6, 16, 17):
            rec.string = neutral if rec.nameID != 3 else neutral + '-subset'
        elif rec.nameID == 2:
            rec.string = 'Regular'
    f.flavor = 'woff2'
    buf = io.BytesIO()
    f.save(buf)
    return base64.b64encode(buf.getvalue()).decode('ascii')
