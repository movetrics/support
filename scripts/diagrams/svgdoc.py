"""Small SVG writer with the Movetrics Vector tokens and measured text."""
from xml.sax.saxutils import escape

import fonts

# Movetrics Vector light-mode tokens (src/styles/movetrics.css)
INK = '#1A2A4C'        # navy: text, figures, objects
MUTED = '#536175'      # secondary text
CONTROL = '#758294'    # quiet strokes
BORDER = '#D6DEE5'     # hairlines
RAISED = '#EAF0F2'     # plate and panel fills
BG = '#F5F7F8'         # soft zones
WHITE = '#FFFFFF'
PETROL = '#006B67'     # actions: numbers, cables, motion
PETROL_TEXT = '#005C58'
SELECTED = '#E0F0ED'   # petrol tint
ON_SELECTED = '#004D49'
CITRON = '#D8F757'     # highlight, used sparingly
FAR = '#97A3B6'        # far-side limbs of a figure (navy tint)

# text styles: name -> (family key, weight, size, fill)
STYLES = {
    'cap': ('sans', 600, 22, INK),
    'capm': ('sans', 500, 20, MUTED),
    'small': ('sans', 500, 20, MUTED),
    'head': ('display', 700, 24, INK),
    'big': ('display', 800, 28, INK),
    'num': ('sans', 700, 20, WHITE),
    'chip': ('sans', 600, 20, INK),
    'chipw': ('sans', 600, 20, WHITE),
    'tag': ('sans', 600, 20, PETROL_TEXT),
    'tagi': ('sans', 600, 20, INK),
    'eyebrow': ('sans', 700, 19, MUTED),
    'mono': ('display', 800, 30, INK),
    'pnum': ('display', 800, 20, WHITE),
}


def f(v):
    """Compact number formatting."""
    if isinstance(v, str):
        return v
    r = round(v, 1)
    return str(int(r)) if r == int(r) else str(r)


class Doc:
    def __init__(self, w, h, title, lang='en', desc=''):
        self.w, self.h = w, h
        self.title, self.lang, self.desc = title, lang, desc
        self.parts = []
        self.used = {}  # (fam, weight) -> set(chars)
        self.styles_used = set()
        self.boxes = []

    def add(self, s):
        self.parts.append(s)

    # ---- text -------------------------------------------------------------
    def tw(self, s, style):
        fam, wt, size, _ = STYLES[style]
        return fonts.width(s, fam, wt, size)

    def text(self, x, y, s, style='cap', anchor='middle', fill=None, extra=''):
        fam, wt, size, _ = STYLES[style]
        self.used.setdefault((fam, wt), set()).update(s)
        self.styles_used.add(style)
        w = fonts.width(s, fam, wt, size, 1.5 if style == 'eyebrow' else 0)
        x0 = x if anchor == 'start' else (x - w / 2 if anchor == 'middle' else x - w)
        if x0 < 18 or x0 + w > self.w - 18:
            print(f'  !! text outside the safe area ({x0:.0f}..{x0 + w:.0f} of {self.w}): {s}')
        self.boxes.append((x0, y - size * 0.75, x0 + w, y + size * 0.25, s))
        a = '' if anchor == 'start' else f' text-anchor="{anchor}"'
        fl = f' fill="{fill}"' if fill else ''
        self.add(f'<text class="{style}" x="{f(x)}" y="{f(y)}"{a}{fl}{extra}>{escape(s)}</text>')

    def lines(self, x, y, lines, style='cap', anchor='middle', lh=None, fill=None):
        """Lines with the first baseline at y."""
        size = STYLES[style][2]
        lh = lh or round(size * 1.3)
        for i, s in enumerate(lines):
            self.text(x, y + i * lh, s, style, anchor, fill)
        return y + (len(lines) - 1) * lh

    def wrap(self, s, maxw, style):
        words = s.split(' ')
        out, cur = [], ''
        for w in words:
            t = (cur + ' ' + w).strip()
            if cur and self.tw(t, style) > maxw:
                out.append(cur)
                cur = w
            else:
                cur = t
        if cur:
            out.append(cur)
        return out

    # ---- output -----------------------------------------------------------
    def check_overlaps(self):
        b = self.boxes
        for i in range(len(b)):
            for k in range(i + 1, len(b)):
                p, q = b[i], b[k]
                if p[0] < q[2] - 1 and q[0] < p[2] - 1 and p[1] < q[3] - 1 and q[1] < p[3] - 1:
                    print(f'  !! text overlap: "{p[4]}" / "{q[4]}"')

    def css(self):
        rules = []
        faces = []
        for (fam, wt), chars in sorted(self.used.items()):
            name, _ = fonts.CSS[fam]
            b64 = fonts.subset_b64(fam, wt, ''.join(chars))
            faces.append(f"@font-face{{font-family:{name};font-weight:{wt};src:url(data:font/woff2;base64,{b64}) format('woff2')}}")
        for st in sorted(self.styles_used):
            fam, wt, size, fill = STYLES[st]
            name, stack = fonts.CSS[fam]
            ls = ';letter-spacing:1.5px' if st == 'eyebrow' else ''
            rules.append(f".{st}{{font-family:{name},{stack};font-weight:{wt};font-size:{size}px;fill:{fill}{ls}}}")
        return '\n'.join(faces + rules)

    def svg(self):
        self.check_overlaps()
        head = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {self.w} {self.h}" '
                f'width="{self.w}" height="{self.h}" role="img" lang="{self.lang}" xml:lang="{self.lang}">')
        out = [head, '<!-- Movetrics support diagram. Embedded fonts: subsets of IBM Plex Sans (Copyright IBM Corp., '
                     'Reserved Font Name "Plex") and Manrope (Copyright The Manrope Project Authors), '
                     'SIL Open Font License 1.1, https://openfontlicense.org -->',
               f'<title>{escape(self.title)}</title>']
        if self.desc:
            out.append(f'<desc>{escape(self.desc)}</desc>')
        out.append('<style>\n' + self.css() + '\ntext{font-kerning:normal}\n</style>')
        # the light panel: keeps the drawing readable on a dark page as well
        out.append(f'<rect width="{self.w}" height="{self.h}" rx="8" fill="{WHITE}"/>')
        out.extend(self.parts)
        out.append('</svg>')
        return '\n'.join(out) + '\n'


