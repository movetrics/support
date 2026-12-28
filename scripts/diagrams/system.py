"""Hardware and concept drawings: connection, plate layout, zero vs calibration,
Studio overview, what works offline, who does what, what results can tell you."""
import math

import figure as fg
from figure import both, pose
from protocols import floor, W
from scenes import hanging
from svgdoc import (Doc, INK, MUTED, BORDER, RAISED, BG, WHITE, PETROL, PETROL_TEXT, SELECTED, ON_SELECTED,
                    CITRON, CONTROL, badge, arrow, chip, mark, f)


# ---- icons ---------------------------------------------------------------------------------

def plate_top(d, x, y, w, h, label=None, ghost=False, mark_rot=None, num=None, label_style='chipw'):
    if ghost:
        d.add(f'<rect x="{f(x)}" y="{f(y)}" width="{f(w)}" height="{f(h)}" rx="6" fill="{WHITE}" '
              f'stroke="{CONTROL}" stroke-width="2" stroke-dasharray="6 5"/>')
    else:
        d.add(f'<rect x="{f(x)}" y="{f(y)}" width="{f(w)}" height="{f(h)}" rx="6" fill="{INK}"/>')
    if mark_rot is not None:
        mark(d, x + w / 2, y + 20, 22, WHITE, mark_rot)
    if num is not None:
        d.text(x + w / 2, y + h - 9, str(num), 'pnum')
    if label:
        d.text(x + w / 2, y + h / 2 + 7, label, label_style if not ghost else 'chip',
               fill=None if not ghost else MUTED)


def plug(d, x, y):
    d.add(f'<circle cx="{f(x)}" cy="{f(y)}" r="5" fill="{PETROL}"/>')


def cable(d, pts, dash=None, w=3):
    da = f' stroke-dasharray="{dash}"' if dash else ''
    path = 'M' + 'L'.join(f'{f(a)} {f(b)}' for a, b in pts)
    d.add(f'<path d="{path}" stroke="{PETROL}" stroke-width="{w}" fill="none" stroke-linecap="round" '
          f'stroke-linejoin="round"{da}/>')


def fdt(d, cx, top, w=96, h=100, label='FDT'):
    """The FDT, front view: a box with a carrying handle and the Movetrics mark."""
    d.add(f'<rect x="{f(cx - 22)}" y="{f(top - 12)}" width="44" height="16" rx="6" fill="none" '
          f'stroke="{INK}" stroke-width="2.5"/>')
    d.add(f'<rect x="{f(cx - w / 2)}" y="{f(top)}" width="{w}" height="{h}" rx="8" fill="{WHITE}" '
          f'stroke="{INK}" stroke-width="2.5"/>')
    mark(d, cx, top + 34, 34, INK)
    if label:
        d.text(cx, top + 78, label, 'head')


def laptop(d, cx, cy, w=104):
    h = w * 0.62
    x0, y0 = cx - w / 2, cy - h / 2 - 4
    d.add(f'<rect x="{f(x0)}" y="{f(y0)}" width="{f(w)}" height="{f(h)}" rx="5" fill="{WHITE}" '
          f'stroke="{INK}" stroke-width="2.5"/>')
    d.add(f'<rect x="{f(x0 - 12)}" y="{f(y0 + h + 1)}" width="{f(w + 24)}" height="8" rx="4" fill="{INK}"/>')
    # a force curve on the screen
    sx, sy, sw, sh = x0 + 12, y0 + 12, w - 24, h - 24
    pts = [(0, .78), (.18, .78), (.26, .9), (.34, .55), (.42, .12), (.5, .62), (.56, 1), (.7, 1), (.76, .3),
           (.84, .78), (1, .78)]
    path = 'M' + 'L'.join(f'{f(sx + a * sw)} {f(sy + b * sh)}' for a, b in pts)
    d.add(f'<path d="{path}" stroke="{PETROL}" stroke-width="2.5" fill="none" stroke-linejoin="round" '
          f'stroke-linecap="round"/>')
    return x0 - 12, x0 + w + 12


