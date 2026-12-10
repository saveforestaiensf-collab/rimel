import React, { useState } from 'react';
import { ArrowLeft, ChevronDown, Maximize2, Minus, Plus } from 'lucide-react';
import { formatDzd, useStore } from '../context/StoreContext';
import { LuxuryImage } from '../components/LuxuryImage';
import { ImageLightbox } from '../components/ImageLightbox';
import { OlfactoryPyramid } from '../types/rimel';

function OlfactoryPyramidView({ notes }: { notes: OlfactoryPyramid }) {
  const { t } = useStore();

  if (!notes.isConfigured || (!notes.top.length && !notes.heart.length && !notes.base.length)) {
    return (
      <div className="py-4 space-y-2">
        <p className="text-sm font-medium text-[#0B0B0B]">{t.pdp.pyramid.pendingTitle}</p>
        <p className="text-sm text-[#0B0B0B]/70 leading-relaxed">{t.pdp.pyramid.pendingBody}</p>
      </div>
    );
  }

  const levels = [
    { label: t.pdp.pyramid.top, items: notes.top, width: 'max-w-xs' },
    { label: t.pdp.pyramid.heart, items: notes.heart, width: 'max-w-md' },
    { label: t.pdp.pyramid.base, items: notes.base, width: 'max-w-lg' },
  ];

  return (
    <div className="py-4 space-y-4">
      {levels.map((lvl) => (
        <div
          key={lvl.label}
          className={`${lvl.width} mx-auto border border-[#C9A55A]/35 bg-[#FFFFFF] px-5 py-3.5 text-center`}
        >
          <p className="text-[10px] uppercase tracking-[0.24em] text-[#A97C2F] mb-1">
            {lvl.label}
          </p>
          <p className="text-sm text-[#0B0B0B]">
            {lvl.items.length ? lvl.items.join(' · ') : '—'}
          </p>
        </div>
      ))}
    </div>
  );
}

