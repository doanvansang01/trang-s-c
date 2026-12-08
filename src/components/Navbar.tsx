import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { BRAND_INFO } from '../data/catalog';
import { UI_COPY } from '../data/i18n';
import type { Locale, PageRoute } from '../types/jewelry';

interface NavbarProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export function Navbar({
  locale,
  onLocaleChange,
  activeRoute,
  onNavigate,
  cartCount,
  onOpenCart,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const copy = UI_COPY[locale];

  const navItems: { route: PageRoute; label: string }[] = [
    { route: 'home', label: copy.nav.home },
    { route: 'catalog', label: copy.nav.catalog },
    { route: 'about', label: copy.nav.about },
    { route: 'blog', label: copy.nav.blog },
    { route: 'reviews', label: copy.nav.reviews },
  ];

  const handleNavClick = (route: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <>
      {/* Slim non-sticky utility bar (36px) */}
      <div className="border-b border-[#E7E2DA] bg-[#F3F0EB] text-[#57534E]">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-4 py-1.5 text-xs sm:px-6">
          <span className="truncate pr-4">{copy.topBar.notice}</span>
          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => handleNavClick('appointment')}
              className="hidden sm:inline-block font-medium text-[#1C1917] underline-offset-4 hover:underline whitespace-nowrap shrink-0"
            >
              {copy.topBar.bookLink}
            </button>
            <div className="flex items-center gap-1.5 whitespace-nowrap shrink-0" role="group" aria-label="Language switch">
              <button
                type="button"
                onClick={() => onLocaleChange('vi')}
                aria-pressed={locale === 'vi'}
                className={`px-1.5 py-0.5 text-xs transition-colors whitespace-nowrap shrink-0 ${
                  locale === 'vi'
                    ? 'font-semibold text-[#1C1917] underline underline-offset-4'
                    : 'text-[#78716C] hover:text-[#1C1917]'
                }`}
              >
                VI
              </button>
              <span aria-hidden="true" className="text-[#D6CFC5]">/</span>
              <button
                type="button"
                onClick={() => onLocaleChange('en')}
                aria-pressed={locale === 'en'}
                className={`px-1.5 py-0.5 text-xs transition-colors whitespace-nowrap shrink-0 ${
                  locale === 'en'
                    ? 'font-semibold text-[#1C1917] underline underline-offset-4'
                    : 'text-[#78716C] hover:text-[#1C1917]'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky 3-Zone Header */}
      <header className="sticky top-0 z-40 border-b border-[#E7E2DA] bg-[#FAF9F7]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-3 px-4 py-3 sm:gap-8 sm:px-6 sm:py-3.5">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="font-display text-lg font-semibold tracking-[0.08em] text-[#1C1917] whitespace-nowrap shrink-0 sm:text-2xl sm:tracking-[0.12em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7442]"
          >
            {BRAND_INFO.shortMark}
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label={locale === 'vi' ? 'Điều hướng chính' : 'Primary Navigation'}
            className="hidden lg:flex items-center gap-7"
          >
            {navItems.map((item) => {
              const isActive =
                activeRoute === item.route ||
                (activeRoute === 'product' && item.route === 'catalog');
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNavClick(item.route)}
                  className={`text-sm transition-colors whitespace-nowrap shrink-0 underline-offset-8 hover:text-[#1C1917] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7442] ${
                    isActive
                      ? 'font-semibold text-[#1C1917] underline decoration-[#9A7442] decoration-2'
                      : 'font-medium text-[#57534E] hover:underline hover:decoration-[#D6CFC5]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action + mobile menu toggle */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`${copy.nav.cartBtn} (${cartCount})`}
              className="inline-flex items-center gap-1.5 rounded-sm bg-[#1C1917] px-3 py-2 text-xs font-medium tracking-wide text-white transition-colors hover:bg-[#332E2A] whitespace-nowrap shrink-0 sm:gap-2 sm:px-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7442]"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>{copy.nav.cartBtn}</span>
              <span className="tabular-nums font-mono text-[11px] text-[#E6D3B3]" data-testid="cart-count">
                ({cartCount})
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#E7E2DA] text-[#1C1917] lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="border-t border-[#E7E2DA] bg-[#FAF9F7] px-4 py-4 lg:hidden">
            <nav className="flex flex-col gap-3">
              {navItems.map((item) => (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNavClick(item.route)}
                  className={`py-2 text-left text-sm ${
                    activeRoute === item.route
                      ? 'font-semibold text-[#1C1917]'
                      : 'text-[#57534E]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleNavClick('appointment')}
                className="mt-1 border-t border-[#E7E2DA] pt-3 text-left text-sm font-semibold text-[#7F5E33]"
              >
                {copy.topBar.bookLink}
              </button>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
