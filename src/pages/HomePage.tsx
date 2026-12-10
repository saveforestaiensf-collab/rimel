import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Leaf,
  Maximize2,
  Sparkles,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { formatDzd, useStore } from '../context/StoreContext';
import { LuxuryImage } from '../components/LuxuryImage';
import { ImageLightbox } from '../components/ImageLightbox';
import { NewsletterSection } from '../components/NewsletterSection';

export function HomePage() {
  const {
    language,
    t,
    content,
    products,
    navigate,
    addToCart,
    getAssetSrc,
  } = useStore();

  const velours = products.find((p) => p.slug === 'velours') || products[0];

  // Keep clean product photography first (download (6), download), separate from campaign banners
  const showcaseImages = velours?.images.length
    ? velours.images
    : [
        getAssetSrc('veloursBottle'),
        getAssetSrc('heroMobile'),
        getAssetSrc('lightShowcase'),
        getAssetSrc('collectionCampaign'),
      ];

  const [slideIdx, setSlideIdx] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (lightboxIndex !== null) return;
      if (e.key === 'ArrowRight') {
        setSlideIdx((prev) => (prev + 1) % showcaseImages.length);
      } else if (e.key === 'ArrowLeft') {
        setSlideIdx((prev) => (prev - 1 + showcaseImages.length) % showcaseImages.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [showcaseImages.length, lightboxIndex]);

  const prevSlide = () =>
    setSlideIdx((prev) => (prev - 1 + showcaseImages.length) % showcaseImages.length);
  const nextSlide = () => setSlideIdx((prev) => (prev + 1) % showcaseImages.length);

  const isCampaignSlide = (src: string) =>
    src === getAssetSrc('lightShowcase') || src === getAssetSrc('collectionCampaign');

  return (
    <div className="bg-[#0B0B0B] text-[#FFFFFF] overflow-x-hidden">
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative w-full min-h-[100svh] bg-[#000000] flex flex-col justify-between pt-20">
        {/* Desktop Hero — download (4) preserved uncropped via object-contain on pure black */}
        <div className="hidden md:flex relative flex-1 items-center justify-center overflow-hidden">
          <div className="w-full max-w-[1920px] mx-auto px-4 lg:px-8 flex items-center justify-center">
            <LuxuryImage
              src={getAssetSrc('heroDesktop')}
              alt="RIMEL VELOURS — Campagne Officielle"
              mode="campaign"
              className="w-full h-auto max-h-[84vh] object-contain animate-ken-burns"
            />
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#000000] via-[#000000]/75 to-transparent" />
        </div>

        {/* Mobile Hero — download (vertical portrait) shown complete above copy */}
        <div className="md:hidden flex flex-col items-center justify-center px-4 pt-3">
          <div className="w-full max-w-sm bg-[#F8F6F0] overflow-hidden">
            <LuxuryImage
              src={getAssetSrc('heroMobile')}
              alt="RIMEL VELOURS — Eau de Parfum"
              mode="campaign"
              className="w-full h-auto max-h-[58svh] object-contain mx-auto"
            />
          </div>
        </div>

        {/* Hero Copy — positioned cleanly in lower bar without overlapping embedded hero artwork */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-12 pb-10 md:pb-12 pt-6 md:pt-0 md:-mt-28">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
          >
            <div className="max-w-xl">
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#C9A55A] mb-2">
                {content.heroKicker[language]}
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-[0.06em] text-[#FFFFFF] leading-[1]">
                {content.heroTitle[language]}
              </h1>
              <p className="mt-2.5 font-serif italic text-lg md:text-xl text-[#F8F6F0]/95">
                {content.heroSlogan[language]}
              </p>
              <p className="mt-2 text-sm text-white/80 leading-relaxed max-w-md">
                {content.heroSubtitle[language]}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 shrink-0">
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById('collection-velours')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
                className="px-6 py-3.5 min-h-[44px] bg-[#C9A55A] text-[#000000] text-[11px] font-medium uppercase tracking-[0.2em] hover:bg-[#FFFFFF] transition-colors duration-200 whitespace-nowrap"
              >
                {t.hero.ctaCollection}
              </button>
              <button
                type="button"
                onClick={() => navigate('product', velours?.slug || 'velours')}
                className="px-6 py-3.5 min-h-[44px] border border-[#C9A55A]/70 text-[#FFFFFF] text-[11px] uppercase tracking-[0.2em] hover:bg-[#C9A55A] hover:text-[#000000] transition-colors duration-200 whitespace-nowrap"
              >
                {t.hero.ctaExplore}
              </button>
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById('collection-velours')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
                aria-label={t.hero.scroll}
                className="hidden xl:inline-flex items-center gap-2 ms-2 text-[10px] uppercase tracking-[0.26em] text-white/65 hover:text-[#C9A55A] transition-colors"
              >
                <ArrowDown className="w-3.5 h-3.5 animate-bounce" strokeWidth={1.5} />
                <span>{t.hero.scroll}</span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. COLLECTION INTRODUCTION (SEAMLESS PURE WHITE SECTION) */}
      <section
        id="collection-velours"
        className="bg-[#FFFFFF] text-[#0B0B0B] py-16 md:py-24"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[38fr_62fr] gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="order-1 lg:order-2 w-full"
            >
              <LuxuryImage
                src={getAssetSrc('collectionWhiteClean')}
                alt="Collection RIMEL VELOURS"
                mode="campaign"
                loading="lazy"
                className="w-full h-auto block"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="order-2 lg:order-1 space-y-5"
            >
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#A97C2F]">
                {content.collectionKicker[language]}
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-[0.04em] text-[#0B0B0B]">
                {content.collectionTitle[language]}
              </h2>
              <div className="w-16 h-[1px] bg-[#C9A55A]" />
              <p className="text-base text-[#0B0B0B]/75 leading-relaxed max-w-xl">
                {content.collectionDescription[language]}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => navigate('product', velours?.slug || 'velours')}
                  className="px-8 py-3.5 min-h-[44px] bg-[#0B0B0B] text-[#FFFFFF] text-[11px] uppercase tracking-[0.22em] hover:bg-[#C9A55A] hover:text-[#000000] transition-colors duration-200 whitespace-nowrap"
                >
                  {t.collectionIntro.cta}
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. IMMERSIVE PRODUCT SHOWCASE (55% / 45% BALANCED LAYOUT + STABLE CONTAIN CAROUSEL) */}
      {velours && (
        <section className="bg-[#0B0B0B] text-[#FFFFFF] py-16 md:py-24 border-t border-white/10">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-10 md:gap-12 lg:gap-16 items-center">
              {/* Interactive Uncropped Carousel */}
              <div className="space-y-4 w-full min-w-0">
                <div className="relative w-full h-[340px] sm:h-[420px] md:h-[480px] lg:h-[520px] bg-[#151515] border border-white/10 flex items-center justify-center p-4 sm:p-6 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.button
                      key={slideIdx}
                      type="button"
                      onClick={() => setLightboxIndex(slideIdx)}
                      aria-label={`${velours.name} — Agrandir l'image`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      drag="x"
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.12}
                      onDragEnd={(_, info) => {
                        if (info.offset.x < -50) nextSlide();
                        if (info.offset.x > 50) prevSlide();
                      }}
                      className="w-full h-full flex items-center justify-center cursor-zoom-in focus-visible:outline-none"
                    >
                      <LuxuryImage
                        src={showcaseImages[slideIdx]}
                        alt={`${velours.name} — perspective ${slideIdx + 1}`}
                        mode="product"
                        className="w-full h-full object-contain"
                      />
                    </motion.button>
                  </AnimatePresence>

                  {/* Fullscreen trigger */}
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(slideIdx)}
                    aria-label="Plein écran"
                    className="absolute top-3 end-3 w-10 h-10 flex items-center justify-center bg-[#0B0B0B]/80 border border-white/15 text-white/80 hover:text-[#C9A55A] hover:border-[#C9A55A] transition-colors"
                  >
                    <Maximize2 className="w-4 h-4" strokeWidth={1.5} />
                  </button>

                  {/* Navigation Arrows */}
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label={t.showcase.previousImage}
                    className="flex items-center justify-center absolute top-1/2 -translate-y-1/2 start-3 w-10 h-10 md:w-11 md:h-11 bg-[#0B0B0B]/80 border border-[#C9A55A]/40 text-white hover:bg-[#C9A55A] hover:text-black transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label={t.showcase.nextImage}
                    className="flex items-center justify-center absolute top-1/2 -translate-y-1/2 end-3 w-10 h-10 md:w-11 md:h-11 bg-[#0B0B0B]/80 border border-[#C9A55A]/40 text-white hover:bg-[#C9A55A] hover:text-black transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>

                {/* Consistently positioned gold progress bar & visual type label */}
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    {showcaseImages.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSlideIdx(idx)}
                        aria-label={`Image ${idx + 1}`}
                        className="flex-1 py-2 group focus-visible:outline-none"
                      >
                        <span
                          className={`block h-[2px] w-full transition-colors duration-300 ${
                            slideIdx === idx
                              ? 'bg-[#C9A55A]'
                              : 'bg-white/20 group-hover:bg-white/45'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-white/50">
                    <span>
                      {isCampaignSlide(showcaseImages[slideIdx])
                        ? 'Visuel de campagne'
                        : 'Photographie produit'}
                    </span>
                    <span className="tabular-nums">
                      {slideIdx + 1} / {showcaseImages.length}
                    </span>
                  </div>
                </div>
              </div>

              {/* Product Details (45%) */}
              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-2.5 text-xs uppercase tracking-[0.24em] text-[#C9A55A]">
                  <span>RIMEL</span>
                  <span aria-hidden="true">·</span>
                  <span>{velours.subtitle[language]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{velours.volume}</span>
                </div>

                <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-wide text-white">
                  {velours.name}
                </h2>

                <p className="text-base text-white/75 leading-relaxed">
                  {velours.shortDescription[language]}
                </p>

                <div className="pt-4 border-t border-white/10">
                  {velours.priceDzd !== null ? (
                    <p className="text-2xl font-light text-[#FFFFFF] tabular-nums tracking-wide">
                      {formatDzd(velours.priceDzd, t.common.dzd)}
                    </p>
                  ) : (
                    <p className="text-sm text-[#C9A55A]">{t.showcase.pricePending}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <button
                    type="button"
                    onClick={() => navigate('product', velours.slug)}
                    className="px-7 py-3.5 min-h-[44px] border border-[#C9A55A]/70 text-[#FFFFFF] text-[11px] uppercase tracking-[0.22em] hover:bg-[#C9A55A] hover:text-[#000000] transition-colors whitespace-nowrap"
                  >
                    {t.showcase.discover}
                  </button>

                  {velours.available && velours.priceDzd !== null && velours.stock > 0 ? (
                    <button
                      type="button"
                      onClick={() => addToCart(velours.id, 1, true)}
                      className="px-7 py-3.5 min-h-[44px] bg-[#C9A55A] text-[#000000] text-[11px] font-medium uppercase tracking-[0.22em] hover:bg-[#FFFFFF] transition-colors whitespace-nowrap"
                    >
                      {t.showcase.addToCart}
                    </button>
                  ) : (
                    <span className="text-xs uppercase tracking-[0.18em] text-white/50">
                      {t.showcase.unavailable}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. THE ESSENCE OF RIMEL (BOTANICAL PHILOSOPHY — COMPLETE LANDSCAPE IMAGE) */}
      <section className="bg-[#F8F6F0] text-[#0B0B0B] py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-10 lg:gap-14 items-center">
            <div className="w-full">
              <LuxuryImage
                src={getAssetSrc('botanicalPhilosophy')}
                alt="Essences botaniques RIMEL"
                mode="campaign"
                loading="lazy"
                className="w-full h-auto"
              />
            </div>

            <div className="flex flex-col justify-center space-y-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-[#A97C2F] mb-3">
                  La nature devient une signature
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#0B0B0B]">
                  {content.essenceTitle[language]}
                </h2>
              </div>

              <div className="w-14 h-[1px] bg-[#C9A55A]" />

              <p className="text-base text-[#0B0B0B]/75 leading-relaxed max-w-xl">
                {content.essenceDescription[language]}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4 border-t border-[#0B0B0B]/10">
                <div className="space-y-2">
                  <Droplets className="w-5 h-5 text-[#A97C2F]" strokeWidth={1.35} />
                  <p className="text-xs uppercase tracking-[0.16em] text-[#0B0B0B]">
                    {t.essence.pillar1}
                  </p>
                </div>
                <div className="space-y-2">
                  <Leaf className="w-5 h-5 text-[#A97C2F]" strokeWidth={1.35} />
                  <p className="text-xs uppercase tracking-[0.16em] text-[#0B0B0B]">
                    {t.essence.pillar2}
                  </p>
                </div>
                <div className="space-y-2">
                  <Sparkles className="w-5 h-5 text-[#A97C2F]" strokeWidth={1.35} />
                  <p className="text-xs uppercase tracking-[0.16em] text-[#0B0B0B]">
                    {t.essence.pillar3}
                  </p>
                </div>
              </div>

              <p className="text-[11px] text-[#0B0B0B]/55 leading-relaxed">
                {t.essence.verificationNotice}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BOTTLE CRAFTSMANSHIP SECTION — COMPLETE LANDSCAPE PRESENTATION */}
      <section className="bg-[#0B0B0B] text-[#FFFFFF] py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[40fr_60fr] gap-10 lg:gap-14 items-center">
            <div className="order-1 lg:order-2 w-full">
              <LuxuryImage
                src={getAssetSrc('craftsmanship')}
                alt="Architecture du flacon RIMEL VELOURS"
                mode="campaign"
                loading="lazy"
                className="w-full h-auto"
              />
            </div>

            <div className="order-2 lg:order-1 space-y-6">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#C9A55A]">
                VELOURS · 100 ml
              </p>
              <h2 className="font-serif text-4xl md:text-5xl font-normal text-white">
                {t.craftsmanship.heading}
              </h2>
              <p className="text-sm md:text-base text-white/70 leading-relaxed">
                {t.craftsmanship.subtitle}
              </p>
              <ul className="space-y-3 pt-4 border-t border-white/10">
                {t.craftsmanship.details.map((detail) => (
                  <li key={detail} className="flex items-center gap-3 text-sm text-white/85">
                    <span className="w-4 h-[1px] bg-[#C9A55A] shrink-0" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BRAND STORY + FUTURE CONCEPT TEASER — COMPLETE UNCROPABLE IMAGERY */}
      <section className="bg-[#151515] text-[#FFFFFF] py-16 md:py-24 border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 space-y-16 md:space-y-20">
          {/* Brand Story */}
          <div className="grid grid-cols-1 lg:grid-cols-[52fr_48fr] gap-10 lg:gap-14 items-center">
            <div className="w-full border border-[#C9A55A]/20">
              <LuxuryImage
                src={getAssetSrc('embossedLogo')}
                alt="Emblème RIMEL embossé à l'or"
                mode="campaign"
                loading="lazy"
                className="w-full h-auto"
              />
            </div>

            <div className="space-y-6">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#C9A55A]">
                {t.brandStory.title}
              </p>
              <blockquote className="font-serif italic text-2xl sm:text-3xl md:text-4xl text-[#F8F6F0] leading-snug">
                {content.brandStoryQuote[language]}
              </blockquote>
              <p className="text-base text-white/75 leading-relaxed max-w-xl">
                {content.brandStoryBody[language]}
              </p>
            </div>
          </div>

          {/* Future Creation Teaser — download (11) kept strictly distinct from VELOURS */}
          <div className="pt-14 border-t border-[#C9A55A]/20 grid grid-cols-1 lg:grid-cols-[44fr_56fr] gap-10 lg:gap-14 items-center">
            <div className="order-1 lg:order-2 w-full border border-white/10">
              <LuxuryImage
                src={getAssetSrc('futureConceptBottle')}
                alt="Esquisse de futur flacon RIMEL"
                mode="campaign"
                loading="lazy"
                className="w-full h-auto"
              />
            </div>

            <div className="order-2 lg:order-1 space-y-4">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#C9A55A]">
                {t.brandStory.futureKicker}
              </p>
              <h3 className="font-serif text-3xl md:text-4xl text-white">
                {t.brandStory.futureTitle}
              </h3>
              <p className="text-sm md:text-base text-white/70 leading-relaxed">
                {t.brandStory.futureText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. NEWSLETTER */}
      <NewsletterSection />

      {/* Full-Screen Product Image Viewer */}
      <ImageLightbox
        images={showcaseImages}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
        altPrefix={velours ? `RIMEL ${velours.name}` : 'RIMEL'}
      />
    </div>
  );
}
