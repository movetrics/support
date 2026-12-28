"""The six measurement drawings: four jump/sit-to-stand sequences and two scenes."""
import math

import figure as fg
from figure import A, both, pose, lift
from svgdoc import (Doc, INK, MUTED, BORDER, RAISED, WHITE, PETROL, CITRON, FAR, CONTROL,
                    badge, arrow, f)

W = 720
PLATE_H = 9
PLATE_W = 68


# ---- props -------------------------------------------------------------------------

def floor(d, x1, x2, y):
    d.add(f'<path d="M{f(x1)} {f(y)}H{f(x2)}" stroke="{BORDER}" stroke-width="2" stroke-linecap="round"/>')


def plate(d, cx, fy, w=PLATE_W, contact=None):
    """A plate in profile on the floor at fy. contact: x range lit in citron where a foot presses."""
    d.add(f'<rect x="{f(cx - w / 2)}" y="{f(fy - PLATE_H)}" width="{w}" height="{PLATE_H}" rx="2.5" fill="{INK}"/>')
    if contact:
        x1, x2 = contact
        d.add(f'<rect x="{f(x1)}" y="{f(fy - PLATE_H)}" width="{f(x2 - x1)}" height="4" rx="2" fill="{CITRON}"/>')


def box(d, x1, x2, fy, h):
    d.add(f'<rect x="{f(x1)}" y="{f(fy - h)}" width="{f(x2 - x1)}" height="{f(h)}" rx="3" fill="{WHITE}" '
          f'stroke="{INK}" stroke-width="2"/>')


def chair(d, x_back, x_front, fy, seat_y):
    """Profile chair: backrest at x_back, seat to x_front, seat top at seat_y (absolute)."""
    s = f'stroke="{CONTROL}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"'
    d.add(f'<path d="M{f(x_back)} {f(seat_y - 46)}V{f(fy)}M{f(x_back)} {f(seat_y)}H{f(x_front)}V{f(fy)}" {s}/>')


def foot_contact(j, x, ground):
    """x range of the near foot in absolute coordinates."""
    return (x + j['near_heel'][0] - 5, x + j['near_toe'][0] + 5)


# ---- poses (local: ankle x = 0, sole at y = 0) -----------------------------------------
STAND = pose((-2, -94.5), 3, both(0))
DIP = pose((-31, -63), 38, both(0))
FLIGHT = lift(pose((-1, -95.5), 2, both(0), foot={'near': 48, 'far': 48}), 30)
LAND = pose((-13, -84), 15, both(0))
SQUAT = pose((-40, -55), 44, both(0))
DEEP_LAND = pose((-29, -64), 34, both(0))


# arms folded over the chest, seen from the side: upper arm down the front of the chest,
# forearm across it (foreshortened)
FOLDED = ((9, 21), (2, 12))


def hanging(hip, trunk, fwd=7):
    """Arms hanging from the shoulders, a little forward, whatever the trunk does."""
    t = math.radians(trunk)
    sx, sy = hip[0] + 42 * math.sin(t), hip[1] - 42 * math.cos(t)
    return {'near': (sx + fwd, sy + 54), 'far': (sx + fwd - 4, sy + 54)}, {'near': 'fwd', 'far': 'fwd'}


def sts_pose(hip, trunk, ankle):
    return pose(hip, trunk, both(*ankle), hand={}, armvec=FOLDED, fararm=False)


# ---- sequence layout -------------------------------------------------------------------

def sequence(lang, title, captions, frames, h=384, fy=252):
    """frames: list of callables (d, cx, fy) drawing frame i; captions: list of line lists."""
    d = Doc(W, h, title, lang)
    n = len(frames)
    col = (W - 48) / n
    for i, (fr, cap) in enumerate(zip(frames, captions)):
        cx = 24 + col * (i + 0.5)
        floor(d, cx - col / 2 + 14, cx + col / 2 - 14, fy)
        fr(d, cx, fy)
        badge(d, cx, fy + 36, i + 1)
        for line in cap:
            if d.tw(line, 'cap') > col - 14:
                print(f'  !! caption too wide ({d.tw(line, "cap"):.0f} > {col - 14:.0f}): {line}')
        d.lines(cx, fy + 80, cap, 'cap', lh=28)
    return d


