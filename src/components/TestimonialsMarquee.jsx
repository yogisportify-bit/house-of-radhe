import { StarIcon } from './Icons';

export default function TestimonialsMarquee({ testimonials }) {
  const items = [...testimonials, ...testimonials];

  return (
    <div className="radhe-marquee" role="region" aria-label="Customer testimonials carousel">
      <div className="radhe-marquee__track">
        {items.map((t, idx) => (
          <blockquote
            key={`${t.id}-${idx}`}
            className="radhe-quote-card radhe-marquee__card"
            aria-hidden={idx >= testimonials.length}
          >
            <div className="radhe-quote-card__stars" aria-label={`${t.rating} out of 5 stars`}>
              {Array.from({ length: t.rating }).map((_, i) => (
                <StarIcon key={i} />
              ))}
            </div>
            <p className="radhe-quote-card__text">“{t.quote}”</p>
            <footer className="radhe-quote-card__meta">
              <strong style={{ color: 'var(--radhe-ink)' }}>{t.author}</strong>
              <span>{t.location} · {t.productLabel}</span>
            </footer>
          </blockquote>
        ))}
      </div>
    </div>
  );
}
