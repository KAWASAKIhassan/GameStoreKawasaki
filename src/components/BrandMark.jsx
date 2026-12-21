export default function BrandMark({ compact = false, onNavigate }) {
  return (
    <a className={`brand${compact ? ' brand--compact' : ''}`} href={routeUrl('/')} onClick={(event) => { if (!onNavigate || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return; event.preventDefault(); onNavigate('/'); }} aria-label="GameStoreKawasaki — الرئيسية">
      <span className="brand__mark" aria-hidden="true">K<span>.</span></span>
      {!compact && <span className="brand__wordmark"><strong>GAME STORE</strong><small>KAWASAKI <i>•</i></small></span>}
    </a>
  );
}
import { routeUrl } from '../services/paths.js';
