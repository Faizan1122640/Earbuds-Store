import { OrderProvider } from './context/OrderContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeatureMatrix } from './components/FeatureMatrix';
import { SpecsGrid } from './components/SpecsGrid';
import { TrustAndSocialProof } from './components/TrustAndSocialProof';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { CodCheckoutModal } from './components/CodCheckoutModal';
import { OrderConfirmationModal } from './components/OrderConfirmationModal';
import { LiveSalesTicker } from './components/LiveSalesTicker';

export function App() {
  return (
    <OrderProvider>
      <div className="min-h-screen bg-[#090d16] text-slate-100 selection:bg-cyan-500 selection:text-slate-950">
        <Navbar />
        <main>
          <HeroSection />
          <FeatureMatrix />
          <SpecsGrid />
          <TrustAndSocialProof />
          <FaqSection />
        </main>
        <Footer />

        <CodCheckoutModal />
        <OrderConfirmationModal />
        <LiveSalesTicker />
      </div>
    </OrderProvider>
  );
}

export default App;
