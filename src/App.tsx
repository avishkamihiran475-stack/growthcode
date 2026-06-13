import { useScrollReveal } from '@/hooks/useScrollReveal';
import Navigation from '@/sections/Navigation';
import Hero from '@/sections/Hero';
import About from '@/sections/About';
import Services from '@/sections/Services';
import WhyChooseUs from '@/sections/WhyChooseUs';
import Process from '@/sections/Process';
import Results from '@/sections/Results';
import Testimonials from '@/sections/Testimonials';
import Pricing from '@/sections/Pricing';
import FAQ from '@/sections/FAQ';
import Footer from '@/sections/Footer';

function App() {
  useScrollReveal(0.15);

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Process />
        <Results />
        <Testimonials />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

export default App;
