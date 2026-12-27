// Dynamic sitemap: /sitemap.xml (rewritten here by middleware.ts for everyone).
// Static pages are listed below — keep them in sync with src/App.tsx routes,
// src/data/guides.ts and src/data/demos.ts. Blog posts are
// fetched live from Firestore, so new content appears automatically.

import { fetchSharedPosts } from './_blog-html.js';

const SITE = 'https://aisofttechsolution.com';

type Entry = { loc: string; lastmod: string; changefreq: string; priority: string };

const STATIC_PAGES: Entry[] = [
  { loc: '/', lastmod: '2026-12-26', changefreq: 'weekly', priority: '1.0' },
  { loc: '/work', lastmod: '2026-12-26', changefreq: 'monthly', priority: '0.9' },
  { loc: '/work/greater-heights-hair', lastmod: '2026-12-27', changefreq: 'monthly', priority: '0.9' },
  { loc: '/work/family-dental', lastmod: '2026-12-27', changefreq: 'monthly', priority: '0.9' },
  { loc: '/work/district-nerve-center', lastmod: '2026-12-27', changefreq: 'monthly', priority: '0.9' },
  { loc: '/work/sellops', lastmod: '2026-12-27', changefreq: 'monthly', priority: '0.8' },
  { loc: '/work/smartedu', lastmod: '2026-12-27', changefreq: 'monthly', priority: '0.7' },
  { loc: '/about', lastmod: '2026-12-26', changefreq: 'monthly', priority: '0.8' },
  { loc: '/faq', lastmod: '2026-12-26', changefreq: 'monthly', priority: '0.7' },
  { loc: '/services/ai-assistants', lastmod: '2026-12-26', changefreq: 'monthly', priority: '0.9' },
  { loc: '/services/automation', lastmod: '2026-12-26', changefreq: 'monthly', priority: '0.9' },
  { loc: '/services/ecommerce', lastmod: '2026-12-26', changefreq: 'monthly', priority: '0.9' },
  { loc: '/services/custom-apps', lastmod: '2026-12-26', changefreq: 'monthly', priority: '0.9' },
  { loc: '/services/websites', lastmod: '2026-12-26', changefreq: 'monthly', priority: '0.9' },
  { loc: '/services/government-systems', lastmod: '2026-12-26', changefreq: 'monthly', priority: '0.9' },
  { loc: '/industries', lastmod: '2026-12-27', changefreq: 'weekly', priority: '0.9' },
  { loc: '/industries/hvac', lastmod: '2026-12-27', changefreq: 'monthly', priority: '0.9' },
  { loc: '/industries/home-services', lastmod: '2026-12-27', changefreq: 'monthly', priority: '0.9' },
  { loc: '/industries/online-stores', lastmod: '2026-12-27', changefreq: 'monthly', priority: '0.9' },
  { loc: '/industries/salons', lastmod: '2026-12-27', changefreq: 'monthly', priority: '0.9' },
  { loc: '/industries/clinics', lastmod: '2026-12-27', changefreq: 'monthly', priority: '0.9' },
  { loc: '/demos', lastmod: '2026-10-20', changefreq: 'weekly', priority: '0.9' },
  { loc: '/demos/greater-heights/', lastmod: '2026-12-27', changefreq: 'monthly', priority: '0.5' },
  { loc: '/demos/family-dental/', lastmod: '2026-10-08', changefreq: 'monthly', priority: '0.5' },
  { loc: '/demos/family-dental-classic/', lastmod: '2026-10-31', changefreq: 'monthly', priority: '0.5' },
  { loc: '/demos/sinma-3d/', lastmod: '2026-10-21', changefreq: 'monthly', priority: '0.5' },
  { loc: '/profitscout', lastmod: '2026-06-17', changefreq: 'monthly', priority: '0.8' },
  { loc: '/guides', lastmod: '2026-11-05', changefreq: 'weekly', priority: '0.8' },
  { loc: '/guides/amazon-return-rule', lastmod: '2026-11-03', changefreq: 'monthly', priority: '0.7' },
  { loc: '/guides/account-health', lastmod: '2026-10-29', changefreq: 'monthly', priority: '0.7' },
  { loc: '/guides/competitor-price-watch', lastmod: '2026-10-27', changefreq: 'monthly', priority: '0.7' },
  { loc: '/guides/fee-stack-calculator', lastmod: '2026-10-26', changefreq: 'monthly', priority: '0.7' },
  { loc: '/guides/morning-briefing-agent', lastmod: '2026-10-22', changefreq: 'monthly', priority: '0.7' },
  { loc: '/guides/claimback', lastmod: '2026-10-21', changefreq: 'monthly', priority: '0.7' },
  { loc: '/guides/sellerradar-part-1', lastmod: '2026-10-20', changefreq: 'monthly', priority: '0.7' },
  { loc: '/guides/tiktok-shop-outreach-seller-guide', lastmod: '2026-10-19', changefreq: 'monthly', priority: '0.7' },
  { loc: '/guides/tikfulfill-build-guide', lastmod: '2026-10-14', changefreq: 'monthly', priority: '0.7' },
  { loc: '/blog', lastmod: '2026-10-20', changefreq: 'daily', priority: '0.8' },
  { loc: '/compare/agency-vs-freelancer', lastmod: '2026-12-26', changefreq: 'monthly', priority: '0.6' },
  { loc: '/privacy', lastmod: '2026-07-27', changefreq: 'yearly', priority: '0.3' },
  { loc: '/terms', lastmod: '2026-07-27', changefreq: 'yearly', priority: '0.3' },
  { loc: '/profitscout-privacy', lastmod: '2026-06-17', changefreq: 'yearly', priority: '0.3' },
];

