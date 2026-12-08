import {
  BRAND_INFO,
  CATEGORY_OPTIONS,
  DIAMOND_LAB_OPTIONS,
  DIAMOND_SIZE_OPTIONS,
  MATERIAL_OPTIONS,
  METAL_COLOR_OPTIONS,
  PRONG_HEIGHT_OPTIONS,
  SIDE_STONE_OPTIONS,
  STYLE_OPTIONS,
} from '../data/catalog';
import type {
  AppointmentSubmission,
  ConsultationCartItem,
  JewelryProduct,
  Locale,
  PriceBreakdown,
  ProductConfiguration,
} from '../types/jewelry';
import { formatVnd } from './pricing';

export function buildProductShareUrl(slug: string): string {
  return `${BRAND_INFO.website}/san-pham/${slug}`;
}

export function formatConfigurationSummary(
  config: ProductConfiguration,
  locale: Locale
): string {
  const mat = MATERIAL_OPTIONS.find((m) => m.id === config.materialId)?.label[locale] ?? config.materialId;
  const color = METAL_COLOR_OPTIONS.find((c) => c.id === config.metalColorId)?.label[locale] ?? config.metalColorId;
  const cat = CATEGORY_OPTIONS.find((c) => c.id === config.categoryId)?.label[locale] ?? config.categoryId;
  const style = STYLE_OPTIONS.find((s) => s.id === config.styleId)?.label[locale] ?? config.styleId;
  const side = SIDE_STONE_OPTIONS.find((s) => s.id === config.sideStoneId)?.label[locale] ?? config.sideStoneId;
  const prong = PRONG_HEIGHT_OPTIONS.find((p) => p.id === config.prongHeightId)?.label[locale] ?? config.prongHeightId;
  const dSize = DIAMOND_SIZE_OPTIONS.find((s) => s.id === config.diamond.sizeId)?.label[locale] ?? config.diamond.sizeId;
  const dLab = DIAMOND_LAB_OPTIONS.find((l) => l.id === config.diamond.labId)?.badge ?? config.diamond.labId;

  const diamondPart =
    config.diamond.sizeId === 'shell-only'
      ? dSize
      : `${dSize}, ${config.diamond.colorId}/${config.diamond.clarityId}, ${dLab}`;

  const parts = [
    `${locale === 'vi' ? 'Chất liệu' : 'Alloy'}: ${mat}`,
    `${locale === 'vi' ? 'Màu' : 'Tone'}: ${color}`,
    `${locale === 'vi' ? 'Loại' : 'Type'}: ${cat}`,
    `${locale === 'vi' ? 'Kiểu dáng' : 'Style'}: ${style}`,
    `${locale === 'vi' ? 'Ni tay' : 'Size'}: ${config.ringSize}`,
    `${locale === 'vi' ? 'Đá tấm' : 'Side stones'}: ${side}`,
    `${locale === 'vi' ? 'Viên chủ' : 'Diamond'}: ${diamondPart}`,
    `${locale === 'vi' ? 'Ổ chấu' : 'Crown'}: ${prong}`,
  ];

  if (config.engravingText.trim()) {
    parts.push(`${locale === 'vi' ? 'Khắc chữ' : 'Engraving'}: "${config.engravingText.trim()}"`);
  }
  if (config.customNote.trim()) {
    parts.push(`${locale === 'vi' ? 'Ghi chú' : 'Note'}: ${config.customNote.trim()}`);
  }

  return parts.join(' | ');
}

export function buildSingleProductZaloMessage(
  product: JewelryProduct,
  config: ProductConfiguration,
  breakdown: PriceBreakdown,
  locale: Locale
): string {
  const link = buildProductShareUrl(product.slug);
  const summary = formatConfigurationSummary(config, locale);
  const priceText = formatVnd(breakdown.totalPrice, locale);

  if (locale === 'vi') {
    return [
      `Xin chào OTDQ Diamond, tôi cần tư vấn mẫu:`,
      `- Sản phẩm: ${product.name.vi} (${product.sku})`,
      `- Cấu hình: ${summary}`,
      `- Giá dự kiến: ${priceText}`,
      `- Link: ${link}`,
    ].join('\n');
  }

  return [
    `Hello OTDQ Diamond, I would like a consultation for:`,
    `- Product: ${product.name.en} (${product.sku})`,
    `- Specs: ${summary}`,
    `- Estimated Price: ${priceText}`,
    `- Link: ${link}`,
  ].join('\n');
}

export function buildZaloUrlWithMessage(message: string): string {
  return `${BRAND_INFO.zaloUrl}?text=${encodeURIComponent(message)}`;
}

export function buildMessengerFallbackUrl(message: string): string {
  return `${BRAND_INFO.messengerUrl}?text=${encodeURIComponent(message)}`;
}

export function buildCartZaloMessage(
  items: ConsultationCartItem[],
  locale: Locale
): string {
  const grandTotal = items.reduce(
    (sum, item) => sum + item.breakdown.totalPrice * item.quantity,
    0
  );

  const lines = items.map((item, idx) => {
    const summary = formatConfigurationSummary(item.configuration, locale);
    const link = buildProductShareUrl(item.slug);
    const lineTotal = formatVnd(item.breakdown.totalPrice * item.quantity, locale);
    return `${idx + 1}. ${item.productName[locale]} (${item.sku}) x${item.quantity} — ${lineTotal}\n   ${summary}\n   Link: ${link}`;
  });

  if (locale === 'vi') {
    return [
      `Xin chào OTDQ Diamond, tôi muốn tư vấn danh sách ${items.length} sản phẩm sau:`,
      ...lines,
      `Tổng dự kiến: ${formatVnd(grandTotal, 'vi')}`,
    ].join('\n\n');
  }

  return [
    `Hello OTDQ Diamond, I would like consultation for these ${items.length} configured items:`,
    ...lines,
    `Combined Estimate: ${formatVnd(grandTotal, 'en')}`,
  ].join('\n\n');
}

export function buildAppointmentZaloMessage(
  appt: AppointmentSubmission,
  locale: Locale
): string {
  const formatText =
    appt.format === 'showroom'
      ? locale === 'vi'
        ? 'Tại cửa hàng 106 Võ Văn Ngân'
        : 'In-Showroom (106 Vo Van Ngan)'
      : locale === 'vi'
      ? 'Tư vấn Online'
      : 'Online Video Call';

  if (locale === 'vi') {
    return [
      `Xác nhận lịch hẹn tư vấn OTDQ Diamond (${appt.id}):`,
      `- Khách hàng: ${appt.fullName}`,
      `- SĐT/Zalo: ${appt.phoneOrZalo}`,
      `- Quan tâm: ${appt.interest}`,
      `- Thời gian: ${appt.date} | ${appt.timeSlot}`,
      `- Hình thức: ${formatText}`,
      appt.notes ? `- Ghi chú: ${appt.notes}` : '',
      `- Website: ${BRAND_INFO.website}`,
    ]
      .filter(Boolean)
      .join('\n');
  }

  return [
    `OTDQ Diamond Appointment Confirmation (${appt.id}):`,
    `- Client: ${appt.fullName}`,
    `- Phone/Zalo: ${appt.phoneOrZalo}`,
    `- Interest: ${appt.interest}`,
    `- Schedule: ${appt.date} | ${appt.timeSlot}`,
    `- Format: ${formatText}`,
    appt.notes ? `- Notes: ${appt.notes}` : '',
    `- Website: ${BRAND_INFO.website}`,
  ]
    .filter(Boolean)
    .join('\n');
}