def phone_tablet(d, cx, cy):
    """A tablet with a phone in front of it."""
    tx, ty, tw, th = cx - 40, cy - 34, 56, 70
    d.add(f'<rect x="{f(tx)}" y="{f(ty)}" width="{tw}" height="{th}" rx="7" fill="{WHITE}" stroke="{INK}" stroke-width="2.5"/>')
    px, py, pw, ph = cx + 2, cy - 18, 32, 56
    d.add(f'<rect x="{f(px - 4)}" y="{f(py - 4)}" width="{pw + 8}" height="{ph + 8}" rx="9" fill="{WHITE}"/>')
    d.add(f'<rect x="{f(px)}" y="{f(py)}" width="{pw}" height="{ph}" rx="6" fill="{WHITE}" stroke="{INK}" stroke-width="2.5"/>')
    d.add(f'<path d="M{f(px + 11)} {f(py + 6)}h10" stroke="{INK}" stroke-width="2.5" stroke-linecap="round"/>')
    return tx, px + pw


def person_icon(d, cx, cy, s=1.0, color=INK):
    """Head and shoulders."""
    r = 11 * s
    d.add(f'<circle cx="{f(cx)}" cy="{f(cy - 14 * s)}" r="{f(r)}" fill="{color}"/>')
    d.add(f'<path d="M{f(cx - 22 * s)} {f(cy + 26 * s)}v-6a{f(16 * s)} {f(16 * s)} 0 0 1 {f(16 * s)} {f(-16 * s)}'
          f'h{f(12 * s)}a{f(16 * s)} {f(16 * s)} 0 0 1 {f(16 * s)} {f(16 * s)}v6z" fill="{color}"/>')


def globe(d, cx, cy, r=18, color=PETROL):
    s = f'stroke="{color}" stroke-width="2.5" fill="none"'
    d.add(f'<circle cx="{f(cx)}" cy="{f(cy)}" r="{r}" {s}/>')
    d.add(f'<ellipse cx="{f(cx)}" cy="{f(cy)}" rx="{f(r * 0.45)}" ry="{r}" {s}/>')
    d.add(f'<path d="M{f(cx - r)} {f(cy)}H{f(cx + r)}M{f(cx - r * 0.86)} {f(cy - r * 0.5)}H{f(cx + r * 0.86)}'
          f'M{f(cx - r * 0.86)} {f(cy + r * 0.5)}H{f(cx + r * 0.86)}" {s}/>')


SOLE = [(1, -31), (7, -29), (10, -22), (10.5, -13), (8.5, -3), (7, 7), (7.5, 16), (5.5, 23), (0, 26),
        (-5.5, 23), (-7, 16), (-6, 8), (-4.5, 0), (-6.5, -8), (-9.5, -16), (-9, -24), (-5, -29.5)]


def _closed_spline(pts):
    n = len(pts)
    out = [f'M{f(pts[0][0])} {f(pts[0][1])}']
    for i in range(n):
        p0, p1, p2, p3 = pts[i - 1], pts[i], pts[(i + 1) % n], pts[(i + 2) % n]
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        out.append(f'C{f(c1[0])} {f(c1[1])} {f(c2[0])} {f(c2[1])} {f(p2[0])} {f(p2[1])}')
    return ''.join(out) + 'Z'


def footprint(d, cx, cy, side='left', color=CITRON, scale=1.0, opacity=None):
    """A shoe sole seen from above, toes up; the arch is on the inner side of each foot."""
    m = -1 if side == 'left' else 1
    pts = [(cx + m * x * scale, cy + y * scale) for x, y in SOLE]
    op = f' opacity="{opacity}"' if opacity else ''
    d.add(f'<path d="{_closed_spline(pts)}" fill="{color}"{op}/>')


def weight(d, cx, base, w=78, h=44):
    """A reference weight: a trapezoid body with a ring handle."""
    top_w = w * 0.62
    d.add(f'<circle cx="{f(cx)}" cy="{f(base - h - 7)}" r="10" fill="none" stroke="{INK}" stroke-width="3"/>')
    d.add(f'<path d="M{f(cx - w / 2)} {f(base)}L{f(cx - top_w / 2)} {f(base - h)}H{f(cx + top_w / 2)}'
          f'L{f(cx + w / 2)} {f(base)}Z" fill="{INK}" stroke="{INK}" stroke-width="3" stroke-linejoin="round"/>')


def readout(d, cx, cy, content, w=124, h=62):
    d.add(f'<rect x="{f(cx - w / 2)}" y="{f(cy - h / 2)}" width="{w}" height="{h}" rx="8" fill="{WHITE}" '
          f'stroke="{INK}" stroke-width="2.5"/>')
    content(cx, cy)


