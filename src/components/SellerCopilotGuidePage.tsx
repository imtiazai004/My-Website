import GuideLayout from './site/GuideLayout';
import { usePageSeo } from '../lib/seo';
import { BUSINESS, FOUNDER } from '../config/business';

const PDF_URL = '/guides/build-your-own-ai-seller-copilot.pdf';

export default function SellerCopilotGuidePage() {
  usePageSeo({
    title: 'How to Build Your Own AI Seller Copilot | Soft Tech Solution',
    description:
      'Free guide: turn your sales playbooks into an AI copilot that answers like a specialist. Pick a coding agent and build it step by step. No coding needed.',
    canonical: `${BUSINESS.websiteUrl}/guides/build-your-own-ai-seller-copilot`,
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'Build Your Own AI Seller Copilot — Free Guide',
      description:
        'Turn your sales playbooks into an AI copilot that answers like a specialist. Pick your coding agent, build the app step by step — no coding required.',
      author: { '@type': 'Person', name: FOUNDER.name, url: FOUNDER.url },
      publisher: {
        '@type': 'Organization',
        name: BUSINESS.brandName,
        url: BUSINESS.websiteUrl,
      },
      mainEntityOfPage: `${BUSINESS.websiteUrl}/guides/build-your-own-ai-seller-copilot`,
      datePublished: '2026-10-18',
      inLanguage: 'en',
    },
  });

  return (
    <GuideLayout
      slug="build-your-own-ai-seller-copilot"
      title="Build Your Own AI Seller Copilot"
      lead={<>Your sales knowledge, trapped in your head, is worth nothing until an AI can use it. This guide shows you how to turn your playbooks — pricing rules, product research, listing optimization — into an AI copilot that answers like a specialist, not a generic chatbot. Pick your coding agent, build the app step by step, go from basic to advanced. No coding required.</>}
      pdf={PDF_URL}
      fileName="Build-Your-Own-AI-Seller-Copilot-Guide.pdf"
    >
      <p>
        Sellers are paying $49–$99/month for tools that show them
        dashboards.
      </p>
      <p>
        But no dashboard ever answered the real question:{' '}
        <em>"okay, but what should I DO next?"</em>
      </p>
      <p>
        That's the gap. And you don't need another subscription to
        close it — you can build your own AI seller copilot. No
        coding. Here's the exact path:
      </p>
      <ol>
        <li>
          <strong>Pick ONE niche</strong> and list the 10 questions
          your copilot must answer. (e.g. TikTok Shop affiliates:
          what to sell, what commission, who to partner with.)
        </li>
        <li>
          <strong>Pick your coding agent</strong> — the AI that writes
          the app for you. (For non-technical founders, start with
          Lovable: idea to live link, zero setup. The giants — Claude,
          ChatGPT, Google Antigravity — are brilliant coders, but
          they're built for developers.)
        </li>
        <li>
          <strong>Feed it your playbooks</strong> — plain-text files
          with your product research method, your pricing rules, your
          listing checklist.
        </li>
        <li>
          <strong>Connect the AI chat to those playbooks</strong>, so
          it answers like a specialist — not a generic chatbot.
        </li>
        <li>
          <strong>Test it with 5 real questions</strong> from your own
          business. Generic answer? Your playbook is thin. Fix the
          input, not the AI.
        </li>
        <li>
          <strong>Deploy it.</strong> You now have a live link — your
          own tool, built in an afternoon.
        </li>
      </ol>
      <p>
        The complete guide covers which coding agent to pick (and which
        to avoid), the exact copy-paste prompt for every step,
        troubleshooting, and the advanced moves — live data, logins,
        turning it into a product you can sell.
      </p>

    </GuideLayout>
  );
}
