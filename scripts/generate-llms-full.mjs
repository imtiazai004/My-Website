// generate-llms-full.mjs — regenerate public/llms-full.txt from the LIVE site.
//
// Usage (from the repo root):
//   node scripts/generate-llms-full.mjs [--out public/llms-full.txt]
//
// What it does:
//   1. Takes public/llms.txt (the index) as the head of the file.
//   2. Appends the full text of every prerendered static page
//      (public/prerendered/*.html — the same HTML AI crawlers receive),
//      converted from HTML to readable markdown-ish text.
//   3. Appends the full text of every published blog post (slugs from the
//      live sitemap, fetched with a GPTBot user-agent so the server-rendered
//      version is returned).
//
// No dependencies; needs network access to aisofttechsolution.com.
// Re-run after publishing new pages, guides or blog posts, then commit the
// regenerated public/llms-full.txt. Keep in sync with the STATIC_SNAPSHOTS
// map in middleware.ts (the ROUTES list below mirrors it).

import { writeFileSync } from 'node:fs';

const SITE = 'https://aisofttechsolution.com';
const BOT_UA = 'Mozilla/5.0 (compatible; GPTBot/1.0; +https://openai.com/gptbot)';

// path -> prerendered snapshot file (mirrors middleware.ts STATIC_SNAPSHOTS)
const ROUTES = [
  ['/', 'home.html'],
  ['/work', 'work.html'],
  ['/about', 'about.html'],
  ['/faq', 'faq.html'],
  ['/services/ai-assistants', 'services-ai-assistants.html'],
  ['/services/automation', 'services-automation.html'],
  ['/services/ecommerce', 'services-ecommerce.html'],
  ['/services/custom-apps', 'services-custom-apps.html'],
  ['/services/websites', 'services-websites.html'],
  ['/services/government-systems', 'services-government-systems.html'],
  ['/demos', 'demos.html'],
  ['/guides', 'guides.html'],
  ['/source', 'source.html'],
  ['/guides/amazon-return-rule', 'guides-amazon-return-rule.html'],
  ['/guides/ecommerce-ai-tools', 'guides-ecommerce-ai-tools.html'],
  ['/guides/gpt-63-astra-approval-gate', 'guides-gpt-63-astra-approval-gate.html'],
  ['/guides/sevenrooms-auto-renewal-trap', 'guides-sevenrooms-auto-renewal-trap.html'],
  ['/guides/competitor-price-watch', 'guides-competitor-price-watch.html'],
  ['/guides/account-health', 'guides-account-health.html'],
  ['/guides/show-once-automation-repetitive-tasks', 'guides-show-once-automation-repetitive-tasks.html'],
  ['/guides/fee-stack-calculator', 'guides-fee-stack-calculator.html'],
  ['/guides/agent-hardening-guide', 'guides-agent-hardening-guide.html'],
  ['/guides/morning-briefing-agent', 'guides-morning-briefing-agent.html'],
  ['/guides/claimback', 'guides-claimback.html'],
  ['/guides/sellerradar-part-1', 'guides-sellerradar-part-1.html'],
  ['/guides/client-website-prompt-pack', 'guides-client-website-prompt-pack.html'],
  ['/guides/tiktok-shop-outreach-seller-guide', 'guides-tiktok-shop-outreach-seller-guide.html'],
  ['/guides/ai-agent-safety-audit', 'guides-ai-agent-safety-audit.html'],
  ['/guides/build-your-own-ai-seller-copilot', 'guides-build-your-own-ai-seller-copilot.html'],
  ['/guides/tikfulfill-build-guide', 'guides-tikfulfill-build-guide.html'],
  ['/profitscout', 'profitscout.html'],
  ['/privacy', 'privacy.html'],
  ['/terms', 'terms.html'],
  ['/profitscout-privacy', 'profitscout-privacy.html'],
  ['/compare/agency-vs-freelancer', 'agency-vs-freelancer.html'],
];

