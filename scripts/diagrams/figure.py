"""One figure for every movement drawing: a profile pictogram facing right.

Same segment lengths, stroke widths and colours in every pose, so the six protocol
drawings read as one family. Poses are given as hip, ankle and hand positions plus a
trunk angle; knees and elbows are solved with two-link inverse kinematics.
Local coordinates: x forward (right), y down, ground at y = 0.
"""
import math

from svgdoc import INK, FAR, f

L = dict(shin=44, thigh=45, trunk=48, gap=4.5, head=12, ua=28, fa=29, heel=4, toe=15, ankle=6.5)
LIMB = 9
TRUNK = 14


def _ik(base, target, l1, l2, prefer):
    bx, by = base
    tx, ty = target
    d0 = math.hypot(tx - bx, ty - by)
    d = min(max(d0, abs(l1 - l2) + 1e-3), (l1 + l2) * 0.9995)
    ang = math.atan2(ty - by, tx - bx)
    a = math.acos(max(-1, min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))))
    cands = [(bx + l1 * math.cos(ang + s * a), by + l1 * math.sin(ang + s * a)) for s in (1, -1)]
    j = max(cands, key=lambda p: (p[0] - bx) * prefer[0] + (p[1] - by) * prefer[1])
    ex, ey = tx - j[0], ty - j[1]
    n = math.hypot(ex, ey) or 1
    end = (j[0] + l2 * ex / n, j[1] + l2 * ey / n)
    return j, end


def _rot(p, deg):
    r = math.radians(deg)
    return (p[0] * math.cos(r) - p[1] * math.sin(r), p[0] * math.sin(r) + p[1] * math.cos(r))


def _pl(pts):
    return 'M' + 'L'.join(f'{f(x)} {f(y)}' for x, y in pts)


def joints(p):
    hip = p['hip']
    t = math.radians(p.get('trunk', 0))
    up = (math.sin(t), -math.cos(t))
    neck = (hip[0] + L['trunk'] * up[0], hip[1] + L['trunk'] * up[1])
    sh = (hip[0] + (L['trunk'] - 6) * up[0], hip[1] + (L['trunk'] - 6) * up[1])
    th = math.radians(p.get('trunk', 0) * 0.55 + p.get('head', 0))
    hup = (math.sin(th), -math.cos(th))
    head = (neck[0] + (L['gap'] + L['head']) * hup[0], neck[1] + (L['gap'] + L['head']) * hup[1])
    out = {'hip': hip, 'neck': neck, 'sh': sh, 'headc': head}
    for side in ('near', 'far'):
        ank = p['ankle'][side]
        knee, ank2 = _ik(hip, ank, L['thigh'], L['shin'], (1, 0))
        out[side + '_knee'], out[side + '_ankle'] = knee, ank2
        fa = p.get('foot', {}).get(side, 0)
        out[side + '_heel'] = tuple(a + b for a, b in zip(ank2, _rot((-L['heel'], 2), fa)))
        out[side + '_toe'] = tuple(a + b for a, b in zip(ank2, _rot((L['toe'], 2), fa)))
        if p.get('armvec'):
            # arm given as (elbow, hand) offsets in the trunk frame: x forward, y down
            (ex, ey), (hx, hy) = p['armvec']
            tr = p.get('trunk', 0)
            e = _rot((ex, ey), tr)
            h = _rot((hx, hy), tr)
            out[side + '_elbow'] = (sh[0] + e[0], sh[1] + e[1])
            out[side + '_hand'] = (sh[0] + h[0], sh[1] + h[1])
            continue
        hand = p['hand'][side]
        pref = p.get('elbow', {}).get(side, 'back')
        pv = {'back': (-1, 0.15), 'fwd': (1, 0), 'down': (0, 1), 'out': (-1, -0.2)}[pref]
        k = p.get('armscale', 1.0)
        elb, hand2 = _ik(sh, hand, L['ua'] * k, L['fa'] * k, pv)
        out[side + '_elbow'], out[side + '_hand'] = elb, hand2
    return out


