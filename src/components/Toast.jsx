import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { CloseIcon } from './Icons';

export default function Toast() {
  const { toast, isDrawerOpen, dismissToast, openDrawer } = useCart();

  return (
    <AnimatePresence>
      {toast && !isDrawerOpen && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ duration: 0.22 }}
          className={`radhe-toast radhe-toast--${toast.type || 'success'}`}
          role="status"
          aria-live="polite"
        >
          <span className="radhe-toast__msg">{toast.message}</span>
          {toast.type === 'success' && (
            <button
              type="button"
              className="radhe-toast__action"
              onClick={() => {
                dismissToast();
                openDrawer();
              }}
            >
              View Bag
            </button>
          )}
          <button
            type="button"
            className="radhe-toast__close"
            onClick={dismissToast}
            aria-label="Dismiss notification"
          >
            <CloseIcon />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
