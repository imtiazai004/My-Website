import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { startFlowField } from '../../lib/flowField';
import { prefersStill } from '../../lib/motion';
import Words from '../site/Words';

/** What "it" is: real projects, shown one after another inside the headline. */
const REEL = ['salon', 'booking', 'dental', 'district', 'beauty'].map((name) => `/work/reel-${name}.webp`);

export default function HomeHero() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const title = useRef<HTMLParagraphElement>(null);
  const [shown, setShown] = useState(0);
  const [allShots, setAllShots] = useState(false);

  useEffect(() => {
    const still = prefersStill();
    const stop = startFlowField(canvas.current!, still);
    if (still) return stop;

    const ease = 'cubic-bezier(.16,1,.3,1)';
    const lines = [...title.current!.querySelectorAll<HTMLElement>('.kh-l > span')];
    if (window.scrollY < 200) {
      lines.forEach((l, i) => l.animate([{ transform: 'translateY(110%)' }, { transform: 'none' }], { duration: 1200, delay: 100 + i * 130, easing: ease, fill: 'backwards' }));
      title.current!.querySelector('.kh-reel')!.animate([{ clipPath: 'inset(0 100% 0 0 round 99em)' }, { clipPath: 'inset(0 0 0 0 round 99em)' }], { duration: 1100, delay: 900, easing: ease, fill: 'backwards' });
    }
    const load = setTimeout(() => setAllShots(true), 1200);
    const turn = setInterval(() => {
      if (!document.hidden && window.scrollY < window.innerHeight) setShown((n) => (n + 1) % REEL.length);
    }, 2200);
    // The three lines drift apart as the page moves on.
    let raf = 0;
    const drift = () => {
      raf = 0;
      const y = Math.min(window.scrollY, window.innerHeight);
      const parts = title.current?.querySelectorAll<HTMLElement>('.kh-l');
      if (parts) (window.innerWidth > 900 ? [-0.06, 0.16, 0.05] : [0, 0.1, 0.04]).forEach((k, i) => { parts[i].style.transform = `translateX(${y * k}px)`; });
    };
    const scroll = () => { raf ||= requestAnimationFrame(drift); };
    window.addEventListener('scroll', scroll, { passive: true });
    return () => {
      stop();
      clearTimeout(load);
      clearInterval(turn);
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', scroll);
    };
  }, []);

  return (
    <div className="kh">
      <div className="kh-bg" aria-hidden="true"><canvas ref={canvas} /></div>
      <section className="kh-top">
        <p className="kh-big" ref={title}>
          <span className="kh-l"><span>We make </span></span>
          <span className="kh-l"><span>it
            <span className="kh-reel" aria-hidden="true">
              {REEL.map((src, i) => (i === 0 || allShots) && <img key={src} className={i === shown ? 'on' : ''} src={src} alt="" decoding="async" />)}
            </span>{' '}
          </span></span>
          <span className="kh-l"><span>work.</span></span>
        </p>
        <div className="kh-say">
          <h1>Soft Tech Solution builds websites with complete booking systems, custom software, mobile apps and WhatsApp AI assistants <b>for businesses worldwide.</b></h1>
          <a className="btn" href="#contact">Start a project</a>
        </div>
      </section>
      <section className="kh-next" aria-labelledby="next-h">
        <h2 id="next-h"><Words>Your website, your bookings and your back office, built to work together</Words></h2>
        <div data-up>
          <p>Clients see a site they enjoy using. You get the system that runs the work behind it, from the first booking to the last invoice.</p>
          <Link className="lnk" to="/work">See our work</Link>
        </div>
      </section>
    </div>
  );
}
