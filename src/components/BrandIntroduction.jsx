import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { COMPANY_INFO } from '../data/equipmentCatalog';

gsap.registerPlugin(ScrollTrigger);

export default function BrandIntroduction() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.brand-intro-anim', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="brand-intro" ref={sectionRef} className="section-porcelain">
      <div className="container">
        <div className="brand-intro-grid">
          <div className="brand-intro-anim">
            <div className="section-eyebrow eyebrow-terracotta">
              <span className="eyebrow-rule" aria-hidden="true" />
              <span>03 / BRAND INTRODUCTION</span>
            </div>
            <h2 className="section-title" style={{ color: 'var(--teal)' }}>
              Engineering Hyderabad’s Premier Commercial Kitchens
            </h2>
          </div>

          <div className="brand-intro-anim">
            <p className="brand-lead-copy">{COMPANY_INFO.aboutText}</p>
            <div className="brand-pillars-row">
              <div className="brand-pillar-item">
                <div className="brand-pillar-val">SS-304</div>
                <div className="brand-pillar-label">Food-Grade Stainless Steel</div>
              </div>
              <div className="brand-pillar-item">
                <div className="brand-pillar-val">AutoCAD</div>
                <div className="brand-pillar-label">Space-Optimized Planning</div>
              </div>
              <div className="brand-pillar-item">
                <div className="brand-pillar-val">Balanagar</div>
                <div className="brand-pillar-label">Hyderabad Manufacturing</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

