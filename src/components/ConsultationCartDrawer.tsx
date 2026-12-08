import { ArrowUpRight, Minus, Plus, Trash2, X } from 'lucide-react';
import { UI_COPY } from '../data/i18n';
import type { ConsultationCartItem, Locale } from '../types/jewelry';
import { formatVnd } from '../utils/pricing';
import {
  buildCartZaloMessage,
  buildMessengerFallbackUrl,
  buildZaloUrlWithMessage,
  formatConfigurationSummary,
} from '../utils/zalo';
import { JewelryImage } from './JewelryImage';

interface ConsultationCartDrawerProps {
  open: boolean;
  locale: Locale;
  items: ConsultationCartItem[];
  onClose: () => void;
  onUpdateQty: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onBrowseCatalog: () => void;
  onBookWithCart: (summary: string) => void;
}

export function ConsultationCartDrawer({
  open,
  locale,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onBrowseCatalog,
  onBookWithCart,
}: ConsultationCartDrawerProps) {
  if (!open) return null;

  const copy = UI_COPY[locale];
  const subtotal = items.reduce(
    (sum, item) => sum + item.breakdown.totalPrice * item.quantity,
    0
  );
  const cartMessage = buildCartZaloMessage(items, locale);
  const zaloHref = buildZaloUrlWithMessage(cartMessage);
  const messengerHref = buildMessengerFallbackUrl(cartMessage);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <div className="flex h-full w-full max-w-lg flex-col border-l border-[#E7E2DA] bg-[#FAF9F7] shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-[#E7E2DA] bg-white px-6 py-5">
          <div>
            <h2
              id="cart-drawer-title"
              className="font-display text-2xl font-semibold text-[#1C1917]"
            >
              {copy.cart.title}
            </h2>
            <p className="mt-1 text-xs text-[#57534E]">{copy.cart.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={locale === 'vi' ? 'Đóng giỏ tư vấn' : 'Close consultation bag'}
            className="rounded-sm p-1.5 text-[#57534E] hover:bg-[#F3F0EB] hover:text-[#1C1917]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="py-16 text-center">
              <h3 className="font-display text-2xl font-semibold text-[#1C1917]">
                {copy.cart.emptyTitle}
              </h3>
              <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-[#57534E]">
                {copy.cart.emptyDesc}
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseCatalog();
                }}
                className="mt-6 rounded-sm bg-[#1C1917] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#332E2A]"
              >
                {copy.cart.browseBtn}
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#E7E2DA]">
              {items.map((item) => (
                <div key={item.itemId} className="py-5 first:pt-0">
                  <div className="flex gap-4">
                    <div className="h-20 w-24 shrink-0 overflow-hidden border border-[#E7E2DA] bg-white">
                      <JewelryImage
                        src={item.image}
                        alt={item.productName[locale]}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] font-mono text-[#78716C]">
                        {item.sku}
                      </div>
                      <h3 className="font-display text-lg font-semibold leading-snug text-[#1C1917]">
                        {item.productName[locale]}
                      </h3>
                      <p className="mt-1 text-[11px] leading-relaxed text-[#57534E]">
                        {formatConfigurationSummary(item.configuration, locale)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-4">
                    <div className="inline-flex items-center border border-[#D6CFC5] bg-white">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.itemId, -1)}
                        aria-label={`Decrease quantity for ${item.productName[locale]}`}
                        className="p-1.5 text-[#57534E] hover:text-[#1C1917]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="tabular-nums px-3 text-xs font-semibold text-[#1C1917]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.itemId, 1)}
                        aria-label={`Increase quantity for ${item.productName[locale]}`}
                        className="p-1.5 text-[#57534E] hover:text-[#1C1917]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="tabular-nums text-sm font-semibold text-[#1C1917]">
                        {formatVnd(item.breakdown.totalPrice * item.quantity, locale)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.itemId)}
                        aria-label={`${copy.cart.removeBtn} ${item.productName[locale]}`}
                        className="inline-flex items-center gap-1 text-xs text-[#78716C] hover:text-red-700"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>{copy.cart.removeBtn}</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#E7E2DA] bg-white px-6 py-5">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-medium text-[#57534E]">
                {copy.cart.subtotalLabel}
              </span>
              <span className="tabular-nums font-display text-2xl font-semibold text-[#1C1917]">
                {formatVnd(subtotal, locale)}
              </span>
            </div>

            <p className="mt-2 text-[11px] leading-relaxed text-[#78716C]">
              {copy.cart.noOnlinePaymentNote}
            </p>

            <div className="mt-4 space-y-2.5">
              <a
                href={zaloHref}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="cart-zalo-submit"
                className="flex w-full items-center justify-center gap-2 rounded-sm bg-[#1C1917] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#332E2A]"
              >
                <span>{copy.cart.sendAllZalo}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={messengerHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center rounded-sm border border-[#D6CFC5] px-3 py-2 text-xs font-medium text-[#44403C] hover:border-[#1C1917] hover:text-[#1C1917]"
                >
                  {copy.cart.sendMessenger}
                </a>
                <button
                  type="button"
                  onClick={() => {
                    const summary = items
                      .map((i) => `${i.productName[locale]} (${i.sku}) x${i.quantity}`)
                      .join(', ');
                    onClose();
                    onBookWithCart(summary);
                  }}
                  className="rounded-sm border border-[#D6CFC5] px-3 py-2 text-xs font-medium text-[#44403C] hover:border-[#1C1917] hover:text-[#1C1917]"
                >
                  {copy.cart.bookWithCart}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
