import { Link } from 'react-router-dom';
import { GOVERNMENT_PROJECTS } from '../../data/projects';
import { WORK_SIZES, workSrcSet } from '../../lib/images';
import Words from './Words';

const STEPS = [
  { title: 'Reported once', text: 'A citizen, an officer or the control room files it in seconds, even when the internet is down.' },
  { title: 'Sent to one officer', text: 'The control room assigns it and the officer gets the details on WhatsApp. No new app to learn.' },
  { title: 'Escalated if silent', text: 'The server runs the clock. No reply in the set time and it moves up on its own.' },
  { title: 'Closed on record', text: 'Every step is kept, from the first report to the last action taken.' },
];

const ABILITIES = [
  'Public complaints by WhatsApp',
  'Daily situation reports',
  'Department activities with photos and video',
  'Development project tracking',
  'Directives, meetings and due dates',
  'Response times by officer and department',
  'English and Urdu',
  'Nightly backups',
];

/** The District Nerve Center, shown with its real screens (sample data only) and the districts we work with. `short` is the homepage version. */
export default function DncSection({ link = true, short = false }: { link?: boolean; short?: boolean }) {
  return (
    <section className="nerve band" id="district-nerve-center" aria-labelledby="dnc-h">
      <div className="in">
        <div className="nv-head">
          <h2 id="dnc-h"><Words>District Nerve Center</Words></h2>
          <p data-up>The emergency system we built for three districts of Khyber Pakhtunkhwa. One control room, one record, and an officer who has to answer.</p>
        </div>
        <figure className="nv-stage">
          <img className="nv-wide" src="/work/dnc-home.webp" srcSet={workSrcSet('/work/dnc-home.webp', 1700)} sizes={WORK_SIZES} width={1700} height={796} loading="lazy" decoding="async" alt="District Nerve Center home screen for Dir Lower: emergencies started today, officers who responded, cases resolved and the state of each open emergency" />
          <img className="nv-phone" src="/work/dnc-phone.webp" width={560} height={1212} loading="lazy" decoding="async" alt="The same home screen on a phone, with each open emergency marked as responded or still waiting" />
        </figure>
        {!short && <ol className="nv-flow" aria-label="How a case moves through the system">
          {STEPS.map((s) => <li key={s.title} data-up><h3>{s.title}</h3><p>{s.text}</p></li>)}
        </ol>}
        <div className="nv-two" tabIndex={0} role="group" aria-label="Districts">
          {GOVERNMENT_PROJECTS.map((p) => (
            <article key={p.slug} id={p.slug} data-up>
              <p className="nv-status">{p.status}</p>
              <h3>{p.title.replace('District Nerve Center ', '')}</h3>
              <p>{short ? p.summary : p.description}</p>
            </article>
          ))}
        </div>
        {short ? (
          <div className="row nv-go">
            <Link className="btn" to="/work/district-nerve-center">See how it works</Link>
            <Link className="btn alt" to="/services/government-systems">Systems for government</Link>
          </div>
        ) : <div className="nv-more">
          <img src="/work/dnc-report.webp" srcSet={workSrcSet('/work/dnc-report.webp', 1300)} sizes={WORK_SIZES} width={1300} height={812} loading="lazy" decoding="async" data-up="" alt="Control room report form with emergency types such as fire, flood, medical and road accident" />
          <div>
            <h3>Everything the district office needs, in one place</h3>
            <ul>{ABILITIES.map((a) => <li key={a}>{a}</li>)}</ul>
            <div className="row">
              <a className="btn" href="#contact">Ask for a walkthrough</a>
              <Link className="btn alt" to="/work/district-nerve-center">The full story</Link>
              {link && <Link className="btn alt" to="/services/government-systems">Systems for government</Link>}
            </div>
          </div>
        </div>}
        <p className="nv-note">Screens are from the Dir Lower system and show sample data only.</p>
      </div>
    </section>
  );
}
