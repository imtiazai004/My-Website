import { next, rewrite } from '@vercel/functions';

// Search and AI crawlers. Most AI crawlers fetch a page live and do NOT
// execute JavaScript, and this site is a client-rendered SPA — so for bots we
// serve real HTML instead of the empty app shell:
//   • static routes  → build-time snapshots in public/prerendered/ (prerender.mjs)
//   • blog → server-rendered from Firestore by the /api/*-prerender routes
//   • unknown paths  → a real 404 status (the SPA can only send 200)
// Google and Bing are included: the snapshot is the same page their renderer
// would produce, and it is cheaper for them to fetch.
const BOT_USER_AGENT = new RegExp(
  [
    'GPTBot',
    'ChatGPT-User',
    'OAI-SearchBot',
    'ClaudeBot',
    'Claude-Web',
    'Claude-SearchBot',
    'Claude-User',
    'PerplexityBot',
    'Perplexity-User',
    'Google-Extended',
    'Googlebot',
    'GoogleOther',
    'Bingbot',
    'DuckDuckBot',
    'Applebot',
    'CCBot',
    'anthropic-ai',
    'cohere-ai',
    'Bytespider',
    'Amazonbot',
    'meta-externalagent',
    'facebookexternalhit',
    'LinkedInBot',
    'Twitterbot',
    'Slackbot',
    'WhatsApp',
  ].join('|'),
  'i'
);

/** Route -> prerendered snapshot. Keep in sync with the `routes` map in prerender.mjs. */
const STATIC_SNAPSHOTS: Record<string, string> = {
  '/': '/prerendered/home.html',
  '/work': '/prerendered/work.html',
  '/work/greater-heights-hair': '/prerendered/work-greater-heights-hair.html',
  '/work/family-dental': '/prerendered/work-family-dental.html',
  '/work/district-nerve-center': '/prerendered/work-district-nerve-center.html',
  '/work/sellops': '/prerendered/work-sellops.html',
  '/work/smartedu': '/prerendered/work-smartedu.html',
  '/about': '/prerendered/about.html',
  '/faq': '/prerendered/faq.html',
  '/services/ai-assistants': '/prerendered/services-ai-assistants.html',
  '/services/automation': '/prerendered/services-automation.html',
  '/services/ecommerce': '/prerendered/services-ecommerce.html',
  '/services/custom-apps': '/prerendered/services-custom-apps.html',
  '/services/websites': '/prerendered/services-websites.html',
  '/services/government-systems': '/prerendered/services-government-systems.html',
  '/industries': '/prerendered/industries.html',
  '/industries/hvac': '/prerendered/industries-hvac.html',
  '/industries/home-services': '/prerendered/industries-home-services.html',
  '/industries/online-stores': '/prerendered/industries-online-stores.html',
  '/industries/salons': '/prerendered/industries-salons.html',
  '/industries/clinics': '/prerendered/industries-clinics.html',
  '/demos': '/prerendered/demos.html',
  '/guides': '/prerendered/guides.html',
  '/guides/amazon-return-rule': '/prerendered/guides-amazon-return-rule.html',
  '/guides/competitor-price-watch': '/prerendered/guides-competitor-price-watch.html',
  '/guides/account-health': '/prerendered/guides-account-health.html',
  '/guides/fee-stack-calculator': '/prerendered/guides-fee-stack-calculator.html',
  '/guides/morning-briefing-agent': '/prerendered/guides-morning-briefing-agent.html',
  '/guides/claimback': '/prerendered/guides-claimback.html',
  '/guides/sellerradar-part-1': '/prerendered/guides-sellerradar-part-1.html',
  '/guides/tiktok-shop-outreach-seller-guide': '/prerendered/guides-tiktok-shop-outreach-seller-guide.html',
  '/guides/tikfulfill-build-guide': '/prerendered/guides-tikfulfill-build-guide.html',
  '/profitscout': '/prerendered/profitscout.html',
  '/privacy': '/prerendered/privacy.html',
  '/terms': '/prerendered/terms.html',
  '/profitscout-privacy': '/prerendered/profitscout-privacy.html',
  '/compare/agency-vs-freelancer': '/prerendered/agency-vs-freelancer.html',
};

// Search engines always get HTML, whatever they ask for: it is what their results are built on.
const SEARCH_ENGINES = /Googlebot|GoogleOther|Google-InspectionTool|Bingbot|DuckDuckBot|Applebot/i;

