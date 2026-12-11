import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { collection, doc, getDoc, getDocs, limit, query } from 'firebase/firestore';
import { auth, db, signInWithGoogle, signOutUser } from '../lib/firebase';
import { DEFAULT_SITE_CONFIG, INITIAL_SEASONAL_CAMPAIGNS } from '../data/catalog';
import type { CartItem, Product, SeasonalCampaignData, SiteConfigData } from '../types/domain';

interface AppContextValue {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  authNotice: string | null;
  clearAuthNotice: () => void;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  getIdToken: () => Promise<string | null>;

  siteConfig: SiteConfigData;
  campaigns: SeasonalCampaignData[];
  activeCampaign: SeasonalCampaignData;

  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  cartHasAlcohol: boolean;
  addToCart: (product: Product, quantity?: number, variant?: string) => void;
  updateCartQuantity: (productId: string, variant: string | undefined, quantity: number) => void;
  removeFromCart: (productId: string, variant?: string) => void;
  clearCart: () => void;
  lastAddedNotice: string | null;
}

const AppContext = createContext<AppContextValue | null>(null);

const CART_STORAGE_KEY = 'depp_society_cart_v1';
const ADMIN_EMAIL = 'nuelshima@gmail.com';

function resolveActiveCampaign(campaigns: SeasonalCampaignData[]): SeasonalCampaignData {
  const nowIso = new Date().toISOString().slice(0, 10);
  const activeByDate = campaigns.find(
    (c) => c.status !== 'Paused' && nowIso >= c.startDate && nowIso <= c.endDate
  );
  if (activeByDate) return activeByDate;
  const activeExplicit = campaigns.find((c) => c.status === 'Active');
  return activeExplicit ?? campaigns[0];
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [siteConfig, setSiteConfig] = useState<SiteConfigData>(DEFAULT_SITE_CONFIG);
  const [campaigns, setCampaigns] = useState<SeasonalCampaignData[]>(INITIAL_SEASONAL_CAMPAIGNS);
  const [lastAddedNotice, setLastAddedNotice] = useState<string | null>(null);
  const [authNotice, setAuthNotice] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore invalid storage
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore quota errors
    }
  }, [cart]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  // Load editable config & campaigns from Firestore if seeded (fallback gracefully to defaults)
  useEffect(() => {
    let cancelled = false;
    async function loadRemoteConfig() {
      try {
        const configSnap = await getDoc(doc(db, 'siteConfig', 'main'));
        if (!cancelled && configSnap.exists()) {
          const data = configSnap.data() as Partial<SiteConfigData>;
          setSiteConfig((prev) => ({
            ...prev,
            ...data,
          }));
        }
      } catch {
        // Default config remains active until admin seeds Firestore
      }

      try {
        const campSnap = await getDocs(query(collection(db, 'campaigns'), limit(12)));
        if (!cancelled && !campSnap.empty) {
          const list = campSnap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<SeasonalCampaignData, 'id'>),
          }));
          setCampaigns(list);
        }
      } catch {
        // Default campaigns remain active
      }
    }
    void loadRemoteConfig();
    return () => {
      cancelled = true;
    };
  }, []);

  const isAdmin = useMemo(() => {
    if (!user || !user.emailVerified) return false;
    return (user.email || '').toLowerCase() === ADMIN_EMAIL;
  }, [user]);

  const clearAuthNotice = useCallback(() => {
    setAuthNotice(null);
  }, []);

  const loginWithGoogle = useCallback(async () => {
    if (authBusy) return;
    setAuthBusy(true);
    setAuthNotice(null);
    try {
      const result = await signInWithGoogle();
      if (!result.success && result.message) {
        setAuthNotice(result.message);
      }
    } finally {
      setAuthBusy(false);
    }
  }, [authBusy]);

  const logout = useCallback(async () => {
    setAuthNotice(null);
    await signOutUser();
  }, []);

  const getIdToken = useCallback(async () => {
    if (!auth.currentUser) return null;
    return auth.currentUser.getIdToken();
  }, []);

  const addToCart = useCallback((product: Product, quantity = 1, variant?: string) => {
    const qty = Math.max(1, Math.min(25, Math.floor(quantity)));
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === product.id && (item.variant || '') === (variant || '')
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: Math.min(25, next[idx].quantity + qty) };
        return next;
      }
      return [
        ...prev,
        {
          productId: product.id,
          sku: product.sku,
          name: product.name,
          category: product.category,
          price: product.price,
          image: product.image,
          quantity: qty,
          variant,
          requiresAge21: product.requiresAge21,
        },
      ];
    });
    setLastAddedNotice(`Added ${product.name} to bag`);
    window.setTimeout(() => setLastAddedNotice(null), 3200);
  }, []);

  const updateCartQuantity = useCallback(
    (productId: string, variant: string | undefined, quantity: number) => {
      if (quantity <= 0) {
        setCart((prev) =>
          prev.filter(
            (item) => !(item.productId === productId && (item.variant || '') === (variant || ''))
          )
        );
        return;
      }
      setCart((prev) =>
        prev.map((item) =>
          item.productId === productId && (item.variant || '') === (variant || '')
            ? { ...item, quantity: Math.min(25, quantity) }
            : item
        )
      );
    },
    []
  );

  const removeFromCart = useCallback((productId: string, variant?: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && (item.variant || '') === (variant || ''))
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartCount = useMemo(() => cart.reduce((acc, item) => acc + item.quantity, 0), [cart]);
  const cartSubtotal = useMemo(
    () => cart.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [cart]
  );
  const cartHasAlcohol = useMemo(() => cart.some((item) => Boolean(item.requiresAge21)), [cart]);
  const activeCampaign = useMemo(() => resolveActiveCampaign(campaigns), [campaigns]);

  const value: AppContextValue = {
    user,
    authReady,
    isAdmin,
    authNotice,
    clearAuthNotice,
    loginWithGoogle,
    logout,
    getIdToken,
    siteConfig,
    campaigns,
    activeCampaign,
    cart,
    cartCount,
    cartSubtotal,
    cartHasAlcohol,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    lastAddedNotice,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
