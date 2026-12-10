import React from 'react';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { formatDzd, useStore } from '../context/StoreContext';
import { LuxuryImage } from './LuxuryImage';

export function CartDrawer() {
  const {
    isCartOpen,
    setCartOpen,
    cart,
    products,
    language,
    t,
    updateCartQuantity,
    removeFromCart,
    cartSubtotal,
    navigate,
  } = useStore();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            aria-label={t.cart.title}
            className="fixed top-0 end-0 bottom-0 z-50 w-full max-w-md bg-[#0B0B0B] text-[#FFFFFF] border-s border-[#C9A55A]/25 flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
              <h2 className="font-serif text-2xl text-[#FFFFFF]">{t.cart.title}</h2>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label={t.common.close}
                className="p-2 text-white/65 hover:text-[#C9A55A]"
              >
                <X className="w-5 h-5" strokeWidth={1.35} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                  <p className="font-serif text-2xl text-white/85">{t.cart.empty}</p>
                  <p className="text-sm text-white/55 max-w-xs">{t.cart.emptySub}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setCartOpen(false);
                      navigate('shop');
                    }}
                    className="mt-2 px-6 py-3 border border-[#C9A55A]/70 text-[11px] uppercase tracking-[0.2em] text-[#C9A55A] hover:bg-[#C9A55A] hover:text-black transition-colors"
                  >
                    {t.cart.continueShopping}
                  </button>
                </div>
              ) : (
                cart.map((item) => {
                  const product = products.find((p) => p.id === item.productId);
                  if (!product) return null;
                  const unitPrice = product.priceDzd ?? 0;

                  return (
                    <div
                      key={item.productId}
                      className="flex gap-4 pb-6 border-b border-white/10"
                    >
                      <div className="w-20 h-24 bg-[#F8F6F0] shrink-0 overflow-hidden flex items-center justify-center p-1.5">
                        <LuxuryImage
                          src={product.images[0]}
                          alt={product.name}
                          mode="product"
                          className="w-full h-full object-contain"
                        />
                      </div>

                      <div className="flex-1 flex flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.2em] text-[#C9A55A]">
                              RIMEL · {product.volume}
                            </p>
                            <h3 className="font-serif text-xl text-white mt-0.5">
                              {product.name}
                            </h3>
                            <p className="text-xs text-white/55">{product.subtitle[language]}</p>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeFromCart(item.productId)}
                            aria-label={t.cart.remove}
                            className="p-1 text-white/45 hover:text-[#C9A55A]"
                          >
                            <Trash2 className="w-4 h-4" strokeWidth={1.35} />
                          </button>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center border border-white/20">
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQuantity(item.productId, item.quantity - 1)
                              }
                              className="w-8 h-8 flex items-center justify-center hover:bg-white/10"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-9 text-center text-xs tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQuantity(item.productId, item.quantity + 1)
                              }
                              className="w-8 h-8 flex items-center justify-center hover:bg-white/10"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="text-sm text-white tabular-nums">
                            {formatDzd(unitPrice * item.quantity, t.common.dzd)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-[#C9A55A]/25 bg-[#151515] space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.2em] text-white/70">
                    {t.cart.subtotal}
                  </span>
                  <span className="text-lg font-medium text-white tabular-nums">
                    {formatDzd(cartSubtotal, t.common.dzd)}
                  </span>
                </div>
                <p className="text-xs text-white/55">{t.cart.deliveryNote}</p>
                <div className="space-y-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => navigate('checkout')}
                    className="w-full py-3.5 bg-[#C9A55A] text-black text-[11px] font-medium uppercase tracking-[0.22em] hover:bg-white transition-colors"
                  >
                    {t.cart.checkout}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCartOpen(false)}
                    className="w-full py-3 border border-white/20 text-white text-[11px] uppercase tracking-[0.2em] hover:border-[#C9A55A] transition-colors"
                  >
                    {t.cart.continueShopping}
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
