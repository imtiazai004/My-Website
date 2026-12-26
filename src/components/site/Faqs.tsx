/** Question list. Answers stay in the HTML when closed, so search and AI crawlers read them. */
export default function Faqs({ items, openFirst = true, heading: H = 'h3' }: { items: { q: string; a: string }[]; openFirst?: boolean; heading?: 'h2' | 'h3' }) {
  return (
    <div>
      {items.map((f, i) => (
        <details key={f.q} open={openFirst && i === 0} data-up>
          <summary><H>{f.q}</H></summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export const faqJsonLd = (items: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});
