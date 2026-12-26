import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { DEFAULT_SECTION_SETTINGS, BILLING_FAQ, FAQS } from '../../constants';
import { DEMO_APPS } from '../../data/demos';
import { PROJECTS, FEATURED_PROJECTS, type WorkProject } from '../../data/projects';
import { SERVICES } from '../../data/services';
import { HOME_JSONLD, HOME_SEO } from '../../lib/homeSeo';
import { readingTime } from '../../lib/markdown';
import { flowText, playOpening } from '../../lib/motion';
import { usePageSeo } from '../../lib/seo';
import type { BlogPost, SectionSettings, Testimonial } from '../../types';
import Faqs, { faqJsonLd } from '../site/Faqs';
import ProjectShot from '../site/ProjectShot';
import Words from '../site/Words';
import SampleChat from './SampleChat';

const WAVES = 'Order confirmed · Table booked · Fee reminder sent · Refill due · ';
const BANDS = ['Websites', 'Booking systems', 'Custom software', 'AI assistants', 'Mobile apps', 'Online shop tools'];
/** Width of each featured project in the grid, in the order of projects.ts. */
const SPANS = ['wide', 'w7', 'w5', 'w5', 'w7', 'wide'];

const SERVICE_IMAGES: Record<string, string> = {
  automation: '/demos/thumbs/salonbook.webp',
  ecommerce: '/demos/thumbs/codconfirm.webp',
  'custom-apps': '/demos/thumbs/khatabook.webp',
  websites: '/work/sinma.webp',
};

function ServiceVisual({ id }: { id: string }) {
  if (id === 'ai-assistants') return <SampleChat />;
  const dnc = PROJECTS.find((p) => p.slug === 'district-nerve-center');
  if (id === 'government-systems' && dnc) return <ProjectShot project={dnc} />;
  return <img className="s-pic" src={SERVICE_IMAGES[id]} alt="" loading="lazy" decoding="async" />;
}

/** Shown only once the owner has confirmed the review is genuine. */
const REVIEWS_ON_HOLD = /deputy commissioner/i;

const liveLabel = (p: WorkProject) => (p.category === 'Website' ? 'Open the website' : `Visit ${p.title}`);