# ---- shared marks ---------------------------------------------------------------

def badge(d, cx, cy, n, r=16):
    d.add(f'<circle cx="{f(cx)}" cy="{f(cy)}" r="{r}" fill="{PETROL}"/>')
    d.text(cx, cy + 7, str(n), 'num')


def arrow(d, x1, y1, x2, y2, color=PETROL, w=3, head=9, dash=None):
    """Straight arrow with an open chevron head."""
    import math
    ang = math.atan2(y2 - y1, x2 - x1)
    da = f' stroke-dasharray="{dash}"' if dash else ''
    d.add(f'<path d="M{f(x1)} {f(y1)}L{f(x2)} {f(y2)}" stroke="{color}" stroke-width="{w}" '
          f'stroke-linecap="round" fill="none"{da}/>')
    a1, a2 = ang + math.radians(150), ang - math.radians(150)
    p1 = (x2 + head * math.cos(a1), y2 + head * math.sin(a1))
    p2 = (x2 + head * math.cos(a2), y2 + head * math.sin(a2))
    d.add(f'<path d="M{f(p1[0])} {f(p1[1])}L{f(x2)} {f(y2)}L{f(p2[0])} {f(p2[1])}" stroke="{color}" '
          f'stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>')


def chip(d, x, y, s, style='chip', fill=SELECTED, pad=12, h=34, anchor='middle', stroke=None):
    """Rounded label chip; (x, y) is the centre (anchor middle) or left edge (start)."""
    w = d.tw(s, style) + 2 * pad
    x0 = x - w / 2 if anchor == 'middle' else x
    st = f' stroke="{stroke}" stroke-width="1.5"' if stroke else ''
    d.add(f'<rect x="{f(x0)}" y="{f(y - h / 2)}" width="{f(w)}" height="{h}" rx="6" fill="{fill}"{st}/>')
    d.text(x0 + w / 2, y + STYLES[style][2] * 0.35, s, style)
    return w


# Movetrics mark (from src/assets/lockup-primary.svg), 1032 x 888 units, pointing right.
MARK = ['0,152 792,444 0,736 248,444', '608,212 796,212 1032,444 796,676 608,676 840,444',
        '316,0 660,348 316,212', '316,888 660,540 316,676']


def mark(d, cx, cy, size, color=INK, rot=0):
    """The Movetrics mark centred at (cx, cy), `size` wide, rotated `rot` degrees."""
    s = size / 1032
    polys = ''.join(f'<polygon points="{p}"/>' for p in MARK)
    d.add(f'<g transform="translate({f(cx)} {f(cy)}) rotate({rot}) scale({s:.5f}) translate(-516 -444)" '
          f'fill="{color}">{polys}</g>')
