import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface GalleryProps {
  title: string;
  ctaText: string;
  images: {
    left: string;
    center: string;
    right: string;
  };
  zIndex?: number;
}

export default function Gallery({ title, ctaText, images, zIndex = 30 }: GalleryProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const leftImageRef = useRef<HTMLDivElement>(null);
  const centerImageRef = useRef<HTMLDivElement>(null);
  const rightImageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const leftImage = leftImageRef.current;
    const centerImage = centerImageRef.current;
    const rightImage = rightImageRef.current;
    const content = contentRef.current;

    if (!section || !leftImage || !centerImage || !rightImage || !content) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=140%',
          pin: true,
          scrub: 0.7,
        }
      });

      // ENTRANCE (0% - 30%)
      scrollTl.fromTo(leftImage,
        { x: '-40vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(rightImage,
        { x: '40vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(centerImage,
        { scale: 0.92, y: '12vh', opacity: 0 },
        { scale: 1, y: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(content,
        { y: '18vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.1
      );

      // SETTLE (30% - 70%) - hold position

      // EXIT (70% - 100%)
      scrollTl.fromTo(leftImage,
        { x: 0, opacity: 1 },
        { x: '-10vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(rightImage,
        { x: 0, opacity: 1 },
        { x: '10vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(centerImage,
        { scale: 1, opacity: 1 },
        { scale: 1.05, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(content,
        { y: 0, opacity: 1 },
        { y: '-10vh', opacity: 0, ease: 'power2.in' },
        0.7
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
      {/* Left Image */}
      <div 
        ref={leftImageRef}
        className="absolute left-0 top-0 w-[33vw] h-full"
      >
        <img 
          src={images.left} 
          alt="Collection look"
          className="w-full h-full object-cover img-editorial"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-pf-bg/50" />
      </div>

      {/* Center Image */}
      <div 
        ref={centerImageRef}
        className="absolute left-[33vw] top-0 w-[34vw] h-full"
      >
        <img 
          src={images.center} 
          alt="Collection look"
          className="w-full h-full object-cover img-editorial"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-pf-bg/30 to-pf-bg/30" />
      </div>

      {/* Right Image */}
      <div 
        ref={rightImageRef}
        className="absolute right-0 top-0 w-[33vw] h-full"
      >
        <img 
          src={images.right} 
          alt="Collection look"
          className="w-full h-full object-cover img-editorial"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-pf-bg/50" />
      </div>

      {/* Content Overlay */}
      <div 
        ref={contentRef}
        className="absolute inset-0 flex flex-col items-center justify-center z-10"
      >
        <h2 
          className="font-display text-display-lg text-pf-text uppercase text-center"
          style={{ textShadow: '0 4px 30px rgba(0,0,0,0.8)' }}
        >
          {title}
        </h2>
        
        <button className="btn-primary mt-8">
          {ctaText}
        </button>
      </div>
    </section>
  );
}
