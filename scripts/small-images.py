"""Makes the smaller copies of public/work/*.webp that phones download (see src/lib/images.ts).

Run after adding or replacing a picture there:  python3 scripts/small-images.py
Needs Pillow. The sizes must match src/lib/images.ts.
"""
from pathlib import Path
from PIL import Image

WORK = Path(__file__).resolve().parent.parent / 'public' / 'work'
SMALL = WORK / 'small'
SMALL.mkdir(exist_ok=True)

for src in sorted(WORK.glob('*.webp')):
    if src.name.startswith(('hero-', 'service-')):
        continue
    img = Image.open(src).convert('RGB')
    for width in ([540] if src.name.startswith('card-') else [640, 960]):
        if width >= img.width:
            continue
        height = round(img.height * width / img.width)
        img.resize((width, height), Image.LANCZOS).save(SMALL / f'{src.stem}-{width}.webp', quality=78, method=6)
