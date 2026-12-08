import type {
  BilingualText,
  BlogArticle,
  CustomerReview,
  DiamondClarityId,
  DiamondColorId,
  DiamondLabId,
  DiamondSizeId,
  JewelryProduct,
  MaterialId,
  MetalColorId,
  ProngHeightId,
  RingCategoryId,
  RingStyleId,
  SideStoneId,
} from '../types/jewelry';

export const BRAND_INFO = {
  brandName: 'OTDQ Diamond & Jewelry',
  shortMark: 'OTDQ DIAMOND',
  legalName: 'CÔNG TY TNHH OTDQ DIAMOND & JEWELRY',
  ceo: 'Võ Trọng Tính',
  taxId: '0318869560',
  website: 'https://otdqdiamondjewelry.com',
  legacyWebsite: 'https://otdqjewelry.com',
  phoneDisplay: '0775 986 181',
  phoneHref: 'tel:0775986181',
  zaloUrl: 'https://zalo.me/0775986181',
  messengerUrl: 'https://m.me/otdqdiamondjewelry',
  email: 'otdqjewelry@gmail.com',
  address: {
    vi: '106 Võ Văn Ngân, P. Bình Thọ, TP. Thủ Đức, TP. Hồ Chí Minh',
    en: '106 Vo Van Ngan, Binh Tho Ward, Thu Duc City, Ho Chi Minh City',
  },
  hours: {
    vi: '09:00 – 21:00 (Thứ 2 – Chủ Nhật)',
    en: '09:00 – 21:00 (Mon – Sun)',
  },
};

export const MATERIAL_OPTIONS: {
  id: MaterialId;
  label: BilingualText;
  shellFactor: number;
  shellAddonVnd: number;
  description: BilingualText;
}[] = [
  {
    id: '14k',
    label: { vi: 'Vàng 14K (585)', en: '14K Gold (585)' },
    shellFactor: 1.0,
    shellAddonVnd: 0,
    description: {
      vi: 'Cứng cáp, bền màu khi đeo hằng ngày, tối ưu chi phí.',
      en: 'Durable alloy for everyday wear with balanced value.',
    },
  },
  {
    id: '18k',
    label: { vi: 'Vàng 18K (750)', en: '18K Gold (750)' },
    shellFactor: 1.24,
    shellAddonVnd: 2_800_000,
    description: {
      vi: 'Hàm lượng vàng 75% chuẩn quốc tế, sắc kim loại sang trọng.',
      en: '75% pure gold content with luminous fine-jewelry finish.',
    },
  },
  {
    id: 'platinum',
    label: { vi: 'Bạch kim Platinum PT950', en: 'Platinum PT950' },
    shellFactor: 1.52,
    shellAddonVnd: 6_500_000,
    description: {
      vi: 'Bạch kim nguyên khối 95%, trắng tự nhiên vĩnh cửu, không dị ứng.',
      en: '95% pure platinum, naturally white forever and hypoallergenic.',
    },
  },
];

export const METAL_COLOR_OPTIONS: {
  id: MetalColorId;
  label: BilingualText;
  swatchHex: string;
}[] = [
  {
    id: 'white',
    label: { vi: 'Vàng trắng / Bạch kim', en: 'White Gold / Platinum' },
    swatchHex: '#E5E4E0',
  },
  {
    id: 'yellow',
    label: { vi: 'Vàng vàng cổ điển', en: 'Classic Yellow Gold' },
    swatchHex: '#D8B772',
  },
  {
    id: 'rose',
    label: { vi: 'Vàng hồng Champagne', en: 'Champagne Rose Gold' },
    swatchHex: '#DFB19E',
  },
];

export const CATEGORY_OPTIONS: {
  id: RingCategoryId;
  label: BilingualText;
}[] = [
  { id: 'engagement', label: { vi: 'Nhẫn cầu hôn', en: 'Engagement Rings' } },
  { id: 'wedding', label: { vi: 'Nhẫn cưới đôi', en: 'Wedding Bands' } },
  { id: 'fashion', label: { vi: 'Nhẫn kim cương thời trang', en: 'Fine Fashion Rings' } },
  { id: 'mens', label: { vi: 'Nhẫn nam cao cấp', en: "Men's Diamond Rings" } },
];

export const STYLE_OPTIONS: {
  id: RingStyleId;
  label: BilingualText;
}[] = [
  { id: 'solitaire', label: { vi: 'Solitaire (Một viên chủ)', en: 'Solitaire' } },
  { id: 'halo', label: { vi: 'Halo (Vòng hào quang)', en: 'Halo' } },
  { id: 'pave', label: { vi: 'Pavé (Đính tấm thân nhẫn)', en: 'Pavé Band' } },
  { id: 'classic', label: { vi: 'Classic (Trơn tối giản)', en: 'Classic Minimal' } },
  { id: 'three-stone', label: { vi: 'Three-Stone (Ba viên)', en: 'Three-Stone' } },
  { id: 'emerald', label: { vi: 'Emerald Step-Cut', en: 'Emerald Step-Cut' } },
];

export const RING_SIZES = [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];

export const RING_SIZE_GUIDE_ROWS = [
  { ni: 8, diameterMm: '15.2', circumferenceMm: '47.8' },
  { ni: 10, diameterMm: '15.9', circumferenceMm: '50.0' },
  { ni: 12, diameterMm: '16.5', circumferenceMm: '51.9' },
  { ni: 14, diameterMm: '17.2', circumferenceMm: '54.0' },
  { ni: 16, diameterMm: '17.8', circumferenceMm: '56.0' },
  { ni: 18, diameterMm: '18.5', circumferenceMm: '58.1' },
  { ni: 20, diameterMm: '19.1', circumferenceMm: '60.0' },
];

