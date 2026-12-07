import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { siteConfig } from '../data/siteConfig';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import {
  ArrowRightIcon,
  InstagramIcon,
  LotusIcon,
  ShieldIcon,
  StarIcon,
  TruckIcon
} from '../components/Icons';

const STORY_BUBBLES = [
  { label: 'New today', image: '/images/radhe/col-2-pcs-sets.jpg', to: '/shop?sort=newest' },
  { label: '3-piece sets', image: '/images/radhe/col-3-pcs-sets.jpg', to: '/collections/3-pcs-sets' },
  { label: '2-piece sets', image: '/images/radhe/col-2-pcs-sets.jpg', to: '/collections/2-pcs-sets' },
  { label: 'Co-ords', image: '/images/radhe/col-co-ord-sets.jpg', to: '/collections/co-ord-sets' },
  { label: 'Gowns', image: '/images/radhe/col-long-frocks.jpg', to: '/collections/long-frocks' }
];

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [collections, setCollections] = useState([]);
  const [qvProduct, setQvProduct] = useState(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSaved, setNewsletterSaved] = useState(false);

  useEffect(() => {
    api.getProducts().then(setProducts);
    api.getCollections().then(setCollections);
  }, []);

  const primaryCategories = collections.filter((c) => c.featured);
  const newArrivals = products.filter((p) => p.isNew).slice(0, 4);
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSaved(true);
    setNewsletterEmail('');
  };

  return (
    <>
      {/* 1. Round Story Bubbles Row (Shop by type, in one row) */}
      <section className="radhe-story-bubbles" aria-label="Quick category navigation">
        <div className="radhe-container">
          <div className="radhe-bubbles-row">
            {STORY_BUBBLES.map((b) => (
              <Link key={b.label} to={b.to} className="radhe-bubble">
                <span className="radhe-bubble__ring">
                  <img src={b.image} alt={b.label} />
                </span>
                <span className="radhe-bubble__label">{b.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Warm Editorial Hero Card + 3 True Lines of Proof */}
      <section className="radhe-hero-band" aria-label="Featured collection">
        <div className="radhe-container">
          <div className="radhe-hero-card">
            <div className="radhe-hero-card__media">
              <img src="/images/radhe/col-3-pcs-sets.jpg" alt="Kurta sets, made to be worn" />
            </div>
            <div className="radhe-hero-card__body">
              <p className="radhe-eyebrow">THE HOUSE OF RADHE · KURNOOL</p>
              <h1 className="radhe-hero-card__title">Kurta sets, made to be worn</h1>
              <p className="radhe-hero-card__sub">
                Thoughtfully curated Pure Mul Cotton, Mul Chanderi &amp; Co-Ord silhouettes for modern feminine living.
              </p>
              <div className="radhe-hero-card__ctas">
                <Link to="/shop?sort=newest" className="radhe-btn radhe-btn--brown">
                  <span>Shop new today</span>
                  <ArrowRightIcon />
                </Link>
                <Link to="/collections/3-pcs-sets" className="radhe-btn radhe-btn--outline">
                  <span>3-Piece Sets</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="radhe-proof-bar" aria-label="Store promises">
            <div className="radhe-proof-item">
              <LotusIcon className="radhe-icon" />
              <span>Store in Kurnool · Visit Tagore Nagar</span>
            </div>
            <div className="radhe-proof-item">
              <ShieldIcon />
              <span>Dispatched in 24 hours · Quality checked</span>
            </div>
            <div className="radhe-proof-item">
              <TruckIcon />
              <span>Ships across India in 3–7 working days</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. New Today Grid */}
      <section className="radhe-section" aria-label="New today">
        <div className="radhe-container">
          <div className="radhe-section-head">
            <div>
              <p className="radhe-eyebrow">FRESH COLLECTIONS DAILY</p>
              <h2 className="radhe-section-title">New today</h2>
            </div>
            <Link to="/shop?sort=newest" className="radhe-view-all">
              View all &rarr;
            </Link>
          </div>

          <div className="radhe-product-grid">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} onQuickView={setQvProduct} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Shop by Category + Size Chips */}
      <section className="radhe-section radhe-section--soft" id="explore" aria-label="Shop by category">
        <div className="radhe-container">
          <div className="radhe-section-head radhe-section-head--center">
            <p className="radhe-eyebrow">CURATED SILHOUETTES</p>
            <h2 className="radhe-section-title">Shop by Category</h2>
            <p className="radhe-section-sub">Timeless Indian silhouettes designed for every fit.</p>
          </div>

          <div className="radhe-cat-grid">
            {primaryCategories.map((col) => (
              <Link key={col.id} to={`/collections/${col.slug}`} className="radhe-cat-card">
                <div className="radhe-cat-card__media">
                  <img src={col.image} alt={col.name} loading="lazy" />
                  <div className="radhe-cat-card__scrim" aria-hidden="true" />
                </div>
                <div className="radhe-cat-card__body">
                  <h3 className="radhe-cat-card__title">{col.name}</h3>
                  <p className="radhe-cat-card__caption">{col.caption}</p>
                  <span className="radhe-cat-card__cta">
                    <span>Explore</span>
                    <ArrowRightIcon />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="radhe-size-strip">
            <span className="radhe-size-strip__label">Your Size:</span>
            <div className="radhe-size-strip__links">
              {['S-36', 'M-38', 'L-40', 'XL-42', '2XL-44', '3XL-46'].map((sz) => (
                <Link key={sz} to={`/shop?size=${encodeURIComponent(sz)}`} className="radhe-size-chip">
                  {sz.replace('-', ' · ')}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Most Admired · Best Sellers */}
      <section className="radhe-section" aria-label="Best sellers">
        <div className="radhe-container">
          <div className="radhe-section-head">
            <div>
              <p className="radhe-eyebrow">CUSTOMER FAVORITES</p>
              <h2 className="radhe-section-title">Most Admired · Best Sellers</h2>
            </div>
            <Link to="/shop" className="radhe-view-all">
              Shop all &rarr;
            </Link>
          </div>

          <div className="radhe-product-grid">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} onQuickView={setQvProduct} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Brand Story & Kurnool Showroom */}
      <section className="radhe-section radhe-section--soft" aria-label="Brand story and showroom">
        <div className="radhe-container">
          <div className="radhe-story__grid">
            <div className="radhe-story__frame">
              <img src="/images/radhe/col-long-frocks.jpg" alt="The House of Radhe flagship showroom" loading="lazy" />
            </div>

            <div>
              <p className="radhe-eyebrow">A BRAND BUILT BEYOND THE SCREEN</p>
              <h2 className="radhe-section-title">Experience The House of Radhe in Kurnool</h2>
              <p style={{ lineHeight: 1.8, margin: '14px 0' }}>
                Born in Kurnool and loved across India, The House of Radhe brings thoughtfully curated Pure Cotton, Mul Chanderi, and handcrafted ethnic ensembles to modern feminine living. Every garment undergoes strict quality checks and ships within 24 hours.
              </p>

              <div className="radhe-story__showroom">
                <p style={{ margin: '0 0 4px', fontSize: '11px', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--radhe-gold-ink)' }}>
                  Visit Our Flagship Boutique
                </p>
                <p style={{ margin: '0 0 4px', fontSize: '14px' }}>{siteConfig.store.address}</p>
                <p style={{ margin: 0, fontSize: '13px', color: 'var(--radhe-ink-muted)' }}>{siteConfig.store.hours}</p>
              </div>

              <div className="radhe-story__ctas">
                <a
                  href={siteConfig.store.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="radhe-btn radhe-btn--brown"
                >
                  <span>Find Us on Maps</span>
                  <ArrowRightIcon />
                </a>
                <Link to="/about" className="radhe-btn radhe-btn--outline">
                  <span>Our Story</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Customer Testimonials */}
      <section className="radhe-section" aria-label="Customer testimonials">
        <div className="radhe-container">
          <div className="radhe-section-head radhe-section-head--center">
            <p className="radhe-eyebrow">LOVED ACROSS INDIA</p>
            <h2 className="radhe-section-title">Words from Our Patrons</h2>
          </div>

          <div className="radhe-testimonials__grid">
            {siteConfig.testimonials.map((t) => (
              <blockquote key={t.id} className="radhe-quote-card">
                <div className="radhe-quote-card__stars" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <StarIcon key={idx} />
                  ))}
                </div>
                <p className="radhe-quote-card__text">“{t.quote}”</p>
                <footer className="radhe-quote-card__meta">
                  <strong style={{ color: 'var(--radhe-ink)' }}>{t.author}</strong>
                  <span>{t.location} · {t.productLabel}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Social Gallery */}
      <section className="radhe-section radhe-section--white" aria-label="Instagram gallery">
        <div className="radhe-container">
          <div className="radhe-section-head">
            <div>
              <p className="radhe-eyebrow">@THEHOUSEOFRADHE</p>
              <h2 className="radhe-section-title">Worn with Grace</h2>
            </div>
            <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="radhe-view-all">
              Follow Instagram &rarr;
            </a>
          </div>

          <div className="radhe-social__grid">
            {products.slice(0, 6).map((p) => (
              <Link key={p.id} to={`/product/${p.slug}`} className="radhe-social__tile">
                <img src={p.images[0]} alt={p.name} loading="lazy" />
                <span className="radhe-social__hover">
                  <InstagramIcon />
                  <span>Shop Look</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Newsletter */}
      <section className="radhe-section radhe-section--soft" aria-label="Newsletter subscription">
        <div className="radhe-container radhe-newsletter__inner">
          <div>
            <p className="radhe-eyebrow">STAY IN TOUCH</p>
            <h2 className="radhe-section-title">Join the Radhe Circle</h2>
            <p className="radhe-section-sub">Be the first to know about new Chanderi &amp; Pure Cotton drops.</p>
          </div>

          <form onSubmit={handleNewsletter}>
            {newsletterSaved && (
              <p style={{ margin: '0 0 10px', fontSize: '13px', color: 'var(--radhe-brown)', fontWeight: 600 }} role="status">
                Thank you for subscribing to The House of Radhe!
              </p>
            )}
            <div className="radhe-newsletter__field-row">
              <label htmlFor="radhe-news-email" className="visually-hidden">Email address</label>
              <input
                id="radhe-news-email"
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Your email address"
                required
              />
              <button type="submit" className="radhe-newsletter__submit" aria-label="Subscribe">
                <ArrowRightIcon />
              </button>
            </div>
          </form>
        </div>
      </section>

      <QuickViewModal product={qvProduct} onClose={() => setQvProduct(null)} />
    </>
  );
}
