import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Check,
  Ruler,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import {
  CATEGORY_OPTIONS,
  DIAMOND_CLARITY_OPTIONS,
  DIAMOND_COLOR_OPTIONS,
  DIAMOND_LAB_OPTIONS,
  DIAMOND_SIZE_OPTIONS,
  MATERIAL_OPTIONS,
  METAL_COLOR_OPTIONS,
  PRONG_HEIGHT_OPTIONS,
  RING_SIZES,
  SIDE_STONE_OPTIONS,
  STYLE_OPTIONS,
} from '../data/catalog';
import { UI_COPY } from '../data/i18n';
import type {
  JewelryProduct,
  Locale,
  PriceBreakdown,
  ProductConfiguration,
} from '../types/jewelry';
import {
  calculateDynamicPrice,
  createDefaultConfig,
  formatVnd,
} from '../utils/pricing';
import {
  buildMessengerFallbackUrl,
  buildProductShareUrl,
  buildSingleProductZaloMessage,
  buildZaloUrlWithMessage,
} from '../utils/zalo';
import { JewelryImage } from './JewelryImage';
import { SizeGuideModal } from './SizeGuideModal';

interface ProductDetailViewProps {
  product: JewelryProduct;
  locale: Locale;
  onBackToCatalog: () => void;
  onAddToCart: (
    product: JewelryProduct,
    config: ProductConfiguration,
    breakdown: PriceBreakdown
  ) => void;
  onBookAppointment: (productTitle: string) => void;
}

