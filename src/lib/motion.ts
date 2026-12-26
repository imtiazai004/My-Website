/**
 * All page motion lives here. Rules:
 * - Content is always in the HTML and visible by default. Nothing waits for a
 *   script to appear, so crawlers and slow phones see the full page.
 * - Only transform, opacity and clip-path are animated.
 * - prefers-reduced-motion turns everything off.
 */
const EASE = 'cubic-bezier(.16,1,.3,1)';
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function play(el: Element, frames: Keyframe[], duration: number, delay = 0) {
  return el.animate(frames, { duration, delay, easing: EASE, fill: 'backwards' });
}

function riseWords(el: Element) {
  el.querySelectorAll('.w > span').forEach((s, i) =>
    play(s, [{ transform: 'translateY(125%) rotate(7deg)' }, { transform: 'none' }], 950, i * 55));
}

function countUp(el: HTMLElement) {
  const end = Number(el.dataset.count);
  const suffix = el.dataset.suffix ?? '';
  const t0 = performance.now();
  const tick = (t: number) => {
    const k = clamp((t - t0) / 1500);
    el.textContent = Math.round(end * (1 - Math.pow(1 - k, 4))) + suffix;
    if (k < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function enter(el: HTMLElement) {
  if (el.querySelector(':scope > .w')) return riseWords(el);
  if (el.dataset.count) return countUp(el);
  if (el.classList.contains('shot'))
    return play(el, [{ clipPath: 'inset(100% 0 0 0 round 22px)' }, { clipPath: 'inset(0 round 22px)' }], 1200);
  const siblings = [...(el.parentElement?.children ?? [])].filter((x) => x.hasAttribute('data-up'));
  play(el, [{ opacity: 0, transform: 'translateY(44px)' }, { opacity: 1, transform: 'none' }], 900, (siblings.indexOf(el) % 4) * 80);
}

const TARGETS = '[data-up], .shot, [data-count], h1:has(> .w), h2:has(> .w)';

/** Starts motion for the whole app. Returns a cleanup function. */
export function startMotion(): () => void {
  if (prefersStill()) return () => {};
  const seen = new WeakSet<Element>();
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      io.unobserve(e.target);
      enter(e.target as HTMLElement);
    }
  });

  // Nodes used by the scroll loop, refreshed whenever the page content changes.
  let shots: HTMLElement[] = [], glow: HTMLElement[] = [], steps: HTMLElement[] = [], lit: HTMLElement[] = [], stack: HTMLElement[] = [];
  let marquee: HTMLElement | null = null, art: SVGElement | null = null, heroText: HTMLElement | null = null;
  let cta: HTMLElement | null = null, big: HTMLElement | null = null;
  const scan = () => {
    document.querySelectorAll<HTMLElement>(TARGETS).forEach((el) => {
      if (seen.has(el)) return;
      seen.add(el);
      const top = el.getBoundingClientRect().top;
      if (el.tagName === 'H1') riseWords(el);
      else if (top > window.innerHeight * 0.92) io.observe(el);
    });
    shots = [...document.querySelectorAll<HTMLElement>('.shot[data-drift]')];
    glow = [...document.querySelectorAll<HTMLElement>('.glow i')];
    steps = [...document.querySelectorAll<HTMLElement>('.steps li')];
    lit = [...document.querySelectorAll<HTMLElement>('.lit span')];
    stack = [...document.querySelectorAll<HTMLElement>('.stack > li')];
    marquee = document.querySelector('.mq > div');
    art = document.querySelector('.art svg');
    heroText = document.querySelector('.hero .t');
    cta = document.querySelector('.cta');
    big = document.querySelector('.site-foot .big');
  };
  scan();
  let queued = false;
  const mo = new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; scan(); });
  });
  mo.observe(document.getElementById('root')!, { childList: true, subtree: true });

  let mx = 0, my = 0, gx = 0, gy = 0, x = 0, v = 0, ly = window.scrollY, lt = 0, raf = 0;
  const loop = (t: number) => {
    const dt = Math.min(50, t - lt); lt = t;
    const y = window.scrollY, H = window.innerHeight;
    v += (y - ly - v) * 0.12; ly = y;
    if (glow.length === 2 && y < H * 1.2) {
      gx += (mx - gx) * 0.05; gy += (my - gy) * 0.05;
      const s = t / 4000;
      glow[0].style.transform = `translate(${gx * 90 + Math.sin(s) * 50}px,${gy * 70 + Math.cos(s) * 40}px)`;
      glow[1].style.transform = `translate(${gx * -110 + Math.cos(s) * 60}px,${gy * -80 + Math.sin(s) * 50}px)`;
      if (art) art.style.transform = `translateX(-50%) translate(${gx * -14}px,${y * 0.14 + gy * -10}px) rotate(${y * 0.012}deg)`;
      if (heroText) heroText.style.transform = window.innerWidth > 900 ? `translateY(${y * 0.22}px)` : '';
    }
    if (marquee) {
      const w = marquee.scrollWidth / 3 || 1;
      x = (x + dt * 0.06 + Math.abs(v) * 0.9) % w;
      marquee.style.transform = `translateX(${-x}px) skewX(${clamp(-v * 0.25, -9, 9)}deg)`;
    }
    for (const s of shots) {
      const b = s.getBoundingClientRect();
      if (b.bottom < 0 || b.top > H) continue;
      const k = clamp((b.top + b.height) / (H + b.height));
      s.style.setProperty('--py', s.classList.contains('fx') ? `${(k - 0.5) * 60}px` : `${-(1 - k) * 12}%`);
    }
    steps.forEach((s, i) => {
      const b = s.getBoundingClientRect();
      if (b.top < H && b.bottom > 0) s.style.setProperty('--p', String(clamp((H * 0.88 - b.top) / (H * 0.3) - (window.innerWidth > 620 ? i * 0.26 : 0))));
    });
    // A pinned service card shrinks back as the next one slides over it.
    stack.forEach((li, i) => {
      const b = li.getBoundingClientRect(), next = stack[i + 1]?.getBoundingClientRect();
      if (!next || b.top > H || next.bottom < 0) return;
      const covered = window.innerWidth > 900 ? clamp((b.bottom - next.top) / b.height) : 0;
      li.style.setProperty('--s', String(1 - covered * 0.07));
    });
    if (lit.length) {
      const b = lit[0].getBoundingClientRect();
      if (b.top < H && b.bottom > -300) {
        const k = clamp((H * 0.92 - b.top) / (H * 0.5)) * lit.length;
        lit.forEach((e, i) => e.style.setProperty('--o', String(clamp(k - i, 0.22, 1))));
      }
    }
    if (cta) {
      const b = cta.getBoundingClientRect();
      if (b.top < H && b.bottom > 0) {
        const k = 1 - clamp((H - b.top) / (H * 0.6));
        cta.style.setProperty('--cx', `${k * 7}vw`);
        cta.style.setProperty('--cr', `${k * 60}px`);
      }
    }
    if (big?.parentElement) {
      const b = big.parentElement.getBoundingClientRect();
      if (b.top < H) big.style.transform = `translateY(${(1 - clamp((H - b.top) / Math.max(1, b.height))) * 60}px)`;
    }
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);

  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  let leaning: HTMLElement | null = null;
  const move = (e: PointerEvent) => {
    mx = e.clientX / window.innerWidth - 0.5;
    my = e.clientY / window.innerHeight - 0.5;
    const b = (e.target as Element).closest?.<HTMLElement>('.btn') ?? null;
    if (leaning && leaning !== b) leaning.style.transform = '';
    leaning = b;
    if (b) {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px,${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
    }
  };
  if (fine) window.addEventListener('pointermove', move, { passive: true });

  return () => {
    io.disconnect(); mo.disconnect(); cancelAnimationFrame(raf);
    window.removeEventListener('pointermove', move);
  };
}

