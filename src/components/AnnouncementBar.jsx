import { useEffect, useState } from 'react';
import { siteConfig } from '../data/siteConfig';

export default function AnnouncementBar() {
  const [activeIdx, setActiveIdx] = useState(0);
  const slides = siteConfig.announcements;

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const current = slides[activeIdx];

  return (
    <div className="radhe-announcement" role="region" aria-label="Store announcements">
      <p style={{ margin: 0 }}>
        <span>{current.text}</span>
        {current.subtext && (
          <>
            <span className="radhe-announcement__sep" aria-hidden="true">|</span>
            <span className="radhe-announcement__sub">{current.subtext}</span>
          </>
        )}
      </p>
    </div>
  );
}
