import { useState } from 'react';
import { Search, MapPin, ChevronDown } from 'lucide-react';
import './Hero.css';

const heroTabs = ['Buy', 'Rent', 'Sell'];

const locations = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune', 'Gurugram'];
const propertyTypes = ['Apartment', 'Villa', 'Townhouse', 'Commercial', 'Plot', 'Penthouse'];
const priceRanges = ['Under ₹50L', '₹50L – ₹1Cr', '₹1Cr – ₹3Cr', '₹3Cr – ₹5Cr', '₹5Cr+'];
const bedroomsOpts = ['1 BHK', '2 BHK', '3 BHK', '4 BHK', '5+ BHK'];

export default function Hero({ onSearch, showToast }) {
  const [activeTab, setActiveTab] = useState('Buy');
  const [location, setLocation] = useState('');
  const [propType, setPropType] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const [bedrooms, setBedrooms] = useState('');
  const [address, setAddress] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (activeTab !== 'Sell' && !location) {
      showToast('Please select a location to search.', 'error');
      return;
    }
    if (activeTab === 'Sell' && !address) {
      showToast('Please enter your property address.', 'error');
      return;
    }
    showToast(
      activeTab === 'Sell'
        ? '🏠 Valuation request submitted! Our agent will call you shortly.'
        : `🔍 Found listings in ${location}. Scroll down to explore!`,
      'success'
    );
    if (onSearch) onSearch({ tab: activeTab, location, propType, priceRange, bedrooms });
  };

  return (
    <section className="hero" id="hero">
      {/* Background */}
      <div className="hero-bg">
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=85"
          alt="Luxury property"
          className="hero-bg-img"
        />
        <div className="hero-overlay" />
      </div>

      {/* Content */}
      <div className="hero-content container">
        <div className="hero-badge">
          <span className="hero-badge-dot" />
          Premium Real Estate Marketplace
        </div>
        <h1 className="hero-title">
          Find a Place to<br />
          <em>Call Home</em>
        </h1>
        <p className="hero-subtitle">
          Discover over 12,000 verified properties across India's finest locations.<br className="break-desktop" />
          Buy, sell or rent with confidence through ESTORA.
        </p>

        {/* Search Card */}
        <div className="search-card">
          {/* Tabs */}
          <div className="search-tabs">
            {heroTabs.map(tab => (
              <button
                key={tab}
                className={`search-tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Form */}
          <form className="search-form" onSubmit={handleSearch}>
            {activeTab !== 'Sell' ? (
              <>
                {/* Location */}
                <div className="search-field">
                  <label>Location</label>
                  <div className="field-wrap">
                    <MapPin size={16} className="field-icon" />
                    <select value={location} onChange={e => setLocation(e.target.value)}>
                      <option value="">Select City</option>
                      {locations.map(l => <option key={l} value={l}>{l}</option>)}
                    </select>
                  </div>
                </div>

                {/* Property Type */}
                <div className="search-field">
                  <label>Property Type</label>
                  <div className="field-wrap">
                    <select value={propType} onChange={e => setPropType(e.target.value)}>
                      <option value="">Any Type</option>
                      {propertyTypes.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>

                {/* Price Range */}
                <div className="search-field">
                  <label>Price Range</label>
                  <div className="field-wrap">
                    <select value={priceRange} onChange={e => setPriceRange(e.target.value)}>
                      <option value="">Any Price</option>
                      {priceRanges.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                  </div>
                </div>

                {/* Bedrooms */}
                <div className="search-field">
                  <label>Bedrooms</label>
                  <div className="field-wrap">
                    <select value={bedrooms} onChange={e => setBedrooms(e.target.value)}>
                      <option value="">Any</option>
                      {bedroomsOpts.map(b => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>
                </div>
              </>
            ) : (
              <div className="search-field sell-field">
                <label>Property Address</label>
                <div className="field-wrap">
                  <MapPin size={16} className="field-icon" />
                  <input
                    type="text"
                    placeholder="Enter your property address..."
                    value={address}
                    onChange={e => setAddress(e.target.value)}
                  />
                </div>
              </div>
            )}

            <button type="submit" className="search-btn btn-primary">
              <Search size={18} />
              {activeTab === 'Sell' ? 'Get Free Valuation' : 'Search'}
            </button>
          </form>
        </div>

        {/* Scroll hint */}
        <div className="hero-scroll-hint">
          <div className="scroll-line" />
          <span>Scroll to explore</span>
          <div className="scroll-line" />
        </div>
      </div>
    </section>
  );
}
