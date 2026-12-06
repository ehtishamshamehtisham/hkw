import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SECTORS = [
  { id: 'restaurants', title: 'Restaurants', spec: 'Continental, Indian & Chinese Hot Lines' },
  { id: 'hotels', title: 'Hotels', spec: 'Main Kitchens, Banquet & Room Service' },
  { id: 'cloud-kitchens', title: 'Cloud Kitchens', spec: 'Compact High-Throughput Prep Layouts' },
  { id: 'cafes', title: 'Cafes', spec: 'Display Counters, Tea & Beverage Stations' },
  { id: 'bakeries', title: 'Bakeries', spec: 'Deck Ovens, Rotary Ovens & Mixers' },
  { id: 'catering', title: 'Catering', spec: 'Bain Marie, Trolleys & Bulk Cooking' },
  { id: 'canteens', title: 'Ind. Canteens', spec: 'Steam Boilers, Rice Vessels & Dining' },
  { id: 'food-courts', title: 'Food Courts', spec: 'Modular Fast-Food & Exhaust Counters' },
];

function SectorCardPhoto({ id, title }) {
  const [failed, setFailed] = useState(false);

  if (!failed) {
    return (
      <img
        src={`/images/sector-${id}.jpg`}
        alt={title}
        className="sector-card-img"
        onError={() => setFailed(true)}
      />
    );
  }

  return <div className="sector-card-plate" aria-hidden="true" />;
}

export default function KitchenSectors({ onExploreCatalog }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.sector-card-anim', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.sectors-grid-4x2',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="kitchen-sectors"
      ref={sectionRef}
      className="section-teal"
      style={{ borderTop: '1px solid var(--teal-border)', paddingTop: 72 }}
    >
      <div className="container">
        <div className="section-header" style={{ marginBottom: 40 }}>
          <div className="section-eyebrow eyebrow-stone">
            <span className="eyebrow-rule" aria-hidden="true" />
            <span>KITCHENS WE ENGINEER</span>
          </div>
          <h2 className="section-title">Commercial Kitchens Across Every Format</h2>
          <p className="section-desc-teal">
            Custom AutoCAD layouts and stainless-steel fabrication tailored for every hospitality
            and food-service environment.
          </p>
        </div>

        <div className="sectors-grid-4x2">
          {SECTORS.map((sec, idx) => (
            <button
              key={sec.id}
              type="button"
              className="sector-card sector-card-anim"
              onClick={onExploreCatalog}
            >
              <SectorCardPhoto id={sec.id} title={sec.title} />
              <div className="sector-card-overlay" />
              <div className="sector-card-content">
                <span className="sector-card-num">{String(idx + 1).padStart(2, '0')}</span>
                <h3 className="sector-card-title">{sec.title}</h3>
                <p className="sector-card-spec">{sec.spec}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

