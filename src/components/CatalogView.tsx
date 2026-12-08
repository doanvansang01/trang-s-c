import { RotateCcw, Search } from 'lucide-react';
import {
  CATEGORY_OPTIONS,
  COLLECTIONS,
  MATERIAL_OPTIONS,
  METAL_COLOR_OPTIONS,
  PRODUCTS,
  STYLE_OPTIONS,
} from '../data/catalog';
import { UI_COPY } from '../data/i18n';
import type { CatalogFilters, JewelryProduct, Locale } from '../types/jewelry';
import { filterAndSortProducts } from '../utils/pricing';
import { ProductCard } from './ProductCard';

interface CatalogViewProps {
  locale: Locale;
  filters: CatalogFilters;
  onFiltersChange: (next: CatalogFilters) => void;
  onResetFilters: () => void;
  onSelectProduct: (product: JewelryProduct) => void;
}

export function CatalogView({
  locale,
  filters,
  onFiltersChange,
  onResetFilters,
  onSelectProduct,
}: CatalogViewProps) {
  const copy = UI_COPY[locale];
  const filteredProducts = filterAndSortProducts(PRODUCTS, filters);

  const updateField = <K extends keyof CatalogFilters>(
    key: K,
    value: CatalogFilters[K]
  ) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  return (
    <section className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6">
      <div className="border-b border-[#E7E2DA] pb-8">
        <h1 className="font-display text-3xl font-semibold text-[#1C1917] sm:text-4xl">
          {copy.catalog.title}
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#57534E]">
          {copy.catalog.subtitle}
        </p>
        <p className="mt-2 text-xs text-[#78716C]">{copy.catalog.sampleNotice}</p>
      </div>

      {/* Smart Multi-Facet Filter Bar */}
      <div className="mt-8 border border-[#E7E2DA] bg-white p-5">
        <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-12">
          <div className="md:col-span-4">
            <label htmlFor="catalog-search" className="mb-1 block text-[11px] font-medium text-[#78716C]">
              {locale === 'vi' ? 'Tìm kiếm nhanh' : 'Quick Search'}
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#78716C]" />
              <input
                id="catalog-search"
                type="text"
                value={filters.search}
                onChange={(e) => updateField('search', e.target.value)}
                placeholder={copy.catalog.searchPlaceholder}
                className="w-full rounded-sm border border-[#D6CFC5] bg-[#FAF9F7] py-2 pl-9 pr-3 text-xs text-[#1C1917] placeholder:text-[#78716C] focus:border-[#9A7442] focus:outline-none"
              />
            </div>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="filter-price" className="mb-1 block text-[11px] font-medium text-[#78716C]">
              {copy.catalog.filterPrice}
            </label>
            <select
              id="filter-price"
              value={filters.priceRangeId}
              onChange={(e) =>
                updateField('priceRangeId', e.target.value as CatalogFilters['priceRangeId'])
              }
              className="w-full rounded-sm border border-[#D6CFC5] bg-white px-2.5 py-2 text-xs text-[#1C1917] focus:border-[#9A7442] focus:outline-none"
            >
              <option value="all">{copy.catalog.priceRanges.all}</option>
              <option value="under-20m">{copy.catalog.priceRanges.under20}</option>
              <option value="20m-50m">{copy.catalog.priceRanges.from20to50}</option>
              <option value="50m-100m">{copy.catalog.priceRanges.from50to100}</option>
              <option value="over-100m">{copy.catalog.priceRanges.over100}</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="filter-category" className="mb-1 block text-[11px] font-medium text-[#78716C]">
              {copy.catalog.filterCategory}
            </label>
            <select
              id="filter-category"
              value={filters.categoryId}
              onChange={(e) =>
                updateField('categoryId', e.target.value as CatalogFilters['categoryId'])
              }
              className="w-full rounded-sm border border-[#D6CFC5] bg-white px-2.5 py-2 text-xs text-[#1C1917] focus:border-[#9A7442] focus:outline-none"
            >
              <option value="all">{copy.catalog.allOption}</option>
              {CATEGORY_OPTIONS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label[locale]}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="filter-style" className="mb-1 block text-[11px] font-medium text-[#78716C]">
              {copy.catalog.filterStyle}
            </label>
            <select
              id="filter-style"
              value={filters.styleId}
              onChange={(e) =>
                updateField('styleId', e.target.value as CatalogFilters['styleId'])
              }
              className="w-full rounded-sm border border-[#D6CFC5] bg-white px-2.5 py-2 text-xs text-[#1C1917] focus:border-[#9A7442] focus:outline-none"
            >
              <option value="all">{copy.catalog.allOption}</option>
              {STYLE_OPTIONS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label[locale]}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="filter-sort" className="mb-1 block text-[11px] font-medium text-[#78716C]">
              {copy.catalog.sortLabel}
            </label>
            <select
              id="filter-sort"
              value={filters.sortBy}
              onChange={(e) =>
                updateField('sortBy', e.target.value as CatalogFilters['sortBy'])
              }
              className="w-full rounded-sm border border-[#D6CFC5] bg-white px-2.5 py-2 text-xs text-[#1C1917] focus:border-[#9A7442] focus:outline-none"
            >
              <option value="featured">{copy.catalog.sortOptions.featured}</option>
              <option value="price-asc">{copy.catalog.sortOptions.priceAsc}</option>
              <option value="price-desc">{copy.catalog.sortOptions.priceDesc}</option>
              <option value="newest">{copy.catalog.sortOptions.newest}</option>
            </select>
          </div>
        </div>

        {/* Secondary filter row: Material, Metal Color, Collection + Reset */}
        <div className="mt-4 flex flex-wrap items-end justify-between gap-4 border-t border-[#F0ECE5] pt-4">
          <div className="flex flex-wrap items-center gap-4">
            <div>
              <label htmlFor="filter-material" className="mb-1 block text-[11px] font-medium text-[#78716C]">
                {copy.catalog.filterMaterial}
              </label>
              <select
                id="filter-material"
                value={filters.materialId}
                onChange={(e) =>
                  updateField('materialId', e.target.value as CatalogFilters['materialId'])
                }
                className="rounded-sm border border-[#D6CFC5] bg-white px-2.5 py-1.5 text-xs text-[#1C1917] focus:border-[#9A7442] focus:outline-none"
              >
                <option value="all">{copy.catalog.allOption}</option>
                {MATERIAL_OPTIONS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label[locale]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-metal-color" className="mb-1 block text-[11px] font-medium text-[#78716C]">
                {copy.catalog.filterMetalColor}
              </label>
              <select
                id="filter-metal-color"
                value={filters.metalColorId}
                onChange={(e) =>
                  updateField('metalColorId', e.target.value as CatalogFilters['metalColorId'])
                }
                className="rounded-sm border border-[#D6CFC5] bg-white px-2.5 py-1.5 text-xs text-[#1C1917] focus:border-[#9A7442] focus:outline-none"
              >
                <option value="all">{copy.catalog.allOption}</option>
                {METAL_COLOR_OPTIONS.map((mc) => (
                  <option key={mc.id} value={mc.id}>
                    {mc.label[locale]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-collection" className="mb-1 block text-[11px] font-medium text-[#78716C]">
                {copy.catalog.filterCollection}
              </label>
              <select
                id="filter-collection"
                value={filters.collectionSlug}
                onChange={(e) => updateField('collectionSlug', e.target.value)}
                className="rounded-sm border border-[#D6CFC5] bg-white px-2.5 py-1.5 text-xs text-[#1C1917] focus:border-[#9A7442] focus:outline-none"
              >
                {COLLECTIONS.map((col) => (
                  <option key={col.slug} value={col.slug}>
                    {col.label[locale]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="tabular-nums text-xs text-[#57534E]" data-testid="catalog-count">
              {filteredProducts.length} {copy.catalog.resultsCount}
            </span>
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#D6CFC5] px-3 py-1.5 text-xs font-medium text-[#44403C] transition-colors hover:border-[#1C1917] hover:text-[#1C1917] whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{copy.catalog.resetFilters}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {filteredProducts.length === 0 ? (
        <div className="mt-10 border border-[#E7E2DA] bg-white px-6 py-16 text-center">
          <h3 className="font-display text-2xl font-semibold text-[#1C1917]">
            {copy.catalog.emptyTitle}
          </h3>
          <p className="mt-2 text-sm text-[#57534E]">{copy.catalog.emptyDesc}</p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-6 rounded-sm bg-[#1C1917] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#332E2A]"
          >
            {copy.catalog.resetFilters}
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              locale={locale}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>
      )}
    </section>
  );
}
