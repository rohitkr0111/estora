import { useState, useEffect, useRef } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { testimonials } from '../../data/properties';
import './Testimonials.css';

function StarRating({ count }) {
  return (
    <div className="t-stars">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} fill="#C9A84C" color="#C9A84C" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [ref, isVisible] = useIntersectionObserver();
  const intervalRef = useRef(null);

  const startAuto = () => {
    intervalRef.current = setInterval(() => {
      setActive(a => (a + 1) % testimonials.length);
    }, 4500);
  };

  useEffect(() => {
    if (isVisible) startAuto();
    return () => clearInterval(intervalRef.current);
  }, [isVisible]);

  const go = (dir) => {
    clearInterval(intervalRef.current);
    setActive(a => (a + dir + testimonials.length) % testimonials.length);
    startAuto();
  };

  return (
    <section className="testimonials-section" ref={ref}>
      <div className="container">
        <div className={`t-header fade-in ${isVisible ? 'visible' : ''}`}>
          <p className="section-label">Testimonials</p>
          <h2 className="section-title">What Our Clients Say</h2>
        </div>

        <div className={`t-carousel-wrap fade-in ${isVisible ? 'visible' : ''}`}>
          {/* Desktop: show all 3 */}
          <div className="t-grid desktop-t">
            {testimonials.map((t, i) => (
              <div key={t.id} className={`t-card ${i === active ? 'active-t' : ''}`}>
                <Quote size={28} className="t-quote-icon" />
                <p className="t-text">&ldquo;{t.text}&rdquo;</p>
                <div className="t-footer">
                  <img src={t.avatar} alt={t.name} className="t-avatar" />
                  <div>
                    <div className="t-name">{t.name}</div>
                    <div className="t-location">{t.location}</div>
                  </div>
                  <StarRating count={t.rating} />
                </div>
              </div>
            ))}
          </div>

          {/* Mobile: carousel */}
          <div className="mobile-t">
            <div className="t-card active-t">
              <Quote size={28} className="t-quote-icon" />
              <p className="t-text">&ldquo;{testimonials[active].text}&rdquo;</p>
              <div className="t-footer">
                <img src={testimonials[active].avatar} alt={testimonials[active].name} className="t-avatar" />
                <div>
                  <div className="t-name">{testimonials[active].name}</div>
                  <div className="t-location">{testimonials[active].location}</div>
                </div>
                <StarRating count={testimonials[active].rating} />
              </div>
            </div>

            <div className="t-nav">
              <button className="t-nav-btn" onClick={() => go(-1)}><ChevronLeft size={20} /></button>
              <div className="t-dots">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    className={`t-dot ${i === active ? 'active' : ''}`}
                    onClick={() => { clearInterval(intervalRef.current); setActive(i); startAuto(); }}
                  />
                ))}
              </div>
              <button className="t-nav-btn" onClick={() => go(1)}><ChevronRight size={20} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
