import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { siteConfig } from '../data/siteConfig';
import { formatINR, getDiscountPercent } from '../utils/formatters';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import {
  ArrowRightIcon,
  HeartIcon,
  InstagramIcon,
  LotusIcon,
  ShieldIcon,
  StarIcon,
  TruckIcon
} from '../components/Icons';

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
  const newArrivals = products.filter((p) => p.isNew).slice(0, 3);
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSaved(true);
    setNewsletterEmail('');
  };

  return (
    <>
      {/* 3. Large Editorial Hero Banner */}
      <section className="radhe-hero" aria-label="Featured fashion campaign">
        <div className="radhe-hero__media">
          <img
            src={siteConfig.hero.image}
            alt={siteConfig.hero.heading}
            className="radhe-hero__img"
          />
          <div className="radhe-hero__veil" aria-hidden="true" />
        </div>

        <div className="radhe-hero__content">
          <div className="radhe-hero__eyebrow-wrap">
            <span className="radhe-hero__eyebrow">{siteConfig.hero.eyebrow}</span>
            <span className="radhe-hero__eb-line" aria-hidden="true" />
          </div>
          <h1 className="radhe-hero__title">{siteConfig.hero.heading}</h1>
          <p className="radhe-hero__subtitle">{siteConfig.hero.subheading}</p>
          <div className="radhe-hero__ctas">
            <Link to={siteConfig.hero.primaryCta.to} className="radhe-btn radhe-btn--gold-sweep">
              <span>{siteConfig.hero.primaryCta.label}</span>
              <ArrowRightIcon />
            </Link>
            <Link to={siteConfig.hero.secondaryCta.to} className="radhe-btn radhe-btn--ghost-cream">
              <span>{siteConfig.hero.secondaryCta.label}</span>
              <ArrowRightIcon />
            </Link>
          </div>
        </div>

        <div className="radhe-hero__rail" aria-hidden="true">
          <span>TRADITION</span>
          <span>WOVEN FOR</span>
          <span>MODERN LIVING</span>
          <span className="radhe-hero__rail-line" />
        </div>
      </section>

      {/* 4. Brand Introduction Section */}
      <section className="radhe-brand-intro" aria-label="The House of Radhe Promise">
        <div className="radhe-container">
          <div className="radhe-orna" aria-hidden="true">
            <span className="radhe-orna__line" />
            <span className="radhe-orna__diamond" />
            <span className="radhe-orna__line" />
          </div>
          <div className="radhe-intro__head">
            <p className="radhe-eyebrow">THE HOUSE OF RADHE PROMISE</p>
            <h2 className="radhe-section-title">CRAFTED FOR MODERN FEMININE LIVING</h2>
            <p className="radhe-section-sub">
              From breathable Pure Mul Cotton and lustrous Mul Chanderi to hand-finished mirror work and timeless Co-Ord silhouettes, every piece is curated for effortless grace.
            </p>
          </div>

          <div className="radhe-pillars">
            <div className="radhe-pillar">
              <div className="radhe-pillar__icon"><LotusIcon /></div>
              <h3 className="radhe-pillar__title">Authentic Craftsmanship</h3>
              <p className="radhe-pillar__text">Handwork, mirror work &amp; Warli artistry</p>
            </div>
            <div className="radhe-pillar">
              <div className="radhe-pillar__icon"><ShieldIcon /></div>
              <h3 className="radhe-pillar__title">Strict Quality Checks</h3>
              <p className="radhe-pillar__text">Every garment inspected before dispatch</p>
            </div>
            <div className="radhe-pillar">
              <div className="radhe-pillar__icon"><TruckIcon /></div>
              <h3 className="radhe-pillar__title">24-Hour Dispatch</h3>
              <p className="radhe-pillar__text">Fast pan-India shipping in 3–7 days</p>
            </div>
            <div className="radhe-pillar">
              <div className="radhe-pillar__icon"><HeartIcon /></div>
              <h3 className="radhe-pillar__title">Rooted in Kurnool</h3>
              <p className="radhe-pillar__text">A trusted boutique beyond the screen</p>
            </div>
          </div>

          <div className="radhe-orna" aria-hidden="true">
            <span className="radhe-orna__line" />
            <span className="radhe-orna__diamond" />
            <span className="radhe-orna__line" />
          </div>
        </div>
      </section>

      {/* 5. Shop by Category */}
      <section className="radhe-categories" id="explore" aria-label="Shop by category">
        <div className="radhe-container">
          <div className="radhe-section-head">
            <p className="radhe-eyebrow">CURATED SILHOUETTES</p>
            <h2 className="radhe-section-title">SHOP BY CATEGORY</h2>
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
            <span className="radhe-size-strip__label">Shop by Size:</span>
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

      {/* 6. New Arrivals (Arched Panels) */}
      <section className="radhe-new-arrivals" aria-label="New arrivals">
        <div className="radhe-container">
          <div className="radhe-section-head">
            <div className="radhe-orna" aria-hidden="true">
              <span className="radhe-orna__line" />
              <span className="radhe-orna__diamond" />
              <span className="radhe-orna__line" />
            </div>
            <p className="radhe-eyebrow">NEW ARRIVALS</p>
            <h2 className="radhe-section-title">FRESH SILHOUETTES FOR YOU</h2>
            <p className="radhe-section-sub">Fresh silhouettes. Timeless craftsmanship. Ready for dispatch.</p>
          </div>

          <div className="radhe-arch-grid">
            {newArrivals.map((product) => {
              const disc = getDiscountPercent(product.price, product.originalPrice);
              return (
                <article key={product.id} className="radhe-arch-card">
                  <Link to={`/product/${product.slug}`} className="radhe-arch-card__frame">
                    <img src={product.images[0]} alt={product.name} loading="lazy" />
                    <div className="radhe-arch-card__scrim" aria-hidden="true" />
                    {disc > 0 && <span className="radhe-arch-card__badge">{disc}% OFF</span>}
                    <div className="radhe-arch-card__overlay">
                      <span className="radhe-arch-card__kicker">New Arrival</span>
                      <h3 className="radhe-arch-card__title">{product.name}</h3>
                      <p className="radhe-arch-card__price">
                        <span>{formatINR(product.price)}</span>
                        {disc > 0 && <s>{formatINR(product.originalPrice)}</s>}
                      </p>
                      <span className="radhe-arch-card__cta">
                        <span>Explore Piece</span>
                        <ArrowRightIcon />
                      </span>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>

          <div className="radhe-section-foot">
            <Link to="/shop?sort=newest" className="radhe-btn radhe-btn--ghost-cream">
              <span>Explore All New Arrivals</span>
              <ArrowRightIcon />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Featured Collections Bento */}
      <section className="radhe-featured" aria-label="Featured collections">
        <div className="radhe-container">
          <div className="radhe-section-head">
            <p className="radhe-eyebrow">SIGNATURE FABRICS</p>
            <h2 className="radhe-section-title">FEATURED COLLECTIONS</h2>
            <p className="radhe-section-sub">Heirloom weaves, breathable cottons &amp; hand-finished artistry.</p>
          </div>

          <div className="radhe-bento">
            <Link to="/collections/mul-chanderi" className="radhe-bento__card radhe-bento__card--1">
              <div className="radhe-bento__media">
                <img src="/images/mul-chanderi-3pc.jpg" alt="Mul Chanderi Edit" loading="lazy" />
                <div className="radhe-bento__scrim" aria-hidden="true" />
              </div>
              <div className="radhe-bento__content">
                <span className="radhe-bento__index">01</span>
                <h3 className="radhe-bento__title">Mul Chanderi Edit</h3>
                <p className="radhe-bento__sub">Lustrous weaves with soft cotton lining.</p>
                <span className="radhe-bento__cta">
                  <span>Shop Now</span>
                  <span className="radhe-bento__circle"><ArrowRightIcon /></span>
                </span>
              </div>
            </Link>

            <Link to="/collections/pure-cotton" className="radhe-bento__card radhe-bento__card--2 is-light-wash">
              <div className="radhe-bento__media">
                <img src="/images/pure-cotton-mirror.jpg" alt="Pure Mul Cotton" loading="lazy" />
                <div className="radhe-bento__scrim" aria-hidden="true" />
              </div>
              <div className="radhe-bento__content">
                <span className="radhe-bento__index">02</span>
                <h3 className="radhe-bento__title">Pure Mul Cotton</h3>
                <p className="radhe-bento__sub">Breathable prints &amp; mirror work.</p>
                <span className="radhe-bento__cta">
                  <span>Shop Now</span>
                  <span className="radhe-bento__circle"><ArrowRightIcon /></span>
                </span>
              </div>
            </Link>

            <Link to="/collections/co-ord-sets" className="radhe-bento__card radhe-bento__card--3 is-light-wash">
              <div className="radhe-bento__media">
                <img src="/images/coord-cotton-set.jpg" alt="Artisanal Co-Ords" loading="lazy" />
                <div className="radhe-bento__scrim" aria-hidden="true" />
              </div>
              <div className="radhe-bento__content">
                <span className="radhe-bento__index">03</span>
                <h3 className="radhe-bento__title">Artisanal Co-Ords</h3>
                <p className="radhe-bento__sub">Modern comfort in every stitch.</p>
                <span className="radhe-bento__cta">
                  <span>Shop Now</span>
                  <span className="radhe-bento__circle"><ArrowRightIcon /></span>
                </span>
              </div>
            </Link>

            <Link to="/collections/long-frocks" className="radhe-bento__card radhe-bento__card--4">
              <div className="radhe-bento__media">
                <img src="/images/festive-gown.jpg" alt="Festive Gowns & Chinon" loading="lazy" />
                <div className="radhe-bento__scrim" aria-hidden="true" />
              </div>
              <div className="radhe-bento__content">
                <span className="radhe-bento__index">04</span>
                <h3 className="radhe-bento__title">Festive Gowns &amp; Chinon</h3>
                <p className="radhe-bento__sub">Graceful drapes for celebrations.</p>
                <span className="radhe-bento__cta">
                  <span>Shop Now</span>
                  <span className="radhe-bento__circle"><ArrowRightIcon /></span>
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Premium Product Showcase */}
      <section className="radhe-ivory-section" aria-label="Premium product showcase">
        <div className="radhe-container">
          <div className="radhe-section-head radhe-section-head--ivory">
            <p className="radhe-eyebrow">CURATED BOUTIQUE</p>
            <h2 className="radhe-section-title">THE SIGNATURE EDIT</h2>
            <p className="radhe-section-sub">Handpicked kurta sets, Chanderi ensembles &amp; everyday cottons.</p>
          </div>

          <div className="radhe-product-grid">
            {products.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} onQuickView={setQvProduct} />
            ))}
          </div>

          <div className="radhe-section-foot">
            <Link to="/shop" className="radhe-btn radhe-btn--forest">
              <span>View All Clothing</span>
              <ArrowRightIcon />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Best Sellers */}
      <section className="radhe-ivory-section radhe-bestsellers" aria-label="Best sellers">
        <div className="radhe-container">
          <div className="radhe-section-head radhe-section-head--ivory">
            <div className="radhe-orna radhe-orna--ivory" aria-hidden="true">
              <span className="radhe-orna__line" />
              <span className="radhe-orna__diamond" />
              <span className="radhe-orna__line" />
            </div>
            <p className="radhe-eyebrow">THE HOUSE OF RADHE</p>
            <h2 className="radhe-section-title">MOST ADMIRED · BEST SELLERS</h2>
            <p className="radhe-section-sub">The pieces our customers reach for most.</p>
          </div>

          <div className="radhe-product-grid">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} onQuickView={setQvProduct} />
            ))}
          </div>
        </div>
      </section>

      {/* 10. Brand Story & Craftsmanship */}
      <section className="radhe-story" aria-label="Brand story and craftsmanship">
        <div className="radhe-container">
          <div className="radhe-story__grid">
            <div className="radhe-story__frame">
              <img src="/images/festive-gown.jpg" alt="The House of Radhe craftsmanship" loading="lazy" />
            </div>

            <div>
              <p className="radhe-eyebrow">A BRAND BUILT BEYOND THE SCREEN</p>
              <h2 className="radhe-story__title">
                Craftsmanship that feels <em>timeless.</em>
              </h2>
              <span className="radhe-story__rule" aria-hidden="true" />
              <p className="radhe-story__body">
                Born in Kurnool and loved across India, The House of Radhe brings thoughtfully curated Pure Cotton, Mul Chanderi, and handcrafted ethnic ensembles to modern feminine living. Every garment undergoes strict quality checks and ships within 24 hours.
              </p>
              <p className="radhe-story__quote">Rooted in tradition. Woven for everyday grace.</p>

              <div className="radhe-story__showroom">
                <p className="radhe-story__showroom-label">Visit Our Kurnool Flagship</p>
                <p className="radhe-story__showroom-addr">{siteConfig.store.address}</p>
                <p className="radhe-story__showroom-hours">{siteConfig.store.hours}</p>
              </div>

              <div className="radhe-story__ctas">
                <a
                  href={siteConfig.store.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="radhe-btn radhe-btn--gold-sweep"
                >
                  <span>Find Us on Maps</span>
                  <ArrowRightIcon />
                </a>
                <Link to="/about" className="radhe-btn radhe-btn--ghost-cream">
                  <span>Discover Our Story</span>
                  <ArrowRightIcon />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Customer Testimonials */}
      <section className="radhe-ivory-section" aria-label="Customer testimonials">
        <div className="radhe-container">
          <div className="radhe-section-head radhe-section-head--ivory">
            <p className="radhe-eyebrow">LOVED ACROSS INDIA</p>
            <h2 className="radhe-section-title">WORDS FROM OUR PATRONS</h2>
            <p className="radhe-section-sub">Real experiences from women who wear The House of Radhe.</p>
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
                  <strong className="radhe-quote-card__author">{t.author}</strong>
                  <span>{t.location}</span>
                  <span className="radhe-quote-card__item">{t.productLabel}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Instagram / Social Media Gallery */}
      <section className="radhe-social" aria-label="Instagram gallery">
        <div className="radhe-container">
          <div className="radhe-section-head">
            <p className="radhe-eyebrow">@THEHOUSEOFRADHE</p>
            <h2 className="radhe-section-title">WORN WITH GRACE</h2>
            <p className="radhe-section-sub">Daily showroom reveals, styling inspirations &amp; fresh arrivals.</p>
          </div>

          <div className="radhe-social__grid">
            {products.slice(0, 6).map((p) => (
              <Link key={p.id} to={`/product/${p.slug}`} className="radhe-social__tile">
                <img src={p.images[0]} alt={p.name} loading="lazy" />
                <span className="radhe-social__hover">
                  <InstagramIcon />
                  <span>Shop This Look</span>
                </span>
              </Link>
            ))}
          </div>

          <div className="radhe-section-foot">
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="radhe-btn radhe-btn--ghost-cream"
            >
              <InstagramIcon />
              <span>Follow @thehouseofradhe</span>
            </a>
          </div>
        </div>
      </section>

      {/* 13. Newsletter Subscription */}
      <section className="radhe-newsletter" aria-label="Newsletter subscription">
        <div className="radhe-container radhe-newsletter__inner">
          <div>
            <p className="radhe-eyebrow">STAY IN TOUCH</p>
            <h2 className="radhe-section-title">JOIN THE RADHE CIRCLE</h2>
            <p className="radhe-section-sub">
              Be the first to know about new Chanderi &amp; Pure Cotton drops and seasonal edits.
            </p>
          </div>

          <form onSubmit={handleNewsletter}>
            {newsletterSaved && (
              <p className="radhe-newsletter__status" role="status">
                Thank you for joining The House of Radhe. You will be the first to know about new arrivals.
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
            <p className="radhe-newsletter__note">We respect your inbox — curated updates only.</p>
          </form>
        </div>
      </section>

      <QuickViewModal product={qvProduct} onClose={() => setQvProduct(null)} />
    </>
  );
}
