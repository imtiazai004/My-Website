import { BUSINESS } from '../config/business';
import { BILLING_FAQ, FAQS } from '../constants';
import { usePageSeo } from '../lib/seo';
import Faqs, { faqJsonLd } from './site/Faqs';
import PageHero from './site/PageHero';

const CANONICAL = `${BUSINESS.websiteUrl}/faq`;
const ITEMS = [...FAQS.filter((f) => f.question !== BILLING_FAQ.question), BILLING_FAQ].map((f) => ({ q: f.question, a: f.answer }));

/** Every question we are asked. The homepage shows six of them; the FAQ structured data is only here. */
export default function FaqPage() {
  usePageSeo({
    title: `Questions About Price, Time and Support | ${BUSINESS.searchName}`,
    description: 'How long a website or app takes, how the fixed price works, what support you get after launch, who owns the code and how to start.',
    canonical: CANONICAL,
    jsonLd: { '@context': 'https://schema.org', ...faqJsonLd(ITEMS), '@id': `${CANONICAL}#faq`, url: CANONICAL },
  });
  return (
    <main id="main" className="hp">
      <PageHero title="Questions people ask" lead="Price, time, support and who owns the work. If yours is not here, send it on WhatsApp and we will answer within 24 hours." />
      <section className="band"><div className="in" style={{ maxWidth: 860 }}><Faqs items={ITEMS} heading="h2" /></div></section>
    </main>
  );
}
