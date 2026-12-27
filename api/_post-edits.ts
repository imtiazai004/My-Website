/**
 * Corrections applied to articles when they are shown. The originals in Firestore stay as
 * written. Applied in _blog-html.ts, for the website and the crawler pages alike.
 */
import { KEY_ARTICLES, REWRITTEN } from './_key-articles.js';
import { addServiceLink } from './_service-links.js';

interface Editable { slug: string; title: string; excerpt: string; content: string; coverImage: string; updatedAt: string | null }

const CLIPPER_POST = 'how-to-turn-long-videos-into-viral-tiktok-clips';

/** Soft Clipper is a paid app (confirmed by the owner, December 2026); the article called it free. */
const CLIPPER_EDITS: [string, string][] = [
  ['using a free AI tool', 'using an AI tool'],
  ['automatically using AI — for free.', 'automatically using AI.'],
  ['Do it free with Soft Clipper', 'Do it with Soft Clipper'],
  ['is a free Windows app', 'is a paid Windows and Mac app'],
  ['[Download Soft Clipper for Windows (free)]', '[Get Soft Clipper for Windows and Mac]'],
  ['Everything runs on your own PC', 'Everything runs on your own computer'],
  ['Is it really free?\nYes. The app is free; AI features', 'Is Soft Clipper free?\nNo. It is a paid app, sold as a one-time purchase. AI features'],
  ['[Download Soft Clipper — free for Windows]', '[Get Soft Clipper for Windows and Mac]'],
];

/**
 * Figures nobody could trace were taken out and the rest now link to their source (checked
 * 27 December 2026). Invented people and shops are named as examples.
 */
export const FACT_EDITS: Record<string, [string, string][]> = {
  'ai-agent-answers-your-google-reviews': [
    ['A 1-star review sat unanswered for 21 days while hundreds of people read it. Google is now automating the whole reputation surface — and an agent', 'Picture a 1-star review that sits unanswered for 21 days while new customers read it. Google is adding its own review and messaging tools, and an agent'],
    ['A customer left a 1-star review on a Tuesday. Nobody on the team saw it until three weeks later — by then, hundreds of people had read it, and the damage was done.', 'Picture this: a customer leaves a 1-star review on a Tuesday, and nobody on the team sees it until three weeks later. Everyone who looked the business up in that time has read it.'],
    ['Google is automating this whole surface now. Its Business Home hub — a closed beta that opened on 22 October 2026 — lets owners answer reviews inside one Gemini-run dashboard, and its AI messaging pilot replies to customers straight from Search and Maps. The shift is real: 95% of small businesses using AI for customer service report better response quality.', 'Google is moving this way too. [Business Home](https://support.google.com/businesshome/answer/17190673), a closed beta for selected businesses in the US and UK, lets owners respond to reviews in one place built with its Gemini models. A separate pilot, [AI-powered messaging](https://seroundtable.com/google-business-profiles-ai-powered-messaging-42419.html), answers routine questions from customers who find the business in Search or Maps.'],
    ['The review sat there for 21 days. It did not have to.', 'A review does not have to sit there for 21 days.'],
  ],
  'ai-agent-reactivates-dormant-customers': [
    ['AI agents are now winning back quiet customers — 58% of small employers already use them, and reactivation is one of the top jobs agents actually do.', 'An AI agent can spot the customers who went quiet and draft a personal message to bring each one back.'],
    ['Winning a brand-new customer costs far more than bringing back one who already trusts you — yet most owners spend all their energy chasing strangers while their regulars slip away unnoticed.', 'A regular already knows you and trusts you, yet it is easy to spend all your energy chasing strangers while your regulars slip away unnoticed.'],
    ['This is exactly the job AI agents are quietly taking over. In 2026, 58% of small employers already use AI agents, and usage surged 5x in the first half of the year. Re-engaging dormant customers with tailored messages is one of the top things those agents actually do — and 48% of small businesses using AI tools now save 4+ hours a week. Only 23% of agent deployments see real ROI. The ones that do are aimed at a real, measurable job — and bringing a customer back is exactly that.', 'This is a good first job for an AI agent. Among small businesses that use AI, [28% now use AI agents, up from 17% in July 2025](https://gusto.com/resources/gusto-insights/smb-ai-use-2026), according to the payroll company Gusto. An agent earns its place when it has one clear job you can measure, and bringing a customer back is exactly that.'],
    ['send a win-back to Emily, watch', 'send a win-back to Emily, a sample customer, watch'],
  ],
  'gym-membership-churn-early-warning': [
    ['By month 3 the member is gone, and winning back a churned member costs five times more than keeping one.', 'By month 3 the member is gone, and it is much easier to keep a member than to win one back.'],
    ['Daniel Moore\'s attendance fell from 5 visits a week to zero over five weeks — and nobody called him. Nobody sent an offer. Nobody noticed.', 'Take Daniel Moore, a sample member in our demo: his attendance falls from 5 visits a week to zero over five weeks. In most gyms nobody would call him, because nobody would notice.'],
  ],
  'whatsapp-evicts-ai-agents-december-14': [
    ['It raised $1 billion in September at a $10 billion valuation, says it has millions of users, and its founder Noah Shinn has said annual transaction volume was approaching $1 billion, about half of it travel. Shinn announced', 'It [raised $1 billion in September at a $10 billion valuation](https://ppc.land/meta-cuts-ai-agent-instinct-off-whatsapp-in-most-of-the-world/) and says it has millions of users. Its founder Noah Shinn announced'],
    ['Twin, another agent company with more than $9 million raised, got the same notice.', 'Twin, an agent company from Paris, is affected too.'],
    ['while its own assistant sits prominently inside WhatsApp, and it says it is minded to impose interim measures restoring access while it investigates. The European Commission has already ordered Meta to restore free access for rival assistants in Europe. So the map is now split: the same agent is legal in Berlin, blocked in London pending the fight, and gone in most of the rest of the world.', 'while its own assistant sits prominently inside WhatsApp. In the days after the cutoff it [told Meta to let other AI agents back in while it investigates](https://techcrunch.com/2026/12/15/uks-cma-orders-whatsapp-to-allow-other-ai-agents-after-it-blocked-instinct/). The European Commission had already ordered Meta to restore access for rival assistants in June. So the map is split: regulators keep the door open in Europe and the UK, while the same agent is gone in most of the rest of the world.'],
  ],
  'ai-agents-get-their-own-phone-number': [
    ['That is what AgentPhone raised $4.5 million in seed funding to do. The round, announced on 9 December 2026, was backed by', 'That is what AgentPhone [raised $4.5 million in seed funding](https://techcrunch.com/2026/12/09/agentphone-raises-4-5m-to-give-ai-agents-their-own-phone-numbers/) to do. The round, reported by TechCrunch on 9 December 2026, was backed by'],
    ['The demo above shows the flow for Maple Dental Studio:', 'The demo above shows the flow for Maple Dental Studio, an example clinic:'],
    ['launched in April, funded this week, and', 'launched in April, funded in December, and'],
  ],
  'ai-agents-live-in-text-messages': [
    ['That is the shift TechCrunch mapped on 21 November 2026, in a roundup of the AI agents now living inside text messages.', 'That is the shift TechCrunch mapped on 21 November 2026, in [a roundup of the AI agents now living inside text messages](https://techcrunch.com/2026/11/21/all-the-ai-agents-that-can-live-in-your-text-messages/).'],
    ['The money following this idea is serious. Instinct raised', 'The money following this idea is serious, by the figures in that roundup. Instinct raised'],
  ],
};

