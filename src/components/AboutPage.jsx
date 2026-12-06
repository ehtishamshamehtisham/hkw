import { useState } from 'react';
import { ArrowRight, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/equipmentCatalog';

const EXTENSIONS = ['jpg', 'png', 'webp'];

function FounderPortrait() {
  const [extIndex, setExtIndex] = useState(0);

  if (extIndex < EXTENSIONS.length) {
    return (
      <img
        src={`/images/founder.${EXTENSIONS[extIndex]}`}
        alt={`Founder — ${COMPANY_INFO.fullName}`}
        className="founder-portrait-img"
        onError={() => setExtIndex((prev) => prev + 1)}
      />
    );
  }

  return (
    <div className="founder-portrait-fallback" aria-label="Founder Portrait Placeholder">
      <span className="founder-monogram">H</span>
      <span className="founder-fallback-caption">FOUNDER &amp; MANAGING DIRECTOR</span>
    </div>
  );
}

export default function AboutPage({ onExploreCatalog }) {
  return (
    <section className="sig-section founder-page" style={{ paddingTop: 140, paddingBottom: 112 }}>
      <div className="sig-container">
        <div className="founder-grid">
          {/* Left: Portrait & Direct Credentials */}
          <div className="founder-left">
            <div className="founder-portrait-frame">
              <FounderPortrait />
            </div>

            <div className="founder-credentials">
              <div className="founder-cred-row">
                <MapPin size={15} color="#C56648" />
                <span>{COMPANY_INFO.address}</span>
              </div>
              <div className="founder-cred-row">
                <Phone size={15} color="#C56648" />
                <span className="font-mono">
                  <a href={`tel:${COMPANY_INFO.phones[0]}`}>+91 {COMPANY_INFO.phones[0]}</a>
                  {' / '}
                  <a href={`tel:${COMPANY_INFO.phones[1]}`}>+91 {COMPANY_INFO.phones[1]}</a>
                </span>
              </div>
              <div className="founder-cred-row">
                <Mail size={15} color="#C56648" />
                <span>
                  <a href={`mailto:${COMPANY_INFO.emails[0]}`}>{COMPANY_INFO.emails[0]}</a>
                </span>
              </div>
            </div>
          </div>

          {/* Right: Person Profile & Bio */}
          <div className="founder-right">
            <div className="sig-eyebrow" style={{ marginBottom: 14 }}>
              <span className="eyebrow-rule" aria-hidden="true" />
              <span>FOUNDER PROFILE</span>
            </div>

            <h1 className="founder-title">
              Leadership Behind <em>Hind Kitchen World</em>
            </h1>

            <div className="founder-role-line">
              Founder &amp; Managing Director • {COMPANY_INFO.fullName}
            </div>

            <p className="founder-bio">
              Based in Balanagar, Hyderabad, the founder of Hind Commercial Kitchen Equipment
              established the manufacturing unit with a single focus: building precision-engineered
              stainless-steel kitchens that maximize floor efficiency and endure decades of
              continuous hospitality service.
            </p>

            <p className="founder-bio">
              Combining hands-on fabrication expertise with AutoCAD spatial planning, he oversees
              custom LPG, Steam, and Electrical equipment production—guiding projects from initial
              blueprint to exhaust, refrigeration, and on-site commissioning for hotels, bakeries,
              restaurants, and industrial canteens.
            </p>

            <blockquote className="founder-quote">
              “We plan, AutoCAD design, manufacture, and install every kitchen for higher
              productivity and optimum usage of space.”
            </blockquote>

            <div className="pdp-actions">
              <button type="button" className="sig-inquiry-btn" onClick={onExploreCatalog}>
                <span>Explore Equipment Catalog</span>
                <ArrowRight size={15} className="sig-arrow" />
              </button>

              <a
                href={`https://wa.me/91${COMPANY_INFO.phones[0]}`}
                target="_blank"
                rel="noreferrer"
                className="pdp-secondary-btn"
              >
                <MessageSquare size={15} />
                <span>Connect on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
