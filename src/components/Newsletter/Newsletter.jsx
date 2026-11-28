import { useState } from 'react';
import { Mail, Send } from 'lucide-react';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import './Newsletter.css';

export default function Newsletter({ showToast }) {
  const [email, setEmail] = useState('');
  const [ref, isVisible] = useIntersectionObserver();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    showToast(`🎉 Welcome! You'll receive the best listings at ${email}`, 'success');
    setEmail('');
  };

  return (
    <section className="newsletter-section" ref={ref}>
      <div className="container">
        <div className={`newsletter-card fade-in ${isVisible ? 'visible' : ''}`}>
          <div className="newsletter-icon-wrap">
            <Mail size={28} className="newsletter-icon" />
          </div>
          <h2 className="newsletter-title">Stay Ahead of the Market</h2>
          <p className="newsletter-subtitle">
            Get curated property listings, market insights and exclusive deals delivered to your inbox every week.
          </p>
          <form className="newsletter-form" onSubmit={handleSubmit}>
            <div className="newsletter-input-wrap">
              <Mail size={17} className="input-icon" />
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>
            <button type="submit" className="newsletter-btn btn-primary">
              Subscribe <Send size={16} />
            </button>
          </form>
          <p className="newsletter-note">No spam. Unsubscribe at any time. We respect your privacy.</p>
        </div>
      </div>
    </section>
  );
}