export const SIDE_STONE_OPTIONS: {
  id: SideStoneId;
  label: BilingualText;
  feeVnd: number;
  note: BilingualText;
}[] = [
  {
    id: 'none',
    label: { vi: 'Không gắn đá tấm (Đai trơn)', en: 'No Side Stones (Clean Band)' },
    feeVnd: 0,
    note: { vi: 'Tôn trọn vẹn vẻ đẹp viên kim cương chủ.', en: 'Focuses purely on the center diamond.' },
  },
  {
    id: 'cz',
    label: { vi: 'Đá tấm CZ cao cấp (1.2 – 1.5 ly)', en: 'Fine CZ Melee (1.2 – 1.5mm)' },
    feeVnd: 1_200_000,
    note: { vi: 'Ánh lửa sáng rõ, tối ưu ngân sách.', en: 'Bright brilliance with accessible pricing.' },
  },
  {
    id: 'lab-melee',
    label: { vi: 'Kim cương tấm Lab-Grown CVD (D-E / VVS)', en: 'Lab-Grown Diamond Melee (D-E / VVS)' },
    feeVnd: 3_500_000,
    note: { vi: 'Đồng nhất độ lửa với kim cương chủ, tiết kiệm chi phí.', en: 'Matched fire to center stone at smart value.' },
  },
  {
    id: 'natural-melee',
    label: { vi: 'Kim cương tấm thiên nhiên (F / VS+)', en: 'Natural Diamond Melee (F / VS+)' },
    feeVnd: 6_200_000,
    note: { vi: 'Tuyển chọn đồng đều 100% kim cương tự nhiên.', en: '100% matched natural brilliant melee.' },
  },
];

export const PRONG_HEIGHT_OPTIONS: {
  id: ProngHeightId;
  label: BilingualText;
  feeVnd: number;
}[] = [
  { id: 'standard', label: { vi: 'Chấu tiêu chuẩn (Cân đối)', en: 'Standard Balanced Crown' }, feeVnd: 0 },
  { id: 'high-light', label: { vi: 'Ổ chấu cao (Tối đa bắt sáng)', en: 'High-Profile Light Crown' }, feeVnd: 600_000 },
  { id: 'low-profile', label: { vi: 'Ổ chấu thấp (Ôm tay, hạn chế vướng)', en: 'Low-Profile Comfort Fit' }, feeVnd: 400_000 },
];

export const DIAMOND_SIZE_OPTIONS: {
  id: DiamondSizeId;
  label: BilingualText;
  caratLabel: string;
  basePriceVnd: number;
}[] = [
  { id: 'shell-only', label: { vi: 'Chỉ đặt vỏ nhẫn (Chưa gồm viên chủ)', en: 'Setting Only (No Center Stone)' }, caratLabel: '0.00 ct', basePriceVnd: 0 },
  { id: '3.6ly', label: { vi: '3.6 ly (~0.18 Carat)', en: '3.6 mm (~0.18 Carat)' }, caratLabel: '0.18 ct', basePriceVnd: 7_800_000 },
  { id: '4.5ly', label: { vi: '4.5 ly (~0.35 Carat)', en: '4.5 mm (~0.35 Carat)' }, caratLabel: '0.35 ct', basePriceVnd: 18_500_000 },
  { id: '5.4ly', label: { vi: '5.4 ly (~0.60 Carat)', en: '5.4 mm (~0.60 Carat)' }, caratLabel: '0.60 ct', basePriceVnd: 39_000_000 },
  { id: '6.3ly', label: { vi: '6.3 ly (~0.90 Carat)', en: '6.3 mm (~0.90 Carat)' }, caratLabel: '0.90 ct', basePriceVnd: 78_000_000 },
  { id: '7.2ly', label: { vi: '7.2 ly (~1.40 Carat)', en: '7.2 mm (~1.40 Carat)' }, caratLabel: '1.40 ct', basePriceVnd: 148_000_000 },
];

export const DIAMOND_COLOR_OPTIONS: {
  id: DiamondColorId;
  label: string;
  multiplier: number;
  note: BilingualText;
}[] = [
  { id: 'D', label: 'D', multiplier: 1.24, note: { vi: 'Không màu tuyệt đối (Hiếm nhất)', en: 'Absolute Colorless' } },
  { id: 'E', label: 'E', multiplier: 1.14, note: { vi: 'Không màu cao cấp', en: 'Colorless' } },
  { id: 'F', label: 'F', multiplier: 1.0, note: { vi: 'Không màu tiêu chuẩn GIA', en: 'Colorless Standard' } },
  { id: 'G', label: 'G', multiplier: 0.9, note: { vi: 'Gần như không màu', en: 'Near Colorless' } },
  { id: 'H', label: 'H', multiplier: 0.82, note: { vi: 'Ánh trắng ấm nhẹ, tối ưu giá', en: 'Warm White Value' } },
];

