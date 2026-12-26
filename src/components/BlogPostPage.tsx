import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { subscribeToPublishedPosts, trackActivity } from '../services/dataService';
import type { BlogPost } from '../types';
import { usePageSeo } from '../lib/seo';
import { formatPostDate, toDate } from '../lib/dates';
import { renderMarkdown, readingTime } from '../lib/markdown';
import { BUSINESS, FOUNDER } from '../config/business';
import { DEMO_APPS } from '../data/demos';
import { GUIDES } from '../data/guides';
import PageHero from './site/PageHero';
import Words from './site/Words';

// Post slug -> guide twin where the guide slug differs from the post slug.
// (Most twins share the post slug exactly; this covers the exceptions.)
const GUIDE_TWIN_BY_POST: Record<string, string> = {
  'tiktok-shop-dispatch-penalty': 'tikfulfill-build-guide',
};

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const [posts, setPosts] = useState<BlogPost[] | null>(null);

  useEffect(() => subscribeToPublishedPosts(setPosts), []);

  const post = useMemo(() => (posts ?? []).find((p) => p.slug === slug || p.id === slug) || null, [posts, slug]);
  const canonical = `${BUSINESS.websiteUrl}/blog/${post?.slug ?? slug}`;

  useEffect(() => {
    if (post) trackActivity('PAGE_VIEW', { page: 'blog-post', slug: post.slug });
  }, [post]);

  const byFounder = post?.author === FOUNDER.name;
  const jsonLd = useMemo(() => post && ({
    '@context': 'https://schema.org',
    '@graph': [{
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      image: post.coverImage || `${BUSINESS.websiteUrl}/og-image.jpg`,
      datePublished: toDate(post.createdAt)?.toISOString(),
      dateModified: (toDate(post.updatedAt) ?? toDate(post.createdAt))?.toISOString(),
      author: byFounder
        ? { '@type': 'Person', '@id': `${BUSINESS.websiteUrl}/#founder`, name: FOUNDER.name, url: `${BUSINESS.websiteUrl}/about` }
        : { '@type': 'Organization', '@id': `${BUSINESS.websiteUrl}/#organization`, name: post.author || BUSINESS.brandName },
      publisher: { '@type': 'Organization', '@id': `${BUSINESS.websiteUrl}/#organization`, name: BUSINESS.brandName },
      mainEntityOfPage: canonical,
    }],
  }), [post, canonical, byFounder]);

  usePageSeo({
    title: post ? `${post.title} | ${BUSINESS.brandName}` : `Article | ${BUSINESS.brandName}`,
    description: post?.excerpt,
    canonical,
    image: post?.coverImage || undefined,
    type: 'article',
    jsonLd,
    noindex: posts !== null && !post,
  });

  const html = useMemo(() => (post ? renderMarkdown(post.content) : ''), [post]);

  // Related links (SEO audit F4): posts were internal-linking islands — each
  // one linked only to its demo. Posts arrive newest-first (createdAt desc),
  // so the previous item is newer and the next one is older.
  const postIndex = useMemo(() => (posts ?? []).findIndex((p) => p.slug === slug || p.id === slug), [posts, slug]);
  const newerPost = postIndex > 0 ? (posts ?? [])[postIndex - 1] : null;
  const olderPost = postIndex >= 0 && postIndex < (posts ?? []).length - 1 ? (posts ?? [])[postIndex + 1] : null;
  const guideTwin = useMemo(
    () =>
      GUIDES.find((g) => g.slug === slug) ??
      (slug && GUIDE_TWIN_BY_POST[slug] ? GUIDES.find((g) => g.slug === GUIDE_TWIN_BY_POST[slug]) : undefined),
    [slug]
  );
  const demoApp = useMemo(() => DEMO_APPS.find((d) => d.post === slug), [slug]);

  if (!posts) return <main id="main" className="hp"><PageHero title="Loading the article" lead="One moment." parent={{ to: '/blog', label: 'Blog' }} /></main>;
  if (!post) {
    return (
      <main id="main" className="hp">
        <PageHero title="Article not found" lead="This post may have been moved or unpublished." parent={{ to: '/blog', label: 'Blog' }}>
          <div className="row"><Link className="btn" to="/blog">See all articles</Link></div>
        </PageHero>
      </main>
    );
  }

  return (
    <main id="main" className="hp post-page">
      <PageHero title={post.title} lead={post.excerpt} parent={{ to: '/blog', label: 'Blog' }}>
        <div className="facts-row">
          <span>By {byFounder ? <Link to="/about" style={{ textDecoration: 'underline' }}>{post.author}</Link> : post.author || BUSINESS.brandName}</span>
          <span>{formatPostDate(post.createdAt)}</span>
          <span>{readingTime(post.content)} min read</span>
        </div>
        {demoApp && <div className="row"><a className="btn" href={`/demos/${demoApp.slug}`} target="_blank" rel="noopener">Try the {demoApp.name} demo</a></div>}
      </PageHero>

      <div className="band">
        <div className="in">
          {post.coverImage && <img className="cover" src={post.coverImage} alt={post.title} decoding="async" />}
          <article className="prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </div>

      {(newerPost || olderPost || guideTwin || demoApp) && (
        <section className="band lite" aria-labelledby="next-h">
          <div className="in">
            <div className="head"><h2 id="next-h"><Words>Keep reading</Words></h2><Link className="lnk" to="/blog">All articles</Link></div>
            <div className="rows">
              {demoApp && <a href={`/demos/${demoApp.slug}`} target="_blank" rel="noopener" data-up><h3>{demoApp.name}</h3><p>{demoApp.description}</p><span className="go">Open demo</span></a>}
              {guideTwin && <Link to={`/guides/${guideTwin.slug}`} data-up><h3>{guideTwin.title}</h3><p>{guideTwin.meta}</p><span className="go">Free guide</span></Link>}
              {newerPost && <Link to={`/blog/${newerPost.slug}`} data-up><h3>{newerPost.title}</h3><p>{newerPost.excerpt}</p><span className="go">Newer article</span></Link>}
              {olderPost && <Link to={`/blog/${olderPost.slug}`} data-up><h3>{olderPost.title}</h3><p>{olderPost.excerpt}</p><span className="go">Older article</span></Link>}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