def check(d, cx, cy, s=1.0, color=PETROL):
    d.add(f'<path d="M{f(cx - 13 * s)} {f(cy)}l{f(9 * s)} {f(9 * s)}l{f(17 * s)} {f(-19 * s)}" stroke="{color}" '
          f'stroke-width="{f(4.5 * s)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')


# ---- 1. connect the plates -------------------------------------------------------------------
T_CONNECT = {
    'en': dict(title='How the plates, the FDT and your device connect', p='Plate', only=['Only plate 1 connects', 'to the FDT'],
               cable='Shielded network cable (RJ45)', usb='USB-C', bt='Bluetooth', computer='Computer', orr='or',
               phone=['Phone or tablet']),
    'de': dict(title='So werden Platten, FDT und Gerät verbunden', p='Platte', only=['Nur Platte 1 wird mit', 'dem FDT verbunden'],
               cable='Geschirmtes Netzwerkkabel (RJ45)', usb='USB-C', bt='Bluetooth', computer='Computer', orr='oder',
               phone=['Telefon oder', 'Tablet']),
    'es': dict(title='Cómo se conectan las plataformas, el FDT y tu dispositivo', p='Plataforma', only=['Al FDT solo se conecta', 'la plataforma 1'],
               cable='Cable de red apantallado (RJ45)', usb='USB-C', bt='Bluetooth', computer='Ordenador', orr='o',
               phone=['Móvil o tablet']),
}


def connect(lang):
    t = T_CONNECT[lang]
    d = Doc(W, 438, t['title'], lang)
    pw, ph, py = 132, 77, 44
    xs = [44, 294, 544]
    for i, x in enumerate(xs):
        plate_top(d, x, py, pw, ph, f"{t['p']} {i + 1}", ghost=(i == 2))
    my = py + ph / 2
    # the chain: each plate to the one before it
    cable(d, [(xs[0] + pw + 5, my), (xs[1] - 5, my)])
    plug(d, xs[0] + pw + 5, my)
    plug(d, xs[1] - 5, my)
    cable(d, [(xs[1] + pw + 5, my), (xs[2] - 5, my)], dash='7 7')
    plug(d, xs[1] + pw + 5, my)

    # plate 1 down to the FDT
    fcx, ftop = 110, 250
    # the FDT is taller here so both device cables leave its side
    cx1 = 82
    cable(d, [(cx1, py + ph + 5), (cx1, ftop - 5)])
    plug(d, cx1, py + ph + 5)
    plug(d, cx1, ftop - 5)
    fdt(d, fcx, ftop, h=140)
    d.lines(104, 164, t['only'], 'cap', anchor='start', lh=27)
    d.text(104, 220, t['cable'], 'small', anchor='start')

    # FDT to the computer (USB-C) or to a phone or tablet (Bluetooth)
    ly1, ly2 = 282, 372
    right = fcx + 48
    dcx = 446
    lx0, lx1 = laptop(d, dcx, ly1)
    cable(d, [(right + 5, ly1), (lx0 - 10, ly1)])
    plug(d, right + 5, ly1)
    tx0, tx1 = phone_tablet(d, dcx + 4, ly2)
    # Bluetooth leaves the FDT low on its side and runs level to the phone or tablet
    cable(d, [(right + 5, ly2), (tx0 - 12, ly2)], dash='2 8')
    d.text((right + lx0) / 2, ly1 - 12, t['usb'], 'tag')
    d.text((right + tx0) / 2, ly2 - 12, t['bt'], 'tag')
    lx = 532
    d.text(lx, ly1 + 7, t['computer'], 'cap', anchor='start')
    d.text(lx, (ly1 + ly2) / 2 + 6, t['orr'], 'small', anchor='start')
    d.lines(lx, ly2 + 7 - (len(t['phone']) - 1) * 13, t['phone'], 'cap', anchor='start', lh=26)
    return d


