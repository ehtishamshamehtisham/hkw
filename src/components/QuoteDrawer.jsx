import { useState } from 'react';
import { Copy, Mail, MessageSquare, Trash2, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/equipmentCatalog';

export default function QuoteDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClear,
}) {
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const buildSummaryText = () => {
    const lines = items.map((entry, idx) => `${idx + 1}. ${entry.name} (${entry.id.toUpperCase()}) × ${entry.qty}`);
    return [
      `Hello ${COMPANY_INFO.brandWorld},`,
      `I would like a quotation for the following commercial kitchen equipment:`,
      '',
      ...lines,
      '',
      clientName ? `Name / Business: ${clientName}` : '',
      clientPhone ? `Contact Phone: ${clientPhone}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(buildSummaryText());
    window.open(`https://wa.me/91${COMPANY_INFO.phones[0]}?text=${text}`, '_blank');
  };

  const handleEmail = () => {
    const subject = encodeURIComponent(`Equipment Quote Request (${items.length} items)`);
    const body = encodeURIComponent(buildSummaryText());
    window.open(`mailto:${COMPANY_INFO.emails[0]}?subject=${subject}&body=${body}`, '_blank');
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(buildSummaryText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="drawer-backdrop" role="dialog" aria-modal="true" aria-label="Quote Request List">
      <div className="drawer-panel">
        <div className="drawer-header">
          <div>
            <div className="font-display" style={{ fontSize: '1.4rem', fontWeight: 800 }}>
              Quote Request List
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--stone)' }}>
              {items.length} equipment model{items.length === 1 ? '' : 's'} selected
            </div>
          </div>
          <button type="button" onClick={onClose} aria-label="Close Quote Drawer" style={{ padding: 6 }}>
            <X size={20} />
          </button>
        </div>

        <div className="drawer-body">
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px 16px', color: 'var(--stone)' }}>
              <p style={{ marginBottom: 8 }}>Your quote list is empty.</p>
              <p style={{ fontSize: '0.84rem' }}>
                Browse the equipment catalog and click <strong>Add to Quote</strong> on any item.
              </p>
            </div>
          ) : (
            <>
              {items.map((item) => (
                <div key={item.id} className="quote-item-row">
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{item.name}</div>
                    <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--stone)' }}>
                      {item.id.toUpperCase()} • {item.power}
                    </div>
                  </div>

                  <div className="qty-controls">
                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => onUpdateQty(item.id, item.qty - 1)}
                      aria-label={`Decrease quantity for ${item.name}`}
                    >
                      -
                    </button>
                    <span className="font-mono" style={{ minWidth: 20, textAlign: 'center', fontSize: '0.85rem' }}>
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => onUpdateQty(item.id, item.qty + 1)}
                      aria-label={`Increase quantity for ${item.name}`}
                    >
                      +
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id)}
                      aria-label={`Remove ${item.name}`}
                      style={{ color: '#f87171', marginLeft: 4 }}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}

              <div style={{ marginTop: 20 }}>
                <input
                  type="text"
                  className="form-field"
                  placeholder="Your Name / Business Name (optional)"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                />
                <input
                  type="tel"
                  className="form-field"
                  placeholder="Your Phone Number (optional)"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                />
              </div>
            </>
          )}
        </div>

        {items.length > 0 && (
          <div className="drawer-footer">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 10 }}>
              <button
                type="button"
                className="btn-primary"
                style={{ justifyContent: 'center' }}
                onClick={handleWhatsApp}
              >
                <MessageSquare size={15} />
                <span>WhatsApp</span>
              </button>
              <button
                type="button"
                className="btn-secondary"
                style={{ justifyContent: 'center' }}
                onClick={handleEmail}
              >
                <Mail size={15} />
                <span>Email Quote</span>
              </button>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button
                type="button"
                onClick={handleCopy}
                style={{ fontSize: '0.8rem', color: 'var(--terracotta)', display: 'inline-flex', gap: 6, alignItems: 'center' }}
              >
                <Copy size={13} />
                <span>{copied ? 'Copied Summary!' : 'Copy Summary'}</span>
              </button>

              <button
                type="button"
                onClick={onClear}
                style={{ fontSize: '0.8rem', color: 'var(--stone)' }}
              >
                Clear All
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

