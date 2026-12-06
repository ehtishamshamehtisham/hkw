import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Minus, Plus } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const FAQS = [
  {
    q: 'Do you provide AutoCAD kitchen layout planning before manufacturing?',
    a: 'Yes. Every turnkey project begins with an AutoCAD space plan tailored to your kitchen dimensions, optimizing workflow between cooking, washing, prep, and cold-storage zones.',
  },
  {
    q: 'What fuel and power options are available for your cooking equipment?',
    a: 'We manufacture equipment engineered for LPG, Central Steam, Electrical (single-phase & 3-phase), and Charcoal operation—including dual-fuel combinations where required.',
  },
  {
    q: 'What grade of stainless steel is used in fabrication?',
    a: 'Our commercial ranges, work tables, sinks, trolleys, and display counters are fabricated using heavy-gauge food-grade stainless steel built for continuous hospitality use and easy sanitation.',
  },
  {
    q: 'Do you handle exhaust hood systems and on-site installation?',
    a: 'Yes. Along with manufacturing, our Balanagar, Hyderabad team handles commercial kitchen exhaust hood fabrication, refrigeration setup, and on-site commissioning.',
  },
  {
    q: 'Can equipment dimensions be customized for compact or irregular spaces?',
    a: 'Yes. All tables, sink units, counters, and burner lines can be custom-sized to match your exact site measurements and serving capacity.',
  },
  {
    q: 'How do I request a quotation for multiple equipment models?',
    a: 'Click "Add to Quote" on any equipment card to build your Quote List, or submit your project brief in the Consultation section below to reach us directly via WhatsApp or Email.',
  },
];

export default function FaqSection() {
  const sectionRef = useRef(null);
  const [openIndex, setOpenIndex] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.faq-item-anim', {
        y: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power2.out',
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
    <section id="faq" ref={sectionRef} className="section-porcelain faq-section">
      <div className="container">
        <div className="faq-layout">
          <div className="faq-header-center">
            <div className="section-eyebrow eyebrow-terracotta">
              <span className="eyebrow-rule" aria-hidden="true" />
              <span>FREQUENTLY ASKED QUESTIONS</span>
            </div>
            <h2 className="section-title" style={{ color: 'var(--teal)' }}>
              Engineering &amp; Ordering Clarity
            </h2>
            <p className="section-desc-porcelain" style={{ maxWidth: 540 }}>
              Key answers on AutoCAD kitchen planning, multi-fuel fabrication, customization, and
              turnkey installation from our Hyderabad facility.
            </p>
          </div>

          <div className="faq-list" role="region" aria-label="Frequently Asked Questions">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className={`faq-item faq-item-anim ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  >
                    <span className="faq-question">{item.q}</span>
                    <span className="faq-icon" aria-hidden="true">
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </span>
                  </button>
                  {isOpen && <p className="faq-answer">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
