import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { SCHOOL_PROFILE } from '../data/schoolData';
import './Header.css';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isPaperRoute = pathname.startsWith('/paper');

  const navItems = [
    { to: '/', label: 'Home', end: true },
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
                DepEd School ID: <strong className="mono">{SCHOOL_PROFILE.schoolId}</strong> •{' '}
                {SCHOOL_PROFILE.shortAddress}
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
            {menuOpen ? <X size={18} strokeWidth={1.75} /> : <Menu size={18} strokeWidth={1.75} />}
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>

        <nav
          id="primary-navigation"
          className={`site-nav ${menuOpen ? 'site-nav--open' : ''}`}
          aria-label="Primary Navigation"
        >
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
        </nav>
      </div>
    </header>
  );
}
