import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { siteConfig } from '../data/siteConfig';
import { formatINR, getDiscountPercent } from '../utils/formatters';
import { ArrowRightIcon, CloseIcon } from './Icons';

export default function QuickViewModal({ product, onClose }) {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState('');

  useEffect(() => {
    if (product?.sizes?.length) {
      setSelectedSize(product.sizes[0]);
    }
  }, [product]);

  if (!product) return null;

  const discount = getDiscountPercent(product.price, product.originalPrice);

  return (
    <div className="radhe-modal" role="dialog" aria-modal="true" aria-label={product.name}>
      <div className="radhe-modal__backdrop" onClick={onClose} />
      <div className="radhe-modal__dialog">
        <button type="button" className="radhe-modal__close" onClick={onClose} aria-label="Close quick view">
          <CloseIcon />
        </button>

        <div className="radhe-qv__grid">
          <div className="radhe-qv__media">
            <img src={product.images[0]} alt={product.name} />
          </div>
          <div>
            <p className="radhe-eyebrow radhe-eyebrow--ivory">THE HOUSE OF RADHE</p>
            <h2 className="radhe-qv__title">{product.name}</h2>
            <div className="radhe-qv__price-wrap">
              <span className="radhe-qv__price">{formatINR(product.price)}</span>
              {discount > 0 && (
                <>
                  <s>{formatINR(product.originalPrice)}</s>
                  <span className="radhe-qv__badge">{discount}% OFF</span>
                </>
              )}
            </div>
            <p className="radhe-qv__dispatch">{siteConfig.dispatchNote}</p>
            <p style={{ fontSize: '14px', marginBottom: '16px' }}>{product.description}</p>

            {product.sizes?.length > 0 && (
              <div>
                <p className="radhe-pdp__legend">Select Size</p>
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

            <div className="radhe-qv__actions">
              <button
                type="button"
                className="radhe-btn radhe-btn--forest radhe-btn--full"
                onClick={() => {
                  addToCart(product, selectedSize, 1);
                  onClose();
                }}
              >
                <span>Add to Cart</span>
                <ArrowRightIcon />
              </button>
              <Link to={`/product/${product.slug}`} onClick={onClose} className="radhe-qv__full-link">
                View Full Product Details &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
