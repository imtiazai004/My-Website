/** Smaller copies of the pictures in public/work/, made by scripts/small-images.py. */
const WIDTHS = [640, 960];

/** srcSet for a picture in /work/, so phones download a copy near the size they show. */
export function workSrcSet(src: string, fullWidth: number, widths = WIDTHS) {
  const name = src.match(/^\/work\/([\w-]+)\.webp$/)?.[1];
  if (!name) return undefined;
  return [...widths.filter((w) => w < fullWidth).map((w) => `/work/small/${name}-${w}.webp ${w}w`), `${src} ${fullWidth}w`].join(', ');
}

/** Phones and tablets show these pictures across the screen; wider screens take the full one. */
export const WORK_SIZES = '(max-width: 900px) 90vw, 1400px';
