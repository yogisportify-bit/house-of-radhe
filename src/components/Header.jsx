import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { api } from '../services/api';
import { siteConfig } from '../data/siteConfig';
import { formatINR } from '../utils/formatters';
import {
  BagIcon,
  CloseIcon,
  HeartIcon,
  MenuIcon,
  SearchIcon
} from './Icons';

export default function Header() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { itemCount, openDrawer } = useCart();
  const { wishlistCount } = useWishlist();

  const [isSolid, setIsSolid] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [liveResults, setLiveResults] = useState([]);

  useEffect(() => {
    const onScroll = () => setIsSolid(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!searchTerm.trim()) {
      setLiveResults([]);
      return;
    }
    api.getProducts({ search: searchTerm }).then((res) => setLiveResults(res.slice(0, 4)));
  }, [searchTerm]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    navigate(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
    setSearchOpen(false);
  };

  return (
    <header className={`radhe-header ${isSolid ? 'is-solid' : ''}`}>
      <div className="radhe-header__bar">
        <button
          type="button"
          className="radhe-header__icon-btn radhe-header__menu-btn"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
        >
          <MenuIcon />
        </button>

        <nav className="radhe-nav radhe-nav--left" aria-label="Primary navigation left">
          <ul className="radhe-nav__list">
            <li>
              <NavLink to="/" className={({ isActive }) => `radhe-nav__link ${isActive ? 'is-active' : ''}`}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/shop?sort=newest" className="radhe-nav__link">
                New Arrivals
              </NavLink>
            </li>
            <li>
              <NavLink to="/collections/3-pcs-sets" className={({ isActive }) => `radhe-nav__link ${isActive ? 'is-active' : ''}`}>
                3 Pcs Sets
              </NavLink>
            </li>
            <li>
              <NavLink to="/collections/2-pcs-sets" className={({ isActive }) => `radhe-nav__link ${isActive ? 'is-active' : ''}`}>
                2 Pcs Sets
              </NavLink>
            </li>
          </ul>
        </nav>

        <Link to="/" className="radhe-header__logo" aria-label={siteConfig.brandName}>
          <img
            src="/images/radhe/logo.png"
            alt={siteConfig.brandName}
            style={{ height: '54px', width: 'auto', objectFit: 'contain' }}
          />
        </Link>

        <div className="radhe-header__right-group">
          <nav className="radhe-nav radhe-nav--right" aria-label="Primary navigation right">
            <ul className="radhe-nav__list">
              <li>
                <NavLink to="/collections/co-ord-sets" className={({ isActive }) => `radhe-nav__link ${isActive ? 'is-active' : ''}`}>
                  Co-Ord Sets
                </NavLink>
              </li>
              <li>
                <NavLink to="/collections/long-frocks" className={({ isActive }) => `radhe-nav__link ${isActive ? 'is-active' : ''}`}>
                  Gowns
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" className={({ isActive }) => `radhe-nav__link ${isActive ? 'is-active' : ''}`}>
                  Our Story
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" className={({ isActive }) => `radhe-nav__link ${isActive ? 'is-active' : ''}`}>
                  Contact
                </NavLink>
              </li>
            </ul>
          </nav>

          <div className="radhe-header__utils">
            <button
              type="button"
              className="radhe-header__icon-btn"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search"
            >
              <SearchIcon />
            </button>

            <Link to="/wishlist" className="radhe-header__icon-btn" aria-label="Wishlist">
              <HeartIcon filled={wishlistCount > 0} />
              {wishlistCount > 0 && <span className="radhe-cart-count">{wishlistCount}</span>}
            </Link>

            <motion.button
              type="button"
              key={itemCount}
              animate={itemCount > 0 ? { scale: [1, 1.15, 1] } : { scale: 1 }}
              transition={{ duration: 0.28 }}
              className="radhe-header__icon-btn"
              onClick={openDrawer}
              aria-label="Shopping Bag"
            >
              <BagIcon />
              {itemCount > 0 && <span className="radhe-cart-count">{itemCount}</span>}
            </motion.button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            style={{ overflow: 'hidden' }}
            className="radhe-search-panel"
          >
            <div className="radhe-search-panel__inner">
              <form onSubmit={handleSearchSubmit} className="radhe-search-form" role="search">
                <label htmlFor="radhe-search-input" className="visually-hidden">
                  Search products
                </label>
                <input
                  id="radhe-search-input"
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search cotton kurta sets, Gaji Satin, co-ord sets..."
                  autoFocus
                />
                <button type="submit" className="radhe-btn radhe-btn--brown">
                  <span>Search</span>
                </button>
                <button
                  type="button"
                  className="radhe-header__icon-btn"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                >
                  <CloseIcon />
                </button>
              </form>

              {searchTerm.trim() && (
                <div className="radhe-live-search">
                  {liveResults.length > 0 ? (
                    <div className="radhe-live-search__grid">
                      {liveResults.map((p) => (
                        <Link
                          key={p.id}
                          to={`/product/${p.slug}`}
                          onClick={() => setSearchOpen(false)}
                          className="radhe-live-search__item"
                        >
                          <img src={p.images[0]} alt={p.name} />
                          <div>
                            <strong>{p.name}</strong>
                            <span>{formatINR(p.price)}</span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <p style={{ margin: '12px 0 0', fontSize: '13px', color: 'var(--radhe-ink-muted)' }}>
                      No matching pieces found for “{searchTerm}”.
                    </p>
                  )}
                </div>
              )}

              <div className="radhe-search-chips">
                <span className="radhe-search-chips__label">Popular:</span>
                <Link to="/search?q=Cotton" className="radhe-chip">Cotton</Link>
                <Link to="/search?q=Gaji%20Satin" className="radhe-chip">Gaji Satin</Link>
                <Link to="/collections/2-pcs-sets" className="radhe-chip">2 Pcs Sets</Link>
                <Link to="/collections/co-ord-sets" className="radhe-chip">Co-Ord Sets</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="radhe-mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile menu"
          >
            <div className="radhe-mobile-nav__head">
              <span className="radhe-mobile-nav__brand">{siteConfig.brandName}</span>
              <button
                type="button"
                className="radhe-header__icon-btn"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
              >
                <CloseIcon />
              </button>
            </div>
            <nav aria-label="Mobile navigation">
              <ul className="radhe-mobile-nav__list">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/shop?sort=newest">New Arrivals</Link></li>
                <li><Link to="/shop">Shop All</Link></li>
                <li><Link to="/collections">All Collections</Link></li>
                <li><Link to="/collections/3-pcs-sets">3 Pcs Sets</Link></li>
                <li><Link to="/collections/2-pcs-sets">2 Pcs Sets</Link></li>
                <li><Link to="/collections/co-ord-sets">Co-Ord Sets</Link></li>
                <li><Link to="/collections/long-frocks">Gowns</Link></li>
                <li><Link to="/wishlist">Wishlist ({wishlistCount})</Link></li>
                <li><Link to="/about">Our Story</Link></li>
                <li><Link to="/contact">Contact &amp; Showroom</Link></li>
              </ul>
            </nav>
            <div className="radhe-mobile-nav__foot">
              <p className="radhe-mobile-nav__motto">HERITAGE · COMFORT · CRAFTSMANSHIP</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
