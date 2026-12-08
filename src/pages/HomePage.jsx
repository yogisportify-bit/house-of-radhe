import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { api } from '../services/api';
import { siteConfig } from '../data/siteConfig';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import { FadeInSection, MaskReveal, ParallaxFrame, SlideInSection, WordReveal } from '../components/MotionPrimitives';
import FloatingPetals from '../components/FloatingPetals';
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

const HERO_SLIDES = [
  {
    id: 'slide-1',
    eyebrow: 'THE HOUSE OF RADHE · KURNOOL',
    title: 'Kurta sets, made to be worn',
    subtitle: 'Thoughtfully curated Pure Mul Cotton, Mul Chanderi & Co-Ord silhouettes for modern feminine living.',
    image: '/images/radhe/hero-magenta-editorial.jpg',
    primaryLabel: 'Shop new today',
    primaryTo: '/shop?sort=newest',
    secondaryLabel: '3-Piece Sets',
    secondaryTo: '/collections/3-pcs-sets'
  },
  {
    id: 'slide-2',
    eyebrow: 'EVERYDAY COTTON & GAJI SATIN',
    title: 'Effortless 2-Piece Elegance',
    subtitle: 'Breathable cotton flex, printed sets & festive Gaji Satin dispatched within 24 hours.',
    image: '/images/radhe/col-2-pcs-sets.jpg',
    primaryLabel: 'Explore 2 Pcs Sets',
    primaryTo: '/collections/2-pcs-sets',
    secondaryLabel: 'Shop Co-Ord Sets',
    secondaryTo: '/collections/co-ord-sets'
  },
  {
    id: 'slide-3',
    eyebrow: 'FESTIVE & OCCASION EDIT',
    title: 'Graceful Flowing Silhouettes',
    subtitle: 'Hand-checked ethnic gowns and boutique ensembles crafted for timeless celebrations.',
    image: '/images/radhe/col-long-frocks.jpg',
    primaryLabel: 'Explore Gowns',
    primaryTo: '/collections/long-frocks',
    secondaryLabel: 'View All Collections',
    secondaryTo: '/collections'
  }
];

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [collections, setCollections] = useState([]);
  const [qvProduct, setQvProduct] = useState(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSaved, setNewsletterSaved] = useState(false);

  const [slideIdx, setSlideIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);

  useEffect(() => {
    api.getProducts().then(setProducts);
    api.getCollections().then(setCollections);
  }, []);

  useEffect(() => {
    if (heroPaused) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroPaused]);

  const currentSlide = HERO_SLIDES[slideIdx];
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
      {/* 1. Round Story Bubbles Row */}
      <section className="radhe-story-bubbles" aria-label="Quick category navigation">
        <div className="radhe-container">
          <motion.div
            className="radhe-bubbles-row"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            {STORY_BUBBLES.map((b, idx) => (
              <motion.div
                key={b.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
              >
                <Link to={b.to} className="radhe-bubble">
                  <span className="radhe-bubble__ring">
                    <img src={b.image} alt={b.label} />
                  </span>
                  <span className="radhe-bubble__label">{b.label}</span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 2. Automatic Editorial Hero Slider + 3 True Lines of Proof */}
      <section className="radhe-hero-band" aria-label="Featured collection slider">
        <div className="radhe-container">
          <div
            className="radhe-hero-card"
            onMouseEnter={() => setHeroPaused(true)}
            onMouseLeave={() => setHeroPaused(false)}
          >
            <FloatingPetals />
            <button
              type="button"
              className="radhe-hero-nav radhe-hero-nav--prev"
              onClick={() => setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
              aria-label="Previous slide"
            >
              &larr;
            </button>

            <div className="radhe-hero-card__media">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentSlide.id}
                  src={currentSlide.image}
                  alt={currentSlide.title}
                  initial={{ opacity: 0, scale: 1.09, clipPath: 'inset(0 12% 0 0)' }}
                  animate={{ opacity: 1, scale: 1, clipPath: 'inset(0 0% 0 0)' }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                />
              </AnimatePresence>
            </div>

            <div className="radhe-hero-card__body">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.45 }}
                >
                  <p className="radhe-eyebrow">{currentSlide.eyebrow}</p>
                  <h1 className="radhe-hero-card__title">
                    <WordReveal text={currentSlide.title} />
                  </h1>
                  <p className="radhe-hero-card__sub">{currentSlide.subtitle}</p>
                  <div className="radhe-hero-card__ctas">
                    <Link to={currentSlide.primaryTo} className="radhe-btn radhe-btn--brown radhe-btn--float radhe-btn--glow">
                      <span>{currentSlide.primaryLabel}</span>
                      <ArrowRightIcon />
                    </Link>
                    <Link to={currentSlide.secondaryTo} className="radhe-btn radhe-btn--outline">
                      <span>{currentSlide.secondaryLabel}</span>
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              type="button"
              className="radhe-hero-nav radhe-hero-nav--next"
              onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
              aria-label="Next slide"
            >
              &rarr;
            </button>
          </div>

          <div className="radhe-hero-dots" role="tablist" aria-label="Hero slide indicators">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                className={`radhe-hero-dot ${slideIdx === idx ? 'is-active' : ''}`}
                onClick={() => setSlideIdx(idx)}
                aria-label={`Show slide ${idx + 1}`}
                aria-selected={slideIdx === idx}
              />
            ))}
          </div>

          <FadeInSection delay={0.1}>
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
          </FadeInSection>
        </div>
      </section>

      {/* 3. New Today Grid */}
      <section className="radhe-section" aria-label="New today">
        <div className="radhe-container">
          <FadeInSection>
            <div className="radhe-section-head">
              <div>
                <p className="radhe-eyebrow">FRESH COLLECTIONS DAILY</p>
                <h2 className="radhe-section-title">New today</h2>
              </div>
              <Link to="/shop?sort=newest" className="radhe-view-all">
                View all &rarr;
              </Link>
            </div>
          </FadeInSection>

          <div className="radhe-product-grid">
            {newArrivals.map((product, idx) => (
              <ProductCard key={product.id} product={product} onQuickView={setQvProduct} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Shop by Category + Size Chips */}
      <section className="radhe-section radhe-section--soft" id="explore" aria-label="Shop by category">
        <div className="radhe-container">
          <SlideInSection direction="left">
            <div className="radhe-section-head radhe-section-head--center">
              <p className="radhe-eyebrow">CURATED SILHOUETTES</p>
              <h2 className="radhe-section-title">Shop by Category</h2>
              <p className="radhe-section-sub">Timeless Indian silhouettes designed for every fit.</p>
            </div>
          </SlideInSection>

          <div className="radhe-cat-grid">
            {primaryCategories.map((col, idx) => (
              <motion.div
                key={col.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
              >
                <Link to={`/collections/${col.slug}`} className="radhe-cat-card">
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
              </motion.div>
            ))}
          </div>

          <FadeInSection delay={0.1}>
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
          </FadeInSection>
        </div>
      </section>

      {/* 5. Most Admired · Best Sellers */}
      <section className="radhe-section" aria-label="Best sellers">
        <div className="radhe-container">
          <FadeInSection>
            <div className="radhe-section-head">
              <div>
                <p className="radhe-eyebrow">CUSTOMER FAVORITES</p>
                <h2 className="radhe-section-title">Most Admired · Best Sellers</h2>
              </div>
              <Link to="/shop" className="radhe-view-all">
                Shop all &rarr;
              </Link>
            </div>
          </FadeInSection>

          <div className="radhe-product-grid">
            {bestSellers.map((product, idx) => (
              <ProductCard key={product.id} product={product} onQuickView={setQvProduct} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Brand Story & Kurnool Showroom (with subtle Parallax) */}
      <section className="radhe-section radhe-section--soft" aria-label="Brand story and showroom">
        <div className="radhe-container">
          <div className="radhe-story__grid">
            <ParallaxFrame className="radhe-story__frame">
              <img src="/images/radhe/col-long-frocks.jpg" alt="The House of Radhe flagship showroom" loading="lazy" />
            </ParallaxFrame>

            <SlideInSection direction="right" delay={0.1}>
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
                  className="radhe-btn radhe-btn--brown radhe-btn--glow"
                >
                  <span>Find Us on Maps</span>
                  <ArrowRightIcon />
                </a>
                <Link to="/about" className="radhe-btn radhe-btn--outline">
                  <span>Our Story</span>
                </Link>
              </div>
            </SlideInSection>
          </div>
        </div>
      </section>

      {/* 7. Customer Testimonials */}
      <section className="radhe-section" aria-label="Customer testimonials">
        <div className="radhe-container">
          <FadeInSection>
            <div className="radhe-section-head radhe-section-head--center">
              <p className="radhe-eyebrow">LOVED ACROSS INDIA</p>
              <h2 className="radhe-section-title">Words from Our Patrons</h2>
            </div>
          </FadeInSection>

          <div className="radhe-testimonials__grid">
            {siteConfig.testimonials.map((t, idx) => (
              <motion.blockquote
                key={t.id}
                className="radhe-quote-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <div className="radhe-quote-card__stars" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <StarIcon key={i} />
                  ))}
                </div>
                <p className="radhe-quote-card__text">“{t.quote}”</p>
                <footer className="radhe-quote-card__meta">
                  <strong style={{ color: 'var(--radhe-ink)' }}>{t.author}</strong>
                  <span>{t.location} · {t.productLabel}</span>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Social Gallery */}
      <section className="radhe-section radhe-section--white" aria-label="Instagram gallery">
        <div className="radhe-container">
          <FadeInSection>
            <div className="radhe-section-head">
              <div>
                <p className="radhe-eyebrow">@THEHOUSEOFRADHE</p>
                <h2 className="radhe-section-title">Worn with Grace</h2>
              </div>
              <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="radhe-view-all">
                Follow Instagram &rarr;
              </a>
            </div>
          </FadeInSection>

          <div className="radhe-social__grid">
            {products.slice(0, 6).map((p, idx) => (
              <MaskReveal key={p.id} delay={idx * 0.06}>
                <Link to={`/product/${p.slug}`} className="radhe-social__tile" style={{ display: 'block' }}>
                  <img src={p.images[0]} alt={p.name} loading="lazy" />
                  <span className="radhe-social__hover">
                    <InstagramIcon />
                    <span>Shop Look</span>
                  </span>
                </Link>
              </MaskReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Newsletter */}
      <section className="radhe-section radhe-section--soft" aria-label="Newsletter subscription">
        <FadeInSection>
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
        </FadeInSection>
      </section>

      <QuickViewModal product={qvProduct} onClose={() => setQvProduct(null)} />
    </>
  );
}
