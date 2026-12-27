import { Link } from 'react-router-dom';
import { PROJECTS } from '../../data/projects';
import { WORK_SIZES, workSrcSet } from '../../lib/images';

/** Greater Heights Hair: the public website and the booking dashboard behind it, side by side. */
export default function BookingShowcase({ heading: H = 'h3', full = false }: { heading?: 'h2' | 'h3'; full?: boolean }) {
  const p = PROJECTS.find((x) => x.slug === 'greater-heights-hair')!;
  return (
    <article className="gh" id={p.slug}>
      <div className="gh-t">
        <div>
          <p className="gh-meta">Website and booking system, {p.status.toLowerCase()}</p>
          <H>{p.title}</H>
        </div>
        <div>
          <p>{full ? p.description : p.summary}</p>
          <div className="row">
            <a className="btn" href={p.links!.live}>Open the website</a>
            <Link className="btn alt" to="/work/greater-heights-hair">How we built it</Link>
          </div>
        </div>
      </div>
      <div className="gh-s">
        <figure className="gh-site">
          <img src={p.image} srcSet={workSrcSet(p.image!, 1400)} sizes={WORK_SIZES} alt={p.imageAlt} width={1400} height={884} loading="lazy" decoding="async" />
          <figcaption>What clients see: styles, prices and free times</figcaption>
        </figure>
        <figure className="gh-dash">
          <img src="/work/greater-heights-dashboard.webp" srcSet={workSrcSet('/work/greater-heights-dashboard.webp', 1300)} sizes={WORK_SIZES} alt="Salon dashboard with booking requests to confirm and the day's appointments, filled with sample data" width={1300} height={812} loading="lazy" decoding="async" />
          <figcaption>What the salon sees: requests to confirm, calendar and earnings (sample data)</figcaption>
        </figure>
        <img className="gh-phone" src="/work/greater-heights-phone.webp" alt="Booking on a phone: choose a service, then a day, then your details" width={560} height={1212} loading="lazy" decoding="async" />
      </div>
    </article>
  );
}
