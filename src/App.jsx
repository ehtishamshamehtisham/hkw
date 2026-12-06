import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EQUIPMENT_LIST } from './data/equipmentCatalog';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandIntroduction from './components/BrandIntroduction';
import SignatureEquipment from './components/SignatureEquipment';
import Capabilities from './components/Capabilities';
import KitchenSectors from './components/KitchenSectors';
import ClientReviews from './components/ClientReviews';
import FaqSection from './components/FaqSection';
import ConsultationCTA from './components/ConsultationCTA';
import Footer from './components/Footer';
import AboutPage from './components/AboutPage';
import ServicesPage from './components/ServicesPage';
import ContactPage from './components/ContactPage';
import CatalogPage from './components/CatalogPage';
import PrivacyPolicyPage from './components/PrivacyPolicyPage';
import ProductDetailPage from './components/ProductDetailPage';
import QuoteDrawer from './components/QuoteDrawer';
import ChatWidget from './components/ChatWidget';
import CookieBanner from './components/CookieBanner';
import ScrollToTopButton from './components/ScrollToTopButton';

gsap.registerPlugin(ScrollTrigger);

function parseRoute(pathname) {
  if (pathname === '/about') {
    return { page: 'about', productId: null };
  }
  if (pathname === '/services') {
    return { page: 'services', productId: null };
  }
  if (pathname === '/catalog') {
    return { page: 'catalog', productId: null };
  }
  if (pathname === '/gallery') {
    return { page: 'gallery', productId: null };
  }
  if (pathname === '/contact') {
    return { page: 'contact', productId: null };
  }
  if (pathname === '/privacy') {
    return { page: 'privacy', productId: null };
  }
  if (pathname.startsWith('/product/')) {
    const id = pathname.replace('/product/', '').trim();
    const exists = EQUIPMENT_LIST.some((item) => item.id === id);
    if (exists) {
      return { page: 'product', productId: id };
    }
  }
  return { page: 'home', productId: null };
}

