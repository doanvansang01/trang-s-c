import { ArrowUpRight } from 'lucide-react';
import { CATEGORY_OPTIONS } from '../data/catalog';
import { UI_COPY } from '../data/i18n';
import type { JewelryProduct, Locale } from '../types/jewelry';
import { calculateDynamicPrice, createDefaultConfig, formatVnd } from '../utils/pricing';
import { buildSingleProductZaloMessage, buildZaloUrlWithMessage } from '../utils/zalo';
import { JewelryImage } from './JewelryImage';

interface ProductCardProps {
  product: JewelryProduct;
  locale: Locale;
  onSelectProduct: (product: JewelryProduct) => void;
}

export function ProductCard({ product, locale, onSelectProduct }: ProductCardProps) {
  const copy = UI_COPY[locale];
  const defaultConfig = createDefaultConfig(product);
  const breakdown = calculateDynamicPrice(product, defaultConfig);
  const categoryLabel =
    CATEGORY_OPTIONS.find((c) => c.id === product.categoryId)?.label[locale] ?? '';
  const zaloHref = buildZaloUrlWithMessage(
    buildSingleProductZaloMessage(product, defaultConfig, breakdown, locale)
  );

  return (
    <article
      className="group flex flex-col justify-between border border-[#E7E2DA] bg-white transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-sm"
      data-testid={`product-card-${product.sku}`}
    >
      <div>
        <button
          type="button"
          onClick={() => onSelectProduct(product)}
          className="block w-full overflow-hidden bg-[#F7F5F2] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7442]"
        >
          <div className="aspect-[4/3] w-full overflow-hidden">
            <JewelryImage
              src={product.images[0]}
              alt={product.name[locale]}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </div>
        </button>

        <div className="p-5">
          {/* Zero-pill clean metadata */}
          <div className="flex items-center gap-2 text-xs text-[#78716C]">
            <span className="font-mono tracking-wide text-[#57534E]">{product.sku}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{categoryLabel}</span>
            {product.isSampleData && (
              <>
                <span aria-hidden="true">·</span>
                <span>{locale === 'vi' ? 'Mẫu' : 'Sample'}</span>
              </>
            )}
          </div>

          <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-[#1C1917]">
            <button
              type="button"
              onClick={() => onSelectProduct(product)}
              className="text-left hover:text-[#7F5E33] transition-colors"
            >
              {product.name[locale]}
            </button>
          </h3>

          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#57534E]">
            {product.shortDesc[locale]}
          </p>
        </div>
      </div>

      <div className="border-t border-[#F0ECE5] px-5 py-4">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-xs text-[#78716C]">{copy.catalog.fromPrice}</span>
          <span className="tabular-nums text-base font-semibold text-[#1C1917]">
            {formatVnd(breakdown.totalPrice, locale)}
          </span>
        </div>

        <div className="mt-3.5 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectProduct(product)}
            className="flex-1 rounded-sm bg-[#1C1917] px-3 py-2 text-center text-xs font-medium text-white transition-colors hover:bg-[#332E2A] whitespace-nowrap"
          >
            {copy.catalog.configureBtn}
          </button>
          <a
            href={zaloHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1 rounded-sm border border-[#D6CFC5] px-3 py-2 text-xs font-medium text-[#1C1917] transition-colors hover:border-[#9A7442] hover:text-[#7F5E33] whitespace-nowrap shrink-0"
          >
            <span>{copy.catalog.zaloQuickBtn}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}