export default function HomePage() {
  const [sections, setSections] = useState<SectionSettings>(DEFAULT_SECTION_SETTINGS);
  const [reviews, setReviews] = useState<Testimonial[]>([]);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [faqs, setFaqs] = useState(FAQS);
  const root = useRef<HTMLElement>(null);
  const flow = useRef<SVGTextPathElement>(null);

  const faqItems = faqs.map((f) => ({ q: f.question, a: f.answer }));
  usePageSeo({ ...HOME_SEO, jsonLd: HOME_JSONLD });

  useEffect(() => {
    playOpening(root.current!);
    return flowText(flow.current!);
  }, []);

  // Firebase is loaded after first paint, so it never blocks the hero.
  useEffect(() => {
    const stops: (() => void)[] = [];
    let cancelled = false;
    import('../../services/dataService').then((db) => {
      if (cancelled) return;
      db.trackActivity('PAGE_VIEW');
      stops.push(
        db.subscribeToSectionSettings((s) => setSections({ ...DEFAULT_SECTION_SETTINGS, ...s })),
        db.subscribeToTestimonials((all) => setReviews(all.filter((r) => !REVIEWS_ON_HOLD.test(`${r.name} ${r.role}`)))),
        db.subscribeToPublishedPosts((all) => setPosts(all.slice(0, 3))),
        db.subscribeToFAQs((data) => {
          if (!data.length) return;
          const billing = BILLING_FAQ.question.trim().toLowerCase();
          setFaqs([...data.filter((f) => f.question.trim().toLowerCase() !== billing), BILLING_FAQ].sort((a, b) => a.order - b.order));
        })
      );
    });
    return () => {
      cancelled = true;
      stops.forEach((stop) => stop());
    };
  }, []);

  // The longest review leads; it is the one that says the most.
  const [lead, ...others] = [...reviews].sort((a, b) => b.content.length - a.content.length);

  return (
    <main id="main" className="hp" ref={root}>
      <section className="hero">
        <div className="in">
          <div className="t">
            <h1><Words>Websites and software that run your business</Words></h1>
            <p className="answer">Soft Tech Solution is a UK-registered studio. We build websites with the complete booking system inside, plus custom software, mobile apps and WhatsApp AI assistants for businesses in the UK and Pakistan.</p>
            <div className="row">
              <a className="btn" href="#contact">Start a project</a>
              <Link className="btn alt" to="/demos">Try a live demo</Link>
            </div>
          </div>
          <div className="glow" aria-hidden="true"><i /><i /></div>
          <div className="art" aria-hidden="true">
            <svg viewBox="95 55 310 405">
              <defs>
                <linearGradient id="r" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stopColor="#061a8c" /><stop offset=".5" stopColor="#0a43f5" /><stop offset="1" stopColor="#19c3ff" /></linearGradient>
                <clipPath id="c1"><circle cx="297" cy="117" r="55" /></clipPath>
                <clipPath id="c2"><circle cx="192" cy="382" r="55" /></clipPath>
                <path id="flow" d="M176 108C130 165 158 218 222 256C300 302 352 338 296 418" />
                <mask id="mk" maskUnits="userSpaceOnUse" x="60" y="30" width="380" height="460"><path id="draw" d="M245 50C120 95 105 235 222 268C330 300 400 370 235 470" fill="none" stroke="#fff" strokeWidth="230" pathLength={1} strokeDasharray="1.02" /></mask>
              </defs>
              <g id="rib">
                <path fill="url(#r)" d="M228 69C150 85 126 140 126 182C126 250 190 285 225 310C275 345 300 380 245 447C330 425 374 370 374 312C374 245 310 215 275 190C225 158 165 120 228 69Z" />
                <text fill="#fff" fontSize="13.5" fontWeight="600" dominantBaseline="middle"><textPath ref={flow} href="#flow" startOffset="0">{WAVES + WAVES + WAVES}</textPath></text>
              </g>
              <g className="float"><image href="/work/dot-dental.webp" x="242" y="62" width="110" height="110" clipPath="url(#c1)" /></g>
              <g className="float b"><image href="/work/dot-sinma.webp" x="137" y="327" width="110" height="110" clipPath="url(#c2)" /></g>
            </svg>
          </div>
        </div>
      </section>

      <div className="mq" aria-hidden="true"><div>{[0, 1, 2].flatMap((n) => BANDS.map((b) => <span key={n + b}>{b}</span>))}</div></div>

      {sections.services && (
        <section className="serv band" id="services" aria-labelledby="services-h">
          <div className="in">
            <div className="head"><h2 id="services-h"><Words>What we build for you</Words></h2><p data-up>Six services. Each one has a working demo or a finished project you can look at before you decide.</p></div>
            <ul className="stack">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <div className="s-card">
                    <div>
                      <h3><Link to={`/services/${s.id}`}>{s.label}</Link></h3>
                      <p>{s.description}</p>
                      <div className="row">
                        <Link className="btn" to={`/services/${s.id}`}>How it works</Link>
                        {s.examples.slice(0, 1).map((e) => <a key={e.href} className="btn alt" href={e.href}>{e.label}</a>)}
                      </div>
                    </div>
                    <ServiceVisual id={s.id} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {sections.projects && (
        <section className="band" id="work" aria-labelledby="work-h">
          <div className="in">
            <div className="head"><h2 id="work-h"><Words>Projects we have designed and built</Words></h2><p data-up>Clinic sites, desktop apps, AI agents and a government system. Each label says where the project stands today.</p></div>
            <div className="work">
              {FEATURED_PROJECTS.map((p, i) => (
                <article key={p.slug} className={SPANS[i % SPANS.length]}>
                  <ProjectShot project={p} />
                  <p className="meta" data-up>{p.category}, {p.status.toLowerCase()}</p>
                  <h3 data-up>{p.title}</h3>
                  <p data-up>{p.summary}</p>
                  {p.links?.live && <a className="lnk" href={p.links.live}>{liveLabel(p)}</a>}
                </article>
              ))}
            </div>
            <div className="more">
              <h3>More from our workshop</h3>
              <ul>
                {PROJECTS.filter((p) => !p.featured).map((p) => (
                  <li key={p.slug} data-up><b><Link to={`/work#${p.slug}`}>{p.title}</Link></b><span>{p.summary}</span></li>
                ))}
              </ul>
              <Link className="btn alt" to="/work" style={{ marginTop: 28 }}>See all {PROJECTS.length} projects</Link>
            </div>
          </div>
        </section>
      )}

      <section className="facts band" aria-label="What you can count on">
        <div className="in">
          <dl>
            <div data-up><dt>working demos to try before you pay</dt><dd data-count={DEMO_APPS.length}>{DEMO_APPS.length}</dd></div>
            <div data-up><dt>hours at most before we reply to you</dt><dd data-count="24">24</dd></div>
            <div data-up><dt>days of free support after launch</dt><dd data-count="30">30</dd></div>
            <div data-up><dt>of the code, designs and assets are yours</dt><dd data-count="100" data-suffix="%">100%</dd></div>
          </dl>
        </div>
      </section>

      <section className="band" id="process" aria-labelledby="process-h">
        <div className="in">
          <div className="head"><h2 id="process-h"><Words>How a project runs</Words></h2><p data-up>A landing page takes 1 to 2 weeks, a full web app 4 to 8 weeks, and larger systems 3 to 6 months.</p></div>
          <ol className="steps">
            <li data-up><h3>Tell us the problem</h3><p>Two lines on WhatsApp are enough. We book a free 30-minute call.</p></li>
            <li data-up><h3>Get a fixed price</h3><p>You receive a written proposal priced per project, with a timeline.</p></li>
            <li data-up><h3>We build it</h3><p>Trained on your own prices, timings and policies, and fitted to your workflow.</p></li>
            <li data-up><h3>Launch with support</h3><p>30 days of free fixes, then a monthly plan only if you want one.</p></li>
          </ol>
        </div>
      </section>

      {sections.testimonials && lead && (
        <section className="rev band" id="testimonials" aria-labelledby="reviews-h">
          <div className="in">
            <div className="head"><h2 id="reviews-h"><Words>What clients say</Words></h2><Link className="lnk" to="/submit-testimonial">Write a review</Link></div>
            <div className="g">
              <figure><blockquote className="lit">“{lead.content.trim().split(/\s+/).map((w, i) => <span key={i}>{w} </span>)}”</blockquote><Who r={lead} /></figure>
              <div>{others.slice(0, 3).map((r) => <figure key={r.id} data-up style={{ marginBottom: 40 }}><blockquote>“{r.content.trim()}”</blockquote><Who r={r} /></figure>)}</div>
            </div>
          </div>
        </section>
      )}

      {posts.length > 0 && (
        <section className="band" id="latest-articles" aria-labelledby="posts-h">
          <div className="in">
            <div className="head"><h2 id="posts-h"><Words>Latest articles</Words></h2><Link className="lnk" to="/blog">All articles</Link></div>
            <div className="rows">
              {posts.map((p) => (
                <Link key={p.id} to={`/blog/${p.slug}`} data-up><h3>{p.title}</h3><p>{p.excerpt}</p><span className="go">{readingTime(p.content)} min read</span></Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {sections.faq && (
        <section className="band" id="faq" aria-labelledby="faq-h">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', ...faqJsonLd(faqItems) }) }} />
          <div className="in faq">
            <div className="s"><h2 id="faq-h"><Words>Questions people ask first</Words></h2><p>Something else on your mind? Send it on WhatsApp and we will answer within 24 hours.</p></div>
            <Faqs items={faqItems} />
          </div>
        </section>
      )}
    </main>
  );
}

function Who({ r }: { r: Testimonial }) {
  return <figcaption><b>{r.name}</b>{[...new Set([r.role, r.company].filter(Boolean))].join(', ')}</figcaption>;
}
