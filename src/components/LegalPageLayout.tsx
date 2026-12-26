import type { ReactNode } from 'react';
import PageHero from './site/PageHero';

interface LegalPageLayoutProps {
  title: string;
  /** Shown as the page lead. Keep it a 20 to 90 word standalone answer, because crawlers quote it. */
  description: ReactNode;
  lastUpdated: string;
  children: ReactNode;
}

export function LegalPageLayout({ title, description, lastUpdated, children }: LegalPageLayoutProps) {
  return (
    <main id="main" className="hp">
      <PageHero title={title} lead={description}>
        <div className="facts-row"><span>Last updated: {lastUpdated}</span></div>
      </PageHero>
      <div className="band"><div className="prose">{children}</div></div>
    </main>
  );
}

export function LegalSection({ title, children, highlighted = false }: { title: string; children: ReactNode; highlighted?: boolean }) {
  return (
    <section className={highlighted ? 'panel' : undefined}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
