import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(footer,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: footer,
            start: 'top 95%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, footer);

    return () => ctx.revert();
  }, []);

  return (
    <footer 
      ref={footerRef}
      className="relative bg-pf-bg py-8 z-[120]"
    >
      <div className="hairline absolute top-0 left-0 w-full" />
      
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-sm text-pf-text-secondary">
          © 2026 Promisefeat. All rights reserved.
        </p>
        
        <div className="flex gap-6">
          <a 
            href="#privacy" 
            className="text-sm text-pf-text-secondary hover:text-pf-text transition-colors"
          >
            Privacy Policy
          </a>
          <a 
            href="#terms" 
            className="text-sm text-pf-text-secondary hover:text-pf-text transition-colors"
          >
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}
