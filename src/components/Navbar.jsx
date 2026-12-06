import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, Phone, Search, X } from 'lucide-react';
import { CATEGORIES, COMPANY_INFO, EQUIPMENT_LIST } from '../data/equipmentCatalog';
import { FacebookBrandIcon, InstagramBrandIcon, WhatsAppBrandIcon } from './SocialIcons';

const NAV_ITEMS = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/services', label: 'Services' },
  { path: '/catalog', label: 'Product', hasCategories: true },
  { path: '/contact', label: 'Contact' },
];

export default function Navbar({
  currentPage,
  searchTerm,
  onSearchChange,
  onNavigatePage,
  onSelectCategory,
  onSelectProduct,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [productHover, setProductHover] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const searchWrapRef = useRef(null);
  const searchInputRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const categoryLabels = useMemo(() => {
    const map = {};
    CATEGORIES.forEach((c) => {
      map[c.id] = c.label;
    });
    return map;
  }, []);

  const searchMatches = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return [];
    const startsWithMatches = [];
    const wordMatches = [];
    const containsMatches = [];

    EQUIPMENT_LIST.forEach((item) => {
      const nameLower = item.name.toLowerCase();
      if (nameLower.startsWith(q)) {
        startsWithMatches.push(item);
      } else if (nameLower.split(/\s+/).some((w) => w.startsWith(q))) {
        wordMatches.push(item);
      } else if (nameLower.includes(q)) {
        containsMatches.push(item);
      }
    });

    return [...startsWithMatches, ...wordMatches, ...containsMatches];
  }, [searchTerm]);

  const handleLinkClick = (e, path) => {
    e.preventDefault();
    setMobileOpen(false);
    setMobileSearchOpen(false);
    setProductHover(false);
    setSearchFocused(false);
    onNavigatePage(path);
  };

  const handleCategoryClick = (categoryId) => {
    setMobileOpen(false);
    setMobileSearchOpen(false);
    setProductHover(false);
    setSearchFocused(false);
    onSelectCategory(categoryId);
  };

  const handleSearchInput = (e) => {
    const value = e.target.value;
    onSearchChange(value);
    setSearchFocused(true);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setMobileOpen(false);
    setMobileSearchOpen(false);
    setSearchFocused(false);
    onNavigatePage('/catalog');
  };

  const handlePickProduct = (product) => {
    setMobileOpen(false);
    setMobileSearchOpen(false);
    setSearchFocused(false);
    onSelectProduct?.(product);
  };

  const toggleMobileSearch = () => {
    setMobileOpen(false);
    setMobileSearchOpen((prev) => {
      const next = !prev;
      if (next) {
        setTimeout(() => searchInputRef.current?.focus(), 40);
      }
      return next;
    });
  };

  const isActive = (path) => {
    if (path === '/') return currentPage === 'home';
    if (path === '/about') return currentPage === 'about';
    if (path === '/services') return currentPage === 'services';
    if (path === '/catalog') return currentPage === 'catalog' || currentPage === 'product';
    if (path === '/contact') return currentPage === 'contact';
    return false;
  };

  const showDropdown = searchFocused && searchTerm.trim().length > 0;

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-edge-inner">
        {/* Left Edge: Brand Logo */}
        <a
          href="/"
          className="brand-lockup"
          onClick={(e) => handleLinkClick(e, '/')}
        >
          <div className="brand-badge" aria-hidden="true">
            H
          </div>
          <div>
            <div className="brand-text-main">{COMPANY_INFO.brandWorld}</div>
            <div className="brand-text-sub">Hind Commercial Kitchen Equipment</div>
          </div>
        </a>

        {/* Middle: Live Search Bar + Instant Results Dropdown */}
        <div
          ref={searchWrapRef}
          className={`nav-search-box nav-search-center ${mobileSearchOpen ? 'is-mobile-open' : ''}`}
        >
          <form className="nav-search-form" onSubmit={handleSearchSubmit} role="search">
            <Search size={14} className="nav-search-icon" />
            <input
              ref={searchInputRef}
              type="search"
              className="nav-search-input"
              placeholder="Search oven, biryani, sink, freezer..."
              value={searchTerm}
              onChange={handleSearchInput}
              onFocus={() => setSearchFocused(true)}
              aria-label="Search commercial kitchen equipment"
            />
          </form>

          {showDropdown && (
            <div className="nav-search-dropdown" role="listbox" aria-label="Search suggestions">
              {searchMatches.length === 0 ? (
                <div className="nav-search-empty">
                  <strong>Not available</strong> — “{searchTerm}” is not in our equipment catalog.
                </div>
              ) : (
                <>
                  <div className="nav-dropdown-eyebrow">
                    {searchMatches.length} MATCHING MODEL{searchMatches.length === 1 ? '' : 'S'}
                  </div>
                  {searchMatches.slice(0, 6).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      className="nav-search-result"
                      onClick={() => handlePickProduct(item)}
                    >
                      <div>
                        <div className="nav-search-res-name">{item.name}</div>
                        <div className="nav-search-res-meta">
                          {categoryLabels[item.category]} • {item.power}
                        </div>
                      </div>
                      <ArrowRight size={13} className="nav-search-res-arrow" />
                    </button>
                  ))}
                  <button
                    type="button"
                    className="nav-search-view-all"
                    onClick={handleSearchSubmit}
                  >
                    <span>View all {searchMatches.length} in Catalog</span>
                    <ArrowRight size={13} />
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* Right Side: Pages + Phone, Instagram & Facebook on Right Edge */}
        <div className="nav-right-cluster">
          <nav className="nav-links" aria-label="Primary">
            {NAV_ITEMS.map((item) =>
              item.hasCategories ? (
                <div
                  key={item.path}
                  className="nav-dropdown-wrap"
                  onMouseEnter={() => setProductHover(true)}
                  onMouseLeave={() => setProductHover(false)}
                >
                  <a
                    href={item.path}
                    className={`nav-link nav-link-with-caret ${isActive(item.path) ? 'is-active' : ''}`}
                    onClick={(e) => handleLinkClick(e, item.path)}
                  >
                    <span>{item.label}</span>
                    <ChevronDown size={13} />
                  </a>

                  {productHover && (
                    <div className="nav-white-dropdown" role="menu" aria-label="Equipment Categories">
                      <div className="nav-dropdown-eyebrow">EQUIPMENT CATEGORIES</div>
                      {CATEGORIES.map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          role="menuitem"
                          className="nav-dropdown-item"
                          onClick={() => handleCategoryClick(cat.id)}
                        >
                          {cat.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <a
                  key={item.path}
                  href={item.path}
                  className={`nav-link ${isActive(item.path) ? 'is-active' : ''}`}
                  onClick={(e) => handleLinkClick(e, item.path)}
                >
                  {item.label}
                </a>
              )
            )}
          </nav>

          <div className="nav-icon-edge">
            <a
              href={`https://wa.me/91${COMPANY_INFO.phones[0]}`}
              target="_blank"
              rel="noreferrer"
              className="nav-edge-icon-btn nav-desktop-social"
              aria-label="WhatsApp"
              title="WhatsApp"
            >
              <WhatsAppBrandIcon size={24} />
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="nav-edge-icon-btn nav-desktop-social"
              aria-label="Instagram"
              title="Instagram"
            >
              <InstagramBrandIcon size={24} />
            </a>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              className="nav-edge-icon-btn nav-desktop-social"
              aria-label="Facebook"
              title="Facebook"
            >
              <FacebookBrandIcon size={24} />
            </a>

            <button
              type="button"
              className="mobile-search-toggle-btn"
              aria-label={mobileSearchOpen ? 'Close search bar' : 'Open search bar'}
              aria-expanded={mobileSearchOpen}
              onClick={toggleMobileSearch}
            >
              {mobileSearchOpen ? <X size={18} /> : <Search size={18} />}
            </button>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => {
                setMobileSearchOpen(false);
                setMobileOpen((prev) => !prev);
              }}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-nav-drawer">
          <nav className="container mobile-nav-list" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.path}
                href={item.path}
                className="mobile-nav-link"
                onClick={(e) => handleLinkClick(e, item.path)}
              >
                {item.label}
              </a>
            ))}
            <div className="mobile-cat-pills">
              {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className="mobile-cat-pill"
                  onClick={() => handleCategoryClick(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>
            <div className="mobile-nav-bottom-row">
              <a href={`tel:${COMPANY_INFO.phones[0]}`} className="mobile-nav-phone">
                <Phone size={15} />
                <span className="font-mono">+91 {COMPANY_INFO.phones[0]} / {COMPANY_INFO.phones[1]}</span>
              </a>
              <div className="mobile-nav-socials">
                <a
                  href={`https://wa.me/91${COMPANY_INFO.phones[0]}`}
                  target="_blank"
                  rel="noreferrer"
                  className="nav-edge-icon-btn"
                  aria-label="WhatsApp"
                >
                  <WhatsAppBrandIcon size={22} />
                </a>
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="nav-edge-icon-btn"
                  aria-label="Instagram"
                >
                  <InstagramBrandIcon size={22} />
                </a>
                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="nav-edge-icon-btn"
                  aria-label="Facebook"
                >
                  <FacebookBrandIcon size={22} />
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
