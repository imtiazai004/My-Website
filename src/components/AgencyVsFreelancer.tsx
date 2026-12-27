import { BUSINESS, FOUNDER } from '../config/business';
import { usePageSeo } from '../lib/seo';
import Faqs, { faqJsonLd } from './site/Faqs';
import PageHero from './site/PageHero';
import Words from './site/Words';

// Pricing checked against this site's own published facts (see public/llms.txt) —
// keep this date current whenever those facts change, same discipline as the
// competitor comparison pages on softclipper.pro.
const CHECKED = 'December 2026';

const ROWS = [
  { f: 'Pricing model', a: 'Fixed price, agreed in a written proposal before work starts', b: 'Usually hourly or per-task — final cost often moves with scope' },
  { f: 'Skills covered under one contract', a: 'Full-stack, mobile, AI/LLM integration, cloud/DevOps and API work together', b: "Typically one person's specialty — extra skills mean extra freelancers to coordinate" },
  { f: 'Who leads the work', a: `${FOUNDER.name}, the founder, leads every project from the first call to the launch`, b: 'The freelancer, alongside their other clients' },
  { f: 'If plans change', a: 'Scope, price and timeline are agreed in writing, and you own the code', b: 'Depends on what was agreed, which is often informal' },
  { f: 'NDA & IP terms', a: 'NDA signed before any confidential discussion; contracts assign 100% IP to the client', b: 'Varies by individual — often needs to be negotiated separately' },
  { f: 'Response time', a: 'Under 24 hours', b: 'Varies with the freelancer\'s other commitments' },
  { f: 'Typical timeline', a: 'Quoted upfront — landing page 1-2 weeks, full web app 4-8 weeks, enterprise system 3-6 months', b: 'Estimated, but can slip if the freelancer is juggling other clients' },
  { f: 'Post-launch support', a: '30 days included free on every project', b: 'Usually ends at delivery unless separately agreed' },
  { f: 'Best for', a: 'A multi-discipline project you want one studio accountable for, start to finish', b: 'A small, narrowly-scoped task where one specialist is genuinely all you need' },
];

const FAQS = [
  {
    q: 'Is a freelancer cheaper than an agency?',
    a: `For one small, well-defined task, often yes on an hourly basis. But a project that needs full-stack development, mobile, AI integration and cloud infrastructure usually means hiring and coordinating several freelancers — and that coordination time is a real cost. ${BUSINESS.brandName} quotes one fixed price that covers the whole scope.`,
  },
  {
    q: 'What happens if my freelancer becomes unavailable mid-project?',
    a: 'Work can stall, and it is hard to recover if nothing was put in writing. Whoever you hire, ask for a written contract and clear ownership of the code. Our project contract gives you both, so the work stays yours whatever happens.',
  },
  {
    q: `Is ${BUSINESS.brandName} a big agency or a small team?`,
    a: `It is a small, founder-led studio, not a large agency with account managers. ${FOUNDER.name} leads every project and you talk to them directly, with the contract and process structure (fixed price, NDA, IP assignment, 30 days of post-launch support) that a solo freelancer engagement typically doesn't formalise.`,
  },
  {
    q: 'When does hiring a freelancer make more sense?',
    a: 'When the task is small, narrowly scoped, and squarely inside one person\'s specialty — a quick script, a single bug fix, a one-off design tweak. For that kind of work, a good freelancer is often the faster, cheaper choice.',
  },
];

export default function AgencyVsFreelancer() {
  usePageSeo({
    title: `Software Agency vs Freelancer: Which to Hire | ${BUSINESS.searchName}`,
    description: `${BUSINESS.brandName} vs a freelancer: fixed price, NDA and full IP ownership versus hourly, one-person work. An honest side-by-side comparison.`,
    canonical: `${BUSINESS.websiteUrl}/compare/agency-vs-freelancer`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        faqJsonLd(FAQS),
      ],
    },
  });

  return (
    <main id="main" className="hp">
      <PageHero
        title="Agency or freelancer: which should you hire?"
        lead={`Hire a freelancer for a small, narrow task. Hire a team like ${BUSINESS.brandName} when the project needs several skills, a fixed price, an NDA and support after launch. A freelancer is usually one person billed hourly; we agree one price in writing before work starts and include 30 days of support.`}
      >
        <div className="facts-row"><span>Checked {CHECKED} against our own published terms</span></div>
      </PageHero>

      <section className="band" aria-labelledby="table-h">
        <div className="in">
          <div className="head">
            <h2 id="table-h"><Words>Side by side</Words></h2>
            <p>Freelancer terms vary from person to person. That column describes common patterns, not any one individual.</p>
          </div>
          <div className="sheet">
            <table>
              <thead><tr><td /><th scope="col">{BUSINESS.brandName}</th><th scope="col">A typical freelancer</th></tr></thead>
              <tbody>
                {ROWS.map((r) => (
                  <tr key={r.f}><th scope="row">{r.f}</th><td data-l={BUSINESS.brandName}>{r.a}</td><td data-l="Freelancer">{r.b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="in split">
          <div className="panel" data-up>
            <h2 className="sec-h">Choose a freelancer when</h2>
            <ul className="tick">
              <li><b>The task is small and narrow.</b> A quick script, one bug fix or a single design tweak.</li>
              <li><b>Budget is very tight.</b> A few hours of hourly work can cost less than any fixed-scope quote.</li>
              <li><b>You already know exactly what you want.</b> You need less of the scoping a larger project includes.</li>
            </ul>
          </div>
          <div className="panel dark" data-up>
            <h2 className="sec-h">Choose {BUSINESS.brandName} when</h2>
            <ul className="tick">
              <li><b>The project needs several skills.</b> Web, mobile, AI and cloud work under one contract.</li>
              <li><b>You want to talk to the person in charge.</b> The founder leads every project, with no account managers in between.</li>
              <li><b>Confidentiality must be formal.</b> An NDA before any confidential talk, and 100% of the IP assigned to you.</li>
              <li><b>You want the price fixed first.</b> One proposal and one price, agreed before work starts.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }} aria-labelledby="q-h">
        <div className="in faq">
          <div className="s"><h2 id="q-h"><Words>Common questions</Words></h2><p>Still unsure? A free 30-minute call is the fastest way to find out.</p></div>
          <Faqs items={FAQS} />
        </div>
      </section>
    </main>
  );
}
