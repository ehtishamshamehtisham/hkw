import { useState } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { COMPANY_INFO } from '../data/equipmentCatalog';

export default function ContactFooter() {
  const [form, setForm] = useState({ name: '', phone: '', business: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    const subject = encodeURIComponent(`Kitchen Project Inquiry — ${form.business || form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nPhone: ${form.phone}\nBusiness/Project: ${form.business}\n\nRequirement:\n${form.message}`
    );
    window.open(`mailto:${COMPANY_INFO.emails[0]}?subject=${subject}&body=${body}`, '_blank');
  };

  return (
    <footer id="contact" className="contact-section">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-card">
            <div className="section-eyebrow eyebrow-stone">
              <span className="eyebrow-rule" aria-hidden="true" />
              <span>DIRECT CONTACT</span>
            </div>
            <h2 className="section-title" style={{ fontSize: '2.2rem', color: 'var(--porcelain)' }}>
              {COMPANY_INFO.fullName}
            </h2>
            <p className="section-desc-teal">
              {COMPANY_INFO.tagline} • {COMPANY_INFO.serviceLabel}
            </p>

            <div className="contact-list">
              <div className="contact-item">
                <div className="contact-icon">
                  <MapPin size={18} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, marginBottom: 2, color: 'var(--porcelain)' }}>Manufacturing Unit</div>
                  <div style={{ color: 'var(--stone)', fontSize: '0.92rem' }}>
                    {COMPANY_INFO.address}
                  </div>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <Phone size={18} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, marginBottom: 2, color: 'var(--porcelain)' }}>Cell / WhatsApp</div>
                  <div className="font-mono" style={{ color: 'var(--stone)', fontSize: '0.92rem' }}>
                    <a href={`tel:${COMPANY_INFO.phones[0]}`}>+91 {COMPANY_INFO.phones[0]}</a>
                    {' / '}
                    <a href={`tel:${COMPANY_INFO.phones[1]}`}>+91 {COMPANY_INFO.phones[1]}</a>
                  </div>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <Mail size={18} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, marginBottom: 2, color: 'var(--porcelain)' }}>Email</div>
                  <div style={{ color: 'var(--stone)', fontSize: '0.92rem' }}>
                    <a href={`mailto:${COMPANY_INFO.emails[0]}`}>{COMPANY_INFO.emails[0]}</a>
                    <br />
                    <a href={`mailto:${COMPANY_INFO.emails[1]}`}>{COMPANY_INFO.emails[1]}</a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-card">
            <div className="section-eyebrow eyebrow-stone">
              <span className="eyebrow-rule" aria-hidden="true" />
              <span>REQUEST AUTOCAD CONSULTATION</span>
            </div>
            <h3 className="section-title" style={{ fontSize: '2rem', color: 'var(--porcelain)', marginBottom: 18 }}>
              Start Your Kitchen Project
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
                <Send size={16} />
                <span>Send Inquiry</span>
              </button>

              {submitted && (
                <p style={{ marginTop: 10, fontSize: '0.84rem', color: 'var(--porcelain)' }}>
                  Opening your email client with the project inquiry details.
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="footer-bar">
          <div>
            © {new Date().getFullYear()} {COMPANY_INFO.brandWorld} ({COMPANY_INFO.fullName}). All rights
            reserved.
          </div>
          <div>Balanagar, Hyderabad, Telangana - 18</div>
        </div>
      </div>
    </footer>
  );
}

