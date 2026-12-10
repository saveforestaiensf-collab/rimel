import React, { useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { formatDzd, useStore } from '../context/StoreContext';
import { DeliveryMethod, Order } from '../types/rimel';
import { LuxuryImage } from '../components/LuxuryImage';

export function CheckoutPage() {
  const {
    cart,
    products,
    wilayas,
    language,
    t,
    cartSubtotal,
    createOrder,
    settings,
    navigate,
  } = useStore();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [secondaryPhone, setSecondaryPhone] = useState('');
  const [wilayaCode, setWilayaCode] = useState('16');
  const [commune, setCommune] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('home');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const selectedWilaya = useMemo(
    () => wilayas.find((w) => w.code === wilayaCode) || wilayas[0],
    [wilayas, wilayaCode]
  );

  const effectiveDeliveryMethod: DeliveryMethod =
    deliveryMethod === 'stop_desk' && !selectedWilaya?.stopDeskAvailable
      ? 'home'
      : deliveryMethod;

  const deliveryFee = selectedWilaya
    ? effectiveDeliveryMethod === 'stop_desk'
      ? selectedWilaya.stopDeskPriceDzd
      : selectedWilaya.homePriceDzd
    : 0;

  const totalDzd = cartSubtotal + deliveryFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (cart.length === 0) {
      setErrorMsg(t.checkout.emptyCartError);
      return;
    }

    if (!fullName.trim() || !phone.trim() || !wilayaCode || !commune.trim() || !address.trim()) {
      setErrorMsg(t.checkout.requiredError);
      return;
    }

    const cleanPhone = phone.replace(/[\s-]/g, '');
    if (!/^(0[567]\d{8}|\+?213[567]\d{8})$/.test(cleanPhone)) {
      setErrorMsg(t.checkout.phoneError);
      return;
    }

    const items = cart
      .map((item) => {
        const prod = products.find((p) => p.id === item.productId);
        if (!prod || prod.priceDzd === null) return null;
        return {
          productId: prod.id,
          productName: prod.name,
          volume: prod.volume,
          unitPriceDzd: prod.priceDzd,
          quantity: item.quantity,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    if (items.length === 0) {
      setErrorMsg(t.checkout.emptyCartError);
      return;
    }

    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const reference = `${settings.demoOrderPrefix || 'RML'}-DEMO-${randomDigits}`;

    const newOrder: Order = {
      id: `ord_${Date.now()}`,
      reference,
      createdAt: new Date().toISOString(),
      status: 'pending',
      customer: {
        fullName: fullName.trim(),
        phone: phone.trim(),
        secondaryPhone: secondaryPhone.trim() || undefined,
        wilayaCode: selectedWilaya.code,
        wilayaName: language === 'ar' ? selectedWilaya.nameAr : selectedWilaya.nameFr,
        commune: commune.trim(),
        address: address.trim(),
        notes: notes.trim() || undefined,
      },
      deliveryMethod: effectiveDeliveryMethod,
      paymentMethod: 'cod',
      items,
      subtotalDzd: cartSubtotal,
      deliveryFeeDzd: deliveryFee,
      totalDzd,
      isDemo: true,
    };

    createOrder(newOrder);
    setConfirmedOrder(newOrder);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmedOrder) {
    return (
      <div className="bg-[#F8F6F0] text-[#0B0B0B] min-h-screen pt-32 pb-24 px-6">
        <div className="max-w-2xl mx-auto bg-white border border-[#C9A55A]/40 p-8 md:p-12 space-y-6">
          <div className="flex items-center gap-3 text-[#A97C2F]">
            <CheckCircle2 className="w-6 h-6" strokeWidth={1.5} />
            <span className="text-xs uppercase tracking-[0.24em]">
              {t.checkout.referenceLabel} · {confirmedOrder.reference}
            </span>
          </div>

          <h1 className="font-serif text-3xl md:text-4xl text-[#0B0B0B]">
            {t.checkout.confirmationTitle}
          </h1>

          <p className="text-sm text-[#0B0B0B]/75 leading-relaxed">
            {t.checkout.confirmationSubtitle}
          </p>

          <div className="bg-[#F8F6F0] border border-[#C9A55A]/40 p-4 text-xs text-[#0B0B0B]/80 leading-relaxed">
            {t.checkout.demoNoticeConfirm}
          </div>

          <div className="border-t border-[#0B0B0B]/10 pt-5 space-y-2.5 text-sm">
            <div className="flex justify-between">
              <span className="text-[#0B0B0B]/60">{t.checkout.fullName}</span>
              <span>{confirmedOrder.customer.fullName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#0B0B0B]/60">{t.checkout.wilaya}</span>
              <span>
                {confirmedOrder.customer.wilayaCode} — {confirmedOrder.customer.wilayaName} (
                {confirmedOrder.customer.commune})
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#0B0B0B]/60">{t.checkout.deliverySection}</span>
              <span>
                {confirmedOrder.deliveryMethod === 'stop_desk'
                  ? t.checkout.stopDesk
                  : t.checkout.homeDelivery}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-[#0B0B0B]/10 font-medium">
              <span>{t.checkout.total}</span>
              <span className="tabular-nums">
                {formatDzd(confirmedOrder.totalDzd, t.common.dzd)}
              </span>
            </div>
          </div>

          <div className="pt-4">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="px-8 py-3.5 bg-[#0B0B0B] text-white text-xs uppercase tracking-[0.22em] hover:bg-[#C9A55A] hover:text-black transition-colors"
            >
              {t.checkout.backHome}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F8F6F0] text-[#0B0B0B] min-h-screen pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="pb-8 border-b border-[#0B0B0B]/10 space-y-4">
          <h1 className="font-serif text-4xl md:text-5xl font-normal">{t.checkout.title}</h1>
          <div className="flex items-start gap-3 bg-white border border-[#C9A55A]/45 px-4 py-3 text-xs text-[#0B0B0B]/80">
            <AlertCircle className="w-4 h-4 text-[#A97C2F] shrink-0 mt-0.5" />
            <span>{t.checkout.demoBanner}</span>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
        >
          {/* Left: Form */}
          <div className="lg:col-span-7 space-y-10">
            <section className="space-y-5">
              <h2 className="text-xs uppercase tracking-[0.24em] text-[#A97C2F]">
                {t.checkout.customerSection}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-xs text-[#0B0B0B]/70 mb-1.5">
                    {t.checkout.fullName} *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-white border border-[#0B0B0B]/20 px-4 py-3 text-sm focus:outline-none focus:border-[#C9A55A]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#0B0B0B]/70 mb-1.5">
                    {t.checkout.phone} *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0550 00 00 00"
                    className="w-full bg-white border border-[#0B0B0B]/20 px-4 py-3 text-sm tabular-nums focus:outline-none focus:border-[#C9A55A]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#0B0B0B]/70 mb-1.5">
                    {t.checkout.secondaryPhone}
                  </label>
                  <input
                    type="tel"
                    value={secondaryPhone}
                    onChange={(e) => setSecondaryPhone(e.target.value)}
                    className="w-full bg-white border border-[#0B0B0B]/20 px-4 py-3 text-sm tabular-nums focus:outline-none focus:border-[#C9A55A]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#0B0B0B]/70 mb-1.5">
                    {t.checkout.wilaya} *
                  </label>
                  <select
                    value={wilayaCode}
                    onChange={(e) => {
                      setWilayaCode(e.target.value);
                      setCommune('');
                    }}
                    className="w-full bg-white border border-[#0B0B0B]/20 px-4 py-3 text-sm focus:outline-none focus:border-[#C9A55A]"
                  >
                    {wilayas.map((w) => (
                      <option key={w.code} value={w.code}>
                        {w.code} — {language === 'ar' ? w.nameAr : w.nameFr}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-[#0B0B0B]/70 mb-1.5">
                    {t.checkout.commune} *
                  </label>
                  <input
                    type="text"
                    required
                    list="communes-list"
                    value={commune}
                    onChange={(e) => setCommune(e.target.value)}
                    placeholder={t.checkout.communePlaceholder}
                    className="w-full bg-white border border-[#0B0B0B]/20 px-4 py-3 text-sm focus:outline-none focus:border-[#C9A55A]"
                  />
                  <datalist id="communes-list">
                    {selectedWilaya?.communes.map((c) => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs text-[#0B0B0B]/70 mb-1.5">
                    {t.checkout.address} *
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-white border border-[#0B0B0B]/20 px-4 py-3 text-sm focus:outline-none focus:border-[#C9A55A]"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs text-[#0B0B0B]/70 mb-1.5">
                    {t.checkout.notes}
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-white border border-[#0B0B0B]/20 px-4 py-3 text-sm focus:outline-none focus:border-[#C9A55A]"
                  />
                </div>
              </div>
            </section>

            {/* Delivery Options */}
            <section className="space-y-4">
              <h2 className="text-xs uppercase tracking-[0.24em] text-[#A97C2F]">
                {t.checkout.deliverySection}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label
                  className={`p-4 border cursor-pointer flex items-center justify-between transition-colors ${
                    effectiveDeliveryMethod === 'home'
                      ? 'bg-white border-[#C9A55A]'
                      : 'bg-white/60 border-[#0B0B0B]/15'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="delivery"
                      checked={effectiveDeliveryMethod === 'home'}
                      onChange={() => setDeliveryMethod('home')}
                      className="accent-[#C9A55A]"
                    />
                    <span className="text-sm">{t.checkout.homeDelivery}</span>
                  </div>
                  <span className="text-sm font-medium tabular-nums">
                    {formatDzd(selectedWilaya?.homePriceDzd, t.common.dzd)}
                  </span>
                </label>

                <label
                  className={`p-4 border flex items-center justify-between transition-colors ${
                    !selectedWilaya?.stopDeskAvailable
                      ? 'bg-black/5 border-[#0B0B0B]/10 opacity-50 cursor-not-allowed'
                      : effectiveDeliveryMethod === 'stop_desk'
                        ? 'bg-white border-[#C9A55A] cursor-pointer'
                        : 'bg-white/60 border-[#0B0B0B]/15 cursor-pointer'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="delivery"
                      disabled={!selectedWilaya?.stopDeskAvailable}
                      checked={effectiveDeliveryMethod === 'stop_desk'}
                      onChange={() => setDeliveryMethod('stop_desk')}
                      className="accent-[#C9A55A]"
                    />
                    <span className="text-sm">
                      {selectedWilaya?.stopDeskAvailable
                        ? t.checkout.stopDesk
                        : t.checkout.stopDeskUnavailable}
                    </span>
                  </div>
                  {selectedWilaya?.stopDeskAvailable && (
                    <span className="text-sm font-medium tabular-nums">
                      {formatDzd(selectedWilaya.stopDeskPriceDzd, t.common.dzd)}
                    </span>
                  )}
                </label>
              </div>
            </section>

            {/* Payment Method */}
            <section className="space-y-3">
              <h2 className="text-xs uppercase tracking-[0.24em] text-[#A97C2F]">
                {t.checkout.paymentSection}
              </h2>
              <div className="p-4 bg-white border border-[#C9A55A]">
                <p className="text-sm font-medium">{t.checkout.cashOnDelivery}</p>
                <p className="text-xs text-[#0B0B0B]/65 mt-1">{t.checkout.codDescription}</p>
              </div>
            </section>
          </div>

          {/* Right: Order Summary */}
          <aside className="lg:col-span-5 bg-white border border-[#0B0B0B]/10 p-7 space-y-6 lg:sticky lg:top-28">
            <h2 className="font-serif text-2xl text-[#0B0B0B] pb-4 border-b border-[#0B0B0B]/10">
              {t.checkout.summarySection}
            </h2>

            {cart.length === 0 ? (
              <p className="text-sm text-[#0B0B0B]/60">{t.cart.empty}</p>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => {
                  const prod = products.find((p) => p.id === item.productId);
                  if (!prod) return null;
                  return (
                    <div key={item.productId} className="flex items-center gap-4">
                      <div className="w-16 h-20 bg-[#F8F6F0] shrink-0 overflow-hidden flex items-center justify-center p-1">
                        <LuxuryImage
                          src={prod.images[0]}
                          alt={prod.name}
                          mode="product"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="font-serif text-lg">{prod.name}</p>
                        <p className="text-xs text-[#0B0B0B]/60">
                          {prod.volume} · × {item.quantity}
                        </p>
                      </div>
                      <span className="text-sm tabular-nums">
                        {formatDzd((prod.priceDzd ?? 0) * item.quantity, t.common.dzd)}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="pt-4 border-t border-[#0B0B0B]/10 space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-[#0B0B0B]/65">{t.checkout.subtotal}</span>
                <span className="tabular-nums">{formatDzd(cartSubtotal, t.common.dzd)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#0B0B0B]/65">{t.checkout.deliveryFee}</span>
                <span className="tabular-nums">{formatDzd(deliveryFee, t.common.dzd)}</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-[#0B0B0B]/10 text-base font-medium">
                <span>{t.checkout.total}</span>
                <span className="tabular-nums">{formatDzd(totalDzd, t.common.dzd)}</span>
              </div>
            </div>

            {errorMsg && (
              <p className="text-xs text-red-700 bg-red-50 border border-red-200 px-3.5 py-2.5">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={cart.length === 0}
              className="w-full py-4 bg-[#0B0B0B] text-white text-xs uppercase tracking-[0.22em] hover:bg-[#C9A55A] hover:text-black transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {t.checkout.submitOrder}
            </button>
          </aside>
        </form>
      </div>
    </div>
  );
}
