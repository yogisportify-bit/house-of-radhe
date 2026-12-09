import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';

const LUXURY_EASE = [0.22, 1, 0.36, 1];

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
    }, 2500);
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
          <div className="radhe-splash__frame" aria-hidden="true" />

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
                animate={{ scale: [0.96, 1.06, 0.96], opacity: [0.55, 0.85, 0.55] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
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
                transition={{ duration: 0.8, delay: 0.12, ease: LUXURY_EASE }}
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
                transition={{ duration: 2.2, delay: 0.15, ease: [0.4, 0, 0.2, 1] }}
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
