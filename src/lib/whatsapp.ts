import { BUSINESS } from '../config/business';
import { SERVICES } from '../data/services';

const HOST = 'aisofttechsolution.com';

/** First words of a WhatsApp message, so the owner can see which page brought the visitor. */
function openingFor(pathname: string): string {
  if (pathname === '/') return 'Hi, I saw your website.';
  const service = SERVICES.find((s) => pathname === `/services/${s.id}`);
  if (service) return `Hi, I saw your "${service.label}" page.`;
  const verb = pathname.startsWith('/blog/') || pathname.startsWith('/guides/') ? 'read' : 'saw';
  return `Hi, I ${verb} this page: ${HOST}${pathname}`;
}

/** WhatsApp link for the page it is shown on. A typed message goes first and the page after it. */
export function whatsappHref(number: 'uk' | 'pk', pathname: string, message = ''): string {
  const typed = message.trim();
  const text = typed ? `${typed}\n\n(Sent from ${HOST}${pathname})` : openingFor(pathname);
  return `${BUSINESS.whatsapp[number].href}?text=${encodeURIComponent(text)}`;
}

/** Records every click on a WhatsApp link, wherever it is on the page. Returns a stop function. */
export function countWhatsAppClicks() {
  const onClick = (e: MouseEvent) => {
    const link = (e.target as Element | null)?.closest?.('a[href*="wa.me/"]');
    if (!link) return;
    const number = link.getAttribute('href')?.includes(BUSINESS.whatsapp.pk.href) ? 'pk' : 'uk';
    import('../services/dataService').then((db) => db.trackActivity('WHATSAPP_CLICK', { number }));
  };
  document.addEventListener('click', onClick);
  return () => document.removeEventListener('click', onClick);
}
