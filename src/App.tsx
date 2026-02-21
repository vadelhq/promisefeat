import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './index.css';

import Navigation from './components/Navigation';
import Hero from './sections/Hero';
import NewArrivals from './sections/NewArrivals';
import Gallery from './sections/Gallery';
import Footwear from './sections/Footwear';
import ProductShowcase from './sections/ProductShowcase';
import Editorial from './sections/Editorial';
import Newsletter from './sections/Newsletter';
import Footer from './sections/Footer';

gsap.registerPlugin(ScrollTrigger);

function App() {
  // Global scroll snap for pinned sections
  useEffect(() => {
    // Wait for all ScrollTriggers to be created
    const timer = setTimeout(() => {
      const pinned = ScrollTrigger.getAll()
        .filter(st => st.vars.pin)
        .sort((a, b) => a.start - b.start);
      
      const maxScroll = ScrollTrigger.maxScroll(window);
      
      if (!maxScroll || pinned.length === 0) return;

      // Build ranges and snap targets from pinned sections
      const pinnedRanges = pinned.map(st => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      // Create global snap
      ScrollTrigger.create({
        snap: {
          snapTo: (value: number) => {
            // Check if within any pinned range (with buffer)
            const inPinned = pinnedRanges.some(
              r => value >= r.start - 0.02 && value <= r.end + 0.02
            );
            
            if (!inPinned) return value; // Flowing section: free scroll

            // Find nearest pinned center
            const target = pinnedRanges.reduce((closest, r) =>
              Math.abs(r.center - value) < Math.abs(closest - value) ? r.center : closest,
              pinnedRanges[0]?.center ?? 0
            );
            
            return target;
          },
          duration: { min: 0.15, max: 0.35 },
          delay: 0,
          ease: 'power2.out',
        }
      });
    }, 100);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="relative bg-pf-bg">
      {/* Grain Overlay */}
      <div className="grain-overlay" />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Main Content */}
      <main className="relative">
        {/* Section 1: Hero */}
        <Hero />
        
        {/* Section 2: New Arrivals */}
        <NewArrivals />
        
        {/* Section 3: The Collection (Gallery) */}
        <Gallery 
          title="THE COLLECTION"
          ctaText="Explore the Drop"
          images={{
            left: '/gallery_a_left.jpg',
            center: '/gallery_a_center.jpg',
            right: '/gallery_a_right.jpg'
          }}
          zIndex={30}
        />
        
        {/* Section 4: Footwear (Category Spotlight) */}
        <Footwear />
        
        {/* Section 5: Featured Product - Runner */}
        <ProductShowcase 
          name="Promisefeat Runner — Midnight"
          price="$149"
          description="Lightweight mesh upper with responsive foam. Built for all-day movement."
          specs={[
            'Breathable engineered mesh',
            'Cushioned midsole',
            'Durable rubber outsole'
          ]}
          image="/product_runner.jpg"
          layout="left"
          zIndex={50}
        />
        
        {/* Section 6: Editorial - Cut From Different Cloth */}
        <Editorial 
          headline="CUT FROM A DIFFERENT CLOTH"
          linkText="Read the story"
          images={{
            left: '/editorial_a_left.jpg',
            right: '/editorial_a_right.jpg'
          }}
          zIndex={60}
        />
        
        {/* Section 7: Street Essentials (Gallery) */}
        <Gallery 
          title="STREET ESSENTIALS"
          ctaText="Shop Tees & Hoods"
          images={{
            left: '/gallery_b_left.jpg',
            center: '/gallery_b_center.jpg',
            right: '/gallery_b_right.jpg'
          }}
          zIndex={70}
        />
        
        {/* Section 8: Featured Product - Hood */}
        <ProductShowcase 
          name="Promisefeat Hood — Obsidian"
          price="$98"
          description="Heavyweight cotton fleece with a clean drape. Minimal branding. Maximum comfort."
          specs={[
            'Relaxed fit',
            'Garment-washed',
            'Embroidered logo'
          ]}
          image="/product_hood.jpg"
          layout="right"
          zIndex={80}
        />
        
        {/* Section 9: Editorial - Made to Be Seen */}
        <Editorial 
          headline="MADE TO BE SEEN"
          linkText="See the editorial"
          images={{
            left: '/editorial_b_left.jpg',
            right: '/editorial_b_right.jpg'
          }}
          zIndex={90}
        />
        
        {/* Section 10: The Full Drop (Gallery) */}
        <Gallery 
          title="THE FULL DROP"
          ctaText="Shop All"
          images={{
            left: '/gallery_c_left.jpg',
            center: '/gallery_c_center.jpg',
            right: '/gallery_c_right.jpg'
          }}
          zIndex={100}
        />
        
        {/* Section 11: Newsletter */}
        <Newsletter />
        
        {/* Section 12: Footer */}
        <Footer />
      </main>
    </div>
  );
}

export default App;
