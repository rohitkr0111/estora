import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Building2 } from 'lucide-react';
import './Navbar.css';

const navLinks = ['Buy', 'Rent', 'Sell', 'Agents', 'Blog'];

export default function Navbar({ onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('Buy');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (link) => {
    setActiveLink(link);
    setMenuOpen(false);
    if (onNavigate) onNavigate(link.toLowerCase());
  };

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Logo */}
        <a className="navbar-logo" href="#hero" onClick={() => setMenuOpen(false)}>
          <Building2 size={22} className="logo-icon" />
          <span className="logo-text">ESTORA</span>
          <span className="logo-dot">·</span>
        </a>

        {/* Desktop Nav */}
        <nav className="navbar-links desktop-nav">
          {navLinks.map((link) => (
            <button
              key={link}
              className={`nav-link ${activeLink === link ? 'active' : ''}`}
              onClick={() => handleNavClick(link)}
            >
              {link}
            </button>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="navbar-actions desktop-nav">
          <button className="btn-outline nav-btn" onClick={() => handleNavClick('Sell')}>
            List Property
          </button>
          <button className="btn-primary nav-btn">
            Sign In
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <nav className="mobile-nav-links">
          {navLinks.map((link) => (
            <button
              key={link}
              className={`mobile-nav-link ${activeLink === link ? 'active' : ''}`}
              onClick={() => handleNavClick(link)}
            >
              {link}
            </button>
          ))}
        </nav>
        <div className="mobile-nav-actions">
          <button className="btn-outline nav-btn" style={{ width: '100%' }}>List Property</button>
          <button className="btn-primary nav-btn" style={{ width: '100%', marginTop: '10px' }}>Sign In</button>
        </div>
      </div>
    </header>
  );
}