# ---- 2. plate layouts --------------------------------------------------------------------------
T_LAYOUT = {
    'en': dict(title='Two plate layouts, seen from above', a='Side by side', a2='Jumps, balance, sit to stand',
               b='Staggered', b2='Walking over the plates', same=['Symbols point', 'the same way'],
               gap='Small gap', walk='Walking direction', note='Left and right are set in the software, not by the plates.'),
    'de': dict(title='Zwei Plattenanordnungen, von oben gesehen', a='Nebeneinander', a2='Sprünge, Gleichgewicht, Aufstehen',
               b='Versetzt', b2='Über die Platten gehen', same=['Symbole zeigen in', 'dieselbe Richtung'],
               gap='Kleiner Abstand', walk='Gehrichtung', note='Links und rechts legen Sie in der Software fest, nicht an den Platten.'),
    'es': dict(title='Dos disposiciones de las plataformas, vistas desde arriba', a='Una al lado de la otra', a2='Saltos, equilibrio, levantarse',
               b='Escalonadas', b2='Caminar sobre ellas', same=['Símbolos en el', 'mismo sentido'],
               gap='Poca separación', walk='Sentido al andar', note='Izquierda y derecha se eligen en el software, no en las plataformas.'),
}


def layouts(lang):
    t = T_LAYOUT[lang]
    d = Doc(W, 464, t['title'], lang)
    ca, cb = 188, 532
    d.add(f'<path d="M360 36V396" stroke="{BORDER}" stroke-width="2"/>')
    d.text(ca, 52, t['a'], 'head')
    d.text(ca, 80, t['a2'], 'capm')
    d.text(cb, 52, t['b'], 'head')
    d.text(cb, 80, t['b2'], 'capm')
    pw, ph = 70, 120

    # A: side by side, one foot on each plate
    ay = 196
    gap = 12
    x1, x2 = ca - pw - gap / 2, ca + gap / 2
    for i, x in enumerate((x1, x2)):
        plate_top(d, x, ay, pw, ph, mark_rot=-90, num=i + 1)
    footprint(d, x1 + pw / 2 + 3, ay + 58, 'left', scale=0.92)
    footprint(d, x2 + pw / 2 - 3, ay + 58, 'right', scale=0.92)
    # annotations
    d.lines(ca, 140, t['same'], 'small', lh=24)
    d.add(f'<path d="M{f(ca)} {f(ay + ph - 26)}V{f(ay + ph + 24)}" stroke="{CONTROL}" stroke-width="2" '
          f'stroke-linecap="round"/>')
    d.text(ca, ay + ph + 50, t['gap'], 'small')

    # B: staggered for walking: plate 1 left of the walking line, plate 2 right of it, one step further on
    by = 114
    plate_top(d, cb - pw - 2, by + ph + gap, pw, ph, mark_rot=-90, num=1)
    plate_top(d, cb + 2, by, pw, ph, mark_rot=-90, num=2)
    d.add(f'<path d="M{f(cb)} {f(by - 6)}V{f(by + 2 * ph + gap + 6)}" stroke="{CONTROL}" stroke-width="2" '
          f'stroke-dasharray="6 6"/>')
    footprint(d, cb - 20, by + ph + gap + 58, 'left', scale=0.92)
    footprint(d, cb + 20, by + 58, 'right', scale=0.92)
    ax = cb + 104
    arrow(d, ax, by + 2 * ph + gap, ax, by + 4, color=PETROL, w=3, head=10)
    d.text(ax, by + 2 * ph + gap + 30, t['walk'], 'small')

    d.text(360, 436, t['note'], 'capm')
    return d


# ---- 3. zero vs calibration -------------------------------------------------------------------
T_ZERO = {
    'en': dict(title='Zero and calibration', z='Zero (tare)', c='Calibration', zwho=['You, before', 'each session'],
               zhow='Plates empty, takes seconds', cwho=['Movetrics, with', 'reference weights'],
               chow='Or you, with your body weight'),
    'de': dict(title='Nullabgleich und Kalibrierung', z='Nullabgleich', c='Kalibrierung', zwho=['Sie, vor jeder', 'Messung'],
               zhow='Platten leer, dauert Sekunden', cwho=['Movetrics, mit', 'Referenzgewichten'],
               chow='Oder Sie, mit Ihrem Körpergewicht'),
    'es': dict(title='Puesta a cero y calibración', z='Puesta a cero', c='Calibración', zwho=['Tú, antes de', 'cada sesión'],
               zhow='Sin nada encima, en segundos', cwho=['Movetrics, con', 'pesas de referencia'],
               chow='O tú, con tu peso corporal'),
}