/** Homepage opening: the ribbon draws itself, then the two circles land. */
export function playOpening(root: HTMLElement) {
  if (prefersStill() || window.scrollY > 200) return;
  const rib = root.querySelector('#rib'), draw = root.querySelector('#draw');
  if (rib && draw) {
    rib.setAttribute('mask', 'url(#mk)');
    const a = play(draw, [{ strokeDashoffset: 1.02 }, { strokeDashoffset: 0 }], 1900, 150);
    a.onfinish = a.oncancel = () => rib.removeAttribute('mask');
  }
  root.querySelectorAll('.float image').forEach((e, i) =>
    play(e, [{ transform: 'scale(0) rotate(-40deg)' }, { transform: 'none' }], 1300, 700 + i * 350));
  root.querySelectorAll('.hero .t > p, .hero .t > .row').forEach((e, i) =>
    play(e, [{ opacity: 0, transform: 'translateY(30px)' }, { opacity: 1, transform: 'none' }], 1000, 450 + i * 150));
}

/** Slides the words along the ribbon. Returns a cleanup function. */
export function flowText(tp: SVGTextPathElement): () => void {
  if (prefersStill()) return () => {};
  let raf = 0, off = 0, last = 0, on = true;
  const io = new IntersectionObserver((e) => { on = e[0].isIntersecting; });
  io.observe(tp.ownerSVGElement!);
  document.fonts.ready.then(() => {
    const cycle = tp.getSubStringLength(0, tp.textContent!.indexOf('Order', 5));
    const f = (t: number) => {
      if (on && t - last > 32) {
        off = (off + Math.min(t - last, 60) * 0.014) % cycle;
        last = t;
        tp.setAttribute('startOffset', String(-off));
      }
      raf = requestAnimationFrame(f);
    };
    raf = requestAnimationFrame(f);
  });
  return () => { io.disconnect(); cancelAnimationFrame(raf); };
}
