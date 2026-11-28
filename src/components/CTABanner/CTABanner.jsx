import { ArrowRight, Phone } from 'lucide-react';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import './CTABanner.css';

export default function CTABanner({ showToast }) {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <section className="cta-section" ref={ref}>
      <div className="cta-bg-pattern" />
      <div className="container">
        <div className={`cta-content fade-in ${isVisible ? 'visible' : ''}`}>
          <div className="cta-text">
            <p className="section-label" style={{ color: 'rgba(232,213,163,0.7)' }}>Take the Next Step</p>
            <h2 className="cta-title">Ready to Find Your<br /><em>Dream Home?</em></h2>
            <p className="cta-subtitle">
              Join over 8,500 happy families who found their perfect home through ESTORA.
              Let us guide you every step of the way.
            </p>
          </div>
          <div className="cta-actions">
            <button
              className="cta-btn-primary"
              onClick={() => showToast('Browsing all properties...', 'info')}
            >
              Browse Properties <ArrowRight size={18} />
            </button>
            <button
              className="cta-btn-secondary"
              onClick={() => showToast('Connecting you with an agent...', 'info')}
            >
              <Phone size={17} /> Contact an Agent
            </button>
          </div>
        </div>

        {/* Background image collage */}
        <div className={`cta-images fade-in ${isVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
          <img
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80"
            alt="Dream home"
            className="cta-img cta-img-main"
          />
          <img
            src="https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=300&q=80"
            alt="Property"
            className="cta-img cta-img-sm"
          />
        </div>
      </div>
    </section>
  );
}
