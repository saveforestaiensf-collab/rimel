import React, { createContext, useContext, useEffect, useState } from 'react';
import { ALGERIA_WILAYAS } from '../data/algeria';
import {
  INITIAL_COLLECTIONS,
  INITIAL_CONTENT,
  INITIAL_PRODUCTS,
  INITIAL_SETTINGS,
} from '../data/initialStore';
import { TRANSLATIONS, TranslationBundle } from '../data/translations';
import { AssetKey, RIMEL_ASSETS } from '../lib/assets';
import {
  CartItem,
  Collection,
  Language,
  Order,
  Product,
  RouteView,
  SiteContent,
  SiteSettings,
  Subscriber,
  WilayaRate,
} from '../types/rimel';

interface PersistedState {
  language: Language;
  products: Product[];
  collections: Collection[];
  cart: CartItem[];
  orders: Order[];
  wilayas: WilayaRate[];
  subscribers: Subscriber[];
  content: SiteContent;
  settings: SiteSettings;
  assetOverrides: Partial<Record<AssetKey, string>>;
}

const STORAGE_KEY = 'rimel_maison_store_v1';

const getDefaultState = (): PersistedState => ({
  language: 'fr',
  products: INITIAL_PRODUCTS,
  collections: INITIAL_COLLECTIONS,
  cart: [],
  orders: [],
  wilayas: ALGERIA_WILAYAS,
  subscribers: [],
  content: INITIAL_CONTENT,
  settings: INITIAL_SETTINGS,
  assetOverrides: {},
});

const loadInitialState = (): PersistedState => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const defaults = getDefaultState();
    return {
      ...defaults,
      ...parsed,
      products: parsed.products && parsed.products.length > 0 ? parsed.products : defaults.products,
      collections:
        parsed.collections && parsed.collections.length > 0
          ? parsed.collections
          : defaults.collections,
      wilayas: parsed.wilayas && parsed.wilayas.length > 0 ? parsed.wilayas : defaults.wilayas,
      content: { ...defaults.content, ...(parsed.content || {}) },
      settings: { ...defaults.settings, ...(parsed.settings || {}) },
      assetOverrides: parsed.assetOverrides || {},
    };
  } catch {
    return getDefaultState();
  }
};

