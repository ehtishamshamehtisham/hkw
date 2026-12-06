import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const REVIEWS = [
  {
    id: 'rev-01',
    quote:
      'Hind Commercial Kitchen designed our entire AutoCAD hot-line layout and fabricated custom 4-burner continental ranges and exhaust hoods on schedule. Space utilization in our main hotel kitchen improved immediately.',
    author: 'Rajeshwari Hospitality Group',
    role: 'Executive Chef • Hyderabad',
    project: 'Hotel Main Kitchen & Exhaust',
  },
  {
    id: 'rev-02',
    quote:
      'From our Triple Deck Ovens to the straight-glass refrigerated pastry counters, the stainless-steel finish and thermal consistency have held up through 16-hour daily bakery operations.',
    author: 'Deccan Bakehouse & Patisserie',
    role: 'Founder • Secunderabad',
    project: 'Bakery & Display Counter Line',
  },
  {
    id: 'rev-03',
    quote:
      'Their team handled our steam-operated bulk cooking vessels, 3-sink washing units, and 8-seater canteen tables end-to-end. Reliable fabrication quality and prompt commissioning.',
    author: 'Telangana Industrial Foods',
    role: 'Plant Facilities Head • Balanagar',
    project: 'Industrial Canteen Turnkey',
  },
  {
    id: 'rev-04',
    quote:
      'Our 2+1 Chinese wok ranges, Bain Marie counters, and 4-door vertical deep freezers were delivered to exact AutoCAD dimensions. Zero wasted corridor space and effortless cleaning.',
    author: 'Charminar Spice Courtyard',
    role: 'Operations Director • Banjara Hills',
    project: 'Specialty Restaurant Line',
  },
  {
    id: 'rev-05',
    quote:
      'Consistent weld quality, heavy-gauge stainless steel, and responsive after-sales support across our hospital dietary kitchen and central steam unit.',
    author: 'MedPlus Care Campus',
    role: 'Dietary Services Lead • Hyderabad',
    project: 'Healthcare Dietary Kitchen',
  },
];

export default function ClientReviews() {
  const trackRef = useRef(null);
  const tweenRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !trackRef.current) return undefined;

    // Move smoothly left-to-right by starting at -50% and animating to 0%
    tweenRef.current = gsap.fromTo(
      trackRef.current,
      { xPercent: -50 },
      {
        xPercent: 0,
        duration: 42,
        ease: 'none',
        repeat: -1,
      }
    );

    return () => {
      tweenRef.current?.kill();
    };
  }, []);

  const handlePause = () => tweenRef.current?.pause();
  const handleResume = () => tweenRef.current?.resume();

  return (
    <section
      id="reviews"
      className="section-porcelain reviews-marquee-section"
      style={{ borderTop: '1px solid rgba(39, 43, 41, 0.12)' }}
    >
      <div className="container">
        <div className="section-header" style={{ marginBottom: 44 }}>
          <div className="section-eyebrow eyebrow-terracotta">
            <span className="eyebrow-rule" aria-hidden="true" />
            <span>CLIENT REVIEWS</span>
          </div>
          <h2 className="section-title" style={{ color: 'var(--teal)' }}>
            Trusted by Commercial Kitchens
          </h2>
          <p className="section-desc-porcelain">
            Feedback from hotels, bakeries, and industrial canteens running Hind Commercial Kitchen
            installations.
          </p>
        </div>
      </div>

      <div
        className="reviews-marquee-viewport"
        onMouseEnter={handlePause}
        onMouseLeave={handleResume}
      >
        <div ref={trackRef} className="reviews-marquee-track">
          {[...REVIEWS, ...REVIEWS].map((review, index) => (
            <article key={`${review.id}-${index}`} className="review-card review-marquee-card">
              <div>
                <div className="review-top-row">
                  <span className="review-num">
                    {String((index % REVIEWS.length) + 1).padStart(2, '0')}
                  </span>
                  <span className="review-project">{review.project}</span>
                </div>
                <blockquote className="review-quote">“{review.quote}”</blockquote>
              </div>

              <footer className="review-author-block">
                <div className="review-author">{review.author}</div>
                <div className="review-role">{review.role}</div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
