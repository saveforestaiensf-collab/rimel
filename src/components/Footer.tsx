import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { LuxuryImage } from './LuxuryImage';

type LegalDoc = 'cgv' | 'privacy' | 'shipping' | null;

export function Footer() {
  const { t, navigate, getAssetSrc, settings } = useStore();
  const [legalModal, setLegalModal] = useState<LegalDoc>(null);

  const hasAnyActiveSocial =
    (settings.instagramActive && settings.instagramUrl) ||
    (settings.tiktokActive && settings.tiktokUrl) ||
    (settings.whatsappActive && settings.whatsappNumber) ||
    (settings.emailActive && settings.brandEmail);

  return (
    <>
      <footer className="bg-[#000000] text-[#FFFFFF] border-t border-[#C9A55A]/25">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#C9A55A]/20">
            {/* Brand column */}
            <div className="md:col-span-4 space-y-5">
              <LuxuryImage
                src={getAssetSrc('logoWhiteGold')}
                alt="RIMEL"
                mode="logo"
                className="h-14 w-auto object-contain"
              />
              <p className="text-sm text-white/65 leading-relaxed max-w-sm">
                {t.footer.description}
              </p>
              <p className="text-xs uppercase tracking-[0.24em] text-[#C9A55A]">
                L’élégance à l’état pur.
              </p>
            </div>

            {/* Navigation */}
            <div className="md:col-span-3 space-y-4">
              <h3 className="text-[11px] uppercase tracking-[0.24em] text-[#C9A55A]">
                {t.footer.navigationTitle}
              </h3>
              <ul className="space-y-3 text-sm text-white/75">
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('home')}
                    className="hover:text-[#C9A55A] transition-colors"
                  >
                    {t.nav.home}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('shop')}
                    className="hover:text-[#C9A55A] transition-colors"
                  >
                    {t.nav.perfumes}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('maison')}
                    className="hover:text-[#C9A55A] transition-colors"
                  >
                    {t.nav.maison}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('contact')}
                    className="hover:text-[#C9A55A] transition-colors"
                  >
                    {t.nav.contact}
                  </button>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div className="md:col-span-3 space-y-4">
              <h3 className="text-[11px] uppercase tracking-[0.24em] text-[#C9A55A]">
                {t.footer.legalTitle}
              </h3>
              <ul className="space-y-3 text-sm text-white/75">
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalModal('cgv')}
                    className="hover:text-[#C9A55A] transition-colors text-start"
                  >
                    {t.footer.cgv}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalModal('privacy')}
                    className="hover:text-[#C9A55A] transition-colors text-start"
                  >
                    {t.footer.privacy}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalModal('shipping')}
                    className="hover:text-[#C9A55A] transition-colors text-start"
                  >
                    {t.footer.shippingReturns}
                  </button>
                </li>
              </ul>
            </div>

            {/* Social & Contact */}
            <div className="md:col-span-2 space-y-4">
              <h3 className="text-[11px] uppercase tracking-[0.24em] text-[#C9A55A]">
                {t.footer.contactTitle}
              </h3>
              {hasAnyActiveSocial ? (
                <ul className="space-y-3 text-sm text-white/75">
                  {settings.instagramActive && settings.instagramUrl && (
                    <li>
                      <a
                        href={settings.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#C9A55A] transition-colors"
                      >
                        Instagram
                      </a>
                    </li>
                  )}
                  {settings.tiktokActive && settings.tiktokUrl && (
                    <li>
                      <a
                        href={settings.tiktokUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#C9A55A] transition-colors"
                      >
                        TikTok
                      </a>
                    </li>
                  )}
                  {settings.whatsappActive && settings.whatsappNumber && (
                    <li>
                      <a
                        href={`https://wa.me/${settings.whatsappNumber.replace(/\D/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#C9A55A] transition-colors"
                      >
                        WhatsApp
                      </a>
                    </li>
                  )}
                  {settings.emailActive && settings.brandEmail && (
                    <li>
                      <a
                        href={`mailto:${settings.brandEmail}`}
                        className="hover:text-[#C9A55A] transition-colors break-all"
                      >
                        {settings.brandEmail}
                      </a>
                    </li>
                  )}
                </ul>
              ) : (
                <p className="text-xs text-white/45 leading-relaxed">
                  {t.footer.unconfiguredSocial}
                </p>
              )}
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
            <p>{t.footer.copyright}</p>
            <button
              type="button"
              onClick={() => navigate('admin')}
              className="text-white/45 hover:text-[#C9A55A] transition-colors tracking-[0.14em] uppercase text-[10px]"
            >
              {t.footer.adminDemo}
            </button>
          </div>
        </div>
      </footer>

      {legalModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6">
          <div className="bg-[#0B0B0B] border border-[#C9A55A]/35 max-w-xl w-full p-8 text-[#FFFFFF] relative">
            <button
              type="button"
              onClick={() => setLegalModal(null)}
              aria-label={t.common.close}
              className="absolute top-5 end-5 text-white/60 hover:text-[#C9A55A]"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-serif text-3xl text-[#C9A55A] mb-4">
              {legalModal === 'cgv'
                ? t.footer.cgv
                : legalModal === 'privacy'
                  ? t.footer.privacy
                  : t.footer.shippingReturns}
            </h3>
            <div className="text-sm text-white/75 space-y-3 leading-relaxed">
              {legalModal === 'cgv' && (
                <>
                  <p>
                    Les présentes conditions régissent la présentation et la commande des créations
                    RIMEL en dinars algériens (DZD).
                  </p>
                  <p>
                    Les tarifs, disponibilités et conditions commerciales définitives sont
                    configurés par la Maison RIMEL avant mise en production.
                  </p>
                </>
              )}
              {legalModal === 'privacy' && (
                <>
                  <p>
                    Les données recueillies dans le cadre de la newsletter ou d’une simulation de
                    commande sont conservées uniquement pour le traitement de votre demande.
                  </p>
                  <p>
                    Dans cette version de démonstration locale, vos préférences et paniers sont
                    enregistrés dans le stockage local de votre navigateur.
                  </p>
                </>
              )}
              {legalModal === 'shipping' && <p>{t.pdp.shippingInfo}</p>}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
