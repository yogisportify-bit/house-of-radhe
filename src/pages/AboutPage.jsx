import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { ArrowRightIcon } from '../components/Icons';

export default function AboutPage() {
  return (
    <section className="radhe-page">
      <div className="radhe-container">
        <div className="radhe-story__grid">
          <div className="radhe-story__frame">
            <img src="/images/radhe/col-long-frocks.jpg" alt="The House of Radhe heritage" />
          </div>

          <div>
            <p className="radhe-eyebrow radhe-eyebrow--ivory">A BRAND BUILT BEYOND THE SCREEN</p>
            <h1 className="radhe-section-title radhe-section-title--ivory">Our Story &amp; Craftsmanship</h1>
            <p style={{ lineHeight: 1.85, marginBottom: '16px' }}>
              Founded in Kurnool, Andhra Pradesh, <strong>{siteConfig.brandName}</strong> is dedicated to celebrating Indian feminine artistry through thoughtfully curated everyday and festive ensembles.
            </p>
            <p style={{ lineHeight: 1.85, marginBottom: '16px' }}>
              From breathable Pure Mul Cotton and lustrous Mul Chanderi 3-piece sets to hand-stitched real mirror work, Warli prints, and contemporary Co-Ords, every silhouette is chosen for comfort, fabric integrity, and timeless elegance.
            </p>
            <p style={{ lineHeight: 1.85, marginBottom: '24px' }}>
              Every order undergoes strict quality inspection and is dispatched within 24 hours for reliable 3–7 day delivery across India.
            </p>

            <div className="radhe-story__showroom" style={{ background: 'var(--radhe-ivory-hi)', borderColor: 'var(--radhe-gold-ink)' }}>
              <p className="radhe-story__showroom-label" style={{ color: 'var(--radhe-gold-ink)' }}>Flagship Showroom</p>
              <p style={{ margin: '0 0 4px', fontSize: '14px' }}>{siteConfig.store.address}</p>
              <p style={{ margin: 0, fontSize: '13px', color: 'var(--radhe-walnut-muted)' }}>{siteConfig.store.hours}</p>
            </div>

            <div className="radhe-story__ctas">
              <Link to="/shop" className="radhe-btn radhe-btn--forest">
                <span>Explore the Collection</span>
                <ArrowRightIcon />
              </Link>
              <a
                href={siteConfig.store.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="radhe-btn radhe-btn--ghost-walnut"
              >
                <span>Find Us on Maps</span>
                <ArrowRightIcon />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
