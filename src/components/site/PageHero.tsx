import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Words from './Words';

/** Opening of every inner page: breadcrumb, one H1 and a lead that answers the page's question on its own. */
export default function PageHero({ title, lead, parent, children }: { title: string; lead: ReactNode; parent?: { to: string; label: string }; children?: ReactNode }) {
  return (
    <div className="ph">
      <div className="in">
        <nav className="crumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {parent && <><span aria-hidden="true">/</span><Link to={parent.to}>{parent.label}</Link></>}
        </nav>
        <h1><Words>{title}</Words></h1>
        <p className="lead answer">{lead}</p>
        {children}
      </div>
    </div>
  );
}
