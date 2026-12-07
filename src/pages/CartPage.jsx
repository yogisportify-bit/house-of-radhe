import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { siteConfig } from '../data/siteConfig';
import { formatINR } from '../utils/formatters';
import { ArrowRightIcon } from '../components/Icons';

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeFromCart } = useCart();
  const [checkoutInfoOpen, setCheckoutInfoOpen] = useState(false);

  return (
    <section className="radhe-page">
      <div className="radhe-container">
        <p className="radhe-eyebrow radhe-eyebrow--ivory">THE HOUSE OF RADHE</p>
        <h1 className="radhe-section-title radhe-section-title--ivory">Your Shopping Bag</h1>

        {items.length === 0 ? (
          <div className="radhe-empty-state">
            <p>Your shopping bag is currently empty.</p>
            <Link to="/shop" className="radhe-btn radhe-btn--forest">
              <span>Explore Collections</span>
              <ArrowRightIcon />
            </Link>
          </div>
        ) : (
          <>
            <div>
              {items.map((item) => (
                <div key={`${item.id}-${item.size}`} className="radhe-cart-page__row">
                  <Link to={`/product/${item.slug}`}>
                    <img src={item.image} alt={item.name} style={{ aspectRatio: '3/4', objectFit: 'cover', borderRadius: '3px' }} />
                  </Link>
                  <div>
                    <Link to={`/product/${item.slug}`} className="radhe-cart-item__title">{item.name}</Link>
                    <p className="radhe-cart-item__variant">Size: {item.size}</p>
                    <p style={{ margin: 0, fontSize: '13px' }}>{formatINR(item.price)} each</p>
                  </div>
                  <div className="radhe-qty">
                    <button type="button" className="radhe-qty__btn" onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}>−</button>
                    <span className="radhe-qty__val">{item.quantity}</span>
                    <button type="button" className="radhe-qty__btn" onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}>+</button>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <strong style={{ display: 'block' }}>{formatINR(item.price * item.quantity)}</strong>
                    <button type="button" className="radhe-cart-item__remove" onClick={() => removeFromCart(item.id, item.size)}>
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="radhe-cart-page__summary">
              <div className="radhe-drawer__subtotal">
                <span>Subtotal</span>
                <strong>{formatINR(subtotal)}</strong>
              </div>
              <p className="radhe-drawer__note">{siteConfig.dispatchNote}</p>

              <button
                type="button"
                className="radhe-btn radhe-btn--forest radhe-btn--full"
                onClick={() => setCheckoutInfoOpen((prev) => !prev)}
              >
                <span>Proceed to Checkout</span>
                <ArrowRightIcon />
              </button>

              {checkoutInfoOpen && (
                <div className="radhe-demo-notice">
                  <strong>Frontend Preview Mode:</strong> Cart items are persisted in LocalStorage. Payment gateway and order creation will connect to your Java Spring Boot + MySQL backend API in the next phase.
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
