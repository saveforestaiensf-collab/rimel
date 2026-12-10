import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { formatDzd, useStore } from '../context/StoreContext';
import { LuxuryImage } from '../components/LuxuryImage';

export function ShopPage() {
  const { products, language, t, navigate, addToCart } = useStore();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [familyFilter, setFamilyFilter] = useState('all');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const categories = useMemo(
    () => Array.from(new Set(products.map((p) => p.category))),
    [products]
  );
  const families = useMemo(
    () => Array.from(new Set(products.map((p) => p.olfactoryFamily))),
    [products]
  );

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    const maxP = maxPrice ? Number(maxPrice) : null;

    const list = products.filter((p) => {
      if (q) {
        const match =
          p.name.toLowerCase().includes(q) ||
          p.shortDescription[language].toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q);
        if (!match) return false;
      }
      if (categoryFilter !== 'all' && p.category !== categoryFilter) return false;
      if (familyFilter !== 'all' && p.olfactoryFamily !== familyFilter) return false;
      if (maxP !== null && !Number.isNaN(maxP) && p.priceDzd !== null && p.priceDzd > maxP) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return (a.priceDzd ?? 0) - (b.priceDzd ?? 0);
      if (sortBy === 'price-desc') return (b.priceDzd ?? 0) - (a.priceDzd ?? 0);
      return Number(b.featured) - Number(a.featured);
    });
  }, [products, search, categoryFilter, familyFilter, maxPrice, sortBy, language]);

  const resetFilters = () => {
    setSearch('');
    setCategoryFilter('all');
    setFamilyFilter('all');
    setMaxPrice('');
    setSortBy('featured');
  };

  return (
    <div className="bg-[#F8F6F0] text-[#0B0B0B] min-h-screen pt-28 pb-20 overflow-x-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="max-w-2xl pb-10 border-b border-[#0B0B0B]/10">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#A97C2F] mb-3">
            RIMEL
          </p>
          <h1 className="font-serif text-4xl md:text-6xl font-normal text-[#0B0B0B]">
            {t.shop.title}
          </h1>
          <p className="mt-3 text-sm md:text-base text-[#0B0B0B]/70">{t.shop.subtitle}</p>
        </div>

        {/* Filter Bar */}
        <div className="py-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 border-b border-[#0B0B0B]/10">
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#0B0B0B]/45 absolute top-1/2 -translate-y-1/2 start-3.5"
              strokeWidth={1.5}
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.shop.search}
              className="w-full bg-white border border-[#0B0B0B]/15 ps-10 pe-3.5 py-2.5 text-sm text-[#0B0B0B] focus:outline-none focus:border-[#C9A55A]"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            aria-label={t.shop.category}
            className="bg-white border border-[#0B0B0B]/15 px-3.5 py-2.5 text-sm text-[#0B0B0B] focus:outline-none focus:border-[#C9A55A]"
          >
            <option value="all">
              {t.shop.category}: {t.shop.all}
            </option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            value={familyFilter}
            onChange={(e) => setFamilyFilter(e.target.value)}
            aria-label={t.shop.family}
            className="bg-white border border-[#0B0B0B]/15 px-3.5 py-2.5 text-sm text-[#0B0B0B] focus:outline-none focus:border-[#C9A55A]"
          >
            <option value="all">
              {t.shop.family}: {t.shop.all}
            </option>
            {families.map((fam) => (
              <option key={fam} value={fam}>
                {fam}
              </option>
            ))}
          </select>

          <input
            type="number"
            min={0}
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder={`${t.shop.maxPrice} (${t.common.dzd})`}
            aria-label={t.shop.maxPrice}
            className="bg-white border border-[#0B0B0B]/15 px-3.5 py-2.5 text-sm text-[#0B0B0B] tabular-nums focus:outline-none focus:border-[#C9A55A]"
          />

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            aria-label={t.shop.sort}
            className="bg-white border border-[#0B0B0B]/15 px-3.5 py-2.5 text-sm text-[#0B0B0B] focus:outline-none focus:border-[#C9A55A]"
          >
            <option value="featured">{t.shop.sortFeatured}</option>
            <option value="price-asc">{t.shop.sortPriceAsc}</option>
            <option value="price-desc">{t.shop.sortPriceDesc}</option>
          </select>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center space-y-5">
            <p className="font-serif text-2xl text-[#0B0B0B]/70">{t.shop.noResults}</p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-6 py-3 border border-[#0B0B0B] text-xs uppercase tracking-[0.2em] hover:bg-[#0B0B0B] hover:text-white transition-colors"
            >
              {t.shop.resetFilters}
            </button>
          </div>
        ) : (
          <div className="pt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {filteredProducts.map((product) => {
              const canBuy =
                product.available && product.priceDzd !== null && product.stock > 0;
              return (
                <article
                  key={product.id}
                  className="group bg-white border border-[#0B0B0B]/10 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => navigate('product', product.slug)}
                      className="w-full h-[280px] sm:h-[320px] overflow-hidden bg-[#F8F6F0] flex items-center justify-center p-4"
                    >
                      <LuxuryImage
                        src={product.images[0]}
                        alt={`RIMEL ${product.name}`}
                        mode="product"
                        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </button>

                    <div className="p-6 md:p-7 space-y-3">
                      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#0B0B0B]/55">
                        <span>
                          {product.subtitle[language]} · {product.volume}
                        </span>
                        <span className={canBuy ? 'text-[#A97C2F]' : 'text-[#0B0B0B]/40'}>
                          {canBuy ? t.shop.inStock : t.shop.outOfStock}
                        </span>
                      </div>

                      <h2 className="font-serif text-3xl text-[#0B0B0B]">
                        <button
                          type="button"
                          onClick={() => navigate('product', product.slug)}
                          className="hover:text-[#A97C2F] transition-colors text-start"
                        >
                          {product.name}
                        </button>
                      </h2>

                      <p className="text-sm text-[#0B0B0B]/70 leading-relaxed line-clamp-2">
                        {product.shortDescription[language]}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 md:px-7 pb-6 md:pb-7 pt-4 border-t border-[#0B0B0B]/10 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-base font-medium tabular-nums text-[#0B0B0B]">
                      {product.priceDzd !== null
                        ? formatDzd(product.priceDzd, t.common.dzd)
                        : t.showcase.pricePending}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => navigate('product', product.slug)}
                        className="px-4 py-2.5 min-h-[40px] border border-[#0B0B0B]/25 text-[11px] uppercase tracking-[0.18em] hover:border-[#0B0B0B] transition-colors whitespace-nowrap"
                      >
                        {t.shop.viewProduct}
                      </button>
                      {canBuy && (
                        <button
                          type="button"
                          onClick={() => addToCart(product.id, 1, true)}
                          className="px-4 py-2.5 min-h-[40px] bg-[#0B0B0B] text-white text-[11px] uppercase tracking-[0.18em] hover:bg-[#C9A55A] hover:text-black transition-colors whitespace-nowrap"
                        >
                          {t.showcase.addToCart}
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
