import { ArrowUpRight, Facebook, Linkedin } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { BUSINESS, FOUNDER } from '../../config/business';
import { caseFor } from '../../data/caseStudies';
import { PROJECTS } from '../../data/projects';
import { whatsappHref } from '../../lib/whatsapp';
import Words from './Words';

const ICONS = { LinkedIn: Linkedin, Facebook };
/** Work the About page links to, one of each kind, labelled in the owner's words. */
const LED: Record<string, string> = {
  'greater-heights-hair': 'Websites with complete automated booking systems',
  'dnc-dir-lower': 'Government systems',
  'soft-clipper': 'Desktop and web apps',
};

const portrait = (
  <img src={FOUNDER.photo} alt={`${FOUNDER.name}, ${FOUNDER.jobTitle} of ${BUSINESS.brandName}`} width={640} height={640} loading="lazy" decoding="async" />
);

function Profiles() {
  return (
    <ul className="fd-links" aria-label={`${FOUNDER.name} online`}>
      {FOUNDER.profiles.map((p) => {
        const Icon = ICONS[p.label];
        return <li key={p.href}><a href={p.href} target="_blank" rel="me noopener noreferrer" aria-label={`${FOUNDER.name} on ${p.label}`}><Icon aria-hidden="true" /></a></li>;
      })}
    </ul>
  );
}

function Talk() {
  const { pathname } = useLocation();
  return <a className="btn" href={whatsappHref('uk', pathname)} target="_blank" rel="noopener noreferrer">Talk to {FOUNDER.name.split(' ')[0]}</a>;
}

/** Homepage: the portrait's own dark background fills the whole band. */
export function FounderBand() {
  return (
    <section className="fd" id="founder" aria-labelledby="founder-h">
      <svg className="fd-mark" viewBox="0 0 500 745" aria-hidden="true">
        <path d="M210 35C100 60 28 135 28 225C28 330 130 375 210 425C285 472 314 530 314 590C314 640 285 680 240 710C370 675 472 590 472 475C472 385 400 334 285 262C205 212 150 185 150 120C150 90 165 65 210 35Z" />
        <circle cx="318" cy="115" r="92" /><circle cx="163" cy="587" r="92" />
      </svg>
      <div className="fd-in">
        <div className="fd-pic">{portrait}</div>
        <div className="fd-say">
          <p className="fd-line"><Words>{FOUNDER.line}</Words></p>
          <div className="fd-who" data-up>
            <div>
              <h2 id="founder-h">{FOUNDER.name}</h2>
              <p>{FOUNDER.jobTitle}, {BUSINESS.brandName}</p>
            </div>
            <Profiles />
          </div>
          <div className="row" data-up><Talk /><Link className="lnk" to="/about">More about {FOUNDER.name.split(' ')[0]}</Link></div>
        </div>
      </div>
    </section>
  );
}

/** About page: the same portrait on a light page, with the story and the work behind it. */
export function FounderStory() {
  return (
    <section className="band fs" id="founder" aria-labelledby="founder-h">
      <div className="in">
        <div className="fs-pic" data-up>{portrait}</div>
        <div className="fs-say">
          <h2 id="founder-h"><Words>{FOUNDER.name}</Words></h2>
          <p className="fs-role">{FOUNDER.jobTitle}, {BUSINESS.brandName}</p>
          <p>{FOUNDER.name} founded {BUSINESS.brandName} and leads every project, from the first call to the launch. There are no account managers in between, so what you describe on the first call is what gets built.</p>
          <div className="row fs-go"><Talk /><Profiles /></div>
          <h3>Projects led by {FOUNDER.name.split(' ')[0]}</h3>
          <ul className="fs-work">
            {Object.keys(LED).flatMap((slug) => PROJECTS.find((p) => p.slug === slug) ?? []).map((p) => (
              <li key={p.slug}>
                <Link to={caseFor(p.slug) ?? `/work#${p.slug}`}>
                  <img src={p.image} alt="" width={120} height={76} loading="lazy" decoding="async" />
                  <span><b>{p.title}</b>{LED[p.slug]}</span>
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
