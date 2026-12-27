// Bot-prerender route for the blog index: /blog
// Served ONLY to bot user-agents via middleware.ts. Fetches the live list of
// published posts from Firestore and returns full HTML with SEO meta.

import { fetchSharedPosts, listHtml, listMarkdown } from './_blog-html.js';

export default async function handler(req: any, res: any) {
  try {
    const posts = await fetchSharedPosts();
    const markdown = req.query.format === 'md';
    res.setHeader('Content-Type', `text/${markdown ? 'markdown' : 'html'}; charset=utf-8`);
    if (markdown) res.setHeader('Link', `<https://aisofttechsolution.com/blog>; rel="canonical"`);
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    res.status(200).send(markdown ? listMarkdown(posts) : listHtml(posts));
  } catch (e) {
    console.error('blog-list-prerender failed', e);
    res.status(500).send('Error rendering blog');
  }
}
