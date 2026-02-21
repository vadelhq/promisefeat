import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const leftPanel = leftPanelRef.current;
    const rightPanel = rightPanelRef.current;
    const headline = headlineRef.current;
    const subheadline = subheadlineRef.current;
    const cta = ctaRef.current;

    if (!section || !leftPanel || !rightPanel || !headline || !subheadline || !cta) return;

    const ctx = gsap.context(() => {
      // Initial state - visible for load animation
      gsap.set([leftPanel, rightPanel], { opacity: 1, x: 0 });
      gsap.set(headline, { opacity: 1, y: 0 });
      gsap.set([subheadline, cta], { opacity: 1, y: 0 });

      // Load animation (auto-play on mount)
      const loadTl = gsap.timeline({ delay: 0.2 });
      
      loadTl.fromTo(leftPanel, 
        { x: '-18vw', opacity: 0 },
        { x: 0, opacity: 1, duration: 1.1, ease: 'power3.out' }
      );
      
      loadTl.fromTo(rightPanel,
        { x: '18vw', opacity: 0 },
        { x: 0, opacity: 1, duration: 1.1, ease: 'power3.out' },
        '<'
      );
      
      loadTl.fromTo(headline,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
        '-=0.6'
      );
      
      loadTl.fromTo([subheadline, cta],
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.06, ease: 'power3.out' },
        '-=0.4'
      );

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset all elements to visible when scrolling back to top
            gsap.set(leftPanel, { x: 0, opacity: 1, scale: 1 });
            gsap.set(rightPanel, { x: 0, opacity: 1, scale: 1 });
            gsap.set(headline, { y: 0, opacity: 1 });
            gsap.set([subheadline, cta], { y: 0, opacity: 1 });
          }
        }
      });

      // EXIT phase (70% - 100%)
      scrollTl.fromTo(headline,
        { y: 0, opacity: 1 },
        { y: '-18vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo([subheadline, cta],
        { y: 0, opacity: 1 },
        { y: '-10vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(leftPanel,
        { x: 0, opacity: 1, scale: 1 },
        { x: '-28vw', opacity: 0, scale: 1.06, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(rightPanel,
        { x: 0, opacity: 1, scale: 1 },
        { x: '28vw', opacity: 0, scale: 1.06, ease: 'power2.in' },
        0.7
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="section-pinned bg-pf-bg z-10"
    >
      {/* Left Image Panel */}
      <div 
        ref={leftPanelRef}
        className="absolute left-0 top-0 w-1/2 h-full"
      >
        <img 
          src="/hero_left.jpg" 
          alt="Streetwear fashion"
          className="w-full h-full object-cover img-editorial"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-pf-bg/30" />
      </div>

      {/* Right Image Panel */}
      <div 
        ref={rightPanelRef}
        className="absolute right-0 top-0 w-1/2 h-full"
      >
        <img 
          src="/hero_right.jpg" 
          alt="Streetwear fashion"
          className="w-full h-full object-cover img-editorial"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-pf-bg/30" />
      </div>

      {/* Center Hairline Divider */}
      <div className="absolute left-1/2 top-0 h-full hairline-v transform -translate-x-1/2" />

      {/* Center Lockup */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
        <h1 
          ref={headlineRef}
          className="font-display text-display-xl text-pf-text uppercase text-center"
          style={{ textShadow: '0 4px 30px rgba(0,0,0,0.5)' }}
        >
          STYLE THAT SPEAKS
        </h1>
        
        <p 
          ref={subheadlineRef}
          className="mt-6 text-lg text-pf-text/90 text-center max-w-md"
          style={{ textShadow: '0 2px 20px rgba(0,0,0,0.5)' }}
        >
          Premium essentials for those who move different.
        </p>

        <div ref={ctaRef} className="mt-10 flex flex-col items-center gap-4">
          <button className="btn-primary">
            Shop the Collection
          </button>
          <a href="#lookbook" className="btn-secondary">
            View Lookbook
          </a>
        </div>
      </div>
    </section>
  );
}
