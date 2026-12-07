import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { ArrowRightIcon } from '../components/Icons';

export default function AllCollectionsPage() {
  const [collections, setCollections] = useState([]);

  useEffect(() => {
    api.getCollections().then(setCollections);
  }, []);

  return (
    <section>
      <div className="radhe-collection-banner">
        <div className="radhe-container">
          <p className="radhe-eyebrow radhe-eyebrow--ivory">THE HOUSE OF RADHE</p>
          <h1 className="radhe-collection-banner__title">All Collections</h1>
          <p className="radhe-collection-banner__desc">
            Explore Mul Chanderi 3-piece sets, breathable Pure Cotton kurtas, artisanal Co-Ords, and festive gowns.
          </p>
        </div>
      </div>

      <div className="radhe-container radhe-collection-layout">
        <div className="radhe-cat-grid">
          {collections.map((col) => (
            <Link key={col.id} to={`/collections/${col.slug}`} className="radhe-cat-card">
              <div className="radhe-cat-card__media">
                <img src={col.image} alt={col.name} loading="lazy" />
                <div className="radhe-cat-card__scrim" aria-hidden="true" />
              </div>
              <div className="radhe-cat-card__body">
                <h2 className="radhe-cat-card__title">{col.name}</h2>
                <p className="radhe-cat-card__caption">{col.productCount} pieces · {col.caption}</p>
                <span className="radhe-cat-card__cta">
                  <span>Explore</span>
                  <ArrowRightIcon />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
