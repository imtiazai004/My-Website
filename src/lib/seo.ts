import { useEffect } from 'react';
import { BUSINESS } from '../config/business';
import { GUIDES } from '../data/guides';

interface SeoOptions {
  title: string;
  description?: string;
  canonical?: string;
  image?: string;
  type?: 'website' | 'article';
  jsonLd?: object | null;
  /** Adds <meta name="robots" content="noindex, follow"> (404, admin, form pages). */
  noindex?: boolean;
}

const DEFAULTS = {
  title: `WhatsApp AI Assistants & Custom Apps | ${BUSINESS.brandName}`,
  description: `${BUSINESS.brandName} builds WhatsApp AI assistants, booking and payment systems, seller tools and custom apps for businesses in the UK and Pakistan.`,
  image: `${BUSINESS.websiteUrl}/og-image.jpg`,
};

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

const SECTION_NAMES: Record<string, string> = {
  services: 'Services',
  work: 'Work',
  demos: 'Live demos',
  guides: 'Guides',
  blog: 'Blog',
  'blueprint-library': 'Blueprint library',
  about: 'About',
};

/** BreadcrumbList for any inner page, built from its canonical URL. */
function breadcrumbs(canonical: string, pageName: string) {
  const parts = canonical.replace(BUSINESS.websiteUrl, '').split('/').filter(Boolean);
  const items = [{ name: 'Home', item: `${BUSINESS.websiteUrl}/` }];
  // Only sections that have a page of their own become a middle step.
  if (parts.length > 1 && SECTION_NAMES[parts[0]] && parts[0] !== 'services') {
    items.push({ name: SECTION_NAMES[parts[0]], item: `${BUSINESS.websiteUrl}/${parts[0]}` });
  }
  items.push({ name: pageName, item: canonical });
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, ...x })),
  };
}

type Node = Record<string, unknown>;

/**
 * Adds what every inner page should carry: breadcrumbs, and on guides a real
 * image, modified date and an author that points at the founder's own entry.
 */
function completeJsonLd(opts: SeoOptions): object | null {
  const { canonical } = opts;
  if (!canonical || opts.noindex || canonical === `${BUSINESS.websiteUrl}/`) return opts.jsonLd ?? null;
  const source = opts.jsonLd as Node | null | undefined;
  const nodes: Node[] = source ? ((source['@graph'] as Node[]) ?? [{ ...source, '@context': undefined }]) : [];
  const guide = GUIDES.find((g) => canonical.endsWith(`/guides/${g.slug}`));
  const graph = nodes.map((n) =>
    n['@type'] === 'Article' && guide
      ? {
          ...n,
          image: DEFAULTS.image,
          dateModified: guide.updated,
          author: { '@type': 'Person', '@id': `${BUSINESS.websiteUrl}/#founder`, name: 'Imtiaz Ahmad', url: `${BUSINESS.websiteUrl}/about` },
          publisher: { '@id': `${BUSINESS.websiteUrl}/#organization` },
        }
      : n
  );
  if (!nodes.some((n) => n['@type'] === 'BreadcrumbList')) {
    graph.push(breadcrumbs(canonical, opts.title.split(' | ')[0]));
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

/**
 * Imperatively sets document title, meta tags, canonical and optional JSON-LD
 * for client-rendered routes (blog, etc.). Restores nothing on unmount — each
 * route sets its own values on mount, which is sufficient for an SPA.
 */
export function usePageSeo(opts: SeoOptions) {
  useEffect(() => {
    const title = opts.title;
    const description = opts.description ?? DEFAULTS.description;
    const image = opts.image ?? DEFAULTS.image;
    const type = opts.type ?? 'website';

    document.title = title;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:type', type);
    setMeta('property', 'og:image', image);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', image);
    if (opts.canonical) {
      setMeta('property', 'og:url', opts.canonical);
      setLink('canonical', opts.canonical);
    } else {
      // Never leave a previous page's canonical behind after client-side navigation.
      document.head.querySelector('link[rel="canonical"]')?.remove();
    }

    const robots = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (opts.noindex) setMeta('name', 'robots', 'noindex, follow');
    else robots?.remove();

    // Injected JSON-LD (id-scoped so we replace, not duplicate)
    const ID = 'page-jsonld';
    document.getElementById(ID)?.remove();
    const jsonLd = completeJsonLd(opts);
    if (jsonLd) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = ID;
      script.text = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }

    return () => {
      document.getElementById(ID)?.remove();
      document.head.querySelector('meta[name="robots"]')?.remove();
    };
  }, [opts.title, opts.description, opts.canonical, opts.image, opts.type, opts.jsonLd, opts.noindex]);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}
