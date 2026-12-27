import { DEMOS, DEMO_APPS, DEMO_INDUSTRIES } from '../data/demos';
import { BUSINESS, ORGANIZATION_JSONLD } from '../config/business';
import { usePageSeo } from '../lib/seo';
import DemoCard from './site/DemoCard';
import PageHero from './site/PageHero';

const CANONICAL = `${BUSINESS.websiteUrl}/demos`;

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    ORGANIZATION_JSONLD,
    {
      '@type': 'CollectionPage',
      '@id': `${CANONICAL}#page`,
      url: CANONICAL,
      name: `Live demos — ${BUSINESS.searchName}`,
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: DEMO_APPS.length + DEMOS.length,
        itemListElement: [
          ...DEMO_APPS.map((d, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: `${BUSINESS.websiteUrl}/demos/${d.slug}`,
            name: d.name,
            description: d.description,
          })),
          ...DEMOS.map((d, i) => ({
            '@type': 'ListItem',
            position: DEMO_APPS.length + i + 1,
            url: d.url.startsWith('http') ? d.url : `${BUSINESS.websiteUrl}${d.url}`,
            name: `${d.client} — ${d.title}`,
            description: d.description,
          })),
        ],
      },
    },
  ],
};

export default function DemosPage() {
  usePageSeo({
    title: `${DEMO_APPS.length} Live Business App Demos to Try Free | ${BUSINESS.searchName}`,
    description: `Try ${DEMO_APPS.length} working demos: COD confirmation, digital khata, WhatsApp ordering, salon booking, clinic tokens, TikTok Shop fulfilment and more.`,
    canonical: CANONICAL,
    jsonLd: JSON_LD,
  });
  const sites = DEMOS.filter((d) => !d.hidden);

  return (
    <main id="main" className="hp">
      <PageHero
        title="Try it before you pay for it"
        lead={`${DEMO_APPS.length} working business apps and ${sites.length} websites you can open now, with no sign-up. Each demo solves one everyday problem. If one fits, we set it up for your business.`}
      />
      <nav className="lite" aria-label="Demo industries" style={{ padding: '22px var(--g)' }}>
        <ul className="in chips">
          {DEMO_INDUSTRIES.map((ind) => <li key={ind}><a href={`#${slugifyIndustry(ind)}`}>{ind}</a></li>)}
          <li><a href="#websites">Websites</a></li>
        </ul>
      </nav>
      <div className="band">
        <div className="in" style={{ display: 'grid', gap: 'clamp(56px,7vw,96px)' }}>
          {DEMO_INDUSTRIES.map((industry) => (
            <section key={industry} aria-labelledby={slugifyIndustry(industry)}>
              <h2 id={slugifyIndustry(industry)} className="sec-h">{industry}</h2>
              <div className="cards">{DEMO_APPS.filter((d) => d.industry === industry).map((d) => <DemoCard key={d.slug} demo={d} />)}</div>
            </section>
          ))}
          <section aria-labelledby="websites">
            <h2 id="websites" className="sec-h">Websites</h2>
            <div className="cards two-up">
              {sites.map((d) => (
                <article key={d.id} className="card" data-up>
                  <a className="pic" href={d.url} target="_blank" rel="noopener noreferrer" aria-label={`Open the ${d.client} website`}>
                    {d.image && <img src={d.image} alt={`${d.client} website`} loading="lazy" decoding="async" style={d.imagePosition ? { objectPosition: d.imagePosition } : undefined} />}
                  </a>
                  <h3>{d.client}</h3>
                  <p className="prob">{d.title}</p>
                  <p>{d.description}</p>
                  <div className="links"><a className="lnk" href={d.url} target="_blank" rel="noopener noreferrer">Open the website</a></div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

function slugifyIndustry(s: string) {
  return s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
