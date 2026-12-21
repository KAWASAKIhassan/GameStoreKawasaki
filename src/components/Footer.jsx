import BrandMark from './BrandMark.jsx';
import { storefront } from '../data/storefront.js';
import { routeUrl } from '../services/paths.js';

export default function Footer({ onNavigate }) {
  const whatsapp = storefront.whatsappNumber.replace(/\D/g, '');
  const navigate = (event, href) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate?.(href);
  };
  return (
    <footer className="site-footer">
      <div className="shell footer-main"><BrandMark onNavigate={onNavigate} /><p>{storefront.footer.description}</p><nav className="footer-links" aria-label="روابط الفوتر">{storefront.navigation.map((item) => <a key={item.href} href={routeUrl(item.href)} onClick={(event) => navigate(event, item.href)}>{item.label}</a>)}<a className="footer-whatsapp" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">WhatsApp: {storefront.whatsappNumber}</a></nav><a className="back-top" href={routeUrl('/')} onClick={(event) => navigate(event, '/')}>العودة للأعلى <span>↑</span></a></div>
      <div className="shell footer-bottom"><span>© 2026 GAMESTOREKAWASAKI</span><span>{storefront.footer.tagline} <i>✳</i></span><span className="footer-bottom__location">{storefront.footer.location} <b>·</b> {storefront.footer.currencies}</span></div>
    </footer>
  );
}
