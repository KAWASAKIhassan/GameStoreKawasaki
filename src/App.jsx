
import { useCallback, useEffect, useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import GameCategories from './components/GameCategories.jsx';
import ProductShowcase from './components/ProductShowcase.jsx';
import CartPanel from './components/CartPanel.jsx';
import Footer from './components/Footer.jsx';
import { HomeSeoContent, GamesSeoContent, GameSeoContent, BundleSeoContent } from './components/SeoContent.jsx';
import { products } from './data/products.js';
import { games } from './data/games.js';
import { MAX_QUANTITY, readCart, writeCart } from './services/cartStorage.js';
import { assetUrl, currentRoute, routeUrl } from './services/paths.js';

const routes = new Set(['/', '/games', '/bundles', '/games/pubg-mobile', '/games/free-fire']);
const CURRENCY_STORAGE_KEY = 'gsk-currency-v1';
const SITE_URL = 'https://kawasakihassan.github.io/GameStoreKawasaki';

const getPath = () => {
  const path = currentRoute(window.location.pathname);
  return routes.has(path) ? path : '/';
};

const getInitialCurrency = () => {
  try {
    return window.localStorage.getItem(CURRENCY_STORAGE_KEY) === 'USD' ? 'USD' : 'YER';
  } catch {
    return 'YER';
  }
};

function RouteIntro({ title, description, onNavigate }) {
  const path = currentRoute(window.location.pathname);
  const gameId = path.includes('pubg-mobile')
    ? 'pubg-mobile'
    : path.includes('free-fire')
      ? 'free-fire'
      : null;

  const art = gameId === 'pubg-mobile'
    ? '/images/games/pubg-mobile.png'
    : gameId === 'free-fire'
      ? '/images/games/free-fire.jpg'
      : null;

  return (
    <section className="game-page-intro shell">
      <div className="route-breadcrumb">
        <a
          href={routeUrl('/')}
          onClick={(event) => {
            event.preventDefault();
            onNavigate('/');
          }}
        >
          الرئيسية
        </a>
        <span aria-hidden="true">/</span>
        <span>{title}</span>
      </div>

      <div className="game-intro-layout">
        <div>
          <span className="eyebrow">
            <span className="eyebrow__line" /> GAMESTORE / KAWASAKI
          </span>
          <h1>
            {title}
            <span className="heading-dot">.</span>
          </h1>
          <p>{description}</p>
        </div>

        {art && (
          <div className="game-intro-art">
            <img src={assetUrl(art)} alt={`شعار ${title}`} width={gameId === 'pubg-mobile' ? 1024 : 338} height={gameId === 'pubg-mobile' ? 761 : 196} />
          </div>
        )}
      </div>
    </section>
  );
}

function HomeDiscovery({ onNavigate }) {
  const entries = [
    {
      id: 'pubg-mobile',
      title: 'باقات PUBG Mobile',
      description: 'تصفّح باقات UC واختر الكمية المناسبة.',
      path: '/games/pubg-mobile',
      accent: 'blue',
      logo: '/images/games/pubg-mobile.png',
    },
    {
      id: 'free-fire',
      title: 'باقات Free Fire',
      description: 'اختر من فئتي جواهر Free Fire المعتمدتين.',
      path: '/games/free-fire',
      accent: 'violet',
      logo: '/images/games/free-fire.jpg',
    },
  ];

  return (
    <section className="home-discovery shell" aria-labelledby="discovery-title">
      <div className="section-heading">
        <div>
          <div className="eyebrow">
            <span className="eyebrow__line" /> وصول سريع
          </div>
          <h2 id="discovery-title">
            استكشف الباقات
            <span className="heading-dot">.</span>
          </h2>
        </div>

        <a
          className="product-detail-button"
          href={routeUrl('/bundles')}
          onClick={(event) => {
            event.preventDefault();
            onNavigate('/bundles');
          }}
        >
          عرض كل الباقات ↗
        </a>
      </div>

      <div className="discovery-grid">
        {entries.map((entry) => (
          <a
            key={entry.id}
            href={routeUrl(entry.path)}
            className={`discovery-card discovery-card--${entry.accent}`}
            onClick={(event) => {
              event.preventDefault();
              onNavigate(entry.path);
            }}
          >
            <div>
              <span className="mono-label">
                {entry.id === 'pubg-mobile' ? 'PUBG MOBILE' : 'FREE FIRE'}
              </span>
              <h3>{entry.title}</h3>
              <p>{entry.description}</p>
            </div>

            <img
              className="discovery-card__logo"
              src={assetUrl(entry.logo)}
              width={entry.id === 'pubg-mobile' ? 1024 : 338}
              height={entry.id === 'pubg-mobile' ? 761 : 196}
              alt={`شعار ${entry.id === 'pubg-mobile' ? 'PUBG Mobile' : 'Free Fire'}`}
              loading="lazy"
              decoding="async"
            />

            <span className="discovery-card__arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

function PurchaseSteps() {
  const steps = [
    ['01', 'اختر باقتك', 'تصفّح اللعبة والفئة، ثم اختر الكمية والسعر المناسبين.'],
    ['02', 'أضف بيانات الطلب', 'أدخل بيانات التواصل ومعرّف اللاعب المطلوب للمنتج.'],
    ['03', 'راجع وأرسل', 'راجع الإجمالي والعملة، ثم افتح رسالة الطلب في WhatsApp.'],
  ];

  return (
    <section className="steps-section" aria-labelledby="steps-title">
      <div className="shell">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              <span className="eyebrow__line" /> خطوات واضحة
            </div>
            <h2 id="steps-title">
              كيف تطلب؟
              <span className="heading-dot">.</span>
            </h2>
          </div>
        </div>

        <div className="steps-grid">
          {steps.map(([number, title, description]) => (
            <article className="step-card" key={number}>
              <b>{number}</b>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [currentPath, setCurrentPath] = useState(getPath);
  const [cart, setCart] = useState([]);
  const [isClientReady, setIsClientReady] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [currency, setCurrency] = useState('YER');
  const [notice, setNotice] = useState('');

  const cartProducts = useMemo(
    () =>
      cart.flatMap((item) => {
        const product = products.find((entry) => entry.id === item.productId);
        return product ? [{ ...product, quantity: item.quantity }] : [];
      }),
    [cart]
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const closeCart = useCallback(() => setCartOpen(false), []);

  const navigate = useCallback((path) => {
    const nextPath = routes.has(path) ? path : '/';
    const nextUrl = routeUrl(nextPath);

    if (nextUrl !== window.location.pathname) {
      window.history.pushState({}, '', nextUrl);
    }

    setCurrentPath(nextPath);

    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(getPath());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Page SEO: title, description, Open Graph and Canonical
  useEffect(() => {
    const seo = {
      '/': {
        title: 'شحن شدات ببجي وجواهر فري فاير في اليمن | GameStoreKawasaki',
        description:
          'متجر شحن في اليمن لشدات PUBG Mobile UC وجواهر Free Fire. قارن الباقات والأسعار بالريال اليمني والدولار، وجهّز طلبك عبر WhatsApp.',
      },
      '/games': {
        title: 'ألعاب الشحن المتاحة | PUBG Mobile وFree Fire | GameStoreKawasaki',
        description:
          'اختر PUBG Mobile لشحن شدات UC أو Free Fire لشحن الجواهر. تصفح صفحات الألعاب والباقات والأسعار بالريال اليمني والدولار.',
      },
      '/games/pubg-mobile': {
        title: 'شحن شدات ببجي موبايل UC في اليمن | GameStoreKawasaki',
        description:
          'اشحن شدات ببجي موبايل PUBG Mobile UC في اليمن. تصفح الباقات والأسعار بالريال اليمني والدولار، وأرسل طلبك عبر واتساب.',
      },
      '/games/free-fire': {
        title: 'شحن جواهر فري فاير Free Fire في اليمن | GameStoreKawasaki',
        description:
          'اشحن جواهر فري فاير Free Fire في اليمن. تصفح الفئات والأسعار بالريال اليمني والدولار، وأرسل طلبك عبر واتساب.',
      },
      '/bundles': {
        title: 'باقات شحن PUBG وFree Fire والأسعار | GameStoreKawasaki',
        description:
          'قارن 24 خياراً لشحن شدات PUBG Mobile UC وجواهر Free Fire. الأسعار بالريال اليمني والدولار، وإرسال الطلب عبر WhatsApp.',
      },
    };

    const page = seo[currentPath] || seo['/'];
    document.title = page.title;

    const updateMeta = (attribute, key, value) => {
      let element = document.head.querySelector(
        `meta[${attribute}="${key}"]`
      );

      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }

      element.setAttribute('content', value);
    };

    updateMeta('name', 'description', page.description);
    updateMeta('property', 'og:title', page.title);
    updateMeta('property', 'og:description', page.description);
    updateMeta('name', 'twitter:title', page.title);
    updateMeta('name', 'twitter:description', page.description);

    const canonicalPath = currentPath === '/' ? '/' : `${currentPath}/`;
    const canonicalUrl = `${SITE_URL}${canonicalPath}`;

    let canonical = document.head.querySelector('link[rel="canonical"]');

    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }

    canonical.href = canonicalUrl;

    updateMeta('property', 'og:url', canonicalUrl);
  }, [currentPath]);

  useEffect(() => {
    setCart(readCart(products.map((product) => product.id)));
    setCurrency(getInitialCurrency());
    setIsClientReady(true);
  }, []);

  useEffect(() => {
    if (!isClientReady) return;
    writeCart(cart);
  }, [cart, isClientReady]);

  useEffect(() => {
    if (!isClientReady) return;
    try {
      window.localStorage.setItem(CURRENCY_STORAGE_KEY, currency);
    } catch {
      /* The selected currency remains available in memory if storage is unavailable. */
    }
  }, [currency, isClientReady]);

  useEffect(() => {
    if (!notice) return undefined;

    const timeout = window.setTimeout(() => setNotice(''), 3200);
    return () => window.clearTimeout(timeout);
  }, [notice]);

  function addToCart(product) {
    const existing = cart.find((item) => item.productId === product.id);

    if (existing?.quantity >= MAX_QUANTITY) {
      setNotice('وصلت إلى الحد الأقصى للكمية (99).');
      return;
    }

    setNotice(`أُضيف «${product.title}» إلى السلة.`);

    setCart((current) => {
      const found = current.find((item) => item.productId === product.id);

      return found
        ? current.map((item) =>
            item.productId === product.id
              ? { ...item, quantity: Math.min(item.quantity + 1, MAX_QUANTITY) }
              : item
          )
        : [...current, { productId: product.id, quantity: 1 }];
    });
  }

  function changeQuantity(productId, amount) {
    const currentItem = cart.find((item) => item.productId === productId);

    if (currentItem && currentItem.quantity + amount <= 0) {
      const product = products.find((entry) => entry.id === productId);
      setNotice(`حُذف «${product?.title || 'المنتج'}» من السلة.`);
    }

    setCart((current) =>
      current.flatMap((item) => {
        if (item.productId !== productId) return [item];

        const quantity = Math.max(0, Math.min(MAX_QUANTITY, item.quantity + amount));

        if (!quantity) return [];
        return [{ ...item, quantity }];
      })
    );
  }

  function removeFromCart(productId) {
    const product = products.find((entry) => entry.id === productId);

    setCart((current) => current.filter((item) => item.productId !== productId));
    setNotice(`حُذف «${product?.title || 'المنتج'}» من السلة.`);
  }

  return (
    <>
      <Header
        currentPath={currentPath}
        onNavigate={navigate}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        currency={currency}
        onCurrencyChange={setCurrency}
      />

      <main>
        <div key={currentPath} className="page-route">
          {currentPath === '/' && (
            <>
              <Hero />
              <GameCategories onNavigate={navigate} />
              <HomeDiscovery onNavigate={navigate} />
              <PurchaseSteps />
              <HomeSeoContent />
            </>
          )}

          {currentPath === '/games' && (
            <>
              <RouteIntro
                title="ألعاب الشحن المتاحة"
                description="اختر PUBG Mobile لشحن شدات UC أو Free Fire لشحن الجواهر، ثم افتح صفحة اللعبة لمراجعة الفئات والأسعار."
                onNavigate={navigate}
              />
              <GameCategories onNavigate={navigate} pageTitle="اختر لعبة الشحن" />
              <GamesSeoContent />
            </>
          )}

          {currentPath === '/games/pubg-mobile' && (
            <>
              <RouteIntro
                title="شحن شدات ببجي موبايل UC"
                description="تصفح باقات شدات ببجي موبايل PUBG Mobile UC، واختر الكمية المناسبة. الأسعار بالريال اليمني والدولار، والطلب عبر واتساب."
                onNavigate={navigate}
              />
              <ProductShowcase
                gameId="pubg-mobile"
                currency={currency}
                onCurrencyChange={setCurrency}
                onAddToCart={addToCart}
              />
              <GameSeoContent gameId="pubg-mobile" />
            </>
          )}

          {currentPath === '/games/free-fire' && (
            <>
              <RouteIntro
                title="شحن جواهر فري فاير"
                description="تصفح باقات جواهر فري فاير Free Fire واختر الفئة المناسبة. الأسعار بالريال اليمني والدولار، والطلب عبر واتساب."
                onNavigate={navigate}
              />
              <ProductShowcase
                gameId="free-fire"
                currency={currency}
                onCurrencyChange={setCurrency}
                onAddToCart={addToCart}
              />
              <GameSeoContent gameId="free-fire" />
            </>
          )}

          {currentPath === '/bundles' && (
            <>
              <RouteIntro
                title="باقات شحن PUBG وFree Fire"
                description="قارن باقات شدات PUBG Mobile UC وجواهر Free Fire، وراجع الأسعار بالريال اليمني والدولار قبل إرسال الطلب عبر WhatsApp."
                onNavigate={navigate}
              />
              <ProductShowcase
                currency={currency}
                onCurrencyChange={setCurrency}
                onAddToCart={addToCart}
              />
              <BundleSeoContent />
            </>
          )}
        </div>
      </main>

      <Footer onNavigate={navigate} />

      {cartOpen && (
        <CartPanel
          items={cartProducts}
          currency={currency}
          onClose={closeCart}
          onChangeQuantity={changeQuantity}
          onRemove={removeFromCart}
        />
      )}

      <div
        className="store-toast"
        role="status"
        aria-live="polite"
        data-visible={Boolean(notice)}
      >
        {notice}
      </div>
    </>
  );
}
