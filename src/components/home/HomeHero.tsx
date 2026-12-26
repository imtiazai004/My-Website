import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../../data/projects';
import { prefersStill } from '../../lib/motion';
import { startSilkRibbon } from '../../lib/silkRibbon';
import Words from '../site/Words';

const EASE = 'cubic-bezier(.16,1,.3,1)';

/** Different kinds of work at one equal size, so no single client stands for the agency. */
const WALL = ['voxgen', 'sinma-hair-beauty', 'sellops', 'family-dental-3d', 'dnc-dir-lower', 'smart-education', 'family-dental-classic', 'profitflow', 'niche-researcher']
  .flatMap((slug) => PROJECTS.find((p) => p.slug === slug && p.image) ?? []);

/** Two openings to choose between: the logo's ribbon, or a wave of equal project screens. */
export default function HomeHero() {
  const [version, setVersion] = useState<'1' | '2'>('1');
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('hero') === '2') setVersion('2');
  }, []);
  const choose = (v: '1' | '2') => {
    window.history.replaceState(window.history.state, '', v === '2' ? '/?hero=2' : '/');
    window.scrollTo({ top: 0, behavior: 'instant' });
    setVersion(v);
  };
  return (
    <>
      {version === '1' ? <RibbonHero /> : <WaveHero />}
      {import.meta.env.DEV && (
        <div className="kh-pick" role="group" aria-label="Compare hero versions">
          {(['1', '2'] as const).map((v) => <button key={v} type="button" aria-pressed={v === version} onClick={() => choose(v)}>Hero {v}</button>)}
        </div>
      )}
    </>
  );
}

function Headline() {
  return (
    <h1 className="kh-big">
      <span className="kh-l"><span>Websites </span></span>
      <span className="kh-l"><span>that run </span></span>
      <span className="kh-l"><span>your <br /><em>business.</em></span></span>
    </h1>
  );
}

function Say() {
  return (
    <div className="kh-say">
      <p className="answer">Soft Tech Solution builds websites with complete booking systems, custom software, mobile apps and WhatsApp AI assistants for businesses worldwide.</p>
      <div className="kh-go">
        <a className="btn" href="#contact">Start a project</a>
        <Link className="lnk" to="/work">See our work</Link>
      </div>
    </div>
  );
}

function rise(root: HTMLElement) {
  if (prefersStill() || window.scrollY > 200) return;
  root.querySelectorAll('.kh-l > span').forEach((l, i) => l.animate([{ transform: 'translateY(110%)' }, { transform: 'none' }], { duration: 1200, delay: 80 + i * 120, easing: EASE, fill: 'backwards' }));
  root.querySelectorAll('.kh-say > *').forEach((l, i) => l.animate([{ opacity: 0, transform: 'translateY(26px)' }, { opacity: 1, transform: 'none' }], { duration: 1000, delay: 550 + i * 120, easing: EASE, fill: 'backwards' }));
}

function RibbonHero() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    rise(root.current!);
    return startSilkRibbon(canvas.current!, prefersStill());
  }, []);
  return (
    <div className="kh kh-ribbon">
      <section className="kh-top" ref={root}>
        <div className="in"><Headline /><Say /></div>
        <div className="kh-mark" aria-hidden="true"><i /><canvas ref={canvas} /><i /></div>
      </section>
      <Next />
    </div>
  );
}

function WaveHero() {
  const root = useRef<HTMLElement>(null);
  const wave = useRef<HTMLDivElement>(null);
  useEffect(() => {
    rise(root.current!);
    const box = wave.current!, tiles = [...box.children] as HTMLElement[];
    let raf = 0, x = 0, last = 0, on = true;
    const place = () => {
      const w = tiles[0].offsetWidth, step = w * 1.12, total = step * tiles.length, W = box.clientWidth, high = box.clientHeight * 0.17;
      tiles.forEach((tile, i) => {
        const left = ((((i * step - x) % total) + total) % total) - step;
        const phase = ((left + w / 2) / Math.max(W, 900)) * Math.PI * 2 + 0.5;
        tile.style.transform = `translate(${left}px,${high + Math.sin(phase) * high}px) rotate(${Math.cos(phase) * 5}deg)`;
      });
    };
    place();
    if (prefersStill()) return;
    const loop = (now: number) => {
      x += Math.min(50, now - (last || now)) * 0.045;
      last = now;
      place();
      raf = on ? requestAnimationFrame(loop) : 0;
    };
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      last = 0;
      if (on && !raf) raf = requestAnimationFrame(loop);
    });
    io.observe(box);
    if (window.scrollY < 200) box.animate([{ opacity: 0, transform: 'translateY(140px)' }, { opacity: 1, transform: 'none' }], { duration: 1400, delay: 500, easing: EASE, fill: 'backwards' });
    return () => { on = false; io.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div className="kh kh-wave">
      <section className="kh-top" ref={root}>
        <div className="in"><Headline /><Say /></div>
        <div className="kh-tiles" ref={wave} aria-hidden="true">
          {WALL.map((p) => <figure key={p.slug}><img src={p.image} alt="" decoding="async" /><figcaption>{p.title.replace('Nerve Center Dir Lower', 'Nerve Center')}</figcaption></figure>)}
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