export default function App() {
  const { scrollTo, scrollToTop, refreshScroll } = useSmoothScroll();
  const [quoteItems, setQuoteItems] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [route, setRoute] = useState(() => parseRoute(window.location.pathname));
  const [prevPage, setPrevPage] = useState('home');
  const progressRef = useRef(null);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname));
      scrollToTop(true);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [scrollToTop]);

  useEffect(() => {
    refreshScroll();
  }, [route, refreshScroll]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !progressRef.current) return undefined;

    const tween = gsap.to(progressRef.current, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.2,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [route]);

  const navigateToPath = useCallback(
    (path) => {
      if (window.location.pathname !== path) {
        window.history.pushState({}, '', path);
      }
      setRoute(parseRoute(path));
      scrollToTop(true);
    },
    [scrollToTop]
  );

  const openCatalogPage = useCallback((category = 'all') => {
    setActiveCategory(category);
    navigateToPath('/catalog');
  }, [navigateToPath]);

  const openProductPage = useCallback(
    (product) => {
      setPrevPage(route.page === 'catalog' ? 'catalog' : 'home');
      const nextUrl = `/product/${product.id}`;
      if (window.location.pathname !== nextUrl) {
        window.history.pushState({}, '', nextUrl);
      }
      setRoute({ page: 'product', productId: product.id });
      window.scrollTo(0, 0);
    },
    [route.page]
  );

  const handleNavigateSection = useCallback(
    (selector) => {
      if (route.page !== 'home') {
        window.history.pushState({}, '', '/');
        setRoute({ page: 'home', productId: null });
        setTimeout(() => {
          if (selector === '#hero') {
            window.scrollTo(0, 0);
          } else {
            scrollTo(selector);
          }
        }, 60);
        return;
      }
      scrollTo(selector);
    },
    [route.page, scrollTo]
  );

  const handleBackFromProduct = useCallback(() => {
    if (prevPage === 'catalog') {
      openCatalogPage();
    } else {
      handleNavigateSection('#signature');
    }
  }, [prevPage, openCatalogPage, handleNavigateSection]);

  const selectedProduct = useMemo(
    () =>
      route.productId
        ? EQUIPMENT_LIST.find((item) => item.id === route.productId) || null
        : null,
    [route.productId]
  );

  const quoteIds = useMemo(() => new Set(quoteItems.map((i) => i.id)), [quoteItems]);

  const handleToggleQuote = (product) => {
    setQuoteItems((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const handleUpdateQty = (id, nextQty) => {
    if (nextQty <= 0) {
      setQuoteItems((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    setQuoteItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: nextQty } : item))
    );
  };

  const handleRemoveItem = (id) => {
    setQuoteItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <>
      <div className="scroll-progress-track" aria-hidden="true">
        <div ref={progressRef} className="scroll-progress-fill" />
      </div>

      {/* 01 Navbar */}
      <Navbar
        currentPage={route.page}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onNavigatePage={(path) => {
          if (path === '/catalog') {
            setActiveCategory('all');
          }
          navigateToPath(path);
        }}
        onSelectCategory={openCatalogPage}
        onSelectProduct={openProductPage}
      />

      {route.page === 'product' && selectedProduct ? (
        <main>
          <ProductDetailPage
            product={selectedProduct}
            quoteIds={quoteIds}
            onToggleQuote={handleToggleQuote}
            onOpenProduct={openProductPage}
            onBack={handleBackFromProduct}
          />
        </main>
      ) : route.page === 'catalog' ? (
        <main>
          <CatalogPage
            searchTerm={searchTerm}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onResetSearch={() => setSearchTerm('')}
            quoteIds={quoteIds}
            onToggleQuote={handleToggleQuote}
            onOpenProduct={openProductPage}
          />
        </main>
      ) : route.page === 'about' ? (
        <main>
          <AboutPage onExploreCatalog={() => openCatalogPage('all')} />
        </main>
      ) : route.page === 'services' ? (
        <main>
          <ServicesPage onExploreCatalog={() => openCatalogPage('all')} />
        </main>
      ) : route.page === 'contact' ? (
        <main>
          <ContactPage onOpenQuote={() => setDrawerOpen(true)} />
        </main>
      ) : route.page === 'privacy' ? (
        <main>
          <PrivacyPolicyPage onBackHome={() => navigateToPath('/')} />
        </main>
      ) : (
        <main>
          {/* 02 Cinematic Hero */}
          <Hero
            onExploreCatalog={() => openCatalogPage('all')}
            onOpenQuote={() => scrollTo('#consultation')}
          />

          {/* Petrol Teal -> Warm Porcelain transition */}
          <svg
            className="section-wave-divider"
            viewBox="0 0 1440 52"
            preserveAspectRatio="none"
            aria-hidden="true"
            style={{ backgroundColor: 'var(--teal)' }}
          >
            <path d="M0,12 C360,52 1080,0 1440,34 L1440,52 L0,52 Z" fill="#FFFFFF" />
          </svg>

          {/* 03 Signature Equipment (6 flagship models) */}
          <SignatureEquipment
            quoteIds={quoteIds}
            onToggleQuote={handleToggleQuote}
            onExploreCatalog={() => openCatalogPage('all')}
            onOpenProduct={openProductPage}
          />

          {/* Warm Porcelain -> Petrol Teal transition */}
          <svg
            className="section-wave-divider"
            viewBox="0 0 1440 52"
            preserveAspectRatio="none"
            aria-hidden="true"
            style={{ backgroundColor: 'var(--porcelain)' }}
          >
            <path d="M0,34 C420,0 1020,52 1440,14 L1440,52 L0,52 Z" fill="#123C3A" />
          </svg>

          {/* 04 Turnkey Engineering */}
          <Capabilities />

          {/* Kitchens We Engineer (8 Formats) */}
          <KitchenSectors onExploreCatalog={() => openCatalogPage('all')} />

          {/* Petrol Teal -> Warm Porcelain transition */}
          <svg
            className="section-wave-divider"
            viewBox="0 0 1440 52"
            preserveAspectRatio="none"
            aria-hidden="true"
            style={{ backgroundColor: 'var(--teal)' }}
          >
            <path d="M0,12 C360,52 1080,0 1440,34 L1440,52 L0,52 Z" fill="#FFFFFF" />
          </svg>

          {/* 05 Brand Introduction (About) */}
          <BrandIntroduction />

          {/* 06 Client Reviews */}
          <ClientReviews />

          {/* 07 FAQ */}
          <FaqSection />

          {/* Warm Porcelain -> Petrol Teal transition */}
          <svg
            className="section-wave-divider"
            viewBox="0 0 1440 52"
            preserveAspectRatio="none"
            aria-hidden="true"
            style={{ backgroundColor: 'var(--porcelain)' }}
          >
            <path d="M0,34 C420,0 1020,52 1440,14 L1440,52 L0,52 Z" fill="#123C3A" />
          </svg>

          {/* 09 Consultation CTA */}
          <ConsultationCTA onOpenQuote={() => setDrawerOpen(true)} />
        </main>
      )}

      {/* Footer */}
      <Footer onOpenPrivacy={() => navigateToPath('/privacy')} />

      <CookieBanner onOpenPrivacy={() => navigateToPath('/privacy')} />

      <QuoteDrawer
        isOpen={drawerOpen}
        items={quoteItems}
        onClose={() => setDrawerOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClear={() => setQuoteItems([])}
      />

      <ChatWidget onOpenProduct={openProductPage} />

      <ScrollToTopButton onScrollTop={() => scrollToTop(false)} />
    </>
  );
}
