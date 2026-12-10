import React, { useEffect, useState } from 'react';
import { Menu, Search, ShoppingBag, X, Globe } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useStore } from '../context/StoreContext';
import { Language, RouteView } from '../types/rimel';
import { LuxuryImage } from './LuxuryImage';

export function Navbar() {
  const {
    language,
    setLanguage,
    t,
    route,
    navigate,
    cartCount,
    setCartOpen,
    setSearchOpen,
    getAssetSrc,
  } = useStore();

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isLightPage =
    route === 'shop' ||
    route === 'product' ||
    route === 'checkout' ||
    route === 'contact' ||
    route === 'maison';

  const useLightHeader = isLightPage;
  const headerBg = useLightHeader
    ? 'bg-[#F8F6F0]/95 backdrop-blur-md border-b border-[#0B0B0B]/10 text-[#0B0B0B]'
    : scrolled
      ? 'bg-[#0B0B0B]/95 backdrop-blur-md border-b border-[#C9A55A]/20 text-[#FFFFFF]'
      : 'bg-gradient-to-b from-black/70 via-black/30 to-transparent text-[#FFFFFF]';

  const logoSrc = useLightHeader ? getAssetSrc('logoBlackGold') : getAssetSrc('logoWhiteGold');

  const navItemsLeft: { label: string; target: RouteView }[] = [
    { label: t.nav.home, target: 'home' },
    { label: t.nav.perfumes, target: 'shop' },
    { label: t.nav.collection, target: 'collection' },
  ];

  const navItemsRight: { label: string; target: RouteView }[] = [
    { label: t.nav.maison, target: 'maison' },
    { label: t.nav.contact, target: 'contact' },
  ];

  const handleNav = (target: RouteView) => {
    setMobileMenuOpen(false);
    if (target === 'collection') {
      if (route === 'home') {
        const el = document.getElementById('collection-velours');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      navigate('home');
      setTimeout(() => {
        document.getElementById('collection-velours')?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
      return;
    }
    navigate(target);
  };

  const languages: { code: Language; label: string }[] = [
    { code: 'fr', label: 'FR' },
    { code: 'en', label: 'EN' },
    { code: 'ar', label: 'AR' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${headerBg}`}
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 h-20 flex items-center justify-between gap-4">
          {/* Mobile menu trigger */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Menu"
              className="p-2 -ms-2 min-w-[44px] min-h-[44px] flex items-center justify-center focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A55A]"
            >
              <Menu className="w-5 h-5" strokeWidth={1.35} />
            </button>
          </div>

          {/* Left Desktop Navigation */}
          <nav
            aria-label="Primary Left"
            className="hidden lg:flex items-center gap-7 flex-1 justify-start"
          >
            {navItemsLeft.map((item) => {
              const active = route === item.target;
              return (
                <button
                  key={item.target}
                  type="button"
                  onClick={() => handleNav(item.target)}
                  className={`text-[11px] uppercase tracking-[0.22em] whitespace-nowrap shrink-0 transition-colors duration-200 pb-0.5 border-b ${
                    active
                      ? 'border-[#C9A55A] text-[#C9A55A]'
                      : 'border-transparent hover:border-[#C9A55A]/70 hover:text-[#C9A55A]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Center Brand Logo */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            aria-label="RIMEL — Accueil"
            className="shrink-0 flex items-center justify-center focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A55A] px-2 py-1"
          >
            <LuxuryImage
              src={logoSrc}
              alt="RIMEL"
              mode="logo"
              className="h-11 md:h-13 w-auto object-contain"
              fallbackLabel="RIMEL"
            />
          </button>

          {/* Right Desktop Navigation & Actions */}
          <div className="flex items-center gap-4 md:gap-7 flex-1 justify-end">
            <nav aria-label="Primary Right" className="hidden lg:flex items-center gap-7">
              {navItemsRight.map((item) => {
                const active = route === item.target;
                return (
                  <button
                    key={item.target}
                    type="button"
                    onClick={() => handleNav(item.target)}
                    className={`text-[11px] uppercase tracking-[0.22em] whitespace-nowrap shrink-0 transition-colors duration-200 pb-0.5 border-b ${
                      active
                        ? 'border-[#C9A55A] text-[#C9A55A]'
                        : 'border-transparent hover:border-[#C9A55A]/70 hover:text-[#C9A55A]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2 md:gap-4 shrink-0">
              {/* Search icon */}
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label={t.nav.searchPlaceholder}
                className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center hover:text-[#C9A55A] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A55A]"
              >
                <Search className="w-[18px] h-[18px]" strokeWidth={1.35} />
              </button>

              {/* Language selector */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setLangDropdownOpen((v) => !v)}
                  aria-label="Language"
                  className="flex items-center gap-1.5 px-2 py-1.5 text-[11px] uppercase tracking-[0.18em] hover:text-[#C9A55A] transition-colors whitespace-nowrap shrink-0"
                >
                  <Globe className="w-4 h-4" strokeWidth={1.35} />
                  <span>{language.toUpperCase()}</span>
                </button>
                {langDropdownOpen && (
                  <div
                    className={`absolute top-full mt-2 end-0 min-w-[84px] py-1 border ${
                      useLightHeader
                        ? 'bg-[#FFFFFF] border-[#0B0B0B]/15 text-[#0B0B0B]'
                        : 'bg-[#0B0B0B] border-[#C9A55A]/30 text-[#FFFFFF]'
                    }`}
                  >
                    {languages.map((l) => (
                      <button
                        key={l.code}
                        type="button"
                        onClick={() => {
                          setLanguage(l.code);
                          setLangDropdownOpen(false);
                        }}
                        className={`w-full text-start px-3.5 py-2 text-[11px] tracking-[0.2em] uppercase transition-colors ${
                          language === l.code
                            ? 'text-[#C9A55A] font-medium'
                            : 'hover:text-[#C9A55A]'
                        }`}
                      >
                        {l.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Shopping Bag */}
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                aria-label={t.nav.cart}
                className="relative p-2 min-w-[40px] min-h-[40px] flex items-center justify-center hover:text-[#C9A55A] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A55A]"
              >
                <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.35} />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -end-0.5 min-w-[18px] h-[18px] px-1 bg-[#C9A55A] text-[#000000] text-[10px] font-semibold flex items-center justify-center tabular-nums">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Luxury Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-[#0B0B0B] text-[#FFFFFF] flex flex-col justify-between p-6"
          >
            <div className="flex items-center justify-between">
              <LuxuryImage
                src={getAssetSrc('logoWhiteGold')}
                alt="RIMEL"
                className="h-11 w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label={t.common.close}
                className="p-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#FFFFFF] hover:text-[#C9A55A]"
              >
                <X className="w-6 h-6" strokeWidth={1.35} />
              </button>
            </div>

            <nav className="flex flex-col gap-6 my-auto">
              {[...navItemsLeft, ...navItemsRight].map((item, idx) => (
                <motion.button
                  key={item.target}
                  type="button"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.3 }}
                  onClick={() => handleNav(item.target)}
                  className={`text-start font-serif text-3xl tracking-wide transition-colors ${
                    route === item.target ? 'text-[#C9A55A]' : 'text-[#FFFFFF] hover:text-[#C9A55A]'
                  }`}
                >
                  {item.label}
                </motion.button>
              ))}
            </nav>

            <div className="pt-6 border-t border-[#C9A55A]/20 flex items-center justify-between">
              <div className="flex items-center gap-4">
                {languages.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => setLanguage(l.code)}
                    className={`text-xs uppercase tracking-[0.2em] px-2 py-1 ${
                      language === l.code ? 'text-[#C9A55A] border-b border-[#C9A55A]' : 'text-white/60'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate('admin');
                }}
                className="text-[11px] uppercase tracking-[0.18em] text-white/50 hover:text-[#C9A55A]"
              >
                Admin Démo
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
