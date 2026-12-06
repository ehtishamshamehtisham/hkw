import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageSquare, Send } from 'lucide-react';
import { COMPANY_INFO } from '../data/equipmentCatalog';

gsap.registerPlugin(ScrollTrigger);

export default function ConsultationCTA({ onOpenQuote }) {
  const sectionRef = useRef(null);
  const [form, setForm] = useState({ name: '', phone: '', business: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.consult-anim', {
        y: 28,
        opacity: 0,
        duration: 0.75,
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

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    const subject = encodeURIComponent(`AutoCAD Kitchen Consultation — ${form.business || form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nPhone: ${form.phone}\nBusiness/Project: ${form.business}\n\nRequirement:\n${form.message}`
    );
    window.open(`mailto:${COMPANY_INFO.emails[0]}?subject=${subject}&body=${body}`, '_blank');
  };

  return (
    <section id="consultation" ref={sectionRef} className="section-teal cad-grid-teal">
      <div className="container">
        <div className="consultation-grid">
          <div className="consult-anim">
            <div className="section-eyebrow eyebrow-stone">
              <span className="eyebrow-rule" aria-hidden="true" />
              <span>08 / CONSULTATION CTA</span>
            </div>
            <h2 className="section-title">
              Commission Your Custom AutoCAD Kitchen Plan
            </h2>
            <p className="section-desc-teal" style={{ marginBottom: 28, maxWidth: 520 }}>
              Share your kitchen dimensions, fuel preference (LPG, Steam, or Electrical), and
              hospitality category. Our engineering team in Balanagar, Hyderabad will prepare a
              tailored space plan and quotation.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
              <button type="button" className="btn-primary" onClick={onOpenQuote}>
                <span>Review Selected Quote List</span>
              </button>
              <a
                href={`https://wa.me/91${COMPANY_INFO.phones[0]}`}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                <MessageSquare size={16} />
                <span>WhatsApp Engineering</span>
              </a>
            </div>
          </div>

          <div className="contact-card consult-anim">
            <div className="section-eyebrow eyebrow-stone">
              <span className="eyebrow-rule" aria-hidden="true" />
              <span>PROJECT BRIEF</span>
            </div>
            <h3 className="section-title" style={{ fontSize: '1.9rem', color: 'var(--porcelain)', marginBottom: 18 }}>
              Request a Site &amp; CAD Consultation
            </h3>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                required
                className="form-field"
                placeholder="Your Full Name *"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <input
                type="tel"
                required
                className="form-field"
                placeholder="Phone / WhatsApp Number *"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
              <input
                type="text"
                className="form-field"
                placeholder="Hotel / Restaurant / Bakery / Canteen Name"
                value={form.business}
                onChange={(e) => setForm({ ...form, business: e.target.value })}
              />
              <textarea
                rows={3}
                required
                className="form-field"
                placeholder="Tell us about your kitchen dimensions or required equipment..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />

              <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                <Send size={15} />
                <span>Send Consultation Request</span>
              </button>

              {submitted && (
                <p style={{ marginTop: 10, fontSize: '0.84rem', color: 'var(--porcelain)' }}>
                  Opening your email client with the consultation details.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

