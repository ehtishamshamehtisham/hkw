import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { COMPANY_INFO } from '../data/equipmentCatalog';

gsap.registerPlugin(ScrollTrigger);

export default function Capabilities() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.cap-card-anim', {
        y: 34,
        opacity: 0,
        duration: 0.7,
        stagger: 0.14,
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
    <section id="turnkey" ref={sectionRef} className="section-teal cad-grid-teal">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow eyebrow-stone">
            <span className="eyebrow-rule" aria-hidden="true" />
            <span>05 / TURNKEY ENGINEERING</span>
          </div>
          <h2 className="section-title">
            Built for High-Output Commercial Kitchens
          </h2>
          <p className="section-desc-teal">
            From AutoCAD floor planning to heavy-gauge stainless steel fabrication and on-site exhaust &amp;
            refrigeration commissioning.
          </p>
        </div>

        <div className="capabilities-grid">
          {COMPANY_INFO.capabilities.map((cap) => (
            <article key={cap.id} className="capability-card capability-card-dark cap-card-anim">
              <div className="capability-code">{cap.code}</div>
              <h3 className="capability-title" style={{ color: 'var(--porcelain)' }}>{cap.title}</h3>
              <p className="capability-desc" style={{ color: 'var(--stone)', opacity: 1 }}>{cap.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
