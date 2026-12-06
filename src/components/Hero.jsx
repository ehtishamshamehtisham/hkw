import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { EQUIPMENT_LIST } from '../data/equipmentCatalog';

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ onExploreCatalog, onOpenQuote }) {
  const heroRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.hero-anim', {
        y: 30,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
      });

      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 10,
          scale: 1.06,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" ref={heroRef} className="hero-section hero-cinematic">
      <img
        ref={bgRef}
        src="/images/hero-kitchen.jpg"
        alt="Hind Commercial Kitchen Stainless Steel Engineering"
        className="hero-bg-photo"
      />
      <div className="hero-scrim" aria-hidden="true" />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="hero-grid">
          <div>
            <div className="hero-eyebrow hero-anim">
              <span className="eyebrow-rule" aria-hidden="true" />
              <span>HYDERABAD • BALANAGAR • EST. HOSPITALITY SERVICES</span>
            </div>

            <h1 className="hero-title hero-anim">
              Precision <span className="accent-word">Stainless Steel</span> Commercial Kitchens
            </h1>

            <p className="hero-subtitle hero-anim">
              We Plan, AutoCAD Design, Manufacture, and Install heavy-duty LPG, Steam, and Electrical
              kitchen systems engineered for higher productivity and optimum usage of space.
            </p>

            <div className="hero-cta-row hero-anim">
              <button type="button" className="btn-primary" onClick={onExploreCatalog}>
                <span>Explore {EQUIPMENT_LIST.length} Equipments</span>
                <ArrowRight size={16} className="btn-arrow" />
              </button>
              <button type="button" className="btn-secondary" onClick={onOpenQuote}>
                <span>Request AutoCAD Quote</span>
              </button>
            </div>

            <div className="hero-metrics hero-anim">
              <div>
                <div className="metric-value">
                  82<span>+</span>
                </div>
                <div className="metric-label">Standard &amp; Custom Models</div>
              </div>
              <div>
                <div className="metric-value">
                  8<span>×</span>
                </div>
                <div className="metric-label">Specialized Divisions</div>
              </div>
              <div>
                <div className="metric-value">
                  360<span>°</span>
                </div>
                <div className="metric-label">AutoCAD to Installation</div>
              </div>
            </div>
          </div>

          <div aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
