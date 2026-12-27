import GuideLayout from './site/GuideLayout';
import { usePageSeo } from '../lib/seo';
import { BUSINESS, FOUNDER } from '../config/business';

const PDF_URL = '/guides/claimback.pdf';

export default function ClaimbackGuidePage() {
  usePageSeo({
    title: 'How to Find Amazon FBA Reimbursements You Are Owed | AI Soft Tech Solution',
    description:
      'ClaimBack finds lost, damaged and miscounted Amazon FBA units, builds the claim with evidence and tracks it to payout. Free guide with the build roadmap.',
    canonical: `${BUSINESS.websiteUrl}/guides/claimback`,
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'ClaimBack — The FBA Reimbursement Finder (Free Guide)',
      description:
        'How ClaimBack (a custom app by AI Soft Tech Solution) recovers the $2,000–$8,000 in FBA reimbursements Amazon owes most sellers: report pulling, mismatch auditing, claim case building and payout tracking — plus the step-by-step build roadmap.',
      author: { '@type': 'Person', name: FOUNDER.name, url: FOUNDER.url },
      publisher: {
        '@type': 'Organization',
        name: BUSINESS.brandName,
        url: BUSINESS.websiteUrl,
      },
      mainEntityOfPage: `${BUSINESS.websiteUrl}/guides/claimback`,
      datePublished: '2026-10-21',
      inLanguage: 'en',
    },
  });

  return (
    <GuideLayout
      slug="claimback"
      title="ClaimBack: The App I Build That Finds the Money Amazon Owes FBA Sellers"
      lead={<>I build apps for online sellers. ClaimBack is the one that finds money that is already yours: it pulls your FBA inventory and shipment reports, flags every unit Amazon lost, damaged or miscounted, builds the claim case with evidence, and tracks it to payout. This guide explains the app piece by piece, the business math, and the full build roadmap.</>}
      pdf={PDF_URL}
      fileName="ClaimBack-FBA-Reimbursement-Guide.pdf"
    >
      <p>
        I build apps for online sellers. This one might be the most
        satisfying of all — it finds money that is already yours.
      </p>
      <p>
        Here&apos;s something most Amazon FBA sellers never hear: when
        Amazon loses, damages or miscounts your inventory, Amazon owes
        you a reimbursement. It is in their own policy. What they
        don&apos;t do is tell you. No email, no alert. The money just
        sits inside your reports, unclaimed.
      </p>
      <p>
        Audits of FBA accounts keep finding the same thing: on a
        catalog doing $500K a year, unclaimed reimbursements typically
        run $2,000 to $8,000. Plus a second, quieter leak — a
        $2&ndash;$5 processing fee on every returned unit that most
        sellers never even track.
      </p>
      <p>
        Nobody claims it because checking by hand means lining up
        inventory, shipment and returns reports line by line. Hours of
        spreadsheet pain. So we built ClaimBack — a custom app that
        does the audit for you:
      </p>
      <ol>
        <li>
          <strong>Report Puller</strong> — pulls your FBA inventory and
          shipment reports from Seller Central.
        </li>
        <li>
          <strong>Mismatch Auditor</strong> — lines them up and flags
          every lost, damaged, miscounted or phantom-returned unit,
          with the evidence attached.
        </li>
        <li>
          <strong>Case Builder</strong> — turns each flag into a
          ready-to-file claim case, in the format Amazon wants.
        </li>
        <li>
          <strong>Payout Tracker</strong> — follows every claim from
          filed to paid, and totals the money recovered.
        </li>
      </ol>
      <p>
        The math is the best part. Recovering even half of what is
        owed is $1,000&ndash;$4,000 a year of pure margin. At a 15% net
        margin, you would need roughly $26,000 in extra sales to earn
        the same profit. This money needs no ads, no ranking, no
        discounts. It is already yours — Amazon is just holding it.
      </p>
      <p>
        The guide includes the full build roadmap: the exact prompts
        to scaffold the app in a vibe-coding builder, teach it to read
        your Seller Central reports, add the case builder and the
        returns-fee tracker, and deploy it to a live link — with the
        SP-API connection as the advanced step. Download it above and
        run your first audit this week.
      </p>

    </GuideLayout>
  );
}
