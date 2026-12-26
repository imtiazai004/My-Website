import type { BlogPost, Testimonial } from '../types';

// Kept apart from dataService.ts so pages that only read do not wait for Firebase.

/**
 * Published content for visitors. It comes from the shared cached copy (api/content.ts), not
 * from Firestore directly: one read per visitor per article used up the daily limit. The
 * saved copy in public/data/ covers local previews and an API failure.
 */
const loadContent = <T>(kind: 'posts' | 'reviews', callback: (items: T[]) => void) => {
  let cancelled = false;
  const load = async (url: string): Promise<T[]> => {
    const res = await fetch(url);
    if (!res.ok || !res.headers.get('content-type')?.includes('json')) throw new Error(`${url}: ${res.status}`);
    return res.json();
  };
  load(`/api/content?kind=${kind}`)
    .catch(() => load(`/data/${kind}.json`))
    .catch((error) => { console.error('Content failed', error); return []; })
    .then((items) => { if (!cancelled) callback(items); });
  return () => { cancelled = true; };
};

/** Public: approved reviews, newest first (admin can un-approve to hide). */
export const subscribeToTestimonials = (callback: (testimonials: Testimonial[]) => void) => loadContent('reviews', callback);

/** Public: published articles, newest first. */
export const subscribeToPublishedPosts = (callback: (posts: BlogPost[]) => void) => loadContent('posts', callback);
