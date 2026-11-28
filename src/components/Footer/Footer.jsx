import { Building2, MapPin, Phone, Mail, Globe, Share2, Link2, Rss, Video } from 'lucide-react';
import './Footer.css';

const footerLinks = {
  Company: ['About Us', 'Our Story', 'Careers', 'Press', 'Blog'],
  Properties: ['Buy a Home', 'Rent a Home', 'Sell a Home', 'New Projects', 'Commercial'],
  Services: ['Home Loans', 'Legal Services', 'Interior Design', 'Property Management', 'Insurance'],
  Support: ['Help Center', 'Contact Us', 'Privacy Policy', 'Terms of Service', 'Cookie Policy'],
};

const socials = [
  { icon: <Globe size={16} />, label: 'Website' },
  { icon: <Share2 size={16} />, label: 'Twitter / X' },
  { icon: <Link2 size={16} />, label: 'LinkedIn' },
  { icon: <Rss size={16} />, label: 'Blog Feed' },
  { icon: <Video size={16} />, label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container">
          <div className="footer-grid">
            {/* Brand */}
            <div className="footer-brand">
              <div className="footer-logo">
                <Building2 size={20} className="footer-logo-icon" />
                <span className="footer-logo-text">ESTORA</span>
                <span className="footer-logo-dot">·</span>
              </div>
              <p className="footer-tagline">Find a place to call home.</p>
              <p className="footer-desc">
                India's most trusted real estate marketplace. Connecting buyers, sellers and renters since 2009.
              </p>
              <div className="footer-contact">
                <span><MapPin size={14} /> 42 Nariman Point, Mumbai 400 021</span>
                <span><Phone size={14} /> +91 1800-ESTORA</span>
                <span><Mail size={14} /> hello@estora.in</span>
              </div>
              <div className="footer-socials">
                {socials.map(s => (
                  <button key={s.label} className="social-btn" title={s.label}>
                    {s.icon}
                  </button>
                ))}
              </div>
            </div>

            {/* Links */}
            {Object.entries(footerLinks).map(([heading, links]) => (
              <div key={heading} className="footer-links-col">
                <h4 className="footer-col-heading">{heading}</h4>
                <ul className="footer-links">
                  {links.map(link => (
                    <li key={link}>
                      <a href="#" className="footer-link">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p className="footer-copy">
            © {new Date().getFullYear()} ESTORA Real Estate Pvt. Ltd. All rights reserved.
          </p>
          <p className="footer-made">
            Crafted with ❤️ for dream homes across India
          </p>
        </div>
      </div>
    </footer>
  );
}
