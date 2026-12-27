import { Link, useParams } from 'react-router-dom';
import { BUSINESS } from '../config/business';
import { DEMO_APPS } from '../data/demos';
import { PROJECTS } from '../data/projects';
import { CASE_STUDIES, caseFor } from '../data/caseStudies';
import { SERVICES } from '../data/services';
import { SERVICE_PAGES } from '../data/servicePages';
import { usePageSeo } from '../lib/seo';
import ClientQuote from './site/ClientQuote';
import DemoCard from './site/DemoCard';
import Faqs, { faqJsonLd } from './site/Faqs';
import NotFound from './NotFound';
import PageHero from './site/PageHero';
import BookingDemo from './site/BookingDemo';
import DncSection from './site/DncSection';
import ProjectShot from './site/ProjectShot';
import Words from './site/Words';

const RELATED_WORK: Record<string, string[]> = {
  websites: ['greater-heights-hair', 'family-dental-3d', 'sinma-hair-beauty', 'family-dental-classic'],
  'custom-apps': ['sellops', 'smart-education', 'dir-ride', 'pnl-dashboard'],
  automation: ['school-finance-system', 'profitflow'],
  ecommerce: ['pnl-dashboard', 'sellops'],
};

export default function ServicePage() {
  const { id = '' } = useParams();
  const service = SERVICES.find((s) => s.id === id);
  const copy = SERVICE_PAGES[id];
  return service && copy ? <Service key={id} id={id} /> : <NotFound />;
}

function Service({ id }: { id: string }) {
  const service = SERVICES.find((s) => s.id === id)!;
  const copy = SERVICE_PAGES[id];
  const canonical = `${BUSINESS.websiteUrl}/services/${id}`;
  const demos = copy.demos.flatMap((slug) => DEMO_APPS.find((d) => d.slug === slug) ?? []);
  const work = (RELATED_WORK[id] ?? []).flatMap((slug) => PROJECTS.find((p) => p.slug === slug) ?? []);
  const quote = id === 'websites' ? CASE_STUDIES['family-dental'].quote : undefined;

  usePageSeo({
    title: `${copy.title} | ${BUSINESS.brandName}`,
    description: copy.description,
    canonical,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': `${canonical}#service`,
          name: service.label,
          serviceType: service.name,
          description: copy.answer,
          url: canonical,
          provider: { '@id': `${BUSINESS.websiteUrl}/#organization` },
          areaServed: 'Worldwide',
          audience: { '@type': 'Audience', audienceType: service.forWho },
        },
        faqJsonLd(copy.faqs),
      ],
    },
  });

  return (
    <main id="main" className="hp">
      <PageHero title={copy.h1} lead={copy.answer} parent={{ to: '/#services', label: 'Services' }}>
        <div className="row">
          <a className="btn" href="#contact">Get a fixed price</a>
          {demos[0] && <a className="btn alt" href="#proof">Try a demo</a>}
        </div>
      </PageHero>

      <section className="band">
        <div className="in split">
          <div>
            <h2 style={{ marginBottom: 28 }}><Words>What you get</Words></h2>
            <ul className="tick">{copy.includes.map((x) => <li key={x} data-up>{x}</li>)}</ul>
          </div>
          <div className="panel" data-up>
            <h3>Who it is for</h3>
            <p>{service.forWho} <Link className="lnk" to="/industries">See every industry</Link></p>
            <h3 style={{ marginTop: 28 }}>Built with</h3>
            <p>{service.tags.join(', ')}</p>
          </div>
        </div>
      </section>

      {id === 'websites' && <BookingDemo />}
      {id === 'government-systems' && <DncSection link={false} />}

      {(demos.length > 0 || work.length > 0) && (
        <section className="band lite" id="proof">
          <div className="in">
            <div className="head"><h2><Words>See it working</Words></h2><p>Open one and click around. If it fits, we set it up for your business.</p></div>
            {demos.length > 0 && <div className="cards">{demos.map((d) => <DemoCard key={d.slug} demo={d} />)}</div>}
            {work.length > 0 && (
              <div className={work.length > 1 ? 'cards two-up' : 'split'} style={demos.length ? { marginTop: 56 } : undefined}>
                {work.map((p) => (
                  <article key={p.slug} className="work-one">
                    <ProjectShot project={p} />
                    <h3>{p.title}</h3>
                    <p style={{ marginTop: 8 }}>{p.description}</p>
                    {p.links?.live && <a className="lnk" href={p.links.live}>Open the website</a>}
                    {caseFor(p.slug) && <> <Link className="lnk" to={caseFor(p.slug)!} style={{ marginLeft: 18 }}>How we built it</Link></>}
                  </article>
                ))}
              </div>
            )}
            {quote && <div style={{ marginTop: 56, maxWidth: 860 }}><h3 style={{ marginBottom: 20 }}>What a client says</h3><ClientQuote quote={quote} /></div>}
          </div>
        </section>
      )}

      <section className="band" aria-labelledby="price-h">
        <div className="in">
          <div className="head"><h2 id="price-h"><Words>What decides the price</Words></h2><p>A small site and a full system are not the same work, so one price list would mislead you. You can start with the part you need most and add the rest later.</p></div>
          <div className="rows two">{copy.price.map((x) => <div key={x.title} data-up><h3>{x.title}</h3><p>{x.text}</p></div>)}</div>
          <p style={{ marginTop: 32 }}><a className="btn blue" href="#contact">Get your fixed price</a></p>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="in faq">
          <div className="s"><h2><Words>Common questions</Words></h2></div>
          <Faqs items={copy.faqs} />
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="in more" style={{ marginTop: 0 }}>
          <h3>Other services</h3>
          <ul>
            {SERVICES.filter((s) => s.id !== id).map((s) => (
              <li key={s.id}><b><Link className="lnk" to={`/services/${s.id}`}>{s.label}</Link></b></li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