// Standalone demo apps in public/demos/<slug>/ (same list as src/data/demos.ts).
const DEMO_SLUGS = [
  'bizbot', 'foodbot', 'supportai', 'codconfirm', 'tikfulfill', 'shopconsole', 'khatabook', 'profitlens',
  'expiryguard', 'salonbook', 'clinictoken', 'scriptrefill', 'feechaser', 'classflow', 'rentguard', 'viewbook',
  'hallbook', 'leasemind', 'jobtrack', 'carcare', 'leadcrm', 'proposalgen', 'invoicechaser', 'hirepipe',
];

// Blog-demo apps (Batch 4–5). Same list as DEMO_APPS in src/data/demos.ts —
// keep the two in sync: any demo added to one must be added to the other,
// or it is invisible to crawlers (no sitemap entry) and to visitors (no
// /demos card). Added to the sitemap 2026-11-13 (SEO audit F2).
const BLOG_DEMO_SLUGS = [
  'voicefront', 'profilebot',
  'memocare', 'winback', 'reviewdesk', 'aftercall', 'textpilot', 'shopsense', 'callagent', 'fallbackdesk',
];

const NEW_DEMO_SLUGS: string[] = ['hvacdesk'];

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function day(iso: string | null, fallback: string): string {
  return iso ? new Date(iso).toISOString().split('T')[0] : fallback;
}

function urlXml(e: Entry): string {
  return `  <url>\n    <loc>${SITE}${esc(e.loc)}</loc>\n    <lastmod>${e.lastmod}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`;
}

export default async function handler(_req: any, res: any) {
  const today = new Date().toISOString().split('T')[0];
  const entries: Entry[] = [...STATIC_PAGES];

  for (const slug of DEMO_SLUGS) {
    entries.push({ loc: `/demos/${slug}`, lastmod: '2026-10-14', changefreq: 'monthly', priority: '0.5' });
  }

  // Blog-demo apps (Batch 4–5): lastmod is the day they joined the sitemap.
  for (const slug of BLOG_DEMO_SLUGS) {
    entries.push({ loc: `/demos/${slug}`, lastmod: '2026-11-13', changefreq: 'monthly', priority: '0.5' });
  }

  for (const slug of NEW_DEMO_SLUGS) {
    entries.push({ loc: `/demos/${slug}`, lastmod: '2026-12-27', changefreq: 'monthly', priority: '0.5' });
  }

  // Firestore content: a failure here must not take the whole sitemap down.
  const [posts] = await Promise.allSettled([fetchSharedPosts()]);
  if (posts.status === 'fulfilled') {
    for (const p of posts.value) {
      if (!/^[A-Za-z0-9_-]{1,128}$/.test(p.slug)) continue;
      entries.push({ loc: `/blog/${p.slug}`, lastmod: day(p.updatedAt || p.createdAt, today), changefreq: 'monthly', priority: '0.7' });
    }
    // Hub lastmods come from live data, not hardcoded dates (SEO audit F7):
    // /blog = newest post, / = today (deploy date proxy), /demos = newest demo,
    // /guides = newest guide in STATIC_PAGES.
    const setLastmod = (loc: string, lastmod: string) => {
      const e = entries.find((x) => x.loc === loc);
      if (e) e.lastmod = lastmod;
    };
    const newestPost = posts.value
      .map((p) => day(p.updatedAt || p.createdAt, today))
      .sort()
      .pop();
    if (newestPost) setLastmod('/blog', newestPost);
    setLastmod('/', today);
    setLastmod('/demos', '2026-12-27');
    const newestGuide = STATIC_PAGES.filter((x) => x.loc.startsWith('/guides/'))
      .map((x) => x.lastmod)
      .sort()
      .pop();
    if (newestGuide) setLastmod('/guides', newestGuide);
  } else {
    console.error('sitemap: posts failed', posts.reason);
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.map(urlXml).join('\n')}\n</urlset>\n`;
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  res.status(200).send(xml);
}
