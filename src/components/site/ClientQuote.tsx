import type { CaseStudy } from '../../data/caseStudies';

/** A client's own words, from caseStudies.ts. Never write or shorten one here. */
export default function ClientQuote({ quote }: { quote: NonNullable<CaseStudy['quote']> }) {
  return (
    <div className="case-said" data-up>
      <blockquote>“{quote.text}”</blockquote>
      <p><b>{quote.name}</b>, {quote.role}</p>
    </div>
  );
}
