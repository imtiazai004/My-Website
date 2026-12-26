import { Link } from 'react-router-dom';
import { PROJECTS } from '../data/projects';
import { DEMO_APPS } from '../data/demos';
import { BUSINESS, FOUNDER_JSONLD, ORGANIZATION_JSONLD } from '../config/business';
import { usePageSeo } from '../lib/seo';
import PageHero from './site/PageHero';
import ProjectShot from './site/ProjectShot';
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

const SPANS = ['wide', 'w7', 'w5', 'w5', 'w7', 'wide'];

export default function WorkPage() {
  usePageSeo({
    title: `${PROJECTS.length} Projects: AI Apps, Websites & Office Systems | ${BUSINESS.brandName}`,
    description: `${PROJECTS.length} real projects by ${BUSINESS.brandName}: a 3D clinic website, Soft Clipper, Fixr AI, a government emergency system and more, each with its status.`,
    canonical: CANONICAL,
    jsonLd: JSON_LD,
  });

  const featured = PROJECTS.filter((p) => p.featured);
  const rest = PROJECTS.filter((p) => !p.featured);

  return (
    <main id="main" className="hp">
      <PageHero
        title="Our work, and where each project stands"
        lead={`${PROJECTS.length} projects built by ${BUSINESS.brandName}, from a government emergency platform in daily use to websites, desktop apps and AI tools. Each one says whether it is live, in use, completed or a hackathon build.`}
      />
      <section className="band" aria-label="Featured projects">
        <div className="in work">
          {featured.map((p, i) => (
            <article key={p.slug} id={p.slug} className={SPANS[i % SPANS.length]}>
              <ProjectShot project={p} eager={i === 0} />
              <p className="meta">{p.category}, {p.status.toLowerCase()}</p>
              <h2 className="sec-h" style={{ marginBottom: 0 }}>{p.title}</h2>
              <p>{p.description}</p>
              <p className="meta" style={{ marginTop: 10 }}>Built with {p.tags.join(', ')}</p>
              {p.links?.live ? <a className="lnk" href={p.links.live}>Open it live</a> : <a className="lnk" href="#contact">Ask for a walkthrough</a>}
            </article>
          ))}
        </div>
      </section>
      <section className="band" style={{ paddingTop: 0 }} aria-labelledby="more-h">
        <div className="in">
          <h2 id="more-h" style={{ marginBottom: 36 }}><Words>More projects</Words></h2>
          <div className="rows">
            {rest.map((p) => (
              <div key={p.slug} id={p.slug} data-up>
                <div><h3>{p.title}</h3><p>{p.category}, {p.status.toLowerCase()}</p></div>
                <div><p style={{ color: 'inherit', fontWeight: 600 }}>{p.summary}</p><p>{p.description}</p><p style={{ marginTop: 6 }}>Built with {p.tags.join(', ')}</p></div>
                {p.links?.live ? <a className="go" href={p.links.live}>Open it live</a> : <span />}
              </div>
            ))}
          </div>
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
