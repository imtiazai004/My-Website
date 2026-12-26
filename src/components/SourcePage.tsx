import { usePageSeo } from '../lib/seo';
import { BUSINESS } from '../config/business';
import { SOURCES } from '../data/source';
import PageHero from './site/PageHero';

export default function SourcePage() {
  usePageSeo({
    title: `Free Ecommerce AI Tool Downloads | ${BUSINESS.brandName}`,
    description: 'Free ZIP downloads for online sellers: AI product video workflows, ecommerce data APIs and product listings. Every entry links to its original repository.',
    canonical: `${BUSINESS.websiteUrl}/source`,
  });

  return (
    <main id="main" className="hp">
      <PageHero title="Free downloads for online sellers" lead="The open tools we share in our posts, ready to download and use. Every entry links back to its original repository." />
      <section className="band" aria-label="Downloads">
        <div className="in rows">
          {SOURCES.map((s) => (
            <div key={s.slug} data-up>
              <div><h2 className="sec-h" style={{ margin: 0 }}>{s.title}</h2><p style={{ marginTop: 10 }}>{s.meta}</p></div>
              <p>{s.description}</p>
              <div className="row" style={{ flexDirection: 'column' }}>
                <a className="btn" href={s.zipUrl} download={`${s.slug}.zip`}>Download ZIP</a>
                <a className="lnk" href={s.originUrl} target="_blank" rel="noopener noreferrer">Original on GitHub</a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
