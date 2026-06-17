import { useState, useEffect } from 'react';
import './Navbar.css';

const NAV_SECTIONS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Vision', href: '#vision' },
  { label: 'Mission', href: '#mission' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onBookClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Active link tracking based on scroll position
      const sectionIds = NAV_SECTIONS.map((s) => s.href.slice(1));
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) {
            current = id;
          }
        }
      }

      setActiveSection(`#${current}`);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setMenuOpen(false);
    const id = href.slice(1);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-container">
        <a href="#hero" className="logo" onClick={() => handleNavClick('#hero')}>
          <span className="logo-icon">🍽️</span>
          <span className="logo-text">
            Feast<span className="logo-highlight">Book</span>
          </span>
        </a>

        <ul className={`nav-links${menuOpen ? ' open' : ''}`}>
          {NAV_SECTIONS.map((section) => (
            <li key={section.href}>
              <a
                href={section.href}
                className={`nav-link${activeSection === section.href ? ' active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(section.href);
                }}
              >
                {section.label}
              </a>
            </li>
          ))}
        </ul>

        <button className="nav-cta" onClick={onBookClick}>
          Book a Table
        </button>

        <button
          className="hamburger"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </nav>
  );
}
