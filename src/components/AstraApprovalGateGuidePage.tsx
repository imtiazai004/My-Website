import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Download, BookOpen, FileText, CalendarCheck, ArrowUpRight } from 'lucide-react';
import Navbar from './Navbar';
import ShaderBackground from './ui/shader-background';
import { usePageSeo } from '../lib/seo';
import { BUSINESS, FOUNDER } from '../config/business';

const PDF_URL = '/guides/gpt-63-astra-approval-gate.pdf';
const GUIDE_URL = `${BUSINESS.websiteUrl}/guides/gpt-63-astra-approval-gate`;

export default function AstraApprovalGateGuidePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  usePageSeo({
    title: 'It Works 24 Hours Without Stopping. Who Checks Its Work? (Free Guide)',
    description:
      'OpenAI\'s GPT-6.3 Astra can work on one problem for more than 24 hours without stopping, at $8 and $40 per million tokens. The night-shift system that uses it safely: answers messages, confirms orders, chases follow-ups, a receipt for every action, and human approval before money or customer messages go out — plus the cost maths and the checklist.',
    canonical: GUIDE_URL,
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'It Works 24 Hours Without Stopping. Who Checks Its Work?',
      description:
        'OpenAI\'s GPT-6.3 Astra can work on one problem for more than 24 hours without stopping, at $8 and $40 per million tokens. The approval gate that keeps a never-sleeping agent honest.',
      author: { '@type': 'Person', name: FOUNDER.name, url: FOUNDER.url },
      publisher: {
        '@type': 'Organization',
        name: BUSINESS.brandName,
        url: BUSINESS.websiteUrl,
      },
      mainEntityOfPage: GUIDE_URL,
      datePublished: '2026-12-12',
      inLanguage: 'en',
    },
  });

  return (
    <div className="min-h-screen selection:bg-brand-accent selection:text-white scroll-smooth relative overflow-x-hidden">
      <ShaderBackground />
      <div className="grain-bg" />
      <div className="grid-texture" />
      <div className="soft-vignette" />

      <Navbar />

      <main className="relative z-20 px-6 pb-24 pt-36">
        <div className="mx-auto max-w-5xl">
          <Link
            to="/guides"
            className="mb-8 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-slate-500 transition-colors hover:text-brand-accent"
          >
            &larr; All guides
          </Link>

          <header className="mb-10 max-w-3xl">
            <div className="mb-4 flex w-fit items-center gap-2 rounded-full border border-brand-accent/20 bg-brand-accent/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-brand-accent">
              <CalendarCheck size={12} /> Free guide
            </div>
            <h1
              className="mb-3 text-4xl font-bold md:text-5xl"
              style={{ fontFamily: 'Poppins, sans-serif', color: '#1a7fe6' }}
            >
              It Works 24 Hours Without Stopping. Who Checks Its Work?
            </h1>
            <p className="text-lg text-slate-600">OpenAI&rsquo;s new model can work on one problem for more than 24 hours without stopping. GPT-6.3 Astra launched on 11 Dec with persistent mode, native audio and video, and the price unchanged at $8 and $40 per million tokens. A model that can run for a day can also spend for a day — the approval gate is what makes the night shift safe.</p>
            <div className="mt-3 inline-flex items-center gap-1.5 text-xs text-slate-500">
              <FileText size={13} /> PDF · 4 pages · English
            </div>
          </header>

          <div className="mb-10 flex flex-wrap gap-3">
            <a
              href={PDF_URL}
              download="GPT-63-Astra-Approval-Gate-Guide.pdf"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-accent px-6 py-3 font-semibold text-white transition-colors hover:opacity-90"
            >
              <Download size={18} /> Download PDF
            </a>
            <a
              href={PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition-colors hover:border-slate-400"
            >
              <BookOpen size={18} /> Open in new tab
            </a>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <iframe
              src={PDF_URL}
              title="It Works 24 Hours Without Stopping. Who Checks Its Work? (PDF)"
              className="h-[70vh] min-h-[480px] w-full bg-white"
            />
          </div>

          <article className="mx-auto mt-14 max-w-3xl">
            <h2 className="mb-6 text-2xl font-bold" style={{ fontFamily: 'Poppins, sans-serif', color: '#1a7fe6' }}>The full breakdown</h2>
            <div className="space-y-5 text-[17px] leading-relaxed text-slate-700">





<p>OpenAI's new model can work on one problem for more than 24 hours without stopping.</p>
<p>GPT-6.3 Astra launched on 11 Dec. Its persistent mode, in Codex and the API, lets it keep going for hours — sometimes more than a day — questioning its own assumptions as it goes. It also hears audio and watches video natively now, and the price didn't move: $8 per million input tokens, $40 per million output.</p>
<p>A worker that never sleeps sounds like free labour. It isn't. A model that can run for a day can also spend for a day, send for a day, and be wrong for a day — at 3 a.m., while nobody is watching.</p>
<p>The businesses that win with this won't be the ones with the longest-running agent. They'll be the ones with the gate: the agent answers messages, confirms orders and chases follow-ups all night, every action leaves a receipt, and nothing involving money or a customer message goes out until a human taps approve.</p>

<p>Would you let an AI work your night shift if every action needed your tap first — or does the tap defeat the point?</p>

<h3 className="pt-2 text-xl font-bold" style={{ fontFamily: 'Poppins, sans-serif', color: '#1a7fe6' }}>1. The gap: an agent that never sleeps, and nobody checking</h3>
<p>On 11 Dec 2026 OpenAI launched <strong>GPT-6.3 Astra</strong>, its new flagship model. Two changes matter for a business. First, it <strong>hears audio and watches video natively</strong> — sound and motion go in directly, not as transcripts or still frames. Second, <strong>persistent mode</strong>, available in Codex and through the API, lets the model work on a single request for hours, sometimes <strong>more than a full day</strong>, revisiting its assumptions and learning from each attempt. The price held steady: <strong>$8 per million input tokens and $40 per million output tokens</strong>, with usage limits tripled for Plus, Pro and Business subscribers.</p>
<p>That is a real capability jump. It is also a new failure shape. Every previous agent stopped quickly, so a mistake stopped quickly too. A persistent agent does not stop. Pointed at real work without limits, it can spend for a day, message customers for a day, and repeat the same wrong decision for a day — at 3 a.m., while the owner sleeps. The question the launch raises is not "how long can it work?" It is "who checks its work, and when?"</p>
<div className="border-l-4 border-brand-accent bg-slate-50 px-4 py-3"><strong>The rule of thumb:</strong> runtime is not the product. The gate around the runtime is. An agent that works all night inside clear limits beats an agent that works all night on trust.</div>

<h3 className="pt-2 text-xl font-bold" style={{ fontFamily: 'Poppins, sans-serif', color: '#1a7fe6' }}>2. The night-shift system, piece by piece</h3>
<p>The useful version of a never-sleeping agent for a small business is a night shift with a supervisor. Five pieces, each one closing a way the night can go wrong:</p>
<ul className="list-disc space-y-2 pl-6">
  <li><strong>Answers messages</strong> — the agent reads what comes in overnight on WhatsApp and the website, answers the questions it is allowed to answer (hours, prices, availability), and drafts replies to everything else instead of sending them.</li>
  <li><strong>Confirms orders</strong> — new orders and bookings get checked against the diary and stock, confirmed back to the customer, and written into the system of record. No order lives only in a chat thread.</li>
  <li><strong>Chases follow-ups</strong> — unpaid invoices, unconfirmed bookings and quiet customers get a drafted chase message, queued for the morning rather than sent at midnight.</li>
  <li><strong>A receipt for every action</strong> — every answer, confirmation and draft is logged with the time, the customer, and what the agent decided. The morning starts with a one-page brief: what came in, what was handled, what is waiting.</li>
  <li><strong>Human approval before money or messages go out</strong> — refunds, discounts, payments and any message the agent is unsure about stop at the gate. The owner taps approve, edit, or reject. Nothing involving money moves on the agent's say-so.</li>
</ul>
<p>Notice what the gate does to the maths of trust. The owner does not need the agent to be right every time; the owner needs the agent to be <em>stopped</em> every time it might be wrong about something that costs money or reputation. Routine work flows. Risky work waits. That is the whole design.</p>

<h3 className="pt-2 text-xl font-bold" style={{ fontFamily: 'Poppins, sans-serif', color: '#1a7fe6' }}>3. Why this matters now</h3>
<p>Three things changed at once. The model got persistent, so overnight work is genuinely possible instead of a demo. It got ears and eyes, so a voice note from a customer or a photo of a damaged delivery is input it can actually use. And the price stayed flat while limits tripled, so the cost of a night shift is now a budgeting question, not a luxury. Businesses that set the gate up early get the night shift. Businesses that skip the gate get the 3 a.m. surprise — and then switch the whole thing off, losing the benefit with the risk.</p>

<h3 className="pt-2 text-xl font-bold" style={{ fontFamily: 'Poppins, sans-serif', color: '#1a7fe6' }}>4. The business impact, with maths</h3>
<p>Run the numbers on one ordinary night. These are illustrative figures at the published $8 / $40 token prices — your volume will differ, the shape will not:</p>
<table className="w-full border-collapse text-[15px]">
  <thead><tr className="bg-[#0a1128] text-white"><th className="border border-slate-300 px-3 py-2 text-left">Night-shift item</th><th className="border border-slate-300 px-3 py-2 text-left">Amount</th></tr></thead><tbody>
  <tr><td className="border border-slate-300 px-3 py-2">Overnight enquiries answered (40 messages, ~200k input + 50k output tokens)</td><td className="border border-slate-300 px-3 py-2">about $3.60 in model cost</td></tr>
  <tr><td className="border border-slate-300 px-3 py-2">Bookings confirmed before morning (say 6, at £60 average)</td><td className="border border-slate-300 px-3 py-2">£360 of work secured, not left to chance</td></tr>
  <tr><td className="border border-slate-300 px-3 py-2">Follow-ups drafted and queued (invoices, no-shows, quiet customers)</td><td className="border border-slate-300 px-3 py-2">owner time saved: the first hour of the day</td></tr>
  <tr><td className="border border-slate-300 px-3 py-2">Hard budget cap per night (the kill switch)</td><td className="border border-slate-300 px-3 py-2">e.g. $10 — the agent stops, it does not overspend</td></tr>
</tbody></table>
<p>The comparison that matters is not agent versus staff. It is answered versus unanswered. A customer who messages at 11 p.m. and gets a confirmation books with you. A customer who messages at 11 p.m. and gets silence books with whoever answers first in the morning — and that is often not you. At roughly $3.60 of model cost for a night of answers, one saved booking pays for weeks of night shifts. The budget cap is what makes that maths safe: the worst night costs the cap, never more.</p>
<p>The expensive version is the ungated one. One wrong refund, one discount promised to the wrong customer, one confident wrong answer sent to fifty people — each costs more than a month of gated nights. The gate is not overhead. The gate is what makes the cheap night possible.</p>

<h3 className="pt-2 text-xl font-bold" style={{ fontFamily: 'Poppins, sans-serif', color: '#1a7fe6' }}>5. Step-by-step roadmap</h3>
<ol className="list-decimal space-y-2 pl-6">
  <li><strong>Write the rules before the prompt.</strong> List what the agent may do alone (answer hours and prices, confirm a booking), what it may only draft (chases, apologies, anything emotional), and what it may never touch (refunds, discounts, payments). This list is the gate.</li>
  <li><strong>Set the budget cap and the checkpoints.</strong> A maximum spend per night, a maximum number of messages, and a hard stop time. Decide these before the first run, not after the first bill.</li>
  <li><strong>Build the night shift as a custom app.</strong> A vibe-coding platform (v0, Lovable, Bolt or Replit) can produce the dashboard: inbox, diary, receipts log, approval queue. The model does the reading and drafting; the app enforces the rules.</li>
  <li><strong>Connect the channels.</strong> WhatsApp Business and the website chat feed one inbox. Orders and bookings write into the diary or order system the business already uses.</li>
  <li><strong>Test with the bad nights, not the good ones.</strong> An angry customer, a double booking, a request for a refund, a message in another language, a voice note. The gate should catch every one.</li>
  <li><strong>Run it gated for two weeks, then loosen one rule at a time.</strong> Read the morning brief daily. Only promote an action from "draft" to "send" after it has been right every time.</li>
</ol>
<div className="rounded-md border border-slate-200 bg-slate-50 px-4 py-3 text-[15px]">Night-shift agent for [business name]. Answer hours, prices and availability from this list: [list]. Confirm bookings into the diary. Draft — never send — replies about refunds, discounts or complaints; queue them for owner approval. Log every action. Stop at [budget] spend. Morning brief at 7 a.m.</div>

<h3 className="pt-2 text-xl font-bold" style={{ fontFamily: 'Poppins, sans-serif', color: '#1a7fe6' }}>6. Checklist: before your agent works a night shift</h3>
<ul className="list-disc space-y-2 pl-6">
  <li><strong>Approval list</strong> — is it written down what needs a human tap? Money and customer messages at minimum.</li>
  <li><strong>Budget cap</strong> — is there a hard maximum spend per night, enforced by the system, not by hope?</li>
  <li><strong>Receipts</strong> — can you see every action the agent took, with the time and the customer, in one morning brief?</li>
  <li><strong>Kill switch</strong> — can you stop the agent in one tap, from your phone, at 3 a.m.?</li>
  <li><strong>Draft queue</strong> — do uncertain replies wait for you instead of going out?</li>
  <li><strong>Bad-night test</strong> — has it survived an angry customer, a refund request and a double booking in testing?</li>
  <li><strong>Loosening plan</strong> — do rules relax one at a time, based on the receipts, never all at once?</li>
</ul>
<p>Every "not yet" on that list is a 3 a.m. surprise waiting for its first night. Fix the list first; the model is already good enough.</p>

<h3 className="pt-2 text-xl font-bold" style={{ fontFamily: 'Poppins, sans-serif', color: '#1a7fe6' }}>7. The question to ask before the first night</h3>
<p>Would you let an AI work your night shift if every action needed your tap first — or does the tap defeat the point? The honest answer is that the tap <em>is</em> the point. GPT-6.3 Astra can work for more than 24 hours without stopping, at $8 and $40 per million tokens. What it cannot do is know which of its decisions would embarrass you in the morning. That judgement stays with the owner. The businesses that get this right will not have the longest-running agent. They will have the agent whose every night ends with a clean brief, a capped bill, and nothing sent that the owner did not approve.</p>


            </div>
          </article>

          <p className="mt-8 text-center text-sm text-slate-500">
            Written by {BUSINESS.brandName} — we build websites, tools and
            applications that help businesses grow.
          </p>
        </div>
      </main>
    </div>
  );
}
