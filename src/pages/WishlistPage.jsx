import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import { ArrowRightIcon } from '../components/Icons';

export default function WishlistPage() {
  const { wishlistIds, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const [allProducts, setAllProducts] = useState([]);
  const [qvProduct, setQvProduct] = useState(null);

  useEffect(() => {
    api.getProducts().then(setAllProducts);
  }, []);

  const savedProducts = allProducts.filter((p) => wishlistIds.includes(p.id));

  const moveToBag = (product) => {
    const defaultSize = product.sizes?.[0] || 'Free Size';
    addToCart(product, defaultSize, 1);
    toggleWishlist(product.id);
  };

  return (
    <section className="radhe-page">
      <div className="radhe-container">
        <p className="radhe-eyebrow">THE HOUSE OF RADHE</p>
        <h1 className="radhe-section-title">Your Wishlist</h1>

        {savedProducts.length > 0 ? (
          <div className="radhe-product-grid" style={{ marginTop: '28px' }}>
            {savedProducts.map((product, idx) => (
              <div key={product.id} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <ProductCard product={product} onQuickView={setQvProduct} index={idx} />
                {product.inStock && (
                  <button
                    type="button"
                    className="radhe-btn radhe-btn--brown radhe-btn--full"
                    onClick={() => moveToBag(product)}
                  >
                    <span>Move to Bag ({product.sizes?.[0]?.split('-')[0] || 'Free'})</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="radhe-empty-state">
            <p>Nothing saved yet. Tap the heart icon on any piece you love to save it here.</p>
            <Link to="/shop" className="radhe-btn radhe-btn--brown">
              <span>Explore Clothing</span>
              <ArrowRightIcon />
            </Link>
          </div>
        )}
      </div>

      <QuickViewModal product={qvProduct} onClose={() => setQvProduct(null)} />
    </section>
  );
}
