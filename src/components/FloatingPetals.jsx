import { motion } from 'framer-motion';

const PETALS = [
  { id: 1, left: '8%', size: 12, duration: 11, delay: 0 },
  { id: 2, left: '22%', size: 9, duration: 13, delay: 1.5 },
  { id: 3, left: '38%', size: 11, duration: 10, delay: 0.8 },
  { id: 4, left: '58%', size: 10, duration: 12, delay: 2.2 },
  { id: 5, left: '74%', size: 13, duration: 14, delay: 0.4 },
  { id: 6, left: '89%', size: 9, duration: 11.5, delay: 1.8 }
];

export default function FloatingPetals() {
  return (
    <div className="radhe-petals" aria-hidden="true">
      {PETALS.map((p) => (
        <motion.span
          key={p.id}
          className="radhe-petal"
          style={{ left: p.left, width: p.size, height: p.size * 1.35 }}
          initial={{ y: -20, opacity: 0, rotate: 0 }}
          animate={{
            y: ['0%', '380%'],
            x: [0, 18, -14, 10],
            opacity: [0, 0.48, 0.38, 0],
            rotate: [0, 45, -20, 65]
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
      ))}
    </div>
  );
}