export function ProductDetailView({
  product,
  locale,
  onBackToCatalog,
  onAddToCart,
  onBookAppointment,
}: ProductDetailViewProps) {
  const copy = UI_COPY[locale];
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [config, setConfig] = useState<ProductConfiguration>(() =>
    createDefaultConfig(product)
  );
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setSelectedImageIdx(0);
    setConfig(createDefaultConfig(product));
    setJustAdded(false);
  }, [product]);

  const breakdown = calculateDynamicPrice(product, config);
  const shareUrl = buildProductShareUrl(product.slug);
  const zaloMessage = buildSingleProductZaloMessage(
    product,
    config,
    breakdown,
    locale
  );
  const zaloUrl = buildZaloUrlWithMessage(zaloMessage);
  const messengerUrl = buildMessengerFallbackUrl(zaloMessage);

  const handleAddToCart = () => {
    onAddToCart(product, config, breakdown);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 2400);
  };

  return (
    <section className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
      <button
        type="button"
        onClick={onBackToCatalog}
        className="inline-flex items-center gap-2 text-xs font-medium text-[#57534E] hover:text-[#1C1917]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{copy.pdp.backToCatalog}</span>
      </button>

      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left Sticky Gallery + Heritage Notes */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <div className="aspect-[4/3] w-full overflow-hidden border border-[#E7E2DA] bg-[#F7F5F2]">
              <JewelryImage
                src={product.images[selectedImageIdx] ?? product.images[0]}
                alt={product.name[locale]}
                className="h-full w-full object-cover"
              />
            </div>

            {product.images.length > 1 && (
              <div className="mt-3 grid grid-cols-4 gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    aria-label={`${product.name[locale]} view ${idx + 1}`}
                    className={`aspect-[4/3] overflow-hidden border bg-[#F7F5F2] transition-opacity ${
                      selectedImageIdx === idx
                        ? 'border-[#1C1917] opacity-100'
                        : 'border-[#E7E2DA] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <JewelryImage
                      src={img}
                      alt={`${product.name[locale]} thumbnail ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            <div className="mt-6 space-y-4 border-t border-[#E7E2DA] pt-5 text-xs leading-relaxed text-[#57534E]">
              <p>{product.craftStory[locale]}</p>
              <div className="flex items-start gap-2.5 text-[#44403C]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7442]" />
                <span>{product.certificateNote[locale]}</span>
              </div>
              <div className="text-[11px] text-[#78716C]">
                <span>{locale === 'vi' ? 'Bản đai tiêu chuẩn' : 'Standard Band Width'}: {product.bandWidthMm}</span>
                <span aria-hidden="true"> · </span>
                <span>URL: {shareUrl}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Contiguous Configurator & Dynamic Price Calculator */}
        <div className="lg:col-span-7">
          <div className="border border-[#E7E2DA] bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#78716C]">
              <span className="font-mono font-medium text-[#1C1917]">{product.sku}</span>
              <span aria-hidden="true">·</span>
              <span>{product.collection[locale]}</span>
              {product.isSampleData && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{copy.pdp.sampleTag}</span>
                </>
              )}
            </div>

            <h1 className="mt-2 font-display text-3xl font-semibold leading-tight text-[#1C1917] sm:text-4xl">
              {product.name[locale]}
            </h1>
            <p className="mt-2 text-sm text-[#57534E]">{product.shortDesc[locale]}</p>

            {/* Dynamic Total Price Header + Primary Actions */}
            <div className="mt-6 border-y border-[#E7E2DA] bg-[#FAF9F7] p-5">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <div className="text-xs font-medium text-[#78716C]">
                    {copy.pdp.totalEstimated}
                  </div>
                  <div
                    className="tabular-nums mt-1 font-display text-3xl font-semibold text-[#1C1917] sm:text-4xl"
                    data-testid="pdp-total-price"
                  >
                    {formatVnd(breakdown.totalPrice, locale)}
                  </div>
                  <p className="mt-1 text-[11px] text-[#78716C]">{copy.pdp.priceNote}</p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onBookAppointment(`${product.name[locale]} (${product.sku})`)
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#1C1917] bg-white px-4 py-2.5 text-xs font-semibold text-[#1C1917] transition-colors hover:bg-[#1C1917] hover:text-white whitespace-nowrap shrink-0"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{copy.pdp.bookConsultBtn}</span>
                </button>
              </div>
            </div>

            {/* 7 Tierra-Style Configurator Attribute Groups */}
            <div className="mt-8 space-y-7">
              {/* 1. Material */}
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#1C1917]">
                  {copy.pdp.step1Material}
                </h2>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {MATERIAL_OPTIONS.map((mat) => {
                    const active = config.materialId === mat.id;
                    return (
                      <button
                        key={mat.id}
                        type="button"
                        onClick={() =>
                          setConfig((prev) => ({ ...prev, materialId: mat.id }))
                        }
                        aria-pressed={active}
                        className={`rounded-sm border p-3 text-left transition-colors ${
                          active
                            ? 'border-[#1C1917] bg-[#FAF9F7]'
                            : 'border-[#E7E2DA] bg-white hover:border-[#9A7442]'
                        }`}
                      >
                        <div className="text-xs font-semibold text-[#1C1917]">
                          {mat.label[locale]}
                        </div>
                        <div className="mt-1 text-[11px] leading-snug text-[#78716C]">
                          {mat.description[locale]}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Metal Color */}
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#1C1917]">
                  {copy.pdp.step2MetalColor}
                </h2>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {METAL_COLOR_OPTIONS.map((mc) => {
                    const active = config.metalColorId === mc.id;
                    return (
                      <button
                        key={mc.id}
                        type="button"
                        onClick={() =>
                          setConfig((prev) => ({ ...prev, metalColorId: mc.id }))
                        }
                        aria-pressed={active}
                        className={`inline-flex items-center gap-2 rounded-sm border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                          active
                            ? 'border-[#1C1917] bg-[#FAF9F7] text-[#1C1917]'
                            : 'border-[#E7E2DA] bg-white text-[#57534E] hover:border-[#9A7442]'
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-black/15"
                          style={{ backgroundColor: mc.swatchHex }}
                          aria-hidden="true"
                        />
                        <span>{mc.label[locale]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Category & 4. Style */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="pdp-category"
                    className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#1C1917]"
                  >
                    {copy.pdp.step3Category}
                  </label>
                  <select
                    id="pdp-category"
                    value={config.categoryId}
                    onChange={(e) =>
                      setConfig((prev) => ({
                        ...prev,
                        categoryId: e.target.value as ProductConfiguration['categoryId'],
                      }))
                    }
                    className="mt-2.5 w-full rounded-sm border border-[#D6CFC5] bg-white px-3 py-2.5 text-xs text-[#1C1917] focus:border-[#9A7442] focus:outline-none"
                  >
                    {CATEGORY_OPTIONS.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label[locale]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="pdp-style"
                    className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#1C1917]"
                  >
                    {copy.pdp.step4Style}
                  </label>
                  <select
                    id="pdp-style"
                    value={config.styleId}
                    onChange={(e) =>
                      setConfig((prev) => ({
                        ...prev,
                        styleId: e.target.value as ProductConfiguration['styleId'],
                      }))
                    }
                    className="mt-2.5 w-full rounded-sm border border-[#D6CFC5] bg-white px-3 py-2.5 text-xs text-[#1C1917] focus:border-[#9A7442] focus:outline-none"
                  >
                    {STYLE_OPTIONS.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label[locale]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* 5. Ring Size + Guide */}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="pdp-ring-size"
                    className="text-xs font-semibold uppercase tracking-[0.08em] text-[#1C1917]"
                  >
                    {copy.pdp.step5Size}
                  </label>
                  <button
                    type="button"
                    onClick={() => setSizeGuideOpen(true)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#7F5E33] hover:underline underline-offset-4"
                  >
                    <Ruler className="h-3.5 w-3.5" />
                    <span>{copy.pdp.sizeGuideBtn}</span>
                  </button>
                </div>
                <div className="mt-2.5 grid grid-cols-7 gap-1.5">
                  {RING_SIZES.map((ni) => {
                    const active = config.ringSize === ni;
                    return (
                      <button
                        key={ni}
                        type="button"
                        onClick={() => setConfig((prev) => ({ ...prev, ringSize: ni }))}
                        aria-pressed={active}
                        className={`tabular-nums rounded-sm border py-1.5 text-center text-xs font-medium transition-colors ${
                          active
                            ? 'border-[#1C1917] bg-[#1C1917] text-white'
                            : 'border-[#E7E2DA] bg-white text-[#44403C] hover:border-[#9A7442]'
                        }`}
                      >
                        {ni}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 6. Side Stones */}
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#1C1917]">
                  {copy.pdp.step6SideStone}
                </h2>
                <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {SIDE_STONE_OPTIONS.map((side) => {
                    const active = config.sideStoneId === side.id;
                    return (
                      <button
                        key={side.id}
                        type="button"
                        onClick={() =>
                          setConfig((prev) => ({ ...prev, sideStoneId: side.id }))
                        }
                        aria-pressed={active}
                        className={`rounded-sm border p-3 text-left transition-colors ${
                          active
                            ? 'border-[#1C1917] bg-[#FAF9F7]'
                            : 'border-[#E7E2DA] bg-white hover:border-[#9A7442]'
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-xs font-semibold text-[#1C1917]">
                            {side.label[locale]}
                          </span>
                          <span className="tabular-nums text-[11px] font-medium text-[#7F5E33] shrink-0">
                            {side.feeVnd === 0
                              ? locale === 'vi'
                                ? '0 ₫'
                                : 'Included'
                              : `+${formatVnd(side.feeVnd, locale)}`}
                          </span>
                        </div>
                        <div className="mt-1 text-[11px] text-[#78716C]">
                          {side.note[locale]}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Center Diamond Selector */}
              <div className="border-t border-[#E7E2DA] pt-7">
                <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
                  {copy.pdp.diamondSectionTitle}
                </h2>

                <div className="mt-4 space-y-5">
                  <div>
                    <label
                      htmlFor="pdp-diamond-size"
                      className="block text-xs font-semibold text-[#44403C]"
                    >
                      {copy.pdp.diamondSizeLabel}
                    </label>
                    <select
                      id="pdp-diamond-size"
                      value={config.diamond.sizeId}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          diamond: {
                            ...prev.diamond,
                            sizeId: e.target.value as ProductConfiguration['diamond']['sizeId'],
                          },
                        }))
                      }
                      className="mt-1.5 w-full rounded-sm border border-[#D6CFC5] bg-white px-3 py-2.5 text-xs text-[#1C1917] focus:border-[#9A7442] focus:outline-none"
                    >
                      {DIAMOND_SIZE_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label[locale]}
                        </option>
                      ))}
                    </select>
                  </div>

                  {config.diamond.sizeId !== 'shell-only' && (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <div className="text-xs font-semibold text-[#44403C]">
                          {copy.pdp.diamondColorLabel}
                        </div>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {DIAMOND_COLOR_OPTIONS.map((c) => {
                            const active = config.diamond.colorId === c.id;
                            return (
                              <button
                                key={c.id}
                                type="button"
                                onClick={() =>
                                  setConfig((prev) => ({
                                    ...prev,
                                    diamond: { ...prev.diamond, colorId: c.id },
                                  }))
                                }
                                title={c.note[locale]}
                                aria-pressed={active}
                                className={`min-w-[42px] rounded-sm border px-3 py-1.5 text-xs font-semibold transition-colors ${
                                  active
                                    ? 'border-[#1C1917] bg-[#1C1917] text-white'
                                    : 'border-[#E7E2DA] bg-white text-[#44403C] hover:border-[#9A7442]'
                                }`}
                              >
                                {c.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <div className="text-xs font-semibold text-[#44403C]">
                          {copy.pdp.diamondClarityLabel}
                        </div>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {DIAMOND_CLARITY_OPTIONS.map((cl) => {
                            const active = config.diamond.clarityId === cl.id;
                            return (
                              <button
                                key={cl.id}
                                type="button"
                                onClick={() =>
                                  setConfig((prev) => ({
                                    ...prev,
                                    diamond: { ...prev.diamond, clarityId: cl.id },
                                  }))
                                }
                                title={cl.note[locale]}
                                aria-pressed={active}
                                className={`rounded-sm border px-3 py-1.5 text-xs font-semibold transition-colors ${
                                  active
                                    ? 'border-[#1C1917] bg-[#1C1917] text-white'
                                    : 'border-[#E7E2DA] bg-white text-[#44403C] hover:border-[#9A7442]'
                                }`}
                              >
                                {cl.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="sm:col-span-2">
                        <div className="text-xs font-semibold text-[#44403C]">
                          {copy.pdp.diamondLabLabel}
                        </div>
                        <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                          {DIAMOND_LAB_OPTIONS.map((lab) => {
                            const active = config.diamond.labId === lab.id;
                            return (
                              <button
                                key={lab.id}
                                type="button"
                                onClick={() =>
                                  setConfig((prev) => ({
                                    ...prev,
                                    diamond: { ...prev.diamond, labId: lab.id },
                                  }))
                                }
                                aria-pressed={active}
                                className={`rounded-sm border p-2.5 text-left text-xs transition-colors ${
                                  active
                                    ? 'border-[#1C1917] bg-[#FAF9F7] font-semibold text-[#1C1917]'
                                    : 'border-[#E7E2DA] bg-white text-[#57534E] hover:border-[#9A7442]'
                                }`}
                              >
                                {lab.label[locale]}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* 7. Others */}
              <div className="border-t border-[#E7E2DA] pt-7">
                <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#1C1917]">
                  {copy.pdp.step7Others}
                </h2>
                <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="pdp-engraving"
                      className="block text-xs font-medium text-[#44403C]"
                    >
                      {copy.pdp.engravingLabel}
                    </label>
                    <input
                      id="pdp-engraving"
                      type="text"
                      value={config.engravingText}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          engravingText: e.target.value,
                        }))
                      }
                      placeholder={copy.pdp.engravingPlaceholder}
                      className="mt-1.5 w-full rounded-sm border border-[#D6CFC5] bg-white px-3 py-2 text-xs text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#9A7442] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="pdp-prong"
                      className="block text-xs font-medium text-[#44403C]"
                    >
                      {copy.pdp.prongLabel}
                    </label>
                    <select
                      id="pdp-prong"
                      value={config.prongHeightId}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          prongHeightId: e.target.value as ProductConfiguration['prongHeightId'],
                        }))
                      }
                      className="mt-1.5 w-full rounded-sm border border-[#D6CFC5] bg-white px-3 py-2 text-xs text-[#1C1917] focus:border-[#9A7442] focus:outline-none"
                    >
                      {PRONG_HEIGHT_OPTIONS.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.label[locale]}
                          {p.feeVnd > 0 ? ` (+${formatVnd(p.feeVnd, locale)})` : ''}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="pdp-custom-note"
                      className="block text-xs font-medium text-[#44403C]"
                    >
                      {copy.pdp.customNoteLabel}
                    </label>
                    <textarea
                      id="pdp-custom-note"
                      rows={2}
                      value={config.customNote}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          customNote: e.target.value,
                        }))
                      }
                      placeholder={copy.pdp.customNotePlaceholder}
                      className="mt-1.5 w-full rounded-sm border border-[#D6CFC5] bg-white px-3 py-2 text-xs text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#9A7442] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Transparent Formula Breakdown Card */}
              <div className="border border-[#E7E2DA] bg-[#FAF9F7] p-5">
                <h3 className="font-display text-xl font-semibold text-[#1C1917]">
                  {copy.pdp.formulaTitle}
                </h3>
                <p className="mt-1 text-xs text-[#7F5E33]">
                  {copy.pdp.formulaExpression}
                </p>

                <dl className="mt-4 space-y-2 border-t border-[#E7E2DA] pt-3 text-xs">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#57534E]">{copy.pdp.lineShell}</dt>
                    <dd className="tabular-nums font-medium text-[#1C1917]">
                      {formatVnd(breakdown.shellBasePrice, locale)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#57534E]">{copy.pdp.lineMaterialAdj}</dt>
                    <dd className="tabular-nums font-medium text-[#1C1917]">
                      {formatVnd(breakdown.materialAddon, locale)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#57534E]">{copy.pdp.lineSizeAdj}</dt>
                    <dd className="tabular-nums font-medium text-[#1C1917]">
                      {formatVnd(breakdown.ringSizeAddon, locale)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#57534E]">{copy.pdp.lineDiamond}</dt>
                    <dd className="tabular-nums font-medium text-[#1C1917]">
                      {formatVnd(breakdown.diamondPrice, locale)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#57534E]">{copy.pdp.lineSideStone}</dt>
                    <dd className="tabular-nums font-medium text-[#1C1917]">
                      {formatVnd(breakdown.sideStoneFee, locale)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#57534E]">{copy.pdp.lineOthers}</dt>
                    <dd className="tabular-nums font-medium text-[#1C1917]">
                      {formatVnd(breakdown.othersTotal, locale)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-[#D6CFC5] pt-2.5 text-sm font-semibold text-[#1C1917]">
                    <dt>{copy.pdp.lineTotal}</dt>
                    <dd className="tabular-nums" data-testid="formula-total-price">
                      {formatVnd(breakdown.totalPrice, locale)}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Primary Consultation Action Buttons */}
              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm border border-[#1C1917] bg-white px-5 py-3.5 text-xs font-semibold text-[#1C1917] transition-colors hover:bg-[#FAF9F7]"
                >
                  {justAdded ? (
                    <>
                      <Check className="h-4 w-4 text-[#7F5E33]" />
                      <span>{copy.pdp.addedFeedback}</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" />
                      <span>{copy.pdp.addToCartBtn}</span>
                    </>
                  )}
                </button>

                <a
                  href={zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="pdp-zalo-link"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-[#1C1917] px-5 py-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#332E2A]"
                >
                  <span>{copy.pdp.zaloNowBtn}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#78716C]">
                <a
                  href={messengerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-[#1C1917]"
                >
                  {copy.pdp.messengerFallback}
                </a>
                <span>{shareUrl}</span>
              </div>

              {/* Pre-filled Zalo message preview */}
              <details className="border-t border-[#E7E2DA] pt-4 text-xs text-[#57534E]">
                <summary className="cursor-pointer font-medium text-[#44403C] hover:text-[#1C1917]">
                  {copy.pdp.zaloPreviewLabel}
                </summary>
                <pre className="mt-2 whitespace-pre-wrap rounded-sm bg-[#F3F0EB] p-3 font-mono text-[11px] leading-relaxed text-[#1C1917]">
                  {zaloMessage}
                </pre>
              </details>
            </div>
          </div>
        </div>
      </div>

      <SizeGuideModal
        open={sizeGuideOpen}
        locale={locale}
        onClose={() => setSizeGuideOpen(false)}
        onSelectSize={(ni) => setConfig((prev) => ({ ...prev, ringSize: ni }))}
      />
    </section>
  );
}
