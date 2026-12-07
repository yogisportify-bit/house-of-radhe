import { useState } from 'react';
import { siteConfig } from '../data/siteConfig';
import { ArrowRightIcon } from '../components/Icons';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    e.target.reset();
  };

  return (
    <section className="radhe-page">
      <div className="radhe-container">
        <p className="radhe-eyebrow radhe-eyebrow--ivory">THE HOUSE OF RADHE</p>
        <h1 className="radhe-section-title radhe-section-title--ivory">Contact &amp; Flagship Store</h1>

        <div className="radhe-contact-grid">
          <div>
            <h2 style={{ fontFamily: 'var(--font-serif)', marginTop: 0 }}>Visit Our Kurnool Boutique</h2>
            <p><strong>Address:</strong> {siteConfig.store.address}</p>
            <p>
              <strong>Phone:</strong>{' '}
              <a href={`tel:${siteConfig.store.phone.replace(/\s+/g, '')}`}>{siteConfig.store.phone}</a>
            </p>
            <p>
              <strong>Email:</strong>{' '}
              <a href={`mailto:${siteConfig.store.email}`}>{siteConfig.store.email}</a>
            </p>
            <p><strong>Hours:</strong> {siteConfig.store.hours}</p>

            <div className="radhe-demo-notice" style={{ marginTop: '20px' }}>
              <strong>Shipping &amp; Return Policy:</strong> {siteConfig.shippingNote}. {siteConfig.returnPolicyNote}
            </div>

            <div style={{ marginTop: '20px' }}>
              <a
                href={siteConfig.store.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="radhe-btn radhe-btn--ghost-walnut"
              >
                <span>Open in Google Maps</span>
                <ArrowRightIcon />
              </a>
            </div>
          </div>

          <div>
            <h2 style={{ fontFamily: 'var(--font-serif)', marginTop: 0 }}>Send Us a Message</h2>
            {submitted && (
              <div className="radhe-demo-notice" style={{ marginBottom: '16px' }}>
                Thank you for reaching out! Our boutique team will respond shortly.
              </div>
            )}
            <form onSubmit={handleSubmit}>
              <div className="radhe-field">
                <label htmlFor="contact-name">Your Name</label>
                <input id="contact-name" type="text" required />
              </div>
              <div className="radhe-field">
                <label htmlFor="contact-email">Email</label>
                <input id="contact-email" type="email" required />
              </div>
              <div className="radhe-field">
                <label htmlFor="contact-msg">Message</label>
                <textarea id="contact-msg" rows="4" required />
              </div>
              <button type="submit" className="radhe-btn radhe-btn--forest">
                <span>Send Message</span>
                <ArrowRightIcon />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