const everywhere = (text = '') => text
  // The Soft Clipper repository is no longer public.
  .replaceAll('https://cdn.jsdelivr.net/gh/imtiazai004/Soft-Clipper@main/website/soft-clipper.svg', 'https://aisofttechsolution.com/work/clipper.webp')
  .replaceAll('https://github.com/imtiazai004/Soft-Clipper/releases/latest/download/Soft-Clipper.zip', 'https://softclipper.pro/')
  // A website has no DMs: readers reach us on WhatsApp.
  .replace(/\bDM me( "[A-Z]+")?/g, 'Message me$1 on WhatsApp');

export function editPost<T extends Editable>(post: T): T {
  const edited = correct(post);
  return { ...edited, content: addServiceLink(edited.slug, edited.content) };
}

function correct<T extends Editable>(post: T): T {
  const full = KEY_ARTICLES[post.slug];
  if (full && (post.updatedAt ?? '') < REWRITTEN) return { ...post, ...full, updatedAt: REWRITTEN };
  const fixed = { ...post, excerpt: everywhere(post.excerpt), content: everywhere(post.content), coverImage: everywhere(post.coverImage) };
  const facts = FACT_EDITS[post.slug];
  if (facts) {
    const sourced = (text: string) => facts.reduce((t, [from, to]) => t.replace(from, () => to), text);
    return { ...fixed, excerpt: sourced(fixed.excerpt), content: sourced(fixed.content) };
  }
  if (post.slug !== CLIPPER_POST) return fixed;
  const paid = (text: string) => CLIPPER_EDITS.reduce((t, [from, to]) => t.replaceAll(from, to), text);
  return { ...fixed, title: 'How to Turn Long Videos Into Viral TikTok Clips', excerpt: paid(fixed.excerpt), content: paid(fixed.content) };
}
