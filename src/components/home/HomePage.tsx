import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { DEFAULT_SECTION_SETTINGS, FAQS } from '../../constants';
import { DEMO_APPS } from '../../data/demos';
import { caseFor } from '../../data/caseStudies';
import { PROJECTS, WEBSITE_PROJECTS } from '../../data/projects';
import { SERVICES, type Service } from '../../data/services';
import { HOME_JSONLD, HOME_SEO } from '../../lib/homeSeo';
import { whenIdle } from '../../lib/idle';
import { readingTime } from '../../lib/markdown';
import { usePageSeo } from '../../lib/seo';
import { subscribeToPublishedPosts, subscribeToTestimonials } from '../../services/contentService';
import type { BlogPost, SectionSettings, Testimonial } from '../../types';
import Faqs from '../site/Faqs';
import BookingShowcase from '../site/BookingShowcase';
import DncSection from '../site/DncSection';
import { FounderBand } from '../site/FounderCard';
import ProjectShot from '../site/ProjectShot';
import Words from '../site/Words';
import HomeHero from './HomeHero';
import SampleChat from './SampleChat';

const BANDS = ['Websites', 'Booking systems', 'Custom software', 'AI assistants', 'Mobile apps', 'Online shop tools'];
/** Services with a card on the homepage; the others are linked below them. */
const LEAD_SERVICES = ['websites', 'custom-apps', 'ai-assistants'];

/** The demo shown on a service card; its button opens the same demo. */
const SERVICE_DEMOS: Record<string, string> = { websites: 'salonbook', 'custom-apps': 'leadcrm', 'ai-assistants': 'bizbot' };

function ServiceVisual({ id }: { id: string }) {
  if (id === 'ai-assistants') return <SampleChat />;
  return <div className="frame"><img src={`/work/service-${SERVICE_DEMOS[id]}.webp`} alt="" width="960" height="600" loading="lazy" decoding="async" /></div>;
}

const demoOf = (s: Service) => s.examples.find((e) => e.href === `/demos/${SERVICE_DEMOS[s.id]}`);

/** Articles for business owners, each from a different trade. The rest stay on the blog. */
const OWNER_POSTS = ['ai-assistant-whatsapp-website-any-business', 'home-service-job-scheduling-chaos', 'salon-empty-chair'];

/** What people ask before they buy. Every question is answered on /faq. */
const BUYING_FAQS = ['9', '1', '4', '7', '3', '8'];
const HOME_FAQS = FAQS.filter((f) => BUYING_FAQS.includes(f.id)).map((f) => ({ q: f.question, a: f.answer }));

/** Shown only once the owner has confirmed the review is genuine. */
const REVIEWS_ON_HOLD = /deputy commissioner/i;

