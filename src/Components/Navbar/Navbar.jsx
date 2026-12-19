import React, { useEffect, useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../../data/portfolio.js';
import ThemeToggle from '../ThemeToggle/ThemeToggle.jsx';
import './Navbar.css';

const Navbar = ({ isDark, onToggleTheme }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 12);

      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0);

      if (scrollTop < 140) {
        setActiveId('');
        return;
      }

      if (docHeight > 0 && scrollTop >= docHeight - 24) {
        setActiveId(NAV_ITEMS[NAV_ITEMS.length - 1].id);
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }
    const desktopQuery = window.matchMedia('(min-width: 961px)');
    const handleViewportChange = (event) => {
      if (event.matches) setMenuOpen(false);
    };
    if (typeof desktopQuery.addEventListener === 'function') {
      desktopQuery.addEventListener('change', handleViewportChange);
      return () => desktopQuery.removeEventListener('change', handleViewportChange);
    }
    return undefined;
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    if (menuOpen) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`navbar-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-badge" aria-hidden="true">
            {PROFILE.initials}
          </span>
          <span className="brand-name">{PROFILE.shortName}</span>
        </a>

        <nav className="nav-desktop" aria-label="Primary navigation">
          <ul className="nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`nav-link ${activeId === item.id ? 'is-active' : ''}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              <FileText size={15} aria-hidden="true" />
              Resume
            </a>
          </div>
        </nav>

        <div className="nav-mobile-controls">
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
          <button
            type="button"
            className="nav-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${progress / 100})` }}
        aria-hidden="true"
      />

      {menuOpen && (
        <div className="nav-backdrop" aria-hidden="true" onClick={closeMenu} />
      )}

      <nav
        id="mobile-nav"
        className={`nav-mobile ${menuOpen ? 'is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="nav-mobile-header">
          <span className="brand">
            <span className="brand-badge" aria-hidden="true">
              {PROFILE.initials}
            </span>
            <span className="brand-name">{PROFILE.shortName}</span>
          </span>
          <button
            type="button"
            className="nav-toggle"
            aria-label="Close navigation menu"
            onClick={closeMenu}
          >
            <X size={21} />
          </button>
        </div>

        <ul className="nav-mobile-list">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`nav-mobile-link ${activeId === item.id ? 'is-active' : ''}`}
                tabIndex={menuOpen ? 0 : -1}
                onClick={closeMenu}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-mobile-footer">
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} showLabel />
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary nav-mobile-resume"
            tabIndex={menuOpen ? 0 : -1}
            onClick={closeMenu}
          >
            <FileText size={16} aria-hidden="true" />
            View Resume
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
