import { Link } from 'react-router-dom';
import { APP_PROJECTS, PROJECTS, WEBSITE_PROJECTS } from '../data/projects';
import { caseFor } from '../data/caseStudies';
import { DEMO_APPS } from '../data/demos';
import { BUSINESS, FOUNDER_JSONLD, ORGANIZATION_JSONLD } from '../config/business';
import { usePageSeo } from '../lib/seo';
import PageHero from './site/PageHero';
import BookingShowcase from './site/BookingShowcase';
import DncSection from './site/DncSection';
import ProjectShot, { WORK_SPANS } from './site/ProjectShot';
import Words from './site/Words';

const CANONICAL = `${BUSINESS.websiteUrl}/work`;

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    ORGANIZATION_JSONLD,
    FOUNDER_JSONLD,
    {
      '@type': 'CollectionPage',
      '@id': `${CANONICAL}#page`,
      url: CANONICAL,
      name: `Our work — ${BUSINESS.brandName}`,
      about: { '@id': `${BUSINESS.websiteUrl}/#organization` },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: PROJECTS.length,
        itemListElement: PROJECTS.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: `${CANONICAL}#${p.slug}`,
          item: {
            '@type': 'SoftwareApplication',
            name: p.title,
            description: p.summary,
            applicationCategory: p.category,
            creator: { '@id': `${BUSINESS.websiteUrl}/#organization` },
            ...(p.links?.live?.startsWith('http') ? { url: p.links.live } : {}),
          },
        })),
      },
    },
  ],
};

export default function WorkPage() {
  usePageSeo({
    title: `${PROJECTS.length} Projects: Booking Websites, Government Systems & Apps | ${BUSINESS.brandName}`,
    description: `${PROJECTS.length} real projects by ${BUSINESS.brandName}: salon and clinic websites with booking, the District Nerve Center, SellOps and more.`,
    canonical: CANONICAL,
    jsonLd: JSON_LD,
  });

  return (
    <main id="main" className="hp">
      <PageHero
        title="Our work, and where each project stands"
        lead={`${PROJECTS.length} projects built by ${BUSINESS.brandName}, from websites with booking systems to the emergency systems of three districts, seller dashboards and AI tools. Each one says whether it is live, in use, completed, in development, a prototype or a hackathon build. App screens show sample data.`}
      />
      <section className="band" aria-labelledby="web-h">
        <div className="in">
          <h2 id="web-h" style={{ marginBottom: 36 }}><Words>Websites and booking systems</Words></h2>
          <BookingShowcase full />
          <div className="trio">
            {WEBSITE_PROJECTS.slice(1).map((p) => (
              <article key={p.slug} id={p.slug}>
                <ProjectShot project={p} />
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <a className="lnk" href={p.links!.live}>Open the website</a>{caseFor(p.slug) && <> <Link className="lnk" to={caseFor(p.slug)!} style={{ marginLeft: 18 }}>How we built it</Link></>}
              </article>
            ))}
          </div>
        </div>
      </section>
      <DncSection />
      <section className="band" aria-labelledby="apps-h">
        <h2 id="apps-h" className="in" style={{ marginBottom: 36, maxWidth: 1240 }}><Words>Software, apps and AI tools</Words></h2>
        <div className="in work">
          {APP_PROJECTS.map((p, i) => (
            <article key={p.slug} id={p.slug} className={WORK_SPANS[i]}>
              <ProjectShot project={p} />
              <p className="meta">{p.category}, {p.status.toLowerCase()}</p>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <p className="meta" style={{ marginTop: 10 }}>Built with {p.tags.join(', ')}</p>
              {p.links?.live ? <a className="lnk" href={p.links.live}>Open it live</a> : <a className="lnk" href="#contact">Ask for a walkthrough</a>}
            </article>
          ))}
        </div>
      </section>
      <section className="lite band" aria-labelledby="demos-cta">
        <div className="in head" style={{ marginBottom: 0 }}>
          <h2 id="demos-cta"><Words>Want a tool like this for your business?</Words></h2>
          <div>
            <p style={{ marginBottom: 20 }}>Try one of our {DEMO_APPS.length} working demos, from order confirmation to school fee reminders. Each can be set up for you.</p>
            <Link className="btn" to="/demos">Browse the demos</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
