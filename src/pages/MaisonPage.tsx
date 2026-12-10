import React from 'react';
import { useStore } from '../context/StoreContext';
import { LuxuryImage } from '../components/LuxuryImage';

export function MaisonPage() {
  const { language, t, content, getAssetSrc, navigate } = useStore();

  return (
    <div className="bg-[#F8F6F0] text-[#0B0B0B] min-h-screen pt-28 pb-20 overflow-x-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 space-y-16 md:space-y-20">
        <div className="max-w-3xl space-y-4">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#A97C2F]">
            RIMEL
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal">
            {t.maison.title}
          </h1>
          <p className="font-serif italic text-2xl text-[#0B0B0B]/75">
            {t.maison.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[52fr_48fr] gap-10 lg:gap-14 items-center">
          <div className="w-full">
            <LuxuryImage
              src={getAssetSrc('embossedLogo')}
              alt="RIMEL Emblème"
              mode="campaign"
              className="w-full h-auto"
            />
          </div>
          <div className="space-y-6">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#A97C2F]">
              {t.maison.philosophyKicker}
            </p>
            <h2 className="font-serif text-3xl md:text-4xl">
              {t.maison.philosophyTitle}
            </h2>
            <blockquote className="font-serif italic text-2xl text-[#0B0B0B]/85 leading-snug">
              {content.brandStoryQuote[language]}
            </blockquote>
            <p className="text-base text-[#0B0B0B]/75 leading-relaxed">
              {content.brandStoryBody[language]}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate('shop')}
                className="px-7 py-3.5 min-h-[44px] bg-[#0B0B0B] text-white text-xs uppercase tracking-[0.22em] hover:bg-[#C9A55A] hover:text-black transition-colors"
              >
                {t.hero.ctaCollection}
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[44fr_56fr] gap-10 lg:gap-14 items-center pt-12 border-t border-[#0B0B0B]/10">
          <div className="order-1 lg:order-2 w-full">
            <LuxuryImage
              src={getAssetSrc('futureConceptBottle')}
              alt="Esquisse future RIMEL"
              mode="campaign"
              className="w-full h-auto"
            />
          </div>
          <div className="order-2 lg:order-1 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#A97C2F]">
              {t.brandStory.futureKicker}
            </p>
            <h3 className="font-serif text-3xl">{t.brandStory.futureTitle}</h3>
            <p className="text-sm text-[#0B0B0B]/75 leading-relaxed">
              {t.brandStory.futureText}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
