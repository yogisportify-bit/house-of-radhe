import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { siteConfig } from '../data/siteConfig';
import { formatINR } from '../utils/formatters';
import { ArrowRightIcon } from '../components/Icons';

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [form, setForm] = useState({
    fullName: '',
    mobile: '',
    address: '',
    city: '',
    state: 'Andhra Pradesh',
    pinCode: '',
    paymentMethod: 'upi'
  });
  const [demoOrderRef, setDemoOrderRef] = useState('');

  const shippingFee = 0;
  const total = subtotal + shippingFee;

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const ref = 'RADHE-DEMO-' + Math.floor(100000 + Math.random() * 900000);
    setDemoOrderRef(ref);
    clearCart();
  };

  if (demoOrderRef) {
    return (
      <section className="radhe-page">
        <div className="radhe-container" style={{ maxWidth: '640px', textAlign: 'center' }}>
          <p className="radhe-eyebrow">FRONTEND CHECKOUT DEMONSTRATION</p>
          <h1 className="radhe-section-title">Demo Order Preview Created</h1>
          <p style={{ margin: '16px 0' }}>
            Reference: <strong>{demoOrderRef}</strong>
          </p>
          <div className="radhe-demo-notice" style={{ textAlign: 'left', marginBottom: '24px' }}>
            <strong>Important:</strong> This is a frontend-only demonstration. No real payment was charged and no live order was sent to Shopify or Shiprocket. When connected to your Java Spring Boot + MySQL backend or live Shopify checkout, this form will submit real orders.
          </div>
          <Link to="/shop" className="radhe-btn radhe-btn--brown">
            <span>Continue Shopping</span>
            <ArrowRightIcon />
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="radhe-page">
      <div className="radhe-container">
        <p className="radhe-eyebrow">THE HOUSE OF RADHE</p>
        <h1 className="radhe-section-title">Checkout</h1>

        <div className="radhe-demo-notice" style={{ margin: '14px 0 28px' }}>
          <strong>Frontend Checkout Preview:</strong> Live payments on thehouseofradhe.com use Shopify &amp; Shiprocket Checkout. This standalone React form demonstrates the complete checkout UI and validates delivery fields locally until connected to your backend payment gateway.
        </div>

        {items.length === 0 ? (
          <div className="radhe-empty-state">
            <p>Your bag is empty. Add a piece before checking out.</p>
            <Link to="/shop" className="radhe-btn radhe-btn--brown"><span>Explore Clothing</span></Link>
          </div>
        ) : (
          <div className="radhe-contact-grid">
            <form onSubmit={handleSubmit}>
              <h2 style={{ fontFamily: 'var(--font-serif)', marginTop: 0 }}>Delivery Details</h2>
              <div className="radhe-field">
                <label htmlFor="chk-name">Full Name</label>
                <input id="chk-name" name="fullName" type="text" required value={form.fullName} onChange={handleChange} />
              </div>
              <div className="radhe-field">
                <label htmlFor="chk-mobile">Mobile Number (10 digits)</label>
                <input id="chk-mobile" name="mobile" type="tel" pattern="[0-9]{10}" required value={form.mobile} onChange={handleChange} />
              </div>
              <div className="radhe-field">
                <label htmlFor="chk-addr">Delivery Address</label>
                <textarea id="chk-addr" name="address" rows="3" required value={form.address} onChange={handleChange} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div className="radhe-field">
                  <label htmlFor="chk-city">City</label>
                  <input id="chk-city" name="city" type="text" required value={form.city} onChange={handleChange} />
                </div>
                <div className="radhe-field">
                  <label htmlFor="chk-state">State</label>
                  <input id="chk-state" name="state" type="text" required value={form.state} onChange={handleChange} />
                </div>
              </div>
              <div className="radhe-field">
                <label htmlFor="chk-pin">PIN Code</label>
                <input id="chk-pin" name="pinCode" type="text" pattern="[0-9]{6}" required value={form.pinCode} onChange={handleChange} />
              </div>

              <div className="radhe-field">
                <label htmlFor="chk-pay">Payment Method</label>
                <select id="chk-pay" name="paymentMethod" className="radhe-select" value={form.paymentMethod} onChange={handleChange}>
                  <option value="upi">UPI / Cards / NetBanking</option>
                  <option value="cod">Cash on Delivery (PIN Code Eligible)</option>
                </select>
              </div>

              <button type="submit" className="radhe-btn radhe-btn--brown radhe-btn--full" style={{ marginTop: '8px' }}>
                <span>Preview Order Summary</span>
                <ArrowRightIcon />
              </button>
            </form>

            <div className="radhe-cart-page__summary" style={{ marginLeft: 0, maxWidth: '100%', alignSelf: 'start' }}>
              <h2 style={{ fontFamily: 'var(--font-serif)', margin: 0 }}>Order Summary</h2>
              <ul className="radhe-cart-items">
                {items.map((item) => (
                  <li key={`${item.id}-${item.size}`} className="radhe-cart-item">
                    <div className="radhe-cart-item__img">
                      <img src={item.image} alt={item.name} />
                    </div>
                    <div>
                      <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '14px' }}>{item.name}</strong>
                      <p className="radhe-cart-item__variant">Size: {item.size} · Qty: {item.quantity}</p>
                      <p className="radhe-cart-item__price">{formatINR(item.price * item.quantity)}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="radhe-drawer__subtotal">
                <span>Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              <div className="radhe-drawer__subtotal">
                <span>Shipping (India-Wide)</span>
                <span>Free</span>
              </div>
              <div className="radhe-drawer__subtotal" style={{ borderTop: '1px solid var(--radhe-border)', paddingTop: '10px' }}>
                <strong>Total</strong>
                <strong>{formatINR(total)}</strong>
              </div>
              <p className="radhe-drawer__note">{siteConfig.dispatchNote}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