export const DIAMOND_CLARITY_OPTIONS: {
  id: DiamondClarityId;
  label: string;
  multiplier: number;
  note: BilingualText;
}[] = [
  { id: 'IF', label: 'IF', multiplier: 1.28, note: { vi: 'Hoàn mỹ không tì vết bên trong', en: 'Internally Flawless' } },
  { id: 'VVS1', label: 'VVS1', multiplier: 1.15, note: { vi: 'Cực kỳ ít bao thể vi mô', en: 'Very Very Slightly Included 1' } },
  { id: 'VVS2', label: 'VVS2', multiplier: 1.06, note: { vi: 'Tinh khiết cao, chuẩn sưu tầm', en: 'Very Very Slightly Included 2' } },
  { id: 'VS1', label: 'VS1', multiplier: 1.0, note: { vi: 'Sạch hoàn toàn bằng mắt thường', en: 'Eye-Clean Standard' } },
  { id: 'VS2', label: 'VS2', multiplier: 0.92, note: { vi: 'Tối ưu ngân sách vẫn sạch mắt thường', en: 'Value Eye-Clean' } },
];

export const DIAMOND_LAB_OPTIONS: {
  id: DiamondLabId;
  label: BilingualText;
  multiplier: number;
  badge: string;
}[] = [
  {
    id: 'gia-natural',
    label: { vi: 'Kim cương thiên nhiên · Kiểm định GIA', en: 'Natural Diamond · GIA Certified' },
    multiplier: 1.0,
    badge: 'GIA Natural',
  },
  {
    id: 'igi-natural',
    label: { vi: 'Kim cương thiên nhiên · Kiểm định IGI', en: 'Natural Diamond · IGI Certified' },
    multiplier: 0.94,
    badge: 'IGI Natural',
  },
  {
    id: 'igi-lab',
    label: { vi: 'Kim cương nuôi cấy CVD · Kiểm định IGI', en: 'Lab-Grown CVD · IGI Certified' },
    multiplier: 0.34,
    badge: 'IGI Lab-Grown',
  },
];

export const COLLECTIONS = [
  { slug: 'all', label: { vi: 'Tất cả bộ sưu tập', en: 'All Collections' } },
  { slug: 'lumina-solitaire', label: { vi: 'Lumina Solitaire', en: 'Lumina Solitaire' } },
  { slug: 'aura-halo', label: { vi: 'Aura Halo', en: 'Aura Halo' } },
  { slug: 'eternelle-wedding', label: { vi: 'Eternelle Wedding', en: 'Eternelle Wedding' } },
  { slug: 'sovereign-royal', label: { vi: 'Sovereign Royal', en: 'Sovereign Royal' } },
];