export default function HomePage() {
  const [sections, setSections] = useState<SectionSettings>(DEFAULT_SECTION_SETTINGS);
  const [reviews, setReviews] = useState<Testimonial[]>([]);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  usePageSeo({ ...HOME_SEO, jsonLd: HOME_JSONLD });

  useEffect(() => subscribeToTestimonials((all) => setReviews(all.filter((r) => !REVIEWS_ON_HOLD.test(`${r.name} ${r.role}`)))), []);
  useEffect(() => subscribeToPublishedPosts((all) => setPosts(OWNER_POSTS.flatMap((slug) => all.find((p) => p.slug === slug) ?? []))), []);

  // Firebase waits until the page is idle, so it never competes with the hero.
  useEffect(() => {
    let stop = () => {};
    let left = false;
    const cancel = whenIdle(() => import('../../services/dataService').then((db) => {
      if (left) return;
      db.trackActivity('PAGE_VIEW');
      stop = db.subscribeToSectionSettings((s) => setSections({ ...DEFAULT_SECTION_SETTINGS, ...s }));
    }));
    return () => { left = true; cancel(); stop(); };
  }, []);

  // Family Dental leads: a client people can look up, whose website is shown just above.
  const isDental = (r: Testimonial) => /family dental/i.test(`${r.role} ${r.company}`);
  const [lead, ...others] = [...reviews].sort((a, b) => Number(isDental(b)) - Number(isDental(a)));

  return (
    <main id="main" className="hp home">
      <HomeHero />

      <div className="mq" aria-hidden="true"><div>{[0, 1, 2].flatMap((n) => BANDS.map((b) => <span key={n + b}>{b}</span>))}</div></div>

      {sections.projects && (
        <section className="band" id="work" aria-labelledby="work-h">
          <div className="in">
            <div className="head"><h2 id="work-h"><Words>Websites with the booking built in</Words></h2><p data-up>Clients choose a service and a time on the site. You confirm it and run the day from your own dashboard.</p></div>
            <BookingShowcase />
            <div className="trio">
              {WEBSITE_PROJECTS.slice(1).map((p) => (
                <article key={p.slug}>
                  <ProjectShot project={p} />
                  <h3 data-up>{p.title}</h3>
                  <p data-up>{p.summary}</p>
                  <a className="lnk" href={p.links!.live}>Open the website</a>{caseFor(p.slug) && <> <Link className="lnk" to={caseFor(p.slug)!} style={{ marginLeft: 18 }}>How we built it</Link></>}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {sections.testimonials && lead && (
        <section className="rev band" id="testimonials" aria-labelledby="reviews-h">
          <div className="in">
            <div className="head"><h2 id="reviews-h"><Words>What clients say</Words></h2><Link className="lnk" to="/submit-testimonial">Write a review</Link></div>
            <div className="g">
              <figure className="card-q"><blockquote className="lit">“{lead.content.trim().split(/\s+/).map((w, i) => <span key={i}>{i > 0 && ' '}{w}</span>)}”</blockquote><Who r={lead} /></figure>
              {others.slice(0, 2).map((r) => <figure key={r.id} className="card-q" data-up><blockquote>“{r.content.trim()}”</blockquote><Who r={r} /></figure>)}
            </div>
            <div className="row nv-go">
              <a className="btn" href="#contact">Start a project</a>
              <Link className="btn alt" to="/work">See all {PROJECTS.length} projects</Link>
            </div>
          </div>
        </section>
      )}

      {sections.projects && <DncSection short />}

      {sections.services && (
        <section className="serv band" id="services" aria-labelledby="services-h">
          <div className="in">
            <div className="head"><h2 id="services-h"><Words>What we build for you</Words></h2><p data-up>Each one has a working demo or a finished project you can look at before you decide. <Link className="lnk" to="/industries">Find your industry</Link></p></div>
            <ul className="stack">
              {LEAD_SERVICES.flatMap((id) => SERVICES.find((s) => s.id === id) ?? []).map((s) => (
                <li key={s.id}>
                  <div className="s-card">
                    <div>
                      <h3><Link to={`/services/${s.id}`}>{s.label}</Link></h3>
                      <p>{s.description}</p>
                      <div className="row">
                        <Link className="btn blue" to={`/services/${s.id}`}>How it works</Link>
                        {demoOf(s) && <a className="btn alt" href={demoOf(s)!.href}>Try the demo</a>}
                      </div>
                    </div>
                    <ServiceVisual id={s.id} />
                  </div>
                </li>
              ))}
            </ul>
            <p className="also">We also build {SERVICES.filter((s) => !LEAD_SERVICES.includes(s.id)).map((s, i, all) => (
              <span key={s.id}>{i > 0 && (i === all.length - 1 ? ' and ' : ', ')}<Link to={`/services/${s.id}`}>{s.label}</Link></span>
            ))}.</p>
          </div>
        </section>
      )}

      <section className="band" id="process" aria-labelledby="process-h">
        <div className="in">
          <div className="head"><h2 id="process-h"><Words>How a project runs</Words></h2><p data-up>A landing page takes 1 to 2 weeks, a full web app 4 to 8 weeks, and larger systems 3 to 6 months.</p></div>
          <ol className="steps">
            <li data-up><h3>Tell us the problem</h3><p>Two lines on WhatsApp are enough. We book a free 30-minute call.</p></li>
            <li data-up><h3>Get a fixed price</h3><p>You receive a written proposal priced per project, with a timeline.</p></li>
            <li data-up><h3>We build it</h3><p>Fitted to the way you work, with your own services, prices and details inside.</p></li>
            <li data-up><h3>Launch with support</h3><p>30 days of free fixes, then a monthly plan only if you want one.</p></li>
          </ol>
          <ul className="sure">
            <li>{DEMO_APPS.length} working demos to try first</li><li>A reply within 24 hours</li><li>30 days of free fixes</li><li>You own the code and the designs</li>
          </ul>
        </div>
      </section>

      <FounderBand />

      {posts.length > 0 && (
        <section className="band" id="latest-articles" aria-labelledby="posts-h">
          <div className="in">
            <div className="head"><h2 id="posts-h"><Words>For business owners in every industry</Words></h2><Link className="lnk" to="/blog">All articles</Link></div>
            <div className="rows">
              {posts.map((p) => (
                <Link key={p.slug} to={`/blog/${p.slug}`} data-up><h3>{p.title}</h3><p>{p.excerpt}</p><span className="go">{readingTime(p.content) > 1 ? `${readingTime(p.content)} min read` : 'Short read'}</span></Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {sections.faq && (
        <section className="band" id="faq" aria-labelledby="faq-h">
          <div className="in faq">
            <div className="s"><h2 id="faq-h"><Words>Questions people ask first</Words></h2><Link className="lnk" to="/faq">All questions</Link></div>
            <Faqs items={HOME_FAQS} />
          </div>
        </section>
      )}
    </main>
  );
}

function Who({ r }: { r: Testimonial }) {
  return <figcaption><b>{r.name}</b>{[...new Set([r.role, r.company].filter(Boolean))].join(', ').replace('Head Of department', 'Head of Department')}</figcaption>;
}
