import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { formatINR, getDiscountPercent } from '../utils/formatters';
import { EyeIcon, HeartIcon } from './Icons';

export default function ProductCard({ product, onQuickView }) {
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const discount = getDiscountPercent(product.price, product.originalPrice);
  const saved = isWishlisted(product.id);

  return (
    <article className="radhe-pc">
      <div className="radhe-pc__media">
        <Link to={`/product/${product.slug}`} className="radhe-pc__img-link" aria-label={product.name}>
          <img
            className="radhe-pc__img radhe-pc__img--primary"
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
          />
          {product.images[1] && (
            <img
              className="radhe-pc__img radhe-pc__img--alt"
              src={product.images[1]}
              alt={`${product.name} alternate view`}
              loading="lazy"
            />
          )}
        </Link>

        {!product.inStock ? (
          <span className="radhe-pc__badge radhe-pc__badge--soldout">Sold Out</span>
        ) : (
          discount > 0 && <span className="radhe-pc__badge">{discount}% OFF</span>
        )}

        <div className="radhe-pc__top-btns">
          <button
            type="button"
            className={`radhe-pc__icon-btn ${saved ? 'is-wishlisted' : ''}`}
            onClick={() => toggleWishlist(product.id)}
            aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
            title={saved ? 'Saved in Wishlist' : 'Save to Wishlist'}
          >
            <HeartIcon filled={saved} />
          </button>

          {onQuickView && (
            <button
              type="button"
              className="radhe-pc__icon-btn"
              onClick={() => onQuickView(product)}
              aria-label={`Quick view ${product.name}`}
              title="Quick View"
            >
              <EyeIcon />
            </button>
          )}
        </div>

        {product.inStock && product.sizes?.length > 0 && (
          <div className="radhe-pc__actions">
            <div className="radhe-pc__size-quickadd">
              <span className="radhe-pc__size-label">Quick Add:</span>
              <div className="radhe-pc__size-pills">
                {product.sizes.slice(0, 5).map((size) => (
                  <button
                    key={size}
                    type="button"
                    className="radhe-pc__size-pill"
                    onClick={() => addToCart(product, size, 1)}
                    title={`Add size ${size} to bag`}
                  >
                    {size.split('-')[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="radhe-pc__body">
        <h3 className="radhe-pc__title">
          <Link to={`/product/${product.slug}`}>{product.name}</Link>
        </h3>
        <div className="radhe-pc__price-row">
          <span className="radhe-pc__price">{formatINR(product.price)}</span>
          {discount > 0 && <s className="radhe-pc__compare">{formatINR(product.originalPrice)}</s>}
        </div>
        {product.sizes?.length > 0 && (
          <div className="radhe-pc__variants" aria-label="Available sizes">
            {product.sizes.map((s) => (
              <span key={s} className="radhe-pc__var-dot">
                {s.split('-')[0]}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
