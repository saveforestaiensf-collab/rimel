import React, { useState } from 'react';
import { Mail, MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function ContactPage() {
  const { t, settings } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="bg-[#F8F6F0] text-[#0B0B0B] min-h-screen pt-28 pb-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="max-w-xl pb-12 border-b border-[#0B0B0B]/10">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#A97C2F] mb-3">
            RIMEL
          </p>
          <h1 className="font-serif text-4xl md:text-6xl font-normal">{t.contact.title}</h1>
          <p className="mt-3 text-sm md:text-base text-[#0B0B0B]/70">{t.contact.subtitle}</p>
        </div>

        <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-5">
            <div>
              <label className="block text-xs text-[#0B0B0B]/70 mb-1.5">
                {t.contact.name}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white border border-[#0B0B0B]/20 px-4 py-3 text-sm focus:outline-none focus:border-[#C9A55A]"
              />
            </div>

            <div>
              <label className="block text-xs text-[#0B0B0B]/70 mb-1.5">
                {t.contact.email}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white border border-[#0B0B0B]/20 px-4 py-3 text-sm focus:outline-none focus:border-[#C9A55A]"
              />
            </div>

            <div>
              <label className="block text-xs text-[#0B0B0B]/70 mb-1.5">
                {t.contact.message}
              </label>
              <textarea
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-white border border-[#0B0B0B]/20 px-4 py-3 text-sm focus:outline-none focus:border-[#C9A55A]"
              />
            </div>

            {sent && (
              <p className="text-xs bg-[#C9A55A]/15 border border-[#C9A55A] px-4 py-3">
                {t.contact.sentMessage}
              </p>
            )}

            <button
              type="submit"
              className="px-8 py-3.5 bg-[#0B0B0B] text-white text-xs uppercase tracking-[0.22em] hover:bg-[#C9A55A] hover:text-black transition-colors"
            >
              {t.contact.send}
            </button>
          </form>

          <div className="lg:col-span-5 bg-white border border-[#0B0B0B]/10 p-8 space-y-6 h-fit">
            <h2 className="text-xs uppercase tracking-[0.24em] text-[#A97C2F]">
              {t.contact.directChannels}
            </h2>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#A97C2F] mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium">E-mail</p>
                  {settings.emailActive && settings.brandEmail ? (
                    <a
                      href={`mailto:${settings.brandEmail}`}
                      className="text-[#0B0B0B]/75 hover:text-[#A97C2F]"
                    >
                      {settings.brandEmail}
                    </a>
                  ) : (
                    <p className="text-xs text-[#0B0B0B]/50">{t.contact.unconfiguredChannel}</p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle className="w-4 h-4 text-[#A97C2F] mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium">WhatsApp</p>
                  {settings.whatsappActive && settings.whatsappNumber ? (
                    <a
                      href={`https://wa.me/${settings.whatsappNumber.replace(/\D/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-1 px-4 py-2 bg-[#0B0B0B] text-white text-[11px] uppercase tracking-[0.18em] hover:bg-[#C9A55A] hover:text-black transition-colors"
                    >
                      {t.contact.whatsappCta}
                    </a>
                  ) : (
                    <p className="text-xs text-[#0B0B0B]/50">{t.contact.unconfiguredChannel}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
