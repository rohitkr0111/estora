import { ShieldCheck, Users, TrendingUp, Headphones } from 'lucide-react';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import './WhyUs.css';

const features = [
  {
    icon: <ShieldCheck size={28} />,
    title: 'Verified Listings',
    desc: 'Every property is physically inspected and legally verified by our team before it goes live.',
    color: '#4CAF50',
  },
  {
    icon: <Users size={28} />,
    title: 'Expert Agents',
    desc: '150+ certified real estate professionals with deep knowledge of local markets.',
    color: '#2C7BE5',
  },
  {
    icon: <TrendingUp size={28} />,
    title: 'Best Price Guarantee',
    desc: 'Our market intelligence ensures you buy, sell or rent at the most competitive price.',
    color: '#C9A84C',
  },
  {
    icon: <Headphones size={28} />,
    title: 'End-to-End Support',
    desc: 'From your first search to getting the keys, our team is with you every step of the way.',
    color: '#9C27B0',
  },
];

export default function WhyUs() {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <section className="why-us-section" ref={ref}>
      <div className="container">
        <div className={`why-us-header fade-in ${isVisible ? 'visible' : ''}`}>
          <p className="section-label">Why ESTORA</p>
          <h2 className="section-title">Your Trusted Partner<br />in Real Estate</h2>
          <p className="section-subtitle">
            We combine technology, expertise and care to give you the best property experience in India.
          </p>
        </div>

        <div className="features-grid">
          {features.map((f, i) => (
            <div
              key={i}
              className={`feature-card fade-in ${isVisible ? 'visible' : ''}`}
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              <div className="feature-icon" style={{ '--icon-color': f.color }}>
                {f.icon}
              </div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
