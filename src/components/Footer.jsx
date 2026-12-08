import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { FadeInSection } from './MotionPrimitives';
import { FacebookIcon, InstagramIcon, LotusIcon, YoutubeIcon } from './Icons';

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="radhe-footer" role="contentinfo">
      <FadeInSection>
        <div className="radhe-container">
        <div className="radhe-footer__statement">
          <LotusIcon />
          <p className="radhe-footer__kicker">MORE THAN FASHION · A FEELING</p>
          <span className="radhe-footer__vrule" aria-hidden="true" />
          <p className="radhe-footer__couplet">
            {siteConfig.motto}
            <br />
            <em>Thank you for being a part of our story.</em>
          </p>
        </div>

        <div className="radhe-footer__grid">
          <div>
            <h3 className="radhe-footer__brand-name">{siteConfig.brandName}</h3>
            <p className="radhe-footer__blurb">
              Thoughtfully curated Indian women&apos;s ethnic and contemporary wear — Pure Mul Cotton, Mul Chanderi, Co-Ord Sets &amp; Gowns.
            </p>
            <p className="radhe-footer__script">Tradition Lives Beautifully</p>
          </div>

          <div>
            <h3 className="radhe-footer__col-title">Shop</h3>
            <ul className="radhe-footer__links">
              <li><Link to="/shop">Shop All Clothing</Link></li>
              <li><Link to="/collections">All Collections</Link></li>
              <li><Link to="/collections/3-pcs-sets">3 Pcs Sets</Link></li>
              <li><Link to="/collections/2-pcs-sets">2 Pcs Sets</Link></li>
              <li><Link to="/collections/co-ord-sets">Co-Ord Sets</Link></li>
              <li><Link to="/collections/long-frocks">Gowns</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="radhe-footer__col-title">Customer Care</h3>
            <ul className="radhe-footer__links">
              <li><Link to="/search">Search</Link></li>
              <li><Link to="/wishlist">Wishlist</Link></li>
              <li><Link to="/cart">Shopping Bag</Link></li>
              <li><Link to="/about">Our Brand Story</Link></li>
              <li><Link to="/contact">Contact &amp; Store Info</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="radhe-footer__col-title">Visit &amp; Connect</h3>
            <p className="radhe-footer__contact">
              {siteConfig.store.address}
              <br />
              <a href={`tel:${siteConfig.store.phone.replace(/\s+/g, '')}`}>{siteConfig.store.phone}</a>
              <br />
              <a href={`mailto:${siteConfig.store.email}`}>{siteConfig.store.email}</a>
            </p>
            <div className="radhe-footer__socials">
              <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <InstagramIcon />
              </a>
              <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <FacebookIcon />
              </a>
              <a href={siteConfig.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <YoutubeIcon />
              </a>
            </div>
          </div>
        </div>

        <div className="radhe-orna" aria-hidden="true">
          <span className="radhe-orna__line" />
          <span className="radhe-orna__diamond" />
          <span className="radhe-orna__line" />
        </div>

        <div className="radhe-footer__bottom">
          <p style={{ margin: 0 }}>
            &copy; {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved · Managed by {siteConfig.store.managedBy}
          </p>
          <div className="radhe-footer__legal">
            <Link to="/about">Shipping &amp; Craftsmanship</Link>
            <Link to="/contact">No Return &amp; Exchange Policy</Link>
            <span>India (INR ₹)</span>
          </div>
          <button type="button" className="radhe-footer__top" onClick={scrollToTop}>
            &uarr; Back to Top
          </button>
        </div>
        </div>
      </FadeInSection>
    </footer>
  );
}
