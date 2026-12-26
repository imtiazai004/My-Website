import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BUSINESS } from '../../config/business';

const LINKS = [
  { to: '/#services', label: 'Services' },
  { to: '/work', label: 'Work' },
  { to: '/demos', label: 'Live demos' },
  { to: '/guides', label: 'Guides' },
  { to: '/blog', label: 'Blog' },
  { to: '/about', label: 'About' },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => setOpen(false), [pathname, hash]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', esc);
    };
  }, [open]);

  const item = (l: (typeof LINKS)[number]) =>
    l.to.includes('#') ? <Link key={l.to} to={l.to}>{l.label}</Link> : <NavLink key={l.to} to={l.to}>{l.label}</NavLink>;

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-head">
        <div className="in">
          <Link className="logo" to="/">
            <img src="/mark.webp" width={112} height={164} alt="" />
            {BUSINESS.brandName}
          </Link>
          <nav aria-label="Main">{LINKS.map(item)}</nav>
          <a className="btn" href="#contact">Start a project</a>
          <button type="button" className="burger" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </header>
      {open && (
        <nav className="drawer" id="menu" aria-label="Menu">
          {LINKS.map(item)}
          <a className="btn" href="#contact" onClick={() => setOpen(false)}>Start a project</a>
        </nav>
      )}
    </>
  );
}
