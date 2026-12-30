import { useRef } from 'react';
import { games } from '../data/games.js';
import { storefront } from '../data/storefront.js';
import { useScrollReveal } from '../services/useScrollReveal.js';
import { assetUrl, routeUrl } from '../services/paths.js';

function GameCard({ game, index, onNavigate }) {
  const cardRef = useRef(null);
  useScrollReveal(cardRef);
  const pagePath = `/games/${game.id}`;
  const handleClick = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate?.(pagePath);
  };

 return (
  <article ref={cardRef} className={`game-card game-card--${game.accent} reveal-on-scroll`}>
    <a className="game-card__art" href={routeUrl(pagePath)} onClick={handleClick} tabIndex="-1">
      <img
        src={assetUrl(game.id === 'pubg-mobile' ? '/images/games/pubg-mobile.png' : '/images/games/free-fire.jpg')}
        alt={`شعار ${game.name}`}
        width={game.id === 'pubg-mobile' ? 1024 : 338}
        height={game.id === 'pubg-mobile' ? 761 : 196}
        decoding="async"
      />
    </a>
    <div className="game-card__topline">
      <span>{storefront.games.cardLabel} / 0{index + 1}</span>
      <span className="game-card__status"><i /> {game.status}</span>
    </div>
    <div className="game-card__body">
      <div className="game-card__glyph">
        <img
          src={assetUrl(game.id === 'pubg-mobile' ? '/images/games/icons/pubg-icon.png' : '/images/games/icons/free-fire-icon.png')}
          alt={`أيقونة تطبيق ${game.name}`}
          width="512"
          height="512"
          decoding="async"
        />
        <i aria-hidden="true" />
      </div>
      <div className="game-card__info">
        <h3>{game.arabicName}</h3>
        <p>{game.name}</p>
        <span className="game-card__description">{game.description}</span>
      </div>
    </div>
    <a href={routeUrl(pagePath)} onClick={handleClick} className="game-card__action">
      استكشف المنتجات <span aria-hidden="true">↗</span>
    </a>
    <div className="game-card__watermark" aria-hidden="true">{game.symbol}</div>
  </article>
);
}

export default function GameCategories({ onNavigate, pageTitle = storefront.games.title }) {
  return (
    <section className="section shell" id="games">
      <div className="section-heading">
        <div><div className="eyebrow"><span className="eyebrow__line" /> {storefront.games.eyebrow}</div><h2>{pageTitle}<span className="heading-dot">.</span></h2></div>
        <p>{storefront.games.description[0]}<br className="desktop-break" /> {storefront.games.description[1]}</p>
      </div>
      <div className="game-grid">{games.map((game, index) => <GameCard key={game.id} game={game} index={index} onNavigate={onNavigate} />)}</div>
    </section>
  );
}
