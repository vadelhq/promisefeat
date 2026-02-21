import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Instagram, Youtube } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Newsletter() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const links = linksRef.current;

    if (!section || !content || !links) return;

    const ctx = gsap.context(() => {
      // Flowing section - elements animate when entering viewport
      gsap.fromTo(content,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo(links.children,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: links,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      );

    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <section 
      ref={sectionRef} 
      className="relative bg-pf-bg py-24 z-[110]"
    >
      {/* Background Image Strip */}
      <div className="absolute top-0 left-0 w-full h-[45vh] opacity-35">
        <img 
          src="/newsletter_bg.jpg" 
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-pf-bg" />
      </div>

      {/* Content */}
      <div ref={contentRef} className="relative z-10 max-w-2xl mx-auto px-6 text-center">
        <h2 className="font-display text-display-md text-pf-text uppercase">
          Get early access.
        </h2>
        
        <p className="mt-4 text-pf-text-secondary">
          Join the list for drops, lookbooks, and limited releases.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <input 
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            className="input-dark flex-1 max-w-sm"
            required
          />
          <button 
            type="submit"
            className={`btn-primary ${subscribed ? 'bg-pf-violet' : ''}`}
          >
            {subscribed ? 'Subscribed!' : 'Subscribe'}
          </button>
        </form>
      </div>

      {/* Quick Links */}
      <div 
        ref={linksRef}
        className="relative z-10 mt-16 flex flex-wrap justify-center gap-8 px-6"
      >
        <a href="#shop" className="nav-link text-sm text-pf-text-secondary hover:text-pf-text transition-colors">
          Shop
        </a>
        <a href="#shipping" className="nav-link text-sm text-pf-text-secondary hover:text-pf-text transition-colors">
          Shipping
        </a>
        <a href="#returns" className="nav-link text-sm text-pf-text-secondary hover:text-pf-text transition-colors">
          Returns
        </a>
        <a href="#contact" className="nav-link text-sm text-pf-text-secondary hover:text-pf-text transition-colors">
          Contact
        </a>
      </div>

      {/* Social Links */}
      <div className="relative z-10 mt-10 flex justify-center gap-6">
        <a 
          href="#instagram" 
          className="text-pf-text-secondary hover:text-pf-text transition-colors"
          aria-label="Instagram"
        >
          <Instagram size={22} />
        </a>
        <a 
          href="#tiktok" 
          className="text-pf-text-secondary hover:text-pf-text transition-colors"
          aria-label="TikTok"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
          </svg>
        </a>
        <a 
          href="#youtube" 
          className="text-pf-text-secondary hover:text-pf-text transition-colors"
          aria-label="YouTube"
        >
          <Youtube size={22} />
        </a>
      </div>
    </section>
  );
}
