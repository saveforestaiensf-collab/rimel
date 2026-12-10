import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Boxes,
  Download,
  FileText,
  FolderKanban,
  Image as ImageIcon,
  LayoutDashboard,
  Mail,
  Package,
  Plus,
  RotateCcw,
  Settings,
  ShoppingCart,
  Trash2,
  Truck,
  Upload,
  Users,
} from 'lucide-react';
import { formatDzd, useStore } from '../context/StoreContext';
import { ASSET_LIST, AssetKey } from '../lib/assets';
import { OrderStatus, Product } from '../types/rimel';
import { LuxuryImage } from '../components/LuxuryImage';

type AdminTab =
  | 'overview'
  | 'products'
  | 'collections'
  | 'inventory'
  | 'orders'
  | 'customers'
  | 'delivery'
  | 'content'
  | 'images'
  | 'newsletter'
  | 'settings';

export function AdminPage() {
  const {
    products,
    setProducts,
    collections,
    setCollections,
    orders,
    updateOrderStatus,
    wilayas,
    setWilayas,
    subscribers,
    content,
    setContent,
    settings,
    setSettings,
    getAssetSrc,
    assetOverrides,
    setAssetOverride,
    resetAllDemoData,
    navigate,
  } = useStore();

  const [enteredDemo, setEnteredDemo] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [editingProductId, setEditingProductId] = useState<string | null>(
    products[0]?.id || null
  );
  const [wilayaSearch, setWilayaSearch] = useState('');

  const editingProduct = useMemo(
    () => products.find((p) => p.id === editingProductId) || products[0] || null,
    [products, editingProductId]
  );

  const customers = useMemo(() => {
    const map = new Map<
      string,
      { name: string; phone: string; wilaya: string; orders: number; spent: number }
    >();
    orders.forEach((ord) => {
      const key = ord.customer.phone;
      const existing = map.get(key);
      if (existing) {
        existing.orders += 1;
        existing.spent += ord.totalDzd;
      } else {
        map.set(key, {
          name: ord.customer.fullName,
          phone: ord.customer.phone,
          wilaya: `${ord.customer.wilayaCode} — ${ord.customer.wilayaName}`,
          orders: 1,
          spent: ord.totalDzd,
        });
      }
    });
    return Array.from(map.values());
  }, [orders]);

  const updateProductField = (id: string, updater: (prev: Product) => Product) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? updater(p) : p)));
  };

  const handleAddProduct = () => {
    const id = `rimel_prod_${Date.now()}`;
    const newProd: Product = {
      id,
      slug: `creation-${products.length + 1}`,
      name: `Nouvelle Création ${products.length + 1}`,
      subtitle: { fr: 'Eau de Parfum', en: 'Eau de Parfum', ar: 'أو دو بارفان' },
      collectionId: collections[0]?.id || 'velours-collection',
      volume: '100 ml',
      category: 'Eau de Parfum',
      olfactoryFamily: 'À définir',
      shortDescription: {
        fr: 'Description courte à configurer.',
        en: 'Short description to configure.',
        ar: 'وصف قصير قيد الإعداد.',
      },
      description: {
        fr: 'Description complète à configurer.',
        en: 'Full description to configure.',
        ar: 'وصف كامل قيد الإعداد.',
      },
      priceDzd: null,
      available: false,
      stock: 0,
      featured: false,
      images: [getAssetSrc('futureConceptBottle')],
      notes: { top: [], heart: [], base: [], isConfigured: false },
      composition: {
        fr: 'Composition à renseigner.',
        en: 'Composition to configure.',
        ar: 'التركيبة قيد الإعداد.',
      },
      usageAdvice: {
        fr: 'Vaporiser sur les points de pulsation.',
        en: 'Apply to pulse points.',
        ar: 'يرش على نقاط النبض.',
      },
    };
    setProducts((prev) => [...prev, newProd]);
    setEditingProductId(id);
  };

  const handleAssetFileUpload = (key: AssetKey, file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAssetOverride(key, reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const exportSubscribersCsv = () => {
    const header = 'Email,WhatsApp,Langue,Date\n';
    const rows = subscribers
      .map(
        (s) =>
          `"${s.email}","${s.whatsapp || ''}","${s.language}","${s.createdAt}"`
      )
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'rimel_subscribers_demo.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!enteredDemo) {
    return (
      <div className="min-h-screen bg-[#0B0B0B] text-[#FFFFFF] flex items-center justify-center p-6">
        <div className="max-w-lg w-full bg-[#151515] border border-[#C9A55A]/35 p-8 md:p-10 space-y-6">
          <div className="flex items-center justify-between">
            <LuxuryImage
              src={getAssetSrc('logoWhiteGold')}
              alt="RIMEL"
              className="h-10 w-auto object-contain"
            />
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#C9A55A]">
              Mode Démonstration
            </span>
          </div>

          <h1 className="font-serif text-3xl text-white">
            Espace Administration RIMEL
          </h1>

          <div className="bg-[#0B0B0B] border border-[#C9A55A]/30 p-4 flex items-start gap-3 text-xs text-white/75 leading-relaxed">
            <AlertTriangle className="w-4 h-4 text-[#C9A55A] shrink-0 mt-0.5" />
            <p>
              Interface de démonstration locale uniquement. Aucun serveur d’authentification ou
              base de données de production n’est connecté. Les modifications sont enregistrées
              dans le navigateur.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => setEnteredDemo(true)}
              className="px-7 py-3.5 bg-[#C9A55A] text-black text-xs font-medium uppercase tracking-[0.2em] hover:bg-white transition-colors"
            >
              Ouvrir la démonstration
            </button>
            <button
              type="button"
              onClick={() => navigate('home')}
              className="px-6 py-3.5 border border-white/20 text-white text-xs uppercase tracking-[0.2em] hover:border-[#C9A55A] transition-colors"
            >
              Retour au site
            </button>
          </div>
        </div>
      </div>
    );
  }

  const tabs: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: 'Vue d’ensemble', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'products', label: 'Produits', icon: <Package className="w-4 h-4" /> },
    { id: 'collections', label: 'Collections', icon: <FolderKanban className="w-4 h-4" /> },
    { id: 'inventory', label: 'Inventaire', icon: <Boxes className="w-4 h-4" /> },
    { id: 'orders', label: 'Commandes', icon: <ShoppingCart className="w-4 h-4" /> },
    { id: 'customers', label: 'Clients', icon: <Users className="w-4 h-4" /> },
    { id: 'delivery', label: 'Tarifs Wilayas', icon: <Truck className="w-4 h-4" /> },
    { id: 'content', label: 'Contenus', icon: <FileText className="w-4 h-4" /> },
    { id: 'images', label: 'Médiathèque', icon: <ImageIcon className="w-4 h-4" /> },
    { id: 'newsletter', label: 'Newsletter', icon: <Mail className="w-4 h-4" /> },
    { id: 'settings', label: 'Paramètres', icon: <Settings className="w-4 h-4" /> },
  ];

  const filteredWilayas = wilayas.filter(
    (w) =>
      w.nameFr.toLowerCase().includes(wilayaSearch.toLowerCase()) ||
      w.code.includes(wilayaSearch)
  );

  const totalRevenue = orders
    .filter((o) => o.status !== 'cancelled')
    .reduce((sum, o) => sum + o.totalDzd, 0);

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#FFFFFF] flex flex-col">
      {/* Top Bar */}
      <header className="border-b border-[#C9A55A]/25 bg-[#000000] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-5">
          <LuxuryImage
            src={getAssetSrc('logoWhiteGold')}
            alt="RIMEL"
            className="h-9 w-auto object-contain"
          />
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#C9A55A]">
            Administration · Démonstration Locale
          </span>
        </div>

        <button
          type="button"
          onClick={() => navigate('home')}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-white/75 hover:text-[#C9A55A]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voir la boutique</span>
        </button>
      </header>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12">
        {/* Sidebar */}
        <aside className="lg:col-span-3 xl:col-span-2 bg-[#151515] border-e border-white/10 p-4 space-y-1">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-xs uppercase tracking-[0.14em] transition-colors text-start ${
                  active
                    ? 'bg-[#C9A55A] text-black font-medium'
                    : 'text-white/75 hover:text-[#C9A55A] hover:bg-white/5'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </aside>

        {/* Main Workspace */}
        <main className="lg:col-span-9 xl:col-span-10 p-6 md:p-10 space-y-8 overflow-x-hidden">
          {/* 1. OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div>
                <h1 className="font-serif text-3xl text-white">Vue d’ensemble</h1>
                <p className="text-xs text-white/55 mt-1">
                  Données locales stockées dans votre navigateur à des fins de démonstration.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="bg-[#151515] border border-white/10 p-6 space-y-2">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#C9A55A]">
                    Chiffre d’affaires (Démo)
                  </p>
                  <p className="text-2xl font-light tabular-nums">
                    {formatDzd(totalRevenue)}
                  </p>
                </div>
                <div className="bg-[#151515] border border-white/10 p-6 space-y-2">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#C9A55A]">
                    Commandes enregistrées
                  </p>
                  <p className="text-2xl font-light tabular-nums">{orders.length}</p>
                </div>
                <div className="bg-[#151515] border border-white/10 p-6 space-y-2">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#C9A55A]">
                    Produits configurés
                  </p>
                  <p className="text-2xl font-light tabular-nums">{products.length}</p>
                </div>
                <div className="bg-[#151515] border border-white/10 p-6 space-y-2">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#C9A55A]">
                    Abonnés Newsletter
                  </p>
                  <p className="text-2xl font-light tabular-nums">{subscribers.length}</p>
                </div>
              </div>
            </div>
          )}

          {/* 2. PRODUCTS EDITOR */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="font-serif text-3xl">Gestion des Produits</h1>
                <button
                  type="button"
                  onClick={handleAddProduct}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C9A55A] text-black text-xs uppercase tracking-[0.18em] hover:bg-white transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Ajouter une création</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {products.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setEditingProductId(p.id)}
                    className={`px-4 py-2 text-xs uppercase tracking-[0.16em] border ${
                      editingProduct?.id === p.id
                        ? 'border-[#C9A55A] bg-[#C9A55A]/15 text-[#C9A55A]'
                        : 'border-white/15 text-white/70 hover:border-white/40'
                    }`}
                  >
                    {p.name}
                  </button>
                ))}
              </div>

              {editingProduct && (
                <div className="bg-[#151515] border border-white/10 p-6 md:p-8 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs text-white/60 mb-1.5">Nom</label>
                      <input
                        type="text"
                        value={editingProduct.name}
                        onChange={(e) =>
                          updateProductField(editingProduct.id, (p) => ({
                            ...p,
                            name: e.target.value,
                          }))
                        }
                        className="w-full bg-[#0B0B0B] border border-white/15 px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-white/60 mb-1.5">
                        Prix (DZD — laisser vide si non configuré)
                      </label>
                      <input
                        type="number"
                        value={editingProduct.priceDzd ?? ''}
                        onChange={(e) =>
                          updateProductField(editingProduct.id, (p) => ({
                            ...p,
                            priceDzd: e.target.value === '' ? null : Number(e.target.value),
                          }))
                        }
                        className="w-full bg-[#0B0B0B] border border-white/15 px-3.5 py-2.5 text-sm tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-white/60 mb-1.5">Volume</label>
                      <input
                        type="text"
                        value={editingProduct.volume}
                        onChange={(e) =>
                          updateProductField(editingProduct.id, (p) => ({
                            ...p,
                            volume: e.target.value,
                          }))
                        }
                        className="w-full bg-[#0B0B0B] border border-white/15 px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-white/60 mb-1.5">Catégorie</label>
                      <input
                        type="text"
                        value={editingProduct.category}
                        onChange={(e) =>
                          updateProductField(editingProduct.id, (p) => ({
                            ...p,
                            category: e.target.value,
                          }))
                        }
                        className="w-full bg-[#0B0B0B] border border-white/15 px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-white/60 mb-1.5">
                        Famille olfactive
                      </label>
                      <input
                        type="text"
                        value={editingProduct.olfactoryFamily}
                        onChange={(e) =>
                          updateProductField(editingProduct.id, (p) => ({
                            ...p,
                            olfactoryFamily: e.target.value,
                          }))
                        }
                        className="w-full bg-[#0B0B0B] border border-white/15 px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-white/60 mb-1.5">Stock</label>
                      <input
                        type="number"
                        min={0}
                        value={editingProduct.stock}
                        onChange={(e) =>
                          updateProductField(editingProduct.id, (p) => ({
                            ...p,
                            stock: Math.max(0, Number(e.target.value)),
                          }))
                        }
                        className="w-full bg-[#0B0B0B] border border-white/15 px-3.5 py-2.5 text-sm tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-6 pt-2">
                    <label className="flex items-center gap-2.5 text-sm cursor-pointer">
                      <input
                        type="checkbox"
                        checked={editingProduct.available}
                        onChange={(e) =>
                          updateProductField(editingProduct.id, (p) => ({
                            ...p,
                            available: e.target.checked,
                          }))
                        }
                        className="accent-[#C9A55A]"
                      />
                      <span>Disponible à la vente</span>
                    </label>
                    <label className="flex items-center gap-2.5 text-sm cursor-pointer">
                      <input
                        type="checkbox"
                        checked={editingProduct.featured}
                        onChange={(e) =>
                          updateProductField(editingProduct.id, (p) => ({
                            ...p,
                            featured: e.target.checked,
                          }))
                        }
                        className="accent-[#C9A55A]"
                      />
                      <span>Produit mis en avant</span>
                    </label>
                    <label className="flex items-center gap-2.5 text-sm cursor-pointer">
                      <input
                        type="checkbox"
                        checked={editingProduct.notes.isConfigured}
                        onChange={(e) =>
                          updateProductField(editingProduct.id, (p) => ({
                            ...p,
                            notes: { ...p.notes, isConfigured: e.target.checked },
                          }))
                        }
                        className="accent-[#C9A55A]"
                      />
                      <span>Pyramide olfactive vérifiée & affichée</span>
                    </label>
                  </div>

                  <div>
                    <label className="block text-xs text-white/60 mb-1.5">
                      Description (FR)
                    </label>
                    <textarea
                      rows={3}
                      value={editingProduct.description.fr}
                      onChange={(e) =>
                        updateProductField(editingProduct.id, (p) => ({
                          ...p,
                          description: { ...p.description, fr: e.target.value },
                        }))
                      }
                      className="w-full bg-[#0B0B0B] border border-white/15 px-3.5 py-2.5 text-sm"
                    />
                  </div>

                  {/* Olfactory Notes Editor */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs text-white/60 mb-1.5">
                        Notes de tête (séparées par virgules)
                      </label>
                      <input
                        type="text"
                        value={editingProduct.notes.top.join(', ')}
                        onChange={(e) =>
                          updateProductField(editingProduct.id, (p) => ({
                            ...p,
                            notes: {
                              ...p.notes,
                              top: e.target.value
                                .split(',')
                                .map((s) => s.trim())
                                .filter(Boolean),
                            },
                          }))
                        }
                        className="w-full bg-[#0B0B0B] border border-white/15 px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-white/60 mb-1.5">
                        Notes de cœur (séparées par virgules)
                      </label>
                      <input
                        type="text"
                        value={editingProduct.notes.heart.join(', ')}
                        onChange={(e) =>
                          updateProductField(editingProduct.id, (p) => ({
                            ...p,
                            notes: {
                              ...p.notes,
                              heart: e.target.value
                                .split(',')
                                .map((s) => s.trim())
                                .filter(Boolean),
                            },
                          }))
                        }
                        className="w-full bg-[#0B0B0B] border border-white/15 px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-white/60 mb-1.5">
                        Notes de fond (séparées par virgules)
                      </label>
                      <input
                        type="text"
                        value={editingProduct.notes.base.join(', ')}
                        onChange={(e) =>
                          updateProductField(editingProduct.id, (p) => ({
                            ...p,
                            notes: {
                              ...p.notes,
                              base: e.target.value
                                .split(',')
                                .map((s) => s.trim())
                                .filter(Boolean),
                            },
                          }))
                        }
                        className="w-full bg-[#0B0B0B] border border-white/15 px-3.5 py-2.5 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-white/60 mb-1.5">
                      Composition / Ingrédients (FR)
                    </label>
                    <textarea
                      rows={2}
                      value={editingProduct.composition.fr}
                      onChange={(e) =>
                        updateProductField(editingProduct.id, (p) => ({
                          ...p,
                          composition: { ...p.composition, fr: e.target.value },
                        }))
                      }
                      className="w-full bg-[#0B0B0B] border border-white/15 px-3.5 py-2.5 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-white/60 mb-1.5">
                      URLs des images (une par ligne)
                    </label>
                    <textarea
                      rows={3}
                      value={editingProduct.images.join('\n')}
                      onChange={(e) =>
                        updateProductField(editingProduct.id, (p) => ({
                          ...p,
                          images: e.target.value
                            .split('\n')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        }))
                      }
                      className="w-full bg-[#0B0B0B] border border-white/15 px-3.5 py-2.5 text-xs font-mono"
                    />
                  </div>

                  {products.length > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        setProducts((prev) =>
                          prev.filter((p) => p.id !== editingProduct.id)
                        );
                        setEditingProductId(null);
                      }}
                      className="inline-flex items-center gap-2 text-xs text-red-400 hover:text-red-300"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>Supprimer ce produit</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {/* 3. COLLECTIONS */}
          {activeTab === 'collections' && (
            <div className="space-y-6">
              <h1 className="font-serif text-3xl">Collections</h1>
              <div className="space-y-4">
                {collections.map((col) => (
                  <div
                    key={col.id}
                    className="bg-[#151515] border border-white/10 p-6 space-y-4"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <input
                        type="text"
                        value={col.name}
                        onChange={(e) =>
                          setCollections((prev) =>
                            prev.map((c) =>
                              c.id === col.id ? { ...c, name: e.target.value } : c
                            )
                          )
                        }
                        className="bg-[#0B0B0B] border border-white/15 px-3.5 py-2 text-base font-serif"
                      />
                      <label className="flex items-center gap-2 text-xs">
                        <input
                          type="checkbox"
                          checked={col.active}
                          onChange={(e) =>
                            setCollections((prev) =>
                              prev.map((c) =>
                                c.id === col.id ? { ...c, active: e.target.checked } : c
                              )
                            )
                          }
                          className="accent-[#C9A55A]"
                        />
                        <span>Active</span>
                      </label>
                    </div>
                    <textarea
                      rows={2}
                      value={col.description.fr}
                      onChange={(e) =>
                        setCollections((prev) =>
                          prev.map((c) =>
                            c.id === col.id
                              ? { ...c, description: { ...c.description, fr: e.target.value } }
                              : c
                          )
                        )
                      }
                      className="w-full bg-[#0B0B0B] border border-white/15 px-3.5 py-2 text-sm"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. INVENTORY */}
          {activeTab === 'inventory' && (
            <div className="space-y-6">
              <h1 className="font-serif text-3xl">Inventaire</h1>
              <div className="bg-[#151515] border border-white/10 overflow-x-auto">
                <table className="w-full text-sm text-start">
                  <thead className="border-b border-white/10 text-[11px] uppercase tracking-[0.2em] text-[#C9A55A]">
                    <tr>
                      <th className="p-4 text-start">Fragrance</th>
                      <th className="p-4 text-start">Format</th>
                      <th className="p-4 text-start">Stock</th>
                      <th className="p-4 text-start">Statut</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {products.map((p) => (
                      <tr key={p.id}>
                        <td className="p-4 font-serif text-lg">{p.name}</td>
                        <td className="p-4 text-white/70">{p.volume}</td>
                        <td className="p-4">
                          <input
                            type="number"
                            min={0}
                            value={p.stock}
                            onChange={(e) =>
                              updateProductField(p.id, (prev) => ({
                                ...prev,
                                stock: Math.max(0, Number(e.target.value)),
                              }))
                            }
                            className="w-24 bg-[#0B0B0B] border border-white/20 px-3 py-1.5 tabular-nums"
                          />
                        </td>
                        <td className="p-4">
                          <button
                            type="button"
                            onClick={() =>
                              updateProductField(p.id, (prev) => ({
                                ...prev,
                                available: !prev.available,
                              }))
                            }
                            className={`px-3 py-1 text-xs uppercase tracking-[0.16em] border ${
                              p.available
                                ? 'border-[#C9A55A] text-[#C9A55A]'
                                : 'border-white/20 text-white/50'
                            }`}
                          >
                            {p.available ? 'Disponible' : 'Indisponible'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 5. ORDERS */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <h1 className="font-serif text-3xl">Commandes (Démo)</h1>
              {orders.length === 0 ? (
                <div className="bg-[#151515] border border-white/10 p-10 text-center text-sm text-white/60">
                  Aucune commande de démonstration n’a encore été enregistrée via le tunnel d’achat.
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((ord) => (
                    <div
                      key={ord.id}
                      className="bg-[#151515] border border-white/10 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <p className="text-xs uppercase tracking-[0.2em] text-[#C9A55A]">
                          {ord.reference} · {new Date(ord.createdAt).toLocaleString('fr-DZ')}
                        </p>
                        <p className="font-serif text-xl">{ord.customer.fullName}</p>
                        <p className="text-xs text-white/65">
                          {ord.customer.phone} · {ord.customer.wilayaCode} {ord.customer.wilayaName} —{' '}
                          {ord.customer.commune}
                        </p>
                        <p className="text-xs text-white/80 pt-1">
                          {ord.items
                            .map((i) => `${i.productName} ×${i.quantity}`)
                            .join(', ')}{' '}
                          · Total : <strong className="tabular-nums">{formatDzd(ord.totalDzd)}</strong>
                        </p>
                      </div>

                      <select
                        value={ord.status}
                        onChange={(e) =>
                          updateOrderStatus(ord.id, e.target.value as OrderStatus)
                        }
                        className="bg-[#0B0B0B] border border-[#C9A55A]/40 px-4 py-2 text-xs uppercase tracking-[0.15em]"
                      >
                        <option value="pending">En attente (Pending)</option>
                        <option value="confirmed">Confirmée (Confirmed)</option>
                        <option value="preparing">En préparation (Preparing)</option>
                        <option value="shipped">Expédiée (Shipped)</option>
                        <option value="delivered">Livrée (Delivered)</option>
                        <option value="cancelled">Annulée (Cancelled)</option>
                      </select>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 6. CUSTOMERS */}
          {activeTab === 'customers' && (
            <div className="space-y-6">
              <h1 className="font-serif text-3xl">Clients</h1>
              {customers.length === 0 ? (
                <div className="bg-[#151515] border border-white/10 p-10 text-center text-sm text-white/60">
                  Les profils clients apparaîtront ici dès qu’une commande de démonstration sera passée.
                </div>
              ) : (
                <div className="bg-[#151515] border border-white/10 overflow-x-auto">
                  <table className="w-full text-sm text-start">
                    <thead className="border-b border-white/10 text-[11px] uppercase tracking-[0.2em] text-[#C9A55A]">
                      <tr>
                        <th className="p-4 text-start">Nom</th>
                        <th className="p-4 text-start">Téléphone</th>
                        <th className="p-4 text-start">Wilaya</th>
                        <th className="p-4 text-start">Commandes</th>
                        <th className="p-4 text-start">Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {customers.map((c) => (
                        <tr key={c.phone}>
                          <td className="p-4">{c.name}</td>
                          <td className="p-4 tabular-nums">{c.phone}</td>
                          <td className="p-4">{c.wilaya}</td>
                          <td className="p-4 tabular-nums">{c.orders}</td>
                          <td className="p-4 tabular-nums">{formatDzd(c.spent)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* 7. DELIVERY RATES (58 WILAYAS) */}
          {activeTab === 'delivery' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="font-serif text-3xl">Tarifs de livraison — 58 Wilayas</h1>
                <input
                  type="text"
                  value={wilayaSearch}
                  onChange={(e) => setWilayaSearch(e.target.value)}
                  placeholder="Filtrer par nom ou code…"
                  className="bg-[#151515] border border-white/20 px-4 py-2 text-sm"
                />
              </div>

              <div className="bg-[#151515] border border-white/10 overflow-x-auto">
                <table className="w-full text-sm text-start">
                  <thead className="border-b border-white/10 text-[11px] uppercase tracking-[0.18em] text-[#C9A55A]">
                    <tr>
                      <th className="p-4 text-start">Wilaya</th>
                      <th className="p-4 text-start">Domicile (DZD)</th>
                      <th className="p-4 text-start">Stop Desk (DZD)</th>
                      <th className="p-4 text-start">Stop Desk Actif</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {filteredWilayas.map((w) => (
                      <tr key={w.code}>
                        <td className="p-3.5">
                          <span className="text-[#C9A55A] tabular-nums me-2">{w.code}</span>
                          <span>{w.nameFr}</span>
                        </td>
                        <td className="p-3.5">
                          <input
                            type="number"
                            min={0}
                            value={w.homePriceDzd}
                            onChange={(e) =>
                              setWilayas((prev) =>
                                prev.map((item) =>
                                  item.code === w.code
                                    ? { ...item, homePriceDzd: Number(e.target.value) }
                                    : item
                                )
                              )
                            }
                            className="w-28 bg-[#0B0B0B] border border-white/20 px-3 py-1.5 tabular-nums"
                          />
                        </td>
                        <td className="p-3.5">
                          <input
                            type="number"
                            min={0}
                            value={w.stopDeskPriceDzd}
                            onChange={(e) =>
                              setWilayas((prev) =>
                                prev.map((item) =>
                                  item.code === w.code
                                    ? { ...item, stopDeskPriceDzd: Number(e.target.value) }
                                    : item
                                )
                              )
                            }
                            className="w-28 bg-[#0B0B0B] border border-white/20 px-3 py-1.5 tabular-nums"
                          />
                        </td>
                        <td className="p-3.5">
                          <input
                            type="checkbox"
                            checked={w.stopDeskAvailable}
                            onChange={(e) =>
                              setWilayas((prev) =>
                                prev.map((item) =>
                                  item.code === w.code
                                    ? { ...item, stopDeskAvailable: e.target.checked }
                                    : item
                                )
                              )
                            }
                            className="accent-[#C9A55A] w-4 h-4"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 8. CONTENT MANAGEMENT */}
          {activeTab === 'content' && (
            <div className="space-y-6">
              <h1 className="font-serif text-3xl">Gestion des Contenus (FR)</h1>
              <div className="bg-[#151515] border border-white/10 p-6 space-y-5">
                <div>
                  <label className="block text-xs text-white/60 mb-1.5">Slogan principal</label>
                  <input
                    type="text"
                    value={content.heroSlogan.fr}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        heroSlogan: { ...prev.heroSlogan, fr: e.target.value },
                      }))
                    }
                    className="w-full bg-[#0B0B0B] border border-white/15 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/60 mb-1.5">Sous-titre Hero</label>
                  <input
                    type="text"
                    value={content.heroSubtitle.fr}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        heroSubtitle: { ...prev.heroSubtitle, fr: e.target.value },
                      }))
                    }
                    className="w-full bg-[#0B0B0B] border border-white/15 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/60 mb-1.5">
                    Introduction Collection
                  </label>
                  <textarea
                    rows={3}
                    value={content.collectionDescription.fr}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        collectionDescription: {
                          ...prev.collectionDescription,
                          fr: e.target.value,
                        },
                      }))
                    }
                    className="w-full bg-[#0B0B0B] border border-white/15 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/60 mb-1.5">
                    Citation L’Univers RIMEL
                  </label>
                  <textarea
                    rows={2}
                    value={content.brandStoryQuote.fr}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        brandStoryQuote: {
                          ...prev.brandStoryQuote,
                          fr: e.target.value,
                        },
                      }))
                    }
                    className="w-full bg-[#0B0B0B] border border-white/15 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
            </div>
          )}

          {/* 9. IMAGE MANAGEMENT (ASSET REGISTRY + LOCAL UPLOAD MECHANISM) */}
          {activeTab === 'images' && (
            <div className="space-y-6">
              <div>
                <h1 className="font-serif text-3xl">Médiathèque & Registre d’Assets</h1>
                <p className="text-xs text-white/60 mt-1">
                  Les 12 visuels officiels RIMEL. Vous pouvez remplacer localement un visuel ou
                  restaurer le fichier d’origine.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {ASSET_LIST.map((asset) => {
                  const hasOverride = Boolean(assetOverrides[asset.key]);
                  return (
                    <div
                      key={asset.key}
                      className="bg-[#151515] border border-white/10 p-4 space-y-3 flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        <div className="aspect-[16/10] bg-[#0B0B0B] overflow-hidden border border-white/10">
                          <LuxuryImage
                            src={getAssetSrc(asset.key)}
                            alt={asset.alt}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div>
                          <p className="text-[11px] uppercase tracking-[0.18em] text-[#C9A55A]">
                            {asset.originalName} · {asset.category}
                          </p>
                          <p className="text-xs text-white/80 mt-1">{asset.role}</p>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                        <label className="inline-flex items-center gap-1.5 text-xs text-white/75 hover:text-[#C9A55A] cursor-pointer">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Remplacer</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) handleAssetFileUpload(asset.key, file);
                            }}
                          />
                        </label>

                        {hasOverride && (
                          <button
                            type="button"
                            onClick={() => setAssetOverride(asset.key, null)}
                            className="text-xs text-[#C9A55A] hover:underline"
                          >
                            Restaurer
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 10. NEWSLETTER SUBSCRIBERS */}
          {activeTab === 'newsletter' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="font-serif text-3xl">Abonnés Newsletter</h1>
                {subscribers.length > 0 && (
                  <button
                    type="button"
                    onClick={exportSubscribersCsv}
                    className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#C9A55A] text-[#C9A55A] text-xs uppercase tracking-[0.18em] hover:bg-[#C9A55A] hover:text-black transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Exporter CSV</span>
                  </button>
                )}
              </div>

              {subscribers.length === 0 ? (
                <div className="bg-[#151515] border border-white/10 p-10 text-center text-sm text-white/60">
                  Aucun abonné enregistré pour le moment.
                </div>
              ) : (
                <div className="bg-[#151515] border border-white/10 overflow-x-auto">
                  <table className="w-full text-sm text-start">
                    <thead className="border-b border-white/10 text-[11px] uppercase tracking-[0.2em] text-[#C9A55A]">
                      <tr>
                        <th className="p-4 text-start">E-mail</th>
                        <th className="p-4 text-start">WhatsApp</th>
                        <th className="p-4 text-start">Langue</th>
                        <th className="p-4 text-start">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {subscribers.map((s) => (
                        <tr key={s.id}>
                          <td className="p-4">{s.email}</td>
                          <td className="p-4 tabular-nums">{s.whatsapp || '—'}</td>
                          <td className="p-4 uppercase">{s.language}</td>
                          <td className="p-4 text-white/60">
                            {new Date(s.createdAt).toLocaleDateString('fr-DZ')}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* 11. WEBSITE SETTINGS */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <h1 className="font-serif text-3xl">Paramètres du site</h1>
              <div className="bg-[#151515] border border-white/10 p-6 space-y-5 max-w-2xl">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs text-white/70">E-mail de contact</label>
                    <label className="flex items-center gap-2 text-xs">
                      <input
                        type="checkbox"
                        checked={settings.emailActive}
                        onChange={(e) =>
                          setSettings((s) => ({ ...s, emailActive: e.target.checked }))
                        }
                        className="accent-[#C9A55A]"
                      />
                      <span>Activer</span>
                    </label>
                  </div>
                  <input
                    type="email"
                    value={settings.brandEmail}
                    placeholder="contact@exemple.com"
                    onChange={(e) =>
                      setSettings((s) => ({ ...s, brandEmail: e.target.value }))
                    }
                    className="w-full bg-[#0B0B0B] border border-white/15 px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs text-white/70">Numéro WhatsApp</label>
                    <label className="flex items-center gap-2 text-xs">
                      <input
                        type="checkbox"
                        checked={settings.whatsappActive}
                        onChange={(e) =>
                          setSettings((s) => ({ ...s, whatsappActive: e.target.checked }))
                        }
                        className="accent-[#C9A55A]"
                      />
                      <span>Activer</span>
                    </label>
                  </div>
                  <input
                    type="tel"
                    value={settings.whatsappNumber}
                    placeholder="+213..."
                    onChange={(e) =>
                      setSettings((s) => ({ ...s, whatsappNumber: e.target.value }))
                    }
                    className="w-full bg-[#0B0B0B] border border-white/15 px-3.5 py-2.5 text-sm tabular-nums"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs text-white/70">Instagram URL</label>
                    <label className="flex items-center gap-2 text-xs">
                      <input
                        type="checkbox"
                        checked={settings.instagramActive}
                        onChange={(e) =>
                          setSettings((s) => ({ ...s, instagramActive: e.target.checked }))
                        }
                        className="accent-[#C9A55A]"
                      />
                      <span>Activer</span>
                    </label>
                  </div>
                  <input
                    type="url"
                    value={settings.instagramUrl}
                    placeholder="https://instagram.com/..."
                    onChange={(e) =>
                      setSettings((s) => ({ ...s, instagramUrl: e.target.value }))
                    }
                    className="w-full bg-[#0B0B0B] border border-white/15 px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs text-white/70">TikTok URL</label>
                    <label className="flex items-center gap-2 text-xs">
                      <input
                        type="checkbox"
                        checked={settings.tiktokActive}
                        onChange={(e) =>
                          setSettings((s) => ({ ...s, tiktokActive: e.target.checked }))
                        }
                        className="accent-[#C9A55A]"
                      />
                      <span>Activer</span>
                    </label>
                  </div>
                  <input
                    type="url"
                    value={settings.tiktokUrl}
                    placeholder="https://tiktok.com/@..."
                    onChange={(e) =>
                      setSettings((s) => ({ ...s, tiktokUrl: e.target.value }))
                    }
                    className="w-full bg-[#0B0B0B] border border-white/15 px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={resetAllDemoData}
                    className="inline-flex items-center gap-2 px-5 py-2.5 border border-red-400/50 text-red-300 text-xs uppercase tracking-[0.18em] hover:bg-red-500/15 transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Réinitialiser la démonstration locale</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
