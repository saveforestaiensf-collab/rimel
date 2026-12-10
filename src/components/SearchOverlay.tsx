import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { formatDzd, useStore } from '../context/StoreContext';
import { LuxuryImage } from './LuxuryImage';

export function SearchOverlay() {
  const { isSearchOpen, setSearchOpen, products, language, t, navigate } = useStore();
  const [query, setQuery] = useState('');

  const filtered = products.filter((p) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.olfactoryFamily.toLowerCase().includes(q) ||
      p.shortDescription[language].toLowerCase().includes(q)
    );
  });

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#0B0B0B]/95 backdrop-blur-md flex flex-col"
        >
          <div className="max-w-[1000px] w-full mx-auto px-6 py-8">
            <div className="flex items-center justify-between border-b border-[#C9A55A]/30 pb-4">
              <div className="flex items-center gap-4 flex-1">
                <Search className="w-5 h-5 text-[#C9A55A]" strokeWidth={1.35} />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.nav.searchPlaceholder}
                  className="w-full bg-transparent text-[#FFFFFF] text-lg md:text-2xl font-serif placeholder:text-white/40 focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label={t.common.close}
                className="p-2 text-white/70 hover:text-[#C9A55A]"
              >
                <X className="w-6 h-6" strokeWidth={1.35} />
              </button>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {filtered.length === 0 ? (
                <p className="text-white/60 text-sm col-span-full">{t.nav.searchEmpty}</p>
              ) : (
                filtered.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => navigate('product', product.slug)}
                    className="flex items-center gap-5 p-4 bg-[#151515] border border-white/10 hover:border-[#C9A55A]/50 transition-colors text-start"
                  >
                    <div className="w-20 h-24 bg-[#F8F6F0] shrink-0 overflow-hidden flex items-center justify-center p-1.5">
                      <LuxuryImage
                        src={product.images[0]}
                        alt={product.name}
                        mode="product"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#C9A55A]">
                        RIMEL · {product.subtitle[language]}
                      </p>
                      <h3 className="font-serif text-2xl text-white mt-1">{product.name}</h3>
                      <p className="text-xs text-white/60 mt-1">
                        {product.volume}
                        {product.priceDzd !== null
                          ? ` · ${formatDzd(product.priceDzd, t.common.dzd)}`
                          : ''}
                      </p>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
