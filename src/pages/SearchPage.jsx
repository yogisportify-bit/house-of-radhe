import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../services/api';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState([]);
  const [qvProduct, setQvProduct] = useState(null);

  useEffect(() => {
    setQuery(initialQuery);
    api.getProducts({ search: initialQuery }).then(setResults);
  }, [initialQuery]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearchParams(query.trim() ? { q: query.trim() } : {});
  };

  return (
    <section className="radhe-page">
      <div className="radhe-container">
        <p className="radhe-eyebrow radhe-eyebrow--ivory">THE HOUSE OF RADHE</p>
        <h1 className="radhe-section-title radhe-section-title--ivory">Search</h1>

        <form onSubmit={handleSubmit} className="radhe-search-page__form" role="search">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cotton kurta sets, Mul Chanderi, co-ord sets..."
            aria-label="Search products"
          />
          <button type="submit" className="radhe-btn radhe-btn--forest">
            <span>Search</span>
          </button>
        </form>

        {results.length > 0 ? (
          <div className="radhe-product-grid">
            {results.map((product) => (
              <ProductCard key={product.id} product={product} onQuickView={setQvProduct} />
            ))}
          </div>
        ) : (
          <div className="radhe-empty-state">
            <p>No pieces found matching “{initialQuery}”.</p>
          </div>
        )}
      </div>

      <QuickViewModal product={qvProduct} onClose={() => setQvProduct(null)} />
    </section>
  );
}
