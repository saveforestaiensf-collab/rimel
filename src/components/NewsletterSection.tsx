import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function NewsletterSection() {
  const { t, language, addSubscriber, settings } = useStore();
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailOk) {
      setStatus('error');
      setErrorMsg(t.newsletter.errorEmail);
      return;
    }
    if (!consent) {
      setStatus('error');
      setErrorMsg(t.newsletter.errorConsent);
      return;
    }
    addSubscriber({
      email: email.trim(),
      whatsapp: whatsapp.trim() || undefined,
      consent: true,
      language,
    });
    setStatus('success');
    setErrorMsg('');
    setEmail('');
    setWhatsapp('');
  };

  return (
    <section className="bg-[#F8F6F0] text-[#0B0B0B] py-24 md:py-28 border-t border-[#0B0B0B]/10">
      <div className="max-w-[760px] mx-auto px-6 text-center">
        <span className="block text-[11px] uppercase tracking-[0.28em] text-[#A97C2F] mb-4">
          RIMEL
        </span>
        <h2 className="font-serif text-4xl md:text-5xl font-normal tracking-tight text-[#0B0B0B]">
          {t.newsletter.title}
        </h2>
        <p className="mt-4 text-sm md:text-base text-[#0B0B0B]/70 max-w-lg mx-auto leading-relaxed">
          {t.newsletter.description}
        </p>

        <form onSubmit={handleSubmit} className="mt-10 space-y-5 text-start">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.newsletter.emailPlaceholder}
              aria-label={t.newsletter.emailPlaceholder}
              className="w-full bg-white border border-[#0B0B0B]/20 px-4 py-3.5 text-sm text-[#0B0B0B] placeholder:text-[#0B0B0B]/45 focus:outline-none focus:border-[#C9A55A]"
            />
            <input
              type="tel"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder={t.newsletter.whatsappPlaceholder}
              aria-label={t.newsletter.whatsappPlaceholder}
              className="w-full bg-white border border-[#0B0B0B]/20 px-4 py-3.5 text-sm text-[#0B0B0B] placeholder:text-[#0B0B0B]/45 focus:outline-none focus:border-[#C9A55A]"
            />
          </div>

          <label className="flex items-start gap-3 cursor-pointer text-xs text-[#0B0B0B]/75 select-none">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 accent-[#C9A55A] w-4 h-4 shrink-0"
            />
            <span>{t.newsletter.consentLabel}</span>
          </label>

          {status === 'error' && (
            <p className="text-xs text-red-700 bg-red-50 border border-red-200 px-3.5 py-2.5">
              {errorMsg}
            </p>
          )}
          {status === 'success' && (
            <p className="text-xs text-[#0B0B0B] bg-[#C9A55A]/15 border border-[#C9A55A] px-3.5 py-2.5">
              {t.newsletter.success}
            </p>
          )}

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <button
              type="submit"
              className="px-8 py-3.5 bg-[#0B0B0B] text-[#FFFFFF] text-xs uppercase tracking-[0.22em] hover:bg-[#C9A55A] hover:text-[#000000] transition-colors duration-200 whitespace-nowrap"
            >
              {t.newsletter.submit}
            </button>

            {settings.whatsappActive && settings.whatsappNumber && (
              <a
                href={`https://wa.me/${settings.whatsappNumber.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#0B0B0B]/25 text-[#0B0B0B] text-xs uppercase tracking-[0.2em] hover:border-[#C9A55A] hover:text-[#A97C2F] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                <span>WhatsApp</span>
              </a>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
