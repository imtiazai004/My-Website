import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { subscribeToPublishedPosts } from '../services/contentService';
import type { BlogPost } from '../types';
import { trackPageView } from '../lib/idle';
import { usePageSeo } from '../lib/seo';
import { formatPostDate } from '../lib/dates';
import { readingTime } from '../lib/markdown';
import { BUSINESS } from '../config/business';
import { SERVICES } from '../data/services';
import PageHero from './site/PageHero';
import Words from './site/Words';

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [{
    '@type': 'Blog',
    '@id': `${BUSINESS.websiteUrl}/blog#blog`,
    name: `${BUSINESS.searchName} Blog`,
    url: `${BUSINESS.websiteUrl}/blog`,
    description: 'Practical articles on AI agents, WhatsApp automation and tools for online sellers and small businesses.',
    publisher: { '@id': `${BUSINESS.websiteUrl}/#organization` },
  }],
};

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[] | null>(null);

  usePageSeo({
    title: `Blog: AI Agents and Automation for Small Business | ${BUSINESS.searchName}`,
    description: `Practical articles from ${BUSINESS.brandName} on AI agents, WhatsApp automation, TikTok Shop and Amazon selling, most with a working demo you can open.`,
    canonical: `${BUSINESS.websiteUrl}/blog`,
    jsonLd: JSON_LD,
  });

  useEffect(() => trackPageView({ page: 'blog' }), []);
  useEffect(() => subscribeToPublishedPosts(setPosts), []);

  const [first, ...rest] = posts ?? [];

  return (
    <main id="main" className="hp">
      <PageHero title="AI and automation, explained with working examples" lead="Practical articles on AI agents, WhatsApp automation and tools for online sellers and small businesses. Many come with a demo you can open and try." />
      <section className="band" aria-label="Articles">
        <div className="in">
          {!posts && <p className="list-wait" role="status">Loading articles</p>}
          {posts?.length === 0 && <p>No articles yet. Please check back soon.</p>}
          {first && (
            <Link className="lead-post" to={`/blog/${first.slug}`}>
              {first.coverImage && <div className="shot"><img src={first.coverImage} alt="" decoding="async" /></div>}
              <div>
                <p className="meta">{formatPostDate(first.createdAt)}, {readingTime(first.content)} min read</p>
                <h2>{first.title}</h2>
                <p>{first.excerpt}</p>
                <span className="lnk">Read the article</span>
              </div>
            </Link>
          )}
          <div className="cards">
            {rest.map((p) => (
              <article key={p.slug} className="card" data-up>
                {p.coverImage && <Link className="pic" to={`/blog/${p.slug}`} tabIndex={-1} aria-hidden="true"><img src={p.coverImage} alt="" loading="lazy" decoding="async" /></Link>}
                <p className="meta">{formatPostDate(p.createdAt)}, {readingTime(p.content)} min read</p>
                <h3><Link className="stretch" to={`/blog/${p.slug}`}>{p.title}</Link></h3>
                <p className="clamp">{p.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="band lite" aria-labelledby="services-h">
        <div className="in">
          <div className="head"><h2 id="services-h"><Words>What we build</Words></h2></div>
          <div className="rows">
            {SERVICES.map((s) => (
              <Link key={s.id} to={`/services/${s.id}`} data-up><h3>{s.label}</h3><p>{s.tagline}</p><span className="go">See the service</span></Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
