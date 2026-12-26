import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { prefersStill } from '../../lib/motion';

type Line = { me?: boolean; text: string };
const us = (text: string): Line => ({ me: true, text });
const bot = (text: string): Line => ({ text });

const CHATS = [
  { tab: 'Online shop', demo: 'codconfirm', name: 'CODConfirm', done: 'Order confirmed and size updated', lines: [
    bot('Assalam o Alaikum! You ordered 1 black hoodie, size L, cash on delivery. Shall we ship it?'),
    us('Yes, but make it size M please'),
    bot('Done, changed to size M. It ships tomorrow and you pay Rs 2,850 at the door.')] },
  { tab: 'Clinic', demo: 'clinictoken', name: 'ClinicToken', done: 'Slot locked, reminder set', lines: [
    us('Can I see the dentist today?'),
    bot('Two slots are open today: 4:30 pm and 6:00 pm. Which suits you?'),
    us('6 is good'),
    bot('Booked for 6:00 pm. Your token is 14. I will message you when you are three patients away.')] },
  { tab: 'Restaurant', demo: 'foodbot', name: 'FoodBot', done: 'Order sent to the kitchen', lines: [
    us('Are you still open? Two zinger meals'),
    bot('Yes, the kitchen is open until 1 am. Pickup or delivery?'),
    us('Delivery, same address'),
    bot('Got it. Two zinger meals to your saved address, about 35 minutes.')] },
];

/** A sample WhatsApp conversation that types itself out, one per kind of business. */
export default function SampleChat() {
  const [tab, setTab] = useState(0);
  // The full first conversation is in the HTML until the animation starts.
  const [shown, setShown] = useState(99);
  const [typing, setTyping] = useState(false);
  const [running, setRunning] = useState(false);
  const auto = useRef(true);
  const box = useRef<HTMLDivElement>(null);
  const chat = CHATS[tab];

  useEffect(() => {
    if (prefersStill()) return;
    const io = new IntersectionObserver((e) => {
      if (e[0].isIntersecting) { io.disconnect(); setRunning(true); }
    }, { threshold: 0.3 });
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const timers: number[] = [];
    let at = 0;
    const later = (ms: number, f: () => void) => { at += ms; timers.push(window.setTimeout(f, at)); };
    setTyping(false);
    setShown(1);
    chat.lines.slice(1).forEach((l, i) => {
      if (l.me) later(1100, () => setShown(i + 2));
      else {
        later(450, () => setTyping(true));
        later(1000, () => { setTyping(false); setShown(i + 2); });
      }
    });
    later(1100, () => setShown(99));
    later(4200, () => { if (auto.current) setTab((t) => (t + 1) % CHATS.length); });
    return () => timers.forEach(clearTimeout);
  }, [running, tab]);

  const pick = (i: number) => { auto.current = false; setTab(i); };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    const i = (tab + d + CHATS.length) % CHATS.length;
    pick(i);
    (e.currentTarget.children[i] as HTMLElement).focus();
  };

  return (
    <div className="chat" ref={box}>
      <div className="tabs" role="tablist" aria-label="Choose a business" onKeyDown={onKey}>
        {CHATS.map((c, i) => (
          <button key={c.tab} type="button" role="tab" id={`chat-${i}`} aria-controls="chat-panel" aria-selected={i === tab} tabIndex={i === tab ? 0 : -1} onClick={() => pick(i)}>{c.tab}</button>
        ))}
      </div>
      <div className="msgs" id="chat-panel" role="tabpanel" aria-labelledby={`chat-${tab}`}>
        {chat.lines.slice(0, shown).map((l) => <p key={tab + l.text} className={l.me ? 'us' : undefined}>{l.text}</p>)}
        {typing && <p className="dots"><i /><i /><i /></p>}
        {shown > chat.lines.length && <p className="done">{chat.done}</p>}
      </div>
      <small>Sample conversation. <a className="underline" href={`/demos/${chat.demo}`}>Try the {chat.name} demo</a></small>
    </div>
  );
}
