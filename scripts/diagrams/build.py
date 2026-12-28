"""Write every diagram in English, German and Spanish, then render them for review.

usage: python3 scripts/diagrams/build.py [name ...]   (needs fonttools; renders go to /tmp/diagram-renders)
"""
import os
import subprocess
import sys

import protocols

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'public', 'img', 'diagrams')
RENDERS = '/tmp/diagram-renders'

DIAGRAMS = {
    'protocol-countermovement-jump': protocols.cmj,
    'protocol-squat-jump': protocols.sj,
    'protocol-drop-jump': protocols.dj,
    'protocol-sit-to-stand': protocols.sts,
}

try:
    import scenes
    DIAGRAMS.update(scenes.DIAGRAMS)
except ImportError:
    pass
try:
    import system
    DIAGRAMS.update(system.DIAGRAMS)
except ImportError:
    pass


def main(names):
    os.makedirs(OUT, exist_ok=True)
    written = []
    for name, fn in DIAGRAMS.items():
        if names and name not in names:
            continue
        for lang in ('en', 'de', 'es'):
            path = os.path.join(OUT, f'{name}.svg' if lang == 'en' else f'{name}.{lang}.svg')
            with open(path, 'w', encoding='utf-8') as fh:
                fh.write(fn(lang).svg())
            written.append(path)
            print(f'{os.path.getsize(path) / 1024:6.1f} KB  {path}')
    here = os.path.dirname(os.path.abspath(__file__))
    subprocess.run(['node', os.path.join(here, 'render.js'), RENDERS, *written], check=True)


if __name__ == '__main__':
    main(sys.argv[1:])
