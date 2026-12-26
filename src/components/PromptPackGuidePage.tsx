import GuideLayout from './site/GuideLayout';
import { usePageSeo } from '../lib/seo';
import { BUSINESS, FOUNDER } from '../config/business';

const PDF_URL = '/guides/client-website-prompt-pack.pdf';

export default function PromptPackGuidePage() {
  usePageSeo({
    title: 'Prompts to Build a Client Website in a Weekend | Soft Tech Solution',
    description:
      'The 4 prompts behind every client website we ship: discovery, design brief, copy polish and QA. Copy-paste ready, plus a weekend build checklist.',
    canonical: `${BUSINESS.websiteUrl}/guides/client-website-prompt-pack`,
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'The Prompt Pack — Build a Client Website in a Weekend (Free Guide)',
      description:
        'The exact 4 AI prompts used to build client websites in a weekend: a discovery interview prompt, a design brief prompt, a copy polisher prompt, and a ruthless QA prompt — all copy-paste ready, with the weekend build checklist.',
      author: { '@type': 'Person', name: FOUNDER.name, url: FOUNDER.url },
      publisher: {
        '@type': 'Organization',
        name: BUSINESS.brandName,
        url: BUSINESS.websiteUrl,
      },
      mainEntityOfPage: `${BUSINESS.websiteUrl}/guides/client-website-prompt-pack`,
      datePublished: '2026-10-20',
      inLanguage: 'en',
    },
  });

  return (
    <GuideLayout
      slug="client-website-prompt-pack"
      title="The Prompt Pack I Use to Build a Client Website in a Weekend"
      lead={<>Most AI-built websites look identical because the prompts behind them are identical. This guide gives you the exact 4 prompts we run on every client build — the discovery interview, the design brief, the copy polisher, and the QA gate — copy-paste ready, plus the weekend build checklist and the build roadmap that turns the pack into a finished custom website.</>}
      pdf={PDF_URL}
      fileName="The-Prompt-Pack-Client-Website-Guide.pdf"
    >
      <p>
        Type &ldquo;build me a website&rdquo; into any AI tool and you
        get the same template everyone else got — the same hero, the
        same filler copy, the same &ldquo;welcome to our website&rdquo;
        energy. That is why most AI-built websites look identical: the
        prompts behind them are identical.
      </p>
      <p>
        We stopped improvising. Every client website we build now runs
        on the same 4 prompts, in the same order:
      </p>
      <ol>
        <li>
          <strong>The Discovery Interview</strong> — 12 questions, one
          at a time, that pull the truth out of the business before any
          design: the single action a visitor must take, the
          customer&apos;s biggest fear, the proof, the competitor&apos;s
          weak spot.
        </li>
        <li>
          <strong>The Design Brief</strong> — turns those answers into
          a selling structure: a hero headline that states the outcome,
          the page order, a 3-color palette, typography, and the exact
          call-to-action — mobile-first, no filler sections.
        </li>
        <li>
          <strong>The Copy Polisher</strong> — rewrites everything so
          it sells without sounding like an ad: headlines as outcomes,
          features as benefits, every unprovable claim deleted.
        </li>
        <li>
          <strong>The QA Gate</strong> — tests the finished site like a
          customer on their phone at 11pm: the main action in under 3
          taps, tappable phone numbers, nothing broken at 360px width,
          PASS or FAIL with the exact fix.
        </li>
      </ol>
      <p>
        Discovery, brief, copy and QA used to take 10&ndash;14 hours
        per project. With the pack it is about 2 — which is how a client
        gets a first demo in 48 hours instead of next week.
      </p>
      <p>
        The prompts are the engine. The meal is the finished custom
        website — with 24/7 AI chatbot, WhatsApp Business integration,
        and booking and follow-up automation, the parts prompts
        can&apos;t do alone. The guide includes the full build roadmap:
        first draft with modern AI site builders, refined in code,
        deployed on Vercel or Netlify.
      </p>

    </GuideLayout>
  );
}
