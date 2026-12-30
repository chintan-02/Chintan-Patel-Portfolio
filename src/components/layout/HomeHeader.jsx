import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Mail, Menu, X } from 'lucide-react';
import { BrandGithub, BrandLinkedin } from '../ui/BrandIcons.jsx';
import { ThemeToggle } from './ThemeToggle.jsx';
import { navLinks } from '../../data/navLinks.js';
import { siteMeta } from '../../data/siteMeta.js';
function SocialLinks() {
  return (
    <div className="hero-socials">
      <a href={siteMeta.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
        <BrandLinkedin />
      </a>
      <a href={siteMeta.github} aria-label="GitHub" target="_blank" rel="noopener noreferrer">
        <BrandGithub />
      </a>
      <a href={`mailto:${siteMeta.email}`} aria-label="Email Chintan">
        <Mail size={19} />
      </a>
    </div>
  );
}
export function SiteNavigation({ compact = false }) {
  const onHome = useLocation().pathname === '/';
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const dismiss = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        document.getElementById(compact ? 'scrolled-menu-toggle' : 'intro-menu-toggle')?.focus();
      }
    };
    window.addEventListener('keydown', dismiss);
    return () => window.removeEventListener('keydown', dismiss);
  }, [open, compact]);
  const id = compact ? 'scrolled-home-menu' : 'intro-home-menu';
  return (
    <div className={`home-navigation ${compact ? 'navigation-compact' : 'navigation-intro'}`}>
      <nav className="home-desktop-links" aria-label={compact ? 'Scrolled navigation' : 'Main navigation'}>
        {navLinks.map((link) => (
          <NavLink to={link.href} key={link.href}>
            {link.label}
          </NavLink>
        ))}
      </nav>
      <div className="home-nav-controls">
        <ThemeToggle />
        <button
          id={compact ? 'scrolled-menu-toggle' : 'intro-menu-toggle'}
          className="home-menu-toggle"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls={open ? id : undefined}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>
      {open && (
        <nav id={id} className="home-expanded-menu" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <NavLink to={link.href} key={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </NavLink>
          ))}
          {!onHome && (
            <div className="mobile-social-links">
              <SocialLinks />
            </div>
          )}
        </nav>
      )}
    </div>
  );
}
export function HomeHeader() {
  const intro = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setScrolled(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0)
    );
    observer.observe(intro.current);
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <header className="home-intro" ref={intro}>
        <div className="folio-wrap home-intro-inner">
          <div className="home-person">
            <Link
              to="/#my-path"
              className="hero-person-name hero-name-about"
              aria-label="Chintan Patel — scroll to My Background"
            >
              Chintan Patel
            </Link>
            <p className="hero-permanent-role">{siteMeta.headline}</p>
          </div>
          <div className="home-right">
            <SiteNavigation />
          </div>
        </div>
      </header>
      {scrolled && <CompactHeader secondary />}
    </>
  );
}

function HomeName({ className }) {
  const location = useLocation();
  const navigate = useNavigate();
  function goTop(event) {
    if (location.pathname !== '/') return;
    event.preventDefault();
    if (location.hash) navigate('/', { replace: true });
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }
  return (
    <Link to="/" onClick={goTop} className={className}>
      Chintan Patel
    </Link>
  );
}
export function CompactHeader({ secondary = false }) {
  // The homepage keeps its original banner when the sticky navigation appears.
  const Container = secondary ? 'section' : 'header';
  return (
    <Container className="home-scroll-header" aria-label={secondary ? 'Site shortcuts' : undefined}>
      <div className="folio-wrap home-scroll-inner">
        <HomeName className="home-scroll-name inline-flex min-h-6 items-center" />
        <SiteNavigation compact />
      </div>
    </Container>
  );
}
