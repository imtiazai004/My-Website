import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { prefersStill } from '../../lib/motion';
import { PROJECTS } from '../../data/projects';
import Words from '../site/Words';

/** Styles and starting prices as listed on the Greater Heights Hair website. */
const STYLES = [
  { id: 'ghana-braids', name: 'Ghana Braids', price: '£50' },
  { id: 'single-plaits', name: 'Single Plaits', price: '£60' },
  { id: 'kinky-twist', name: 'Kinky Twist', price: '£70' },
  { id: 'weave-on', name: 'Weave-On', price: '£60' },
];
const TIMES = ['11am', '1pm', '4pm'];
/** Sample bookings already in the salon's day. */
const DAY = [
  { at: 9.5, time: '9:30am', what: 'Dreadlock Relocking' },
  { at: 14, time: '2pm', what: 'French Braids' },
];
const HOUR: Record<string, number> = { '11am': 11, '1pm': 13, '4pm': 16 };

type Stage = 'choosing' | 'sending' | 'asked' | 'confirmed';
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * The homepage hero is a small working model of a site we built: a client books on
 * the left, the salon confirms on the right. It plays through once, then it is the
 * visitor's to try. Touching it at any point hands over control.
 */
export default function BookingHero() {
  const [style, setStyle] = useState(STYLES[0]);
  const [time, setTime] = useState(TIMES[2]);
  const [stage, setStage] = useState<Stage>('choosing');
  const [allPhotos, setAllPhotos] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const dash = useRef<HTMLDivElement>(null);
  const send = useRef<HTMLButtonElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const touched = useRef(false);

  const pick = (change: () => void) => { change(); setStage('choosing'); };

  /** Carries the booking from the website into the dashboard. */
  const request = async (label: string) => {
    setStage('sending');
    if (!prefersStill() && send.current && slot.current) {
      const from = send.current.getBoundingClientRect(), to = slot.current.getBoundingClientRect();
      const card = document.createElement('div');
      card.className = 'bh-fly';
      card.setAttribute('aria-hidden', 'true');
      card.textContent = label;
      card.style.left = `${from.left}px`;
      card.style.top = `${from.top}px`;
      document.querySelector('.hp')!.append(card);
      const x = to.left + 18 - from.left, y = to.top + 24 - from.top;
      const lift = Math.min(0, y) - 70;
      await card.animate(
        [
          { transform: 'none' },
          { transform: `translate(${x * 0.5}px,${lift}px) rotate(-5deg)`, offset: 0.5 },
          { transform: `translate(${x}px,${y}px)` },
        ],
        { duration: 850, easing: 'cubic-bezier(.45,0,.2,1)' }
      ).finished.catch(() => {});
      card.remove();
    }
    setStage('asked');
  };

  const userRequest = async () => {
    await request(`${style.name}, ${time}`);
    // On a phone the dashboard sits below the website, so follow the booking down.
    if (window.innerWidth <= 900) dash.current?.scrollIntoView({ behavior: prefersStill() ? 'auto' : 'smooth', block: 'center' });
  };

  useEffect(() => {
    const photos = setTimeout(() => setAllPhotos(true), 1200);
    if (prefersStill()) return () => clearTimeout(photos);
    const side = window.innerWidth > 900 ? 'X' : 'Y';
    if (window.scrollY < 200)
      dash.current!.animate([{ transform: `translate${side}(-100%)` }, { transform: 'none' }], { duration: 1300, delay: 500, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });

    let gone = false;
    const mine = () => !gone && !touched.current;
    const run = async () => {
      await wait(2400); if (!mine()) return;
      setStyle(STYLES[2]);
      await wait(1100); if (!mine()) return;
      setTime(TIMES[1]);
      await wait(1100); if (!mine()) return;
      await request(`${STYLES[2].name}, ${TIMES[1]}`);
      await wait(2200); if (!mine()) return;
      setStage('confirmed');
    };
    const io = new IntersectionObserver((e) => {
      if (!e[0].isIntersecting) return;
      io.disconnect();
      run();
    }, { threshold: 0.45 });
    io.observe(box.current!);
    return () => { gone = true; io.disconnect(); clearTimeout(photos); };
  }, []);

  const day = [...DAY.map((d) => ({ ...d, fresh: false })), ...(stage === 'confirmed' ? [{ at: HOUR[time], time, what: style.name, fresh: true }] : [])].sort((a, b) => a.at - b.at);
  const waiting = stage === 'asked';
  const live = PROJECTS.find((p) => p.slug === 'greater-heights-hair')!.links!.live;

  return (
    <section className="hero">
      <div className="in">
        <div className="bh-t">
          <h1><Words>We build your website and the system behind it</Words></h1>
          <div>
            <p className="answer">Soft Tech Solution builds websites with complete booking systems, custom software, mobile apps and WhatsApp AI assistants for businesses worldwide.</p>
            <div className="row">
              <a className="btn" href="#contact">Start a project</a>
              <Link className="btn alt" to="/work">See our work</Link>
            </div>
          </div>
        </div>

        <div className="bh" ref={box} onPointerDown={() => { touched.current = true; }} onKeyDown={() => { touched.current = true; }}>
          <div className="bh-site">
            <div className="bh-pic" aria-hidden="true">
              {STYLES.map((s, i) => (i === 0 || allPhotos) && (
                <img key={s.id} className={s.id === style.id ? 'on' : ''} src={`/work/hero-${s.id}.webp`} alt="" width={640} height={960} decoding="async" fetchPriority={i === 0 ? 'high' : 'auto'} />
              ))}
            </div>
            <p className="bh-k">Your website</p>
            <h2>Book your next style</h2>
            <div className="bh-l" role="group" aria-label="Choose a style">
              {STYLES.map((s) => (
                <button key={s.id} type="button" aria-pressed={s.id === style.id} onClick={() => pick(() => setStyle(s))}>{s.name}<span>from {s.price}</span></button>
              ))}
            </div>
            <div className="bh-s" role="group" aria-label="Choose a time">
              {TIMES.map((t) => <button key={t} type="button" aria-pressed={t === time} onClick={() => pick(() => setTime(t))}>{t}</button>)}
            </div>
            <button ref={send} className="bh-b" type="button" disabled={stage === 'sending'} onClick={userRequest}>Book {style.name}, {time}</button>
          </div>

          <div className="bh-dash" ref={dash}>
            <p className="bh-k">Your dashboard</p>
            <h2>Today at the salon</h2>
            <div ref={slot} className={waiting ? 'bh-req new' : 'bh-req'}>
              {waiting ? (
                <>
                  <div><b>{style.name}, {time}</b>New request from the website</div>
                  <button className="bh-b" type="button" onClick={() => setStage('confirmed')}>Confirm</button>
                </>
              ) : stage === 'confirmed' ? 'No requests waiting.' : 'New bookings from the website land here.'}
            </div>
            <ul className="bh-day" aria-label="Today's appointments">
              {day.map((d) => <li key={d.time} className={d.fresh ? 'new' : ''}><span>{d.time}</span><span>{d.what}</span><span>{d.fresh ? 'Just added' : 'Confirmed'}</span></li>)}
            </ul>
            <p className="bh-say" aria-live="polite">
              {stage === 'confirmed' ? `${style.name} at ${time} is in the diary, and the client hears back on WhatsApp.` : waiting ? 'Press Confirm to put it in the diary.' : 'Try it: choose a style and a time, then book.'}
            </p>
          </div>
        </div>
        <p className="bh-n">A working model of <a href={live}>Greater Heights Hair</a>, a salon site we built. Bookings shown are samples.</p>
      </div>
    </section>
  );
}
