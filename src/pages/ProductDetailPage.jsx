import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../services/api';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { siteConfig } from '../data/siteConfig';
import { formatINR, getDiscountPercent } from '../utils/formatters';
import ProductCard from '../components/ProductCard';
import { ArrowRightIcon, HeartIcon } from '../components/Icons';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [activeImg, setActiveImg] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [qty, setQty] = useState(1);

  useEffect(() => {
    api.getProductBySlug(slug).then((p) => {
      setProduct(p);
      setActiveImg(0);
      setQty(1);
      if (p) {
        setSelectedSize(p.sizes?.[0] || '');
        setSelectedColor(p.colors?.[0] || '');
        api.getRelatedProducts(p, 4).then(setRelated);
      }
    });
  }, [slug]);

  if (!product) {
    return (
      <section className="radhe-page">
        <div className="radhe-container radhe-empty-state">
          <h1 className="radhe-section-title radhe-section-title--ivory">Piece Not Found</h1>
          <Link to="/shop" className="radhe-btn radhe-btn--forest"><span>Back to Shop</span></Link>
        </div>
        <div className="radhe-sticky-buy">
        <div>
          <span style={{ display: 'block', fontSize: '11px', color: 'var(--radhe-gold-ink)' }}>{selectedSize || 'Standard'}</span>
          <strong style={{ fontSize: '15px' }}>{formatINR(product.price)}</strong>
        </div>
        <button
          type="button"
          className="radhe-btn radhe-btn--forest"
          style={{ padding: '10px 20px' }}
          disabled={!product.inStock}
          onClick={() => addToCart(product, selectedSize, qty)}
        >
          <span>{product.inStock ? 'Add to Bag' : 'Sold Out'}</span>
        </button>
      </div>
    </section>
    );
  }

  const discount = getDiscountPercent(product.price, product.originalPrice);
  const saved = isWishlisted(product.id);

  return (
    <section className="radhe-pdp">
      <div className="radhe-container">
        <nav className="radhe-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to={`/collections/${product.category}`}>{product.category.replace(/-/g, ' ')}</Link>
          <span>/</span>
          <span>{product.name}</span>
        </nav>

        <div className="radhe-pdp__grid">
          <div className="radhe-pdp__gallery">
            {product.images.length > 1 && (
              <div className="radhe-pdp__thumbs">
                {product.images.map((img, idx) => (
                  <button
                    key={img + idx}
                    type="button"
                    className={`radhe-pdp__thumb ${activeImg === idx ? 'is-active' : ''}`}
                    onClick={() => setActiveImg(idx)}
                  >
                    <img src={img} alt={`${product.name} view ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}

            <div className="radhe-pdp__stage">
              <img src={product.images[activeImg]} alt={product.name} />
            </div>
          </div>

          <div>
            <p className="radhe-eyebrow radhe-eyebrow--ivory">THE HOUSE OF RADHE · {product.fabric}</p>
            <h1 className="radhe-pdp__title">{product.name}</h1>

            <div className="radhe-pdp__price-row">
              <span className="radhe-pdp__price">{formatINR(product.price)}</span>
              {discount > 0 && (
                <>
                  <s>{formatINR(product.originalPrice)}</s>
                  <span className="radhe-pdp__save">Save {discount}%</span>
                </>
              )}
            </div>

            <p className="radhe-pdp__tax-note">{siteConfig.shippingNote}</p>
            <p className="radhe-pdp__dispatch">{siteConfig.dispatchNote}</p>

            <div className="radhe-pdp__chips">
              <span className="radhe-pdp__chip">{product.fabric}</span>
              <span className="radhe-pdp__chip">Cotton Lining</span>
              <span className="radhe-pdp__chip">Strict Quality Check</span>
              <span className="radhe-pdp__chip">24-Hr Dispatch</span>
            </div>

            {product.colors?.length > 0 && (
              <div className="radhe-pdp__fieldset">
                <span className="radhe-pdp__legend">Colour: {selectedColor}</span>
                <div className="radhe-pdp__pills">
                  {product.colors.map((c) => (
                    <button
                      key={c}
                      type="button"
                      className={`radhe-pdp__pill ${selectedColor === c ? 'is-selected' : ''}`}
                      onClick={() => setSelectedColor(c)}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.sizes?.length > 0 && (
              <div className="radhe-pdp__fieldset">
                <span className="radhe-pdp__legend">Size: {selectedSize}</span>
                <div className="radhe-pdp__pills">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      className={`radhe-pdp__pill ${selectedSize === size ? 'is-selected' : ''}`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="radhe-pdp__qty-row">
              <span className="radhe-pdp__legend">Quantity</span>
              <div className="radhe-qty">
                <button type="button" className="radhe-qty__btn" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
                <span className="radhe-qty__val">{qty}</span>
                <button type="button" className="radhe-qty__btn" onClick={() => setQty((q) => q + 1)}>+</button>
              </div>
            </div>

            <div className="radhe-pdp__buttons">
              <button
                type="button"
                className="radhe-btn radhe-btn--forest radhe-btn--full"
                disabled={!product.inStock}
                onClick={() => addToCart(product, selectedSize, qty)}
              >
                <span>{product.inStock ? 'Add to Bag' : 'Sold Out'}</span>
                <ArrowRightIcon />
              </button>

              <button
                type="button"
                className="radhe-btn radhe-btn--ghost-walnut radhe-btn--full"
                onClick={() => toggleWishlist(product.id)}
              >
                <HeartIcon filled={saved} />
                <span>{saved ? 'Saved in Wishlist' : 'Add to Wishlist'}</span>
              </button>

              <p style={{ margin: 0, textAlign: 'center', fontSize: '12px', color: 'var(--radhe-walnut-muted)' }}>
                Need help choosing your size?{' '}
                <a
                  href={`https://wa.me/${siteConfig.store.whatsappNumber}?text=${encodeURIComponent(`Hi, I need size help for ${product.name} (${selectedSize})`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--radhe-gold-ink)', textDecoration: 'underline', fontWeight: 500 }}
                >
                  WhatsApp us
                </a>
              </p>
            </div>

            <div className="radhe-set-tiles" aria-label="What is in the set">
              <div className="radhe-set-tile">
                <strong>1 · Kurta / Top</strong>
                <span>{product.fabric} with soft breathable cotton lining</span>
              </div>
              <div className="radhe-set-tile">
                <strong>2 · Bottom</strong>
                <span>Matching tailored cotton/chanderi pants</span>
              </div>
              <div className="radhe-set-tile">
                <strong>3 · Styling</strong>
                <span>Matching dupatta / artisanal finish</span>
              </div>
            </div>

            <div className="radhe-trust-card" aria-label="Before you order">
              <div className="radhe-trust-card__item">
                <strong>Which size do I pick?</strong>
                <span>Sizes follow Indian standard bust measurements (S-36 to 3XL-46). Not sure? WhatsApp us before ordering.</span>
              </div>
              <div className="radhe-trust-card__item">
                <strong>When will it reach me?</strong>
                <span>Dispatched within 24 hours from Kurnool; delivered in 3–7 working days across India.</span>
              </div>
              <div className="radhe-trust-card__item">
                <strong>Can I return or exchange it?</strong>
                <span>{siteConfig.returnPolicyNote}</span>
              </div>
              <div className="radhe-trust-card__item">
                <strong>Visit our Kurnool store</strong>
                <span>
                  {siteConfig.store.address} ·{' '}
                  <a href={siteConfig.store.mapsUrl} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline' }}>
                    Find us on maps
                  </a>
                </span>
              </div>
            </div>

            <div className="radhe-pdp__accordions">
              <details className="radhe-accordion" open>
                <summary>Product Details</summary>
                <div className="radhe-accordion__body">{product.description}</div>
              </details>

              <details className="radhe-accordion">
                <summary>Size Guide (Indian Standard Sizing)</summary>
                <div className="radhe-accordion__body">
                  <table className="radhe-size-table">
                    <thead>
                      <tr><th>Size</th><th>Bust (in)</th><th>Waist (in)</th><th>Hip (in)</th></tr>
                    </thead>
                    <tbody>
                      <tr><td>S - 36</td><td>36</td><td>30</td><td>38</td></tr>
                      <tr><td>M - 38</td><td>38</td><td>32</td><td>40</td></tr>
                      <tr><td>L - 40</td><td>40</td><td>34</td><td>42</td></tr>
                      <tr><td>XL - 42</td><td>42</td><td>36</td><td>44</td></tr>
                      <tr><td>2XL - 44</td><td>44</td><td>38</td><td>46</td></tr>
                      <tr><td>3XL - 46</td><td>46</td><td>40</td><td>48</td></tr>
                    </tbody>
                  </table>
                </div>
              </details>

              <details className="radhe-accordion">
                <summary>Shipping &amp; Important Information</summary>
                <div className="radhe-accordion__body">
                  <ul>
                    <li>{siteConfig.dispatchNote}</li>
                    <li>{siteConfig.shippingNote}</li>
                    <li>{siteConfig.returnPolicyNote}</li>
                  </ul>
                </div>
              </details>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="radhe-pdp__related">
            <div className="radhe-section-head radhe-section-head--ivory">
              <p className="radhe-eyebrow">COMPLETE YOUR WARDROBE</p>
              <h2 className="radhe-section-title">YOU MAY ALSO LIKE</h2>
            </div>
            <div className="radhe-product-grid">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </div>
      <div className="radhe-sticky-buy">
        <div>
          <span style={{ display: 'block', fontSize: '11px', color: 'var(--radhe-gold-ink)' }}>{selectedSize || 'Standard'}</span>
          <strong style={{ fontSize: '15px' }}>{formatINR(product.price)}</strong>
        </div>
        <button
          type="button"
          className="radhe-btn radhe-btn--forest"
          style={{ padding: '10px 20px' }}
          disabled={!product.inStock}
          onClick={() => addToCart(product, selectedSize, qty)}
        >
          <span>{product.inStock ? 'Add to Bag' : 'Sold Out'}</span>
        </button>
      </div>
    </section>
  );
}
