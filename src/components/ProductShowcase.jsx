import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { games } from '../data/games.js';
import { products } from '../data/products.js';
import { storefront } from '../data/storefront.js';
import { formatPrice, productPrice } from '../services/pricing.js';
import { useScrollReveal } from '../services/useScrollReveal.js';
import { assetUrl } from '../services/paths.js';

const tierOne = { id: 'free-fire-tier-1', title: 'جواهر الفئة الأولى' };
const tierTwo = { id: 'free-fire-tier-2', title: 'جواهر الفئة الثانية' };
const officialGameArtwork = {
  'pubg-mobile': '/images/currencies/pubg-uc.png',
  'free-fire': '/images/currencies/free-fire-diamond.webp',
};
const catalogGroups = [
  { id: 'pubg-mobile', title: 'PUBG Mobile UC' },
  { ...tierOne, title: 'Free Fire — الفئة الأولى' },
  { ...tierTwo, title: 'Free Fire — الفئة الثانية' },
];

function getFilters(gameId) {
  if (gameId === 'pubg-mobile') return [{ id: 'all', label: 'كل باقات UC' }];
  if (gameId === 'free-fire') return [{ id: 'all', label: 'كل الجواهر' }, { id: tierOne.id, label: 'الفئة الأولى' }, { id: tierTwo.id, label: 'الفئة الثانية' }];
  return [
    { id: 'all', label: 'كل المنتجات' },
    { id: 'pubg-mobile', label: 'PUBG MOBILE' },
    { id: 'free-fire-tier-1', label: 'Free Fire — الفئة الأولى' },
    { id: 'free-fire-tier-2', label: 'Free Fire — الفئة الثانية' },
  ];
}

function ProductDetails({ product, currency, onClose, onAdd }) {
  const closeRef = useRef(null);
  useEffect(() => {
    closeRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === 'Escape') { onClose(); return; }
      if (event.key !== 'Tab') return;
      const focusable = [...document.querySelectorAll('.product-dialog button:not(:disabled), .product-dialog a[href], .product-dialog input:not(:disabled), .product-dialog textarea:not(:disabled)')];
      const first = focusable[0];
      const last = focusable.at(-1);
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div className="store-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="store-dialog product-dialog" role="dialog" aria-modal="true" aria-labelledby="product-dialog-title">
        <button ref={closeRef} className="icon-button store-dialog__close" type="button" onClick={onClose} aria-label="إغلاق التفاصيل">×</button>
        <span className="mono-label">{product.gameName}</span>
        <h2 id="product-dialog-title">{product.title}</h2>
        <p>{product.description}</p>
        <dl className="product-details-list">
          <div><dt>الفئة</dt><dd>{product.catalogGroup === tierOne.id ? tierOne.title : product.catalogGroup === tierTwo.id ? tierTwo.title : 'UC'}</dd></div>
          <div><dt>السعر</dt><dd>{formatPrice(productPrice(product, currency), currency)}</dd></div>
          <div><dt>بيانات اللاعب</dt><dd>{product.requiresPlayerId ? 'Player ID مطلوب عند تجهيز الطلب' : 'غير مطلوب'}</dd></div>
        </dl>
        <button className="button button--primary store-action" type="button" onClick={() => { onAdd(product); onClose(); }}>أضف إلى السلة <span aria-hidden="true">+</span></button>
      </section>
    </div>
  );
}

function ProductCard({ product, currency, onAdd, onViewDetails }) {
  const cardRef = useRef(null);
  useScrollReveal(cardRef);
  return (
    <article ref={cardRef} className={`product-card product-card--${product.gameId === 'free-fire' ? 'violet' : 'blue'} reveal-on-scroll`} data-product-id={product.id}>
      <div className="product-card__top"><span className="mono-label">{product.gameName}</span><span className="product-availability">السعر المعتمد</span></div>
      <div className="product-card__symbol"><img src={assetUrl(officialGameArtwork[product.gameId])} alt={product.gameId === 'pubg-mobile' ? 'صورة عملة PUBG UC' : 'صورة جواهر Free Fire Diamonds'} width={product.gameId === "pubg-mobile" ? 96 : 225} height={product.gameId === "pubg-mobile" ? 96 : 225} loading="lazy" decoding="async" /></div>
      <h3>{product.title}</h3>
      <p>{product.catalogGroup === tierOne.id ? tierOne.title : product.catalogGroup === tierTwo.id ? tierTwo.title : 'شحن PUBG Mobile UC'}</p>
      <div className="product-card__bottom"><strong className="product-card__price">{formatPrice(productPrice(product, currency), currency)}</strong><button className="product-detail-button" type="button" onClick={() => onViewDetails(product)} aria-label={`عرض تفاصيل ${product.gameName} ${product.title}`}>التفاصيل <span aria-hidden="true">↗</span></button></div>
      <button className="product-card__add" type="button" onClick={() => onAdd(product)}>أضف للسلة <span aria-hidden="true">+</span></button>
    </article>
  );
}

