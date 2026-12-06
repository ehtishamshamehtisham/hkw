import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check } from 'lucide-react';
import { CATEGORIES, EQUIPMENT_LIST, SIGNATURE_PRODUCT_IDS } from '../data/equipmentCatalog';

gsap.registerPlugin(ScrollTrigger);

const EXTENSIONS = ['jpg', 'png', 'webp'];

function EditorialPhoto({ id, name, srcOverride }) {
  const [extIndex, setExtIndex] = useState(0);

  if (srcOverride) {
    return <img src={srcOverride} alt={name} className="sig-photo" />;
  }

  if (id && extIndex < EXTENSIONS.length) {
    return (
      <img
        src={`/images/${id}.${EXTENSIONS[extIndex]}`}
        alt={name}
        className="sig-photo"
        onError={() => setExtIndex((prev) => prev + 1)}
      />
    );
  }

  return (
    <div className="sig-photo-placeholder" aria-label={name}>
      <span className="sig-placeholder-code">{id.toUpperCase()}</span>
      <span className="sig-placeholder-name">{name}</span>
    </div>
  );
}

export default function SignatureEquipment({
  quoteIds,
  onToggleQuote,
  onExploreCatalog,
  onOpenProduct,
}) {
  const sectionRef = useRef(null);

  const signatureItems = useMemo(
    () =>
      SIGNATURE_PRODUCT_IDS.map((id) => EQUIPMENT_LIST.find((item) => item.id === id)).filter(
        Boolean
      ),
    []
  );

  const categoryLabels = useMemo(() => {
    const map = {};
    CATEGORIES.forEach((c) => {
      map[c.id] = c.label;
    });
    return map;
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.sig-heading-mask', {
        clipPath: 'inset(0 0 100% 0)',
        y: 28,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.sig-reveal-card', {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.sig-editorial-grid',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.utils.toArray('.sig-photo-frame').forEach((frame) => {
        gsap.from(frame, {
          clipPath: 'inset(8% 0 8% 0)',
          duration: 0.95,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: frame,
            start: 'top 85%',
            once: true,
          },
        });
      });

      gsap.to('.sig-flagship-media .sig-photo', {
        yPercent: -4,
        ease: 'none',
        scrollTrigger: {
          trigger: '.sig-flagship',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const [flagship, ...secondary] = signatureItems;

  return (
    <section id="signature" ref={sectionRef} className="sig-section">
      <div className="sig-container">
        {/* Editorial Header */}
        <header className="sig-header">
          <div className="sig-eyebrow">
            <span className="eyebrow-rule" aria-hidden="true" />
            <span>04 / SIGNATURE EQUIPMENT</span>
          </div>
          <div className="sig-header-split">
            <h2 className="sig-title sig-heading-mask">
              Engineered <em>Flagship</em> Systems
            </h2>
            <p className="sig-intro">
              Six architectural kitchen systems from our Balanagar manufacturing line—built in
              heavy-gauge stainless steel for consistent commercial performance.
            </p>
          </div>
        </header>

        <div className="sig-editorial-grid">
          {/* 01 Flagship Large Photographic Showcase */}
          {flagship && (
            <article className="sig-flagship sig-reveal-card">
              <div className="sig-photo-frame sig-flagship-media">
                <EditorialPhoto
                  id={flagship.id}
                  name={flagship.name}
                  srcOverride={flagship.landingImage}
                />
              </div>

              <div className="sig-flagship-content">
                <div className="sig-meta-top">
                  <span className="sig-num">01</span>
                  <span className="sig-cat">{categoryLabels[flagship.category]}</span>
                </div>

                <h3 className="sig-flagship-name">{flagship.name}</h3>

                <dl className="sig-specs-list">
                  <div className="sig-spec-row">
                    <dt>Operation</dt>
                    <dd>{flagship.power}</dd>
                  </div>
                  <div className="sig-spec-row">
                    <dt>Engineering</dt>
                    <dd>{flagship.spec}</dd>
                  </div>
                  <div className="sig-spec-row">
                    <dt>Reference</dt>
                    <dd>{flagship.id.toUpperCase()}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  className="sig-inquiry-btn"
                  onClick={() => onOpenProduct(flagship)}
                >
                  <span>Request Specification</span>
                  <ArrowRight size={15} className="sig-arrow" />
                </button>
              </div>
            </article>
          )}

          {/* 02–06 Asymmetrical Secondary Showcases */}
          <div className="sig-asymmetric-grid">
            {secondary.map((item, idx) => {
              const num = String(idx + 2).padStart(2, '0');
              const isAdded = quoteIds.has(item.id);
              const spanClass =
                idx === 0
                  ? 'sig-span-7'
                  : idx === 1
                    ? 'sig-span-5'
                    : idx === 2
                      ? 'sig-span-5'
                      : idx === 3
                        ? 'sig-span-7'
                        : 'sig-span-12';

              return (
                <article
                  key={item.id}
                  className={`sig-secondary-card ${spanClass} ${idx === 4 ? 'sig-secondary-wide' : ''} sig-reveal-card`}
                >
                  <div className="sig-photo-frame sig-secondary-media">
                    <EditorialPhoto id={item.id} name={item.name} />
                  </div>

                  <div className="sig-secondary-body">
                    <div className="sig-meta-top">
                      <span className="sig-num">{num}</span>
                      <span className="sig-cat">{categoryLabels[item.category]}</span>
                    </div>

                    <h3 className="sig-secondary-name">{item.name}</h3>

                    <p className="sig-secondary-spec">
                      {item.power} — {item.spec}
                    </p>

                    <button
                      type="button"
                      className="sig-inquiry-link"
                      onClick={() => onOpenProduct(item)}
                    >
                      <span>Inquire for Quote</span>
                      <ArrowRight size={14} className="sig-arrow" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Prominent Bottom Explore Complete Catalog CTA */}
        <div className="sig-bottom-cta-wrap">
          <button
            type="button"
            className="sig-explore-cta"
            onClick={onExploreCatalog}
          >
            <span>Explore Complete Catalog</span>
            <ArrowRight size={16} className="sig-arrow" />
          </button>
        </div>
      </div>
    </section>
  );
}
