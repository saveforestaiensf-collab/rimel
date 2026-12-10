export type Language = 'fr' | 'en' | 'ar';

export type RouteView =
  | 'home'
  | 'shop'
  | 'product'
  | 'collection'
  | 'maison'
  | 'contact'
  | 'checkout'
  | 'admin';

export interface LocalizedText {
  fr: string;
  en: string;
  ar: string;
}

export interface OlfactoryPyramid {
  top: string[];
  heart: string[];
  base: string[];
  isConfigured: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: LocalizedText;
  collectionId: string;
  volume: string;
  category: string;
  olfactoryFamily: string;
  shortDescription: LocalizedText;
  description: LocalizedText;
  priceDzd: number | null;
  available: boolean;
  stock: number;
  featured: boolean;
  images: string[];
  notes: OlfactoryPyramid;
  composition: LocalizedText;
  usageAdvice: LocalizedText;
}

export interface Collection {
  id: string;
  name: string;
  tagline: LocalizedText;
  description: LocalizedText;
  heroImage: string;
  active: boolean;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'preparing'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

export type DeliveryMethod = 'home' | 'stop_desk';

export interface Order {
  id: string;
  reference: string;
  createdAt: string;
  status: OrderStatus;
  customer: {
    fullName: string;
    phone: string;
    secondaryPhone?: string;
    wilayaCode: string;
    wilayaName: string;
    commune: string;
    address: string;
    notes?: string;
  };
  deliveryMethod: DeliveryMethod;
  paymentMethod: 'cod';
  items: {
    productId: string;
    productName: string;
    volume: string;
    unitPriceDzd: number;
    quantity: number;
  }[];
  subtotalDzd: number;
  deliveryFeeDzd: number;
  totalDzd: number;
  isDemo: true;
}

export interface WilayaRate {
  code: string;
  nameFr: string;
  nameAr: string;
  communes: string[];
  homePriceDzd: number;
  stopDeskPriceDzd: number;
  stopDeskAvailable: boolean;
}

export interface Subscriber {
  id: string;
  email: string;
  whatsapp?: string;
  consent: boolean;
  createdAt: string;
  language: Language;
}

export interface SiteContent {
  heroKicker: LocalizedText;
  heroTitle: LocalizedText;
  heroSlogan: LocalizedText;
  heroSubtitle: LocalizedText;
  collectionKicker: LocalizedText;
  collectionTitle: LocalizedText;
  collectionDescription: LocalizedText;
  essenceTitle: LocalizedText;
  essenceDescription: LocalizedText;
  brandStoryQuote: LocalizedText;
  brandStoryBody: LocalizedText;
}

export interface SiteSettings {
  brandEmail: string;
  emailActive: boolean;
  whatsappNumber: string;
  whatsappActive: boolean;
  instagramUrl: string;
  instagramActive: boolean;
  tiktokUrl: string;
  tiktokActive: boolean;
  demoOrderPrefix: string;
  defaultCurrency: 'DZD';
}
