import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function NewArrivals() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftPortraitRef = useRef<HTMLDivElement>(null);
  const rightPortraitRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const microcopyRef = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const leftPortrait = leftPortraitRef.current;
    const rightPortrait = rightPortraitRef.current;
    const headline = headlineRef.current;
    const subheadline = subheadlineRef.current;
    const microcopy = microcopyRef.current;

    if (!section || !leftPortrait || !rightPortrait || !headline || !subheadline || !microcopy) return;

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
      scrollTl.fromTo(leftPortrait,
        { x: '-50vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(rightPortrait,
        { x: '50vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(headline,
        { y: '10vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.05
      );

      scrollTl.fromTo(subheadline,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.1
      );

      scrollTl.fromTo(microcopy,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.15
      );

      // SETTLE (30% - 70%) - hold position

      // EXIT (70% - 100%)
      scrollTl.fromTo(leftPortrait,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(rightPortrait,
        { x: 0, opacity: 1 },
        { x: '18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(headline,
        { y: 0, opacity: 1 },
        { y: '-12vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo([subheadline, microcopy],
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
      className="section-pinned bg-pf-bg z-20"
    >
      {/* Left Portrait */}
      <div 
        ref={leftPortraitRef}
        className="absolute left-0 top-0 w-[35vw] h-full"
      >
        <img 
          src="/newarrivals_left.jpg" 
          alt="New arrivals"
          className="w-full h-full object-cover img-editorial"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-pf-bg/40" />
      </div>

      {/* Right Portrait */}
      <div 
        ref={rightPortraitRef}
        className="absolute right-0 top-0 w-[35vw] h-full"
      >
        <img 
          src="/newarrivals_right.jpg" 
          alt="New arrivals"
          className="w-full h-full object-cover img-editorial"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-pf-bg/40" />
      </div>

      {/* Center Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
        <h2 
          ref={headlineRef}
          className="font-display text-display-xl text-pf-text uppercase text-center"
          style={{ textShadow: '0 4px 30px rgba(0,0,0,0.7)' }}
        >
          NEW ARRIVALS
        </h2>
        
        <p 
          ref={subheadlineRef}
          className="mt-6 text-xl text-pf-text/90 text-center max-w-lg"
          style={{ textShadow: '0 2px 20px rgba(0,0,0,0.7)' }}
        >
          Drop 07 — Built for the city. Cut for the moment.
        </p>
      </div>

      {/* Bottom Microcopy */}
      <p 
        ref={microcopyRef}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-sm text-pf-text-secondary text-center"
      >
        Free shipping over $120. Easy returns within 14 days.
      </p>
    </section>
  );
}
