import { useEffect, useState } from 'react';
import { AboutView } from './components/AboutView';
import { AppointmentView } from './components/AppointmentView';
import { BlogView } from './components/BlogView';
import { CatalogView } from './components/CatalogView';
import { ConsultationCartDrawer } from './components/ConsultationCartDrawer';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { Navbar } from './components/Navbar';
import { ProductDetailView } from './components/ProductDetailView';
import { ReviewsView } from './components/ReviewsView';
import { SupportWidget } from './components/SupportWidget';
import { PRODUCTS } from './data/catalog';
import type {
  AppointmentSubmission,
  BlogArticle,
  CatalogFilters,
  ConsultationCartItem,
  JewelryProduct,
  Locale,
  PageRoute,
  PriceBreakdown,
  ProductConfiguration,
  RingCategoryId,
} from './types/jewelry';

const DEFAULT_FILTERS: CatalogFilters = {
  search: '',
  categoryId: 'all',
  styleId: 'all',
  materialId: 'all',
  metalColorId: 'all',
  collectionSlug: 'all',
  priceRangeId: 'all',
  sortBy: 'featured',
};

const CART_STORAGE_KEY = 'otdq_consultation_cart_v1';
const APPT_STORAGE_KEY = 'otdq_appointments_v1';

export default function App() {
  const [locale, setLocale] = useState<Locale>('vi');
  const [activeRoute, setActiveRoute] = useState<PageRoute>('home');
  const [filters, setFilters] = useState<CatalogFilters>(DEFAULT_FILTERS);
  const [selectedProduct, setSelectedProduct] = useState<JewelryProduct>(PRODUCTS[0]);
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [appointmentInterest, setAppointmentInterest] = useState('');

  const [cartItems, setCartItems] = useState<ConsultationCartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as ConsultationCartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [savedAppointments, setSavedAppointments] = useState<AppointmentSubmission[]>(() => {
    try {
      const raw = localStorage.getItem(APPT_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as AppointmentSubmission[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // ignore storage quota failures
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(APPT_STORAGE_KEY, JSON.stringify(savedAppointments));
    } catch {
      // ignore storage quota failures
    }
  }, [savedAppointments]);

  const navigate = (route: PageRoute) => {
    setActiveRoute(route);
    if (route !== 'blog') {
      setSelectedArticle(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProduct = (product: JewelryProduct) => {
    setSelectedProduct(product);
    navigate('product');
  };

  const handleSelectCategory = (categoryId: RingCategoryId) => {
    setFilters({ ...DEFAULT_FILTERS, categoryId });
    navigate('catalog');
  };

  const handleAddToCart = (
    product: JewelryProduct,
    config: ProductConfiguration,
    breakdown: PriceBreakdown
  ) => {
    const newItem: ConsultationCartItem = {
      itemId: `${product.id}-${Date.now()}`,
      productId: product.id,
      sku: product.sku,
      slug: product.slug,
      productName: product.name,
      image: product.images[0],
      quantity: 1,
      configuration: config,
      breakdown,
    };
    setCartItems((prev) => [...prev, newItem]);
  };

  const handleUpdateQty = (itemId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.itemId === itemId
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.itemId !== itemId));
  };

  const handleBookAppointment = (interestTitle: string) => {
    setAppointmentInterest(interestTitle);
    navigate('appointment');
  };

  const handleAppointmentSaved = (appt: AppointmentSubmission) => {
    setSavedAppointments((prev) => [appt, ...prev]);
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F7] text-[#1C1917]">
      <Navbar
        locale={locale}
        onLocaleChange={setLocale}
        activeRoute={activeRoute}
        onNavigate={navigate}
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">
        {activeRoute === 'home' && (
          <HomeView
            locale={locale}
            onNavigate={navigate}
            onSelectCategory={handleSelectCategory}
            onSelectProduct={handleSelectProduct}
            onSelectArticle={(article) => {
              setSelectedArticle(article);
              navigate('blog');
            }}
          />
        )}

        {activeRoute === 'catalog' && (
          <CatalogView
            locale={locale}
            filters={filters}
            onFiltersChange={setFilters}
            onResetFilters={() => setFilters(DEFAULT_FILTERS)}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {activeRoute === 'product' && (
          <ProductDetailView
            product={selectedProduct}
            locale={locale}
            onBackToCatalog={() => navigate('catalog')}
            onAddToCart={handleAddToCart}
            onBookAppointment={handleBookAppointment}
          />
        )}

        {activeRoute === 'about' && (
          <AboutView locale={locale} onNavigate={navigate} />
        )}

        {activeRoute === 'blog' && (
          <BlogView
            locale={locale}
            selectedArticle={selectedArticle}
            onSelectArticle={setSelectedArticle}
          />
        )}

        {activeRoute === 'reviews' && <ReviewsView locale={locale} />}

        {activeRoute === 'appointment' && (
          <AppointmentView
            locale={locale}
            initialInterest={appointmentInterest}
            onAppointmentSaved={handleAppointmentSaved}
            savedAppointments={savedAppointments}
          />
        )}
      </main>

      <Footer locale={locale} onNavigate={navigate} />

      <ConsultationCartDrawer
        open={cartOpen}
        locale={locale}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onBrowseCatalog={() => navigate('catalog')}
        onBookWithCart={handleBookAppointment}
      />

      <SupportWidget locale={locale} />
    </div>
  );
}
