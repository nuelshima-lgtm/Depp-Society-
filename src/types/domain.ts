export type ProductCategory =
  | 'Three Hearts Rum'
  | 'Hollywood Vampires'
  | 'Jewellery'
  | 'Art Collection'
  | 'Movie & Collectibles';

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: ProductCategory;
  price: number;
  currency: 'USD';
  priceLabel?: string;
  availability: 'In Stock' | 'Limited Allocation' | 'Authorized Partner Link' | 'Secondary Gallery Inquiry';
  image: string;
  shortDescription: string;
  description: string;
  authenticityNote: string;
  authorizedSeller?: string;
  externalPurchaseUrl?: string;
  requiresAge21?: boolean;
  specs: { label: string; value: string }[];
  variants?: string[];
}

export interface CartItem {
  productId: string;
  sku: string;
  name: string;
  category: ProductCategory;
  price: number;
  image: string;
  quantity: number;
  variant?: string;
  requiresAge21?: boolean;
}

export interface SiteConfigData {
  meetAndGreetHourlyRate: number;
  membershipFee: number;
  recurringMonthlyAmount: number;
  recurringDisclosed: boolean;
  renewalFrequency: string;
  charityPurpose: string;
  verifiedCharityRecipient: string;
  charityVerified: boolean;
  exclusiveBenefits: string[];
  membershipTerms: string[];
}

export interface SeasonalCampaignData {
  id: string;
  slug: string;
  season: string;
  title: string;
  headline: string;
  message: string;
  startDate: string;
  endDate: string;
  hourlyRate: number;
  status: 'Active' | 'Scheduled' | 'Paused';
  bannerTheme: string;
  image: string;
}

export interface SpecialEventPackage {
  id: string;
  title: string;
  price: number;
  tierType: 'Supplied Fixed Price' | 'Proposed Starting Price';
  durationSummary: string;
  description: string;
  requirementsSummary: string;
}

export interface FilmProject {
  id: string;
  year: string;
  title: string;
  role: string;
  director: string;
  status: string;
  synopsis: string;
  distributor: string;
}

export interface NewsArticle {
  id: string;
  date: string;
  category: string;
  title: string;
  readTime: string;
  summary: string;
  body: string;
}

export interface UpcomingEventItem {
  id: string;
  date: string;
  city: string;
  venue: string;
  title: string;
  category: string;
  availability: string;
  notes: string;
}

export type PaymentMethodOption =
  | 'PayPal'
  | 'Cash App'
  | 'Chime'
  | 'International Wire Transfer'
  | 'Local Bank Transfer';
