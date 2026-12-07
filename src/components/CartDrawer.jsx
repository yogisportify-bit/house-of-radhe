import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { siteConfig } from '../data/siteConfig';
import { formatINR } from '../utils/formatters';
import { ArrowRightIcon, CloseIcon, LotusIcon } from './Icons';

export default function CartDrawer() {
  const { items, subtotal, totalSavings, isDrawerOpen, closeDrawer, updateQuantity, removeFromCart } = useCart();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div className="radhe-drawer" role="dialog" aria-modal="true" aria-label="Shopping Bag">
          <motion.div
            className="radhe-drawer__backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeDrawer}
          />
          <motion.aside
            className="radhe-drawer__panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
          >
            <div className="radhe-drawer__head">
              <h2 className="radhe-drawer__title">Your Bag</h2>
              <button type="button" onClick={closeDrawer} aria-label="Close bag">
                <CloseIcon />
              </button>
            </div>

            <div className="radhe-drawer__body">
              {items.length === 0 ? (
                <div className="radhe-drawer__empty">
                  <LotusIcon />
                  <p style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: '18px' }}>
                    Your bag is currently empty.
                  </p>
                  <p style={{ margin: 0, fontSize: '13px', color: 'var(--radhe-ink-muted)' }}>
                    Explore Pure Mul Cotton, Co-Ord Sets &amp; festive ensembles.
                  </p>
                  <Link to="/shop" onClick={closeDrawer} className="radhe-btn radhe-btn--brown">
                    <span>Continue Shopping</span>
                    <ArrowRightIcon />
                  </Link>
                </div>
              ) : (
                <ul className="radhe-cart-items">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.li
                        key={`${item.id}-${item.size}`}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 24 }}
                        transition={{ duration: 0.2 }}
                        className="radhe-cart-item"
                      >
                        <Link to={`/product/${item.slug}`} onClick={closeDrawer} className="radhe-cart-item__img">
                          <img src={item.image} alt={item.name} loading="lazy" />
                        </Link>
                        <div>
                          <Link to={`/product/${item.slug}`} onClick={closeDrawer} className="radhe-cart-item__title">
                            {item.name}
                          </Link>
                          <p className="radhe-cart-item__variant">Size: {item.size}</p>
                          <p className="radhe-cart-item__price">
                            {formatINR(item.price * item.quantity)}
                            {item.originalPrice > item.price && (
                              <s style={{ marginLeft: '8px', color: 'var(--radhe-ink-muted)', fontSize: '11px' }}>
                                {formatINR(item.originalPrice * item.quantity)}
                              </s>
                            )}
                          </p>
                          <div className="radhe-cart-item__controls">
                            <div className="radhe-qty">
                              <button
                                type="button"
                                className="radhe-qty__btn"
                                onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                                aria-label="Decrease quantity"
                              >
                                −
                              </button>
                              <span className="radhe-qty__val">{item.quantity}</span>
                              <button
                                type="button"
                                className="radhe-qty__btn"
                                onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                                aria-label="Increase quantity"
                              >
                                +
                              </button>
                            </div>
                            <button
                              type="button"
                              className="radhe-cart-item__remove"
                              onClick={() => removeFromCart(item.id, item.size)}
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="radhe-drawer__foot">
                <div className="radhe-drawer__subtotal">
                  <span>Subtotal</span>
                  <strong>{formatINR(subtotal)}</strong>
                </div>
                {totalSavings > 0 && (
                  <p className="radhe-drawer__note" style={{ color: 'var(--radhe-brown)', fontWeight: 600 }}>
                    You save {formatINR(totalSavings)} on this bag
                  </p>
                )}
                <p className="radhe-drawer__note">
                  {siteConfig.dispatchNote} · Delivered in 3–7 working days.
                </p>
                <p className="radhe-drawer__note">
                  Size question?{' '}
                  <a
                    href={`https://wa.me/${siteConfig.store.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: 'underline' }}
                  >
                    WhatsApp us before you pay
                  </a>
                </p>
                <div style={{ display: 'grid', gap: '8px', marginTop: '4px' }}>
                  <Link to="/checkout" onClick={closeDrawer} className="radhe-btn radhe-btn--brown radhe-btn--full">
                    <span>Proceed to Checkout</span>
                    <ArrowRightIcon />
                  </Link>
                  <button type="button" onClick={closeDrawer} className="radhe-btn radhe-btn--outline radhe-btn--full">
                    <span>Continue Shopping</span>
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
