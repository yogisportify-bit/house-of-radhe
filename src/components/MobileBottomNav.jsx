import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { siteConfig } from '../data/siteConfig';
import { BagIcon, LotusIcon, SearchIcon, WhatsappIcon } from './Icons';

export default function MobileBottomNav() {
  const { itemCount, openDrawer } = useCart();

  return (
    <nav className="radhe-bottom-nav" aria-label="Mobile bottom navigation">
      <NavLink to="/" className={({ isActive }) => `radhe-bottom-nav__item ${isActive ? 'is-active' : ''}`}>
        <LotusIcon className="radhe-icon" />
        <span>Home</span>
      </NavLink>

      <NavLink to="/shop" className={({ isActive }) => `radhe-bottom-nav__item ${isActive ? 'is-active' : ''}`}>
        <svg className="radhe-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
        <span>Shop</span>
      </NavLink>

      <NavLink to="/search" className={({ isActive }) => `radhe-bottom-nav__item ${isActive ? 'is-active' : ''}`}>
        <SearchIcon />
        <span>Search</span>
      </NavLink>

      <button type="button" className="radhe-bottom-nav__item" onClick={openDrawer}>
        <BagIcon />
        <span>Bag{itemCount > 0 ? ` (${itemCount})` : ''}</span>
      </button>

      <a
        href={`https://wa.me/${siteConfig.store.whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="radhe-bottom-nav__item"
      >
        <WhatsappIcon />
        <span>WhatsApp</span>
      </a>
    </nav>
  );
}
