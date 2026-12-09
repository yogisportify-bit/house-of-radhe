import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function AnimatedAccordion({ title, defaultOpen = false, children }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="radhe-accordion">
      <button
        type="button"
        className="radhe-accordion__trigger"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span>{title}</span>
        <motion.span
          className="radhe-accordion__chevron"
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          ▾
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <div className="radhe-accordion__body">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