def stand_on_plate(p, dx=0, cue=None, contact=True):
    def fr(d, cx, fy):
        top = fy - PLATE_H
        x = cx - 6 + dx
        j = fg.joints(p)
        on = contact and max(j['near_heel'][1], j['near_toe'][1]) > -6
        plate(d, cx, fy, contact=foot_contact(j, x, top) if on else None)
        fg.draw(d, p, x, top)
        if cue:
            cue(d, cx, fy, x, top, j)
    return fr


def cue_down(d, cx, fy, x, top, j):
    hx = x + j['hip'][0] - 22
    arrow(d, hx, top - 112, hx, top - 78)


def cue_up(d, cx, fy, x, top, j, y1=None, y2=None):
    ax = cx + 50
    arrow(d, ax, top - (y1 or 40), ax, top - (y2 or 92))


def cue_hold(d, cx, fy, x, top, j):
    # a quiet "pause" mark: two short bars
    hx = cx + 52
    y = top - 96
    for k in (0, 9):
        d.add(f'<path d="M{f(hx + k)} {f(y)}v18" stroke="{PETROL}" stroke-width="4" stroke-linecap="round"/>')


# ---- the four sequences ------------------------------------------------------------------
TEXT = {
    'cmj': {
        'en': ('Countermovement jump in four steps',
               [['Stand still'], ['Dip down', 'quickly'], ['Jump', 'straight up'], ['Land,', 'stand still']]),
        'de': ('Countermovement Jump in vier Schritten',
               [['Ruhig stehen'], ['Schnell in', 'die Knie'], ['Senkrecht', 'abspringen'], ['Landen,', 'ruhig stehen']]),
        'es': ('Salto con contramovimiento en cuatro pasos',
               [['De pie,', 'sin moverte'], ['Flexiona', 'rápido'], ['Salta en', 'vertical'], ['Aterriza,', 'no te muevas']]),
    },
    'sj': {
        'en': ('Squat jump in four steps',
               [['Stand still'], ['Squat,', 'hold still'], ['Jump,', 'no dip first'], ['Land,', 'stand still']]),
        'de': ('Squat Jump in vier Schritten',
               [['Ruhig stehen'], ['In die Hocke,', 'still halten'], ['Ohne Ausholen', 'abspringen'], ['Landen,', 'ruhig stehen']]),
        'es': ('Squat jump en cuatro pasos',
               [['De pie,', 'sin moverte'], ['En cuclillas,', 'aguanta'], ['Salta sin', 'flexionar más'], ['Aterriza,', 'no te muevas']]),
    },
    'dj': {
        'en': ('Drop jump in four steps',
               [['Stand on', 'the box'], ['Step off,', 'don’t jump up'], ['Land and', 'jump at once'], ['Land,', 'stand still']]),
        'de': ('Drop Jump in vier Schritten',
               [['Auf der Box', 'stehen'], ['Absteigen,', 'nicht springen'], ['Landen, sofort', 'abspringen'], ['Landen,', 'ruhig stehen']]),
        'es': ('Drop jump en cuatro pasos',
               [['De pie sobre', 'el cajón'], ['Da un paso,', 'sin saltar'], ['Aterriza y', 'salta ya'], ['Aterriza,', 'no te muevas']]),
    },
    'sts': {
        'en': ('Sit to stand in four steps',
               [['Sit still'], ['Lean forward'], ['Stand up', 'in one go'], ['Stand still']]),
        'de': ('Aufstehen vom Stuhl in vier Schritten',
               [['Ruhig sitzen'], ['Nach vorn', 'lehnen'], ['In einem Zug', 'aufstehen'], ['Ruhig stehen']]),
        'es': ('Levantarse de la silla en cuatro pasos',
               [['Siéntate,', 'sin moverte'], ['Inclínate', 'hacia delante'], ['Levántate', 'de una vez'], ['De pie,', 'sin moverte']]),
    },
}


