import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { COMPANY_INFO } from '../data/equipmentCatalog';

gsap.registerPlugin(ScrollTrigger);

export default function AboutIndustries() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.industry-chip-anim', {
        y: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="industries" ref={sectionRef} className="section-teal cad-grid-teal" style={{ borderTop: '1px solid var(--teal-border)' }}>
      <div className="container">
        <div className="section-header" style={{ marginBottom: 36 }}>
          <div className="section-eyebrow eyebrow-stone">
            <span className="eyebrow-rule" aria-hidden="true" />
            <span>06 / INDUSTRIES WE SERVE</span>
          </div>
          <h2 className="section-title">Trusted Across Every Hospitality Scale</h2>
          <p className="section-desc-teal">
            Our stainless steel commercial equipment and custom exhaust systems power high-demand
            kitchens across India.
          </p>
        </div>

        <div className="industries-chips industries-chips-4">
          {COMPANY_INFO.industries.map((industry) => (
            <div key={industry} className="industry-chip industry-chip-anim">
              <span className="industry-dot" aria-hidden="true" />
              <span>{industry}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
