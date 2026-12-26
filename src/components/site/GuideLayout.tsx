import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { FOUNDER } from '../../config/business';
import { GUIDES } from '../../data/guides';
import PageHero from './PageHero';
import Words from './Words';

interface Props {
  slug: string;
  title: string;
  lead: ReactNode;
  pdf: string;
  /** File name used when the visitor saves the PDF. */
  fileName: string;
  /** Extra buttons next to the download, for guides that ship more than a PDF. */
  actions?: ReactNode;
  children?: ReactNode;
}

const longDate = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** Shared frame for every /guides/<slug> page. The guide itself goes in as children. */
export default function GuideLayout({ slug, title, lead, pdf, fileName, actions, children }: Props) {
  const index = GUIDES.findIndex((g) => g.slug === slug);
  const guide = GUIDES[index];
  const next = [1, 2, 3].map((n) => GUIDES[(index + n) % GUIDES.length]);

  return (
    <main id="main" className="hp g-page">
      <PageHero title={title} lead={lead} parent={{ to: '/guides', label: 'Guides' }}>
        <div className="facts-row">
          <span>By <Link to="/about" style={{ textDecoration: 'underline' }}>{FOUNDER.name}</Link></span>
          <span>Updated <time dateTime={guide.updated}>{longDate(guide.updated)}</time></span>
          <span>{guide.meta}</span>
        </div>
        <div className="row">
          <a className="btn" href={pdf} download={fileName}>Download the PDF</a>
          <a className="btn alt" href={pdf} target="_blank" rel="noopener noreferrer">Open the PDF</a>
          {actions}
        </div>
      </PageHero>

      <div className="band">
        <div className="in">
          {children && <article className="prose">{children}</article>}
          <section className="pdf-box" aria-labelledby="pdf-h">
            <h2 id="pdf-h" className="sec-h">Read the PDF version</h2>
            <div className="pdf"><iframe src={pdf} title={`${title} (PDF)`} loading="lazy" /></div>
            <a className="btn pdf-open" href={pdf} target="_blank" rel="noopener noreferrer">Open the PDF</a>
          </section>
        </div>
      </div>

      <section className="band lite" aria-labelledby="next-h">
        <div className="in">
          <div className="head"><h2 id="next-h"><Words>Read next</Words></h2><Link className="lnk" to="/guides">All guides</Link></div>
          <div className="rows">
            {next.map((g) => (
              <Link key={g.slug} to={`/guides/${g.slug}`} data-up><h3>{g.title}</h3><p>{g.meta}</p><span className="go">Read guide</span></Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
