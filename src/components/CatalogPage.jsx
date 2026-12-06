import EquipmentCatalog from './EquipmentCatalog';

export default function CatalogPage({
  searchTerm,
  activeCategory,
  onCategoryChange,
  onResetSearch,
  quoteIds,
  onToggleQuote,
  onOpenProduct,
}) {
  return (
    <div style={{ paddingTop: 82 }}>
      <EquipmentCatalog
        searchTerm={searchTerm}
        activeCategory={activeCategory}
        onCategoryChange={onCategoryChange}
        onResetSearch={onResetSearch}
        quoteIds={quoteIds}
        onToggleQuote={onToggleQuote}
        onOpenProduct={onOpenProduct}
      />
    </div>
  );
}
