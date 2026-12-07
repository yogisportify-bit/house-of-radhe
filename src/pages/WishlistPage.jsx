import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import { ArrowRightIcon } from '../components/Icons';

export default function WishlistPage() {
  const { wishlistIds } = useWishlist();
  const [allProducts, setAllProducts] = useState([]);
  const [qvProduct, setQvProduct] = useState(null);

  useEffect(() => {
    api.getProducts().then(setAllProducts);
  }, []);

  const savedProducts = allProducts.filter((p) => wishlistIds.includes(p.id));

  return (
    <section className="radhe-page">
      <div className="radhe-container">
        <p className="radhe-eyebrow radhe-eyebrow--ivory">THE HOUSE OF RADHE</p>
        <h1 className="radhe-section-title radhe-section-title--ivory">Your Wishlist</h1>

        {savedProducts.length > 0 ? (
          <div className="radhe-product-grid" style={{ marginTop: '28px' }}>
            {savedProducts.map((product) => (
              <ProductCard key={product.id} product={product} onQuickView={setQvProduct} />
            ))}
          </div>
        ) : (
          <div className="radhe-empty-state">
            <p>Nothing saved yet. Tap the heart icon on any piece you love to save it here.</p>
            <Link to="/shop" className="radhe-btn radhe-btn--forest">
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
