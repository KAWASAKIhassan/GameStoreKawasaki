import { useEffect, useRef, useState } from 'react';
import BrandMark from './BrandMark.jsx';
import { storefront } from '../data/storefront.js';
import { routeUrl } from '../services/paths.js';

export default function Header({ cartCount, currentPath, onNavigate, onOpenCart, currency, onCurrencyChange }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onPointerDown = (event) => {
      const nav = headerRef.current?.querySelector('.main-nav');
      if (!nav?.contains(event.target) && !toggleRef.current?.contains(event.target)) setMenuOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') { setMenuOpen(false); toggleRef.current?.focus(); }
    };
      const desktopQuery = window.matchMedia('(min-width: 701px)');
    const onBreakpointChange = (event) => { if (event.matches) setMenuOpen(false); };
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    desktopQuery.addEventListener('change', onBreakpointChange);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
      desktopQuery.removeEventListener('change', onBreakpointChange);
    };
  }, [menuOpen]);

  const goTo = (event, href) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setMenuOpen(false);
    onNavigate(href);
  };
  const isActive = (href) => href === '/' ? currentPath === '/' : href === '/games' ? currentPath.startsWith('/games') : currentPath.startsWith('/bundles');

  return (
    <>
      <div className="notice-bar"><span className="notice-bar__pulse" /> {storefront.notice[0]} <span className="notice-bar__divider">/</span> {storefront.notice[1]}</div>
      <header className="site-header" ref={headerRef}>
        <div className="header-inner">
          <BrandMark onNavigate={onNavigate} />
          <nav className="main-nav" id="primary-navigation" aria-label="التنقل الرئيسي" data-open={menuOpen}>
            {storefront.navigation.map((item, index) => <a key={item.href} style={{ '--menu-order': index }} className={`main-nav__link${isActive(item.href) ? ' main-nav__link--active' : ''}`} aria-current={isActive(item.href) ? 'page' : undefined} href={routeUrl(item.href)} onClick={(event) => goTo(event, item.href)}>{item.label}</a>)}
            <div className="header-currency-mobile"><span>العملة</span><CurrencySwitch currency={currency} onCurrencyChange={onCurrencyChange} /></div>
          </nav>
          <div className="header-actions">
          <CurrencySwitch currency={currency} onCurrencyChange={onCurrencyChange} />
          <button className="cart-link" type="button" onClick={onOpenCart} aria-label={`${storefront.cart.label}، عدد العناصر ${cartCount}`} aria-haspopup="dialog">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.1 10.1a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 1.9-1.4L20 8H6"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg>
            <span>{storefront.cart.label}</span><b key={cartCount} aria-live="polite">{cartCount}</b>
          </button>
          <button ref={toggleRef} className={`menu-toggle${menuOpen ? ' menu-toggle--open' : ''}`} type="button" aria-label={menuOpen ? 'إغلاق قائمة التنقل' : 'فتح قائمة التنقل'} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen((open) => !open)}>
            <span /><span /><span />
          </button>
          </div>
        </div>
      </header>
    </>
  );
}

function CurrencySwitch({ currency, onCurrencyChange }) {
  return <div className="currency-switch" role="group" aria-label="عملة عرض الأسعار">
    <span>العملة</span>
    {['YER', 'USD'].map((code) => <button key={code} type="button" className={`currency-switch__option${currency === code ? ' currency-switch__option--active' : ''}`} aria-pressed={currency === code} onClick={() => onCurrencyChange(code)}>{code}</button>)}
  </div>;
}
