export type Locale = 'vi' | 'en';

export type PageRoute =
  | 'home'
  | 'catalog'
  | 'product'
  | 'about'
  | 'blog'
  | 'reviews'
  | 'appointment';

export type MaterialId = '14k' | '18k' | 'platinum';
export type MetalColorId = 'white' | 'yellow' | 'rose';
export type RingCategoryId = 'engagement' | 'wedding' | 'fashion' | 'mens';
export type RingStyleId = 'solitaire' | 'halo' | 'pave' | 'classic' | 'three-stone' | 'emerald';
export type SideStoneId = 'none' | 'cz' | 'natural-melee' | 'lab-melee';
export type ProngHeightId = 'standard' | 'high-light' | 'low-profile';

export type DiamondSizeId = 'shell-only' | '3.6ly' | '4.5ly' | '5.4ly' | '6.3ly' | '7.2ly';
export type DiamondColorId = 'D' | 'E' | 'F' | 'G' | 'H';
export type DiamondClarityId = 'IF' | 'VVS1' | 'VVS2' | 'VS1' | 'VS2';
export type DiamondLabId = 'gia-natural' | 'igi-natural' | 'igi-lab';

export interface BilingualText {
  vi: string;
  en: string;
}

export interface DiamondSelection {
  sizeId: DiamondSizeId;
  colorId: DiamondColorId;
  clarityId: DiamondClarityId;
  labId: DiamondLabId;
}

export interface ProductConfiguration {
  materialId: MaterialId;
  metalColorId: MetalColorId;
  categoryId: RingCategoryId;
  styleId: RingStyleId;
  ringSize: number; // VN Ni tay: 7..20
  sideStoneId: SideStoneId;
  prongHeightId: ProngHeightId;
  engravingText: string;
  customNote: string;
  diamond: DiamondSelection;
}

export interface PriceBreakdown {
  shellBasePrice: number;
  materialAddon: number;
  ringSizeAddon: number;
  shellTotal: number;
  diamondPrice: number;
  sideStoneFee: number;
  engravingFee: number;
  prongFee: number;
  othersTotal: number;
  totalPrice: number;
}

export interface JewelryProduct {
  id: string;
  sku: string;
  slug: string;
  name: BilingualText;
  collection: BilingualText;
  collectionSlug: string;
  categoryId: RingCategoryId;
  styleId: RingStyleId;
  defaultMaterialId: MaterialId;
  defaultMetalColorId: MetalColorId;
  defaultSideStoneId: SideStoneId;
  defaultDiamond: DiamondSelection;
  baseShellPriceVnd: number;
  featured: boolean;
  isSampleData: boolean;
  shortDesc: BilingualText;
  craftStory: BilingualText;
  images: string[];
  bandWidthMm: string;
  certificateNote: BilingualText;
}

export interface ConsultationCartItem {
  itemId: string;
  productId: string;
  sku: string;
  slug: string;
  productName: BilingualText;
  image: string;
  quantity: number;
  configuration: ProductConfiguration;
  breakdown: PriceBreakdown;
}

export interface CatalogFilters {
  search: string;
  categoryId: RingCategoryId | 'all';
  styleId: RingStyleId | 'all';
  materialId: MaterialId | 'all';
  metalColorId: MetalColorId | 'all';
  collectionSlug: string;
  priceRangeId: 'all' | 'under-20m' | '20m-50m' | '50m-100m' | 'over-100m';
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'newest';
}

export interface CustomerReview {
  id: string;
  customerName: string;
  location: string;
  ringType: RingCategoryId;
  productSku: string;
  productTitle: BilingualText;
  rating: number;
  date: string;
  comment: BilingualText;
  verifiedLabel: BilingualText;
  isSampleData: boolean;
}

export interface BlogArticle {
  id: string;
  slug: string;
  category: 'diamond' | 'material' | 'sizing' | 'care';
  title: BilingualText;
  excerpt: BilingualText;
  readMinutes: number;
  publishedAt: string;
  coverImage: string;
  sections: {
    heading: BilingualText;
    body: BilingualText;
  }[];
  isSampleData: boolean;
}

export interface AppointmentSubmission {
  id: string;
  fullName: string;
  phoneOrZalo: string;
  interest: string;
  date: string;
  timeSlot: string;
  format: 'showroom' | 'online';
  notes: string;
  createdAt: string;
}
