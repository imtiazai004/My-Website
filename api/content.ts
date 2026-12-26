// Published articles and approved reviews as JSON: /api/content?kind=posts|reviews
// Every visitor shares the copy cached at the edge, so the database is read a few times
// an hour instead of once per visit (its free plan has a daily read limit).
import { fetchPublishedPosts, fetchReviews } from './_blog-html.js';

export default async function handler(req: any, res: any) {
  const kind = req.query?.kind;
  if (kind !== 'posts' && kind !== 'reviews') {
    res.status(400).json({ error: 'kind must be posts or reviews' });
    return;
  }
  try {
    const items = kind === 'posts' ? await fetchPublishedPosts() : await fetchReviews();
    res.setHeader('Cache-Control', 'public, s-maxage=600, stale-while-revalidate=86400');
    res.status(200).json(items);
  } catch (e) {
    console.error('content failed', kind, e);
    res.setHeader('Cache-Control', 'no-store');
    res.status(500).json({ error: 'Content is not available' });
  }
}
