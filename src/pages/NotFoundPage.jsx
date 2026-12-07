import { Link } from 'react-router-dom';
import { ArrowRightIcon } from '../components/Icons';

export default function NotFoundPage() {
  return (
    <section className="radhe-page">
      <div className="radhe-container radhe-empty-state">
        <p className="radhe-eyebrow radhe-eyebrow--ivory">404</p>
        <h1 className="radhe-section-title radhe-section-title--ivory">Page Not Found</h1>
        <p className="radhe-section-sub radhe-section-sub--ivory">
          The page you are looking for may have moved or is no longer available.
        </p>
        <Link to="/" className="radhe-btn radhe-btn--forest">
          <span>Return Home</span>
          <ArrowRightIcon />
        </Link>
      </div>
    </section>
  );
}