def cmj(lang):
    title, caps = TEXT['cmj'][lang]
    frames = [stand_on_plate(STAND), stand_on_plate(DIP, cue=cue_down), stand_on_plate(FLIGHT, cue=cue_up),
              stand_on_plate(LAND)]
    return sequence(lang, title, caps, frames)


def sj(lang):
    title, caps = TEXT['sj'][lang]
    frames = [stand_on_plate(STAND), stand_on_plate(SQUAT, cue=cue_hold), stand_on_plate(FLIGHT, cue=cue_up),
              stand_on_plate(LAND)]
    return sequence(lang, title, caps, frames)


def dj(lang):
    title, caps = TEXT['dj'][lang]
    BOX_H = 34

    def scene(p, where, cue=None):
        def fr(d, cx, fy):
            bx1, bx2 = cx - 66, cx - 16
            pcx = cx + 30
            box(d, bx1, bx2, fy, BOX_H)
            top = fy - PLATE_H
            j = fg.joints(p)
            if where == 'box':
                plate(d, pcx, fy)
                fg.draw(d, p, (bx1 + bx2) / 2 - 7, fy - BOX_H)
            else:
                x = pcx - 6 if where == 'plate' else where(cx)
                on = where == 'plate'
                plate(d, pcx, fy, contact=foot_contact(j, x, top) if on else None)
                fg.draw(d, p, x, top)
                if cue:
                    cue(d, cx, fy, x, top, j)
        return fr

    # stepping off: trailing foot still on the box edge, leading leg reaching for the plate
    step = pose((-2, -110), 4, {'near': (20, -18), 'far': (-24, -BOX_H + PLATE_H + A)},
                foot={'near': 18, 'far': 0})

    def step_cue(d, cx, fy, x, top, j):
        pass

    def up(d, cx, fy, x, top, j):
        arrow(d, cx + 76, top - 40, cx + 76, top - 92)

    frames = [scene(STAND, 'box'), scene(step, lambda cx: cx - 4), scene(DEEP_LAND, 'plate', up),
              scene(STAND, 'plate')]
    return sequence(lang, title, caps, frames)


def sts(lang):
    title, caps = TEXT['sts'][lang]
    SEAT = 55  # seat height above the floor

    def scene(p, cue=None):
        def fr(d, cx, fy):
            pcx = cx + 24
            chair(d, cx - 62, cx - 20, fy, fy - SEAT)
            top = fy - PLATE_H
            x = pcx - 14
            j = fg.joints(p)
            plate(d, pcx, fy, contact=foot_contact(j, x, top))
            fg.draw(d, p, x, top)
            if cue:
                cue(d, cx, fy, x, top, j)
        return fr

    # local origin: ankle at x = 0 on the plate top; the seat top is SEAT - PLATE_H above it
    seat = -(SEAT - PLATE_H)
    sit = sts_pose((-31, seat - 5), 4, (2, A))
    lean = sts_pose((-31, seat - 5), 42, (2, A))
    rise = sts_pose((-10, -76), 30, (2, A))
    stand = sts_pose((0, -94.5), 3, (2, A))

    def lean_cue(d, cx, fy, x, top, j):
        hx, hy = x + j['headc'][0], top + j['headc'][1]
        d.add(f'<path d="M{f(hx - 30)} {f(hy - 26)}Q{f(hx + 4)} {f(hy - 40)} {f(hx + 22)} {f(hy - 14)}" '
              f'stroke="{PETROL}" stroke-width="3" fill="none" stroke-linecap="round"/>')
        arrow(d, hx + 14, hy - 26, hx + 22.5, hy - 13.5, head=8)

    def rise_cue(d, cx, fy, x, top, j):
        ax = cx + 70
        arrow(d, ax, top - 50, ax, top - 100)

    frames = [scene(sit), scene(lean, lean_cue), scene(rise, rise_cue), scene(stand)]
    return sequence(lang, title, caps, frames)
