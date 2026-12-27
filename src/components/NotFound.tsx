import { Link } from 'react-router-dom';
import { usePageSeo } from '../lib/seo';
import { BUSINESS } from '../config/business';
import PageHero from './site/PageHero';

/** Real 404 page: noindex for browsers here, and a true 404 status for crawlers via middleware.ts. */
export default function NotFound() {
  usePageSeo({ title: `Page not found | ${BUSINESS.searchName}`, noindex: true });
  return (
    <main id="main" className="hp">
      <PageHero title="This page does not exist" lead="The link may be old or mistyped. Try one of these instead.">
        <ul className="chips" style={{ marginTop: 28 }}>
          <li><Link to="/work">Our work</Link></li>
          <li><Link to="/demos">Live demos</Link></li>
          <li><Link to="/guides">Free guides</Link></li>
          <li><Link to="/blog">Blog</Link></li>
        </ul>
      </PageHero>
    </main>
  );
}
