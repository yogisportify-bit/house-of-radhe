import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { siteConfig } from '../data/siteConfig';
import { formatINR } from '../utils/formatters';
import { ArrowRightIcon, CloseIcon, LotusIcon } from './Icons';

export default function CartDrawer() {
  const { items, subtotal, isDrawerOpen, closeDrawer, updateQuantity, removeFromCart } = useCart();

  if (!isDrawerOpen) return null;

  return (
    <aside className="radhe-drawer" role="dialog" aria-modal="true" aria-label="Shopping Bag">
      <div className="radhe-drawer__backdrop" onClick={closeDrawer} />
      <div className="radhe-drawer__panel">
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
              <p>Your bag is currently empty.</p>
              <Link to="/shop" onClick={closeDrawer} className="radhe-btn radhe-btn--forest">
                <span>Explore Collections</span>
                <ArrowRightIcon />
              </Link>
            </div>
          ) : (
            <ul className="radhe-cart-items">
              {items.map((item) => (
                <li key={`${item.id}-${item.size}`} className="radhe-cart-item">
                  <Link to={`/product/${item.slug}`} onClick={closeDrawer} className="radhe-cart-item__img">
                    <img src={item.image} alt={item.name} loading="lazy" />
                  </Link>
                  <div>
                    <Link to={`/product/${item.slug}`} onClick={closeDrawer} className="radhe-cart-item__title">
                      {item.name}
                    </Link>
                    <p className="radhe-cart-item__variant">Size: {item.size}</p>
                    <p className="radhe-cart-item__price">{formatINR(item.price * item.quantity)}</p>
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
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="radhe-drawer__foot">
            <div className="radhe-drawer__subtotal">
              <span>Subtotal</span>
              <strong>{formatINR(subtotal)}</strong>
            </div>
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
            <Link to="/cart" onClick={closeDrawer} className="radhe-btn radhe-btn--gold-solid radhe-btn--full">
              <span>Review Bag &amp; Checkout</span>
              <ArrowRightIcon />
            </Link>
          </div>
        )}
      </div>
    </aside>
  );
}