def zero_cal(lang):
    t = T_ZERO[lang]
    d = Doc(W, 392, t['title'], lang)
    ca, cb = 188, 532
    d.add(f'<path d="M360 36V360" stroke="{BORDER}" stroke-width="2"/>')
    fy = 234
    for c, head in ((ca, t['z']), (cb, t['c'])):
        d.text(c, 52, head, 'head')
        floor(d, c - 120, c + 120, fy)
        d.add(f'<rect x="{f(c - 80)}" y="{f(fy - 12)}" width="160" height="12" rx="3" fill="{INK}"/>')

    # zero: empty plates, the reading is set to 0
    readout(d, ca, 116, lambda x, y: d.text(x, y + 11, '0 N', 'mono'))
    dots = f'stroke="{CONTROL}" stroke-width="2.5" stroke-dasharray="0.1 7" stroke-linecap="round"'
    d.add(f'<path d="M{ca} 157V{fy - 22}" {dots}/>')
    # calibration: a known load, the reading must match it
    weight(d, cb, fy - 12)
    readout(d, cb, 116, lambda x, y: check(d, x, y))
    d.add(f'<path d="M{cb} 157V{fy - 80}" {dots}/>')

    d.lines(ca, fy + 46, t['zwho'], 'cap', lh=27)
    d.text(ca, fy + 106, t['zhow'], 'small')
    d.lines(cb, fy + 46, t['cwho'], 'cap', lh=27)
    d.text(cb, fy + 106, t['chow'], 'small')
    return d


# ---- 4. Studio overview ------------------------------------------------------------------------
T_OVERVIEW = {
    'en': dict(title='Movetrics Studio: the parts and the path', plates='Plates', fdt='FDT', pc='Windows computer',
               studio='MOVETRICS STUDIO', tabs=[('Home', 'Choose'), ('Measure', 'Record'), ('View', 'Check'),
                                                ('Report', 'Save')]),
    'de': dict(title='Movetrics Studio: die Teile und der Ablauf', plates='Platten', fdt='FDT', pc='Windows-Computer',
               studio='MOVETRICS STUDIO', tabs=[('Home', 'Auswählen'), ('Measure', 'Messen'), ('View', 'Prüfen'),
                                                ('Report', 'Speichern')]),
    'es': dict(title='Movetrics Studio: las partes y el recorrido', plates='Plataformas', fdt='FDT', pc='Ordenador Windows',
               studio='MOVETRICS STUDIO', tabs=[('Home', 'Elegir'), ('Measure', 'Grabar'), ('View', 'Revisar'),
                                                ('Report', 'Guardar')]),
}


def overview(lang):
    t = T_OVERVIEW[lang]
    d = Doc(W, 388, t['title'], lang)
    # hardware row
    cy = 96
    pw, ph = 40, 68
    px = 70
    plate_top(d, px, cy - ph / 2, pw, ph)
    plate_top(d, px + pw + 8, cy - ph / 2, pw, ph)
    fcx = 344
    fdt(d, fcx, cy - 46, w=84, h=88, label='')
    lx0, lx1 = laptop(d, 590, cy + 2, w=100)
    cable(d, [(px + 2 * pw + 8 + 6, cy), (fcx - 42 - 6, cy)])
    plug(d, px + 2 * pw + 8 + 6, cy)
    plug(d, fcx - 42 - 6, cy)
    cable(d, [(fcx + 42 + 6, cy), (lx0 - 10, cy)])
    plug(d, fcx + 42 + 6, cy)
    ly = 176
    d.text(px + pw + 4, ly, t['plates'], 'cap')
    d.text(fcx, ly, t['fdt'], 'cap')
    d.text(590, ly, t['pc'], 'cap')

    # the Studio path
    top = 214
    d.add(f'<rect x="24" y="{top}" width="672" height="146" rx="8" fill="{BG}" stroke="{BORDER}" stroke-width="1.5"/>')
    d.text(48, top + 34, t['studio'], 'eyebrow', anchor='start')
    n = len(t['tabs'])
    col = 624 / n
    for i, (tab, act) in enumerate(t['tabs']):
        cx = 48 + col * (i + 0.5)
        w = chip(d, cx, top + 78, tab, 'chip', fill=WHITE, stroke=BORDER, h=40, pad=16)
        d.text(cx, top + 124, act, 'capm')
        if i < n - 1:
            nx = 48 + col * (i + 1.5)
            arrow(d, cx + 58, top + 78, nx - 58, top + 78, color=PETROL, w=2.5, head=8)
    return d


