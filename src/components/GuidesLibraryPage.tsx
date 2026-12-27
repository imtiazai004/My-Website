import { Link } from 'react-router-dom';
import { usePageSeo } from '../lib/seo';
import { BUSINESS } from '../config/business';
import { GUIDES } from '../data/guides';
import PageHero from './site/PageHero';

const CANONICAL = `${BUSINESS.websiteUrl}/guides`;

export default function GuidesLibraryPage() {
  usePageSeo({
    title: `Free Guides: Build AI Tools for Your Business | ${BUSINESS.searchName}`,
    description: `${GUIDES.length} free step-by-step guides: build an AI seller copilot, a TikTok Shop fulfilment dashboard, a price watcher and more. Read online or download the PDF.`,
    canonical: CANONICAL,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [{
        '@type': 'CollectionPage',
        '@id': `${CANONICAL}#page`,
        url: CANONICAL,
        name: `Free guides by ${BUSINESS.searchName}`,
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: GUIDES.length,
          itemListElement: GUIDES.map((g, i) => ({ '@type': 'ListItem', position: i + 1, name: g.title, url: `${CANONICAL}/${g.slug}` })),
        },
      }],
    },
  });

  return (
    <main id="main" className="hp">
      <PageHero title="Free guides to build it yourself" lead={`${GUIDES.length} step-by-step guides from ${BUSINESS.brandName}. Build real tools for your business with AI doing the heavy lifting. Read them here or download the PDFs free.`} />
      <section className="band" aria-label="All guides">
        <div className="in rows">
          {GUIDES.map((g) => (
            <Link key={g.slug} to={`/guides/${g.slug}`} data-up>
              <div><h2 className="sec-h" style={{ margin: 0 }}>{g.title}</h2><p style={{ marginTop: 10 }}>{g.meta}</p></div>
              <p>{g.description}</p>
              <span className="go">Read guide</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