/**
 * True when the client asks for Markdown and does not prefer HTML. Some AI agents do; browsers never do.
 * The text is the same as the page's (scripts/generate-markdown.mjs checks that), only lighter, so
 * the choice rests on what the client asks for and never on who it is.
 */
function wantsMarkdown(request: Request): boolean {
  if (SEARCH_ENGINES.test(request.headers.get('user-agent') || '')) return false;
  const ranges = (request.headers.get('accept') || '').toLowerCase().split(',').map((part) => {
    const [type, ...params] = part.split(';').map((x) => x.trim());
    const q = params.find((x) => x.startsWith('q='));
    return { type, q: q ? Number(q.slice(2)) || 0 : 1 };
  });
  const weight = (...types: string[]): number => {
    for (const type of types) {
      const range = ranges.find((r) => r.type === type);
      if (range) return range.q;
    }
    return 0;
  };
  const markdown = weight('text/markdown'); // must be named: a plain "*/*" gets HTML
  return markdown > 0 && markdown >= weight('text/html', 'text/*', '*/*');
}

const SITE = 'https://aisofttechsolution.com';
const ADMIN_PATH = '/sts-x9k2m7p4-console';

/** Real routes that bots should simply pass through to (no snapshot needed). */
function isPassThrough(p: string): boolean {
  return (
    p === ADMIN_PATH ||
    p === '/submit-testimonial' ||
    p === '/soft-clipper' ||
    /^\/demos\/[^/]+(\/.*)?$/.test(p) // standalone demo apps and the proxied dental site
  );
}

const NOT_FOUND_HTML = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Page not found | AI Soft Tech Solution</title><meta name="robots" content="noindex"></head><body><h1>Page not found</h1><p>This page does not exist. Try <a href="https://aisofttechsolution.com/">the homepage</a>, <a href="https://aisofttechsolution.com/work">our work</a> or <a href="https://aisofttechsolution.com/demos">live demos</a>.</p></body></html>`;

const NOT_FOUND_MARKDOWN = `# Page not found\n\nThis page does not exist. Try [the homepage](${SITE}/), [our work](${SITE}/work) or [live demos](${SITE}/demos).\n`;

export const config = {
  // Everything except API routes, build assets, snapshots and files with an
  // extension (images, PDFs, llms.txt…) — plus sitemap.xml, which is rewritten.
  matcher: ['/sitemap.xml', '/((?!api/|assets/|_vercel/|prerendered/|.*\\.).*)'],
};

export default function middleware(request: Request) {
  const url = new URL(request.url);

  // Dynamic sitemap for everyone: blog URLs come live from Firestore.
  if (url.pathname === '/sitemap.xml') {
    return rewrite(new URL('/api/sitemap', request.url));
  }

  const path = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, '') : url.pathname;
  const snapshot = STATIC_SNAPSHOTS[path];
  const post = path.match(/^\/blog\/([A-Za-z0-9_-]{1,128})$/);

  if (wantsMarkdown(request)) {
    const markdown = snapshot
      ? snapshot.replace(/\.html$/, '.md')
      : path === '/blog'
        ? '/api/blog-list-prerender?format=md'
        : post && `/api/blog-prerender?slug=${post[1]}&format=md`;
    if (markdown) {
      return rewrite(new URL(markdown, request.url), {
        headers: {
          Vary: 'Accept',
          // Articles set these two themselves, because a missing article must not claim an address.
          ...(snapshot && { 'Content-Type': 'text/markdown; charset=utf-8', Link: `<${SITE}${path}>; rel="canonical"` }),
        },
      });
    }
    if (!isPassThrough(path)) {
      return new Response(NOT_FOUND_MARKDOWN, {
        status: 404,
        headers: { 'Content-Type': 'text/markdown; charset=utf-8', 'X-Robots-Tag': 'noindex', Vary: 'Accept' },
      });
    }
  }

  // The same address also answers with Markdown, so shared caches must keep the two apart.
  const html = { headers: { Vary: 'Accept' } };

  const userAgent = request.headers.get('user-agent') || '';
  if (!BOT_USER_AGENT.test(userAgent)) return next(html);

  if (snapshot) return rewrite(new URL(snapshot, request.url), html);

  if (path === '/blog') return rewrite(new URL('/api/blog-list-prerender', request.url), html);
  if (post) return rewrite(new URL(`/api/blog-prerender?slug=${post[1]}`, request.url), html);

  if (isPassThrough(path)) return next();

  // Unknown URL: tell crawlers it does not exist instead of serving the homepage with 200.
  return new Response(NOT_FOUND_HTML, {
    status: 404,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=300' },
  });
}