export const PRODUCTS: JewelryProduct[] = [
  {
    id: 'prod-lumina-01',
    sku: 'OTDQ-NC101',
    slug: 'nhan-cau-hon-lumina-six-prong-solitaire',
    name: {
      vi: 'Nhẫn Cầu Hôn Lumina Six-Prong Solitaire',
      en: 'Lumina Six-Prong Solitaire Engagement Ring',
    },
    collection: { vi: 'Lumina Solitaire', en: 'Lumina Solitaire' },
    collectionSlug: 'lumina-solitaire',
    categoryId: 'engagement',
    styleId: 'solitaire',
    defaultMaterialId: '18k',
    defaultMetalColorId: 'white',
    defaultSideStoneId: 'none',
    defaultDiamond: {
      sizeId: '5.4ly',
      colorId: 'F',
      clarityId: 'VVS2',
      labId: 'gia-natural',
    },
    baseShellPriceVnd: 8_800_000,
    featured: true,
    isSampleData: true,
    shortDesc: {
      vi: 'Thiết kế 6 chấu vương miện kinh điển nâng đỡ viên chủ Round Brilliant bắt sáng đa chiều.',
      en: 'Classic six-prong crown silhouette engineered to maximize light return on a Round Brilliant diamond.',
    },
    craftStory: {
      vi: 'Lấy cảm hứng từ vẻ đẹp thanh khiết vượt thời gian, đai nhẫn Lumina được vuốt thon mềm mại về phía chấu để tôn vinh kích thước viên kim cương chủ.',
      en: 'Inspired by timeless minimalism, the Lumina shank tapers delicately toward a sculptural six-prong tulip basket.',
    },
    images: [
      '/src/assets/images/ring_solitaire_white_1796721517189.jpg',
      '/src/assets/images/hero_diamond_ring_1796721516207.jpg',
      '/src/assets/images/atelier_craftsmanship_1796721517332.jpg',
    ],
    bandWidthMm: '1.8 mm',
    certificateNote: {
      vi: 'Kèm giấy kiểm định GIA/IGI khắc mã số laser trên cạnh viên chủ & bảo hành làm sạch trọn đời tại OTDQ.',
      en: 'Includes GIA/IGI laser-inscribed certificate and lifetime complimentary ultrasonic care at OTDQ.',
    },
  },
  {
    id: 'prod-aura-02',
    sku: 'OTDQ-NC204',
    slug: 'nhan-cau-hon-aura-oval-halo-rose',
    name: {
      vi: 'Nhẫn Cầu Hôn Aura Oval Halo Champagne',
      en: 'Aura Oval Halo Champagne Engagement Ring',
    },
    collection: { vi: 'Aura Halo', en: 'Aura Halo' },
    collectionSlug: 'aura-halo',
    categoryId: 'engagement',
    styleId: 'halo',
    defaultMaterialId: '18k',
    defaultMetalColorId: 'rose',
    defaultSideStoneId: 'natural-melee',
    defaultDiamond: {
      sizeId: '5.4ly',
      colorId: 'E',
      clarityId: 'VS1',
      labId: 'gia-natural',
    },
    baseShellPriceVnd: 11_400_000,
    featured: true,
    isSampleData: true,
    shortDesc: {
      vi: 'Vòng hào quang kim cương tấm ôm trọn mặt Oval thanh thoát trên nền vàng hồng 18K ấm áp.',
      en: 'Luminous diamond halo framing an elongated silhouette with micro-pavé shoulders in warm 18K rose gold.',
    },
    craftStory: {
      vi: 'Kỹ thuật nạm Micro-Pavé chuẩn xác dưới kính hiển vi giúp vòng Halo liền mạch như một dải ánh sáng, tăng hiệu ứng thị giác viên chủ lên đến 35%.',
      en: 'Micro-pavé melee setting under binocular magnification creates a seamless halo that amplifies center stone presence.',
    },
    images: [
      '/src/assets/images/ring_halo_rose_1796721516539.jpg',
      '/src/assets/images/ring_solitaire_white_1796721517189.jpg',
      '/src/assets/images/atelier_craftsmanship_1796721517332.jpg',
    ],
    bandWidthMm: '1.7 mm',
    certificateNote: {
      vi: 'Cam kết đồng bộ nước màu đá tấm D–F và thu đổi minh bạch lên đến 95% giá trị.',
      en: 'Color-matched D–F melee stones with transparent trade-in policy up to 95%.',
    },
  },
  {
    id: 'prod-eternelle-03',
    sku: 'OTDQ-WD308',
    slug: 'cap-nhan-cuoi-eternelle-platinum-pave',
    name: {
      vi: 'Cặp Nhẫn Cưới Eternelle Platinum & Pavé',
      en: 'Eternelle Platinum & Pavé Wedding Band Pair',
    },
    collection: { vi: 'Eternelle Wedding', en: 'Eternelle Wedding' },
    collectionSlug: 'eternelle-wedding',
    categoryId: 'wedding',
    styleId: 'pave',
    defaultMaterialId: 'platinum',
    defaultMetalColorId: 'white',
    defaultSideStoneId: 'lab-melee',
    defaultDiamond: {
      sizeId: 'shell-only',
      colorId: 'F',
      clarityId: 'VVS2',
      labId: 'igi-lab',
    },
    baseShellPriceVnd: 14_200_000,
    featured: true,
    isSampleData: true,
    shortDesc: {
      vi: 'Cặp nhẫn cưới đồng điệu: nhẫn nam phay xước satin mạnh mẽ và nhẫn nữ nạm kim cương tấm thanh mảnh.',
      en: 'Harmonized wedding pair uniting a satin-brushed men’s band with a delicate full-pavé eternity band.',
    },
    craftStory: {
      vi: 'Lòng nhẫn Comfort-Fit bo tròn mịn màng giúp hai bạn đeo êm ái suốt cả ngày dài, khắc laser ngày cưới hoặc dấu vân tay miễn phí.',
      en: 'Engineered with an ergonomic comfort-fit inner profile for effortless daily wear and complimentary laser engraving.',
    },
    images: [
      '/src/assets/images/ring_wedding_pair_1796721517921.jpg',
      '/src/assets/images/hero_diamond_ring_1796721516207.jpg',
      '/src/assets/images/atelier_craftsmanship_1796721517332.jpg',
    ],
    bandWidthMm: '4.5 mm / 2.0 mm',
    certificateNote: {
      vi: 'Miễn phí làm mới, xi bóng và chỉnh ni tay trong phạm vi ±2 ni trọn đời.',
      en: 'Lifetime complimentary polishing, rhodium care, and ±2 size adjustment.',
    },
  },
  {
    id: 'prod-sovereign-04',
    sku: 'OTDQ-RY412',
    slug: 'nhan-kim-cuong-sovereign-emerald-three-stone',
    name: {
      vi: 'Nhẫn Kim Cương Sovereign Emerald Three-Stone',
      en: 'Sovereign Emerald Three-Stone Diamond Ring',
    },
    collection: { vi: 'Sovereign Royal', en: 'Sovereign Royal' },
    collectionSlug: 'sovereign-royal',
    categoryId: 'fashion',
    styleId: 'emerald',
    defaultMaterialId: 'platinum',
    defaultMetalColorId: 'white',
    defaultSideStoneId: 'natural-melee',
    defaultDiamond: {
      sizeId: '6.3ly',
      colorId: 'D',
      clarityId: 'VVS1',
      labId: 'gia-natural',
    },
    baseShellPriceVnd: 15_600_000,
    featured: true,
    isSampleData: true,
    shortDesc: {
      vi: 'Viên chủ giác cắt Emerald kiêu hãnh kết hợp hai viên Baguette vuốt thon cân xứng trên Bạch kim PT950.',
      en: 'Architectural Emerald-cut center stone flanked by tapered baguettes in solid Platinum PT950.',
    },
    craftStory: {
      vi: 'Dành riêng cho những tâm hồn yêu vẻ đẹp cổ điển chuẩn mực, giác cắt bậc thang tôn vinh độ tinh khiết cao cấp VVS1–IF.',
      en: 'Crafted for connoisseurs of architectural clarity, showcasing step-cut facets that celebrate high-clarity diamonds.',
    },
    images: [
      '/src/assets/images/ring_royal_emerald_1796721517262.jpg',
      '/src/assets/images/ring_solitaire_white_1796721517189.jpg',
      '/src/assets/images/atelier_craftsmanship_1796721517332.jpg',
    ],
    bandWidthMm: '2.2 mm',
    certificateNote: {
      vi: 'Bao gồm chứng thư kiểm định GIA quốc tế & hộp sơn mài OTDQ phiên bản đặc biệt.',
      en: 'Includes GIA dossier and signature OTDQ lacquer presentation box.',
    },
  },
  {
    id: 'prod-lumina-05',
    sku: 'OTDQ-NC115',
    slug: 'nhan-cau-hon-celeste-pave-cathedral',
    name: {
      vi: 'Nhẫn Cầu Hôn Celeste Pavé Cathedral',
      en: 'Celeste Pavé Cathedral Engagement Ring',
    },
    collection: { vi: 'Lumina Solitaire', en: 'Lumina Solitaire' },
    collectionSlug: 'lumina-solitaire',
    categoryId: 'engagement',
    styleId: 'pave',
    defaultMaterialId: '18k',
    defaultMetalColorId: 'yellow',
    defaultSideStoneId: 'natural-melee',
    defaultDiamond: {
      sizeId: '4.5ly',
      colorId: 'F',
      clarityId: 'VS1',
      labId: 'igi-lab',
    },
    baseShellPriceVnd: 9_200_000,
    featured: true,
    isSampleData: true,
    shortDesc: {
      vi: 'Đai nhẫn Cathedral nâng cao thanh thoát đính kim cương tấm dọc hai bên thân nhẫn.',
      en: 'Elevated cathedral shoulders lined with sparkling melee diamonds leading to a luminous crown.',
    },
    craftStory: {
      vi: 'Góc nhìn nghiêng khoe trọn thiết kế cầu vòm chữ V thoáng sáng, phù hợp cho cả kim cương thiên nhiên lẫn kim cương nuôi cấy CVD.',
      en: 'Open gallery bridge lets light enter from every angle, ideal for both natural and IGI-certified CVD diamonds.',
    },
    images: [
      '/src/assets/images/hero_diamond_ring_1796721516207.jpg',
      '/src/assets/images/ring_halo_rose_1796721516539.jpg',
      '/src/assets/images/ring_solitaire_white_1796721517189.jpg',
    ],
    bandWidthMm: '1.9 mm',
    certificateNote: {
      vi: 'Hỗ trợ chọn kim cương Lab-Grown CVD tiết kiệm tới 65% với thông số quang học tương đương.',
      en: 'Available with IGI Lab-Grown CVD diamonds offering identical optical brilliance.',
    },
  },
  {
    id: 'prod-eternelle-06',
    sku: 'OTDQ-WD319',
    slug: 'cap-nhan-cuoi-serenade-classic-gold',
    name: {
      vi: 'Cặp Nhẫn Cưới Serenade Classic 18K',
      en: 'Serenade Classic 18K Gold Wedding Pair',
    },
    collection: { vi: 'Eternelle Wedding', en: 'Eternelle Wedding' },
    collectionSlug: 'eternelle-wedding',
    categoryId: 'wedding',
    styleId: 'classic',
    defaultMaterialId: '18k',
    defaultMetalColorId: 'yellow',
    defaultSideStoneId: 'none',
    defaultDiamond: {
      sizeId: 'shell-only',
      colorId: 'F',
      clarityId: 'VS1',
      labId: 'gia-natural',
    },
    baseShellPriceVnd: 11_800_000,
    featured: true,
    isSampleData: true,
    shortDesc: {
      vi: 'Cặp nhẫn cưới trơn bóng cổ điển vát cạnh tinh tế, biểu tượng của sự gắn kết bền lâu.',
      en: 'Refined court-profile classic wedding bands with mirror polish and soft chamfered edges.',
    },
    craftStory: {
      vi: 'Chế tác từ vàng 18K nguyên khối chuẩn tuổi 750, cân bằng trọng lượng đầm tay và độ bền qua nhiều thập kỷ.',
      en: 'Forged in solid 750 hallmark gold for enduring weight, warm luster, and generational longevity.',
    },
    images: [
      '/src/assets/images/hero_diamond_ring_1796721516207.jpg',
      '/src/assets/images/ring_wedding_pair_1796721517921.jpg',
    ],
    bandWidthMm: '4.0 mm / 3.0 mm',
    certificateNote: {
      vi: 'Kèm phiếu kiểm định tuổi vàng & dịch vụ khắc tên cặp đôi miễn phí.',
      en: 'Certified 750 gold purity with complimentary inside-band engraving.',
    },
  },
  {
    id: 'prod-sovereign-07',
    sku: 'OTDQ-MN502',
    slug: 'nhan-nam-sovereign-signet-diamond',
    name: {
      vi: 'Nhẫn Nam Sovereign Signet Kim Cương',
      en: "Sovereign Signet Men's Diamond Ring",
    },
    collection: { vi: 'Sovereign Royal', en: 'Sovereign Royal' },
    collectionSlug: 'sovereign-royal',
    categoryId: 'mens',
    styleId: 'three-stone',
    defaultMaterialId: '18k',
    defaultMetalColorId: 'white',
    defaultSideStoneId: 'natural-melee',
    defaultDiamond: {
      sizeId: '5.4ly',
      colorId: 'E',
      clarityId: 'VVS2',
      labId: 'gia-natural',
    },
    baseShellPriceVnd: 18_500_000,
    featured: false,
    isSampleData: true,
    shortDesc: {
      vi: 'Phom nhẫn nam bản vuông dứt khoát, chấu chìm bảo vệ viên chủ an toàn và lịch lãm.',
      en: 'Structured architectural men’s ring featuring a flush-bezel setting for enduring executive poise.',
    },
    craftStory: {
      vi: 'Thiết kế đặc ruột trọng lượng cao, đường vát cạnh mạnh mẽ tôn khí chất phái mạnh trong mọi dịp trang trọng.',
      en: 'Solid-back craftsmanship with crisp chamfered facets engineered for commanding presence.',
    },
    images: [
      '/src/assets/images/ring_wedding_pair_1796721517921.jpg',
      '/src/assets/images/ring_royal_emerald_1796721517262.jpg',
    ],
    bandWidthMm: '6.5 mm',
    certificateNote: {
      vi: 'Thiết kế riêng theo ni tay nam 14–22 và tùy chọn khắc dấu ấn cá nhân.',
      en: 'Custom-crafted for men’s sizes 14–22 with bespoke monogram engraving.',
    },
  },
  {
    id: 'prod-aura-08',
    sku: 'OTDQ-FN605',
    slug: 'nhan-thoi-trang-laurel-halo-pavé',
    name: {
      vi: 'Nhẫn Thời Trang Laurel Double-Row Pavé',
      en: 'Laurel Double-Row Pavé Diamond Ring',
    },
    collection: { vi: 'Aura Halo', en: 'Aura Halo' },
    collectionSlug: 'aura-halo',
    categoryId: 'fashion',
    styleId: 'halo',
    defaultMaterialId: '14k',
    defaultMetalColorId: 'white',
    defaultSideStoneId: 'lab-melee',
    defaultDiamond: {
      sizeId: '4.5ly',
      colorId: 'E',
      clarityId: 'VVS2',
      labId: 'igi-lab',
    },
    baseShellPriceVnd: 9_600_000,
    featured: false,
    isSampleData: true,
    shortDesc: {
      vi: 'Nét nữ tính hiện đại với cụm đá Halo thanh thoát phù hợp đeo tiệc và kỷ niệm ngày cưới.',
      en: 'Modern radiant halo with refined double-row pavé detail, effortless for anniversaries and evening wear.',
    },
    craftStory: {
      vi: 'Có thể đặt chế tác riêng bằng vàng 14K, 18K hoặc Platinum cùng viên chủ GIA/IGI theo ngân sách.',
      en: 'Bespoke made-to-order in 14K, 18K, or Platinum with your preferred GIA or IGI diamond.',
    },
    images: [
      '/src/assets/images/ring_halo_rose_1796721516539.jpg',
      '/src/assets/images/ring_royal_emerald_1796721517262.jpg',
    ],
    bandWidthMm: '2.1 mm',
    certificateNote: {
      vi: 'Bảo hành làm sạch siêu âm & kiểm tra ổ chấu định kỳ miễn phí.',
      en: 'Includes complimentary periodic prong inspection and ultrasonic cleaning.',
    },
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    customerName: 'Nguyễn Minh Quân & Thảo Vy',
    location: 'TP. Thủ Đức, TP.HCM',
    ringType: 'wedding',
    productSku: 'OTDQ-WD308',
    productTitle: {
      vi: 'Cặp Nhẫn Cưới Eternelle Platinum & Pavé',
      en: 'Eternelle Platinum & Pavé Wedding Band Pair',
    },
    rating: 5,
    date: '2026-10-18',
    comment: {
      vi: 'Tụi mình ghé showroom 106 Võ Văn Ngân đặt cặp nhẫn cưới Platinum. Bảng giá vỏ và đá tách bạch rõ ràng ngay khi tư vấn qua Zalo, đeo cực kỳ êm tay và khắc tên sắc nét.',
      en: 'Visited the 106 Vo Van Ngan showroom for our platinum bands. Pricing breakdown was transparent on Zalo beforehand, and the comfort-fit feel is remarkable.',
    },
    verifiedLabel: { vi: 'Khách hàng nhẫn cưới thực tế (Mẫu tham khảo)', en: 'Verified Wedding Client (Sample)' },
    isSampleData: true,
  },
  {
    id: 'rev-2',
    customerName: 'Trần Hoàng Nam',
    location: 'Quận 2, TP.HCM',
    ringType: 'engagement',
    productSku: 'OTDQ-NC101',
    productTitle: {
      vi: 'Nhẫn Cầu Hôn Lumina Six-Prong Solitaire',
      en: 'Lumina Six-Prong Solitaire Engagement Ring',
    },
    rating: 5,
    date: '2026-09-29',
    comment: {
      vi: 'Nhờ chuyên viên OTDQ tư vấn chọn viên 5.4 ly nước F độ sạch VVS2 kiểm định GIA qua Zalo lúc tối muộn, giao đúng hẹn để mình kịp cầu hôn ở Đà Lạt. Bạn gái rất ưng vì chấu mảnh và bắt sáng tốt.',
      en: 'OTDQ helped me select a 5.4mm F VVS2 GIA stone late in the evening via Zalo and delivered on schedule for my Da Lat proposal. The six-prong crown sparkles beautifully.',
    },
    verifiedLabel: { vi: 'Khách hàng nhẫn cầu hôn (Mẫu tham khảo)', en: 'Verified Engagement Client (Sample)' },
    isSampleData: true,
  },
  {
    id: 'rev-3',
    customerName: 'Lê Ngọc Anh',
    location: 'Bình Thạnh, TP.HCM',
    ringType: 'engagement',
    productSku: 'OTDQ-NC204',
    productTitle: {
      vi: 'Nhẫn Cầu Hôn Aura Oval Halo Champagne',
      en: 'Aura Oval Halo Champagne Engagement Ring',
    },
    rating: 5,
    date: '2026-08-14',
    comment: {
      vi: 'Mình thích màu vàng hồng Champagne và vòng Halo ôm sát viên chủ. OTDQ gửi video soi mã cạnh GIA thực tế trước khi nhận hàng nên rất yên tâm.',
      en: 'I loved the warm rose gold and tight halo proportions. Receiving a loupe video of the GIA laser inscription before pickup gave complete peace of mind.',
    },
    verifiedLabel: { vi: 'Khách hàng thiết kế riêng (Mẫu tham khảo)', en: 'Verified Bespoke Client (Sample)' },
    isSampleData: true,
  },
  {
    id: 'rev-4',
    customerName: 'Phạm Đức Thịnh',
    location: 'Quận 7, TP.HCM',
    ringType: 'mens',
    productSku: 'OTDQ-MN502',
    productTitle: {
      vi: 'Nhẫn Nam Sovereign Signet Kim Cương',
      en: "Sovereign Signet Men's Diamond Ring",
    },
    rating: 5,
    date: '2026-07-22',
    comment: {
      vi: 'Đặt riêng nhẫn nam vàng trắng 18K gắn viên 5.4 ly. Form nhẫn đầm chắc, các cạnh vát rất sắc sảo chứ không thô như hàng đúc đại trà.',
      en: 'Commissioned the 18K white gold signet with a 5.4mm diamond. Solid weight and crisp architectural bevels—clearly hand-finished.',
    },
    verifiedLabel: { vi: 'Khách hàng nhẫn nam (Mẫu tham khảo)', en: "Verified Men's Ring Client (Sample)" },
    isSampleData: true,
  },
  {
    id: 'rev-5',
    customerName: 'Võ Minh Thư',
    location: 'Biên Hòa, Đồng Nai',
    ringType: 'fashion',
    productSku: 'OTDQ-RY412',
    productTitle: {
      vi: 'Nhẫn Kim Cương Sovereign Emerald Three-Stone',
      en: 'Sovereign Emerald Three-Stone Diamond Ring',
    },
    rating: 5,
    date: '2026-06-11',
    comment: {
      vi: 'Mình chọn bản Lab-Grown CVD kiểm định IGI cho chiếc Emerald Three-Stone để đeo đi tiệc. Giá mềm hơn nhiều mà độ lửa và giác cắt chuẩn không tì vết.',
      en: 'Chose an IGI Lab-Grown CVD center for the Emerald Three-Stone. Remarkable value while keeping immaculate step-cut precision.',
    },
    verifiedLabel: { vi: 'Khách hàng Lab-Grown CVD (Mẫu tham khảo)', en: 'Verified CVD Client (Sample)' },
    isSampleData: true,
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'art-1',
    slug: 'kim-cuong-thien-nhien-va-lab-grown-cvd-4cs',
    category: 'diamond',
    title: {
      vi: 'Kim Cương Thiên Nhiên GIA & Kim Cương Nuôi Cấy CVD: Nên Chọn Loại Nào?',
      en: 'Natural GIA Diamonds vs. Lab-Grown CVD: How to Choose Wisely',
    },
    excerpt: {
      vi: 'So sánh cấu trúc tinh thể, giá trị tích lũy, chứng thư GIA/IGI và cách cân đối 4Cs (Carat, Color, Clarity, Cut) theo ngân sách thực tế.',
      en: 'Compare crystal structure, long-term value, GIA/IGI grading reports, and how to balance the 4Cs within your budget.',
    },
    readMinutes: 5,
    publishedAt: '2026-11-12',
    coverImage: '/src/assets/images/ring_royal_emerald_1796721517262.jpg',
    isSampleData: true,
    sections: [
      {
        heading: {
          vi: '1. Bản chất vật lý & quang học giống nhau 100%',
          en: '1. Identical Physical & Optical Properties',
        },
        body: {
          vi: 'Cả kim cương thiên nhiên và kim cương nuôi cấy CVD đều là carbon tinh khiết kết tinh lập phương, có độ cứng 10 Mohs và chỉ số khúc xạ 2.42. Sự khác biệt nằm ở nguồn gốc hình thành và tính khan hiếm tự nhiên.',
          en: 'Both natural and CVD lab-grown diamonds share pure cubic carbon composition, 10 Mohs hardness, and 2.42 refractive index. The distinction lies in geological rarity and resale retention.',
        },
      },
      {
        heading: {
          vi: '2. Chiến lược cân đối 4Cs tại OTDQ Diamond',
          en: '2. Balancing the 4Cs at OTDQ Diamond',
        },
        body: {
          vi: 'Để viên chủ rực lửa nhất, hãy ưu tiên giác cắt Excellent (Cut) trước tiên. Tiếp theo, nước màu F–G và độ tinh khiết VS1–VVS2 mang lại vẻ trắng sạch hoàn toàn bằng mắt thường mà không đội chi phí quá cao.',
          en: 'Always prioritize Excellent Cut for maximum fire. Pairing F–G color with VS1–VVS2 clarity achieves eye-clean brilliance without paying steep premiums for microscopic perfection.',
        },
      },
    ],
  },
  {
    id: 'art-2',
    slug: 'so-sanh-vang-14k-18k-va-bach-kim-platinum',
    category: 'material',
    title: {
      vi: 'Vàng 14K, Vàng 18K Hay Bạch Kim Platinum PT950 Cho Nhẫn Đeo Hằng Ngày?',
      en: '14K Gold, 18K Gold, or Platinum PT950 for Everyday Rings?',
    },
    excerpt: {
      vi: 'Hiểu rõ độ cứng, sắc trắng tự nhiên, trọng lượng riêng và chi phí bảo dưỡng của từng chất liệu vỏ nhẫn cao cấp.',
      en: 'Understand hardness, natural whiteness, density, and lifetime maintenance across luxury ring metals.',
    },
    readMinutes: 4,
    publishedAt: '2026-10-28',
    coverImage: '/src/assets/images/ring_wedding_pair_1796721517921.jpg',
    isSampleData: true,
    sections: [
      {
        heading: {
          vi: 'Vàng 14K & 18K: Cân bằng sắc ấm và độ bền',
          en: '14K & 18K Gold: Balancing Warmth and Strength',
        },
        body: {
          vi: 'Vàng 14K (58.5% vàng nguyên chất) có độ cứng cao hơn, ít trầy xước khi vận động nhiều. Vàng 18K (75% vàng nguyên chất) là chuẩn mực trang sức cao cấp với sắc vàng hoặc vàng hồng đậm đà và giá trị cao.',
          en: '14K gold (58.5% pure) offers higher scratch resistance for active hands, while 18K gold (75% pure) delivers richer hue and prestige standard in fine jewelry.',
        },
      },
      {
        heading: {
          vi: 'Platinum PT950: Trắng vĩnh cửu & bảo vệ chấu chắc chắn',
          en: 'Platinum PT950: Eternal White & Secure Prongs',
        },
        body: {
          vi: 'Platinum có sắc trắng tự nhiên không phai ngả vàng như vàng trắng cần xi lại định kỳ, đồng thời độ dẻo dai giúp ôm chặt chấu kim cương chủ suốt hàng chục năm.',
          en: 'Naturally white forever without rhodium replating, platinum offers dense prong security that keeps center stones safe across decades.',
        },
      },
    ],
  },
  {
    id: 'art-3',
    slug: 'huong-dan-do-ni-tay-va-chon-nhan-cuoi',
    category: 'sizing',
    title: {
      vi: 'Bí Quyết Đo Ni Tay Chuẩn Xác & Chọn Cặp Nhẫn Cưới Phù Hợp Dáng Tay',
      en: 'Precision Ring Sizing & Matching Wedding Bands to Hand Proportions',
    },
    excerpt: {
      vi: 'Tránh sai số ni tay do thời tiết, bản đai nhẫn dày mỏng và cách chọn cặp nhẫn cưới hài hòa cho cả hai.',
      en: 'Account for temperature shifts and band widths when measuring ring size and pairing wedding bands.',
    },
    readMinutes: 4,
    publishedAt: '2026-10-05',
    coverImage: '/src/assets/images/hero_diamond_ring_1796721516207.jpg',
    isSampleData: true,
    sections: [
      {
        heading: {
          vi: 'Lưu ý khi đo ni tay tại nhà',
          en: 'Key Rules for Accurate At-Home Sizing',
        },
        body: {
          vi: 'Nên đo vào cuối ngày khi nhiệt độ tay ổn định. Với các mẫu nhẫn cưới bản rộng từ 4.5 mm trở lên, hãy cân nhắc tăng thêm 0.5–1 ni so với nhẫn mảnh để đeo thoải mái.',
          en: 'Measure in the evening when fingers are at normal temperature. For wider bands above 4.5mm, consider sizing up half to one size for comfort.',
        },
      },
    ],
  },
  {
    id: 'art-4',
    slug: 'cach-bao-quan-va-ve-sinh-trang-suc-kim-cuong',
    category: 'care',
    title: {
      vi: 'Cách Bảo Quản & Làm Sạch Nhẫn Kim Cương Giữ Độ Lửa Sáng Như Mới',
      en: 'Caring for Diamond Jewelry to Preserve Lifelong Brilliance',
    },
    excerpt: {
      vi: 'Kim cương dễ bám dầu tự nhiên làm giảm phản xạ ánh sáng. Hướng dẫn vệ sinh an toàn tại nhà và lịch bảo dưỡng định kỳ.',
      en: 'Diamonds attract natural oils that dull light return. Learn safe home care and periodic prong checkups.',
    },
    readMinutes: 3,
    publishedAt: '2026-09-18',
    coverImage: '/src/assets/images/atelier_craftsmanship_1796721517332.jpg',
    isSampleData: true,
    sections: [
      {
        heading: {
          vi: 'Quy trình vệ sinh 10 phút an toàn tại nhà',
          en: '10-Minute Safe At-Home Cleaning Routine',
        },
        body: {
          vi: 'Ngâm nhẫn trong nước ấm pha vài giọt nước rửa dịu nhẹ trong 15 phút, dùng bàn chải lông siêu mềm chải nhẹ phần mặt sau chấu rồi lau khô bằng khăn sợi microfiber. Ghé OTDQ 6 tháng/lần để siêu âm và kiểm tra độ khít chấu miễn phí.',
          en: 'Soak in warm water with mild dish soap for 15 minutes, brush gently beneath the gallery with a soft bristle brush, and pat dry. Visit OTDQ every 6 months for complimentary ultrasonic cleaning.',
        },
      },
    ],
  },
];
