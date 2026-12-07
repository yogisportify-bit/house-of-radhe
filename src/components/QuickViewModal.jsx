import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { siteConfig } from '../data/siteConfig';
import { formatINR, getDiscountPercent } from '../utils/formatters';
import { ArrowRightIcon, CloseIcon } from './Icons';

export default function QuickViewModal({ product, onClose }) {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState('');
  const [qty, setQty] = useState(1);
  const [sizeError, setSizeError] = useState('');

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes?.length === 1 ? product.sizes[0] : '');
      setQty(1);
      setSizeError('');
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  const handleAdd = () => {
    if (product.sizes?.length > 0 && !selectedSize) {
      setSizeError('Please select a size first.');
      return;
    }
    addToCart(product, selectedSize, qty);
    onClose();
  };

  return (
    <AnimatePresence>
      {product && (
        <div className="radhe-modal" role="dialog" aria-modal="true" aria-label={product.name}>
          <motion.div
            className="radhe-modal__backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />
          <motion.div
            className="radhe-modal__dialog"
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.24 }}
          >
            <button type="button" className="radhe-modal__close" onClick={onClose} aria-label="Close quick view">
              <CloseIcon />
            </button>

            <div className="radhe-qv__grid">
              <div className="radhe-qv__media">
                <img src={product.images[0]} alt={product.name} />
              </div>
              <div>
                <p className="radhe-eyebrow">THE HOUSE OF RADHE · {product.fabric}</p>
                <h2 className="radhe-qv__title">{product.name}</h2>
                <div className="radhe-qv__price-wrap">
                  <span className="radhe-qv__price">{formatINR(product.price)}</span>
                  {getDiscountPercent(product.price, product.originalPrice) > 0 && (
                    <>
                      <s>{formatINR(product.originalPrice)}</s>
                      <span className="radhe-qv__badge">
                        {getDiscountPercent(product.price, product.originalPrice)}% OFF
                      </span>
                    </>
                  )}
                </div>
                <p className="radhe-qv__dispatch">{siteConfig.dispatchNote}</p>
                <p style={{ fontSize: '14px', marginBottom: '16px' }}>{product.description}</p>

                {product.sizes?.length > 0 && (
                  <div style={{ marginBottom: '16px' }}>
                    <p className="radhe-pdp__legend">Select Size</p>
                    <div className="radhe-pdp__pills">
                      {product.sizes.map((size) => (
                        <button
                          key={size}
                          type="button"
                          className={`radhe-pdp__pill ${selectedSize === size ? 'is-selected' : ''}`}
                          onClick={() => {
                            setSelectedSize(size);
                            setSizeError('');
                          }}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                    {sizeError && (
                      <p style={{ color: 'var(--radhe-sale)', fontSize: '12px', margin: '8px 0 0', fontWeight: 600 }}>
                        {sizeError}
                      </p>
                    )}
                  </div>
                )}

                <div style={{ marginBottom: '16px' }}>
                  <p className="radhe-pdp__legend">Quantity</p>
                  <div className="radhe-qty">
                    <button type="button" className="radhe-qty__btn" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
                    <span className="radhe-qty__val">{qty}</span>
                    <button type="button" className="radhe-qty__btn" onClick={() => setQty((q) => q + 1)}>+</button>
                  </div>
                </div>

                <div className="radhe-qv__actions">
                  <button
                    type="button"
                    className="radhe-btn radhe-btn--brown radhe-btn--full"
                    disabled={!product.inStock}
                    onClick={handleAdd}
                  >
                    <span>{product.inStock ? 'Add to Cart' : 'Sold Out'}</span>
                    <ArrowRightIcon />
                  </button>
                  <Link to={`/product/${product.slug}`} onClick={onClose} className="radhe-qv__full-link">
                    View Full Product Details &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
