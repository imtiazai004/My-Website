/** Free guides at /guides/<slug> — also used by the sitemap and llms.txt. */
export interface Guide {
  slug: string;
  badge: string;
  title: string;
  description: string;
  meta: string;
  /** ISO date the guide was published or last updated (sitemap lastmod). */
  updated: string;
}

export const GUIDES: Guide[] = [
  {
    slug: 'gpt-63-astra-approval-gate',
    updated: '2026-12-12',
    badge: 'New',
    title: 'It Works 24 Hours Without Stopping. Who Checks Its Work?',
    description:
      'OpenAI\'s GPT-6.3 Astra can work on one problem for more than 24 hours without stopping, at $8 and $40 per million tokens. The night-shift system that uses it safely: answers messages, confirms orders, chases follow-ups, a receipt for every action, and human approval before money or customer messages go out — plus the cost maths and the checklist.',
    meta: 'PDF · 4 pages · English',
  },
  {
    slug: 'sevenrooms-auto-renewal-trap',
    updated: '2026-12-11',
    badge: 'New',
    title: '90 Days\' Notice. Renewed for 24 Months Anyway.',
    description:
      'Briars Inn gave 90 days\' notice to cancel SevenRooms — and got auto-renewed for 24 months anyway. The £370-a-month fee, the customer data the restaurant cannot reach, the tables that unassign into double bookings, and the £4,440-a-year bill. The own booking system that keeps the diary and the customer list with the restaurant, plus the checklist to read before signing any booking platform.',
    meta: 'PDF · 4 pages · English',
  },
  {
    slug: 'ecommerce-ai-tools',
    updated: '2026-11-05',
    badge: 'New',
    title: 'The Ecommerce AI Tools Guide',
    description:
      'The repo that helps ecommerce sellers — five AI product-video workflows (Image to Video, URL to Video, Avatar Video, Video Clone, Bulk Video), a marketplace data directory for Amazon, TikTok, 1688, Shopify, Shopee and Walmart, and a free Product Gallery page built for search and AI discovery — plus the dashboard I will build out of it and the full build roadmap.',
    meta: 'PDF · 5 pages · English',
  },
  {
    slug: 'amazon-return-rule',
    updated: '2026-11-03',
    badge: 'Guide',
    title: 'The Amazon Return-Rule Dashboard',
    description:
      'The app that saves Amazon sellers from losing dollars — a 7-day label clock on every FBM return, auto prepaid labels through the returns workflow, a returnless-refund guard, and fee-category alerts for the 31 October move. The illustrative $3,000-a-year refund math and the full build roadmap.',
    meta: 'PDF · 5 pages · English',
  },
  {
    slug: 'account-health',
    updated: '2026-10-29',
    badge: 'Guide',
    title: 'The Account-Health App — Stops One Bad Week From Freezing a TikTok Shop',
    description:
      'The app that watches a TikTok Shop Account Health Rating — live score and milestone distance, WhatsApp alerts before the freeze, violation breakdown, cancellation and dispatch gauges, and the policy-quiz recovery path. The illustrative slide math and the full build roadmap.',
    meta: 'PDF · 3 pages · English',
  },
  {
    slug: 'show-once-automation-repetitive-tasks',
    updated: '2026-11-02',
    badge: 'Guide',
    title: 'ShowOnce — The App That Learns Any Repetitive Job by Watching You Do It Once',
    description:
      'The app that learns any repetitive job by watching you do it once — the demonstration recorder, the replay engine, connected systems in one workflow, the human checkpoint, the exception queue, and the time-saved dashboard. The illustrative time math and the full build roadmap.',
    meta: 'PDF · 3 pages · English',
  },
  {
    slug: 'competitor-price-watch',
    updated: '2026-10-27',
    badge: 'Guide',
    title: 'Competitor Price Watch — The App That Tracks Competitors Prices',
    description:
      'The app that tracks competitors prices — alerts you the moment a rival cuts a price, guards your margin with a floor, and reprices by your rules. The five pieces, the illustrative leak math, and the full build roadmap.',
    meta: 'PDF · 3 pages · English',
  },
  {
    slug: 'fee-stack-calculator',
    updated: '2026-10-26',
    badge: 'Guide',
    title: 'The Fee-Stack Calculator',
    description:
      'The app Imtiaz is building for an agency that shows marketplace sellers the fees their calculator misses — across TikTok Shop, Amazon, Etsy, and eBay. The verified fee stacks, the $50,000-month math, the multi-marketplace adapter architecture and the full build roadmap.',
    meta: 'PDF · 8 pages · English',
  },
  {
    slug: 'agent-hardening-guide',
    updated: '2026-10-23',
    badge: 'Guide',
    title: 'From Demo to Production — The AI Agent Hardening Guide',
    description:
      'Why AI agent demos always work and production agents fail silently — and the six hardening layers that close the gap: guardrails, approval gates, observability, evals, fallbacks and recovery, and cost controls. Includes the hardened skeleton prompt, the business math, the step-by-step build roadmap and the 7-point pre-launch checklist.',
    meta: 'PDF · 10 pages · English',
  },
  {
    slug: 'morning-briefing-agent',
    updated: '2026-10-22',
    badge: 'Guide',
    title: 'The Morning Briefing Agent — An AI Agent That Briefs You at 6 AM',
    description:
      'The custom agent built for business owners: it collects overnight email, messages, orders and invoices, ranks them (money waiting first, customers waiting second), delivers one WhatsApp brief at 6 AM, and never acts without your YES. Includes the exact ranking prompt, the business math and the full build roadmap.',
    meta: 'PDF · 9 pages · English',
  },
  {
    slug: 'claimback',
    updated: '2026-10-21',
    badge: 'Guide',
    title: 'ClaimBack — The FBA Reimbursement Finder',
    description:
      'The custom app built for Amazon FBA sellers: it pulls Seller Central reports, flags every lost, damaged or miscounted unit, builds the claim case with evidence, and tracks it to payout. Plus the returns-fee leak, the business math and the full build roadmap.',
    meta: 'PDF · 9 pages · English',
  },
  {
    slug: 'sellerradar-part-1',
    updated: '2026-10-20',
    badge: 'Guide',
    title: 'SellerRadar Part 1 — TikTok Shop Product Research',
    description:
      'Modules 1-2 of the custom TikTok Shop research app: the Product Finder (rank products by sales velocity, rating and price) and the Shop & Competitor X-Ray (gaps, ratings, service metrics). Filters, sample X-ray and the full build roadmap.',
    meta: 'PDF · 8 pages · English',
  },
  {
    slug: 'client-website-prompt-pack',
    updated: '2026-10-20',
    badge: 'Guide',
    title: 'The Prompt Pack — Client Website in a Weekend',
    description:
      'The exact 4 prompts behind every client website we ship: the discovery interview, the design brief, the copy polisher, and the QA gate — copy-paste ready, plus the weekend build checklist.',
    meta: 'PDF · 8 pages · English',
  },
  {
    slug: 'tiktok-shop-outreach-seller-guide',
    updated: '2026-10-19',
    badge: 'Guide',
    title: 'TikTok Shop Outreach — Seller Guide',
    description:
      'The AffiliatePilot playbook: a custom app that recruits TikTok creators to sell your products through shoppable videos and LIVE streams — on commission, zero ad spend up front.',
    meta: 'PDF · 6 pages · English',
  },
  {
    slug: 'ai-agent-safety-audit',
    updated: '2026-10-19',
    badge: 'Guide',
    title: 'The Agent Safety Audit',
    description:
      '10 guardrails to demand before any AI agent touches your business — sandboxing, approval gates, secret masking, audit trails, data boundaries and more. Plain English, no jargon.',
    meta: 'PDF · 8 pages · English',
  },
  {
    slug: 'build-your-own-ai-seller-copilot',
    updated: '2026-10-18',
    badge: 'Guide',
    title: 'Build Your Own AI Seller Copilot',
    description:
      'Turn your sales playbooks into an AI copilot that answers like a specialist. Pick your coding agent, build the app step by step — no coding required.',
    meta: 'PDF · 11 pages · English',
  },
  {
    slug: 'tikfulfill-build-guide',
    updated: '2026-10-14',
    badge: 'Guide',
    title: 'TikFulfill Build Guide',
    description:
      'Build your own TikTok Shop auto-fulfilment dashboard in VS Code with Claude Code — every prompt included, copy-paste ready.',
    meta: 'PDF · 13 pages · English',
  },
];

export const GUIDE_COUNT = GUIDES.length;
