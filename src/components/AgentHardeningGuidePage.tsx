import GuideLayout from './site/GuideLayout';
import { usePageSeo } from '../lib/seo';
import { BUSINESS, FOUNDER } from '../config/business';

const PDF_URL = '/guides/agent-hardening-guide.pdf';

export default function AgentHardeningGuidePage() {
  usePageSeo({
    title: 'How to Take an AI Agent From Demo to Production | Soft Tech Solution',
    description:
      'Why AI agents work in demos and fail in production, and the six hardening layers that fix it: guardrails, approvals, observability, evals and cost control.',
    canonical: `${BUSINESS.websiteUrl}/guides/agent-hardening-guide`,
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'From Demo to Production — The AI Agent Hardening Guide (Free Guide)',
      description:
        'The six layers between an AI agent demo and a production system a business can trust: scoped guardrails, approval gates for money actions, immutable observability, evals with a target score, fallbacks with human handoff, and cost controls with a kill switch — plus the build roadmap and pre-launch checklist.',
      author: { '@type': 'Person', name: FOUNDER.name, url: FOUNDER.url },
      publisher: {
        '@type': 'Organization',
        name: BUSINESS.brandName,
        url: BUSINESS.websiteUrl,
      },
      mainEntityOfPage: `${BUSINESS.websiteUrl}/guides/agent-hardening-guide`,
      datePublished: '2026-10-23',
      inLanguage: 'en',
    },
  });

  return (
    <GuideLayout
      slug="agent-hardening-guide"
      title="From Demo to Production: The AI Agent Hardening Guide"
      lead={<>Every AI agent demo works — clean data, scripted tasks, a human smiling through the rough edges. Production is a different discipline: messy inputs, unscripted edge cases and failures that happen silently. This guide covers the six hardening layers that close the gap — guardrails, approval gates, observability, evals, fallbacks and cost controls — with the honest business math, a step-by-step roadmap to a hardened agent skeleton, and the 7-point pre-launch checklist.</>}
      pdf={PDF_URL}
      fileName="Agent-Hardening-Guide.pdf"
    >
      <p>Every AI agent demo works. That&apos;s the problem.</p>
      <p>
        In the demo, the data is clean, the task is scripted, and the
        agent looks flawless. Then it meets production: messy inputs,
        edge cases nobody scripted, a tool that returns something
        unexpected at 2 AM — and it fails silently, in ways nobody
        notices until the damage is done.
      </p>
      <p>
        The distance between a demo and a production agent isn&apos;t
        the model. It&apos;s the engineering around the model. After
        building agents that run inside real businesses, I harden
        every build with the same six layers:
      </p>
      <ol>
        <li>
          <strong>Guardrails</strong> — scoped permissions,
          allowlists, sandboxed tools, least-privilege keys. The
          agent can only touch what its job requires — nothing else
          exists for it.
        </li>
        <li>
          <strong>Approval gates</strong> — money and irreversible
          actions never execute autonomously. The agent proposes, a
          human approves with one tap, then it acts.
        </li>
        <li>
          <strong>Observability</strong> — immutable logs and a trace
          for every run, so &ldquo;what did the agent do?&rdquo;
          always has an exact answer.
        </li>
        <li>
          <strong>Evals</strong> — a fixed test set runs before every
          change, against a target score. If a tweak makes the agent
          worse, you know before your customers do.
        </li>
        <li>
          <strong>Fallbacks &amp; recovery</strong> — retries,
          graceful degradation, human handoff, undo where undo
          exists. Failure is planned, not improvised.
        </li>
        <li>
          <strong>Cost controls</strong> — per-run and per-day spend
          ceilings, single-use payment instruments, and a kill switch
          that actually kills.
        </li>
      </ol>
      <p>
        Skip these and the math turns ugly fast: one unsupervised
        refund or purchase at the wrong amount costs more than the
        approval gate that would have caught it — and a silent
        failure doesn&apos;t just lose an hour, it quietly compounds
        for days before anyone sees it.
      </p>
      <p>
        The guide goes layer by layer with the concrete mechanics —
        permission scopes and deny-by-default tool registries, the
        one-tap approval pattern and single-use virtual cards,
        append-only run logs and per-run traces, a fixed eval set
        with a written target score and disaster cases, the failure
        table you write before launch, and the per-run and per-day
        ceilings that bound a bad day. It finishes with the full
        roadmap — define the job and its scope, scaffold a hardened
        skeleton with v0, Lovable, Bolt or Replit, wire the model
        APIs properly, add observability and the approval channel,
        build the eval set from real cases, then deploy behind tight
        ceilings and loosen only as the logged track record earns
        it — plus the 7-point checklist: scoped permissions,
        approval gates, immutable logs, eval set, human fallback,
        cost ceiling, kill switch. Download it above and ship agents
        that survive production.
      </p>

    </GuideLayout>
  );
}
