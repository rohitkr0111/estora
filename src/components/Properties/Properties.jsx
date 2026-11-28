import { useState } from 'react';
import { Heart, MapPin, Bed, Bath, Maximize2, ChevronRight } from 'lucide-react';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { properties } from '../../data/properties';
import './Properties.css';

const filters = [
  { label: 'All', value: 'all' },
  { label: 'For Sale', value: 'sale' },
  { label: 'For Rent', value: 'rent' },
  { label: 'New Launch', value: 'new' },
];

const INITIAL_COUNT = 6;

function PropertyCard({ property, index, isVisible, showToast }) {
  const [liked, setLiked] = useState(false);

  const badgeClass =
    property.type === 'rent' ? 'badge-rent' :
    property.type === 'new' ? 'badge-new' : 'badge-sale';

  return (
    <div
      className={`property-card fade-in ${isVisible ? 'visible' : ''}`}
      style={{ transitionDelay: `${(index % 3) * 0.1}s` }}
    >
      {/* Image */}
      <div className="card-image-wrap">
        <img src={property.image} alt={property.title} className="card-image" loading="lazy" />
        <div className="card-overlay" />
        <span className={`card-badge ${badgeClass}`}>{property.badge}</span>
        {property.tag && <span className="card-tag">{property.tag}</span>}
        <button
          className={`card-heart ${liked ? 'liked' : ''}`}
          onClick={() => {
            setLiked(!liked);
            showToast(liked ? 'Removed from favorites' : '❤️ Saved to favorites!', liked ? 'info' : 'success');
          }}
          aria-label="Save to favorites"
        >
          <Heart size={17} fill={liked ? '#E53935' : 'none'} />
        </button>
      </div>

      {/* Body */}
      <div className="card-body">
        <div className="card-price">{property.price}</div>
        <h3 className="card-title">{property.title}</h3>
        <p className="card-location">
          <MapPin size={13} />
          {property.location}
        </p>

        {/* Stats */}
        <div className="card-stats">
          <span><Bed size={14} /> {property.beds} Beds</span>
          <span className="stat-sep" />
          <span><Bath size={14} /> {property.baths} Baths</span>
          <span className="stat-sep" />
          <span><Maximize2 size={14} /> {property.sqft.toLocaleString()} sqft</span>
        </div>

        {/* Footer */}
        <div className="card-footer">
          <div className="card-agent">
            <img src={property.agent.avatar} alt={property.agent.name} className="agent-avatar" />
            <span className="agent-name">{property.agent.name}</span>
          </div>
          <button
            className="card-view-btn"
            onClick={() => showToast(`Viewing details for ${property.title}`, 'info')}
          >
            View <ChevronRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Properties({ showToast }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const [ref, isVisible] = useIntersectionObserver();

  const filtered = activeFilter === 'all'
    ? properties
    : properties.filter(p => p.type === activeFilter);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const handleFilter = (val) => {
    setActiveFilter(val);
    setVisibleCount(INITIAL_COUNT);
  };

  return (
    <section className="properties-section" id="properties" ref={ref}>
      <div className="container">
        {/* Header */}
        <div className={`section-header fade-in ${isVisible ? 'visible' : ''}`}>
          <div className="section-header-left">
            <p className="section-label">Our Listings</p>
            <h2 className="section-title">Featured Properties</h2>
            <p className="section-subtitle">
              Handpicked homes, villas and spaces across India's most sought-after neighbourhoods.
            </p>
          </div>
          <div className="filter-buttons">
            {filters.map(f => (
              <button
                key={f.value}
                className={`filter-btn ${activeFilter === f.value ? 'active' : ''}`}
                onClick={() => handleFilter(f.value)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="properties-grid">
          {visible.map((p, i) => (
            <PropertyCard
              key={p.id}
              property={p}
              index={i}
              isVisible={isVisible}
              showToast={showToast}
            />
          ))}
        </div>

        {/* Load More */}
        {hasMore && (
          <div className="load-more-wrap">
            <button
              className="btn-outline load-more-btn"
              onClick={() => setVisibleCount(c => c + 3)}
            >
              Load More Properties
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
