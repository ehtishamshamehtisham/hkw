import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Mail, MessageSquare, Minus, Plus } from 'lucide-react';
import { CATEGORIES, COMPANY_INFO, EQUIPMENT_LIST } from '../data/equipmentCatalog';

const EXTENSIONS = ['jpg', 'png', 'webp'];

function ProductDetailPhoto({ id, name, srcOverride }) {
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

export default function ProductDetailPage({
  product,
  quoteIds,
  onToggleQuote,
  onOpenProduct,
  onBack,
}) {
  const [openFaq, setOpenFaq] = useState(0);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  useEffect(() => {
    setActivePhotoIndex(0);
    setOpenFaq(0);
  }, [product.id]);

  const categoryLabel = useMemo(() => {
    const match = CATEGORIES.find((c) => c.id === product.category);
    return match ? match.label : product.category;
  }, [product.category]);

  const similarProducts = useMemo(() => {
    const sameCategory = EQUIPMENT_LIST.filter(
      (item) => item.category === product.category && item.id !== product.id
    );
    if (sameCategory.length >= 4) {
      return sameCategory.slice(0, 4);
    }
    const others = EQUIPMENT_LIST.filter(
      (item) => item.category !== product.category && item.id !== product.id
    );
    return [...sameCategory, ...others].slice(0, 4);
  }, [product]);

  const productFaqs = useMemo(
    () => [
      {
        q: `What operation and specification does the ${product.name} support?`,
        a: `The ${product.name} (${product.id.toUpperCase()}) is configured for ${product.power} operation (${product.spec}).`,
      },
      {
        q: `Can the ${product.name} be custom-sized for my kitchen layout?`,
        a: `Yes. Our engineering team in Balanagar, Hyderabad can prepare an AutoCAD layout and fabricate custom dimensions for the ${product.name} to fit your exact space.`,
      },
      {
        q: `What construction material is used in this ${categoryLabel} unit?`,
        a: `It is manufactured using heavy-gauge commercial stainless steel engineered for consistent performance, high precision, and longer service life.`,
      },
      {
        q: `Do you handle delivery, exhaust, and installation for ${product.name}?`,
        a: `Yes. We plan, AutoCAD design, manufacture, and install commercial kitchen equipment, exhaust systems, and refrigeration units.`,
      },
      {
        q: `How do I get a quotation for the ${product.name}?`,
        a: `Click "Add to Quote List" above to combine multiple models, or use "WhatsApp Quote" / "Email Spec Request" to contact our Hyderabad team directly on +91 ${COMPANY_INFO.phones[0]}.`,
      },
    ],
    [product, categoryLabel]
  );

  const isAdded = quoteIds.has(product.id);

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello ${COMPANY_INFO.brandWorld},\nI would like specifications and a quotation for:\n- ${product.name} (${product.id.toUpperCase()})\n- Operation: ${product.power}`
    );
    window.open(`https://wa.me/91${COMPANY_INFO.phones[0]}?text=${text}`, '_blank');
  };

  const handleEmail = () => {
    const subject = encodeURIComponent(`Specification & Quote — ${product.name} (${product.id.toUpperCase()})`);
    const body = encodeURIComponent(
      `Hello ${COMPANY_INFO.brandWorld},\n\nPlease share specifications, dimensions, and quotation for:\nProduct: ${product.name}\nReference: ${product.id.toUpperCase()}\nOperation: ${product.power}\n`
    );
    window.open(`mailto:${COMPANY_INFO.emails[0]}?subject=${subject}&body=${body}`, '_blank');
  };

  return (
    <section className="sig-section pdp-section" style={{ paddingTop: 120 }}>
      <div className="sig-container">
        <div className="pdp-breadcrumb-bar">
          <button type="button" className="pdp-back-btn" onClick={onBack}>
            <ArrowLeft size={15} />
            <span>Back</span>
          </button>
          <span className="pdp-crumb-meta">
            {categoryLabel} / {product.id.toUpperCase()}
          </span>
        </div>

        <div className="pdp-grid">
          <div>
            <div className="sig-photo-frame pdp-media">
              <ProductDetailPhoto
                id={product.id}
                name={product.name}
                srcOverride={product.gallery?.[activePhotoIndex]}
              />
            </div>

            {product.gallery && product.gallery.length > 1 && (
              <div className="pdp-thumbs" role="group" aria-label="Product views">
                {product.gallery.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    className={`pdp-thumb-btn ${activePhotoIndex === idx ? 'is-active' : ''}`}
                    onClick={() => setActivePhotoIndex(idx)}
                    aria-label={`View ${idx + 1} of ${product.name}`}
                  >
                    <img src={src} alt={`${product.name} view ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="pdp-details">
            <div className="sig-eyebrow" style={{ marginBottom: 12 }}>
              <span className="eyebrow-rule" aria-hidden="true" />
              <span>{categoryLabel}</span>
            </div>

            <h1 className="pdp-title">{product.name}</h1>

            <p className="pdp-lead">
              {product.description ||
                `${product.name} (${product.id.toUpperCase()}) is manufactured by ${COMPANY_INFO.fullName} in Balanagar, Hyderabad for ${categoryLabel.toLowerCase()} applications. Configured for ${product.power} operation (${product.spec}), built in heavy-gauge commercial stainless steel for consistent performance, high precision, and long service life.`}
            </p>

            {product.highlights && product.highlights.length > 0 && (
              <ul className="srv-deliverables" style={{ marginBottom: 26 }}>
                {product.highlights.map((point) => (
                  <li key={point}>
                    <Check size={14} color="#C56648" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}

            <dl className="sig-specs-list">
              <div className="sig-spec-row">
                <dt>Model Reference</dt>
                <dd>{product.id.toUpperCase()}</dd>
              </div>
              <div className="sig-spec-row">
                <dt>Operation / Fuel</dt>
                <dd>{product.power}</dd>
              </div>
              <div className="sig-spec-row">
                <dt>Engineering Spec</dt>
                <dd>{product.spec}</dd>
              </div>
              <div className="sig-spec-row">
                <dt>Fabrication</dt>
                <dd>Commercial Stainless Steel</dd>
              </div>
              <div className="sig-spec-row">
                <dt>Customization</dt>
                <dd>AutoCAD Site-Specific Sizing Available</dd>
              </div>
            </dl>

            <div className="pdp-actions">
              <button
                type="button"
                className={`sig-inquiry-btn ${isAdded ? 'is-added' : ''}`}
                onClick={() => onToggleQuote(product)}
              >
                {isAdded ? (
                  <>
                    <Check size={15} />
                    <span>Added to Quote List</span>
                  </>
                ) : (
                  <>
                    <Plus size={15} />
                    <span>Add to Quote List</span>
                  </>
                )}
              </button>

              <button type="button" className="pdp-secondary-btn" onClick={handleWhatsApp}>
                <MessageSquare size={15} />
                <span>WhatsApp Quote</span>
              </button>

              <button type="button" className="pdp-secondary-btn" onClick={handleEmail}>
                <Mail size={15} />
                <span>Email Spec Request</span>
              </button>
            </div>
          </div>
        </div>

        {/* Dedicated Actual Factory Unit Section (Before FAQ) */}
        {product.realUnit && (
          <div className="pdp-real-unit-wrap">
            <div className="pdp-real-unit-grid">
              <div className="sig-photo-frame pdp-real-media">
                <img
                  src={product.realUnit.image}
                  alt={`${product.name} — ${product.realUnit.title}`}
                  className="sig-photo"
                />
              </div>

              <div>
                <div className="sig-eyebrow" style={{ marginBottom: 12 }}>
                  <span className="eyebrow-rule" aria-hidden="true" />
                  <span>{product.realUnit.eyebrow}</span>
                </div>
                <h2 className="pdp-title" style={{ fontSize: '2.2rem', marginBottom: 16 }}>
                  {product.realUnit.title}
                </h2>
                <p className="pdp-lead" style={{ marginBottom: 14 }}>
                  {product.realUnit.description}
                </p>
                {product.realUnit.extraDescription && (
                  <p className="pdp-lead" style={{ marginBottom: 22 }}>
                    {product.realUnit.extraDescription}
                  </p>
                )}
                {product.realUnit.points && (
                  <ul className="srv-deliverables">
                    {product.realUnit.points.map((pt) => (
                      <li key={pt}>
                        <Check size={14} color="#C56648" style={{ flexShrink: 0, marginTop: 3 }} />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Product-Specific FAQ */}
        <div className="pdp-faq-wrap">
          <div className="faq-layout">
            <div className="faq-header-center">
              <div className="sig-eyebrow" style={{ marginBottom: 12 }}>
                <span className="eyebrow-rule" aria-hidden="true" />
                <span>PRODUCT FAQ</span>
              </div>
              <h2 className="pdp-title" style={{ fontSize: '2.2rem', marginBottom: 12 }}>
                Questions About {product.name}
              </h2>
              <p className="pdp-lead" style={{ marginBottom: 0 }}>
                Technical, customization, and ordering details for {product.id.toUpperCase()}.
              </p>
            </div>

            <div className="faq-list" role="region" aria-label={`FAQ for ${product.name}`}>
              {productFaqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span className="faq-question">{item.q}</span>
                      <span className="faq-icon" aria-hidden="true">
                        {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                      </span>
                    </button>
                    {isOpen && <p className="faq-answer">{item.a}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Similar Products */}
        {similarProducts.length > 0 && (
          <div className="pdp-related-wrap">
            <div className="sig-eyebrow" style={{ marginBottom: 24 }}>
              <span className="eyebrow-rule" aria-hidden="true" />
              <span>SIMILAR PRODUCTS</span>
            </div>

            <div className="pdp-related-grid pdp-related-4">
              {similarProducts.map((rel) => (
                <article
                  key={rel.id}
                  className="pdp-related-card"
                  onClick={() => onOpenProduct(rel)}
                >
                  <div className="sig-photo-frame pdp-related-media">
                    <ProductDetailPhoto id={rel.id} name={rel.name} />
                  </div>
                  <div className="sig-cat" style={{ marginTop: 14, marginBottom: 6 }}>
                    {rel.id.toUpperCase()} • {rel.power}
                  </div>
                  <h3 className="sig-secondary-name" style={{ fontSize: '1.45rem' }}>
                    {rel.name}
                  </h3>
                  <span className="sig-inquiry-link">
                    <span>View Product</span>
                    <ArrowRight size={13} className="sig-arrow" />
                  </span>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
