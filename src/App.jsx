import { useSmoothScroll } from './hooks/useSmoothScroll';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ScrollSequence from './components/ScrollSequence';
import BentoGrid from './components/BentoGrid';
import ParallaxShowcase from './components/ParallaxShowcase';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

export default function App() {
  // Initialize Lenis smooth scrolling
  useSmoothScroll();

  return (
    <div className="relative bg-[#222831] min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <ScrollSequence />
        <BentoGrid />
        <ParallaxShowcase />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
