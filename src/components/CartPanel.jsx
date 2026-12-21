import { useCallback, useEffect, useRef, useState } from 'react';
import OrderForm from './OrderForm.jsx';
import { cartTotal, formatPrice, productPrice } from '../services/pricing.js';

export default function CartPanel({ items, currency, onClose, onChangeQuantity, onRemove }) {
  const closeRef = useRef(null);
  const closeTimer = useRef(null);
  const [closing, setClosing] = useState(false);
  const requestClose = useCallback(() => {
    if (closing) return;
    setClosing(true);
    closeTimer.current = window.setTimeout(onClose, 190);
  }, [closing, onClose]);
  useEffect(() => {
    closeRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === 'Escape') { requestClose(); return; }
      if (event.key !== 'Tab') return;
      const focusable = [...document.querySelectorAll('.cart-panel button:not(:disabled), .cart-panel a[href], .cart-panel input:not(:disabled), .cart-panel textarea:not(:disabled)')];
      const first = focusable[0];
      const last = focusable.at(-1);
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [requestClose]);
  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const total = cartTotal(items, currency);

  return (
    <div className={`store-overlay store-overlay--cart${closing ? ' is-closing' : ''}`} onMouseDown={(event) => { if (event.target === event.currentTarget) requestClose(); }}>
      <aside className="store-dialog cart-panel" role="dialog" aria-modal="true" aria-labelledby="cart-title">
        <div className="cart-panel__heading"><div><span className="eyebrow"><span className="eyebrow__line" /> GAMESTORE</span><h2 id="cart-title">سلة الطلب</h2></div><button ref={closeRef} className="icon-button" type="button" onClick={requestClose} aria-label="إغلاق السلة">×</button></div>
        {items.length ? <>
          <div className="cart-items" aria-label="المنتجات في السلة">
            {items.map((item) => <article className="cart-item" key={item.id}>
              <div className="cart-item__info"><span className="mono-label">{item.gameName}</span><h3>{item.title}</h3><p>{formatPrice(productPrice(item, currency), currency)} للوحدة</p></div>
              <div className="cart-item__actions"><div className="quantity-control" aria-label={`كمية ${item.title}`}><button type="button" onClick={() => onChangeQuantity(item.id, -1)} aria-label={`تقليل كمية ${item.title}`}>−</button><output aria-live="polite">{item.quantity}</output><button type="button" onClick={() => onChangeQuantity(item.id, 1)} aria-label={`زيادة كمية ${item.title}`}>+</button></div><button className="text-button text-button--danger" type="button" onClick={() => onRemove(item.id)}>حذف</button></div>
            </article>)}
          </div>
          <div className="cart-total"><span>الإجمالي ({currency})</span><strong>{total === null ? 'غير متاح' : formatPrice(total, currency)}</strong></div>
          <OrderForm items={items} currency={currency} />
        </> : <div className="cart-empty"><span aria-hidden="true">◇</span><h3>سلتك فارغة</h3><p>أضف منتجات للمتابعة إلى الطلب.</p><button className="button button--primary store-action" type="button" onClick={requestClose}>متابعة التصفح <span aria-hidden="true">↗</span></button></div>}
      </aside>
    </div>
  );
}
