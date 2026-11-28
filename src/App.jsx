import './index.css';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import StatsBar from './components/StatsBar/StatsBar';
import Properties from './components/Properties/Properties';
import WhyUs from './components/WhyUs/WhyUs';
import HowItWorks from './components/HowItWorks/HowItWorks';
import PropertyTypes from './components/PropertyTypes/PropertyTypes';
import Agents from './components/Agents/Agents';
import Testimonials from './components/Testimonials/Testimonials';
import CTABanner from './components/CTABanner/CTABanner';
import Newsletter from './components/Newsletter/Newsletter';
import Footer from './components/Footer/Footer';
import Toast from './components/Toast/Toast';
import { useToast } from './hooks/useToast';

export default function App() {
  const { toast, showToast, hideToast } = useToast();

  const handleNavigation = (section) => {
    const sectionMap = {
      buy: 'properties',
      rent: 'properties',
      sell: 'hero',
      agents: 'agents-section',
      blog: 'newsletter-section',
    };
    const target = sectionMap[section];
    if (target) {
      const el = document.getElementById(target) ||
        document.querySelector(`.${target}`);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Navbar onNavigate={handleNavigation} />

      <main>
        <Hero onSearch={() => {}} showToast={showToast} />
        <StatsBar />
        <div id="properties">
          <Properties showToast={showToast} />
        </div>
        <WhyUs />
        <HowItWorks />
        <PropertyTypes showToast={showToast} />
        <div id="agents-section">
          <Agents showToast={showToast} />
        </div>
        <Testimonials />
        <CTABanner showToast={showToast} />
        <div id="newsletter-section">
          <Newsletter showToast={showToast} />
        </div>
      </main>

      <Footer />

      {/* Global Toast */}
      <Toast toast={toast} onClose={hideToast} />
    </>
  );
}
