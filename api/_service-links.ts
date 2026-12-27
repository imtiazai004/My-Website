/**
 * One sentence per article that leads the reader to the service it is about. Added when the
 * article is shown (api/_post-edits.ts), so visitors and crawlers read the same text. An
 * article that already links to a /services page is left alone.
 */
type ServiceId = 'websites' | 'automation' | 'ai-assistants' | 'custom-apps' | 'ecommerce';

/** Article slug -> service page and sentence. The words in [[ ]] become the link. */
const LINKS: Record<string, [ServiceId, string]> = {
  'whatsapp-evicts-ai-agents-december-14': ['ai-assistants', 'If your bookings depend on one channel today, see how we build [[AI assistants for WhatsApp and your website]].'],
  'ai-agents-get-their-own-phone-number': ['ai-assistants', 'We build the message side of this too: [[AI assistants that answer customers and take bookings]].'],
  'ask-your-shop-anything-ai-agent': ['ecommerce', 'It starts with your orders and stock in one place, which is what our [[e-commerce tools]] do.'],
  'ai-agents-live-in-text-messages': ['ai-assistants', 'This is what our [[WhatsApp AI assistants]] are for: they answer from your own prices, timings and diary.'],
  'voice-agent-after-call-work': ['automation', 'The reminder and follow-up part is a system of its own: see our [[booking and reminder systems]].'],
  'ai-agent-answers-your-google-reviews': ['ai-assistants', 'The same idea works for customer messages: see our [[AI assistants for small businesses]].'],
  'ai-agent-reactivates-dormant-customers': ['automation', 'Messages like these run on the same base as our [[automatic WhatsApp reminder systems]].'],
  'ai-chatbot-remembers-your-customers': ['ai-assistants', 'See what is included when we build an [[AI chatbot for WhatsApp and your website]].'],
  'google-profile-answers-customers-for-you': ['ai-assistants', 'You can have this on your own channels without waiting for an invite: see our [[AI assistants for WhatsApp and websites]].'],
  'ai-voice-receptionist-missed-calls': ['ai-assistants', 'If most of your customers write instead of calling, see our [[WhatsApp and website AI assistants]].'],
  'coworking-space-booking-chaos': ['automation', 'See how we build [[booking systems that block double bookings]].'],
  'auto-workshop-service-reminders': ['automation', 'See how we build [[automatic service reminder systems]].'],
  'candidate-ghosting-recruiters': ['custom-apps', 'A pipeline like this is a [[custom app]] built around the way you hire.'],
  'pharmacy-refill-reminders': ['automation', 'See how we build [[refill and appointment reminder systems]].'],
  'wedding-hall-double-booking': ['automation', 'See how we build [[booking systems that lock a date once it is taken]].'],
  'home-service-job-scheduling-chaos': ['custom-apps', 'A job board like this is a [[custom app]] built around your team and your area.'],
  'gym-membership-churn-early-warning': ['custom-apps', 'A member screen like this is a [[custom app]] built around your classes and plans.'],
  'tiktok-shop-uk-dispatch-rules': ['ecommerce', 'We also build [[order and dispatch tools for TikTok Shop sellers]].'],
  'confirm-cod-orders-whatsapp-pakistan': ['ecommerce', 'When the manual way gets too slow, see our [[COD confirmation and order tools]].'],
  'school-fee-defaulters-reminders': ['automation', 'See how we build [[fee reminder and collection systems]].'],
  'real-estate-viewing-no-shows': ['websites', 'Viewings can also be booked straight from your site: see our [[websites with a booking system]].'],
  'late-rent-reminders-property-managers': ['automation', 'See how we build [[rent reminder and payment tracking systems]].'],
  'expired-stock-customer-complaints': ['custom-apps', 'An expiry tracker like this is a [[custom app]] built around your own stock list.'],
  'multiple-tiktok-shops-one-dashboard': ['ecommerce', 'See how we build [[dashboards for online sellers]].'],
  'shopkeeper-real-profit': ['ecommerce', 'See the [[profit, order and stock tools]] we build for shops and online sellers.'],
  'slow-proposals-lose-clients': ['custom-apps', 'A proposal tool like this is a [[custom app]] with your own services, prices and terms in it.'],
  'cold-leads-buried-money': ['custom-apps', 'A small CRM like this is a [[custom app]] with only the parts your team uses.'],
  'freelancer-invoice-chasing': ['automation', 'See how we build [[invoice reminder systems]].'],
  'wismo-most-expensive-sentence': ['ai-assistants', 'See how we build [[AI support assistants for online stores]].'],
  'tiktok-shop-dispatch-penalty': ['ecommerce', 'See how we build [[order and dispatch tools for TikTok Shop]].'],
  'digital-khata-udhaar-notebook': ['custom-apps', 'A digital khata is a [[custom app]] we can set up with your own customers and balances.'],
  'how-to-turn-long-videos-into-viral-tiktok-clips': ['custom-apps', 'We built Soft Clipper ourselves. If you need an app of your own, see our [[custom web, mobile and desktop apps]].'],
};

/** Puts the sentence before the closing "Message me" line, or at the end when there is none. */
export function addServiceLink(slug: string, content: string): string {
  const link = LINKS[slug];
  if (!link || !content || content.includes('/services/')) return content;
  const [service, text] = link;
  const sentence = text.replace(/\[\[(.+?)\]\]/, `[$1](/services/${service})`);
  const lines = content.trimEnd().split('\n');
  const last = lines[lines.length - 1];
  if (/^\*[^*].*\*$/.test(last)) lines.splice(-1, 1, sentence, '', last);
  else lines.push('', sentence);
  return lines.join('\n');
}
