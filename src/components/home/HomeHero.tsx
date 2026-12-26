import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { prefersStill } from '../../lib/motion';
import Words from '../site/Words';

const EASE = 'cubic-bezier(.16,1,.3,1)';

/** Different kinds of work at one equal size, light and dark in turn, so no single client stands for the agency. */
const CARDS = [
  { slug: 'smart-education', image: 'school', name: 'SmartEdu', kind: 'School system' },
  { slug: 'family-dental-3d', image: 'dental-3d', name: 'Family Dental 3D', kind: 'Dental website' },
  { slug: 'dnc-dir-lower', image: 'nerve-center', name: 'District Nerve Center', kind: 'Government' },
  { slug: 'sellops', image: 'sellops', name: 'SellOps', kind: 'Business software' },
  { slug: 'family-dental-classic', image: 'dental', name: 'Family Dental', kind: 'Dental website' },
  { slug: 'profitflow', image: 'profitflow', name: 'ProfitFlow', kind: 'Finance tool' },
  { slug: 'sinma-hair-beauty', image: 'salon', name: 'Sinma', kind: 'Salon website' },
  { slug: 'niche-researcher', image: 'niche', name: 'Niche Researcher', kind: 'AI tool' },
];

/** The headline over a curved row of project cards that drifts past, like a wall seen from its middle. */
export default function HomeHero() {
  const root = useRef<HTMLElement>(null);
  const row = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = row.current!, cards = [...box.children] as HTMLElement[];
    const still = prefersStill();
    let step = 0, half = 0, radius = 0, x = -40, speed = 0, raf = 0, last = 0, seen = true, held = false;
    const place = () => {
      const total = step * cards.length;
      cards.forEach((card, i) => {
        const along = ((((i - 2) * step - x + total / 2) % total) + total) % total - total / 2;
        const angle = along / radius;
        card.style.visibility = Math.abs(along) > half + step ? 'hidden' : 'visible';
        card.style.transform = `translate3d(${Math.sin(angle) * radius}px,0,${(1 - Math.cos(angle)) * radius}px) rotateY(${-angle}rad)`;
      });
    };
    const measure = () => {
      step = cards[0].offsetWidth + (box.clientWidth < 760 ? 14 : 24);
      half = box.clientWidth / 2;
      radius = Math.max(box.clientWidth * 0.95, 1100);
      place();
    };
    const ro = new ResizeObserver(measure);
    ro.observe(box);
    measure();
    if (still) return () => ro.disconnect();

    if (window.scrollY < 200) {
      const enter = (el: Element, from: Keyframe, delay: number, duration = 1100) =>
        el.animate([from, { opacity: 1, transform: 'none' }], { duration, delay, easing: EASE, fill: 'backwards' });
      root.current!.querySelectorAll('.kh-l > span').forEach((l, i) => enter(l, { transform: 'translateY(110%)' }, 60 + i * 110));
      root.current!.querySelectorAll('.kh-say > *').forEach((l, i) => enter(l, { opacity: 0, transform: 'translateY(24px)' }, 380 + i * 100, 900));
      [2, 1, 3, 0, 4, 7, 5, 6].forEach((card, i) => enter(cards[card].firstElementChild!, { opacity: 0, transform: 'translateY(150px) scale(.94)' }, 480 + i * 70, 1300));
    }

    const loop = (now: number) => {
      const passed = Math.min(50, now - (last || now));
      last = now;
      speed += ((held ? 0 : box.clientWidth < 760 ? 0.018 : 0.032) - speed) * 0.06;
      x += passed * speed;
      place();
      raf = seen ? requestAnimationFrame(loop) : 0;
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      last = 0;
      if (seen && !raf) raf = requestAnimationFrame(loop);
    });
    io.observe(box);
    const hold = (e: PointerEvent) => { held = e.pointerType === 'mouse'; };
    const release = () => { held = false; };
    box.addEventListener('pointerover', hold);
    box.addEventListener('pointerleave', release);
    return () => {
      seen = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      box.removeEventListener('pointerover', hold);
      box.removeEventListener('pointerleave', release);
    };
  }, []);

  return (
    <div className="kh">
      <section className="kh-top" ref={root}>
        <svg className="kh-mark" viewBox="0 0 500 745" aria-hidden="true">
          <path d="M210 35C100 60 28 135 28 225C28 330 130 375 210 425C285 472 314 530 314 590C314 640 285 680 240 710C370 675 472 590 472 475C472 385 400 334 285 262C205 212 150 185 150 120C150 90 165 65 210 35Z" />
          <circle cx="318" cy="115" r="92" /><circle cx="163" cy="587" r="92" />
        </svg>
        <div className="in">
          <h1 className="kh-big">
            <span className="kh-l"><span>Websites that run </span></span>
            <span className="kh-l"><span>your <em>business.</em></span></span>
          </h1>
          <div className="kh-say">
            <p className="answer">Soft Tech Solution builds websites with complete booking systems, custom software, mobile apps and WhatsApp AI assistants for businesses worldwide.</p>
            <div className="kh-go">
              <a className="btn" href="#contact">Start a project</a>
              <Link className="lnk" to="/work">See our work</Link>
            </div>
          </div>
        </div>
        <div className="kh-row" ref={row} aria-hidden="true">
          {CARDS.map((c) => (
            <div key={c.slug}>
              <Link to={`/work#${c.slug}`} tabIndex={-1}>
                <img src={`/work/card-${c.image}.webp`} alt="" width="720" height="432" decoding="async" draggable={false} />
                <span><b>{c.name}</b>{c.kind}</span>
              </Link>
            </div>
          ))}
        </div>
      </section>
      <Next />
    </div>
  );
}

function Next() {
  return (
    <section className="kh-next" aria-labelledby="next-h">
      <div className="in">
        <h2 id="next-h"><Words>Your website, your bookings and your back office, built to work together</Words></h2>
        <div data-up><p>Clients see a site they enjoy using. You get the system that runs the work behind it, from the first booking to the last invoice.</p></div>
      </div>
    </section>
  );
}
