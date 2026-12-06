import { ArrowLeft } from 'lucide-react';
import { COMPANY_INFO } from '../data/equipmentCatalog';

export default function PrivacyPolicyPage({ onBackHome }) {
  return (
    <div style={{ paddingTop: 82 }}>
      <section className="sig-section" style={{ paddingTop: 72, paddingBottom: 104 }}>
        <div className="sig-container" style={{ maxWidth: 880 }}>
          <div className="pdp-breadcrumb-bar" style={{ marginBottom: 36 }}>
            <button type="button" className="pdp-back-btn" onClick={onBackHome}>
              <ArrowLeft size={15} />
              <span>Back to Home</span>
            </button>
            <span className="pdp-crumb-meta">LEGAL // PRIVACY &amp; COOKIES</span>
          </div>

          <header style={{ marginBottom: 48 }}>
            <div className="sig-eyebrow" style={{ marginBottom: 12 }}>
              <span className="eyebrow-rule" aria-hidden="true" />
              <span>PRIVACY POLICY</span>
            </div>
            <h1 className="sig-title">
              Privacy &amp; <em>Cookie</em> Policy
            </h1>
          </header>

          <div className="privacy-blocks">
            <article className="privacy-block">
              <h2>01. Information We Collect</h2>
              <p>
                When you submit a consultation request, equipment inquiry, or quote list on{' '}
                {COMPANY_INFO.brandWorld}, we collect only the details you voluntarily provide—such
                as your name, business name, phone number, email address, and kitchen project
                requirements.
              </p>
            </article>

            <article className="privacy-block">
              <h2>02. How We Use Your Information</h2>
              <p>
                Your details are used solely by {COMPANY_INFO.fullName} to prepare AutoCAD kitchen
                layouts, equipment specifications, quotations, and installation support. We do not
                sell or rent your contact information to third parties.
              </p>
            </article>

            <article className="privacy-block">
              <h2>03. Cookies &amp; Preferences</h2>
              <p>
                We use essential browser storage and cookies to remember your cookie consent
                choice and preserve your selected equipment quote list while browsing our catalog.
              </p>
            </article>

            <article className="privacy-block">
              <h2>04. Contact Regarding Privacy</h2>
              <p>
                For questions about your inquiry data or to request removal, contact us at{' '}
                <a href={`mailto:${COMPANY_INFO.emails[0]}`} style={{ color: '#C56648', fontWeight: 600 }}>
                  {COMPANY_INFO.emails[0]}
                </a>{' '}
                or call +91 {COMPANY_INFO.phones[0]} ({COMPANY_INFO.address}).
              </p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}

