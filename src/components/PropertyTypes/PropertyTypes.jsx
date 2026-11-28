import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { propertyTypes } from '../../data/properties';
import './PropertyTypes.css';

export default function PropertyTypes({ showToast }) {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <section className="prop-types-section" ref={ref}>
      <div className="container">
        <div className={`prop-types-header fade-in ${isVisible ? 'visible' : ''}`}>
          <p className="section-label">Browse By Type</p>
          <h2 className="section-title">Find Your Perfect Space</h2>
        </div>

        <div className="prop-types-grid">
          {propertyTypes.map((type, i) => (
            <button
              key={type.id}
              className={`type-card fade-in ${isVisible ? 'visible' : ''}`}
              style={{ transitionDelay: `${i * 0.08}s` }}
              onClick={() => showToast(`Browsing ${type.label}...`, 'info')}
            >
              <div className="type-image-wrap">
                <img src={type.image} alt={type.label} className="type-image" loading="lazy" />
                <div className="type-overlay" />
              </div>
              <div className="type-content">
                <span className="type-emoji">{type.icon}</span>
                <h3 className="type-label">{type.label}</h3>
                <p className="type-count">{type.count} listings</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
