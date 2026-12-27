import { Link, useParams } from 'react-router-dom';
import { BUSINESS } from '../config/business';
import { INDUSTRIES, INDUSTRY_PAGES } from '../data/industries';
import { usePageSeo } from '../lib/seo';
import NotFound from './NotFound';
import Faqs, { faqJsonLd } from './site/Faqs';
import PageHero from './site/PageHero';
import Words from './site/Words';

export default function IndustryPage() {
  const { id = '' } = useParams();
  return INDUSTRY_PAGES[id] ? <IndustryView key={id} id={id} /> : <NotFound />;
}

function IndustryView({ id }: { id: string }) {
  const copy = INDUSTRY_PAGES[id];
  const canonical = `${BUSINESS.websiteUrl}/industries/${id}`;
  const demoUrl = `/demos/${copy.demo.slug}`;

  usePageSeo({
    title: `${copy.title} | ${BUSINESS.brandName}`,
    description: copy.description,
    canonical,
    image: `${BUSINESS.websiteUrl}${copy.demo.image}`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': `${canonical}#service`,
          name: copy.h1,
          description: copy.answer,
          url: canonical,
          provider: { '@id': `${BUSINESS.websiteUrl}/#organization` },
          areaServed: 'Worldwide',
          audience: { '@type': 'Audience', audienceType: INDUSTRIES.find((x) => x.id === id)?.name },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Industries', item: `${BUSINESS.websiteUrl}/industries` },
            { '@type': 'ListItem', position: 2, name: copy.h1, item: canonical },
          ],
        },
        faqJsonLd(copy.faqs),
      ],
    },
  });

  return (
    <main id="main" className="hp">
      <PageHero title={copy.h1} lead={copy.answer} parent={{ to: '/industries', label: 'Industries' }}>
        <div className="row"><a className="btn" href="#contact">Get a fixed price</a><a className="btn alt" href={demoUrl} target="_blank" rel="noopener">Try the demo</a></div>
      </PageHero>

      <section className="band" aria-labelledby="lost-h">
        <div className="in">
          <div className="head"><h2 id="lost-h"><Words>Where jobs get lost</Words></h2></div>
          <div className="rows">
            {copy.problems.map((x) => <div key={x.problem} data-up><h3>{x.problem}</h3><p>{x.detail}</p><span className="go">{x.system}</span></div>)}
          </div>
        </div>
      </section>

      <section className="band lite" id="proof" aria-labelledby="demo-h">
        <div className="in split" style={{ alignItems: 'center' }}>
          <a href={demoUrl} target="_blank" rel="noopener" aria-label="Open the demo" data-up>
            <img src={copy.demo.image} alt={`Screenshot of the ${copy.demo.title.toLowerCase()} demo with sample data`} width={1280} height={800} style={{ width: '100%', height: 'auto', borderRadius: 18 }} loading="lazy" decoding="async" />
          </a>
          <div>
            <h2 id="demo-h"><Words>{copy.demo.title}</Words></h2>
            <p style={{ margin: '20px 0 26px' }}>{copy.demo.text}</p>
            <div className="row"><a className="btn blue" href={demoUrl} target="_blank" rel="noopener">Open the demo</a></div>
            <p style={{ marginTop: 26 }}>For a finished client project with booking and a dashboard, see <Link className="lnk" to="/work/greater-heights-hair">how we built Greater Heights Hair</Link>.</p>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="in split">
          <div>
            <h2 style={{ marginBottom: 28 }}><Words>What you get</Words></h2>
            <ul className="tick">{copy.includes.map((x) => <li key={x} data-up>{x}</li>)}</ul>
          </div>
          <div className="panel" data-up>
            <h3>How it goes</h3>
            <ol className="how">{copy.steps.map((x) => <li key={x.title}><b>{x.title}</b><p>{x.text}</p></li>)}</ol>
          </div>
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
          <h3>Related pages</h3>
          <ul>
            <li><b><Link className="lnk" to="/services/websites">Websites with a complete booking system</Link></b></li>
            <li><b><Link className="lnk" to="/services/automation">Booking, reminder and payment systems</Link></b></li>
            <li><b><Link className="lnk" to="/blog/home-service-job-scheduling-chaos">The plumber who shows up late loses twice</Link></b></li>
            <li><b><Link className="lnk" to="/blog/ai-voice-receptionist-missed-calls">How to stop losing missed calls</Link></b></li>
            <li><b><Link className="lnk" to="/industries">Every industry we work in</Link></b></li>
          </ul>
        </div>
      </section>
    </main>
  );
}
