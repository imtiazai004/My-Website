import GuideLayout from './site/GuideLayout';
import { usePageSeo } from '../lib/seo';
import { BUSINESS, FOUNDER } from '../config/business';

const PDF_URL = '/guides/morning-briefing-agent.pdf';

export default function MorningBriefingGuidePage() {
  usePageSeo({
    title: 'How to Build an AI Morning Briefing Agent | AI Soft Tech Solution',
    description:
      'How to build an AI agent that collects overnight email, messages, orders and invoices, ranks them and sends one WhatsApp briefing at 6 AM. Prompts included.',
    canonical: `${BUSINESS.websiteUrl}/guides/morning-briefing-agent`,
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'The Morning Briefing Agent — An AI Agent That Briefs You at 6 AM (Free Guide)',
      description:
        'How the Morning Briefing Agent works: overnight collectors for email, calendar and orders, an LLM ranker that scores money waiting first, 6 AM WhatsApp delivery, and an approval lock — plus the exact ranking prompt and the step-by-step build roadmap.',
      author: { '@type': 'Person', name: FOUNDER.name, url: FOUNDER.url },
      publisher: {
        '@type': 'Organization',
        name: BUSINESS.searchName,
        url: BUSINESS.websiteUrl,
      },
      mainEntityOfPage: `${BUSINESS.websiteUrl}/guides/morning-briefing-agent`,
      datePublished: '2026-10-22',
      inLanguage: 'en',
    },
  });

  return (
    <GuideLayout
      slug="morning-briefing-agent"
      title="The Morning Briefing Agent: The AI Agent I Build That Briefs You Before Your Day Starts"
      lead={<>I build AI agents for businesses. This one collects everything that happened overnight — email, messages, appointments, orders, unpaid invoices — ranks it by what it is worth to you, and lands on your WhatsApp at 6 AM as one short brief. It never sends, replies or pays on its own: every action waits for your YES. This guide explains the agent piece by piece, the exact ranking prompt, the business math, and the full build roadmap.</>}
      pdf={PDF_URL}
      fileName="Morning-Briefing-Agent-Guide.pdf"
    >
      <p>
        I build AI agents that brief you before your day starts.
      </p>
      <p>
        Yesterday, Anthropic launched Claude Duet — a proactive AI
        agent for professionals and small-business owners. It
        doesn&apos;t wait for you to ask questions. It watches your
        apps overnight, briefs you in the morning, and asks your
        approval before it touches anything sensitive.
      </p>
      <p>
        They built a whole product around one pain I hear from every
        business owner I work with: you start the day blind. 40+
        unread emails. WhatsApp messages from three time zones.
        Today&apos;s appointments in one app, pending orders in
        another, unpaid invoices in a third. Your first hour — every
        single day — burned just figuring out what matters.
      </p>
      <p>
        So instead of joining a waitlist for someone else&apos;s
        generic agent, I build the Morning Briefing Agent — wired
        into YOUR business:
      </p>
      <ol>
        <li>
          <strong>The Collectors</strong> — Gmail, Google Calendar and
          your orders/invoices source pull everything that happened
          overnight.
        </li>
        <li>
          <strong>The Ranker</strong> — every item scored by one rule:
          money waiting first, customers waiting second, routine
          last — then drafted into one short brief.
        </li>
        <li>
          <strong>The Delivery</strong> — one WhatsApp message at
          6:00 AM, readable in five minutes with your coffee.
        </li>
        <li>
          <strong>The Approval Lock</strong> — the agent NEVER sends,
          replies or pays on its own. It lists what needs your
          decision, drafts the action, and moves only when you reply
          YES.
        </li>
      </ol>
      <p>
        The math: 45&ndash;60 minutes of morning triage a day is ~5
        hours a week, ~260 hours a year — about $6,500 of owner time
        at $25/hour. The agent cuts it to a 5-minute read. And the
        lead who messaged at midnight? He&apos;s in your 6 AM brief
        with a reply already drafted — answered before your
        competitors open their inbox.
      </p>
      <p>
        The guide includes the full build roadmap: the exact ranking
        prompt, the no-code route (Make or n8n + the Claude or OpenAI
        API + WhatsApp Cloud API) and the code route (Node/Python +
        Gmail and Calendar APIs + a cron on Vercel or Railway), the
        approval-lock wiring, and the 7-day test that tunes the brief
        to your business. Download it above and wake up briefed.
      </p>

    </GuideLayout>
  );
}
