/** Runs work the visitor is not waiting for once the page has loaded and the browser is free. Returns a cancel. */
export function whenIdle(run: () => void) {
  let cancelled = false;
  const go = () => { if (!cancelled) run(); };
  const queue = () => ('requestIdleCallback' in window ? window.requestIdleCallback(go, { timeout: 2000 }) : setTimeout(go, 300));
  if (document.readyState === 'complete') queue();
  else window.addEventListener('load', queue, { once: true });
  return () => { cancelled = true; };
}

/** Records a page view. Firebase is only loaded for this once the page is idle. */
export const trackPageView = (metadata: Record<string, string> = {}) =>
  whenIdle(() => { import('../services/dataService').then((db) => db.trackActivity('PAGE_VIEW', metadata)); });
