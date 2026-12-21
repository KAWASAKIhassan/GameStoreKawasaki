import { storefront } from '../data/storefront.js';

export default function Hero() {
  return (
    <section className="hero shell" id="home" aria-labelledby="hero-title">
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__glow hero__glow--blue" aria-hidden="true" />
      <div className="hero__glow hero__glow--violet" aria-hidden="true" />
      <div className="hero__copy">
        <div className="eyebrow"><span className="eyebrow__line" /> {storefront.hero.eyebrow} <span className="eyebrow__tag">01 / 26</span></div>
        <h1 id="hero-title">{storefront.hero.title}<br /><span>{storefront.hero.titleAccent}</span></h1>
        <p>{storefront.hero.description[0]}<br className="desktop-break" /> {storefront.hero.description[1]}</p>
        <a className="button button--primary" href="#games">{storefront.hero.action} <span aria-hidden="true">←</span></a>
        <div className="hero__index"><span>01</span><i /><span>02</span><i /><span>03</span></div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="hero-art__orbit hero-art__orbit--outer" />
        <div className="hero-art__orbit hero-art__orbit--inner" />
        <div className="hero-art__cross hero-art__cross--one">＋</div>
        <div className="hero-art__cross hero-art__cross--two">＋</div>
        <div className="hero-art__core"><span className="hero-art__core-glint" /><span className="hero-art__k">K</span><span className="hero-art__core-caption">READY<br />PLAYER</span></div>
        <div className="hero-art__chip hero-art__chip--top"><span>GS</span><i>ONLINE</i></div>
        <div className="hero-art__chip hero-art__chip--bottom"><b>◈</b><span>LEVEL UP<br />YOUR GAME</span></div>
        <span className="hero-art__coordinate">24° 42′ 00″ N</span>
      </div>
      <div className="hero__edge-label">EST. FOR THE NEXT ROUND</div>
    </section>
  );
}
