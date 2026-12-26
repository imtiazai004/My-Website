import { Link } from 'react-router-dom';
import { BUSINESS, FOOTER_DISCLOSURE, FOUNDER } from '../../config/business';
import { SERVICES } from '../../data/services';

export default function SiteFooter() {
  return (
    <footer className="site-foot">
      <div className="in">
        <div className="g">
          <div>
            <b>{BUSINESS.brandName}</b>
            Websites, booking systems, custom software and WhatsApp AI assistants for businesses worldwide. Founded and led by{' '}
            <Link to="/about">{FOUNDER.name}</Link>.
          </div>
          <nav aria-label="Services">
            <b>Services</b>
            <ul>{SERVICES.map((s) => <li key={s.id}><Link to={`/services/${s.id}`}>{s.name}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Learn">
            <b>Learn</b>
            <ul>
              <li><Link to="/demos">Live demos</Link></li>
              <li><Link to="/guides">Free guides</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/blueprint-library">Blueprints</Link></li>
              <li><Link to="/source">Downloads</Link></li>
              <li><Link to="/compare/agency-vs-freelancer">Agency vs freelancer</Link></li>
            </ul>
          </nav>
          <nav aria-label="Company">
            <b>Company</b>
            <ul>
              <li><Link to="/work">Work</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/faq">Questions</Link></li>
              <li><a href={BUSINESS.social.linkedinCompany} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a href={BUSINESS.social.x} target="_blank" rel="noopener noreferrer">X</a></li>
              <li><Link to="/privacy">Privacy policy</Link></li>
              <li><Link to="/terms">Terms</Link></li>
            </ul>
          </nav>
        </div>
        <p className="big" aria-hidden="true">{BUSINESS.brandName}</p>
        <p className="leg">
          © {new Date().getFullYear()} {FOOTER_DISCLOSURE} Registered office: {BUSINESS.registeredOffice}
        </p>
      </div>
    </footer>
  );
}
