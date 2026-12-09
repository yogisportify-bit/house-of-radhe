import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../services/api';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import ProductSkeleton from '../components/ProductSkeleton';

export default function CollectionDetailPage() {
  const { slug } = useParams();
  const [collection, setCollection] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState('featured');
  const [sizeFilter, setSizeFilter] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [qvProduct, setQvProduct] = useState(null);

  useEffect(() => {
    setLoading(true);
    api.getCollectionBySlug(slug).then(setCollection);
    api.getProducts({ category: slug, size: sizeFilter, priceRange, inStockOnly, sort }).then((res) => {
      setProducts(res);
      setLoading(false);
    });
  }, [slug, sizeFilter, priceRange, inStockOnly, sort]);

  const clearFilters = () => {
    setSizeFilter('all');
    setPriceRange('all');
    setInStockOnly(false);
    setSort('featured');
  };

  return (
    <section>
      <div className="radhe-collection-banner">
        <div className="radhe-container">
          <p className="radhe-eyebrow">CURATED COLLECTION</p>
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
          <span className="radhe-size-strip__label">Your Size:</span>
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
          <div className="radhe-filter-bar">
            <span style={{ fontSize: '13px', color: 'var(--radhe-ink-muted)' }}>
              {products.length} {products.length === 1 ? 'piece' : 'pieces'}
            </span>
            <select className="radhe-select" value={priceRange} onChange={(e) => setPriceRange(e.target.value)} aria-label="Filter by price">
              <option value="all">All Prices</option>
              <option value="under-1000">Under ₹1,000</option>
              <option value="1000-1500">₹1,000 – ₹1,500</option>
              <option value="above-1500">Above ₹1,500</option>
            </select>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '13px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
              />
              <span>In stock only</span>
            </label>
            {(sizeFilter !== 'all' || priceRange !== 'all' || inStockOnly) && (
              <button type="button" className="radhe-view-all" onClick={clearFilters}>
                Clear all
              </button>
            )}
          </div>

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

        {loading ? (
          <ProductSkeleton count={4} />
        ) : products.length > 0 ? (
          <div className="radhe-product-grid">
            {products.map((product, idx) => (
              <ProductCard key={product.id} product={product} onQuickView={setQvProduct} index={idx} />
            ))}
          </div>
        ) : (
          <div className="radhe-empty-state">
            <p>No pieces found matching these filters.</p>
            <Link to="/shop" className="radhe-btn radhe-btn--brown">
              <span>Explore All Clothing</span>
            </Link>
          </div>
        )}
      </div>

      <QuickViewModal product={qvProduct} onClose={() => setQvProduct(null)} />
    </section>
  );
}
