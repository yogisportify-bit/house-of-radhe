import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CloseIcon } from './Icons';

export default function ZoomableImage({ src, alt }) {
  const [hoverPos, setHoverPos] = useState({ x: 50, y: 50 });
  const [isHovering, setIsHovering] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setHoverPos({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) });
  };

  return (
    <>
      <div
        className={`radhe-pdp__stage ${isHovering ? 'is-lens-active' : ''}`}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        onMouseMove={handleMouseMove}
        onClick={() => setLightboxOpen(true)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setLightboxOpen(true);
          }
        }}
        aria-label={`Inspect ${alt} in fullscreen`}
        title="Hover to zoom · Click for fullscreen"
      >
        <img
          src={src}
          alt={alt}
          style={{
            transformOrigin: `${hoverPos.x}% ${hoverPos.y}%`,
            transform: isHovering ? 'scale(1.65)' : 'scale(1)'
          }}
        />
        <span className="radhe-zoom-hint" aria-hidden="true">Tap to expand</span>
      </div>

      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            className="radhe-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${alt} fullscreen view`}
          >
            <div className="radhe-lightbox__backdrop" onClick={() => setLightboxOpen(false)} />
            <motion.div
              className="radhe-lightbox__content"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.22 }}
            >
              <button
                type="button"
                className="radhe-lightbox__close"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close fullscreen image"
              >
                <CloseIcon />
              </button>
              <img src={src} alt={alt} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
