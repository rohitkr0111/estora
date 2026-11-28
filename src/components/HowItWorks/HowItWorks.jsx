import { Search, MessageCircle, KeyRound } from 'lucide-react';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import './HowItWorks.css';

const steps = [
  {
    num: '01',
    icon: <Search size={26} />,
    title: 'Search',
    desc: 'Browse thousands of verified listings filtered by location, budget and preferences.',
  },
  {
    num: '02',
    icon: <MessageCircle size={26} />,
    title: 'Connect',
    desc: 'Get matched with an expert ESTORA agent who understands your needs perfectly.',
  },
  {
    num: '03',
    icon: <KeyRound size={26} />,
    title: 'Move In',
    desc: 'Complete the deal with our end-to-end support — paperwork, legal checks and beyond.',
  },
];

export default function HowItWorks() {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <section className="how-section" ref={ref}>
      <div className="container">
        <div className={`how-header fade-in ${isVisible ? 'visible' : ''}`}>
          <p className="section-label">The Process</p>
          <h2 className="section-title">How ESTORA Works</h2>
          <p className="section-subtitle">
            Simple, transparent, and built around you. Finding your home has never been easier.
          </p>
        </div>

        <div className="steps-grid">
          {steps.map((step, i) => (
            <div
              key={i}
              className={`step-card fade-in ${isVisible ? 'visible' : ''}`}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              {/* Connector line */}
              {i < steps.length - 1 && <div className="step-connector" />}

              <div className="step-num-wrap">
                <span className="step-num">{step.num}</span>
                <div className="step-icon">{step.icon}</div>
              </div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
