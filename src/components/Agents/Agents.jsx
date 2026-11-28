import { Star, Phone, MessageSquare } from 'lucide-react';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { agents } from '../../data/properties';
import './Agents.css';

function StarRating({ rating }) {
  return (
    <div className="star-row">
      {[1,2,3,4,5].map(s => (
        <Star
          key={s}
          size={13}
          fill={s <= Math.floor(rating) ? '#C9A84C' : 'none'}
          color={s <= Math.floor(rating) ? '#C9A84C' : '#DDD'}
        />
      ))}
      <span className="rating-num">{rating}</span>
    </div>
  );
}

export default function Agents({ showToast }) {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <section className="agents-section" ref={ref}>
      <div className="container">
        <div className={`agents-header fade-in ${isVisible ? 'visible' : ''}`}>
          <div>
            <p className="section-label">Our Team</p>
            <h2 className="section-title">Meet Our Expert Agents</h2>
            <p className="section-subtitle">
              Certified, passionate and always in your corner. Our agents have helped thousands find their perfect home.
            </p>
          </div>
          <button className="btn-outline" onClick={() => showToast('Viewing all agents...', 'info')}>
            View All Agents
          </button>
        </div>

        <div className="agents-grid">
          {agents.map((agent, i) => (
            <div
              key={agent.id}
              className={`agent-card fade-in ${isVisible ? 'visible' : ''}`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="agent-avatar-wrap">
                <img src={agent.avatar} alt={agent.name} className="agent-card-avatar" />
                <div className="agent-speciality-badge">{agent.speciality}</div>
              </div>
              <div className="agent-card-body">
                <h3 className="agent-card-name">{agent.name}</h3>
                <p className="agent-card-title">{agent.title}</p>
                <StarRating rating={agent.rating} />
                <div className="agent-meta">
                  <span><strong>{agent.listings}</strong> Listings</span>
                  <span className="meta-sep" />
                  <span><strong>{agent.reviews}</strong> Reviews</span>
                </div>
                <div className="agent-actions">
                  <button
                    className="agent-btn agent-btn-call"
                    onClick={() => showToast(`Calling ${agent.name}...`, 'info')}
                  >
                    <Phone size={15} /> Call
                  </button>
                  <button
                    className="agent-btn agent-btn-msg"
                    onClick={() => showToast(`Opening chat with ${agent.name}...`, 'info')}
                  >
                    <MessageSquare size={15} /> Message
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
