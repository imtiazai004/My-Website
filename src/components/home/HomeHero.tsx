import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { startFlowField } from '../../lib/flowField';
import { prefersStill } from '../../lib/motion';
import Words from '../site/Words';

/** Real projects, one after another beside the headline. The dashboards are close-ups, so their text can be read. */
const SCREENS = ['greater-heights', 'screen-bookings', 'dental', 'screen-district', 'sinma'].map((name) => `/work/${name}.webp`);

export default function HomeHero() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(0);
  const [allScreens, setAllScreens] = useState(false);

  useEffect(() => {
    const still = prefersStill();
    const stop = startFlowField(canvas.current!, still);
    if (still) return stop;

    const ease = 'cubic-bezier(.16,1,.3,1)';
    const lines = [...title.current!.querySelectorAll<HTMLElement>('.kh-l > span')];
    if (window.scrollY < 200) {
      lines.forEach((l, i) => l.animate([{ transform: 'translateY(110%)' }, { transform: 'none' }], { duration: 1200, delay: 100 + i * 130, easing: ease, fill: 'backwards' }));
      screen.current!.animate([{ clipPath: 'inset(100% 0 0 0 round 20px)' }, { clipPath: 'inset(0 0 0 0 round 20px)' }], { duration: 1200, delay: 700, easing: ease, fill: 'backwards' });
    }
    const load = setTimeout(() => setAllScreens(true), 1200);
    const turn = setInterval(() => {
      if (!document.hidden && window.scrollY < window.innerHeight) setShown((n) => (n + 1) % SCREENS.length);
    }, 2800);
    return () => {
      stop();
      clearTimeout(load);
      clearInterval(turn);
    };
  }, []);

  return (
    <div className="kh">
      <div className="kh-bg" aria-hidden="true"><canvas ref={canvas} /></div>
      <section className="kh-top">
        <div className="in">
          <h1 className="kh-big" ref={title}>
            <span className="kh-l"><span>Websites </span></span>
            <span className="kh-l"><span>that run </span></span>
            <span className="kh-l"><span>your <br /><em>business.</em></span></span>
          </h1>
          <div className="kh-screen" ref={screen} aria-hidden="true">
            {SCREENS.map((src, i) => (i === 0 || allScreens) && <img key={src} className={i === shown ? 'on' : ''} src={src} alt="" decoding="async" />)}
          </div>
          <p className="kh-say answer">Soft Tech Solution builds websites with complete booking systems, custom software, mobile apps and WhatsApp AI assistants for businesses worldwide.</p>
          <div className="kh-go"><Link className="btn" to="/work">See our work</Link></div>
        </div>
      </section>
      <section className="kh-next" aria-labelledby="next-h">
        <div className="in">
        <h2 id="next-h"><Words>Your website, your bookings and your back office, built to work together</Words></h2>
        <div data-up>
          <p>Clients see a site they enjoy using. You get the system that runs the work behind it, from the first booking to the last invoice.</p>
        </div>
        </div>
      </section>
    </div>
  );
}
