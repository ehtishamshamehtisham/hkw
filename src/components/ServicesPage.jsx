import { ArrowRight, Check } from 'lucide-react';
import { COMPANY_INFO } from '../data/equipmentCatalog';
import ConsultationCTA from './ConsultationCTA';

const SERVICES = [
  {
    num: '01',
    tag: 'DESIGN & PLANNING',
    title: 'AutoCAD Kitchen Layout Design',
    desc: 'Site-specific AutoCAD floor planning engineered for higher productivity, smooth chef workflow, and optimum usage of commercial kitchen space.',
    deliverables: [
      '2D AutoCAD equipment & traffic flow blueprint',
      'LPG, Steam, water & drainage utility point mapping',
      'Zone separation for hot line, prep, wash & cold storage',
    ],
    idealFor: 'New Hotels, Cloud Kitchens & Commercial Canteens',
  },
  {
    num: '02',
    tag: 'FABRICATION',
    title: 'Multi-Fuel Stainless Steel Manufacturing',
    desc: 'Precision fabrication of LPG, Steam, Electrical, and Charcoal operated commercial kitchen equipment built for heavy-duty hospitality performance.',
    deliverables: [
      'Custom-sized Indian, Chinese & Continental burner ranges',
      'Steam-operated bulk cooking vessels & idly generators',
      'Heavy-gauge stainless-steel work tables, sinks & trolleys',
    ],
    idealFor: 'Restaurants, Banquets & Institutional Kitchens',
  },
  {
    num: '03',
    tag: 'VENTILATION',
    title: 'Commercial Kitchen Exhaust Systems',
    desc: 'Custom stainless-steel exhaust hoods, baffle filters, and ducting installations designed for smoke, heat, and grease extraction.',
    deliverables: [
      'Wall-mounted & island stainless-steel canopy hoods',
      'High-efficiency SS baffle grease filters & oil trays',
      'Balanced fresh-air make-up & duct routing design',
    ],
    idealFor: 'High-Heat Cooking Lines & Food Courts',
  },
  {
    num: '04',
    tag: 'COLD CHAIN',
    title: 'Bakery Display & Refrigeration Setup',
    desc: 'Straight-glass and cool bakery displays, vertical deep freezers, chest freezers, salad fridges, and under-counter bar chillers.',
    deliverables: [
      '2°C–8°C forced-air cake & pastry display counters',
      '2-Door, 3-Door & 4-Door vertical SS deep freezers',
      'Hot snack showcases & ambient straight-glass counters',
    ],
    idealFor: 'Bakeries, Patisseries, Cafes & Bars',
  },
  {
    num: '05',
    tag: 'TURNKEY DELIVERY',
    title: 'On-Site Installation & Commissioning',
    desc: 'End-to-end delivery, alignment, and commissioning from our Balanagar, Hyderabad unit for hotels, restaurants, bakeries, and canteens.',
    deliverables: [
      'Coordinated site delivery & equipment leveling',
      'Burner, steam & refrigeration operational testing',
      'Staff handover & ongoing maintenance support',
    ],
    idealFor: 'Turnkey Hospitality & Catering Projects',
  },
];

export default function ServicesPage({ onExploreCatalog }) {
  return (
    <div style={{ paddingTop: 82 }}>
      <section className="sig-section" style={{ paddingTop: 72, paddingBottom: 96 }}>
        <div className="sig-container">
          <header className="sig-header" style={{ marginBottom: 56 }}>
            <div className="sig-eyebrow">
              <span className="eyebrow-rule" aria-hidden="true" />
              <span>HOSPITALITY SERVICES</span>
            </div>
            <div className="sig-header-split">
              <h1 className="sig-title">
                End-to-End Kitchen <em>Engineering</em> Services
              </h1>
              <p className="sig-intro">
                From AutoCAD blueprint planning to stainless-steel manufacturing, exhaust
                ventilation, refrigeration, and turnkey site installation.
              </p>
            </div>
          </header>

          <div className="cat-zigzag-list">
            {SERVICES.map((srv) => (
              <article key={srv.num} className="srv-row-expanded">
                <div className="srv-head-col">
                  <div className="srv-left">
                    <span className="sig-num">{srv.num}</span>
                    <span className="sig-cat">{srv.tag}</span>
                  </div>
                  <h2 className="srv-title" style={{ marginTop: 10 }}>
                    {srv.title}
                  </h2>
                  <div className="srv-ideal-tag">Ideal for: {srv.idealFor}</div>
                </div>

                <div className="srv-detail-col">
                  <p className="srv-desc" style={{ marginBottom: 18 }}>
                    {srv.desc}
                  </p>
                  <ul className="srv-deliverables">
                    {srv.deliverables.map((item) => (
                      <li key={item}>
                        <Check size={14} color="#C56648" style={{ flexShrink: 0, marginTop: 3 }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`https://wa.me/91${COMPANY_INFO.phones[0]}?text=${encodeURIComponent(
                      `Hello ${COMPANY_INFO.brandWorld}, I would like more details about ${srv.title}.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="sig-inquiry-link"
                    style={{ marginTop: 18 }}
                  >
                    <span>Discuss {srv.tag}</span>
                    <ArrowRight size={14} className="sig-arrow" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="sig-bottom-cta-wrap" style={{ marginTop: 64 }}>
            <button type="button" className="sig-explore-cta" onClick={onExploreCatalog}>
              <span>Explore Equipment Catalog</span>
              <ArrowRight size={16} className="sig-arrow" />
            </button>
          </div>
        </div>
      </section>

      <svg
        className="section-wave-divider"
        viewBox="0 0 1440 52"
        preserveAspectRatio="none"
        aria-hidden="true"
        style={{ backgroundColor: 'var(--porcelain)' }}
      >
        <path d="M0,34 C420,0 1020,52 1440,14 L1440,52 L0,52 Z" fill="#123C3A" />
      </svg>

      <ConsultationCTA />
    </div>
  );
}
