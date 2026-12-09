import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../services/api';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import ProductSkeleton from '../components/ProductSkeleton';

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [qvProduct, setQvProduct] = useState(null);

  const category = searchParams.get('category') || 'all';
  const priceRange = searchParams.get('price') || 'all';
  const size = searchParams.get('size') || 'all';
  const inStockOnly = searchParams.get('stock') === '1';
  const sort = searchParams.get('sort') || 'featured';

  useEffect(() => {
    setLoading(true);
    api.getProducts({ category, priceRange, size, inStockOnly, sort }).then((res) => {
      setProducts(res);
      setLoading(false);
    });
  }, [category, priceRange, size, inStockOnly, sort]);

  const updateFilter = (key, val) => {
    const next = new URLSearchParams(searchParams);
    if (!val || val === 'all') next.delete(key);
    else next.set(key, val);
    setSearchParams(next);
  };

  const hasActiveFilters = category !== 'all' || priceRange !== 'all' || size !== 'all' || inStockOnly;

  return (
    <section>
      <div className="radhe-collection-banner">
        <div className="radhe-container">
          <p className="radhe-eyebrow">THE HOUSE OF RADHE</p>
          <h1 className="radhe-collection-banner__title">All Clothing</h1>
          <p className="radhe-collection-banner__desc">
            Filter by category, price, size, or availability to find your perfect fit.
          </p>
        </div>
      </div>

      <div className="radhe-container radhe-collection-layout">
        <div className="radhe-collection-toolbar">
          <div className="radhe-filter-bar">
            <select className="radhe-select" value={category} onChange={(e) => updateFilter('category', e.target.value)} aria-label="Filter by category">
              <option value="all">All Categories</option>
              <option value="3-pcs-sets">3 Pcs Sets</option>
              <option value="2-pcs-sets">2 Pcs Sets</option>
              <option value="co-ord-sets">Co-Ord Sets</option>
              <option value="long-frocks">Gowns</option>
            </select>

            <select className="radhe-select" value={priceRange} onChange={(e) => updateFilter('price', e.target.value)} aria-label="Filter by price">
              <option value="all">All Prices</option>
              <option value="under-1000">Under ₹1,000</option>
              <option value="1000-1500">₹1,000 – ₹1,500</option>
              <option value="above-1500">Above ₹1,500</option>
            </select>

            <select className="radhe-select" value={size} onChange={(e) => updateFilter('size', e.target.value)} aria-label="Filter by size">
              <option value="all">All Sizes</option>
              <option value="S-36">S - 36</option>
              <option value="M-38">M - 38</option>
              <option value="L-40">L - 40</option>
              <option value="XL-42">XL - 42</option>
              <option value="2XL-44">2XL - 44</option>
              <option value="3XL-46">3XL - 46</option>
            </select>

            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '13px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => updateFilter('stock', e.target.checked ? '1' : '')}
              />
              <span>In stock only</span>
            </label>

            {hasActiveFilters && (
              <button type="button" className="radhe-view-all" onClick={() => setSearchParams({})}>
                Clear all
              </button>
            )}
          </div>

          <select className="radhe-select" value={sort} onChange={(e) => updateFilter('sort', e.target.value)} aria-label="Sort products">
            <option value="featured">Sort: Featured</option>
            <option value="newest">Newest Arrivals</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>

        <p style={{ margin: '0 0 18px', fontSize: '13px', color: 'var(--radhe-ink-muted)' }}>
          Showing {products.length} {products.length === 1 ? 'piece' : 'pieces'}
        </p>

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
            <p>No pieces match your selected filters.</p>
            <button type="button" className="radhe-btn radhe-btn--brown" onClick={() => setSearchParams({})}>
              <span>Clear All Filters</span>
            </button>
          </div>
        )}
      </div>

      <QuickViewModal product={qvProduct} onClose={() => setQvProduct(null)} />
    </section>
  );
}
