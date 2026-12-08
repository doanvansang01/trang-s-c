import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/catalog';
import {
  calculateDynamicPrice,
  createDefaultConfig,
  filterAndSortProducts,
  formatVnd,
  roundVnd,
} from './pricing';
import {
  buildCartZaloMessage,
  buildProductShareUrl,
  buildSingleProductZaloMessage,
  buildZaloUrlWithMessage,
} from './zalo';

test('roundVnd rounds cleanly to nearest 100,000 VND', () => {
  assert.equal(roundVnd(12_340_000), 12_300_000);
  assert.equal(roundVnd(12_360_000), 12_400_000);
  assert.equal(roundVnd(0), 0);
});

test('formatVnd produces readable VND string', () => {
  const formatted = formatVnd(49_500_000, 'vi');
  assert.match(formatted, /49\.500\.000/);
  assert.match(formatted, /₫/);
});

test('calculateDynamicPrice follows transparent additive formula across alloy, size, diamond, and others', () => {
  const product = PRODUCTS[0]; // Lumina Solitaire
  const baseConfig = createDefaultConfig(product);
  const baseBreakdown = calculateDynamicPrice(product, baseConfig);

  assert.equal(
    baseBreakdown.totalPrice,
    roundVnd(
      baseBreakdown.shellTotal +
        baseBreakdown.diamondPrice +
        baseBreakdown.sideStoneFee +
        baseBreakdown.othersTotal
    )
  );

  // Upgrading to Platinum PT950 & larger Ni 18 & 6.3ly D IF GIA & Natural Melee & High crown & Long engraving
  const upgradedConfig = {
    ...baseConfig,
    materialId: 'platinum' as const,
    ringSize: 18,
    sideStoneId: 'natural-melee' as const,
    prongHeightId: 'high-light' as const,
    engravingText: 'Forever With You 2026',
    diamond: {
      sizeId: '6.3ly' as const,
      colorId: 'D' as const,
      clarityId: 'IF' as const,
      labId: 'gia-natural' as const,
    },
  };

  const upgradedBreakdown = calculateDynamicPrice(product, upgradedConfig);
  assert.ok(upgradedBreakdown.shellTotal > baseBreakdown.shellTotal);
  assert.ok(upgradedBreakdown.ringSizeAddon > 0);
  assert.ok(upgradedBreakdown.diamondPrice > baseBreakdown.diamondPrice);
  assert.equal(upgradedBreakdown.sideStoneFee, 6_200_000);
  assert.equal(upgradedBreakdown.prongFee, 600_000);
  assert.equal(upgradedBreakdown.engravingFee, 300_000);
  assert.equal(
    upgradedBreakdown.totalPrice,
    roundVnd(
      upgradedBreakdown.shellTotal +
        upgradedBreakdown.diamondPrice +
        upgradedBreakdown.sideStoneFee +
        upgradedBreakdown.othersTotal
    )
  );
});

test('Lab-grown CVD option computes significantly lower diamond price than GIA natural', () => {
  const product = PRODUCTS[0];
  const naturalConfig = createDefaultConfig(product);
  const labConfig = {
    ...naturalConfig,
    diamond: { ...naturalConfig.diamond, labId: 'igi-lab' as const },
  };
  const naturalPrice = calculateDynamicPrice(product, naturalConfig).diamondPrice;
  const labPrice = calculateDynamicPrice(product, labConfig).diamondPrice;
  assert.ok(labPrice > 0 && labPrice < naturalPrice * 0.5);
});

test('filterAndSortProducts filters by category, search SKU, and price range', () => {
  const weddingOnly = filterAndSortProducts(PRODUCTS, {
    search: '',
    categoryId: 'wedding',
    styleId: 'all',
    materialId: 'all',
    metalColorId: 'all',
    collectionSlug: 'all',
    priceRangeId: 'all',
    sortBy: 'featured',
  });
  assert.ok(weddingOnly.length >= 2);
  assert.ok(weddingOnly.every((p) => p.categoryId === 'wedding'));

  const skuSearch = filterAndSortProducts(PRODUCTS, {
    search: 'OTDQ-RY412',
    categoryId: 'all',
    styleId: 'all',
    materialId: 'all',
    metalColorId: 'all',
    collectionSlug: 'all',
    priceRangeId: 'all',
    sortBy: 'featured',
  });
  assert.equal(skuSearch.length, 1);
  assert.equal(skuSearch[0].sku, 'OTDQ-RY412');
});

test('Zalo deep-links target 0775986181 and include otdqdiamondjewelry.com product URLs', () => {
  const product = PRODUCTS[0];
  const config = createDefaultConfig(product);
  const breakdown = calculateDynamicPrice(product, config);

  const msg = buildSingleProductZaloMessage(product, config, breakdown, 'vi');
  assert.ok(msg.includes(product.sku));
  assert.ok(msg.includes(buildProductShareUrl(product.slug)));
  assert.ok(msg.includes('https://otdqdiamondjewelry.com/san-pham/'));

  const zaloUrl = buildZaloUrlWithMessage(msg);
  assert.ok(zaloUrl.startsWith('https://zalo.me/0775986181?text='));

  const cartMsg = buildCartZaloMessage(
    [
      {
        itemId: '1',
        productId: product.id,
        sku: product.sku,
        slug: product.slug,
        productName: product.name,
        image: product.images[0],
        quantity: 2,
        configuration: config,
        breakdown,
      },
    ],
    'vi'
  );
  assert.ok(cartMsg.includes('x2'));
  assert.ok(cartMsg.includes('https://otdqdiamondjewelry.com/san-pham/'));
});