# ---- 5. what works offline --------------------------------------------------------------------
T_OFFLINE = {
    'en': dict(title='What works offline in Movetrics Studio', off='Works offline', on='Needs internet',
               tabs=['Home', 'Database', 'Measure', 'View', 'Preferences'], gen='Generate report',
               note=['No connection? The examination stays saved. Try again later.']),
    'de': dict(title='Was in Movetrics Studio offline funktioniert', off='Funktioniert offline', on='Braucht Internet',
               tabs=['Home', 'Database', 'Measure', 'View', 'Preferences'], gen='Generate report',
               note=['Keine Verbindung? Die Messung bleibt gespeichert.', 'Versuchen Sie es später erneut.']),
    'es': dict(title='Qué funciona sin conexión en Movetrics Studio', off='Funciona sin conexión', on='Con internet',
               tabs=['Home', 'Database', 'Measure', 'View', 'Preferences'], gen='Generate report',
               note=['¿Sin conexión? El examen queda guardado.', 'Inténtalo más tarde.']),
}


def offline(lang):
    t = T_OFFLINE[lang]
    note = None
    d = Doc(W, 330, t['title'], lang)
    note = t['note']
    d.h = 330 + 26 * (len(note) - 1)
    top, h = 28, 232
    # offline zone
    d.add(f'<rect x="24" y="{top}" width="412" height="{h}" rx="8" fill="{BG}" stroke="{BORDER}" stroke-width="1.5"/>')
    laptop(d, 230, top + 50, w=66)
    d.text(230, top + 118, t['off'], 'head')
    rows = [t['tabs'][:3], t['tabs'][3:]]
    for r, row in enumerate(rows):
        widths = [d.tw(s, 'chip') + 32 for s in row]
        total = sum(widths) + 10 * (len(row) - 1)
        x = 230 - total / 2
        for s, w in zip(row, widths):
            chip(d, x, top + 158 + r * 48, s, 'chip', fill=WHITE, stroke=BORDER, h=38, pad=16, anchor='start')
            x += w + 10
    # internet zone
    zx = 484
    d.add(f'<rect x="{zx}" y="{top}" width="{696 - zx}" height="{h}" rx="8" fill="{WHITE}" stroke="{PETROL}" '
          f'stroke-width="2" stroke-dasharray="7 6"/>')
    zc = (zx + 696) / 2
    globe(d, zc, top + 50, 22)
    d.text(zc, top + 118, t['on'], 'head')
    chip(d, zc, top + 172, t['gen'], 'chipw', fill=PETROL, h=44, pad=16)
    arrow(d, 446, top + h / 2, 474, top + h / 2, color=PETROL, w=3, head=9)
    d.lines(360, 302, note, 'capm', lh=26)
    return d


# ---- 6. who does what ----------------------------------------------------------------------------
T_ROLES = {
    'en': dict(title='Who does what in Studio', team='YOUR TEAM', mt='MOVETRICS',
               roles=[(['Runs', 'the test'], ['Prepares,', 'records, checks']),
                      (['Manages', 'Studio'], ['Projects,', 'Subjects, reports']),
                      (['Practitioner'], ['Reviews results', 'before explaining']),
                      (['Movetrics'], ['Calibration,', 'licences,', 'firmware'])]),
    'de': dict(title='Wer in Studio was macht', team='IHR TEAM', mt='MOVETRICS',
               roles=[(['Führt den', 'Test durch'], ['Vorbereiten,', 'messen, prüfen']),
                      (['Betreut', 'Studio'], ['Projekte,', 'Subjects, Berichte']),
                      (['Fachperson'], ['Prüft Ergebnisse', 'vor dem Erklären']),
                      (['Movetrics'], ['Kalibrierung,', 'Lizenzen,', 'Firmware'])]),
    'es': dict(title='Quién hace qué en Studio', team='TU EQUIPO', mt='MOVETRICS',
               roles=[(['Quien', 'mide'], ['Prepara, graba', 'y comprueba']),
                      (['Quien lleva', 'Studio'], ['Proyectos,', 'Subjects, informes']),
                      (['Profesional'], ['Revisa antes', 'de explicar']),
                      (['Movetrics'], ['Calibración,', 'licencias,', 'firmware'])]),
}


