import GuideLayout from './site/GuideLayout';
import { usePageSeo } from '../lib/seo';
import { BUSINESS, FOUNDER } from '../config/business';

const PDF_URL = '/guides/tikfulfill-build-guide.pdf';

export default function TikFulfillGuidePage() {
  usePageSeo({
    title: 'How to Build a TikTok Shop Fulfilment Dashboard | AI Soft Tech Solution',
    description:
      'Free step-by-step guide: build your own TikTok Shop auto-fulfilment dashboard in VS Code with Claude Code. Every prompt included, copy-paste ready.',
    canonical: `${BUSINESS.websiteUrl}/guides/tikfulfill-build-guide`,
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'TikFulfill Build Guide — Free PDF',
      description:
        'Build your own TikTok Shop auto-fulfilment dashboard in VS Code with Claude Code. Every prompt included, copy-paste ready.',
      author: { '@type': 'Person', name: FOUNDER.name, url: FOUNDER.url },
      publisher: {
        '@type': 'Organization',
        name: BUSINESS.searchName,
        url: BUSINESS.websiteUrl,
      },
      mainEntityOfPage: `${BUSINESS.websiteUrl}/guides/tikfulfill-build-guide`,
      datePublished: '2026-06-17',
      inLanguage: 'en',
    },
  });

  return (
    <GuideLayout
      slug="tikfulfill-build-guide"
      title="Build TikFulfill Yourself — the complete guide"
      lead={<>The exact step-by-step playbook to build your own TikTok Shop auto-fulfilment dashboard in VS Code with Claude Code — every prompt included, copy-paste ready. Read it right here, or download the PDF to keep.</>}
      pdf={PDF_URL}
      fileName="TikFulfill-Build-Guide.pdf"
    />
  );
}
