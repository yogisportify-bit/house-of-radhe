import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';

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
    }, 1500);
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
          className="radhe-curtain-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <motion.div
            className="radhe-curtain-panel radhe-curtain-panel--left"
            initial={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
          />
          <motion.div
            className="radhe-curtain-panel radhe-curtain-panel--right"
            initial={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
          />

          <motion.div
            className="radhe-curtain-crest"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.55 }}
          >
            <img src="/images/radhe/logo.png" alt={siteConfig.brandName} className="radhe-curtain-logo" />
            <motion.span
              className="radhe-curtain-rule"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            />
            <p className="radhe-curtain-tag">{siteConfig.tagline}</p>
            <button type="button" className="radhe-curtain-skip" onClick={skip}>
              Enter Boutique
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
