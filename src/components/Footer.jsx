import { Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/equipmentCatalog';

export default function Footer({ onOpenPrivacy }) {
  return (
    <footer id="contact" className="contact-section">
      <div className="container">
        <div className="footer-grid-2">
          <div>
            <div className="brand-lockup" style={{ marginBottom: 18 }}>
              <div className="brand-badge" aria-hidden="true">
                H
              </div>
              <div>
                <div className="brand-text-main">{COMPANY_INFO.brandWorld}</div>
                <div className="brand-text-sub">{COMPANY_INFO.serviceLabel}</div>
              </div>
            </div>
            <p style={{ color: 'var(--stone)', fontSize: '0.9rem', maxWidth: 420 }}>
              {COMPANY_INFO.fullName}. {COMPANY_INFO.tagline}.
            </p>
          </div>

          <div>
            <div className="section-eyebrow eyebrow-stone" style={{ marginBottom: 16 }}>
              <span>HYDERABAD UNIT</span>
            </div>
            <div className="contact-list" style={{ marginTop: 0 }}>
              <div className="contact-item">
                <div className="contact-icon">
                  <MapPin size={16} />
                </div>
                <div style={{ color: 'var(--stone)', fontSize: '0.88rem' }}>{COMPANY_INFO.address}</div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">
                  <Phone size={16} />
                </div>
                <div className="font-mono" style={{ color: 'var(--stone)', fontSize: '0.88rem' }}>
                  <a href={`tel:${COMPANY_INFO.phones[0]}`}>+91 {COMPANY_INFO.phones[0]}</a>
                  {' / '}
                  <a href={`tel:${COMPANY_INFO.phones[1]}`}>+91 {COMPANY_INFO.phones[1]}</a>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">
                  <Mail size={16} />
                </div>
                <div style={{ color: 'var(--stone)', fontSize: '0.88rem' }}>
                  <a href={`mailto:${COMPANY_INFO.emails[0]}`}>{COMPANY_INFO.emails[0]}</a>
                  <br />
                  <a href={`mailto:${COMPANY_INFO.emails[1]}`}>{COMPANY_INFO.emails[1]}</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bar">
          <div>
            © {new Date().getFullYear()} {COMPANY_INFO.brandWorld} ({COMPANY_INFO.fullName}). All rights
            reserved.
          </div>
          <div style={{ display: 'flex', gap: 18, alignItems: 'center', flexWrap: 'wrap' }}>
            <span>Balanagar, Hyderabad, Telangana - 18</span>
            <a
              href="/privacy"
              onClick={(e) => {
                e.preventDefault();
                onOpenPrivacy?.();
              }}
              style={{ textDecoration: 'underline', textUnderlineOffset: 3 }}
            >
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
