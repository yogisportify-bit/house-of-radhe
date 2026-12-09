import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';

const LUXURY_EASE = [0.22, 1, 0.36, 1];

const SPARKLES = [
  { id: 1, left: '14%', top: '24%', size: 5, duration: 5.5, delay: 0 },
  { id: 2, left: '26%', top: '70%', size: 4, duration: 6.2, delay: 0.6 },
  { id: 3, left: '42%', top: '18%', size: 6, duration: 5.8, delay: 0.3 },
  { id: 4, left: '62%', top: '76%', size: 5, duration: 6.4, delay: 0.9 },
  { id: 5, left: '78%', top: '28%', size: 4, duration: 5.2, delay: 0.2 },
  { id: 6, left: '84%', top: '62%', size: 6, duration: 6.0, delay: 0.7 },
  { id: 7, left: '18%', top: '48%', size: 3, duration: 4.8, delay: 0.4 },
  { id: 8, left: '70%', top: '44%', size: 4, duration: 5.4, delay: 1.0 }
];

export default function CinematicIntro() {
  const [visible, setVisible] = useState(() => {
    try {
      return !window.sessionStorage.getItem('radhe_intro_seen');
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => {
      setVisible(false);
      try {
        window.sessionStorage.setItem('radhe_intro_seen', '1');
      } catch {}
    }, 2600);
    return () => clearTimeout(timer);
  }, [visible]);

  const skip = () => {
    setVisible(false);
    try {
      window.sessionStorage.setItem('radhe_intro_seen', '1');
    } catch {}
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="radhe-splash"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.55, ease: LUXURY_EASE }}
          role="status"
          aria-label="Welcome to The House of Radhe"
        >
          <div className="radhe-splash__glow-wash" aria-hidden="true" />
          <div className="radhe-splash__frame" aria-hidden="true" />

          <div className="radhe-splash__particles" aria-hidden="true">
            {SPARKLES.map((s) => (
              <motion.span
                key={s.id}
                className="radhe-splash__particle"
                style={{ left: s.left, top: s.top, width: s.size, height: s.size }}
                animate={{
                  y: [0, -18, 0],
                  opacity: [0.15, 0.75, 0.15],
                  scale: [0.85, 1.2, 0.85]
                }}
                transition={{
                  duration: s.duration,
                  delay: s.delay,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
              />
            ))}
          </div>

          <motion.div
            className="radhe-splash__content"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.65, ease: LUXURY_EASE }}
          >
            <div className="radhe-splash__emblem">
              <motion.div
                className="radhe-splash__halo"
                animate={{ scale: [0.96, 1.08, 0.96], opacity: [0.65, 0.95, 0.65] }}
                transition={{ duration: 3.0, repeat: Infinity, ease: 'easeInOut' }}
                aria-hidden="true"
              />
              <motion.span
                className="radhe-splash__ring"
                initial={{ opacity: 0, scale: 0.88, rotate: -18 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 1.1, ease: LUXURY_EASE }}
                aria-hidden="true"
              />
              <motion.img
                src="/images/radhe/logo.png"
                alt={siteConfig.brandName}
                className="radhe-splash__logo"
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.85, delay: 0.12, ease: LUXURY_EASE }}
              />
            </div>

            <motion.div
              className="radhe-splash__orna"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.35, ease: LUXURY_EASE }}
              aria-hidden="true"
            >
              <span className="radhe-splash__line" />
              <span className="radhe-splash__diamond" />
              <span className="radhe-splash__line" />
            </motion.div>

            <motion.p
              className="radhe-splash__tagline"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5, ease: LUXURY_EASE }}
            >
              Elegance Woven in Tradition
            </motion.p>

            <div className="radhe-splash__loader" aria-hidden="true">
              <motion.span
                className="radhe-splash__loader-bar"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 2.3, delay: 0.15, ease: [0.4, 0, 0.2, 1] }}
              />
            </div>

            <button type="button" className="radhe-splash__skip" onClick={skip}>
              Enter Boutique
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
