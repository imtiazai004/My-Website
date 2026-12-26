import { Link } from 'react-router-dom';
import { BUSINESS, FOUNDER, FOUNDER_JSONLD, ORGANIZATION_JSONLD } from '../config/business';
import { DEMO_APPS } from '../data/demos';
import { GUIDES } from '../data/guides';
import { PROJECTS } from '../data/projects';
import { SERVICES } from '../data/services';
import { usePageSeo } from '../lib/seo';
import FounderCard from './site/FounderCard';
import PageHero from './site/PageHero';
import Words from './site/Words';

const CANONICAL = `${BUSINESS.websiteUrl}/about`;

export default function AboutPage() {
  usePageSeo({
    title: `About ${BUSINESS.brandName} and Founder ${FOUNDER.name}`,
    description: `${BUSINESS.brandName} is a web and software studio led by ${FOUNDER.name}. We build websites, booking systems, custom apps and AI assistants.`,
    canonical: CANONICAL,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [ORGANIZATION_JSONLD, FOUNDER_JSONLD, { '@type': 'AboutPage', '@id': `${CANONICAL}#page`, url: CANONICAL, mainEntity: { '@id': `${BUSINESS.websiteUrl}/#organization` } }],
    },
  });

  const facts: [string, string][] = [
    ['Brand', BUSINESS.brandName],
    ['Company', `${BUSINESS.legalCompanyName}, registered in England and Wales, number ${BUSINESS.companyNumber}`],
    ['Registered office', BUSINESS.registeredOffice],
    ['Founder', `${FOUNDER.name}, ${FOUNDER.jobTitle}`],
    ['Clients', 'Businesses anywhere in the world'],
    ['Languages', 'English and Urdu'],
    ['Pricing', 'Fixed price per project, in writing, after a free 30-minute call'],
    ['Reply time', 'Within 24 hours'],
  ];

  return (
    <main id="main" className="hp">
      <PageHero
        title="A small studio that ships real products"
        lead={`${BUSINESS.brandName} is a web and software studio founded by ${FOUNDER.name}. We build websites, booking systems, custom software and AI assistants for online sellers, shops, clinics, schools and government offices, anywhere in the world.`}
      />
      <FounderCard full>
        <p>{FOUNDER.name} founded {BUSINESS.brandName} and leads every project, from the first call to the launch: booking websites for salons and clinics, the District Nerve Center for government control rooms, and our own products.</p>
      </FounderCard>
      <section className="band">
        <div className="in split">
          <div>
            <h2 style={{ marginBottom: 24 }}><Words>You talk to the people who build</Words></h2>
            <p>There are no account managers in between, so what you describe on the first call is what gets built.</p>
            <p style={{ marginTop: 16 }}>We also build and sell our own software, such as <a className="lnk" href="https://softclipper.pro" style={{ padding: 0 }}>Soft Clipper</a>, a desktop app that turns long videos into short clips. Your project gets the same care as our own product.</p>
            <div className="row" style={{ marginTop: 28 }}>
              <Link className="btn" to="/work">See our work</Link>
            </div>
          </div>
          <div className="panel dark" data-up>
            <h3>What we promise in writing</h3>
            <ul className="tick">
              <li>A fixed price agreed before work starts</li>
              <li>An NDA before any confidential discussion</li>
              <li>100% of the code, designs and assets are yours</li>
              <li>30 days of free support after launch</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="facts band" aria-label="In numbers">
        <div className="in"><dl>
          <div data-up><dt>projects you can read about</dt><dd data-count={PROJECTS.length}>{PROJECTS.length}</dd></div>
          <div data-up><dt>working demos to try</dt><dd data-count={DEMO_APPS.length}>{DEMO_APPS.length}</dd></div>
          <div data-up><dt>free build guides</dt><dd data-count={GUIDES.length}>{GUIDES.length}</dd></div>
          <div data-up><dt>services</dt><dd data-count={SERVICES.length}>{SERVICES.length}</dd></div>
        </dl></div>
      </section>
      <section className="band" aria-labelledby="facts-h">
        <div className="in">
          <h2 id="facts-h" style={{ marginBottom: 32 }}><Words>Company facts</Words></h2>
          <div className="sheet"><table><tbody>{facts.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table></div>
        </div>
      </section>
    </main>
  );
}
