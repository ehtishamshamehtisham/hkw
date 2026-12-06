import { Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/equipmentCatalog';
import ConsultationCTA from './ConsultationCTA';

export default function ContactPage({ onOpenQuote }) {
  return (
    <div style={{ paddingTop: 82 }}>
      <section className="sig-section" style={{ paddingTop: 72, paddingBottom: 80 }}>
        <div className="sig-container">
          <header className="sig-header" style={{ marginBottom: 48 }}>
            <div className="sig-eyebrow">
              <span className="eyebrow-rule" aria-hidden="true" />
              <span>CONTACT &amp; HYDERABAD FACILITY</span>
            </div>
            <div className="sig-header-split">
              <h1 className="sig-title">
                Connect With Our <em>Engineering</em> Team
              </h1>
              <p className="sig-intro">
                Visit our manufacturing unit in Balanagar, Hyderabad, or reach us directly for
                AutoCAD kitchen planning, custom fabrication, and turnkey installation quotes.
              </p>
            </div>
          </header>

          <div className="reviews-grid">
            <article className="review-card">
              <div className="review-top-row">
                <span className="review-num">01</span>
                <span className="review-project">MANUFACTURING UNIT</span>
              </div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 16 }}>
                <MapPin size={20} color="#C56648" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <div className="review-author" style={{ marginBottom: 6 }}>
                    {COMPANY_INFO.fullName}
                  </div>
                  <p style={{ fontSize: '0.94rem', color: '#272B29', opacity: 0.82 }}>
                    {COMPANY_INFO.address}
                  </p>
                </div>
              </div>
            </article>

            <article className="review-card">
              <div className="review-top-row">
                <span className="review-num">02</span>
                <span className="review-project">CELL &amp; WHATSAPP</span>
              </div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 16 }}>
                <Phone size={20} color="#C56648" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <div className="review-author" style={{ marginBottom: 6 }}>Direct Lines</div>
                  <div className="font-mono" style={{ fontSize: '0.94rem', color: '#272B29' }}>
                    <a href={`tel:${COMPANY_INFO.phones[0]}`}>+91 {COMPANY_INFO.phones[0]}</a>
                    <br />
                    <a href={`tel:${COMPANY_INFO.phones[1]}`}>+91 {COMPANY_INFO.phones[1]}</a>
                  </div>
                </div>
              </div>
            </article>

            <article className="review-card">
              <div className="review-top-row">
                <span className="review-num">03</span>
                <span className="review-project">EMAIL INQUIRIES</span>
              </div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 16 }}>
                <Mail size={20} color="#C56648" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <div className="review-author" style={{ marginBottom: 6 }}>Quotations &amp; CAD</div>
                  <div style={{ fontSize: '0.92rem', color: '#272B29' }}>
                    <a href={`mailto:${COMPANY_INFO.emails[0]}`}>{COMPANY_INFO.emails[0]}</a>
                    <br />
                    <a href={`mailto:${COMPANY_INFO.emails[1]}`}>{COMPANY_INFO.emails[1]}</a>
                  </div>
                </div>
              </div>
            </article>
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

      <ConsultationCTA onOpenQuote={onOpenQuote} />
    </div>
  );
}

