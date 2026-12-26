import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { BUSINESS, FOUNDER } from '../../config/business';
import Words from './Words';

/** Who runs the studio, with every public profile. Used on the homepage and, with more text, on /about. */
export default function FounderCard({ full, children }: { full?: boolean; children: ReactNode }) {
  return (
    <section className="band" id="founder" aria-labelledby="founder-h">
      <div className="in">
        <div className="fc" data-up>
          <div className="fc-id">
            <img src={FOUNDER.photo} alt={`${FOUNDER.name}, ${FOUNDER.jobTitle} of ${BUSINESS.brandName}`} width={640} height={640} loading="lazy" decoding="async" />
          </div>
          <div className="fc-say">
            <h2 id="founder-h"><Words>{FOUNDER.name}</Words></h2>
            <p className="fc-role">{FOUNDER.jobTitle}, {BUSINESS.brandName}</p>
            {children}
            <ul className="fc-links" aria-label={`${FOUNDER.name} online`}>
              {FOUNDER.profiles.map((p) => <li key={p.href}><a className="btn alt" href={p.href} target="_blank" rel="me noopener noreferrer">{p.label}</a></li>)}
            </ul>
            {!full && <Link className="lnk" to="/about">More about us</Link>}
          </div>
        </div>
      </div>
    </section>
  );
}
