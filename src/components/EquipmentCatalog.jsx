import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES, EQUIPMENT_LIST } from '../data/equipmentCatalog';

const EXTENSIONS = ['jpg', 'png', 'webp'];

function EditorialCatalogPhoto({ id, name }) {
  const [extIndex, setExtIndex] = useState(0);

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

export default function EquipmentCatalog({
  embedded = false,
  searchTerm = '',
  activeCategory = 'all',
  onCategoryChange,
  onResetSearch,
  onOpenProduct,
}) {

  const categoryLabels = useMemo(() => {
    const map = {};
    CATEGORIES.forEach((c) => {
      map[c.id] = c.label;
    });
    return map;
  }, []);

  const filteredItems = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return EQUIPMENT_LIST.filter((item) => {
      const matchesCat = activeCategory === 'all' || item.category === activeCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.spec.toLowerCase().includes(query) ||
        item.power.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, searchTerm]);

  const content = (
    <>
      {!embedded && (
        <header className="sig-header" style={{ marginBottom: 40 }}>
          <div className="sig-eyebrow">
            <span className="eyebrow-rule" aria-hidden="true" />
            <span>COMPLETE PRODUCT CATALOG</span>
          </div>
          <div className="sig-header-split">
            <h1 className="sig-title">
              Commercial Kitchen <em>Collection</em>
            </h1>
            <p className="sig-intro">
              Explore our complete manufacturing line across Bakery, Cooking, Washing, Display
              Counters, Tables, Cooling Systems, Trolleys, and Arabian/Bulk Catering equipment.
            </p>
          </div>
        </header>
      )}

      <div className="cat-controls">
        <div className="cat-search-row">
          <div className="cat-tabs" role="tablist" aria-label="Equipment Categories">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`cat-tab ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => onCategoryChange?.(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="cat-count">
            Showing <strong>{filteredItems.length}</strong> of {EQUIPMENT_LIST.length} models
          </div>
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div className="cat-empty-state">
          <p style={{ fontWeight: 600, marginBottom: 14 }}>No matching equipment found.</p>
          <button
            type="button"
            className="sig-inquiry-btn"
            onClick={() => {
              onCategoryChange?.('all');
              if (onResetSearch) onResetSearch();
            }}
          >
            <span>Reset Filters</span>
          </button>
        </div>
      ) : (
        <div className="cat-zigzag-list">
          {filteredItems.map((item, idx) => {
            const num = String(idx + 1).padStart(2, '0');
            const isReversed = idx % 2 === 1;

            return (
              <article
                key={item.id}
                className={`cat-zigzag-row ${isReversed ? 'is-reversed' : ''}`}
              >
                <div className="sig-photo-frame cat-zigzag-media">
                  <EditorialCatalogPhoto id={item.id} name={item.name} />
                </div>

                <div className="cat-zigzag-body">
                  <div className="sig-meta-top">
                    <span className="sig-num">{num}</span>
                    <span className="sig-cat">{categoryLabels[item.category]}</span>
                  </div>

                  <h2 className="sig-flagship-name">{item.name}</h2>

                  <dl className="sig-specs-list">
                    <div className="sig-spec-row">
                      <dt>Operation</dt>
                      <dd>{item.power}</dd>
                    </div>
                    <div className="sig-spec-row">
                      <dt>Engineering</dt>
                      <dd>{item.spec}</dd>
                    </div>
                    <div className="sig-spec-row">
                      <dt>Reference</dt>
                      <dd>{item.id.toUpperCase()}</dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    className="sig-inquiry-btn"
                    onClick={() => onOpenProduct?.(item)}
                  >
                    <span>Inquire for Quote</span>
                    <ArrowRight size={15} className="sig-arrow" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </>
  );

  if (embedded) {
    return <div style={{ paddingTop: 24, borderTop: '1px solid rgba(39, 43, 41, 0.14)' }}>{content}</div>;
  }

  return (
    <section id="catalog" className="sig-section" style={{ paddingTop: 72 }}>
      <div className="sig-container">{content}</div>
    </section>
  );
}
