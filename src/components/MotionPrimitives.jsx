import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const LUXURY_EASE = [0.22, 1, 0.36, 1];

export function FadeInSection({ children, className = '', delay = 0, y = 22 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.55, delay, ease: LUXURY_EASE }}
    >
      {children}
    </motion.div>
  );
}

export function WordReveal({ text, className = '' }) {
  const words = String(text || '').split(' ');
  return (
    <motion.span
      className={className}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.06 } }
      }}
      style={{ display: 'inline-block' }}
    >
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          variants={{
            hidden: { opacity: 0, y: 14 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.45, ease: LUXURY_EASE }
            }
          }}
          style={{ display: 'inline-block', marginRight: '0.28em' }}
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
}

export function ParallaxFrame({ children, className = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });
  const y = useTransform(scrollYProgress, [0, 1], [-14, 14]);

  return (
    <div ref={ref} className={className} style={{ overflow: 'hidden' }}>
      <motion.div style={{ y, height: '100%', width: '100%' }}>
        {children}
      </motion.div>
    </div>
  );
}
