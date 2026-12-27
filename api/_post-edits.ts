/**
 * Corrections applied to articles when they are shown. The originals in Firestore stay as
 * written. Applied in _blog-html.ts, for the website and the crawler pages alike.
 */
import { KEY_ARTICLES, REWRITTEN } from './_key-articles.js';
import { addServiceLink } from './_service-links.js';

interface Editable { slug: string; title: string; excerpt: string; content: string; coverImage: string; updatedAt: string | null }

const CLIPPER_POST = 'how-to-turn-long-videos-into-viral-tiktok-clips';

/** Soft Clipper is a paid app (confirmed by the owner, December 2026); the article called it free. */
const CLIPPER_EDITS: [string, string][] = [
  ['using a free AI tool', 'using an AI tool'],
  ['automatically using AI — for free.', 'automatically using AI.'],
  ['Do it free with Soft Clipper', 'Do it with Soft Clipper'],
  ['is a free Windows app', 'is a paid Windows and Mac app'],
  ['[Download Soft Clipper for Windows (free)]', '[Get Soft Clipper for Windows and Mac]'],
  ['Everything runs on your own PC', 'Everything runs on your own computer'],
  ['Is it really free?\nYes. The app is free; AI features', 'Is Soft Clipper free?\nNo. It is a paid app, sold as a one-time purchase. AI features'],
  ['[Download Soft Clipper — free for Windows]', '[Get Soft Clipper for Windows and Mac]'],
];

const everywhere = (text = '') => text
  // The Soft Clipper repository is no longer public.
  .replaceAll('https://cdn.jsdelivr.net/gh/imtiazai004/Soft-Clipper@main/website/soft-clipper.svg', 'https://aisofttechsolution.com/work/clipper.webp')
  .replaceAll('https://github.com/imtiazai004/Soft-Clipper/releases/latest/download/Soft-Clipper.zip', 'https://softclipper.pro/')
  // A website has no DMs: readers reach us on WhatsApp.
  .replace(/\bDM me( "[A-Z]+")?/g, 'Message me$1 on WhatsApp');

export function editPost<T extends Editable>(post: T): T {
  const edited = correct(post);
  return { ...edited, content: addServiceLink(edited.slug, edited.content) };
}

function correct<T extends Editable>(post: T): T {
  const full = KEY_ARTICLES[post.slug];
  if (full && (post.updatedAt ?? '') < REWRITTEN) return { ...post, ...full, updatedAt: REWRITTEN };
  const fixed = { ...post, excerpt: everywhere(post.excerpt), content: everywhere(post.content), coverImage: everywhere(post.coverImage) };
  if (post.slug !== CLIPPER_POST) return fixed;
  const paid = (text: string) => CLIPPER_EDITS.reduce((t, [from, to]) => t.replaceAll(from, to), text);
  return { ...fixed, title: 'How to Turn Long Videos Into Viral TikTok Clips', excerpt: paid(fixed.excerpt), content: paid(fixed.content) };
}