async function fetchText(url, ua = BOT_UA) {
  const res = await fetch(url, { headers: { 'User-Agent': ua } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.text();
}

const ENTITIES = {
  '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'",
  '&apos;': "'", '&nbsp;': ' ', '&copy;': '(c)', '&mdash;': '—',
  '&ndash;': '–', '&rsquo;': '’', '&lsquo;': '‘', '&rdquo;': '”',
  '&ldquo;': '“', '&hellip;': '…', '&pound;': '£', '&euro;': '€',
};

// Small dependency-free HTML -> readable text. Keeps headings as markdown.
// `seen` is shared across pages so nav/footer boilerplate that repeats on
// every page is kept only at its first occurrence.
const seenGlobal = new Set();
function htmlToText(html) {
  let t = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(h1)[^>]*>([\s\S]*?)<\/\1>/gi, '\n\n# $2\n\n')
    .replace(/<(h2)[^>]*>([\s\S]*?)<\/\1>/gi, '\n\n## $2\n\n')
    .replace(/<(h3)[^>]*>([\s\S]*?)<\/\1>/gi, '\n\n### $2\n\n')
    .replace(/<(p|li|div|section|article|tr|blockquote|figcaption)[^>]*>/gi, '\n')
    .replace(/<br[^>]*>/gi, '\n')
    .replace(/<a[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, '$2 ($1)')
    .replace(/<[^>]+>/g, ' ');
  t = t.replace(/&#[0-9]+;|&[a-z]+;/gi, (m) => {
    if (ENTITIES[m]) return ENTITIES[m];
    const num = m.match(/^&#(\d+);$/);
    if (num) return String.fromCharCode(Number(num[1]));
    return ' ';
  });
  // Collapse whitespace, drop nav/footer noise lines that repeat on every page.
  const lines = t.split('\n').map((l) => l.replace(/[ \t]+/g, ' ').trim());
  const out = [];
  for (const line of lines) {
    if (!line) continue;
    if (line.length < 2) continue;
    // Skip repeated chrome: nav items and cookie/footer boilerplate appear
    // identically on every snapshot; keep the first occurrence only.
    if (!line.startsWith('#') && seenGlobal.has(line)) continue;
    seenGlobal.add(line);
    out.push(line);
  }
  // Re-join, keeping at most one blank line.
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

async function main() {
  const outIdx = process.argv.indexOf('--out');
  const outPath = outIdx >= 0 ? process.argv[outIdx + 1] : 'public/llms-full.txt';

  const parts = [];
  const today = new Date().toISOString().slice(0, 10);

  const llmsTxt = await fetchText(`${SITE}/llms.txt`);
  parts.push(llmsTxt.trim());
  parts.push(
    `\n\n---\n\n# Full content (llms-full.txt)\n\nGenerated ${today} from the live site. ` +
    `Each section below is the full text of one page, in the same order as the site's ` +
    `prerendered snapshots (what AI crawlers receive). Blog posts follow the pages.\n`
  );

  for (const [route, file] of ROUTES) {
    try {
      const html = await fetchText(`${SITE}/prerendered/${file}`);
      const text = htmlToText(html);
      parts.push(`\n\n## Page: ${SITE}${route}\n\n${text}`);
      console.log(`ok  ${route} (${text.length} chars)`);
    } catch (e) {
      console.log(`SKIP ${route}: ${e.message}`);
    }
  }

  // Blog posts from the live sitemap.
  try {
    const sitemap = await fetchText(`${SITE}/sitemap.xml`);
    const slugs = [...new Set([...sitemap.matchAll(/\/blog\/([A-Za-z0-9_-]+)</g)].map((m) => m[1]))];
    console.log(`${slugs.length} blog posts in sitemap`);
    for (const slug of slugs) {
      try {
        const html = await fetchText(`${SITE}/blog/${slug}`);
        const text = htmlToText(html);
        parts.push(`\n\n## Blog post: ${SITE}/blog/${slug}\n\n${text}`);
        console.log(`ok  /blog/${slug} (${text.length} chars)`);
      } catch (e) {
        console.log(`SKIP /blog/${slug}: ${e.message}`);
      }
    }
  } catch (e) {
    console.log(`SKIP blog section: ${e.message}`);
  }

  const full = parts.join('\n').replace(/\n{4,}/g, '\n\n\n').trim() + '\n';
  writeFileSync(outPath, full, 'utf8');
  console.log(`\nWROTE ${outPath}: ${full.length} bytes`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