export default function ProductShowcase({ gameId = null, currency, onCurrencyChange, onAddToCart }) {
  const [query, setQuery] = useState('');
  const [selectedGroup, setSelectedGroup] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const closeDetails = useCallback(() => setSelectedProduct(null), []);
  const scopedProducts = useMemo(() => products.filter((product) => !gameId || product.gameId === gameId), [gameId]);
  const filters = useMemo(() => getFilters(gameId), [gameId]);
  const visibleProducts = useMemo(() => scopedProducts.filter((product) => {
    const matchesGroup = selectedGroup === 'all' || product.catalogGroup === selectedGroup;
    const searchText = `${product.title} ${product.gameName} ${product.description}`.toLocaleLowerCase('ar');
    return matchesGroup && searchText.includes(query.trim().toLocaleLowerCase('ar'));
  }), [scopedProducts, selectedGroup, query]);
  const groups = useMemo(() => {
    const availableGroups = gameId === 'pubg-mobile' ? [catalogGroups[0]] : gameId === 'free-fire' ? [tierOne, tierTwo] : catalogGroups;
    return availableGroups
      .filter((group) => selectedGroup === 'all' || selectedGroup === group.id)
      .map((group) => ({ ...group, items: visibleProducts.filter((product) => product.catalogGroup === group.id) }))
      .filter((group) => group.items.length > 0);
  }, [gameId, selectedGroup, visibleProducts]);

  return (
    <section className="product-section" id="products" aria-labelledby="products-title">
      <div className="shell product-section__inner">
        <div className="section-heading section-heading--products">
          <div><div className="eyebrow"><span className="eyebrow__line" /> {storefront.products.heading}</div><h2 id="products-title">{gameId ? games.find((game) => game.id === gameId)?.name : storefront.products.title}<span className="heading-dot">.</span></h2></div>
          <div className="preview-label"><span className="preview-label__dot" /> {scopedProducts.length} منتجاً</div>
        </div>

        <div className="catalog-notice" role="note"><b>أسعار الكتالوج المعتمدة</b><span>الأسعار محفوظة كما وردت. مرجع التصميم: 1 USD = {storefront.exchangeRateYERPerUSD} YER؛ لا يُعاد حساب أي سعر تلقائياً.</span></div>
        <div className="catalog-tools">
          <label className="catalog-search"><span>البحث عن منتج</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ابحث باسم اللعبة أو الفئة" /></label>
          <div className="catalog-filters" role="group" aria-label="تصفية حسب اللعبة والفئة">
            {filters.map((option) => <button key={option.id} type="button" className={`filter-chip${selectedGroup === option.id ? ' filter-chip--active' : ''}`} aria-pressed={selectedGroup === option.id} onClick={() => setSelectedGroup(option.id)}>{option.label}</button>)}
          </div>
        </div>

        {groups.length ? <div className="catalog-groups">
          {groups.map((group) => <section className="catalog-group" key={group.id} aria-labelledby={`group-${group.id}`}>
            <div className="catalog-group__heading"><h3 id={`group-${group.id}`}>{group.title}</h3><span>{group.items.length} منتجات</span></div>
            <div className="product-grid">{group.items.map((product) => <ProductCard key={product.id} product={product} currency={currency} onAdd={onAddToCart} onViewDetails={setSelectedProduct} />)}</div>
          </section>)}
        </div> : <div className="catalog-empty" role="status"><span aria-hidden="true">⌕</span><h3>لا توجد نتائج مطابقة</h3><p>جرّب تغيير عبارة البحث أو اختيار تصنيف آخر.</p><button className="filter-chip" type="button" onClick={() => { setQuery(''); setSelectedGroup('all'); }}>عرض كل المنتجات</button></div>}
      </div>
      {selectedProduct && <ProductDetails product={selectedProduct} currency={currency} onClose={closeDetails} onAdd={onAddToCart} />}
    </section>
  );
}
