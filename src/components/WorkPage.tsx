import { Link } from 'react-router-dom';
import { FEATURED_PROJECTS, PROJECTS } from '../data/projects';
import { DEMO_APPS } from '../data/demos';
import { BUSINESS, FOUNDER_JSONLD, ORGANIZATION_JSONLD } from '../config/business';
import { usePageSeo } from '../lib/seo';
import PageHero from './site/PageHero';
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
    title: `${PROJECTS.length} Projects: AI Apps, Websites & Office Systems | ${BUSINESS.brandName}`,
    description: `${PROJECTS.length} real projects by ${BUSINESS.brandName}: District Nerve Center for Bajaur and Dir Lower, SellOps, SmartEdu, clinic websites and AI tools.`,
    canonical: CANONICAL,
    jsonLd: JSON_LD,
  });

  return (
    <main id="main" className="hp">
      <PageHero
        title="Our work, and where each project stands"
        lead={`${PROJECTS.length} projects built by ${BUSINESS.brandName}, from the emergency systems of two districts to seller dashboards, school software, AI tools and websites. Each one says whether it is live, in use, completed or a hackathon build. App screens show sample data.`}
      />
      <DncSection />
      <section className="band" aria-label="All projects">
        <div className="in work">
          {FEATURED_PROJECTS.map((p, i) => (
            <article key={p.slug} id={p.slug} className={WORK_SPANS[i]}>
              <ProjectShot project={p} />
              <p className="meta">{p.category}, {p.status.toLowerCase()}</p>
              <h2 className="sec-h" style={{ marginBottom: 0 }}>{p.title}</h2>
              <p>{p.description}</p>
              <p className="meta" style={{ marginTop: 10 }}>Built with {p.tags.join(', ')}</p>
              {p.links?.live ? <a className="lnk" href={p.links.live}>Open it live</a> : <a className="lnk" href="#contact">Ask for a walkthrough</a>}
            </article>
          ))}
        </div>
      </section>
      <section className="serv band" aria-labelledby="demos-cta">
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