def draw(d, p, x, ground, color=INK, far=FAR, scale=1.0, opacity=None):
    """Draw pose p with its local origin at (x, ground)."""
    j = joints(p)
    op = f' opacity="{opacity}"' if opacity else ''
    g = [f'<g transform="translate({f(x)} {f(ground)})' + (f' scale({scale})' if scale != 1 else '') + f'"{op} '
         f'fill="none" stroke-linecap="round" stroke-linejoin="round">']
    off = p.get('faroff', (-3, -1))

    def sh(pt):
        return (pt[0] + off[0], pt[1] + off[1])

    # far side first, in the lighter tint
    if p.get('fararm', True):
        g.append(f'<path d="{_pl([sh(j["sh"]), sh(j["far_elbow"]), sh(j["far_hand"])])}" stroke="{far}" stroke-width="{LIMB}"/>')
    g.append(f'<path d="{_pl([sh(j["hip"]), sh(j["far_knee"]), sh(j["far_ankle"])])}" stroke="{far}" stroke-width="{LIMB}"/>')
    g.append(f'<path d="{_pl([sh(j["far_heel"]), sh(j["far_toe"])])}" stroke="{far}" stroke-width="{LIMB}"/>')
    # near side and body
    g.append(f'<path d="{_pl([j["hip"], j["neck"]])}" stroke="{color}" stroke-width="{TRUNK}"/>')
    g.append(f'<circle cx="{f(j["headc"][0])}" cy="{f(j["headc"][1])}" r="{L["head"]}" fill="{color}" stroke="none"/>')
    g.append(f'<path d="{_pl([j["hip"], j["near_knee"], j["near_ankle"]])}" stroke="{color}" stroke-width="{LIMB}"/>')
    g.append(f'<path d="{_pl([j["near_heel"], j["near_toe"]])}" stroke="{color}" stroke-width="{LIMB}"/>')
    g.append(f'<path d="{_pl([j["sh"], j["near_elbow"], j["near_hand"]])}" stroke="{color}" stroke-width="{LIMB}"/>')
    g.append('</g>')
    d.add(''.join(g))
    return j


def bbox(p):
    j = joints(p)
    pts = [v for k, v in j.items() if isinstance(v, tuple)]
    r = L['head']
    xs = [q[0] for q in pts] + [j['headc'][0] - r, j['headc'][0] + r]
    ys = [q[1] for q in pts] + [j['headc'][1] - r]
    return min(xs), min(ys), max(xs), max(ys)


# ---- pose helpers ----------------------------------------------------------------
A = -L['ankle']  # ankle height for a flat foot on the ground


def both(x, y=A):
    return {'near': (x, y), 'far': (x, y)}


def hips_hands(hip, trunk):
    """Hands on hips: hand on the side of the waist, elbow out (seen from the side: a little behind)."""
    t = math.radians(trunk)
    hx, hy = hip[0] + 10 * math.sin(t) + 1, hip[1] - 10 * math.cos(t)
    return {'near': (hx, hy), 'far': (hx - 2, hy)}, {'near': 'back', 'far': 'back'}


def lift(p, dy):
    """Move a whole pose up by dy (flight)."""
    q = dict(p)
    q['hip'] = (p['hip'][0], p['hip'][1] - dy)
    q['ankle'] = {k: (v[0], v[1] - dy) for k, v in p['ankle'].items()}
    if p.get('hand'):
        q['hand'] = {k: (v[0], v[1] - dy) for k, v in p['hand'].items()}
    return q


def pose(hip, trunk, ankle, hand=None, elbow=None, foot=None, head=0, faroff=(-3, -1), **kw):
    extra = {}
    if hand is None and 'armvec' not in kw:
        hand, elbow = hips_hands(hip, trunk)
        extra = {'armscale': 0.74, 'fararm': False}
    d = dict(hip=hip, trunk=trunk, ankle=ankle, hand=hand, elbow=elbow or {}, foot=foot or {}, head=head,
             faroff=faroff)
    d.update(extra)
    d.update(kw)
    return d
