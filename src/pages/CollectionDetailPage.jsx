import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../services/api';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';

export default function CollectionDetailPage() {
  const { slug } = useParams();
  const [collection, setCollection] = useState(null);
  const [products, setProducts] = useState([]);
  const [sort, setSort] = useState('featured');
  const [sizeFilter, setSizeFilter] = useState('all');
  const [qvProduct, setQvProduct] = useState(null);

  useEffect(() => {
    api.getCollectionBySlug(slug).then(setCollection);
    api.getProducts({ category: slug, size: sizeFilter, sort }).then(setProducts);
  }, [slug, sizeFilter, sort]);

  return (
    <section>
      <div className="radhe-collection-banner">
        <div className="radhe-container">
          <p className="radhe-eyebrow radhe-eyebrow--ivory">CURATED COLLECTION</p>
          <h1 className="radhe-collection-banner__title">
            {collection ? collection.name : 'Collection'}
          </h1>
          {collection?.description && (
            <p className="radhe-collection-banner__desc">{collection.description}</p>
          )}
        </div>
      </div>

      <div className="radhe-container radhe-collection-layout">
        <div className="radhe-size-strip" style={{ marginTop: 0, marginBottom: '20px', paddingTop: 0, borderTop: 0 }}>
          <span className="radhe-size-strip__label" style={{ color: 'var(--radhe-gold-ink)' }}>Your Size:</span>
          <div className="radhe-size-strip__links">
            {['all', 'S-36', 'M-38', 'L-40', 'XL-42', '2XL-44', '3XL-46'].map((sz) => (
              <button
                key={sz}
                type="button"
                className={`radhe-pdp__pill ${sizeFilter === sz ? 'is-selected' : ''}`}
                onClick={() => setSizeFilter(sz)}
              >
                {sz === 'all' ? 'All Sizes' : sz.replace('-', ' ')}
              </button>
            ))}
          </div>
        </div>

        <div className="radhe-collection-toolbar">
          <p style={{ margin: 0 }}>{products.length} {products.length === 1 ? 'piece' : 'pieces'}</p>
          <div>
            <label htmlFor="col-sort" style={{ marginRight: '8px', fontSize: '13px' }}>Sort by:</label>
            <select
              id="col-sort"
              className="radhe-select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {products.length > 0 ? (
          <div className="radhe-product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} onQuickView={setQvProduct} />
            ))}
          </div>
        ) : (
          <div className="radhe-empty-state">
            <p>No pieces found in this collection.</p>
            <Link to="/shop" className="radhe-btn radhe-btn--forest">
              <span>Explore All Clothing</span>
            </Link>
          </div>
        )}
      </div>

      <QuickViewModal product={qvProduct} onClose={() => setQvProduct(null)} />
    </section>
  );
}
