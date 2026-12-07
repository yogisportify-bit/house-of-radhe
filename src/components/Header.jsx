import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { siteConfig } from '../data/siteConfig';
import {
  BagIcon,
  CloseIcon,
  HeartIcon,
  LotusIcon,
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

  const isHome = pathname === '/';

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

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    navigate(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
    setSearchOpen(false);
  };

  return (
    <header
      className={`radhe-header ${isHome ? 'is-transparent' : 'is-ivory'} ${
        isSolid ? 'is-solid' : ''
      }`}
    >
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
          <span className="radhe-crest">
            <LotusIcon />
            <span className="radhe-crest__name">{siteConfig.brandName}</span>
            <span className="radhe-crest__tag">{siteConfig.tagline}</span>
          </span>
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

          <button
            type="button"
            className="radhe-header__icon-btn"
            onClick={openDrawer}
            aria-label="Shopping Bag"
          >
            <BagIcon />
            {itemCount > 0 && <span className="radhe-cart-count">{itemCount}</span>}
          </button>
          </div>
        </div>
      </div>

      {searchOpen && (
        <div className="radhe-search-panel">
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
                placeholder="Search cotton kurta sets, Mul Chanderi, co-ord sets..."
                autoFocus
              />
              <button type="submit" className="radhe-btn radhe-btn--gold-solid">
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
            <div className="radhe-search-chips">
              <span className="radhe-search-chips__label">Popular:</span>
              <Link to="/search?q=Mul%20Chanderi" className="radhe-chip">Mul Chanderi</Link>
              <Link to="/search?q=Pure%20Cotton" className="radhe-chip">Pure Cotton</Link>
              <Link to="/collections/3-pcs-sets" className="radhe-chip">3 Pcs Sets</Link>
              <Link to="/collections/co-ord-sets" className="radhe-chip">Co-Ord Sets</Link>
              <Link to="/collections/long-frocks" className="radhe-chip">Gowns</Link>
            </div>
          </div>
        </div>
      )}

      {mobileOpen && (
        <div className="radhe-mobile-nav" role="dialog" aria-modal="true" aria-label="Mobile menu">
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
        </div>
      )}
    </header>
  );
}