interface StoreContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationBundle;
  isRtl: boolean;
  route: RouteView;
  selectedProductSlug: string;
  navigate: (route: RouteView, slug?: string) => void;
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  collections: Collection[];
  setCollections: React.Dispatch<React.SetStateAction<Collection[]>>;
  cart: CartItem[];
  addToCart: (productId: string, quantity?: number, openDrawer?: boolean) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  orders: Order[];
  createOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  wilayas: WilayaRate[];
  setWilayas: React.Dispatch<React.SetStateAction<WilayaRate[]>>;
  subscribers: Subscriber[];
  addSubscriber: (sub: Omit<Subscriber, 'id' | 'createdAt'>) => void;
  content: SiteContent;
  setContent: React.Dispatch<React.SetStateAction<SiteContent>>;
  settings: SiteSettings;
  setSettings: React.Dispatch<React.SetStateAction<SiteSettings>>;
  getAssetSrc: (key: AssetKey) => string;
  assetOverrides: Partial<Record<AssetKey, string>>;
  setAssetOverride: (key: AssetKey, dataUrl: string | null) => void;
  resetAllDemoData: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [initial] = useState<PersistedState>(() => loadInitialState());
  const [language, setLanguage] = useState<Language>(initial.language);
  const [products, setProducts] = useState<Product[]>(initial.products);
  const [collections, setCollections] = useState<Collection[]>(initial.collections);
  const [cart, setCart] = useState<CartItem[]>(initial.cart);
  const [orders, setOrders] = useState<Order[]>(initial.orders);
  const [wilayas, setWilayas] = useState<WilayaRate[]>(initial.wilayas);
  const [subscribers, setSubscribers] = useState<Subscriber[]>(initial.subscribers);
  const [content, setContent] = useState<SiteContent>(initial.content);
  const [settings, setSettings] = useState<SiteSettings>(initial.settings);
  const [assetOverrides, setAssetOverrides] = useState<Partial<Record<AssetKey, string>>>(
    initial.assetOverrides
  );

  const [route, setRoute] = useState<RouteView>('home');
  const [selectedProductSlug, setSelectedProductSlug] = useState<string>('velours');
  const [isCartOpen, setCartOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);

  const isRtl = language === 'ar';

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  }, [language, isRtl]);

  useEffect(() => {
    const payload: PersistedState = {
      language,
      products,
      collections,
      cart,
      orders,
      wilayas,
      subscribers,
      content,
      settings,
      assetOverrides,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage quota errors
    }
  }, [
    language,
    products,
    collections,
    cart,
    orders,
    wilayas,
    subscribers,
    content,
    settings,
    assetOverrides,
  ]);

  const navigate = (nextRoute: RouteView, slug?: string) => {
    if (slug) setSelectedProductSlug(slug);
    setRoute(nextRoute);
    setCartOpen(false);
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (productId: string, quantity = 1, openDrawer = true) => {
    const product = products.find((p) => p.id === productId);
    if (!product || !product.available || product.priceDzd === null || product.stock <= 0) {
      return;
    }
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity: Math.min(product.stock, item.quantity + quantity) }
            : item
        );
      }
      return [...prev, { productId, quantity: Math.min(product.stock, quantity) }];
    });
    if (openDrawer) setCartOpen(true);
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    const product = products.find((p) => p.id === productId);
    const maxQty = product ? Math.max(1, product.stock) : 99;
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity: Math.min(maxQty, quantity) } : item
      )
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => {
    const prod = products.find((p) => p.id === item.productId);
    return sum + (prod?.priceDzd ?? 0) * item.quantity;
  }, 0);

  const createOrder = (order: Order) => {
    setOrders((prev) => [order, ...prev]);
    setProducts((prev) =>
      prev.map((p) => {
        const ordered = order.items.find((i) => i.productId === p.id);
        if (!ordered) return p;
        const nextStock = Math.max(0, p.stock - ordered.quantity);
        return { ...p, stock: nextStock, available: nextStock > 0 ? p.available : false };
      })
    );
    clearCart();
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
  };

  const addSubscriber = (sub: Omit<Subscriber, 'id' | 'createdAt'>) => {
    setSubscribers((prev) => {
      if (prev.some((s) => s.email.toLowerCase() === sub.email.toLowerCase())) {
        return prev;
      }
      return [
        {
          ...sub,
          id: `sub_${Date.now()}`,
          createdAt: new Date().toISOString(),
        },
        ...prev,
      ];
    });
  };

  const getAssetSrc = (key: AssetKey): string => {
    return assetOverrides[key] || RIMEL_ASSETS[key].src;
  };

  const setAssetOverride = (key: AssetKey, dataUrl: string | null) => {
    setAssetOverrides((prev) => {
      const next = { ...prev };
      if (!dataUrl) {
        delete next[key];
      } else {
        next[key] = dataUrl;
      }
      return next;
    });
  };

  const resetAllDemoData = () => {
    const fresh = getDefaultState();
    setLanguage(fresh.language);
    setProducts(fresh.products);
    setCollections(fresh.collections);
    setCart([]);
    setOrders([]);
    setWilayas(fresh.wilayas);
    setSubscribers([]);
    setContent(fresh.content);
    setSettings(fresh.settings);
    setAssetOverrides({});
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <StoreContext.Provider
      value={{
        language,
        setLanguage,
        t: TRANSLATIONS[language],
        isRtl,
        route,
        selectedProductSlug,
        navigate,
        isCartOpen,
        setCartOpen,
        isSearchOpen,
        setSearchOpen,
        products,
        setProducts,
        collections,
        setCollections,
        cart,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        cartSubtotal,
        orders,
        createOrder,
        updateOrderStatus,
        wilayas,
        setWilayas,
        subscribers,
        addSubscriber,
        content,
        setContent,
        settings,
        setSettings,
        getAssetSrc,
        assetOverrides,
        setAssetOverride,
        resetAllDemoData,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}

export function formatDzd(amount: number | null | undefined, currencyLabel = 'DZD'): string {
  if (amount === null || amount === undefined) return '';
  return `${new Intl.NumberFormat('fr-DZ').format(amount)} ${currencyLabel}`;
}
