import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { formatINR, getDiscountPercent } from '../utils/formatters';
import { EyeIcon, HeartIcon } from './Icons';

export default function ProductCard({ product, onQuickView, index = 0 }) {
  const { addToCart, showToast } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const discount = getDiscountPercent(product.price, product.originalPrice);
  const saved = isWishlisted(product.id);
  const stockLabel =
    !product.inStock
      ? 'Sold out'
      : product.sizes?.length === 1
      ? `Only ${product.sizes[0]} left`
      : `${product.sizes?.length || 0} sizes in stock`;

  const handleWishlist = () => {
    toggleWishlist(product.id);
    showToast(
      saved ? `Removed "${product.name}" from wishlist` : `Saved "${product.name}" to wishlist`,
      'info'
    );
  };

  return (
    <motion.article
      className="radhe-pc"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.25) }}
    >
      <div className="radhe-pc__media">
        <motion.div
          initial={{ clipPath: 'inset(8% 0% 0% 0%)', scale: 1.04 }}
          whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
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
        </motion.div>

        {!product.inStock ? (
          <span className="radhe-pc__badge radhe-pc__badge--soldout">Sold Out</span>
        ) : (
          discount > 0 && <span className="radhe-pc__badge">{discount}% OFF</span>
        )}

        <div className="radhe-pc__top-btns">
          <motion.button
            type="button"
            whileTap={{ scale: 0.85 }}
            animate={saved ? { scale: [1, 1.2, 1] } : { scale: 1 }}
            transition={{ duration: 0.25 }}
            className={`radhe-pc__icon-btn ${saved ? 'is-wishlisted' : ''}`}
            onClick={handleWishlist}
            aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <HeartIcon filled={saved} />
          </motion.button>

          {onQuickView && (
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              className="radhe-pc__icon-btn"
              onClick={() => onQuickView(product)}
              aria-label={`Quick view ${product.name}`}
            >
              <EyeIcon />
            </motion.button>
          )}
        </div>

        {product.inStock && product.sizes?.length > 0 && (
          <div className="radhe-pc__actions">
            <span className="radhe-pc__size-label">Quick Add</span>
            <div className="radhe-pc__size-pills">
              {product.sizes.slice(0, 5).map((size) => (
                <button
                  key={size}
                  type="button"
                  className="radhe-pc__size-pill"
                  onClick={() => addToCart(product, size, 1)}
                >
                  {size.split('-')[0]}
                </button>
              ))}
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
        <span className="radhe-pc__stock-chip">{stockLabel}</span>
      </div>
    </motion.article>
  );
}