def roles(lang):
    t = T_ROLES[lang]
    d = Doc(W, 330, t['title'], lang)
    col = 672 / 4
    # Movetrics column on a tint, divided from the team
    mx = 24 + col * 3
    d.add(f'<rect x="{f(mx + 6)}" y="24" width="{f(col - 6)}" height="282" rx="8" fill="{SELECTED}"/>')
    d.text(24 + col * 1.5, 50, t['team'], 'eyebrow')
    d.add(f'<path d="M{f(24 + 16)} 64H{f(mx - 16)}" stroke="{BORDER}" stroke-width="2"/>')
    for i, (name, tasks) in enumerate(t['roles']):
        cx = 24 + col * (i + 0.5) + (3 if i == 3 else 0)
        if i < 3:
            person_icon(d, cx, 112, 1.15)
        else:
            d.add(f'<circle cx="{f(cx)}" cy="112" r="32" fill="{WHITE}"/>')
            mark(d, cx + 2, 112, 40, INK)
        y = d.lines(cx, 186, name, 'cap', lh=27)
        d.lines(cx, (y if len(name) > 1 else 186) + 36, tasks, 'small', lh=24)
    return d


# ---- 7. what results can and cannot tell you ------------------------------------------------------
T_RESULTS = {
    'en': dict(title='What Movetrics does, and what you do', mt='MOVETRICS', you='YOU',
               steps=[['Measures', 'forces'], ['Calculates', 'metrics'], ['Displays', 'them']],
               judge=['Interpret them,', 'with context and', 'your judgement']),
    'de': dict(title='Was Movetrics macht und was Sie machen', mt='MOVETRICS', you='SIE',
               steps=[['Misst', 'Kräfte'], ['Berechnet', 'Kennwerte'], ['Zeigt sie', 'an']],
               judge=['Bewerten sie,', 'mit Kontext und', 'Fachurteil']),
    'es': dict(title='Qué hace Movetrics y qué haces tú', mt='MOVETRICS', you='TÚ',
               steps=[['Mide', 'fuerzas'], ['Calcula', 'métricas'], ['Las', 'muestra']],
               judge=['Las interpretas,', 'con contexto y', 'criterio propio']),
}


def results(lang):
    t = T_RESULTS[lang]
    d = Doc(W, 316, t['title'], lang)
    col = 152
    yx = 24 + col * 3 + 10
    d.add(f'<rect x="{f(yx)}" y="24" width="{f(696 - yx)}" height="268" rx="8" fill="{SELECTED}"/>')
    d.text(24 + col * 1.5, 50, t['mt'], 'eyebrow')
    d.add(f'<path d="M36 64H{f(yx - 14)}" stroke="{BORDER}" stroke-width="2"/>')
    d.text((yx + 696) / 2, 50, t['you'], 'eyebrow', fill=ON_SELECTED)
    iy = 124
    cxs = [24 + col * (i + 0.5) for i in range(3)] + [(yx + 696) / 2]
    # measures: a plate with a foot on it (citron = force)
    c = cxs[0]
    d.add(f'<rect x="{f(c - 44)}" y="{iy + 14}" width="88" height="11" rx="3" fill="{INK}"/>')
    d.add(f'<rect x="{f(c - 14)}" y="{iy + 14}" width="28" height="4" rx="2" fill="{CITRON}"/>')
    arrow(d, c, iy - 30, c, iy + 6, color=INK, w=3.5, head=10)
    # calculates: a small table of values
    c = cxs[1]
    d.add(f'<rect x="{f(c - 38)}" y="{iy - 34}" width="76" height="62" rx="6" fill="{WHITE}" stroke="{INK}" stroke-width="2.5"/>')
    for k in range(3):
        yy = iy - 18 + k * 16
        d.add(f'<path d="M{f(c - 26)} {yy}h22M{f(c + 6)} {yy}h20" stroke="{CONTROL if k else INK}" '
              f'stroke-width="3.5" stroke-linecap="round"/>')
    # displays: a screen with a curve
    laptop(d, cxs[2], iy + 2, w=78)
    # you: a person
    person_icon(d, cxs[3], iy + 2, 1.15)
    for i in range(2):
        arrow(d, cxs[i] + 48, iy, cxs[i + 1] - 48, iy, color=PETROL, w=2.5, head=8)
    for i, s in enumerate(t['steps']):
        d.lines(cxs[i], 206, s, 'cap', lh=27)
    d.lines(cxs[3], 206, t['judge'], 'cap', lh=27)
    return d


DIAGRAMS = {
    'connect-plates': connect,
    'plate-layouts': layouts,
    'zero-and-calibration': zero_cal,
    'studio-overview': overview,
    'studio-offline': offline,
    'who-does-what': roles,
    'results-boundary': results,
}
