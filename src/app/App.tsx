import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { HowItWorksVendor } from './components/HowItWorksVendor';
import { TrustSection } from './components/TrustSection';
import { Pricing } from './components/Pricing';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { BecomeAgentPage } from './components/BecomeAgentPage';

export default function App() {
  if (window.location.pathname.replace(/\/$/, '') === '/become-an-agent') {
    return <BecomeAgentPage />;
  }

  return (
    <div className="min-h-screen bg-[#F7FAF6] text-[#17251A]">
      <Navigation />
      <HeroSection />
      <div id="how-it-works"><HowItWorksVendor /></div>
      <TrustSection />
      <Pricing />
      <FAQ />
      <Footer />
    </div>
  );
}
