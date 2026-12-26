import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { startFlowField } from '../../lib/flowField';
import { prefersStill } from '../../lib/motion';
import Words from '../site/Words';

/**
 * The homepage opening: one line, and one real project under it. The salon website sits
 * behind, its booking dashboard in front. Once, a booking leaves the site's own
 * "Book appointment" button and lands in the dashboard.
 */
export default function HomeHero() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const show = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const still = prefersStill();
    const stop = startFlowField(canvas.current!, still);
    if (still || window.scrollY > 200) return stop;

    const ease = 'cubic-bezier(.16,1,.3,1)';
    const running: Animation[] = [];
    const play = (el: Element, frames: Keyframe[], duration: number, delay: number, easing = ease) =>
{
      const a = el.animate(frames, { duration, delay, easing, fill: 'backwards' });
      running.push(a);
      return a;
    };
    const part = (name: string) => show.current!.querySelector<HTMLElement>(`.kh-${name}`)!;

    // Measured before anything moves.
    const site = part('site').getBoundingClientRect(), slot = part('new').getBoundingClientRect(), chip = part('chip');
    const from = { x: site.left + site.width * 0.887, y: site.top + site.height * 0.043 };
    const to = { x: slot.left + slot.width / 2, y: slot.top + slot.height / 2 };
    chip.style.left = `${from.x - show.current!.getBoundingClientRect().left}px`;
    chip.style.top = `${from.y - show.current!.getBoundingClientRect().top}px`;
    const at = (x: number, y: number, more = '') => `translate(-50%,-50%) translate(${x}px,${y}px) ${more}`;
    const x = to.x - from.x, y = to.y - from.y;
    const drop = slot.top - part('next-one').getBoundingClientRect().top;
    // Swings out to the right so it never crosses the face; a phone has no room for that.
    const swing = window.innerWidth > 760 ? -0.35 : 0.3;

    title.current!.querySelectorAll('.kh-l > span').forEach((l, i) => play(l, [{ transform: 'translateY(110%)' }, { transform: 'none' }], 1200, 100 + i * 130));
    play(part('site'), [{ opacity: 0, transform: 'translateY(90px)' }, { opacity: 1, transform: 'none' }], 1200, 350);
    play(part('dash'), [{ opacity: 0, transform: 'translate(40px,70px)' }, { opacity: 1, transform: 'none' }], 1200, 750);

    // The booking: press, fly, land. The request already waiting moves down to make room.
    // It waits, paused on its first frame, until the dashboard is really on the screen.
    const booking = [
      play(part('tap'), [{ opacity: 0.9, transform: 'translate(-50%,-50%) scale(.2)' }, { opacity: 0, transform: 'translate(-50%,-50%) scale(1)' }], 700, 0, 'ease-out'),
      play(chip, [
        { opacity: 0, transform: at(0, 0, 'scale(.6)') },
        { opacity: 1, transform: at(x * swing * 0.4, y * 0.14), offset: 0.18 },
        { opacity: 1, transform: at(x * swing, y * 0.62), offset: 0.62 },
        { opacity: 1, transform: at(x, y), offset: 0.94 },
        { opacity: 0, transform: at(x, y, 'scale(1.06)') },
      ], 1500, 100, 'cubic-bezier(.5,0,.25,1)'),
      play(part('new'), [{ opacity: 0, transform: 'scale(.94)' }, { opacity: 1, transform: 'none' }], 500, 1500),
      play(part('next-one'), [{ transform: `translateY(${drop}px)` }, { transform: 'none' }], 600, 1250),
    ];
    booking.forEach((a) => a.pause());
    const began = performance.now();
    let wait = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      wait = window.setTimeout(() => booking.forEach((a) => a.play()), Math.max(300, 2100 - (performance.now() - began)));
    }, { threshold: 0.7 });
    io.observe(part('dash'));
    return () => {
      stop();
      io.disconnect();
      clearTimeout(wait);
      running.forEach((a) => a.cancel());
    };
  }, []);

  return (
    <div className="kh">
      <div className="kh-bg" aria-hidden="true"><canvas ref={canvas} /></div>
      <section className="kh-top">
        <div className="in">
          <h1 className="kh-big" ref={title}>
            <span className="kh-l"><span>Websites <br />that run </span></span>
            <span className="kh-l"><span>your <br /><em>business.</em></span></span>
          </h1>
          <div className="kh-say">
            <p className="answer">Soft Tech Solution builds websites with complete booking systems, custom software, mobile apps and WhatsApp AI assistants for businesses worldwide.</p>
            <div className="kh-go">
              <a className="btn" href="#contact">Start a project</a>
              <Link className="lnk" to="/work">See our work</Link>
            </div>
            <p className="kh-for">Built for Greater Heights Hair, Family Dental, Sinma Hair &amp; Beauty and the districts of Bajaur, Dir Lower and Bannu.</p>
          </div>
          <div className="kh-show" ref={show} role="img" aria-label="The Greater Heights Hair website, with its booking dashboard in front showing new booking requests to confirm (sample bookings)">
            <img className="kh-site" src="/work/hero-site.webp" width={1500} height={915} alt="" fetchPriority="high" />
            <i className="kh-tap" />
            <div className="kh-dash">
              <img src="/work/hero-dash-top.webp" width={596} height={44} alt="" />
              <img className="kh-new" src="/work/hero-dash-new.webp" width={596} height={204} alt="" />
              <img className="kh-next-one" src="/work/hero-dash-next.webp" width={596} height={210} alt="" />
            </div>
            <span className="kh-chip">Ghana Braids, 9:30am</span>
          </div>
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
