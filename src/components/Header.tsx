import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Facebook, Mail, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { SCHOOL_PROFILE } from '../data/schoolData';
import './Header.css';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isPaperRoute = pathname.startsWith('/paper');

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const navItems = [
    { to: '/', label: 'Home', end: true },
    { to: '/bulletin', label: 'Bulletin' },
    { to: '/about', label: 'About' },
    { to: '/academics', label: 'Academics' },
    { to: '/admissions', label: 'Admissions' },
    { to: '/paper/en', label: 'Campus Paper', forceActive: isPaperRoute },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <header className="site-header">
      <div className="top-gov-bar">
        <div className="container top-gov-bar__inner">
          <span>Republic of the Philippines • Department of Education • NCR</span>
          <span>{SCHOOL_PROFILE.division}</span>
        </div>
      </div>

      <div className="container site-header__main">
        <div className="site-header__bar">
          <Link to="/" className="site-brand" onClick={() => setMenuOpen(false)}>
            <img
              src="/eres-logo.png"
              alt="Eulogio Rodriguez Elementary School Official Seal"
              className="site-crest-img"
              width={52}
              height={52}
            />
            <div className="site-brand__meta">
              <span className="site-brand__title">{SCHOOL_PROFILE.name}</span>
              <span className="site-brand__subtitle">
                School ID: <strong className="mono">{SCHOOL_PROFILE.schoolId}</strong>
                <span className="site-brand__addr"> • {SCHOOL_PROFILE.shortAddress}</span>
              </span>
            </div>
          </Link>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} strokeWidth={1.75} /> : <Menu size={20} strokeWidth={1.75} />}
          </button>
        </div>

        <nav
          id="primary-navigation"
          className={`site-nav ${menuOpen ? 'site-nav--open' : ''}`}
          aria-label="Primary Navigation"
        >
          <div className="site-nav__mobile-header">
            <span className="site-nav__mobile-title">{SCHOOL_PROFILE.name}</span>
            <button
              type="button"
              className="nav-toggle"
              aria-label="Close navigation menu"
              onClick={() => setMenuOpen(false)}
            >
              <X size={20} strokeWidth={1.75} />
            </button>
          </div>
          <div className="site-nav__links">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `site-nav__link ${
                    isActive || item.forceActive ? 'site-nav__link--active' : ''
                  }`
                }
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          <div className="site-nav__mobile-footer" aria-label="Quick Contact Links">
            <a
              href={SCHOOL_PROFILE.facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="site-nav__social-btn"
              aria-label="Facebook Page"
              title="Facebook Page"
            >
              <Facebook size={20} strokeWidth={1.75} />
            </a>
            <a
              href={SCHOOL_PROFILE.messengerUrl}
              target="_blank"
              rel="noreferrer"
              className="site-nav__social-btn"
              aria-label="Messenger"
              title="Messenger"
            >
              <MessageCircle size={20} strokeWidth={1.75} />
            </a>
            <a
              href={`mailto:${SCHOOL_PROFILE.email}`}
              className="site-nav__social-btn"
              aria-label="Email School"
              title={SCHOOL_PROFILE.email}
            >
              <Mail size={20} strokeWidth={1.75} />
            </a>
            <a
              href={SCHOOL_PROFILE.phoneHref}
              className="site-nav__social-btn"
              aria-label="Call School"
              title={SCHOOL_PROFILE.phone}
            >
              <Phone size={20} strokeWidth={1.75} />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
