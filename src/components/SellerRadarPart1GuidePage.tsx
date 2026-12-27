import GuideLayout from './site/GuideLayout';
import { usePageSeo } from '../lib/seo';
import { BUSINESS, FOUNDER } from '../config/business';

const PDF_URL = '/guides/sellerradar-part-1.pdf';

export default function SellerRadarPart1GuidePage() {
  usePageSeo({
    title: 'How to Do TikTok Shop Product Research | AI Soft Tech Solution',
    description:
      'SellerRadar Part 1: a TikTok Shop research app that ranks products by sales velocity and X-rays competitor shops for gaps. Free guide with the build roadmap.',
    canonical: `${BUSINESS.websiteUrl}/guides/sellerradar-part-1`,
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'SellerRadar Part 1 — TikTok Shop Product Research (Free Guide)',
      description:
        'How SellerRadar (a custom research app by AI Soft Tech Solution) finds winning TikTok Shop products and X-rays competitor shops: filters by region, price, rating, units sold and velocity, plus competitor gap analysis. Part 1 of 2.',
      author: { '@type': 'Person', name: FOUNDER.name, url: FOUNDER.url },
      publisher: {
        '@type': 'Organization',
        name: BUSINESS.brandName,
        url: BUSINESS.websiteUrl,
      },
      mainEntityOfPage: `${BUSINESS.websiteUrl}/guides/sellerradar-part-1`,
      datePublished: '2026-10-20',
      inLanguage: 'en',
    },
  });

  return (
    <GuideLayout
      slug="sellerradar-part-1"
      title="SellerRadar Part 1: Find What to Sell and Who You're Up Against"
      lead={<>Most TikTok Shop sellers guess — they scroll, copy a big shop and hope. This guide covers the first two modules of SellerRadar, the custom research app we built for TikTok Shop sellers: the Product Finder and the Shop &amp; Competitor X-Ray — filters, a sample X-ray, the gap list, and the full build roadmap.</>}
      pdf={PDF_URL}
      fileName="SellerRadar-Part-1-Guide.pdf"
    >
      <p>
        Most TikTok Shop sellers pick products by scrolling. Then they
        wonder why nothing sells.
      </p>
      <p>
        Here&apos;s the pattern we keep seeing: a seller watches three
        viral videos, copies what a big shop is selling, lists it —
        and discovers (too late) that the product peaked weeks ago, the
        margins were dead, and the &ldquo;big&rdquo; shop they copied
        was coasting on one old video.
      </p>
      <p>
        Guessing is not a strategy. So we built SellerRadar — a custom
        research app that runs the same 6-step pipeline every time.
        Part 1 covers the first two modules, because product choice is
        the 80% decision: a great video can&apos;t save a dead product.
      </p>
      <ol>
        <li>
          <strong>The Product Finder</strong> — filters the TikTok Shop
          catalog by region, price band, rating floor, units sold and
          sales velocity. You feed it a category, a price range and a
          country; it returns a ranked shortlist of 10&ndash;20
          products that are accelerating — not just big. A sample
          filter recipe: UK, &pound;5&ndash;&pound;25, rating 4.5+,
          500+ units sold in 30 days, positive 7-day velocity.
        </li>
        <li>
          <strong>The Shop &amp; Competitor X-Ray</strong> — takes any
          rival shop and returns a one-page X-ray card: product count,
          ratings, service metrics and sales performance, plus the gap
          list — what they don&apos;t sell, who they don&apos;t serve,
          where they&apos;re weak. The rule: never copy a
          competitor&apos;s product blindly. Copy their weakness.
        </li>
      </ol>
      <p>
        Done by hand, this research takes most sellers 2&ndash;3 hours
        a day — 60 to 90 hours a month. SellerRadar compresses it into
        a 10-minute morning brief. And it stops the most expensive
        beginner mistake: picking a product (and later, creators) by
        loudness instead of evidence.
      </p>
      <p>
        The guide includes the full build roadmap: a coding agent, a
        TikTok Shop data source (honest note: the data layer is usually
        paid), the two starter research prompts, a simple dashboard,
        and deployment. Part 2 — tomorrow — adds the Viral Video
        Finder, the Creator Matcher, the Hook Decoder and the Action
        Plan Generator.
      </p>

    </GuideLayout>
  );
}
