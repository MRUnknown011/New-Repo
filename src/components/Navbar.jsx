import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronRight, Coffee, Menu as MenuIcon, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig.js';

const NAV_ITEMS = [
  { label: 'Home', to: '/', end: true },
  { label: 'About Us', to: '/about' },
  { label: 'Menu', to: '/menu' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Locations', to: '/locations' },
  { label: 'Contact', to: '/contact' }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <Link
          to="/"
          className="brand"
          aria-label={`${siteConfig.brandName} Home`}
          onClick={() => setMobileOpen(false)}
        >
          <span className="brand__icon" aria-hidden="true">
            <Coffee size={21} strokeWidth={2} />
          </span>
          <span className="brand__text">
            <span className="brand__name">{siteConfig.brandName}</span>
            <span className="brand__sub">Baramati • Indapur</span>
          </span>
        </Link>

        <nav aria-label="Primary navigation">
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `nav-link ${isActive ? 'nav-link--active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <Link to="/locations" className="btn btn-primary btn-sm btn-desktop-cta">
            Visit Us
          </Link>

          <button
            type="button"
            className="nav-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        className={`mobile-menu ${mobileOpen ? 'mobile-menu--open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <ul className="mobile-menu__list">
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.end}
                tabIndex={mobileOpen ? 0 : -1}
                className={({ isActive }) =>
                  `mobile-menu__link ${isActive ? 'mobile-menu__link--active' : ''}`
                }
                onClick={() => setMobileOpen(false)}
              >
                <span>{item.label}</span>
                <ChevronRight size={18} />
              </NavLink>
            </li>
          ))}
        </ul>
        <Link
          to="/locations"
          tabIndex={mobileOpen ? 0 : -1}
          className="btn btn-primary btn-block"
          onClick={() => setMobileOpen(false)}
        >
          Visit Us
        </Link>
      </nav>
    </header>
  );
}
