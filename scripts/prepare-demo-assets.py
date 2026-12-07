"""Create lightweight abstract development assets; no real people/photos."""
from pathlib import Path
from html import escape

out = Path(__file__).resolve().parents[1] / 'public/assets/demo'
out.mkdir(parents=True, exist_ok=True)
palettes = ['#101b20', '#191b20', '#111a1b', '#191b1e']

def write(name, kind, number, title, portrait=False):
    w, h = (640, 800) if portrait else (1600, 1000)
    bg = palettes[(number - 1) % len(palettes)]
    label = f'{kind.upper()} / {number:02d}'
    lines = title.split('|')
    title_svg = ''.join(f'<text x="80" y="{h * .55 + i * 125:.0f}" fill="#e3e9eb" font-family="Arial,sans-serif" font-size="112" font-weight="600" letter-spacing="-5">{escape(line)}</text>' for i, line in enumerate(lines))
    if portrait:
        title_svg = f'<text x="52" y="520" fill="none" stroke="#667b85" stroke-width="2" font-family="monospace" font-size="350" letter-spacing="-30">{number:02d}</text>'
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">
<title>{escape(label)}</title>
<rect width="{w}" height="{h}" fill="{bg}"/>
<defs><pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse"><path d="M 80 0 H 0 V 80" fill="none" stroke="#e3e9eb" stroke-opacity=".045"/></pattern></defs>
<rect width="{w}" height="{h}" fill="url(#grid)"/>
<path d="M 40 80 V 40 H 80 M {w-80} 40 H {w-40} V 80 M 40 {h-80} V {h-40} H 80 M {w-80} {h-40} H {w-40} V {h-80}" fill="none" stroke="#71848d" stroke-width="2"/>
<text x="{52 if portrait else 80}" y="{105 if portrait else 130}" fill="#00bfff" font-family="monospace" font-size="{24 if portrait else 32}" letter-spacing="1">{label}</text>
{title_svg}
<path d="M {52 if portrait else 80} {h-160} H {w-80}" stroke="#00bfff" stroke-opacity=".45"/>
</svg>'''
    (out / f'{name}.svg').write_text(svg)

for i in range(1, 11):
    write(f'portrait-{i:02d}', 'portrait', i, '', True)
for i, title in enumerate(['BUILD|NIGHT', 'WEB / FIRST|PRINCIPLES', 'DEBUG|DERBY', 'SYSTEMS|AFTER HOURS', 'HARDWARE /|SOFTWARE', 'OPEN SOURCE|SATURDAY', 'CAMPUS|COMPUTE', 'PROTOTYPE|WEEKEND'], 1):
    write(f'event-{i:02d}', 'event', i, title)
for i, title in enumerate(['THE FIRST|WHITEBOARD', 'ROOM FOR|QUESTIONS'], 1):
    write(f'history-{i:02d}', 'timeline', i, title)
for i, title in enumerate(['CAMPUS|ATLAS', 'SMALL MODELS /|USEFUL ANSWERS', 'PACKET|SPRINT'], 1):
    write(f'work-{i:02d}', 'work', i, title)
for i, title in enumerate(['BUILD /|REVIEW', 'IN THE|WORKSHOP', 'SHOW /|TELL'], 1):
    write(f'gallery-{i:02d}', 'gallery', i, title)
print(f'Created {len(list(out.glob("*.svg")))} demo SVG assets in {out}')
