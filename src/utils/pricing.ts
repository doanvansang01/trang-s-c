import {
  DIAMOND_CLARITY_OPTIONS,
  DIAMOND_COLOR_OPTIONS,
  DIAMOND_LAB_OPTIONS,
  DIAMOND_SIZE_OPTIONS,
  MATERIAL_OPTIONS,
  PRONG_HEIGHT_OPTIONS,
  SIDE_STONE_OPTIONS,
} from '../data/catalog';
import type {
  CatalogFilters,
  JewelryProduct,
  Locale,
  PriceBreakdown,
  ProductConfiguration,
} from '../types/jewelry';

/**
 * Rounds VND totals cleanly to the nearest 100,000 VND for luxury readability.
 */
export function roundVnd(amount: number): number {
  if (!Number.isFinite(amount) || amount <= 0) return 0;
  return Math.round(amount / 100_000) * 100_000;
}

export function formatVnd(amount: number, locale: Locale = 'vi'): string {
  const rounded = roundVnd(amount);
  const formatted = new Intl.NumberFormat('vi-VN').format(rounded);
  return locale === 'vi' ? `${formatted} ₫` : `${formatted} VND`;
}

export function createDefaultConfig(product: JewelryProduct): ProductConfiguration {
  return {
    materialId: product.defaultMaterialId,
    metalColorId: product.defaultMetalColorId,
    categoryId: product.categoryId,
    styleId: product.styleId,
    ringSize: product.categoryId === 'mens' ? 17 : 12,
    sideStoneId: product.defaultSideStoneId,
    prongHeightId: 'standard',
    engravingText: '',
    customNote: '',
    diamond: { ...product.defaultDiamond },
  };
}

/**
 * Transparent dynamic pricing formula:
 * Tổng giá = Giá vỏ/khung (theo chất liệu & ni tay) + Giá viên kim cương (theo thông số chọn) + Phụ phí đá tấm & Others
 */
export function calculateDynamicPrice(
  product: JewelryProduct,
  config: ProductConfiguration
): PriceBreakdown {
  const material =
    MATERIAL_OPTIONS.find((m) => m.id === config.materialId) ?? MATERIAL_OPTIONS[0];

  const shellBasePrice = product.baseShellPriceVnd;
  const materialAddon =
    roundVnd(shellBasePrice * (material.shellFactor - 1)) +
    (material.id === '14k' ? 0 : Math.round(material.shellAddonVnd * 0.4));

  // Ring sizes above 14 require slightly higher precious metal gram weight
  const extraSizeSteps = Math.max(0, config.ringSize - 14);
  const sizeRate = material.id === 'platinum' ? 450_000 : material.id === '18k' ? 320_000 : 220_000;
  const ringSizeAddon = extraSizeSteps * sizeRate;

  const shellTotal = roundVnd(shellBasePrice + materialAddon + ringSizeAddon);

  // Center diamond price by size * color * clarity * lab certification
  const sizeSpec =
    DIAMOND_SIZE_OPTIONS.find((s) => s.id === config.diamond.sizeId) ??
    DIAMOND_SIZE_OPTIONS[0];
  const colorSpec =
    DIAMOND_COLOR_OPTIONS.find((c) => c.id === config.diamond.colorId) ??
    DIAMOND_COLOR_OPTIONS[2];
  const claritySpec =
    DIAMOND_CLARITY_OPTIONS.find((cl) => cl.id === config.diamond.clarityId) ??
    DIAMOND_CLARITY_OPTIONS[3];
  const labSpec =
    DIAMOND_LAB_OPTIONS.find((l) => l.id === config.diamond.labId) ??
    DIAMOND_LAB_OPTIONS[0];

  const diamondPrice =
    sizeSpec.basePriceVnd === 0
      ? 0
      : roundVnd(
          sizeSpec.basePriceVnd *
            colorSpec.multiplier *
            claritySpec.multiplier *
            labSpec.multiplier
        );

  // Side stones & Others surcharges
  const sideStone =
    SIDE_STONE_OPTIONS.find((s) => s.id === config.sideStoneId) ?? SIDE_STONE_OPTIONS[0];
  const sideStoneFee = sideStone.feeVnd;

  const prong =
    PRONG_HEIGHT_OPTIONS.find((p) => p.id === config.prongHeightId) ?? PRONG_HEIGHT_OPTIONS[0];
  const prongFee = prong.feeVnd;

  const trimmedEngraving = config.engravingText.trim();
  const engravingFee = trimmedEngraving.length > 12 ? 300_000 : 0;

  const othersTotal = prongFee + engravingFee;
  const totalPrice = roundVnd(shellTotal + diamondPrice + sideStoneFee + othersTotal);

  return {
    shellBasePrice,
    materialAddon,
    ringSizeAddon,
    shellTotal,
    diamondPrice,
    sideStoneFee,
    engravingFee,
    prongFee,
    othersTotal,
    totalPrice,
  };
}

export function getProductDefaultPrice(product: JewelryProduct): number {
  return calculateDynamicPrice(product, createDefaultConfig(product)).totalPrice;
}

export function filterAndSortProducts(
  products: JewelryProduct[],
  filters: CatalogFilters
): JewelryProduct[] {
  const searchLower = filters.search.trim().toLowerCase();

  const filtered = products.filter((product) => {
    if (filters.categoryId !== 'all' && product.categoryId !== filters.categoryId) {
      return false;
    }
    if (filters.styleId !== 'all' && product.styleId !== filters.styleId) {
      return false;
    }
    if (filters.materialId !== 'all' && product.defaultMaterialId !== filters.materialId) {
      return false;
    }
    if (
      filters.metalColorId !== 'all' &&
      product.defaultMetalColorId !== filters.metalColorId
    ) {
      return false;
    }
    if (
      filters.collectionSlug !== 'all' &&
      product.collectionSlug !== filters.collectionSlug
    ) {
      return false;
    }

    if (searchLower) {
      const haystack = `${product.sku} ${product.name.vi} ${product.name.en} ${product.collection.vi}`.toLowerCase();
      if (!haystack.includes(searchLower)) {
        return false;
      }
    }

    const price = getProductDefaultPrice(product);
    if (filters.priceRangeId === 'under-20m' && price >= 20_000_000) return false;
    if (
      filters.priceRangeId === '20m-50m' &&
      (price < 20_000_000 || price > 50_000_000)
    ) {
      return false;
    }
    if (
      filters.priceRangeId === '50m-100m' &&
      (price <= 50_000_000 || price > 100_000_000)
    ) {
      return false;
    }
    if (filters.priceRangeId === 'over-100m' && price <= 100_000_000) return false;

    return true;
  });

  return [...filtered].sort((a, b) => {
    if (filters.sortBy === 'price-asc') {
      return getProductDefaultPrice(a) - getProductDefaultPrice(b);
    }
    if (filters.sortBy === 'price-desc') {
      return getProductDefaultPrice(b) - getProductDefaultPrice(a);
    }
    if (filters.sortBy === 'newest') {
      return b.sku.localeCompare(a.sku);
    }
    // featured first
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return a.sku.localeCompare(b.sku);
  });
}
