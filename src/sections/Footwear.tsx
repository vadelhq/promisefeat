import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Footwear() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftImageRef = useRef<HTMLDivElement>(null);
  const rightImageRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLHeadingElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const leftImage = leftImageRef.current;
    const rightImage = rightImageRef.current;
    const label = labelRef.current;
    const cta = ctaRef.current;

    if (!section || !leftImage || !rightImage || !label || !cta) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });

      // ENTRANCE (0% - 30%)
      scrollTl.fromTo(leftImage,
        { x: '-55vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(rightImage,
        { x: '55vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(label,
        { scale: 0.86, y: '10vh', opacity: 0 },
        { scale: 1, y: 0, opacity: 1, ease: 'none' },
        0.08
      );

      scrollTl.fromTo(cta,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.15
      );

      // SETTLE (30% - 70%) - hold position

      // EXIT (70% - 100%)
      scrollTl.fromTo(leftImage,
        { x: 0, opacity: 1 },
        { x: '-20vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(rightImage,
        { x: 0, opacity: 1 },
        { x: '20vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(label,
        { y: 0, opacity: 1 },
        { y: '-10vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(cta,
        { y: 0, opacity: 1 },
        { y: '-8vh', opacity: 0, ease: 'power2.in' },
        0.75
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="section-pinned bg-pf-violet z-40"
    >
      {/* Left Image */}
      <div 
        ref={leftImageRef}
        className="absolute left-0 top-0 w-1/2 h-full"
      >
        <img 
          src="/footwear_left.jpg" 
          alt="Footwear"
          className="w-full h-full object-cover img-editorial"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-pf-violet/40" />
      </div>

      {/* Right Image */}
      <div 
        ref={rightImageRef}
        className="absolute right-0 top-0 w-1/2 h-full"
      >
        <img 
          src="/footwear_right.jpg" 
          alt="Footwear"
          className="w-full h-full object-cover img-editorial"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-pf-violet/40" />
      </div>

      {/* Center Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
        <h2 
          ref={labelRef}
          className="font-display text-display-xl text-white uppercase text-center"
          style={{ textShadow: '0 4px 30px rgba(0,0,0,0.5)' }}
        >
          FOOTWEAR
        </h2>
        
        <button ref={ctaRef} className="btn-primary mt-8">
          Shop Shoes
        </button>
      </div>
    </section>
  );
}
