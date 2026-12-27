import { Link, useParams } from 'react-router-dom';
import { BUSINESS, FOUNDER, FOUNDER_JSONLD } from '../config/business';
import { CASE_STUDIES } from '../data/caseStudies';
import { WORK_SIZES, workSrcSet } from '../lib/images';
import { usePageSeo } from '../lib/seo';
import NotFound from './NotFound';
import Faqs, { faqJsonLd } from './site/Faqs';
import PageHero from './site/PageHero';
import Words from './site/Words';

export default function CasePage() {
  const { slug = '' } = useParams();
  return CASE_STUDIES[slug] ? <CaseView key={slug} slug={slug} /> : <NotFound />;
}

function CaseView({ slug }: { slug: string }) {
  const c = CASE_STUDIES[slug];
  const canonical = `${BUSINESS.websiteUrl}/work/${slug}`;

  usePageSeo({
    title: `${c.title} | ${BUSINESS.brandName}`,
    description: c.description,
    canonical,
    image: `${BUSINESS.websiteUrl}${c.shots[0].src}`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        FOUNDER_JSONLD,
        {
          '@type': 'CreativeWork',
          '@id': `${canonical}#project`,
          name: c.h1,
          description: c.answer,
          url: canonical,
          image: c.shots.map((s) => `${BUSINESS.websiteUrl}${s.src}`),
          creator: { '@id': `${BUSINESS.websiteUrl}/#organization` },
          author: { '@type': 'Person', name: FOUNDER.name, url: `${BUSINESS.websiteUrl}/about` },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Work', item: `${BUSINESS.websiteUrl}/work` },
            { '@type': 'ListItem', position: 2, name: c.h1, item: canonical },
          ],
        },
        faqJsonLd(c.faqs),
      ],
    },
  });

  return (
    <main id="main" className="hp">
      <PageHero title={c.h1} lead={c.answer} parent={{ to: '/work', label: 'Work' }}>
        <div className="row">
          <a className="btn" href="#contact">{c.open.length ? 'Get one like this' : 'Ask for a walkthrough'}</a>
          {c.open.map((o) => <a key={o.href} className="btn alt" href={o.href}>{o.label}</a>)}
        </div>
      </PageHero>

      <section className="band" aria-labelledby="need-h">
        <div className="in split">
          <div>
            <h2 id="need-h" style={{ marginBottom: 24 }}><Words>What was needed</Words></h2>
            {c.problem.map((t) => <p key={t} style={{ marginBottom: 16 }}>{t}</p>)}
          </div>
          <dl className="panel case-facts" data-up>
            {c.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="band lite" aria-labelledby="shots-h">
        <div className="in">
          <h2 id="shots-h" style={{ marginBottom: 36 }}><Words>What it looks like</Words></h2>
          <div className={c.shots.length === 2 ? 'shots pair' : 'shots'}>
            {c.shots.map((s, i) => (
              <figure key={s.src} className={i === 0 ? 'big' : undefined} data-up>
                <img src={s.src} srcSet={workSrcSet(s.src, s.width)} sizes={WORK_SIZES} alt={s.alt} width={s.width} height={s.height} loading="lazy" decoding="async" />
                <figcaption>{s.caption}</figcaption>
              </figure>
            ))}
          </div>
          {c.shotsNote && <p style={{ marginTop: 28 }}>{c.shotsNote}</p>}
        </div>
      </section>

      <section className="band" aria-labelledby="built-h">
        <div className="in">
          <h2 id="built-h" style={{ marginBottom: 28 }}><Words>What we built</Words></h2>
          <div className="rows two">{c.built.map((x) => <div key={x.title} data-up><h3>{x.title}</h3><p>{x.text}</p></div>)}</div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="in split">
          <div className="panel" data-up>
            <h2 style={{ marginBottom: 24, fontSize: 'clamp(26px,2.6vw,38px)' }}>{c.stepsTitle}</h2>
            <ol className="how">{c.steps.map((x) => <li key={x.title}><b>{x.title}</b><p>{x.text}</p></li>)}</ol>
          </div>
          <div>
            {c.quote && (
              <div className="case-said" data-up>
                <blockquote>“{c.quote.text}”</blockquote>
                <p><b>{c.quote.name}</b>, {c.quote.role}</p>
              </div>
            )}
            <h3 style={{ marginBottom: 12 }}>How it is made</h3>
            <p>{c.madeWith}</p>
            <h3 style={{ margin: '32px 0 12px' }}>Who led it</h3>
            <p><Link className="lnk" to="/about">{FOUNDER.name}</Link>, founder of {BUSINESS.brandName}, {c.led ?? 'led this project from the first call to the launch'}.</p>
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="in faq">
          <div className="s"><h2><Words>Common questions</Words></h2></div>
          <Faqs items={c.faqs} />
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="in more" style={{ marginTop: 0 }}>
          <h3>Related pages</h3>
          <ul>
            {c.related.map((r) => <li key={r.to}><b><Link className="lnk" to={r.to}>{r.label}</Link></b></li>)}
            <li><b><Link className="lnk" to="/work">All our projects</Link></b></li>
          </ul>
        </div>
      </section>
    </main>
  );
}
