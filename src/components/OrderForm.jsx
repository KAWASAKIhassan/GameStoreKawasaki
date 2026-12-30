import { useEffect, useState } from 'react';
import { storefront } from '../data/storefront.js';
import { cartTotal, formatPrice, productPrice } from '../services/pricing.js';

function createOrderMessage(items, customer, currency) {
  const lines = items.map((item) => {
    const unitPrice = productPrice(item, currency);
    return `• ${item.gameName} — ${item.title} × ${item.quantity} | ${formatPrice(unitPrice, currency)} للوحدة | ${formatPrice(unitPrice * item.quantity, currency)} للمجموع الفرعي`;
  });
  const playerIds = [...new Map(items.filter((item) => item.requiresPlayerId).map((item) => [item.gameId, item.gameName])).entries()]
    .map(([gameId, gameName]) => `Player ID — ${gameName}: ${customer.playerIds[gameId] || ''}`);
  return [
    'طلب جديد من GameStoreKawasaki',
    '',
    ...lines,
    '',
    `الإجمالي: ${formatPrice(cartTotal(items, currency), currency)}`,
    `العملة: ${currency}`,
    `الاسم: ${customer.name}`,
    `رقم التواصل: ${customer.phone}`,
    ...playerIds,
    ...(customer.note ? [`ملاحظة: ${customer.note}`] : []),
  ].join('\n');
}

export default function OrderForm({ items, currency }) {
  const [customer, setCustomer] = useState({ name: '', phone: '', playerIds: {}, note: '' });
  const [review, setReview] = useState(null);
  const rawNumber = import.meta.env.VITE_WHATSAPP_NUMBER || storefront.whatsappNumber;
  const number = rawNumber.replace(/\D/g, '');
  const playerIdGames = [...new Map(items.filter((item) => item.requiresPlayerId).map((item) => [item.gameId, item.gameName])).entries()];
  const cartSignature = `${currency}:${items.map((item) => `${item.id}:${item.quantity}`).join('|')}`;

  useEffect(() => setReview(null), [cartSignature]);

  const update = (event) => {
    setCustomer((current) => ({ ...current, [event.target.name]: event.target.value }));
    setReview(null);
  };
  const updatePlayerId = (gameId, value) => {
    setCustomer((current) => ({ ...current, playerIds: { ...current.playerIds, [gameId]: value } }));
    setReview(null);
  };
  const submit = (event) => {
    event.preventDefault();
    setReview({ message: createOrderMessage(items, customer, currency) });
  };
  const whatsappUrl = review ? `https://wa.me/${number}?text=${encodeURIComponent(review.message)}` : '';
  const total = cartTotal(items, currency);

  return (
    <section className="order-section" aria-labelledby="order-title">
      <div className="order-section__heading"><span className="eyebrow"><span className="eyebrow__line" /> الخطوة التالية</span><h3 id="order-title">بيانات الطلب</h3><p>راجع المنتجات والأسعار والعملة، ثم أرسل الطلب عبر WhatsApp.</p></div>
      <form className="order-form" onSubmit={submit}>
        <label>الاسم الكامل<input name="name" autoComplete="name" value={customer.name} onChange={update} required maxLength={80} /></label>
        <label>رقم التواصل<input name="phone" type="tel" inputMode="tel" autoComplete="tel" value={customer.phone} onChange={update} required minLength={7} maxLength={24} pattern="[+0-9][0-9 ()-]{5,22}" title="أدخل رقم هاتف صالحاً مع رمز الدولة عند الحاجة." /></label>
        {playerIdGames.length > 0 && <p id="player-id-security-note" className="order-form__security-note">أدخل رقم Player ID / UID فقط، وليس اسم اللاعب. لا تشارك كلمة المرور أو رمز التحقق مع أي جهة.</p>}
        {playerIdGames.map(([gameId, gameName]) => <label key={gameId}>Player ID — {gameName}<input name={`playerId-${gameId}`} value={customer.playerIds[gameId] || ''} onChange={(event) => updatePlayerId(gameId, event.target.value)} required maxLength={40} autoComplete="off" inputMode="numeric" pattern="[0-9]+" title="أدخل رقم Player ID بالأرقام فقط." aria-describedby="player-id-security-note" /></label>)}
        <label>ملاحظة (اختياري)<textarea name="note" value={customer.note} onChange={update} rows="2" maxLength={240} /></label>
        <button className="button button--primary store-action" type="submit">مراجعة الطلب <span aria-hidden="true">↗</span></button>
      </form>
      {review && <div className="order-review" aria-live="polite">
        <div className="order-review__heading"><span className="preview-label__dot" /><h4>مراجعة الطلب</h4></div>
        <p>{items.length} منتجات · الإجمالي {formatPrice(total, currency)}</p>
        <pre>{review.message}</pre>
        <a className="button button--primary whatsapp-button" href={whatsappUrl} target="_blank" rel="noreferrer">فتح WhatsApp <span aria-hidden="true">↗</span></a>
      </div>}
    </section>
  );
}
