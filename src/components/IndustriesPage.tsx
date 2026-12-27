import { Link } from 'react-router-dom';
import { BUSINESS } from '../config/business';
import { DEMO_APPS } from '../data/demos';
import { INDUSTRIES, type Industry } from '../data/industries';
import { SERVICES } from '../data/services';
import { usePageSeo } from '../lib/seo';
import PageHero from './site/PageHero';
import Words from './site/Words';

const CANONICAL = `${BUSINESS.websiteUrl}/industries`;

const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${CANONICAL}#page`,
  url: CANONICAL,
  name: 'Websites and software for every industry',
  mainEntity: {
    '@type': 'ItemList',
    numberOfItems: INDUSTRIES.length,
    itemListElement: INDUSTRIES.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, description: x.build })),
  },
};

function IndustryRow({ industry: x }: { industry: Industry }) {
  const demos = x.demos.flatMap((slug) => DEMO_APPS.find((d) => d.slug === slug) ?? []);
  return (
    <div id={x.id} data-up>
      <h2>{x.page ? <Link className="lnk" to={`/industries/${x.id}`}>{x.name}</Link> : x.name}</h2>
      <div>
        <p>{x.problem}</p>
        <p><strong>We build:</strong> {x.build}</p>
      </div>
      <ul>
        {x.work?.map((w) => <li key={w.href}><a className="lnk" href={w.href}>{w.label}</a>, finished work</li>)}
        {demos.map((d) => <li key={d.slug}><a className="lnk" href={`/demos/${d.slug}`}>{d.name}</a>, demo</li>)}
      </ul>
    </div>
  );
}

export default function IndustriesPage() {
  usePageSeo({
    title: `Websites and Software for Every Industry | ${BUSINESS.searchName}`,
    description: 'Websites, booking systems and custom software for any business: HVAC, home services, salons, clinics, restaurants, shops, property, schools and more. Try a demo.',
    canonical: CANONICAL,
    jsonLd: JSON_LD,
  });

  return (
    <main id="main" className="hp">
      <PageHero title="Websites and software for every industry" lead="We build websites, booking systems and custom software for any business, anywhere in the world. Find your field below and open a demo or a finished project. If your field is not listed, we start from how you work today.">
        <div className="row"><a className="btn" href="#contact">Tell us about your business</a><Link className="btn alt" to="/demos">See all demos</Link></div>
      </PageHero>

      <section className="band" aria-label="Industries">
        <div className="in"><div className="rows ind">{INDUSTRIES.map((x) => <IndustryRow key={x.id} industry={x} />)}</div></div>
      </section>

      <section className="band lite" aria-labelledby="other-h">
        <div className="in split">
          <div>
            <h2 id="other-h"><Words>Your field is not here?</Words></h2>
            <p style={{ marginTop: 20 }}>Law, construction, travel, logistics, farming: the list above is only what you can open today. Most businesses need the same few things, put together their own way: a site people find, a way to book or order, and one place to see what is happening.</p>
          </div>
          <div className="panel" style={{ background: '#fff' }}>
            <h3>What we can build</h3>
            <ul className="tick">{SERVICES.map((s) => <li key={s.id}><Link className="lnk" to={`/services/${s.id}`}>{s.label}</Link></li>)}</ul>
          </div>
        </div>
      </section>
    </main>
  );
}
