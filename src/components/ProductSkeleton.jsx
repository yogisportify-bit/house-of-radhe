export default function ProductSkeleton({ count = 4 }) {
  return (
    <div className="radhe-product-grid" aria-busy="true" aria-label="Loading products">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="radhe-skeleton-card">
          <div className="radhe-skeleton-media radhe-shimmer" />
          <div className="radhe-skeleton-body">
            <div className="radhe-skeleton-line radhe-skeleton-line--lg radhe-shimmer" />
            <div className="radhe-skeleton-line radhe-skeleton-line--sm radhe-shimmer" />
            <div className="radhe-skeleton-pill radhe-shimmer" />
          </div>
        </div>
      ))}
    </div>
  );
}
