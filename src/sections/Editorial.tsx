import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface EditorialProps {
  headline: string;
  linkText: string;
  images: {
    left: string;
    right: string;
  };
  zIndex?: number;
}

export default function Editorial({ headline, linkText, images, zIndex = 60 }: EditorialProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const leftImageRef = useRef<HTMLDivElement>(null);
  const rightImageRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const leftImage = leftImageRef.current;
    const rightImage = rightImageRef.current;
    const headlineEl = headlineRef.current;
    const link = linkRef.current;

    if (!section || !leftImage || !rightImage || !headlineEl || !link) return;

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

      scrollTl.fromTo(headlineEl,
        { y: '10vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.08
      );

      scrollTl.fromTo(link,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.12
      );

      // SETTLE (30% - 70%) - hold position

      // EXIT (70% - 100%)
      scrollTl.fromTo(leftImage,
        { x: 0, opacity: 1 },
        { x: '-14vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(rightImage,
        { x: 0, opacity: 1 },
        { x: '14vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(headlineEl,
        { y: 0, opacity: 1 },
        { y: '-8vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(link,
        { y: 0, opacity: 1 },
        { y: '-6vh', opacity: 0, ease: 'power2.in' },
        0.75
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="section-pinned bg-pf-bg"
      style={{ zIndex }}
    >
      {/* Left Portrait */}
      <div 
        ref={leftImageRef}
        className="absolute left-0 top-0 w-1/2 h-full"
      >
        <img 
          src={images.left} 
          alt="Editorial"
          className="w-full h-full object-cover img-editorial"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-pf-bg/40" />
      </div>

      {/* Right Landscape */}
      <div 
        ref={rightImageRef}
        className="absolute right-0 top-0 w-1/2 h-full"
      >
        <img 
          src={images.right} 
          alt="Editorial"
          className="w-full h-full object-cover img-editorial"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-pf-bg/40" />
      </div>

      {/* Center Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
        <h2 
          ref={headlineRef}
          className="font-display text-display-lg text-pf-text uppercase text-center"
          style={{ textShadow: '0 4px 30px rgba(0,0,0,0.8)' }}
        >
          {headline}
        </h2>
        
        <a 
          ref={linkRef}
          href="#story" 
          className="btn-secondary mt-8 text-pf-text"
        >
          {linkText}
        </a>
      </div>
    </section>
  );
}
