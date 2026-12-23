import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { HowItWorksVendor } from './components/HowItWorksVendor';
import { TrustSection } from './components/TrustSection';
import { Pricing } from './components/Pricing';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';

export default function App() {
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