export function ProductDetailPage() {
  const { products, selectedProductSlug, language, t, navigate, addToCart } = useStore();

  const product = products.find((p) => p.slug === selectedProductSlug) || products[0];

  const [activeImage, setActiveImage] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string>('description');

  if (!product) {
    return (
      <div className="min-h-screen bg-[#F8F6F0] text-[#0B0B0B] pt-32 px-6 text-center">
        <p className="font-serif text-3xl">{t.shop.noResults}</p>
      </div>
    );
  }

  const canOrder = product.available && product.priceDzd !== null && product.stock > 0;

  const accordions = [
    {
      id: 'description',
      title: t.pdp.tabs.description,
      body: (
        <p className="text-sm text-[#0B0B0B]/75 leading-relaxed">
          {product.description[language]}
        </p>
      ),
    },
    {
      id: 'pyramid',
      title: t.pdp.tabs.pyramid,
      body: <OlfactoryPyramidView notes={product.notes} />,
    },
    {
      id: 'composition',
      title: t.pdp.tabs.composition,
      body: (
        <p className="text-sm text-[#0B0B0B]/75 leading-relaxed">
          {product.composition[language]}
        </p>
      ),
    },
    {
      id: 'usage',
      title: t.pdp.tabs.usage,
      body: (
        <p className="text-sm text-[#0B0B0B]/75 leading-relaxed">
          {product.usageAdvice[language]}
        </p>
      ),
    },
    {
      id: 'shipping',
      title: t.pdp.tabs.shipping,
      body: (
        <p className="text-sm text-[#0B0B0B]/75 leading-relaxed">{t.pdp.shippingInfo}</p>
      ),
    },
  ];

  const handleBuyNow = () => {
    if (!canOrder) return;
    addToCart(product.id, quantity, false);
    navigate('checkout');
  };

  return (
    <div className="bg-[#F8F6F0] text-[#0B0B0B] min-h-screen pt-28 pb-20 overflow-x-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <button
          type="button"
          onClick={() => navigate('shop')}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#0B0B0B]/65 hover:text-[#A97C2F] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
          <span>{t.pdp.backToShop}</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-10 lg:gap-14 items-start">
          {/* Left Gallery — Stable uncropped viewport */}
          <div className="space-y-4 w-full min-w-0">
            <div className="relative w-full h-[340px] sm:h-[440px] md:h-[520px] bg-white border border-[#0B0B0B]/10 flex items-center justify-center p-4 sm:p-6 overflow-hidden">
              <button
                type="button"
                onClick={() => setLightboxIndex(activeImage)}
                aria-label={`${product.name} — Plein écran`}
                className="w-full h-full flex items-center justify-center cursor-zoom-in focus-visible:outline-none"
              >
                <LuxuryImage
                  src={product.images[activeImage] || product.images[0]}
                  alt={`RIMEL ${product.name}`}
                  mode="product"
                  className="w-full h-full object-contain"
                />
              </button>

              <button
                type="button"
                onClick={() => setLightboxIndex(activeImage)}
                aria-label="Plein écran"
                className="absolute top-3 end-3 w-10 h-10 flex items-center justify-center bg-[#F8F6F0]/90 border border-[#0B0B0B]/15 text-[#0B0B0B] hover:border-[#C9A55A] hover:text-[#A97C2F] transition-colors"
              >
                <Maximize2 className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    className={`h-20 sm:h-24 bg-white p-1.5 flex items-center justify-center overflow-hidden border transition-colors ${
                      activeImage === idx
                        ? 'border-[#C9A55A]'
                        : 'border-[#0B0B0B]/10 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <LuxuryImage
                      src={img}
                      alt={`${product.name} ${idx + 1}`}
                      mode="product"
                      className="w-full h-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Sticky Purchase Panel */}
          <div className="lg:sticky lg:top-28 space-y-7">
            <div className="space-y-3 border-b border-[#0B0B0B]/10 pb-6">
              <div className="flex flex-wrap items-center gap-2.5 text-[11px] uppercase tracking-[0.24em] text-[#A97C2F]">
                <span>RIMEL</span>
                <span aria-hidden="true">·</span>
                <span>{product.subtitle[language]}</span>
                <span aria-hidden="true">·</span>
                <span>{product.volume}</span>
              </div>

              <h1 className="font-serif text-4xl md:text-5xl font-normal text-[#0B0B0B]">
                RIMEL — {product.name}
              </h1>

              <p className="text-sm md:text-base text-[#0B0B0B]/75 leading-relaxed">
                {product.shortDescription[language]}
              </p>

              <div className="pt-2 flex items-center justify-between">
                <span className="text-2xl font-light text-[#0B0B0B] tabular-nums">
                  {product.priceDzd !== null
                    ? formatDzd(product.priceDzd, t.common.dzd)
                    : t.pdp.priceOnConfig}
                </span>

                <span
                  className={`text-xs uppercase tracking-[0.2em] ${
                    canOrder ? 'text-[#A97C2F]' : 'text-[#0B0B0B]/45'
                  }`}
                >
                  {canOrder ? t.pdp.available : t.pdp.unavailable}
                </span>
              </div>
            </div>

            {/* Quantity & Purchase CTAs */}
            {canOrder && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.2em] text-[#0B0B0B]/70">
                    {t.pdp.quantity}
                  </span>
                  <div className="inline-flex items-center border border-[#0B0B0B]/20 bg-white">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="w-11 h-11 flex items-center justify-center hover:bg-[#F8F6F0]"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-12 text-center text-sm tabular-nums">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                      aria-label="Increase quantity"
                      className="w-11 h-11 flex items-center justify-center hover:bg-[#F8F6F0]"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => addToCart(product.id, quantity, true)}
                    className="w-full py-4 min-h-[44px] bg-[#0B0B0B] text-white text-[11px] uppercase tracking-[0.22em] hover:bg-[#C9A55A] hover:text-black transition-colors"
                  >
                    {t.pdp.addToCart}
                  </button>
                  <button
                    type="button"
                    onClick={handleBuyNow}
                    className="w-full py-4 min-h-[44px] border border-[#0B0B0B] text-[#0B0B0B] text-[11px] uppercase tracking-[0.22em] hover:bg-[#0B0B0B] hover:text-white transition-colors"
                  >
                    {t.pdp.buyNow}
                  </button>
                </div>
              </div>
            )}

            {/* Expandable Sections */}
            <div className="border-t border-[#0B0B0B]/15 divide-y divide-[#0B0B0B]/15">
              {accordions.map((acc) => {
                const isOpen = openAccordion === acc.id;
                return (
                  <div key={acc.id}>
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? '' : acc.id)}
                      aria-expanded={isOpen}
                      className="w-full py-4 flex items-center justify-between text-start text-xs uppercase tracking-[0.22em] text-[#0B0B0B] hover:text-[#A97C2F] transition-colors"
                    >
                      <span>{acc.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#A97C2F]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && <div className="pb-5">{acc.body}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <ImageLightbox
        images={product.images}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
        altPrefix={`RIMEL ${product.name}`}
      />
    </div>
  );
}
