"""Balance and gait: one scene each, in the same figure and plate style as the sequences."""
import math

import figure as fg
from figure import A, both, pose
from protocols import plate, floor, foot_contact, PLATE_H, W
from svgdoc import Doc, INK, MUTED, BORDER, PETROL, CITRON, CONTROL, WHITE, arrow, f

SPOT = '#8E9AAD'      # the spotter: present, but quieter than the person measured
SPOT_FAR = '#C3CBD7'


def hanging(hip, trunk, fwd=7, down=55, bend='back'):
    t = math.radians(trunk)
    sx, sy = hip[0] + 42 * math.sin(t), hip[1] - 42 * math.cos(t)
    return {'near': (sx + fwd, sy + down), 'far': (sx + fwd - 3, sy + down)}, {'near': bend, 'far': bend}


TEXT = {
    'balance': {
        'en': dict(title='Balance: the setup',
                   target=['Target at', 'eye level'],
                   person=['Stand still,', 'one foot on each plate'],
                   spotter=['Spotter,', 'off the plates']),
        'de': dict(title='Gleichgewicht: der Aufbau',
                   target=['Blickpunkt auf', 'Augenhöhe'],
                   person=['Ruhig stehen,', 'ein Fuß pro Platte'],
                   spotter=['Sicherung,', 'neben den Platten']),
        'es': dict(title='Equilibrio: la preparación',
                   target=['Punto a la altura', 'de los ojos'],
                   person=['De pie y quieto,', 'un pie por plataforma'],
                   spotter=['Persona de apoyo,', 'fuera de ellas']),
    },
    'gait': {
        'en': dict(title='Gait: walking over the plates',
                   start=['Start here'],
                   middle=['Walk normally,', 'don’t aim for the plates'],
                   end=['Keep walking', 'past the plates']),
        'de': dict(title='Gang: über die Platten gehen',
                   start=['Hier starten'],
                   middle=['Normal gehen, nicht', 'auf die Platten zielen'],
                   end=['Hinter den Platten', 'weitergehen']),
        'es': dict(title='Marcha: caminar sobre las plataformas',
                   start=['Empieza aquí'],
                   middle=['Camina normal, sin', 'apuntar a las plataformas'],
                   end=['Sigue andando', 'al pasarlas']),
    },
}


def balance(lang):
    t = TEXT['balance'][lang]
    H, FY = 352, 250
    d = Doc(W, H, t['title'], lang)
    floor(d, 40, 680, FY)
    # wall with the visual target
    wall = 640
    d.add(f'<path d="M{wall} 36V{FY}" stroke="{BORDER}" stroke-width="4" stroke-linecap="round"/>')

    pcx = 360
    top = FY - PLATE_H
    hand, elbow = hanging((-2, -94.5), 2)
    person = pose((-2, -94.5), 2, both(0), hand=hand, elbow=elbow)
    x = pcx - 6
    j = fg.joints(person)
    plate(d, pcx, FY, contact=foot_contact(j, x, top))

    # sight line from the eye to the target
    ex, ey = x + j['headc'][0] + 7, top + j['headc'][1] - 2
    d.add(f'<path d="M{f(ex + 12)} {f(ey)}H{f(wall - 16)}" stroke="{PETROL}" stroke-width="2.5" '
          f'stroke-dasharray="2 7" stroke-linecap="round"/>')
    d.add(f'<circle cx="{wall}" cy="{f(ey)}" r="12" fill="{WHITE}" stroke="{INK}" stroke-width="2.5"/>')
    d.add(f'<circle cx="{wall}" cy="{f(ey)}" r="5.5" fill="{INK}"/>')
    d.lines(wall - 26, ey - 52, t['target'], 'cap', anchor='end', lh=28)

    # spotter behind, off the plates, hands ready but not touching
    sx = pcx - 92
    sh, se = hanging((-2, -94.5), 6, fwd=24, down=44)
    spotter = pose((-2, -94.5), 6, both(0), hand=sh, elbow={'near': 'down', 'far': 'down'})
    fg.draw(d, spotter, sx, FY, color=SPOT, far=SPOT_FAR)
    fg.draw(d, person, x, top)

    d.lines(pcx, FY + 46, t['person'], 'cap', lh=28)
    d.lines(sx + 2, FY - 226, t['spotter'], 'capm', lh=26)
    return d


def walk(phase):
    """Two walking poses. phase 'double': front foot lands, back foot pushes off."""
    if phase == 'double':
        hip = (0, -86)
        ank = {'near': (38, A + 0.5), 'far': (-40, -9)}
        foot = {'near': -14, 'far': 34}
        hand = {'near': (-24, -34), 'far': (22, -36)}
    else:  # mid-swing: one leg straight under the body, the other passing
        hip = (0, -93)
        ank = {'near': (4, A), 'far': (-14, -24)}
        foot = {'near': 0, 'far': 28}
        hand = {'near': (6, -40), 'far': (-6, -40)}
    return pose(hip, 3, ank, hand=hand, elbow={'near': 'back', 'far': 'down'}, foot=foot, faroff=(0, -1))


def gait(lang):
    t = TEXT['gait'][lang]
    H, FY = 352, 238
    d = Doc(W, H, t['title'], lang)
    floor(d, 28, 692, FY)
    top = FY - PLATE_H
    pa, pb = 323, 397   # plate centres, in a line in walking direction
    p = walk('double')
    j = fg.joints(p)
    hipx = 360
    # contact of the rear (far) foot on plate A and the front (near) foot on plate B
    far_c = (hipx + j['far_heel'][0] - 4, hipx + j['far_toe'][0] + 4)
    near_c = (hipx + j['near_heel'][0] - 4, hipx + j['near_toe'][0] + 4)
    plate(d, pa, FY, contact=far_c)
    plate(d, pb, FY, contact=near_c)

    # before and after: the same person, faded, standing at the start and walking on past
    hand, elbow = hanging((-2, -94.5), 2)
    fg.draw(d, pose((-2, -94.5), 2, both(0), hand=hand, elbow=elbow), 104, FY, opacity=0.35)
    fg.draw(d, walk('double'), 600, FY, opacity=0.35)
    fg.draw(d, p, hipx, top)

    # walking direction
    arrow(d, 60, FY + 26, 660, FY + 26, color=PETROL, w=2.5, head=9)
    d.lines(104, FY + 66, t['start'], 'cap', lh=28)
    d.lines(360, FY + 66, t['middle'], 'cap', lh=28)
    d.lines(600, FY + 66, t['end'], 'cap', lh=28)
    return d


DIAGRAMS = {
    'protocol-balance': balance,
    'protocol-gait': gait,
}
