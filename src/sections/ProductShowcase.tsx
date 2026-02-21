import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ProductShowcaseProps {
  name: string;
  price: string;
  description: string;
  specs: string[];
  image: string;
  layout?: 'left' | 'right';
  zIndex?: number;
}

export default function ProductShowcase({ 
  name, 
  price, 
  description, 
  specs, 
  image, 
  layout = 'left',
  zIndex = 50 
}: ProductShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const [addedToCart, setAddedToCart] = useState(false);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const imageEl = imageRef.current;
    const panel = panelRef.current;
    const nameEl = nameRef.current;
    const details = detailsRef.current;
    const cta = ctaRef.current;

    if (!section || !imageEl || !panel || !nameEl || !details || !cta) return;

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
      const imageStartX = layout === 'left' ? '-70vw' : '70vw';
      const panelStartX = layout === 'left' ? '40vw' : '-40vw';
      const imageExitX = layout === 'left' ? '-18vw' : '18vw';
      const panelExitX = layout === 'left' ? '10vw' : '-10vw';

      scrollTl.fromTo(imageEl,
        { x: imageStartX, opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(panel,
        { x: panelStartX, opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(nameEl,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.1
      );

      scrollTl.fromTo(details,
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.12
      );

      scrollTl.fromTo(cta,
        { scale: 0.92, opacity: 0 },
        { scale: 1, opacity: 1, ease: 'none' },
        0.15
      );

      // SETTLE (30% - 70%) - hold position

      // EXIT (70% - 100%)
      scrollTl.fromTo(imageEl,
        { x: 0, opacity: 1 },
        { x: imageExitX, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(panel,
        { x: 0, opacity: 1 },
        { x: panelExitX, opacity: 0, ease: 'power2.in' },
        0.7
      );

    }, section);

    return () => ctx.revert();
  }, [layout]);

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const isLeft = layout === 'left';

  return (
    <section 
      ref={sectionRef} 
      className="section-pinned bg-pf-bg"
      style={{ zIndex }}
    >
      {/* Product Image */}
      <div 
        ref={imageRef}
        className={`absolute top-0 ${isLeft ? 'left-0' : 'right-0'} w-[62vw] h-full`}
      >
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover img-editorial"
        />
        <div className={`absolute inset-0 bg-gradient-to-${isLeft ? 'r' : 'l'} from-transparent to-pf-bg/60`} />
      </div>

      {/* Info Panel */}
      <div 
        ref={panelRef}
        className={`absolute top-0 ${isLeft ? 'right-0' : 'left-0'} w-[38vw] h-full bg-pf-bg flex flex-col justify-center px-12`}
      >
        <h3 
          ref={nameRef}
          className="font-display text-display-md text-pf-text uppercase"
        >
          {name}
        </h3>
        
        <div ref={detailsRef}>
          <p className="mt-4 text-2xl font-semibold text-pf-lime">
            {price}
          </p>
          
          <p className="mt-6 text-pf-text-secondary leading-relaxed">
            {description}
          </p>
          
          <ul className="mt-8 space-y-3">
            {specs.map((spec, index) => (
              <li key={index} className="flex items-center gap-3 text-sm text-pf-text/80">
                <span className="w-1.5 h-1.5 bg-pf-lime rounded-full" />
                {spec}
              </li>
            ))}
          </ul>
        </div>

        <button 
          ref={ctaRef}
          onClick={handleAddToCart}
          className={`btn-primary mt-10 w-fit ${addedToCart ? 'bg-pf-violet' : ''}`}
        >
          {addedToCart ? 'Added!' : 'Add to Cart'}
        </button>
      </div>
    </section>
  );
}
