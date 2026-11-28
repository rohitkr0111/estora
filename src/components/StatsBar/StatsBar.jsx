import { useState, useEffect, useRef } from 'react';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import './StatsBar.css';

const stats = [
  { value: 12000, suffix: '+', label: 'Properties Listed', prefix: '' },
  { value: 8500, suffix: '+', label: 'Happy Clients', prefix: '' },
  { value: 150, suffix: '+', label: 'Expert Agents', prefix: '' },
  { value: 15, suffix: '+', label: 'Years Experience', prefix: '' },
];

function AnimatedCounter({ value, suffix, prefix, isVisible }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const duration = 1800;
    const step = Math.ceil(value / (duration / 16));

    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isVisible, value]);

  return (
    <span className="stat-value">
      {prefix}{count.toLocaleString('en-IN')}{suffix}
    </span>
  );
}

export default function StatsBar() {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <section className="stats-bar" ref={ref}>
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, i) => (
            <div key={i} className={`stat-item fade-in ${isVisible ? 'visible' : ''}`}
              style={{ transitionDelay: `${i * 0.1}s` }}>
              <AnimatedCounter {...stat} isVisible={isVisible} />
              <span className="stat-label">{stat.label}</span>
              {i < stats.length - 1 && <div className="stat-divider" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
