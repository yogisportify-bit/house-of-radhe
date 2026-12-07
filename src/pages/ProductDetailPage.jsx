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
    </section>
  );
}
