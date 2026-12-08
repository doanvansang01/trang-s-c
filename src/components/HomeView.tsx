import { ArrowRight, Star } from 'lucide-react';
import {
  BLOG_ARTICLES,
  BRAND_INFO,
  CATEGORY_OPTIONS,
  CUSTOMER_REVIEWS,
  PRODUCTS,
} from '../data/catalog';
import { UI_COPY } from '../data/i18n';
import type {
  BlogArticle,
  JewelryProduct,
  Locale,
  PageRoute,
  RingCategoryId,
} from '../types/jewelry';
import { JewelryImage } from './JewelryImage';
import { ProductCard } from './ProductCard';

interface HomeViewProps {
  locale: Locale;
  onNavigate: (route: PageRoute) => void;
  onSelectCategory: (categoryId: RingCategoryId) => void;
  onSelectProduct: (product: JewelryProduct) => void;
  onSelectArticle: (article: BlogArticle) => void;
}

export function HomeView({
  locale,
  onNavigate,
  onSelectCategory,
  onSelectProduct,
  onSelectArticle,
}: HomeViewProps) {
  const copy = UI_COPY[locale];
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 6);
  const featuredReviews = CUSTOMER_REVIEWS.slice(0, 3);
  const featuredArticles = BLOG_ARTICLES.slice(0, 3);

  const categoryVisuals: { id: RingCategoryId; image: string; countLabel: string }[] = [
    {
      id: 'engagement',
      image: '/src/assets/images/ring_solitaire_white_1796721517189.jpg',
      countLabel: locale === 'vi' ? 'GIA & CVD Solitaire / Halo' : 'GIA & CVD Solitaire / Halo',
    },
    {
      id: 'wedding',
      image: '/src/assets/images/ring_wedding_pair_1796721517921.jpg',
      countLabel: locale === 'vi' ? 'Cặp nhẫn đôi PT950 & 18K' : 'PT950 & 18K Wedding Pairs',
    },
    {
      id: 'fashion',
      image: '/src/assets/images/ring_halo_rose_1796721516539.jpg',
      countLabel: locale === 'vi' ? 'Thiết kế Halo & Emerald' : 'Halo & Emerald Editions',
    },
    {
      id: 'mens',
      image: '/src/assets/images/ring_royal_emerald_1796721517262.jpg',
      countLabel: locale === 'vi' ? 'Nhẫn nam Signet chế tác riêng' : "Bespoke Men's Signet",
    },
  ];

  return (
    <div>
      {/* 1. Storefront Hero Split */}
      <section className="border-b border-[#E7E2DA] bg-[#FAF9F7]">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-center px-4 py-14 sm:px-6 lg:col-span-5 lg:py-24 lg:pr-12">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#7F5E33]">
              {copy.home.kicker}
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.12] text-[#1C1917] text-balance sm:text-5xl">
              {copy.home.heroTitle}
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#57534E]">
              {copy.home.heroSubtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('catalog')}
                className="inline-flex items-center gap-2 rounded-sm bg-[#1C1917] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#332E2A] whitespace-nowrap"
              >
                <span>{copy.home.heroCtaPrimary}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('appointment')}
                className="inline-flex items-center rounded-sm border border-[#D6CFC5] bg-white px-6 py-3 text-sm font-medium text-[#1C1917] transition-colors hover:border-[#9A7442] hover:text-[#7F5E33] whitespace-nowrap"
              >
                {copy.home.heroCtaSecondary}
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#EFECE6] lg:h-full lg:aspect-auto">
              <JewelryImage
                src="/src/assets/images/hero_diamond_ring_1796721516207.jpg"
                alt={copy.home.heroTitle}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Categories Strip */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-semibold text-[#1C1917]">
              {copy.home.categoriesHeading}
            </h2>
            <p className="mt-1.5 text-sm text-[#57534E]">{copy.home.categoriesSub}</p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categoryVisuals.map((cat) => {
            const label = CATEGORY_OPTIONS.find((c) => c.id === cat.id)?.label[locale] ?? '';
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className="group border border-[#E7E2DA] bg-white text-left transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7442]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F7F5F2]">
                  <JewelryImage
                    src={cat.image}
                    alt={label}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-4">
                  <div className="font-display text-xl font-semibold text-[#1C1917] group-hover:text-[#7F5E33]">
                    {label}
                  </div>
                  <div className="mt-1 text-xs text-[#78716C]">{cat.countLabel}</div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Signature Wedding & Diamond Rings */}
      <section className="border-y border-[#E7E2DA] bg-[#F7F5F1]">
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-3xl font-semibold text-[#1C1917]">
                {copy.home.featuredHeading}
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-[#57534E]">
                {copy.home.featuredSub}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('catalog')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#7F5E33] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>{copy.home.viewAllCatalog}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                locale={locale}
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Atelier Craftsmanship + Adjacent Reviews & Journal */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="aspect-[16/9] w-full overflow-hidden border border-[#E7E2DA] bg-[#EFECE6] lg:h-full lg:aspect-auto">
              <JewelryImage
                src="/src/assets/images/atelier_craftsmanship_1796721517332.jpg"
                alt={copy.home.atelierHeading}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-6 lg:pl-6">
            <h2 className="font-display text-3xl font-semibold text-[#1C1917] text-balance">
              {copy.home.atelierHeading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#57534E] sm:text-base">
              {copy.home.atelierBody}
            </p>

            <div className="mt-6 grid grid-cols-3 gap-4 border-y border-[#E7E2DA] py-5">
              <div>
                <div className="tabular-nums font-display text-2xl font-semibold text-[#1C1917]">
                  GIA / IGI
                </div>
                <div className="mt-1 text-xs text-[#78716C]">
                  {locale === 'vi' ? 'Kiểm định quốc tế' : 'Global Certification'}
                </div>
              </div>
              <div>
                <div className="tabular-nums font-display text-2xl font-semibold text-[#1C1917]">
                  PT950 · 18K
                </div>
                <div className="mt-1 text-xs text-[#78716C]">
                  {locale === 'vi' ? 'Chuẩn tuổi vàng & bạch kim' : 'Verified Alloy Purity'}
                </div>
              </div>
              <div>
                <div className="tabular-nums font-display text-2xl font-semibold text-[#1C1917]">
                  2D / 3D
                </div>
                <div className="mt-1 text-xs text-[#78716C]">
                  {locale === 'vi' ? 'Chế tác theo ni tay' : 'Bespoke CAD Crafting'}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="rounded-sm border border-[#1C1917] px-5 py-2.5 text-sm font-medium text-[#1C1917] transition-colors hover:bg-[#1C1917] hover:text-white whitespace-nowrap"
              >
                {copy.home.atelierCta}
              </button>
              <a
                href={BRAND_INFO.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-[#7F5E33] hover:underline underline-offset-4 whitespace-nowrap"
              >
                {copy.home.consultBannerBtn}
              </a>
            </div>
          </div>
        </div>

        {/* Client Stories & Knowledge Preview */}
        <div className="mt-16 grid grid-cols-1 gap-12 border-t border-[#E7E2DA] pt-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-display text-2xl font-semibold text-[#1C1917]">
                {copy.home.proofHeading}
              </h3>
              <button
                type="button"
                onClick={() => onNavigate('reviews')}
                className="text-xs font-medium text-[#7F5E33] hover:underline underline-offset-4 whitespace-nowrap"
              >
                {copy.nav.reviews}
              </button>
            </div>
            <p className="mt-1 text-xs text-[#78716C]">{copy.home.proofSub}</p>

            <div className="mt-6 divide-y divide-[#E7E2DA] border-t border-b border-[#E7E2DA]">
              {featuredReviews.map((review) => (
                <div key={review.id} className="py-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#1C1917]">
                      {review.customerName}
                    </span>
                    <div className="flex items-center gap-0.5 text-[#9A7442]" aria-label={`${review.rating} stars`}>
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#57534E]">
                    “{review.comment[locale]}”
                  </p>
                  <div className="mt-2 text-[11px] text-[#78716C]">
                    {review.productSku} · {review.location} · {review.verifiedLabel[locale]}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-display text-2xl font-semibold text-[#1C1917]">
                {copy.home.blogHeading}
              </h3>
              <button
                type="button"
                onClick={() => onNavigate('blog')}
                className="text-xs font-medium text-[#7F5E33] hover:underline underline-offset-4 whitespace-nowrap"
              >
                {copy.home.blogCta}
              </button>
            </div>
            <p className="mt-1 text-xs text-[#78716C]">
              {locale === 'vi'
                ? 'Hướng dẫn chọn 4Cs, chất liệu và bảo dưỡng trang sức'
                : 'Guides on 4Cs grading, alloys, and jewelry care'}
            </p>

            <div className="mt-6 divide-y divide-[#E7E2DA] border-t border-b border-[#E7E2DA]">
              {featuredArticles.map((art) => (
                <button
                  key={art.id}
                  type="button"
                  onClick={() => onSelectArticle(art)}
                  className="block w-full py-5 text-left transition-colors hover:bg-[#F7F5F1]/60"
                >
                  <div className="text-[11px] text-[#78716C]">
                    {art.publishedAt} · {art.readMinutes} {copy.blog.minRead}
                  </div>
                  <div className="mt-1.5 font-display text-lg font-semibold text-[#1C1917]">
                    {art.title[locale]}
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-[#57534E]">
                    {art.excerpt[locale]}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Consultation Strip */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-[#E7E2DA] bg-[#F3F0EB] p-8 md:flex-row md:items-center">
          <div>
            <h3 className="font-display text-2xl font-semibold text-[#1C1917]">
              {copy.home.consultBannerTitle}
            </h3>
            <p className="mt-1.5 max-w-xl text-sm text-[#57534E]">
              {copy.home.consultBannerDesc}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={BRAND_INFO.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm bg-[#1C1917] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#332E2A] whitespace-nowrap"
            >
              {copy.home.consultBannerBtn}
            </a>
            <button
              type="button"
              onClick={() => onNavigate('appointment')}
              className="rounded-sm border border-[#1C1917] bg-white px-5 py-3 text-sm font-medium text-[#1C1917] transition-colors hover:bg-[#FAF9F7] whitespace-nowrap"
            >
              {copy.topBar.bookLink}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
