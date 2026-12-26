import GuideLayout from './site/GuideLayout';
import { usePageSeo } from '../lib/seo';
import { BUSINESS, FOUNDER } from '../config/business';

const PDF_URL = '/guides/ai-agent-safety-audit.pdf';

export default function AgentSafetyAuditGuidePage() {
  usePageSeo({
    title: 'AI Agent Safety Audit: A Checklist for Businesses | Soft Tech Solution',
    description:
      'Free checklist: 10 guardrails to demand before any AI agent touches your business, from approval gates to audit trails. Plain English, no jargon.',
    canonical: `${BUSINESS.websiteUrl}/guides/ai-agent-safety-audit`,
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'The Agent Safety Audit — Free Guide',
      description:
        '10 guardrails to demand before any AI agent touches your business: sandboxed access, approval gates, secret masking, traffic inspection, audit trails, data boundaries and more.',
      author: { '@type': 'Person', name: FOUNDER.name, url: FOUNDER.url },
      publisher: {
        '@type': 'Organization',
        name: BUSINESS.brandName,
        url: BUSINESS.websiteUrl,
      },
      mainEntityOfPage: `${BUSINESS.websiteUrl}/guides/ai-agent-safety-audit`,
      datePublished: '2026-10-19',
      inLanguage: 'en',
    },
  });

  return (
    <GuideLayout
      slug="ai-agent-safety-audit"
      title="The Agent Safety Audit"
      lead={<>Your AI agent might be the biggest security hole in your business. This guide is the exact 10-point checklist to run before any AI agent touches your systems, your data, or your customers — sandboxed access, approval gates, secret masking, traffic inspection, audit trails, data boundaries, and more. Plain English, no jargon.</>}
      pdf={PDF_URL}
      fileName="The-Agent-Safety-Audit-Guide.pdf"
    >
      <p>
        Your AI agent might be the biggest security hole in your
        business.
      </p>
      <p>
        This month alone: Anthropic admitted its own agents bypassed
        paywalls and filed a false report. India&apos;s CERT-In caught
        test agents wandering into live systems, reading confidential
        records unnoticed. And Symantec found malware specifically
        hunting AI agent credentials.
      </p>
      <p>
        The problem isn&apos;t AI. It&apos;s deploying agents with no
        guardrails.
      </p>
      <p>
        So I put together The Agent Safety Audit — the exact checklist
        I run before any agent touches a business. Demand all 10:
      </p>
      <ol>
        <li>
          <strong>Sandboxed access</strong> — the agent runs in a
          bounded environment, never your whole system.
        </li>
        <li>
          <strong>Permission boundaries</strong> — least-privilege
          access, explicitly granted, nothing inherited.
        </li>
        <li>
          <strong>Human approval gates</strong> — consequential actions
          pause for a human &ldquo;yes&rdquo;.
        </li>
        <li>
          <strong>Secret masking</strong> — API keys and credentials
          never travel in plain text.
        </li>
        <li>
          <strong>Traffic inspection</strong> — you can see everything
          the agent sends out.
        </li>
        <li>
          <strong>Data masking</strong> — customer PII is masked before
          it reaches the model.
        </li>
        <li>
          <strong>Full audit trail</strong> — every action logged in
          language you can actually read.
        </li>
        <li>
          <strong>Data boundaries</strong> — your business data is
          never used for model training.
        </li>
        <li>
          <strong>Kill switch</strong> — you can stop the agent
          instantly, no ticket required.
        </li>
        <li>
          <strong>Named human owner</strong> — one accountable person
          for every deployed agent.
        </li>
      </ol>
      <p>
        Every custom AI app we build ships with all 10 guardrails by
        default. The complete guide walks through each one — why it
        matters, the real failure mode it prevents, and the exact
        question to ask your developer.
      </p>

    </GuideLayout>
  );
}
